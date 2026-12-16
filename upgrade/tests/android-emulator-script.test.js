import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const scriptPath = resolve(process.cwd(), '../../upgrade/scripts/android-emulator-boot-and-smoke-test.sh');
const script = readFileSync(scriptPath, 'utf8');

test('Android emulator ADB startup is bounded', () => {
  assert.match(script, /timeout --foreground 15s "\$ADB" start-server/);
});

test('Android emulator cleanup bounds shutdown and terminates its process group', () => {
  assert.match(script, /timeout --foreground 5s "\$ADB" -s "\$SERIAL" emu kill/);
  assert.match(script, /kill -TERM -- "-\$EMULATOR_PID"/);
  assert.match(script, /for attempt in \$\(seq 1 25\)/);
  assert.match(script, /kill -KILL -- "-\$EMULATOR_PID"/);
  assert.match(script, /kill -KILL "\$EMULATOR_PID"[^\n]*\n\s*wait "\$EMULATOR_PID" 2>\/dev\/null \|\| true/);
  assert.ok(
    script.indexOf('kill -KILL -- "-$EMULATOR_PID"') <
    script.indexOf('wait "$EMULATOR_PID"'),
    'the emulator process is force-terminated before it is reaped'
  );
});

const workflowPath = resolve(process.cwd(), '../../.github/workflows/upgrade-build.yml');
const workflow = readFileSync(workflowPath, 'utf8');

test('KVM requirement is isolated to the Android CI job', () => {
  const jobsStart = workflow.indexOf('\njobs:\n');
  const androidStart = workflow.indexOf('\n  android:\n', jobsStart);
  const windowsStart = workflow.indexOf('\n  windows-desktop:\n', androidStart);
  assert.notEqual(jobsStart, -1, 'workflow jobs section exists');
  assert.notEqual(androidStart, -1, 'Android job exists');
  assert.notEqual(windowsStart, -1, 'Windows job exists');

  const webJob = workflow.slice(jobsStart, androidStart);
  const androidJob = workflow.slice(androidStart, windowsStart);
  assert.doesNotMatch(webJob, /Enable Android emulator hardware acceleration|\/dev\/kvm/,
    'web tests and web build must not depend on Android emulator hardware');
  assert.match(androidJob, /Enable Android emulator hardware acceleration/);
  assert.match(androidJob, /\/dev\/kvm/);
});

test('Android CI validates stable identity and gates release signing on private secrets', () => {
  const androidStart = workflow.indexOf('\n  android:\n');
  const windowsStart = workflow.indexOf('\n  windows-desktop:\n', androidStart);
  const androidJob = workflow.slice(androidStart, windowsStart);

  assert.match(androidJob, /id!==\"com\.nigerdeltawq\.mobile\"/);
  assert.match(androidJob, /name!==\"Niger Delta WQ\"/);
  assert.match(androidJob, /\.\/gradlew assembleDebug/);
  assert.match(androidJob, /APK signing certificate \(debug build only\)/);
  assert.match(androidJob, /debug-signed test APK, not an approved update/);
  assert.match(androidJob, /NDWQ_RELEASE_KEYSTORE_BASE64/);
  assert.match(androidJob, /NDWQ_RELEASE_KEYSTORE_PASSWORD/);
  assert.match(androidJob, /NDWQ_RELEASE_KEY_ALIAS/);
  assert.match(androidJob, /NDWQ_RELEASE_KEY_PASSWORD/);
  assert.match(androidJob, /steps\.release-signing\.outputs\.configured == 'true'/);
  assert.match(androidJob, /assembleRelease/);
  assert.match(androidJob, /ndwq-integrated-android-release\.apk/);
  assert.match(androidJob, /ndwq-integrated-android-debug-apk/);
});

test('Android side-by-side preview must use a distinct package ID', () => {
  const androidStart = workflow.indexOf('\n  android:\n');
  const windowsStart = workflow.indexOf('\n  windows-desktop:\n', androidStart);
  const androidJob = workflow.slice(androidStart, windowsStart);
  assert.match(androidJob, /applicationIdSuffix "\.preview2"/);
  assert.match(androidJob, /com\.nigerdeltawq\.mobile\.preview2/);
});

test('signed Android release APK must retain the validated package, version and application label', () => {
  const androidStart = workflow.indexOf('\n  android:\n');
  const windowsStart = workflow.indexOf('\n  windows-desktop:\n', androidStart);
  const androidJob = workflow.slice(androidStart, windowsStart);
  const releaseStart = androidJob.indexOf('\n      - name: Build signed Android release APK when private signing material is configured');
  const metadataStart = androidJob.indexOf('\n      - name: Record Android APK identity and signing certificate', releaseStart);
  assert.notEqual(releaseStart, -1, 'optional signed-release step exists');
  assert.notEqual(metadataStart, -1, 'debug identity step follows the signed-release step');
  const releaseStep = androidJob.slice(releaseStart, metadataStart);
  assert.match(releaseStep, /DEBUG_BADGING=.*dump badging "\$DEBUG_APK"/);
  assert.match(releaseStep, /RELEASE_BADGING=.*dump badging "\$RELEASE_APK"/);
  assert.match(releaseStep, /\[ "\$RELEASE_PACKAGE_METADATA" != "\$DEBUG_PACKAGE_METADATA" \]/);
  assert.match(releaseStep, /application-label:'Niger Delta WQ'/);
  assert.match(releaseStep, /Package metadata:/);
  assert.match(releaseStep, /Application label:/);
  assert.match(releaseStep, /ndwq-release-build-metadata\.txt/);
});
