import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setAndroidVersion } from '../../../upgrade/scripts/set-android-version.mjs';

const fixture = [
  'android {',
  '    defaultConfig {',
  '        applicationId "com.nigerdeltawq.mobile"',
  '        minSdkVersion 23',
  '        targetSdkVersion 35',
  '        versionCode 1',
  "        versionName '1.0'",
  '    }',
  '}',
  ''
].join('\\n');

function withGradle(t, content = fixture) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ndwq-version-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'build.gradle');
  fs.writeFileSync(file, content);
  return file;
}
const validEnv = () => ({ NDWQ_ANDROID_VERSION_CODE: '2', NDWQ_ANDROID_VERSION_NAME: '1.0.1' });

test('generated Android defaultConfig receives the next explicit version without changing package identity', (t) => {
  const file = withGradle(t);
  assert.deepEqual(setAndroidVersion(file, validEnv()), { versionCode: 2, versionName: '1.0.1' });
  const output = fs.readFileSync(file, 'utf8');
  assert.match(output, /applicationId "com\\.nigerdeltawq\\.mobile"/);
  assert.match(output, /versionCode 2/);
  assert.match(output, /versionName '1\\.0\\.1'/);
});
test('Android version configuration rejects missing, non-integer and non-positive version codes', (t) => {
  const file = withGradle(t);
  for (const code of ['', '2.5', '0', '-1', '9007199254740992']) {
    assert.throws(() => setAndroidVersion(file, { ...validEnv(), NDWQ_ANDROID_VERSION_CODE: code }), /positive safe integer/);
  }
});
test('Android version configuration rejects malformed version names', (t) => {
  const file = withGradle(t);
  for (const name of ['', '1.0', 'latest', '1.0.1/preview']) {
    assert.throws(() => setAndroidVersion(file, { ...validEnv(), NDWQ_ANDROID_VERSION_NAME: name }), /semantic version/);
  }
});
test('ambiguous generated Gradle configuration is left unchanged', (t) => {
  const file = withGradle(t, fixture.replace('versionCode 1', 'versionCode 1\\n        versionCode 3'));
  const before = fs.readFileSync(file, 'utf8');
  assert.throws(() => setAndroidVersion(file, validEnv()), /exactly one versionCode/);
  assert.equal(fs.readFileSync(file, 'utf8'), before);
});

test('Android version configuration is idempotent on the generated Gradle file', (t) => {
  const file = withGradle(t);
  setAndroidVersion(file, validEnv());
  const once = fs.readFileSync(file, 'utf8');
  setAndroidVersion(file, validEnv());
  assert.equal(fs.readFileSync(file, 'utf8'), once);
});

test('Android version configuration rejects a version-code downgrade without modifying Gradle', (t) => {
  const file = withGradle(t, fixture.replace('versionCode 1', 'versionCode 3').replace("versionName '1.0'", "versionName '1.2.0'"));
  const before = fs.readFileSync(file, 'utf8');
  assert.throws(
    () => setAndroidVersion(file, { NDWQ_ANDROID_VERSION_CODE: '2', NDWQ_ANDROID_VERSION_NAME: '1.3.0' }),
    /must not decrease/
  );
  assert.equal(fs.readFileSync(file, 'utf8'), before);
});

test('changing Android versionName requires a higher versionCode', (t) => {
  const file = withGradle(t, fixture.replace('versionCode 1', 'versionCode 2').replace("versionName '1.0'", "versionName '1.0.1'"));
  const before = fs.readFileSync(file, 'utf8');
  assert.throws(
    () => setAndroidVersion(file, { NDWQ_ANDROID_VERSION_CODE: '2', NDWQ_ANDROID_VERSION_NAME: '1.0.2' }),
    /strictly higher/
  );
  assert.equal(fs.readFileSync(file, 'utf8'), before);
});
