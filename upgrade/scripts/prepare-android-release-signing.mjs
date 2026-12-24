import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SECRET_NAMES = [
  'NDWQ_RELEASE_KEYSTORE_BASE64',
  'NDWQ_RELEASE_KEYSTORE_PASSWORD',
  'NDWQ_RELEASE_KEY_ALIAS',
  'NDWQ_RELEASE_KEY_PASSWORD'
];

function writeOutput(name, value) {
  const output = process.env.GITHUB_OUTPUT;
  if (output) fs.appendFileSync(output, `${name}=${value}\n`, { mode: 0o600 });
}

export function prepareAndroidReleaseSigning(env = process.env, options = {}) {
  const present = SECRET_NAMES.filter((name) => typeof env[name] === 'string' && env[name].length > 0);
  if (present.length === 0) {
    writeOutput('configured', 'false');
    return { configured: false, reason: 'Release signing secrets are not configured.' };
  }
  if (present.length !== SECRET_NAMES.length) {
    const missing = SECRET_NAMES.filter((name) => !present.includes(name));
    throw new Error(`Incomplete Android release-signing configuration; missing: ${missing.join(', ')}`);
  }
  if (/[\r\n]/.test(env.NDWQ_RELEASE_KEY_ALIAS)) {
    throw new Error('Android release key alias must be a single line.');
  }
  const encoded = env.NDWQ_RELEASE_KEYSTORE_BASE64.replace(/\s+/g, '');
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded)) {
    throw new Error('Android release keystore secret is not valid base64.');
  }
  const keystore = Buffer.from(encoded, 'base64');
  if (keystore.length < 256) {
    throw new Error('Decoded Android release keystore is unexpectedly small.');
  }

  const outputDir = path.resolve(options.outputDir ?? process.cwd());
  fs.mkdirSync(outputDir, { recursive: true });
  const keystorePath = path.join(outputDir, 'ndwq-release-upload.keystore');
  const initScriptPath = path.join(outputDir, 'ndwq-release-signing.init.gradle');
  fs.writeFileSync(keystorePath, keystore, { mode: 0o600 });
  fs.chmodSync(keystorePath, 0o600);

  const initScript = `// Generated at build time. Credentials are read from the process environment.
gradle.projectsEvaluated {
    def appProject = gradle.rootProject.findProject(':app')
    if (appProject == null) {
        throw new GradleException("NDWQ release signing could not find the :app project.")
    }
    def android = appProject.extensions.findByName('android')
    if (android == null) {
        throw new GradleException("NDWQ release signing could not find the Android Gradle extension.")
    }
    def releaseSigning = android.signingConfigs.findByName('ndwqRelease')
    if (releaseSigning == null) {
        releaseSigning = android.signingConfigs.create('ndwqRelease')
    }
    releaseSigning.storeFile = new File(System.getenv('NDWQ_RELEASE_KEYSTORE_PATH'))
    releaseSigning.storePassword = System.getenv('NDWQ_RELEASE_KEYSTORE_PASSWORD')
    releaseSigning.keyAlias = System.getenv('NDWQ_RELEASE_KEY_ALIAS')
    releaseSigning.keyPassword = System.getenv('NDWQ_RELEASE_KEY_PASSWORD')
    android.buildTypes.getByName('release').signingConfig = releaseSigning
}
`;
  fs.writeFileSync(initScriptPath, initScript, { mode: 0o600 });
  fs.chmodSync(initScriptPath, 0o600);
  env.NDWQ_RELEASE_KEYSTORE_PATH = keystorePath;
  writeOutput('configured', 'true');
  return { configured: true, keystorePath, initScriptPath };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const result = prepareAndroidReleaseSigning(process.env, {
      outputDir: process.argv[2] ? path.resolve(process.argv[2]) : process.cwd()
    });
    if (result.configured) {
      console.log('NDWQ release signing material prepared securely for this build.');
      console.log('Keystore and temporary Gradle init script are permission-restricted; credentials are not written into the script.');
    } else {
      console.log(result.reason);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
