import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function setAndroidVersion(gradlePath, env = process.env) {
  const rawCode = env.NDWQ_ANDROID_VERSION_CODE;
  const versionName = env.NDWQ_ANDROID_VERSION_NAME;
  if (!/^\\d+$/.test(String(rawCode ?? '')) || Number(rawCode) < 1 || !Number.isSafeInteger(Number(rawCode))) {
    throw new Error('NDWQ_ANDROID_VERSION_CODE must be a positive safe integer.');
  }
  if (typeof versionName !== 'string' || !/^\\d+\\.\\d+\\.\\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(versionName)) {
    throw new Error('NDWQ_ANDROID_VERSION_NAME must be a semantic version (for example, 1.0.1).');
  }
  const source = fs.readFileSync(gradlePath, 'utf8');
  const blocks = [...source.matchAll(/defaultConfig\\s*\\{([\\s\\S]*?)\\n\\s{4}\\}/g)];
  if (blocks.length !== 1) {
    throw new Error('Expected exactly one generated Android defaultConfig block; found ' + blocks.length + '. Refusing to modify Gradle file.');
  }
  const block = blocks[0];
  let body = block[1];
  const codeMatches = [...body.matchAll(/^([ \\t]*)versionCode\\s+([^\\r\\n]+)$/gm)];
  const nameMatches = [...body.matchAll(/^([ \\t]*)versionName\\s+([^\\r\\n]+)$/gm)];
  if (codeMatches.length !== 1 || nameMatches.length !== 1) {
    throw new Error('Expected exactly one versionCode and one versionName inside defaultConfig; refusing an ambiguous edit.');
  }
  const currentCode = Number(codeMatches[0][2].trim());
  const currentNameMatch = nameMatches[0][2].trim().match(/^['"]([^'"]+)['"]$/);
  if (!Number.isSafeInteger(currentCode) || currentCode < 1 || !currentNameMatch) {
    throw new Error('Existing Android versionCode/versionName is invalid; refusing an unsafe version update.');
  }
  if (Number(rawCode) < currentCode) {
    throw new Error('NDWQ_ANDROID_VERSION_CODE must not decrease from the existing Gradle versionCode.');
  }
  if (Number(rawCode) === currentCode && versionName !== currentNameMatch[1]) {
    throw new Error('Changing versionName requires a strictly higher NDWQ_ANDROID_VERSION_CODE.');
  }
  body = body.replace(/^([ \\t]*)versionCode\\s+[^\\r\\n]+$/m, '$1versionCode ' + Number(rawCode));
  body = body.replace(/^([ \\t]*)versionName\\s+[^\\r\\n]+$/m, (_line, indent) => indent + "versionName '" + versionName + "'");
  const updated = source.slice(0, block.index) + block[0].replace(block[1], body) + source.slice(block.index + block[0].length);
  fs.writeFileSync(gradlePath, updated);
  return { versionCode: Number(rawCode), versionName };
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const result = setAndroidVersion(process.argv[2] ?? 'app/build.gradle');
    console.log('Configured Android versionCode=' + result.versionCode + ', versionName=' + result.versionName + '.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
