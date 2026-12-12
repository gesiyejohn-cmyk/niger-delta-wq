import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { prepareAndroidReleaseSigning } from '../../../upgrade/scripts/prepare-android-release-signing.mjs';

const validSecrets = () => ({
  NDWQ_RELEASE_KEYSTORE_BASE64: Buffer.alloc(512, 7).toString('base64'),
  NDWQ_RELEASE_KEYSTORE_PASSWORD: 'test-store-password',
  NDWQ_RELEASE_KEY_ALIAS: 'ndwq-release',
  NDWQ_RELEASE_KEY_PASSWORD: 'test-key-password'
});

test('release signing is explicitly skipped when no signing secrets are configured', () => {
  const result = prepareAndroidReleaseSigning({}, { outputDir: os.tmpdir() });
  assert.equal(result.configured, false);
});

test('release signing rejects a partially configured secret set', () => {
  assert.throws(
    () => prepareAndroidReleaseSigning({ NDWQ_RELEASE_KEY_ALIAS: 'ndwq' }),
    /Incomplete Android release-signing configuration/
  );
});

test('release signing rejects malformed base64 keystore material', () => {
  assert.throws(
    () => prepareAndroidReleaseSigning({ ...validSecrets(), NDWQ_RELEASE_KEYSTORE_BASE64: 'not base64!' }),
    /not valid base64/
  );
});

test('release signing writes a restricted keystore and credential-free Gradle init script', (t) => {
  const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ndwq-signing-'));
  t.after(() => fs.rmSync(outputDir, { recursive: true, force: true }));
  const env = validSecrets();
  const expectedKeystore = Buffer.from(env.NDWQ_RELEASE_KEYSTORE_BASE64, 'base64');
  const result = prepareAndroidReleaseSigning(env, { outputDir });
  assert.equal(result.configured, true);
  assert.deepEqual(fs.readFileSync(result.keystorePath), expectedKeystore);
  assert.match(fs.readFileSync(result.initScriptPath, 'utf8'), /System\.getenv\('NDWQ_RELEASE_KEYSTORE_PASSWORD'\)/);
  assert.doesNotMatch(fs.readFileSync(result.initScriptPath, 'utf8'), /test-store-password|test-key-password/);
  assert.equal(fs.statSync(result.keystorePath).mode & 0o777, 0o600);
  assert.equal(fs.statSync(result.initScriptPath).mode & 0o777, 0o600);
  assert.equal(env.NDWQ_RELEASE_KEYSTORE_PATH, result.keystorePath);
});

test('macOS signing guide removes newline characters from wrapped base64 output', () => {
  const guide = fs.readFileSync(
    new URL('../../../docs/ANDROID-RELEASE-SIGNING-SETUP.md', import.meta.url),
    'utf8'
  );
  const correctMacOsCommand = String.raw`base64 < ndwq-release-upload.keystore | tr -d '\n'`;
  const oldIncorrectMacOsCommand = String.raw`tr -d '\\n'`;
  assert.ok(guide.includes(correctMacOsCommand), 'The macOS command must remove newline characters, not backslashes.');
  assert.ok(!guide.includes(oldIncorrectMacOsCommand), 'The macOS command must not pass a double-backslash escape to tr.');
});
