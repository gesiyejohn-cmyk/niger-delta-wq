# NDWQ Device Acceptance and Release Checklist

**Purpose:** A practical, evidence-based acceptance record for Niger Delta WQ (NDWQ) on Android, Windows desktop and web.

**Important:** Automated CI success is not the same as physical-device acceptance or release approval. Complete the relevant sections on the actual target devices. Record every failure and attach evidence before signing off.

## Latest superseding CI evidence — commit dc5657e (run 46535305089)

The coordinate-system branch head for this run is `dc5657ed83fbb04720ff55e357568ae08752987f`. Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains **open, draft and unmerged**.

[Run 46535305089](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46535305089) completed successfully on this exact commit. All three required CI jobs passed:

- `web-and-tests`: scientific/geophysics test command and web production build passed; web artifact `ndwq-integrated-web`, ID `15433389928`, 342,352 bytes; [artifact](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46535305089/artifacts/15433389928), expires 14 December 2026 at 23:18:24 UTC.
- `android`: Android API 35 SDK/emulator setup, app build, explicit version-setting, debug APK build, APK package/version metadata assertion, debug certificate inspection, emulator installation/launch for the original application identity, side-by-side preview APK build, and artifact upload all passed. The packaged original-identity APK was verified as application ID `com.nigerdeltawq.mobile`, versionCode `2`, versionName `1.0.1`. Artifact `ndwq-integrated-android-debug-apk`, ID `15434665591`, 8,175,532 bytes; [artifact](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46535305089/artifacts/15434665591), expires 14 December 2026 at 23:22:14 UTC.
- `windows-desktop`: installer build and artifact upload passed. Artifact `ndwq-integrated-windows-desktop`, ID `15434505468`, 95,617,505 bytes; [artifact](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46535305089/artifacts/15434505468), expires 14 December 2026 at 23:20:14 UTC.

**Release boundary:** the optional signed-release step was skipped because no private release-signing secrets were configured. The Android artifact is a CI debug/preview package, not a production-signed release. This run does not prove signing compatibility with any app installed on a physical phone, physical-device acceptance, backup/restore against the user's actual data, Windows installation/runtime on a real PC, or web deployment to a public URL. Do not uninstall existing apps, clear app data, or install this debug APK as an update. Preserve these temporary artifacts before their stated expiry if they are needed for engineering inspection.

**Release signing setup:** The private-keystore creation, secure backup, GitHub Actions secret names, and signed-build verification procedure is documented in [ANDROID-RELEASE-SIGNING-SETUP.md](ANDROID-RELEASE-SIGNING-SETUP.md). Do not share keystore material or passwords in chat, and do not install the debug APK as a production update.

## 1. Test record

| Field | Record |
|---|---|
| Test cycle / release candidate | |
| Git commit / build SHA | |
| Build date and time | |
| Tester(s) | |
| Test location | |
| Test data set / fixture ID | |
| Overall result | Not started / Pass / Fail / Blocked |
| Open critical or high issues | |
| Evidence folder / issue links | |

### Device and environment inventory

| Platform | Manufacturer / model | OS version / build | App version / package | Browser (if applicable) | Tester / date |
|---|---|---|---|---|---|
| Android phone | | | | | |
| Android tablet (if supported) | | | | | |
| Windows desktop / laptop | | | | | |
| Web desktop browser | | | | | |
| Web mobile browser | | | | | |

Use one status for every test: **[ ] Not run  [ ] Pass  [ ] Fail  [ ] Blocked  [ ] N/A**. For a failure or block, record the issue ID and attach a screenshot, screen recording, log or sample file.

## 2. Known build and release boundaries

Run [43827925449](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43827925449) is retained below as a historical baseline. The newer same-branch verification on commit `092cf3cce41dbd3be159adcbd8186ea53c0405ce` is recorded in the superseding evidence block below.

- Web: all 114 automated scientific/geophysics tests passed (114 passed, 0 failed); the production web build and artifact upload passed.
- Android: debug APK build passed; API 35 emulator boot completed, APK installation returned `Success`, launcher activity was `com.nigerdeltawq.mobile.MainActivity`, and the resumed app activity was detected. The APK metadata confirmed package ID `com.nigerdeltawq.mobile` and label `Niger Delta WQ`. This is automated emulator evidence only; it does not establish physical-device acceptance, first-frame rendering on a real phone, or compatibility with an existing installation.
- Windows: the NSIS installer was generated and uploaded successfully with Electron Builder publishing explicitly disabled (`--publish never`). The installer is unsigned in this CI run. This does not establish installation or runtime behavior on a physical Windows computer.
- The Android workflow asserts that the source Capacitor identity is exactly `com.nigerdeltawq.mobile` / `Niger Delta WQ`, and builds/tests that identity without a temporary package-name override. This confirms the intended package ID and launcher label, but does not prove signing compatibility with any existing installed app.
- Artifacts verified through the run's artifact listing (sizes are uploaded ZIP artifact sizes, not installed application sizes):
  - `ndwq-integrated-web`: 300,899 bytes, [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43827925449/artifacts/14207322210); SHA-256 `67a51e550317b11281f6d61cb46e5a9fc7e4f19f100ef6edb96edaad7934ef3a`; expires 30 November 2026 at 08:01:31 UTC.
  - `ndwq-integrated-android-debug-apk`: 4,038,778 bytes, [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43827925449/artifacts/14206994460); SHA-256 `06d247897520b514c1b41ba7146f373166fa9f3c5d10103e625e224592023f22`; expires 30 November 2026 at 08:04:16 UTC. The APK inside the ZIP is 4,398,946 bytes and has SHA-256 `11537631cecce1ce7889a42a580550d03ca43017700055e14aa6f5b3544c3a08`.
  - `ndwq-integrated-windows-desktop`: 95,586,786 bytes, [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43827925449/artifacts/14207382340); SHA-256 `50ed284c9f5b1ec7f765fd02c2d4b4ca7df0a73b818af684bbd0da20a61452eb`; expires 30 November 2026 at 08:03:24 UTC.
- The web test log records 114 tests passed and 0 failed. The Windows job built the NSIS installer with publishing disabled. The Android job records API 35 emulator readiness, ADB install success, the original package ID and launcher label, a detected resumed activity, and successful APK artifact upload.
- GitHub's artifact retention is temporary; these downloads expire on the dates above. Expiry does not disable an installed app or remove the source code. Preserve required build evidence before expiry.

### Latest superseding CI evidence — 16 November 2026

The branch head at this check is `092cf3cce41dbd3be159adcbd8186ea53c0405ce` (commit message: “Use a fresh package ID for the next Android preview”). Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains **open and draft**; it has not been merged.

[Run 43847919643](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43847919643) ran on that exact head commit. All three required jobs completed successfully:

- `web-and-tests`: 114 tests passed, 0 failed; production web build and upload passed. Web artifact `ndwq-integrated-web`, ID `14215813153`, 301,073 bytes, ZIP SHA-256 `6c81dd056030c919fce0d21687f00d88019ec4731e1a706f18b3fbca405a7f25`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43847919643/artifacts/14215813153); expires 30 November 2026 at 10:20:42 UTC.
- `android`: debug APK build, API 35 emulator boot, install and launcher launch passed for the original source identity. Metadata records package ID `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, version code `1`, version name `1.0`, and launcher `com.nigerdeltawq.mobile.MainActivity`. The resumed launcher activity was observed. The CI debug signing certificate SHA-256 fingerprint is `5b1fe7f778f95389af1a007388b544a1b1157016ef21f717f5cde6ad783f8d68`; this is not a configured production key and does not establish compatibility with the user's installed app. The separate side-by-side preview also installed/launched with package ID `com.nigerdeltawq.mobile.preview2`. Original APK SHA-256: `d2719835a3872d16df80895c1a9d07a6377d445a4f2e34f5ed64df2c0bd5b390`; preview APK SHA-256: `a4a74ff8f82ae333b4d95e7e80d3780fb1ac476ca11b269b8aabb5d425bc4f5b`. Artifact `ndwq-integrated-android-debug-apk`, ID `14215773285`, 8,080,666 bytes, archive SHA-256 `1ab60587cb2e8afea027b73b3a96573893e85bbc79c61575e4f3a93ba5cff261`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43847919643/artifacts/14215773285); expires 30 November 2026 at 10:24:53 UTC. The archive contains the original-identity debug APK, side-by-side preview APK and signing/build metadata.
- `windows-desktop`: NSIS installer generation and upload passed. Installer file name `Niger-Delta-WQ-Setup-1.0.0.exe`; no code-signing certificate was configured. Artifact `ndwq-integrated-windows-desktop`, ID `14217085434`, 95,586,913 bytes, archive SHA-256 `062015acc14109ba1d508954a25f69b22636405570d95922ef37343d29c1f782`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43847919643/artifacts/14217085434); expires 30 November 2026 at 10:22:38 UTC.

The requested earlier emulator workflow [Run 43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is now complete and **failed only in its Android job**, at the emulator launch step; its web/tests and Windows jobs passed. The Android log ended with ADB exit code 224 after a settings-service broken-pipe error. The newer workflow now explicitly installs the API 35 emulator image, verifies KVM access and AVD files, waits for boot/system readiness, bounds ADB calls and performs separate original-identity and preview launches. Run 43847919643 confirms those CI emulator checks now pass.

These results establish a successful multi-platform **CI build and emulator smoke test on one commit**, not a production release:
- Web deployment to an accessible public URL and browser acceptance remain unverified.
- The Android artifact is debug-signed. Existing-device signer compatibility and production signing remain unverified; do not uninstall, clear data or install over the current phone app.
- The emulator did not provide human visual acceptance on the user's physical phone. Physical-device installation, first-screen rendering and core workflows remain outstanding.
- Windows installer installation and runtime remain untested on a real Windows computer; the installer is unsigned.
- Backup/restore still needs a recoverable backup and verification against the user's actual device data.
- Scientific reference/calibration review and formal acceptance sign-off remain outstanding.

**Do not interpret these checks as proof of full app functionality on physical devices or as approval to distribute/install the artifacts as a production release.**
Release restrictions and product limitations to retain during testing:

1. The Android CI build uses the original source application ID `com.nigerdeltawq.mobile` and label `Niger Delta WQ`, but it is a debug APK. It is not evidence that this APK can update an existing installed NDWQ application.
2. Android signing identity, production package identity and safe in-place update/data migration compatibility must be verified before any upgrade of an existing installation. Do not uninstall the existing app, clear its data or install this test APK over it as an acceptance shortcut.
3. The Windows CI result proves installer generation, not successful installation, launch, signing/publisher trust, upgrade or uninstall on a real Windows computer.
4. A web production build was generated, but deployment to a user-accessible production URL is a separate release gate.
5. GPS depends on device hardware, browser support and user permission. A denied or unavailable GPS reading must not be presented as a successful location fix.
6. VES curve-trend classification is preliminary interpretation, not automatic inversion. The app does not perform automatic VES inversion.
7. ERT display/interpolation uses imported model or inversion data. The app does not perform ERT inversion or raw ERT instrument acquisition.
8. DRASTIC classes are screening bands, not calibrated probabilities of contamination. Local hydrogeological justification or calibration is required before site-specific conclusions.
9. WQI results depend on the selected method and configured standards. A WQI value alone does not certify that water is potable or replace parameter-by-parameter compliance assessment.

## 3. Pre-test preparation and safety

- [ ] Confirm the exact build SHA and app version under test.
- [ ] Use a designated test device or test account where possible.
- [ ] Record the device model, OS version, free storage and available memory.
- [ ] Ensure the test dataset contains known coordinates and independently checked example values.
- [ ] Prepare a fresh backup of any NDWQ data that must be retained.
- [ ] Verify that the backup file can be opened and its size recorded before any destructive test.
- [ ] Do not use real personal, confidential or sensitive sampling records unless authorized.
- [ ] Record required Android permissions and Windows security prompts.
- [ ] Confirm the test device has a reliable date/time setting.
- [ ] Agree on the test owner and person authorized to approve release.

## 4. Android physical-device acceptance

### A. Installation, identity and first launch

- [ ] Install only on a designated test device after confirming package ID and signing identity.
- [ ] Record the APK file name, SHA-256 checksum, package ID, version and signing certificate.
- [ ] Confirm the displayed app name and icon are correct.
- [ ] Launch from the Android launcher; confirm no blank screen, immediate crash or repeated restart.
- [ ] Close and reopen the app; confirm it returns to a usable state.
- [ ] Rotate the device if supported; confirm content remains readable and controls usable.
- [ ] Check small and large display sizes where available.
- [ ] Confirm that permission requests explain why access is needed.
- [ ] Deny optional permissions; confirm the rest of the app remains usable and the app explains the limitation.

### B. Navigation and core workspace

- [ ] Open each main workspace and return to the home/navigation area.
- [ ] Confirm headings, buttons, labels and data tables are readable and not clipped.
- [ ] Confirm loading, empty, success and error states are understandable.
- [ ] Use Android Back navigation; confirm it does not unexpectedly discard unsaved records.
- [ ] Confirm the app remains responsive during ordinary navigation.

### C. Coordinates and GPS

Use a known test location and retain the source/reference coordinates.

- [ ] Enter latitude and longitude in Decimal Degrees (DD).
- [ ] Enter the same location in Degrees-Minutes-Seconds (DMS).
- [ ] Enter the same location in Degrees Decimal Minutes (DDM).
- [ ] Confirm DD, DMS and DDM conversions agree within the documented rounding precision.
- [ ] Confirm N/S and E/W hemisphere selection produces the correct signs.
- [ ] Confirm latitude and longitude cannot be interchanged silently.
- [ ] Confirm invalid minutes/seconds, out-of-range latitude/longitude and incomplete coordinates are rejected with clear messages.
- [ ] Save a record and reopen it; confirm the canonical stored coordinates remain WGS84 decimal degrees.
- [ ] Confirm the original user-entered coordinate format is retained for display/export where applicable.
- [ ] Select Geographic WGS84 and confirm the CRS/datum is visible.
- [ ] Select UTM Zone 31N and 32N where appropriate; compare output against an independent GIS/PROJ reference for the same zone and datum.
- [ ] Confirm the selected UTM zone and EPSG identifier are displayed clearly.
- [ ] Capture GPS with permission granted; record reported accuracy and compare with a trusted reference where available.
- [ ] Deny location permission or disable location services; confirm the app reports unavailable GPS and does not fabricate coordinates.
- [ ] Confirm manually entered coordinates remain usable when GPS is unavailable.

### D. Sample capture and persistence

- [ ] Create a new sample with a unique sample ID.
- [ ] Enter required sample metadata and measurements.
- [ ] Save, navigate away and reopen the sample.
- [ ] Confirm values, units, date/time and coordinates are unchanged.
- [ ] Edit a field and save; confirm only the intended record changes.
- [ ] Test duplicate sample ID handling and confirm the user receives a clear warning/error.
- [ ] Test incomplete and invalid values; confirm they are not silently converted to zero or accepted as valid readings.
- [ ] Confirm records remain available after closing and reopening the app.

### E. VES workflow

- [ ] Create a VES record with valid, increasing AB/2 values and corresponding MN/2 and resistance readings.
- [ ] Confirm invalid electrode geometry, nonpositive resistance and non-increasing AB/2 values are rejected.
- [ ] Confirm apparent resistivity calculations against an independently checked example.
- [ ] Save raw VES readings and reopen them.
- [ ] Save an interpretation separately from the raw sounding.
- [ ] Confirm editing or removing an interpretation does not silently alter the raw readings.
- [ ] Confirm curve-trend output is labelled preliminary and is not represented as an inversion result.
- [ ] Confirm layer interpretations require valid positive resistivity and valid thickness values, with the final half-space handled correctly.

### F. ERT workflow

- [ ] Import a valid supported ERT model/inversion CSV.
- [ ] Confirm imported line/model identity, coordinates, depth and resistivity values.
- [ ] Confirm the original source CSV is retained separately from normalized model data.
- [ ] Select one ERT line/model and confirm the display shows that selected line only.
- [ ] Check exact imported points and interpolated display values against a known test dataset.
- [ ] Confirm sparse or unsuitable data do not produce a misleading continuous tomogram.
- [ ] Confirm invalid/nonpositive resistivity, negative depth and oversized/invalid files are rejected with a clear message.
- [ ] Confirm the interface does not claim that the app performed ERT inversion.

### G. Water quality and vulnerability calculations

- [ ] Enter a test sample with known parameter values and units.
- [ ] Run the weighted-arithmetic WQI method using a documented set of applicable standards, ideal values and weights.
- [ ] Independently reproduce the WQI calculation and compare the result within rounding tolerance.
- [ ] Confirm missing parameters are not silently treated as zero.
- [ ] Confirm invalid standards, non-finite values and incomplete inputs are rejected or clearly excluded as designed.
- [ ] Confirm the selected standard source and method are visible in the result/report.
- [ ] Confirm the result does not claim to certify potability.
- [ ] Run a DRASTIC screening assessment with a documented set of seven ratings.
- [ ] Independently verify the weighted index total.
- [ ] Confirm all seven ratings are required and constrained to the supported range.
- [ ] Confirm the output is labelled a screening index/class and does not imply a calibrated probability of contamination.

### H. Backup, restore and offline use

- [ ] Create a full database backup and record its file name, size and date.
- [ ] Confirm the backup contains the expected samples, settings, sync queue, VES readings and interpretations, ERT models/source files, vulnerability records and saved WQI assessment snapshots (including measured inputs, limits, ideal values, weight references, standard source and result).
- [ ] Copy the backup to a safe location outside the device.
- [ ] Restore the backup to a separate test installation or isolated test database where possible.
- [ ] Compare record counts and selected record values before and after restore.
- [ ] Test invalid, empty, malformed and duplicate-key backup files; confirm rejection without data loss.
- [ ] Test Merge and Replace behavior using disposable test data only.
- [ ] Confirm a failed restore does not partially erase existing data.
- [ ] Enable airplane mode and test local data entry, viewing and calculations.
- [ ] Reconnect and confirm locally saved data remains intact.
- [ ] Confirm sync or queued work is not duplicated or silently discarded if synchronization is available in the build.

### I. Android performance and resilience

- [ ] Test repeated navigation and data entry for at least 15 minutes.
- [ ] Test a representative large sample list and ERT import.
- [ ] Background and resume the app; confirm no unsaved data loss.
- [ ] Test low-storage and interrupted file-import behavior where safe.
- [ ] Confirm errors are visible and actionable without exposing sensitive data.
- [ ] Check battery use, heat and responsiveness during normal field use.
- [ ] Record any crash, freeze, ANR or unexpected app restart with device logs.

## 5. Windows desktop physical-device acceptance

### A. Installer and application identity

- [ ] Record Windows edition, version/build, architecture and device model.
- [ ] Record installer file name, file size and SHA-256 checksum.
- [ ] Verify publisher/signature status and document any SmartScreen or security warning.
- [ ] Install on a designated test computer; do not replace a production installation until update compatibility is approved.
- [ ] Confirm the application appears in the expected installation location and Start menu.
- [ ] Launch from the Start menu and directly from the installed application shortcut.
- [ ] Close and reopen the app; confirm it starts without a blank screen or crash.
- [ ] Confirm the app can run under the intended standard-user permissions.
- [ ] Test install paths containing spaces and non-ASCII characters if these are in the supported environment.
- [ ] Confirm app version/build information is identifiable.

### B. Desktop workflows and display

- [ ] Confirm all major workspaces open and navigation works.
- [ ] Resize the application window; confirm controls and tables remain usable.
- [ ] Test maximized and restored window states.
- [ ] Test supported screen resolutions and display scaling.
- [ ] Confirm long tables can be scrolled and important columns remain accessible.
- [ ] Confirm keyboard navigation and common keyboard actions work where provided.
- [ ] Confirm file open/save dialogs point to the expected files and folders.

### C. Scientific workflows and file handling

- [ ] Repeat the coordinate DD/DMS/DDM, hemisphere, WGS84 and UTM tests from Section 4C.
- [ ] Repeat sample persistence and duplicate-ID tests from Section 4D.
- [ ] Repeat VES raw-reading and separate-interpretation tests from Section 4E.
- [ ] Repeat ERT source CSV/model import and selected-line tests from Section 4F.
- [ ] Repeat WQI and DRASTIC reference-calculation tests from Section 4G.
- [ ] Import a valid CSV from a local folder.
- [ ] Test invalid CSV headers, malformed rows, empty files and unsupported formats.
- [ ] Export a report/CSV and open it in an independent application.
- [ ] Confirm exported coordinates, units, labels and record IDs match the source records.
- [ ] Confirm source files are not overwritten or modified unexpectedly.

### D. Data protection, offline use and lifecycle

- [ ] Create a full backup and copy it outside the application data folder.
- [ ] Restore to a separate test profile or isolated test installation and compare records.
- [ ] Test malformed and duplicate-key backups without risking the only copy of real data.
- [ ] Disconnect the network and confirm supported local workflows still operate.
- [ ] Reconnect and confirm no local records disappear.
- [ ] Restart Windows and confirm the application still launches.
- [ ] Test application close during a save/import only with disposable test data; verify recovery behavior.
- [ ] Test uninstall only on the designated test installation.
- [ ] Confirm whether uninstall preserves or removes user data and document the observed behavior.
- [ ] Confirm upgrade installation behavior only after package identity, signing and migration strategy are approved.

## 6. Web acceptance

- [ ] Record the deployed URL, build SHA, browser and browser version.
- [ ] Test supported desktop browsers (for example, current Chrome and Edge).
- [ ] Test supported Android mobile browsers.
- [ ] Confirm the application loads over the intended secure connection.
- [ ] Repeat core navigation, coordinate, sample, VES, ERT, WQI and DRASTIC workflows.
- [ ] Confirm browser refresh does not unexpectedly lose saved local data.
- [ ] Test file imports and exports through browser file dialogs.
- [ ] Test GPS permission granted, denied and unavailable.
- [ ] Test offline behavior only to the extent supported by the deployed web build; do not assume offline/PWA support without verifying it.
- [ ] Confirm browser zoom and narrow viewport layouts remain usable.
- [ ] Confirm no unexpected console errors, broken assets or blocked API requests.
- [ ] Confirm the deployed build SHA matches the approved candidate.

## 7. Cross-platform consistency

- [ ] Enter the same known sample on Android, Windows and web test environments.
- [ ] Compare sample IDs, measurements, units, timestamps and coordinates.
- [ ] Compare DD, DMS and DDM conversion results using the same source coordinates.
- [ ] Confirm WGS84 decimal-degree storage/display conventions are consistent.
- [ ] Confirm UTM zone, datum and EPSG labels are not silently changed between platforms.
- [ ] Compare WQI outputs using identical inputs, method, standards and weights.
- [ ] Compare DRASTIC screening totals using identical seven-factor ratings.
- [ ] Compare VES apparent resistivity and saved raw readings.
- [ ] Compare imported ERT model values and selected-line identity.
- [ ] Export records on one platform and verify them on another where the workflow supports it.
- [ ] Confirm backup/restore does not silently omit supported stores.
- [ ] Record any intentional platform-specific difference and obtain product-owner approval.

## 8. Scientific and data-integrity acceptance

- [ ] All calculations in the agreed reference test set match independent calculations within documented rounding tolerance.
- [ ] Units are explicit and conversions are not applied twice.
- [ ] Missing, invalid and excluded values are visible and are not silently treated as zero.
- [ ] Coordinate datum, CRS, UTM zone and hemisphere are explicit wherever coordinates are shown or exported.
- [ ] Raw field readings remain distinguishable from calculated values and interpretations.
- [ ] Imported inversion products remain distinguishable from calculations performed by NDWQ.
- [ ] WQI and DRASTIC results include method and limitation statements.
- [ ] Reports identify the source sample/record and preserve traceability.
- [ ] Backup/restore preserves supported records and rejects invalid files safely.
- [ ] No known data-loss, cross-record overwrite or duplicate-record defect remains open.

## Latest migration and multi-platform CI verification — 17 November 2026

Commit `d72d90312303ad26afae8da51aa984183d7fcb70` adds a guarded migration for legacy ERT records that stored their original CSV source inside the model record. On first ERT list/source access, the migration moves the source file and its metadata to the separate `ertSource` store and removes the embedded copy only in the same successful IndexedDB transaction. If a different source file already exists for the same model ID, the migration aborts instead of overwriting either version.

A new regression test, `upgrade/tests/indexeddb-migration.test.js`, creates a real schema-version-6 IndexedDB database and opens it through the application's version-7 database code. It checks that existing sample, settings, sync-queue, VES and ERT data survive; new stores are created; legacy VES interpretations and ERT source CSV files are separated; conflicting source copies roll back atomically; and backup snapshots retain the migrated records. The test also confirms a missing nitrate value remains `null`, not zero.

[CI run #44088353445](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44088353445) on that commit completed successfully:
- Web/scientific tests: **115 passed, 0 failed**; production web build and artifact upload passed.
- Android: debug APK build passed; the API 35 emulator installed and launched the original-identity package `com.nigerdeltawq.mobile`. The workflow observed a live app process and resumed `com.nigerdeltawq.mobile/.MainActivity`. The isolated preview package `com.nigerdeltawq.mobile.preview2` also built and launched successfully.
- Windows: NSIS installer generation and artifact upload passed. Installer creation is not physical Windows installation/runtime acceptance.

Artifacts from run #44088353445 (uploaded ZIP sizes):
- Web `ndwq-integrated-web`: 301,330 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44088353445/artifacts/14330407191); SHA-256 `88c88e67b17685351b930a19516314e9b38605b97d372bff258ec419ad75319b`; expires 1 December 2026 at 13:00:21 UTC.
- Android `ndwq-integrated-android-debug-apk`: 8,081,006 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44088353445/artifacts/14329574735); SHA-256 `d7f83be72b8e4c6f96bc792b04ea7fa8cc4a032fe8f8cf1262d82f70c40d2b2a`; expires 1 December 2026 at 13:04:23 UTC.
- Windows `ndwq-integrated-windows-desktop`: 95,587,137 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44088353445/artifacts/14329679660); SHA-256 `48f2680a182b1d383613b44c6a042cac6161fc7b8ca557fb35c8e5602c11c8b9`; expires 1 December 2026 at 13:02:10 UTC.

Android identity/signing evidence from this run:
- Original-identity APK: package `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, launcher `com.nigerdeltawq.mobile.MainActivity`; APK SHA-256 `92da0cde3efdc09792b8f1a9e6511df96a479a17a628b0d6192a4345a6d873f5`.
- The APK is signed with an Android **debug** certificate, SHA-256 fingerprint `e71224dfd44e30a53db8a755a64fa693c5b5391e56012d4d98c97991376a5154`. This is not a configured production signing identity and does not prove compatibility with the user's installed app.
- The preview APK has a separate package ID `com.nigerdeltawq.mobile.preview2`; it is for side-by-side testing, not an update.

This is a successful CI/emulator build check, not a release approval. Physical Android visual/core-workflow acceptance, signer compatibility and production signing, real-device backup/restore, Windows installation/runtime, public web deployment/browser acceptance, and scientific reference/calibration sign-off remain outstanding. Do not uninstall, clear app data or install over an existing phone copy as part of this CI result.


## Latest backup/restore regression and multi-platform CI — 18 November 2026

The branch now validates backup record primary keys before beginning a restore. NDWQ backup stores use non-empty string IDs and finite numeric IDs (including the auto-increment sync queue); boolean, object, array, blank-string and non-finite keys are rejected during preview rather than being allowed to fail later as IndexedDB write errors.

`upgrade/tests/backup.test.js` now exercises a full backup/replace-restore round trip across all nine stores. The fixture verifies preservation of samples and `null` measurements, settings, sync queue entries, raw VES readings, separate VES interpretations, ERT model cells and original CSV source content, vulnerability records and saved WQI snapshots. Additional tests verify Merge skips an existing ID without overwriting it, partial Replace leaves stores omitted from the backup untouched, and an empty Replace backup is rejected before current records are cleared.

[CI run #44302004508](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44302004508) completed successfully on exact branch commit `1c8084d75ccdd9a0dda1d8ffc58af5af8e0ba812`. Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open and draft; it is not merged.

- `web-and-tests`: **120 tests passed, 0 failed**; web production build and artifact upload passed.
- `android`: debug APK build, API 35 emulator boot, original-identity APK install/launch, preview APK build/launch and artifact upload all passed. Original package `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, version code `1`, version name `1.0`, launcher `com.nigerdeltawq.mobile.MainActivity`. The original APK SHA-256 is `3d1748a8c0f9033ac1f525f45d866db95dfb52d0f310c63c8b620669d350340a`. Its debug signing certificate SHA-256 fingerprint is `5884a3636f39bd8f7b5e6f8c2c461adc22c013ff649612532d392a848e9341e3`.
- `windows-desktop`: NSIS installer generation and upload passed. Installer name `Niger-Delta-WQ-Setup-1.0.0.exe`; no code-signing certificate was configured.

Artifacts from run #44302004508 (sizes are uploaded ZIP artifact sizes):
- Web `ndwq-integrated-web`, ID `14426367566`, 301,361 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44302004508/artifacts/14426367566); expires 2 December 2026 at 12:15:05 UTC.
- Android `ndwq-integrated-android-debug-apk`, ID `14425503693`, 8,081,068 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44302004508/artifacts/14425503693); expires 2 December 2026 at 12:19:30 UTC. The archive contains the original-identity debug APK, the side-by-side preview APK and build/signing metadata. Preview package ID is `com.nigerdeltawq.mobile.preview2`; preview APK SHA-256 is `74a4d50467a3ee152cd2ec7675bf3203140cce080a13256786ce4644cc20ca1e`.
- Windows `ndwq-integrated-windows-desktop`, ID `14426368029`, 95,587,126 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44302004508/artifacts/14426368029); expires 2 December 2026 at 12:17:07 UTC.

This verifies a same-commit three-platform CI build and emulator launch smoke test, not a production release. The Android artifact remains debug-signed; compatibility with the certificate on the user's installed app and an approved persistent production signing key are unverified. Physical Android first-screen/core-workflow acceptance and backup/restore against actual phone data remain untested. The Windows installer has not been installed/runtime-tested on a real Windows machine. The web artifact has not been deployed to an accessible public destination or browser-tested there. Scientific references, local DRASTIC calibration assumptions and formal acceptance sign-off remain outstanding.

Retain the existing product limitations: ERT inversion is not implemented; imported inversion products and their interpolation are not raw-field-data inversion; DRASTIC classes are screening bands requiring local justification; WQI alone does not establish potability. Do not install the debug APK over an existing phone installation, uninstall the current app or clear its data based on this CI result.

## 9. Defect and evidence log

| Issue ID | Platform / device | Test ID | Severity (Critical / High / Medium / Low) | Expected result | Actual result | Evidence / log | Owner | Status |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

For each failure, include exact steps to reproduce, test data (sanitized), app/build SHA, device/OS/browser details and relevant logs. Do not attach credentials, private keys or unredacted sensitive records.

## 10. Release decision and sign-off

### Mandatory no-go gates

Do not approve a production release if any of the following is true:

- [ ] A critical/high defect causes data loss, incorrect scientific calculations, wrong coordinate interpretation or a security/privacy exposure.
- [ ] Backup and restore have not passed on the intended target platforms.
- [ ] Android production package identity, signing and safe update/data-migration behavior remain unverified.
- [ ] Windows installation and runtime have not been tested on a real supported Windows device.
- [ ] The production web deployment and exact deployed build have not been verified.
- [ ] Required scientific reference datasets have not been independently checked.
- [ ] Open defects, unsupported features or scientific limitations are being hidden or described inaccurately.
- [ ] Required user documentation, support/rollback plan and release owner approval are missing.

### Acceptance summary

| Platform | CI build check | Physical/device acceptance | Backup/restore | Scientific reference checks | Result |
|---|---|---|---|---|---|
| Android | Pass on CI commit recorded above | Not yet recorded | Not yet recorded | Not yet recorded | Pending |
| Windows desktop | Installer build passed on CI commit recorded above | Not yet recorded | Not yet recorded | Not yet recorded | Pending |
| Web | Tests and production build passed on CI commit recorded above | Deployment/browser acceptance not yet recorded | Not yet recorded | Not yet recorded | Pending |

**Final decision:** Not approved / Approved with documented exceptions / Approved for release

**Release owner:** ____________________  
**QA / acceptance lead:** ____________________  
**Scientific reviewer:** ____________________  
**Date:** ____________________  
**Approved build SHA:** ____________________  
**Outstanding exceptions and expiry dates:** ____________________

Approval must refer to one exact build SHA. Any new code change after acceptance requires the affected tests to be rerun.


## 11. Coordinate-format regression and latest same-commit multi-platform CI — 19 November 2026

The branch head is `2bd19247813d1ab108bd665cfdcffe9aa2e7b461` (`fix(coordinates): preserve partial entries when changing format`). Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open and draft, targeting `ndwq-desktop-build-integration`; it has not been merged.

The coordinate-format regression fix converts each populated axis independently when changing DD, DMS or DDM. An empty latitude or longitude remains empty; the populated axis is converted using its own axis limit and the selected N/S or E/W hemisphere. Invalid partial input rejects the format change without silently reinterpreting the value. The regression suite includes separate latitude-only and longitude-only cases, southern/western hemisphere preservation, invalid partial-input rejection, WGS84 UTM round-trip checks, and an independent PROJ/EPSG:32632 reference control.

[CI run #44523260517](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44523260517) completed successfully on this exact branch-head commit:

- `web-and-tests`: **124 passed, 0 failed**; production web build and artifact upload succeeded.
- `android`: debug APK build succeeded; API 35 emulator installed and launched the original-identity package `com.nigerdeltawq.mobile` (`Niger Delta WQ`) and the separate preview package `com.nigerdeltawq.mobile.preview2`. The original launcher activity `com.nigerdeltawq.mobile.MainActivity` was observed as the resumed activity. APK metadata and debug certificate were recorded.
- `windows-desktop`: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` was generated and uploaded. The workflow explicitly reported that no code-signing certificate was configured.

Artifacts from run #44523260517 (sizes are uploaded ZIP artifact sizes):

- Web `ndwq-integrated-web`, ID `14528891642`, **301,488 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44523260517/artifacts/14528891642); expires **3 December 2026 at 12:22:49 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `14529516754`, **8,081,134 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44523260517/artifacts/14529516754); expires **3 December 2026 at 12:27:16 UTC**. The archive contains the original-identity debug APK, side-by-side preview debug APK and build/signing metadata.
- Windows `ndwq-integrated-windows-desktop`, ID `14529401732`, **95,587,261 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44523260517/artifacts/14529401732); expires **3 December 2026 at 12:24:33 UTC**.

Android identity/signing evidence from the run:

- Original package: `com.nigerdeltawq.mobile`; label: `Niger Delta WQ`; launcher: `com.nigerdeltawq.mobile.MainActivity`.
- Original debug APK SHA-256: `c0ab22b15b057398903033c455c424ba00afc2cf5fb4bebe96fdc08c52f03ff0`.
- Debug certificate SHA-256 fingerprint: `cd468ee5cfedd72647e41cdc2d4d8f26c3d57e3af75c9faed5c4073e62713a30`.
- The certificate subject is Android Debug. It is not a persistent production signing identity and does not establish compatibility with the user's installed app.
- Preview package: `com.nigerdeltawq.mobile.preview2`; preview APK SHA-256: `2d63c4c1c2df4d90c000bcf3075c6427d315d17a7476d0a5034b4266d1c28887`.

The specifically requested earlier [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209), on commit `0e81667b0876f6d3373fd4aa7b8d227843448676`, is complete but **failed**. Its exact Android step, `Launch APK in Android emulator`, failed after the emulator booted: the settings service returned `Broken pipe (32)` and ADB exited with code `224`. The Android artifact upload was skipped. Its web and Windows artifacts uploaded, but there was no Android APK artifact for that run. The later successful run #44523260517 verifies the corrected emulator workflow on the current branch-head commit; it does not retroactively make the earlier run successful.

This is a same-commit three-platform CI pass and emulator launch smoke test, not production or device acceptance. The web build artifact has **not** been deployed to an accessible public URL. The Windows installer has **not** been installed/runtime-tested on a real Windows computer. Android physical-device first-screen/core-workflow acceptance, a recoverable backup/restore against actual device data, production signing, and compatibility with the currently installed app remain unverified. Do not uninstall, clear app data or install the debug APK over an existing phone installation based on this CI result.

Retain the scientific limitations: ERT inversion is not implemented; imported inversion results and interpolation are not a field-data inversion; DRASTIC bands require local hydrogeological justification; WQI alone does not establish potability. Scientific reference/calibration review and formal sign-off remain outstanding.


## Canonical coordinate CRS and UTM hemisphere validation — 22 November 2026

The coordinate workflow now records the canonical storage reference system explicitly as **WGS84 geographic EPSG:4326** in the coordinateStorageCRS field whenever a complete coordinate pair is validated. The existing coordinateCRS field continues to retain the user's selected display CRS, so derived UTM display metadata is not confused with the stored latitude/longitude values. The coordinate panel labels this as a derived display CRS and identifies EPSG:4326 as the canonical storage CRS.

The UTM display selector supports Zones 31 and 32 in both hemispheres. A selected UTM hemisphere that conflicts with the entered latitude is rejected with a visible validation message rather than displaying a derived EPSG code that disagrees with the saved CRS label. Regression tests cover EPSG:4326 metadata, storage/backup restoration for VES, ERT and sample records, northern and southern UTM EPSG codes, and invalid hemisphere/zone selections. This test fixture verifies persistence of sample coordinate metadata; it does not by itself prove that the source application's sample-entry screen captures coordinates.

The immediately preceding branch-head commit was efb34fbf318c6a60a17e3c929af67c2293a5c856. [CI run #44904683689](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44904683689) completed successfully on that commit: web/scientific tests passed (125/125), Android debug APK build and API 35 emulator install/launch passed for the original and preview package identities, and the Windows NSIS installer build/upload passed. Artifacts (uploaded ZIP sizes):

- Web ndwq-integrated-web, ID 14707017514, 301,488 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44904683689/artifacts/14707017514); expires 5 December 2026 at 12:35:57 UTC.
- Android ndwq-integrated-android-debug-apk, ID 14707940692, 8,081,122 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44904683689/artifacts/14707940692); expires 5 December 2026 at 12:40:28 UTC.
- Windows ndwq-integrated-windows-desktop, ID 14707571758, 95,587,175 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/44904683689/artifacts/14707571758); expires 5 December 2026 at 12:37:29 UTC.

These are build artifacts and CI/emulator evidence only. The Android APK remains debug-signed; signing compatibility with the installed phone app and production signing are not established. Physical-device acceptance, actual phone backup/restore, Windows installation/runtime, accessible web deployment/browser acceptance and scientific sign-off remain outstanding. PR #2 remains open and draft. No merge, production deployment, release publication or signing-key change was performed.


## Missing-coordinate coercion guard and latest same-commit CI — 23 November 2026

Coordinate conversion APIs now reject blank strings, whitespace-only strings, null, undefined, booleans, non-finite numbers and non-numeric types before numeric coercion. This prevents JavaScript conversions such as `Number('')`, `Number(null)` and `Number(false)` from silently creating zero-valued coordinates. The guard covers DD/DMS/DDM parsing, decimal formatting, UTM zone selection and validation, WGS84-to-UTM conversion, and UTM-to-WGS84 conversion. Regression tests exercise missing/invalid inputs across these entry points; existing positive coordinate, hemisphere, UTM round-trip and independent PROJ reference tests remain in place.

The earlier specifically requested [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is complete and failed on its Android launch step after ADB reported a settings-service broken pipe and exit code 224; the Android artifact upload was skipped. The subsequent current-head [run #45022240411](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45022240411), on commit `36e8d36197c086c5950e26be8adedfb767539a4f`, passed all three platform jobs:

- Web/scientific tests: **127 passed, 0 failed**; production web build and artifact upload passed.
- Android: original-identity debug APK built; API 35 emulator boot, install and launch passed. The logs observed process `2162` and resumed activity `com.nigerdeltawq.mobile/.MainActivity`. The isolated preview package `com.nigerdeltawq.mobile.preview2` also installed and launched.
- Windows: NSIS installer build and artifact upload passed.

Artifacts from run #45022240411 (GitHub-uploaded ZIP archive sizes):

- Web `ndwq-integrated-web`, ID `14754456786`, **301,735 bytes**, SHA-256 `17e9e48b362ea96d2eeb2bf545cac70bfecf36b204cb5f793fd53264bb865236`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45022240411/artifacts/14754456786); expires **6 December 2026 at 12:26:23 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `14754283113`, **8,081,294 bytes**, SHA-256 `23acb6e81342d1646e90850975dcb757bedeebc94c83145cab49004e4b1f5c87`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45022240411/artifacts/14754283113); expires **6 December 2026 at 12:30:08 UTC**.
- Windows `ndwq-integrated-windows-desktop`, ID `14753808090`, **95,587,429 bytes**, SHA-256 `490b736351c7fc1198c55b5a26c3e4453e93299c13322edf5b309adfd75a0236`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45022240411/artifacts/14753808090); expires **6 December 2026 at 12:28:02 UTC**.

The original APK metadata confirms package `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, launcher `com.nigerdeltawq.mobile.MainActivity`. Its certificate fingerprint is `281144bed5e4ddb26bcd8473049601a2ed2cf4768a61e313b717f72e605d950f`, with subject `Android Debug`. This remains a CI debug certificate, not a persistent production signing identity; compatibility with the APK already installed on the user's phone is not established. The artifact above is a ZIP containing the APK(s) and metadata, not a direct standalone APK URL.

This CI pass supersedes the failed earlier emulator run for current-branch build evidence, but does not retroactively change that failed run. It does not establish physical-device first-screen/core-workflow acceptance, safe update or backup/restore on actual phone data, Windows installation/runtime on a real PC, public web deployment/browser acceptance, or scientific review/sign-off. PR #2 remains open and draft; no merge, public release, deployment, signing-key change or production signing was performed. Retain the existing scientific limitations: ERT inversion is not implemented, imported inversion/interpolation is not field-data inversion, DRASTIC bands require local justification, and WQI alone does not establish potability.


## Latest coordinate validation and Android emulator CI evidence — 24 November 2026

The branch-head commit `8c174c1112428f5d68578b64fa5ae7ab058263cd` (`fix(coordinates): reject missing values before numeric conversion`) completed [CI run #45172861557](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45172861557) successfully on the exact commit. All three required jobs passed:

- `web-and-tests`: **128 tests passed, 0 failed**; Vite production build and web artifact upload passed.
- `android`: debug APK build, API 35 emulator boot/core-service readiness, original-identity APK installation and launch, preview APK build/launch, and APK artifact upload passed. The original package was `com.nigerdeltawq.mobile`, version code `1`, version name `1.0`, label `Niger Delta WQ`, launcher `com.nigerdeltawq.mobile.MainActivity`. The logs observed the original launcher activity as `topResumedActivity`; the preview package was `com.nigerdeltawq.mobile.preview2`.
- `windows-desktop`: NSIS installer generation and artifact upload passed. The build log explicitly says no code-signing certificate was configured.

Artifacts from run #45172861557 (GitHub-uploaded ZIP archive sizes):

- Web `ndwq-integrated-web`, ID `14817847521`, **301,819 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45172861557/artifacts/14817847521); expires **7 December 2026 at 12:17:49 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `14817328212`, **8,081,391 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45172861557/artifacts/14817328212); expires **7 December 2026 at 12:22:12 UTC**. The ZIP contains the original-identity debug APK, isolated preview debug APK and signing/build metadata.
- Windows `ndwq-integrated-windows-desktop`, ID `14817588349`, **95,587,620 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45172861557/artifacts/14817588349); expires **7 December 2026 at 12:19:28 UTC**.

Android signing metadata from the same run identifies the original APK as debug-signed, with certificate subject `Android Debug` and SHA-256 certificate fingerprint `9c5904d2dcb7c6720d1b21b7836e89c9f31ebc853ca44245469bfc59c8a892ac`. This is not a production signing identity and does not prove compatibility with the APK already installed on a physical phone.

The specifically requested [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) on commit `0e81667b0876f6d3373fd4aa7b8d227843448676` is complete and **failed**. Its Android job built the APK, but the emulator did not become available to ADB: logs reported inability to connect to the ADB daemon on port 5037, repeated ADB exit-code 1 responses, then a settings-service `Broken pipe (32)` and ADB exit code 224. The exact `Launch APK in Android emulator` step failed and Android artifact upload was skipped. This is an emulator/ADB startup failure, not evidence that the app's launcher activity itself crashed. Later current-branch runs #45022240411 and #45172861557 passed the improved API 35 emulator launch workflow; they do not retroactively change the earlier run's failure.

A workflow reliability cleanup is included with this documentation update: the `/dev/kvm` hardware-acceleration preflight belongs only in the Android job. It was unnecessarily duplicated in `web-and-tests`, making a web-only test/build job fail on a runner without KVM even though that job does not start an emulator. A regression test now asserts that KVM is required only by the Android job. The cleanup commit's own CI result is pending until its workflow run completes.

This is same-commit CI and emulator process/activity evidence, not physical-device acceptance. It does not establish physical Android first-screen/core-workflow acceptance, safe update compatibility, production signing, or backup/restore on actual phone data. The Windows installer has not been installed/runtime-tested on a real Windows machine. The web artifact has not been deployed to an accessible URL or browser-tested there. Scientific reference checks, local DRASTIC calibration justification and formal sign-off remain outstanding. PR #2 remains open and draft.

Retain the scientific limitations: ERT inversion is not implemented; imported inversion results and interpolation are not field-data inversion; DRASTIC bands require local hydrogeological justification; WQI alone does not establish potability. Do not uninstall, clear app data or install a debug APK over an existing phone installation based on CI evidence.


### Water-quality sample coordinate capture — 25 November 2026

The water-quality sample workflow now uses the same DD/DMS/DDM coordinate control as the VES, ERT and vulnerability workspaces. This closes a gap found during the sample-entry audit: the original sample form accepted only plain latitude/longitude text and converted it directly with Number(), so it did not preserve the entered format, hemisphere, datum or display CRS.

Implemented in the coordinate-system upgrade branch:

- Manual sample creation and editing accept DD, DMS and DDM, separate N/S and E/W selectors, WGS84 datum selection and a geographic or derived WGS84 UTM display CRS.
- The sample storage boundary validates coordinate pairs, rejects partial or unsupported datum/CRS values, stores canonical latitude/longitude in WGS84 geographic decimal degrees (EPSG:4326), and retains the original coordinate text, format and hemispheres.
- When editing an existing record, the original entry is restored into the coordinate controls. Legacy records without coordinate metadata reopen as DD; hemisphere is inferred from the sign of their stored numeric coordinates.
- Bulk CSV/Excel import can map coordinate format, hemisphere, datum and display-CRS columns. If no coordinate-format column is mapped, DD is assumed. Import validation is performed by the same storage boundary as manual entry.
- Sample CSV and GeoJSON exports now include coordinate-format/original-entry/CRS metadata while retaining canonical numeric geometry. CSV cells are quoted and formula-like text values are prefixed to reduce spreadsheet formula-injection risk.
- Regression tests cover DMS storage, DDM south/west import, canonical CRS, edit/clear behavior, invalid metadata, original-value retention and CSV/GeoJSON exports.

The implementation is committed for CI verification. It does not retroactively assign a datum or CRS to historical records that lack those fields; review those records before treating their locations as WGS84 GIS data. The UTM selection is a derived display CRS only; canonical sample storage remains EPSG:4326. CI success will not substitute for checking sample entry, import and export on the physical Android device and supported browsers.


The sample-import follow-up also normalizes case and spacing in DD/DMS/DDM and WGS84 CRS labels, and infers S/W hemispheres from signed decimal-degree strings when an import file has no separate hemisphere columns. Explicit mapped hemisphere columns still take precedence; conflicting signed values are rejected rather than silently rewritten.


### Sample-coordinate workflow integration — CI evidence on 25 November 2026

The sample-entry, import, storage and export integration was validated on commit \`ea9c8d2e7c167214fc7ac9e4bf01d6af72523b9a\` by [workflow run #45620155992](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45620155992). All three platform jobs completed successfully on that exact commit:

- \`web-and-tests\`: **136 passed, 0 failed**; production Vite build and web artifact upload passed.
- \`android\`: original-identity debug APK built; API 35 emulator installed and launched the original app. The observed package was \`com.nigerdeltawq.mobile\`, version code 1, version name 1.0, label \`Niger Delta WQ\`, launcher \`com.nigerdeltawq.mobile.MainActivity\`. The launch step returned \`Status: ok\`, process 2116 was observed, and the original launcher activity was reported as top-resumed. The isolated preview package \`com.nigerdeltawq.mobile.preview2\` also installed and launched.
- \`windows-desktop\`: NSIS installer \`Niger-Delta-WQ-Setup-1.0.0.exe\` was generated and uploaded. The build log states that no code-signing certificate was configured.

Artifacts from run #45620155992 (GitHub-uploaded ZIP archive sizes):

- Web \`ndwq-integrated-web\`, ID \`15024007296\`, **303,181 bytes**, SHA-256 \`5b2077ae6a6d1e9ea21d93a02364edd32ff4ce3cc3a26c4fb086939fae721d54\`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45620155992/artifacts/15024007296); expires **9 December 2026 at 13:06:30 UTC**.
- Android \`ndwq-integrated-android-debug-apk\`, ID \`15024900649\`, **8,084,222 bytes**, SHA-256 \`9b2cc72aa6a878ba0f4701bfe7d6cd51407d3b1280e2bef302a64c67cfc647ce\`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45620155992/artifacts/15024900649); expires **9 December 2026 at 13:10:50 UTC**. The ZIP contains the original-identity debug APK, side-by-side preview APK and build/signing metadata.
- Windows \`ndwq-integrated-windows-desktop\`, ID \`15025085159\`, **95,588,487 bytes**, SHA-256 \`5472f74fd6446a4e2a158ddabff62a6ca518d4e327a3cfcdfbd0d8966da3e250\`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45620155992/artifacts/15025085159); expires **9 December 2026 at 13:08:24 UTC**.

Original Android debug APK SHA-256: \`0420c65d687fb8a484daaa98c02580bbf6d2385414647676e406b4edf8ed90e5\`. Its certificate subject is \`Android Debug\`; certificate SHA-256 fingerprint: \`2a4aece0c4afea8a952fa701cf0cee496eae1260554d604d22a98855e36c3475\`. This is CI debug-signing evidence only, not a persistent production signing identity and not proof of compatibility with the app installed on the user's phone.

The follow-up commit \`7674353a5207c5e7c776e9646e0fce6203dce81b\` adds regression coverage for signed decimal-string imports without hemisphere columns and case/spacing normalization of coordinate-format and CRS labels. Its CI verification is pending; the preceding 136-test and three-platform pass above applies to \`ea9c8d2\`, not to that follow-up commit.

These results do not establish physical-phone visual acceptance, real-device backup/restore, Windows installation/runtime on a physical computer, web deployment/browser acceptance, production signing, safe update compatibility, or scientific sign-off. Do not uninstall, clear app data or install the debug APK over an existing phone installation based on this CI result. PR #2 remains open and draft.


## Bulk-import numeric cell integrity — 25 November 2026

A review of the CSV/Excel sample importer found that whitespace-only parameter cells were not treated as blank. JavaScript numeric coercion can turn a whitespace-only string into `0`, incorrectly recording a measurement that was never supplied. Boolean spreadsheet cells could also coerce to numeric zero. The importer now uses a shared numeric-cell parser: null, empty and whitespace-only cells are skipped; genuine numeric zero is retained; booleans, non-numeric values and non-finite values are rejected with a row-level import error. Whitespace-only mapped metadata cells are ignored, while partially supplied coordinate pairs still fail validation in sample storage.

Regression coverage is in `upgrade/tests/import-values.test.js` and verifies blank-cell handling, preservation of real zero values, rejection of booleans/non-finite values, and that the importer uses the guards in both metadata and parameter mapping. The patch is committed for CI verification; the preceding baseline below is not evidence that this new patch has passed.

### Pre-patch multi-platform baseline — commit `8e753353b9eb9c3ccd67669cb77daef301a875c4`

[Workflow run #45621267475](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45621267475) completed successfully on this exact commit:

- `web-and-tests`: **137 passed, 0 failed**; production web build and artifact upload passed.
- `android`: original package `com.nigerdeltawq.mobile` built and installed; API 35 emulator launch returned `Status: ok`, with `com.nigerdeltawq.mobile/.MainActivity` observed as top-resumed. The side-by-side preview package `com.nigerdeltawq.mobile.preview2` also launched. The APK is debug-signed; certificate SHA-256 fingerprint `6cfbebac47c6e3e39df09a2014fdd27c7a59c485e772b5a790ab8cf469453dca`.
- `windows-desktop`: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` generated and uploaded; CI log confirms no code-signing certificate was configured.

Artifact metadata (uploaded ZIP archive sizes):

- Web `ndwq-integrated-web`, ID `15025065778`, **303,260 bytes**, SHA-256 `788319066c29bf73d4e5f75a56516d8ae500b4f1b109f5d56fbc18ca3734f556`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45621267475/artifacts/15025065778); expires **9 December 2026 at 13:13:14 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15023983689`, **8,084,381 bytes**, SHA-256 `584548b1ac631607586c52104ff7cc3ba581e01a541686a5a662ef4ceef2be87`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45621267475/artifacts/15023983689); expires **9 December 2026 at 13:17:12 UTC**.
- Windows `ndwq-integrated-windows-desktop`, ID `15025171075`, **95,588,806 bytes**, SHA-256 `27ebf9bf3d46172fc9aa50543976ce45bf3c0e307ee0b1d9bb8b6514618e7bea`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45621267475/artifacts/15025171075); expires **9 December 2026 at 13:14:37 UTC**.

The earlier specifically requested [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is complete and failed in its Android launch job: the emulator reached boot-complete, but the subsequent ADB settings-service command returned `Broken pipe (32)` and ADB exit code 224 before an APK artifact could be uploaded. This failure is retained as historical evidence; the later run above demonstrates the corrected boot-and-launch sequence on a later commit.

These CI results do not establish physical-phone visual acceptance, production signing, compatibility with an existing installation, real-device backup/restore, Windows installation/runtime on a physical computer, web deployment/browser acceptance or scientific sign-off. Do not uninstall, clear data or install a debug APK over an existing phone installation.

## Multi-platform CI verification — 25 November 2026

[Workflow run #45623473549](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45623473549) completed successfully on branch commit `fb4e8f7acb2241aab58927501e6af2ff63746d9a`. The exact same commit passed all three required CI jobs:

- `web-and-tests`: **141 passed, 0 failed**; production web build and artifact upload passed.
- `android`: original-identity debug APK built; API 35 emulator booted; package `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, and launcher `com.nigerdeltawq.mobile.MainActivity` were verified. The original launcher activity was observed as top-resumed. The isolated preview package `com.nigerdeltawq.mobile.preview2` also installed and launched. The original APK is debug-signed; certificate SHA-256 fingerprint `a832195a7e58b7ac1763f8c5a95948d2db1cf3911cbec701d85593e15055c682`.
- `windows-desktop`: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` generated and uploaded. The log explicitly reports that no code-signing certificate was configured; publishing was disabled.

Artifact metadata (GitHub-uploaded ZIP sizes):

- Web `ndwq-integrated-web`, ID `15026517040`, **303,363 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45623473549/artifacts/15026517040); expires **9 December 2026 at 13:26:06 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15028255983`, **8,084,730 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45623473549/artifacts/15028255983); expires **9 December 2026 at 13:30:47 UTC**. The ZIP contains the original-identity debug APK, separate preview APK and build/signing metadata.
- Windows `ndwq-integrated-windows-desktop`, ID `15026737005`, **95,588,727 bytes**; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45623473549/artifacts/15026737005); expires **9 December 2026 at 13:27:58 UTC**.

The specifically requested earlier [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains a completed historical failure. Its Android emulator reached boot-complete, but the third ADB settings animation-scale command returned `Broken pipe (32)` and ADB exit code 224; the launch verification and Android artifact upload were skipped. The newer run above completed the revised boot/readiness sequence and successfully launched both package variants.

This successful run establishes CI builds and emulator smoke tests only. It does not establish physical-phone visual acceptance, production signing or compatibility with an existing installation, real-device backup/restore, Windows installation/runtime on a real computer, web deployment/browser acceptance, or scientific sign-off. Do not uninstall, clear data or install the debug APK over the existing phone app.

## Bulk-import coordinate mapping reset — 26 November 2026

A follow-up audit found that the importer merged newly detected metadata columns into the previous file's mapping state. When a user loaded a second CSV/Excel file with a different header set, old latitude/longitude, hemisphere, format or CRS mappings could remain selected even though those columns no longer existed in the new file. The row importer then looked up the stale header, received an undefined cell and could save a sample without the coordinates the user expected to import.

Metadata alias detection is now a pure helper, and each newly loaded file replaces the complete metadata mapping with a fresh detection result. Every supported metadata field is initialized explicitly; fields not present in the new file return to “Not mapped” rather than inheriting stale selections. Regression tests cover coordinate aliases, all metadata fields, file-to-file mapping reset, and the ImportPage wiring. CI verification for this follow-up commit is pending; the successful run above applies to the parent commit only.



### Coordinate-import mapping fix — CI verification on 26 November 2026

The follow-up commit `de9119c1ad92c91129aa42091fda5506926813f8` was verified by [workflow run #45822338169](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45822338169). All three required jobs passed on this exact commit:

- `web-and-tests`: **143 tests passed, 0 failed**; production web build and artifact upload passed.
- `android`: original-identity debug APK built and installed on the API 35 emulator. Package `com.nigerdeltawq.mobile`, version code 1, version name 1.0 and launcher `com.nigerdeltawq.mobile.MainActivity` were verified. The launch command returned `Status: ok`, and the original launcher activity was observed as `topResumedActivity`. The isolated preview package `com.nigerdeltawq.mobile.preview2` also launched. Original APK signing certificate subject: `Android Debug`; certificate SHA-256 fingerprint `8793b5cf066ac4216eefaa0399a6a71efefcbf592767c091ac5e41907e93781e`.
- `windows-desktop`: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` generated and uploaded. The build log confirms no code-signing certificate was configured; publishing was disabled.

Artifacts from run #45822338169 (GitHub-uploaded ZIP archive sizes):

- Web `ndwq-integrated-web`, ID `15118695786`, **303,416 bytes**, SHA-256 `386cd41be1151d1a85a748a335b1562fd0f280ae7b17cf0c6386c41f2dc5312e`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45822338169/artifacts/15118695786); expires **10 December 2026 at 12:43:56 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15117834444`, **8,088,375 bytes**, SHA-256 `f201b500ac35996954f66e7b025bc88f6bbf551060ddf6bc586317c9e1ae183a`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45822338169/artifacts/15117834444); expires **10 December 2026 at 12:48:18 UTC**. The ZIP contains the original-identity debug APK, isolated preview APK and build/signing metadata.
- Windows `ndwq-integrated-windows-desktop`, ID `15118303358`, **95,592,225 bytes**, SHA-256 `580215ea0a6951ae32f76b7ded8aeb414ca1e35a1846bf39839b96c7e2416d74`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45822338169/artifacts/15118303358); expires **10 December 2026 at 12:45:47 UTC**.

This validates the importer metadata-mapping reset and its regression tests in CI. It does not establish human visual acceptance on a physical Android device, production signing or compatibility with an existing installation, real-device backup/restore, Windows installation/runtime on a real computer, web deployment/browser acceptance, or scientific sign-off. Do not uninstall, clear app data or install the debug APK over an existing phone installation. PR #2 remains open and draft.


### GeoJSON coordinate-reference safety — 26 November 2026

The sample GeoJSON exporter previously included any record with numerically valid latitude/longitude, even if a legacy record had no documented datum or canonical storage CRS. GeoJSON coordinates are interpreted as WGS84 longitude/latitude; exporting such an unreferenced record as a Point could therefore misrepresent its location.

The exporter now includes a sample only when it explicitly records datum `WGS84` and canonical storage CRS `EPSG:4326`, in addition to finite, in-range coordinates. Legacy samples with unknown coordinate reference metadata remain available in the CSV export with their recorded coordinate fields, but are omitted from GeoJSON until their reference system is verified. Regression coverage checks that a legacy unreferenced sample is excluded while a verified WGS84 sample is exported, and that both remain represented in CSV.

The change and test are committed on `ndwq-coordinate-system-upgrade`; CI verification is pending. This is a conservative export safeguard, not an automatic reassignment of historical coordinate systems. A user must establish the actual datum/CRS before such records can be safely exported as GIS features.


## Independent GOD vulnerability workflow — 26 November 2026

The branch now includes a separate GOD assessment workspace at `/god`, separate from the existing DRASTIC screen at `/vulnerability`. The two methods use independent inputs and calculation paths: a GOD assessment requires only G, O and D ratings; a DRASTIC assessment continues to require its own seven ratings. Neither method reads or derives its values from the other's saved records.

The GOD engine computes `G × O × D`, validates the published factor ranges (G 0–1, O 0.4–1, D 0.6–1), and classifies the resulting 0–1 index using negligible, low, moderate, high and extreme bands. The workspace saves GOD records separately by method tag in the existing vulnerability store, lists only GOD records, and exports a GOD-only CSV. Coordinates are optional. Factor ratings remain investigator-entered: the application does not automatically infer confinement, vadose-zone lithology or depth ratings from VES/ERT or water chemistry.

Method reference: Foster, S., Hirata, R., Gomes, D., D’Elia, M. & Paris, M. (2002), *Groundwater Quality Protection*, World Bank, Technical Guide B1, Figure 1.2, pp. 22–23. The guide specifies the three-factor product and the stated factor scales. The index is an intrinsic-vulnerability screening indicator, not a contamination probability. The selected aquifer, depth/strike interpretation, predominant or limiting overlying lithology, and local geological assumptions must be recorded and reviewed.

The GOD engine, UI, navigation and regression tests have been committed on `ndwq-coordinate-system-upgrade`. CI verification is pending; do not treat this feature as tested until a workflow run passes on the exact resulting commit. It has not been physically accepted on Android or Windows.


## GOD / DRASTIC record isolation and CI evidence — 26 November 2026

A follow-up audit found that the shared vulnerability store was method-tagged, and the GOD screen already listed only GOD records, but the DRASTIC screen and DRASTIC CSV exporter initially included every record in that store. That could display a GOD record as a blank DRASTIC score and create misleading rows in a DRASTIC export.

The DRASTIC page now lists only records tagged `DRASTIC intrinsic vulnerability screening`; the DRASTIC exporter applies the same filter. For backward compatibility, legacy records without a method tag are retained in DRASTIC lists/exports only when they have the expected DRASTIC ratings array and a finite weighted score. GOD records are excluded. A regression test covers a mixed GOD/DRASTIC/legacy record set.

On commit `e45e328a79b8a273ab06a5f178ca2a784613b00d`, the web/scientific test job passed 149 tests (0 failures) and the production web build succeeded; the Windows installer build/upload job succeeded. The Android job was cancelled while its emulator smoke-test script was booting the API 35 emulator because subsequent focused commits updated the branch and cancelled the older run. It did not complete original-identity launch verification or upload an Android artifact. These results do not validate the later DRASTIC-isolation commits.

The DRASTIC isolation source and regression test are committed after that run. A fresh exact-head workflow run is required for full three-platform verification. PR #2 remains draft/open and unmerged.


## Integrated multi-platform CI verification — 27 November 2026

The current branch head `d8d82b4344ad1e8dd4e8cd5a8f2bc8b469f98a32` passed [workflow run #45972767741](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45972767741). All three required jobs completed successfully on this exact commit:

- `web-and-tests`: **235 tests passed, 0 failed**; production web build and artifact upload passed.
- `windows-desktop`: NSIS desktop installer build and artifact upload passed.
- `android`: original-identity debug APK build passed; API 35 emulator boot and original-identity APK launch passed; package identity and debug signing-certificate metadata were recorded; the isolated preview APK was also built and uploaded.

Artifacts (GitHub-uploaded ZIP archive sizes):
- Web `ndwq-integrated-web`, ID `15185184086`, **322,448 bytes**; expires **11 December 2026 at 09:20:09 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15186315783`, **8,136,452 bytes**; expires **11 December 2026 at 09:23:43 UTC**.
- Windows `ndwq-integrated-windows-desktop`, ID `15185233406`, **95,607,516 bytes**; expires **11 December 2026 at 09:21:47 UTC**.

This is a same-commit CI and emulator milestone. It does **not** establish physical Android acceptance, production Android signing or update compatibility with existing installations, physical Windows installation/runtime, web deployment/browser acceptance, real-device backup/restore, or scientific sign-off. Do not uninstall, clear data or install this debug APK over an existing phone installation.

PR #2 remains open and draft; PR #6 remains open and draft. Neither has been merged. The next release gates remain the documented physical-device acceptance, safe backup/restore against retained user data, signing/update strategy, deployment, and scientific review.


## Latest integrated CI verification — 27 November 2026

The latest inspected branch head before the route-loading performance change was `700490e8db7f2042f41244501fbec05c81980ff8` on `ndwq-coordinate-system-upgrade`. [Workflow run #45973673429](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45973673429) completed successfully on that exact commit. All three required jobs passed:

- `web-and-tests`: **235 tests passed, 0 failed**; Vite production build and web artifact upload passed.
- `android`: original-identity debug APK built; API 35 emulator installed and launched it successfully; the app process and `topResumedActivity` were both observed. A separate `com.nigerdeltawq.mobile.preview2` APK was also built and launched.
- `windows-desktop`: NSIS installer generated and uploaded. The build log explicitly reports that no code-signing certificate is configured, so signing was skipped.

Android identity and signing evidence from this run:
- Original package: `com.nigerdeltawq.mobile`; label: `Niger Delta WQ`; versionCode `1`; versionName `1.0`; launcher `com.nigerdeltawq.mobile.MainActivity`.
- Original debug APK SHA-256: `8fc93cfe163f06b47e960500c22ff7f40b1fd4405ced060286949966ca9c5502`.
- CI debug certificate SHA-256 fingerprint: `4de3489fa02233f63960e464fe590154b475c25f58adcf86af156399e36aa92e`. This is a CI debug certificate, not a persistent release key and not evidence of compatibility with any existing phone installation.
- Original-identity emulator launch result: `Status: ok`; process observed; resumed activity observed. This verifies a CI emulator process/activity launch, not visual rendering or workflow acceptance by a person.

Artifacts (GitHub ZIP archive sizes and archive SHA-256):
- Web `ndwq-integrated-web`, ID `15185748981`, **322,448 bytes**, SHA-256 `2d96b71812e3610ac7e3da4627a5668209672b3649e46cb25314ddc68efd62f5`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45973673429/artifacts/15185748981); expires **11 December 2026 at 09:26:27 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15186935168`, **8,136,454 bytes**, SHA-256 `9894f53e820f4f1de369354d941633412c72fef3bb49e3bd08f829c429aea6cd`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45973673429/artifacts/15186935168); expires **11 December 2026 at 09:30:52 UTC**.
- Windows `ndwq-integrated-windows-desktop`, ID `15185992764`, **95,607,365 bytes**, SHA-256 `21ba767309cee46dbf37a7b91001d1ddd9abcdff07c1a2ecb5aaf9324e2fae06`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/45973673429/artifacts/15185992764); expires **11 December 2026 at 09:28:12 UTC**.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209), on commit `0e81667b0876f6d3373fd4aa7b8d227843448676`, is now complete with an Android-job failure. Its log shows the emulator booting, then the third animation-setting ADB call failed with `Broken pipe (32)`; the emulator-runner action exited with code 224 during its setup/teardown path before the embedded APK install/start commands ran. No Android APK artifact was uploaded by that run. This is an emulator-runner failure, not evidence that the NDWQ app itself crashed. The later custom bounded-emulator workflow on commit `700490e` completed the original-identity install/launch check successfully.

The web build also emitted a Vite warning: the main JavaScript chunk was **531.20 kB** minified and the separate XLSX chunk was **429.02 kB**. The main chunk exceeded Vite's 500 kB advisory threshold. Route-level lazy loading is being introduced to keep specialist workspaces out of the initial dashboard/sample-entry bundle; the resulting build and route behaviour must pass the next exact-commit CI run before this optimization is considered verified.

This run establishes same-commit web tests/build, Android debug build and emulator process/activity launch, and Windows installer generation. It does **not** establish physical Android acceptance, production Android signing or update compatibility with existing installations, physical Windows installation/runtime, public web deployment/browser acceptance, real-device backup/restore, or scientific sign-off. Do not uninstall, clear data or install any debug APK over an existing phone installation.

PR #2 remains open and draft; it has not been merged. PR #6 also remains unmerged. No production signing, deployment or public release was performed.

## Route-level loading and three-platform CI — 27 November 2026

Commit `a02a83b568914de02e1bc2469547bde1eae0c878` completed [workflow run #46002833084](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46002833084) successfully. The run is attached to PR #2 and the `ndwq-coordinate-system-upgrade` branch.

- `web-and-tests`: **238 tests passed, 0 failed**; production Vite build and web artifact upload passed.
- `android`: original-identity debug APK built; API 35 emulator install and launch passed. The emulator reported `Status: ok`, observed the app process and resumed activity `com.nigerdeltawq.mobile/.MainActivity`. A separate `com.nigerdeltawq.mobile.preview2` APK was also installed/launched in the emulator.
- `windows-desktop`: NSIS installer generated and uploaded. The build log explicitly says no code-signing certificate is configured and signing was skipped.

The route-level loading change reduced the initial JavaScript entry chunk from 531.20 kB to **222.64 kB**. The XLSX library remains a separate 429.02 kB chunk; specialist workspaces now produce route-specific chunks. This is a build-size result, not a browser performance measurement.

Artifacts (GitHub ZIP archive sizes and archive SHA-256):
- Web `ndwq-integrated-web`, ID `15198732596`, **333,765 bytes**, SHA-256 `3e91c9cc3ff73df41a92134a7203efc580e997704a12270cc837c7821f5289e3`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46002833084/artifacts/15198732596); expires **11 December 2026 at 12:56:57 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15199251829`, **8,153,484 bytes**, SHA-256 `d8a63b25c0038ad3789dc8e79e27aec953421e3818a57ae5aee2056c8436842d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46002833084/artifacts/15199251829); expires **11 December 2026 at 13:00:26 UTC**. The archive contains the original-identity debug APK, a separate preview APK and metadata. Original package is `com.nigerdeltawq.mobile`, versionCode `1`, versionName `1.0`; CI debug certificate SHA-256 fingerprint `377b42139871caf0000528afd9f565c88d332b465caa3be7e4223adf7d3b6fbb`.
- Windows `ndwq-integrated-windows-desktop`, ID `15199521040`, **95,610,043 bytes**, SHA-256 `56e8f89fb82b6ecfdcfaad517696c7c363da45777a1646cd4d75b47f3d4d9695`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46002833084/artifacts/15199521040); expires **11 December 2026 at 12:58:26 UTC**.

This is same-commit CI evidence for web tests/build, Android debug build and emulator process/activity launch, and Windows installer generation. It does **not** establish physical Android visual/workflow acceptance, production signing or update compatibility with existing phone installations, physical Windows installation/runtime, public web deployment/browser acceptance, real-device backup/restore, or scientific sign-off. Do not uninstall, clear data or install a debug APK over an existing phone installation.

PR #2 remains open and draft; it has not been merged. No production signing, deployment or public release was performed.


## Exact-head integrated CI verification — 28 November 2026

Branch `ndwq-coordinate-system-upgrade`, commit `bf66077f2580bac04db3665ed33c48fe5642ae6a` (message: `test: guard WQI form against parameter registry drift`) completed [workflow run #46145913436](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46145913436). GitHub's run metadata confirms that the workflow head SHA exactly matches this branch commit and that the run is associated with PR #2.

All three required jobs completed successfully on this exact commit:

- `web-and-tests`: **263 tests passed, 0 failed**; web production build and upload passed.
- `android`: debug APK build passed; API 35 emulator boot, original-identity APK installation and launch passed. The log reports `Status: ok` and observes `com.nigerdeltawq.mobile/.MainActivity` as the resumed activity. A separate `com.nigerdeltawq.mobile.preview2` debug APK was also built and launched.
- `windows-desktop`: NSIS installer generation and artifact upload passed. The build log explicitly reports that no code-signing certificate is configured and signing is skipped.

Android identity and signing evidence:

- Original package ID: `com.nigerdeltawq.mobile`; application label: `Niger Delta WQ`; versionCode `1`; versionName `1.0`; launcher `com.nigerdeltawq.mobile.MainActivity`.
- CI debug signing certificate SHA-256 fingerprint: `fc75894c7f62b08d669e676147e9720f886c03d090ae50fddac6101c2db0af89`. This is a CI-generated debug certificate, not a configured persistent release key and not proof of compatibility with the user's installed app.
- Emulator launch checks prove installation and process/activity launch in the CI emulator only. They do not prove visual rendering or human workflow acceptance on a physical Android device.

Artifacts verified from the GitHub run artifact listing (sizes are uploaded ZIP archive sizes):

- Web `ndwq-integrated-web`, ID `15263293554`, **336,729 bytes**, SHA-256 `5f7ca7cb830632700695bab60acb17b0419a2f42a787e1040edd5e8a5cf1ddb5`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46145913436/artifacts/15263293554); expires **12 December 2026 at 12:41:49 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15264130738`, **8,160,284 bytes**, SHA-256 `ae7b9a8700e6378518d634fb45b08192871aa13fa8d947d0fb84cf6c00668f17`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46145913436/artifacts/15264130738); expires **12 December 2026 at 12:45:39 UTC**. Contains original-identity and side-by-side preview debug APKs plus build/signing metadata.
- Windows `ndwq-integrated-windows-desktop`, ID `15262874884`, **95,612,778 bytes**, SHA-256 `9b721ce1f5a27474229fedc8c843aec68910a4b8b71350c8822bbb5ac07dcd18`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46145913436/artifacts/15262874884); expires **12 December 2026 at 12:43:36 UTC**.

The commit adds WQI page-integration regression coverage for the weighted-arithmetic form's use of the canonical parameter registry and its sample-unit/missing-measurement behaviour. The passing test suite includes those new checks.

This is same-commit automated CI and emulator evidence. It does **not** establish physical Android installation/visual acceptance, production Android signing or update compatibility with existing installations, real Windows installation/runtime, accessible web deployment/browser acceptance, backup/restore against the user's actual device data, or scientific acceptance sign-off. The Windows installer is unsigned. Do not uninstall, clear data or install a debug APK over an existing phone installation.

PR #2 remains open and draft; it has not been merged. No production signing, deployment or public release was performed.


## Exact-head cross-platform verification — 28 November 2026 (version 7 migration coverage)

Branch `ndwq-coordinate-system-upgrade`, commit `be6beddd88302163f2885b4f00ed624148b86855` (message: `test: cover version 7 IndexedDB migration`) completed [workflow run #46179622156](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46179622156). The run head SHA matches the branch head and is associated with draft PR #2.

All three required jobs completed successfully on this exact commit:

- `web-and-tests`: **264 tests passed, 0 failed**; Vite production build and artifact upload passed.
- `android`: original-identity debug APK built; API 35 emulator installed and launched it successfully, with `com.nigerdeltawq.mobile/.MainActivity` observed as the resumed activity. The isolated `com.nigerdeltawq.mobile.preview2` debug APK was also built, installed and launched.
- `windows-desktop`: NSIS installer generated and uploaded. This is installer-build evidence; the installer remains unsigned and has not been installed/runtime-tested on a physical Windows machine.

Android identity evidence from the job log:
- Original package: `com.nigerdeltawq.mobile`; label: `Niger Delta WQ`; versionCode `1`; versionName `1.0`; launcher `com.nigerdeltawq.mobile.MainActivity`.
- The original-identity app process and resumed activity were observed in the API 35 CI emulator. This does not establish physical-device visual acceptance or compatibility with the user's installed app. The CI APK is debug-signed; its signing identity is not a persistent production key.

Artifacts (GitHub ZIP archive sizes and archive SHA-256):
- Web `ndwq-integrated-web`, ID `15277445628`, **336,729 bytes**, SHA-256 `599e7e2e273ec57ed53e1c7a5cb2e8c17c4e0baf95dda30c9289f00acc7cf764`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46179622156/artifacts/15277445628); expires **12 December 2026 at 19:09:13 UTC**.
- Android `ndwq-integrated-android-debug-apk`, ID `15276814417`, **8,160,282 bytes**, SHA-256 `47930ad542d153f6561a52d7b60d0b27974b20467d03c9f0cc0cd2796a66d25a`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46179622156/artifacts/15276814417); expires **12 December 2026 at 19:12:28 UTC**.
- Windows `ndwq-integrated-windows-desktop`, ID `15277201429`, **95,612,794 bytes**, SHA-256 `21b07403b3488620695e608b2351c2c6b7dfaab82d70a6d08347abeabb25c7b0`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46179622156/artifacts/15277201429); expires **12 December 2026 at 19:10:54 UTC**.

The focused migration regression constructs a version 7 IndexedDB database and verifies that upgrade to version 9 preserves existing samples, coordinate settings, VES readings and interpretations, ERT cells/source CSV/field readings, DRASTIC vulnerability assessments, WQI assessments and sync-queue records; it also checks creation of the separate ERT interpretation store and its index. The backup round-trip test additionally crosses a JSON stringify/parse file boundary and verifies the full 11-store backup payload, raw ERT source text, separate interpretations and null measurements.

This is same-commit automated CI and emulator evidence only. Physical Android testing, safe backup/restore against the user's actual phone data, production signing/update compatibility, Windows physical installation/runtime, public web deployment/browser acceptance and scientific field validation remain outstanding. Do not uninstall, clear data or install a debug APK over an existing phone installation.

PR #2 remains open, draft and unmerged. PR #6 remains unmerged. No production signing, deployment or public release was performed.


## Latest exact-head IDW export and platform verification — 29 November 2026

Branch `ndwq-coordinate-system-upgrade`, commit `6268eaf1b5e7169d2a0deba242c124ea7feaa38f`, completed [workflow run #46264250433](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433). The run head SHA exactly matches the branch head and all three required jobs passed.

- `web-and-tests`: **296 tests passed, 0 failed**; Vite production web build and artifact upload passed.
- `android`: original package identity verified as `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, versionCode `1`, versionName `1.0`; API 35 CI emulator booted, installed and launched the original-identity APK. The app process and resumed activity `com.nigerdeltawq.mobile/.MainActivity` were observed. A separate `com.nigerdeltawq.mobile.preview2` APK also passed the emulator install/launch smoke test.
- Android signing certificate SHA-256 fingerprint: `305766f037dff466287974a6194c174e00f119a26fc185cd133957e5b15c0342`. This is the CI debug certificate, not a persistent production signing key and not evidence of compatibility with an existing phone installation.
- `windows-desktop`: NSIS installer generated and uploaded. The build log explicitly reports that no code-signing certificate is configured and signing is skipped.

Artifacts are uploaded ZIP archives; the sizes and SHA-256 values below describe those archives:

- Web `ndwq-integrated-web`: ID `15311610920`, **341,662 bytes**, SHA-256 `a8fe460e7c362a454026dee48480ba767ecf4a4aa6f86eea16c8e328c15ee3b9`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433/artifacts/15311610920); expires **13 December 2026 at 12:49:38 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15311268934`, **8,173,821 bytes**, SHA-256 `35857df3209972c1739e1e5e4fdb2be36e47c434921f436bcb129aa57fc5d2a1`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433/artifacts/15311268934); expires **13 December 2026 at 12:53:42 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15311228558`, **95,616,803 bytes**, SHA-256 `2017e1ec1e7579e3a1010828e59feeb6f7eddfb31812ae8c9b6492f86a70a7f7`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433/artifacts/15311228558); expires **13 December 2026 at 12:51:20 UTC**.

### IDW export integrity change

The IDW grid CSV now carries a rectangular, machine-readable provenance table. It records whether the source was the in-memory `synthetic_training_example` or the saved sample registry, explicitly labels synthetic values as **not field observations**, and records sample count, parameter, CRS, method, power, neighbour limit, search distance and grid dimensions. Dataset source and settings are repeated on each cell row. Export filenames distinguish synthetic training output from saved-registry output. Saved records are not automatically described as verified field observations. Masked cell values remain blank, never zero; formula-like text metadata is neutralized for spreadsheet use. Changing IDW settings clears a previously calculated grid so an export cannot silently retain stale settings.

Two intermediate regression-test attempts exposed and corrected a regular-expression escaping error and an expected sanitized filename mismatch. The final exact-head run above passed all 296 tests.

### Release boundary

This is same-commit automated CI and emulator evidence only. It does not establish physical Android visual/workflow acceptance, production Android signing or update compatibility, backup/restore on the user's populated phone, physical Windows installation/runtime, public web deployment/browser acceptance, or independent scientific/field-data sign-off. Do not uninstall, clear data or install any debug APK over an existing phone installation.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is complete: its web/tests and Windows jobs passed, but Android failed in the emulator launch step before `adb install` or `am start`. The emulator settings service returned `Broken pipe (32)` and ADB exited with code 224; the Android artifact-upload step was skipped and the run contains no artifacts. Later bounded API 35 emulator checks, including the exact-head run #46322498836 below, pass. This historical failure is superseded for CI smoke-test purposes, but it remains evidence of an older runner failure—not physical-device acceptance.

PR #2 remains open, draft and unmerged. No production signing, public deployment or release was performed.


## Partial exact-head CI evidence — 29 November 2026

Branch `ndwq-coordinate-system-upgrade`, commit `20b8157092b0c17536809bd850890ff867451f6d`, is being checked by [workflow run #46315987795](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46315987795).

- `web-and-tests`: **301 tests passed, 0 failed**; production Vite build and web artifact upload passed.
- Web artifact `ndwq-integrated-web`: ID `15331843096`, **341,662 bytes**, SHA-256 `a8d96dde73dbb4894d403996de28899a3c51a06819808c73de1d3f712e50e850`; expires **13 December 2026 at 22:07:54 UTC**.
- At the time this evidence was recorded, `android` was building the debug APK after successful API 35 system-image setup, and `windows-desktop` was still installing dependencies/building the installer. Their emulator launch, signing metadata, installer upload and artifact checks were **not yet complete**.

This is deliberately partial evidence, not a three-platform pass or release milestone. Continue checking this exact commit's workflow. Android debug signing is not production signing; CI emulator launch is not physical-device acceptance; installer generation is not Windows runtime acceptance. Do not install an APK on the user's phone until backup, signing and update compatibility gates are satisfied.


## Completed exact-head three-platform CI evidence — 29 November 2026

Branch `ndwq-coordinate-system-upgrade`, commit `6cf8b23abd42e4952de6294c3f54195bf4847540`, completed [workflow run #46316169985](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316169985) successfully. The branch head and workflow head matched exactly; all three required jobs completed with success.

- `web-and-tests`: **301 tests passed, 0 failed**; Vite production web build and artifact upload passed.
- `android`: debug APK build, package/signing metadata, API 35 emulator installation and launch of the original package, separate preview APK build, preview emulator installation/launch and artifact upload all passed.
- `windows-desktop`: NSIS installer generation and artifact upload passed. The log explicitly states no code-signing certificate is configured and signing is skipped.

Android original-identity evidence:
- Package `com.nigerdeltawq.mobile`; label `Niger Delta WQ`; versionCode `1`; versionName `1.0`; launcher `com.nigerdeltawq.mobile/.MainActivity`.
- API 35 CI emulator observed the original package's resumed `MainActivity`.
- Original debug APK SHA-256: `5192fdc43a133553a2daac1720b3fa52dcca70babeb35f13663986185479718b`.
- CI debug certificate SHA-256: `31994a6896e77610a3b580af50ab088e9495405852925aa7950a3d5c4e53da3d`. This is a CI debug key, not a persistent production signing key and not proof of update compatibility with existing phone installations.

Android side-by-side preview evidence:
- Package `com.nigerdeltawq.mobile.preview2`; label `Niger Delta WQ`; versionCode `1`; versionName `1.0`.
- Preview APK SHA-256: `d3a00e1e3f15db0929a2b1b94c6fd95642f37bea8b68cac5f87c41bb84c6dca5`.
- Preview emulator observed resumed `com.nigerdeltawq.mobile.MainActivity` under the preview package.
- Preview uses the same CI debug certificate above; this is not a production signing identity.

Artifacts (GitHub artifact archive sizes and archive SHA-256):
- Web `ndwq-integrated-web`: ID `15331343337`, **341,662 bytes**, SHA-256 `9076b19420eaaca9cfe77552220e77a1341c1bf52f847a66d24cdae88aebd597`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316169985/artifacts/15331343337); expires **13 December 2026 at 22:10:03 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15332430241`, **8,173,805 bytes**, SHA-256 `533f0b4c3c773a555e8f4f717cc6c952d5539db1ce00ad58debde2a45ff36f1d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316169985/artifacts/15332430241); expires **13 December 2026 at 22:14:29 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15332231357`, **95,616,718 bytes**, SHA-256 `486789493b4a1d1830a641a76bd0c8c1a837536d0ed040a21ad8cd9e4bbbc1e3`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316169985/artifacts/15332231357); expires **13 December 2026 at 22:12:04 UTC**.

This is a complete **automated three-platform CI milestone**, not a release or device-acceptance milestone. The Android APK is debug-signed; the Windows installer is unsigned. Physical Android visual/workflow acceptance, safe backup/restore against the user's existing phone data, persistent production signing and update compatibility, physical Windows installation/runtime, public web deployment/browser acceptance and scientific field validation remain outstanding. Do not uninstall, clear data or install any APK over existing phone installations before backup and signing/update compatibility are established.

PR #2 remains open, draft and unmerged. No production signing, public deployment or release was performed.


## Completed exact-head three-platform CI evidence — workflow #46316807178

On 29 November 2026, branch `ndwq-coordinate-system-upgrade` at commit `0a0e74b075934a007cdcecc331538c9a9a3aa492` completed [workflow run #46316807178](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316807178) with overall conclusion **success**. The run head matched the branch commit, and all three jobs completed successfully.

- `web-and-tests`: 301 tests passed; production web build and artifact upload succeeded.
- `android`: debug APK built; package identity and signing metadata recorded; original-identity APK installed and launched on the API 35 CI emulator; isolated side-by-side preview APK also built, installed and launched; Android artifact uploaded.
- `windows-desktop`: NSIS desktop installer generated and uploaded. This remains an unsigned installer; CI does not establish Windows runtime acceptance.

Artifacts (GitHub artifact archive metadata):
- Web `ndwq-integrated-web`: ID `15332163150`, **341,662 bytes**, SHA-256 `6d029658389559b21623d2c0379a2f9f018338ce1829726a780c778cc079cc71`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316807178/artifacts/15332163150); expires **13 December 2026 at 22:16:20 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15332094480`, **8,173,809 bytes**, SHA-256 `31f82b9585d0032db01f877d26e72bb8b57736dc235894a7d8c28912dde8be26`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316807178/artifacts/15332094480); expires **13 December 2026 at 22:20:09 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15332301868`, **95,616,835 bytes**, SHA-256 `0f0618d579309ff5fe43d4f3d10409735527e8dadbb8d665b84814aa285f0c4b`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46316807178/artifacts/15332301868); expires **13 December 2026 at 22:18:11 UTC**.

This verifies a repeatable automated build/test/emulator-smoke-test milestone on one exact commit. It does **not** establish a production release: the Android output is debug-signed, the Windows installer is unsigned, and neither has been installed/runtime-tested on the user's physical devices. Production signing-key continuity, safe update compatibility with existing phone installations, real-device backup/restore, physical Android and Windows acceptance, web deployment/browser acceptance, and scientific field validation remain open. Do not ask the user to install this debug APK, uninstall existing copies, or clear app data.

PR #2 remains open, draft and unmerged. No production signing, public deployment, or release was performed.


## Completed exact-head three-platform CI evidence — workflow #46318108155

On 29 November 2026, branch `ndwq-coordinate-system-upgrade` at commit `4056f5dab4fa55e0390d345a165c667a656b3321` completed [workflow run #46318108155](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46318108155) with overall conclusion **success**. The workflow head matched the branch head. All three jobs completed successfully:

- `web-and-tests`: passed.
- `android`: debug APK build and APK identity/signing metadata step passed; original-identity APK installed and launched on the API 35 CI emulator; isolated side-by-side preview APK build passed; Android artifact upload passed.
- `windows-desktop`: installer build and artifact upload passed. The generated installer remains unsigned; this does not establish Windows installation/runtime acceptance.

Artifacts (GitHub artifact archive metadata):
- Web `ndwq-integrated-web`: ID `15333295729`, **341,662 bytes**, SHA-256 `b64479a547ab8a4379ec858ac6788b7603f12e1025eec02c455e8ad82495520b`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46318108155/artifacts/15333295729); expires **13 December 2026 at 22:30:31 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15332357792`, **8,173,804 bytes**, SHA-256 `b15d5835ba02f6b56badd9a9f0517da041f477171c618620cfedf6a8ce5a890b`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46318108155/artifacts/15332357792); expires **13 December 2026 at 22:34:19 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15332916292`, **95,616,860 bytes**, SHA-256 `f006eb0b6cd5b9a1034ec38f25dabbaf191fe4b9ad757a3f6810db4dd7b4c1c8`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46318108155/artifacts/15332916292); expires **13 December 2026 at 22:32:14 UTC**.

This is a verified automated three-platform CI milestone on the exact commit, including API 35 emulator launch for the original package and artifact generation for all platforms. It is **not** authorization to install the debug APK on the user's phone or a production release. The CI Android artifact is debug-signed; persistent production signing and compatibility with existing installations remain unverified. Physical Android acceptance, safe backup/restore against the user's phone data, physical Windows installation/runtime, public web deployment/browser acceptance, and scientific field validation remain outstanding. Do not uninstall, clear data, or install over existing phone installations before backup and signer/update compatibility are established.

PR #2 remains open, draft and unmerged. PR #6 remains open, draft and unmerged. No production signing, public deployment, merge, or release was performed.


## Completed exact-head three-platform CI evidence — workflow #46320182898

On 29 November 2026, branch `ndwq-coordinate-system-upgrade` at commit `fc28a161b0bb0dccc9fb4faf663ea5d2f2fe73ee` completed [workflow run #46320182898](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46320182898) successfully. The run head matches the branch commit. All three jobs completed successfully:

- `web-and-tests`: scientific/geophysics test step, production web build and artifact upload passed.
- `android`: API 35 emulator boot and original-identity APK install/launch passed. APK metadata confirms package `com.nigerdeltawq.mobile`, versionCode 1/versionName 1.0, app label `Niger Delta WQ`, launcher `com.nigerdeltawq.mobile.MainActivity`. The side-by-side preview APK was built with package `com.nigerdeltawq.mobile.preview2`, then installed and launched on the CI emulator; the resumed activity was confirmed. Both APKs use the CI Android Debug certificate (SHA-256 `91e8328532ff49aa39e86f0d119d5fa710193ce820326bbc88b2bb37b7c167a5`), not a persistent production key.
- `windows-desktop`: Windows NSIS installer build and artifact upload passed. Installer remains unsigned; this does not prove Windows installation/runtime acceptance.

Artifacts (GitHub archive metadata):
- Web `ndwq-integrated-web`: ID `15333736472`, **342,352 bytes**, SHA-256 `8137196539fee6451677768c113b5cfb4bad5416d3d4abf8b754f8e027717177`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46320182898/artifacts/15333736472); expires **13 December 2026 at 22:52:55 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15333926452`, **8,175,529 bytes**, archive digest SHA-256 `ae01537af19972dd4ce033757745c4416d639f44f77d66f3a55624069f7c4bc1`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46320182898/artifacts/15333926452); expires **13 December 2026 at 22:57:20 UTC**. The archive contains the original-identity debug APK, preview debug APK and build/signing metadata.
- Windows `ndwq-integrated-windows-desktop`: ID `15333866242`, **95,617,493 bytes**, SHA-256 `bea34d668fb0b9c845b0302f8402ec8e899b3eab347502ba706b1edcfe9159ec`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46320182898/artifacts/15333866242); expires **13 December 2026 at 22:54:26 UTC**.

This is an exact-head automated three-platform build/test/emulator-smoke-test milestone. It is not a production release or physical-device acceptance. Android debug signing is not proven compatible with existing phone installations; do not install over, uninstall, or clear data from existing copies. Persistent production signing/update compatibility, real-device backup/restore and physical Android acceptance, physical Windows installation/runtime, accessible web deployment/browser acceptance, and scientific field validation remain open. No production signing, deployment, merge or release was performed.

PR #2 remains open, draft and unmerged. PR #6 remains open, draft and unmerged.


## Completed exact-head three-platform CI evidence — workflow #46321688586

On 29 November 2026, branch `ndwq-coordinate-system-upgrade` at commit `22d4350ec7aa68dca398af274b2a07f67ebcc9ec` completed [workflow run #46321688586](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46321688586) with all three jobs concluding **success**. The workflow run's artifact metadata confirms each artifact was produced from this exact head:

- `web-and-tests`: scientific/geophysics tests, production web build and web artifact upload passed.
- `android`: debug APK build, APK identity/signing metadata, API 35 emulator boot and original-identity install/launch, isolated side-by-side preview APK build, and Android artifact upload all passed. This is CI emulator evidence only; it is not physical-device acceptance.
- `windows-desktop`: NSIS installer build and artifact upload passed. The installer remains unsigned and has not been physically installed/runtime-tested.

Artifacts (GitHub archive metadata):
- Web `ndwq-integrated-web`: ID `15333878555`, **342,352 bytes**, SHA-256 `bcbdc561aac8d849a76e45c43ca55796277193089b2743c76d4fef89e70a050c`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46321688586/artifacts/15333878555); expires **13 December 2026 at 23:09:12 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15334875294`, **8,175,526 bytes**, archive SHA-256 `82e3c5a279e675addd6d34f76a20fc8e622478faa86ddc29fd81863aeb87a389`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46321688586/artifacts/15334875294); expires **13 December 2026 at 23:13:34 UTC**. The artifact contains the original-identity debug APK, side-by-side preview APK and build/signing metadata.
- Windows `ndwq-integrated-windows-desktop`: ID `15334252495`, **95,617,583 bytes**, SHA-256 `9392d92df34aad290a459f72430a6cde88c172d71395f25ef4b94a3d6abb8b48`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46321688586/artifacts/15334252495); expires **13 December 2026 at 23:10:46 UTC**.

This is a completed automated three-platform CI milestone on one exact commit. It does not establish a production release: the Android APK is CI debug-signed, production signing-key continuity and compatibility with existing phone installations are unverified, the Windows installer is unsigned, and no physical-device testing has been performed. Real-device backup/restore, physical Android acceptance, physical Windows installation/runtime, accessible web deployment/browser acceptance, and scientific field validation remain open. Do not uninstall, clear app data, or install over existing phone copies before backup and signing/update compatibility are established.

PR #2 remains open, draft and unmerged. PR #6 remains open, draft and unmerged. No merge, production signing, public deployment, or release was performed.


## Completed exact-head three-platform CI evidence — 29 November 2026 (run #46322498836)

Branch `ndwq-coordinate-system-upgrade`, commit `c8562c05204797021f5f922e2fe4a9fb69ffe02f` (`docs: record exact-head three-platform CI milestone`), completed [workflow run #46322498836](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46322498836) successfully. The workflow head matched the branch head. All three required jobs completed with conclusion **success**:

- `web-and-tests`: **306 tests passed, 0 failed**; the Vite production build and web artifact upload passed.
- `android`: original-identity debug APK built; package/signing metadata recorded; API 35 emulator installed the APK successfully and observed the resumed `com.nigerdeltawq.mobile/.MainActivity`. A separate `com.nigerdeltawq.mobile.preview2` debug APK was built, installed and observed as resumed on the same CI emulator.
- `windows-desktop`: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` generated and uploaded. The build log explicitly says no code-signing certificate is configured and signing is skipped.

Android build evidence:
- Original APK: package `com.nigerdeltawq.mobile`; label `Niger Delta WQ`; versionCode `1`; versionName `1.0`; launcher `com.nigerdeltawq.mobile.MainActivity`.
- Original debug APK SHA-256: `2e065b4b88280e4acac09a80a62b42c9942ec81dce7bdd7be0b1a7ba0a763129`.
- CI debug signing certificate SHA-256: `afe26b0154b03105bfe923e49498db64b1ac48ce565b50355d5df16387358692`. This is a generated debug certificate, not a persistent production signing key and not proof of compatibility with any existing phone installation.
- Side-by-side preview package: `com.nigerdeltawq.mobile.preview2`; APK SHA-256: `b6571775726b63071bdd34e1376dda10b3e34b2a02408da5920a9ee02ce6933a`. It uses the same CI debug certificate and is not a production build.

Artifacts (GitHub ZIP archive sizes and archive SHA-256; sizes are not the uncompressed APK/installer sizes):
- Web `ndwq-integrated-web`: ID `15334995622`, **342,352 bytes**, SHA-256 `eee65152b69bedfdaaee4ef03345c93e1488e462e2c4c286f73495fef6b284a7`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46322498836/artifacts/15334995622); expires **13 December 2026 at 23:17:46 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15334472257`, **8,175,538 bytes**, SHA-256 `df4aa8ded71b2bec45812d5caaaad5946155ee13804a6f48d8c2017ec470c8ae`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46322498836/artifacts/15334472257); expires **13 December 2026 at 23:21:14 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15334466993`, **95,617,505 bytes**, SHA-256 `0421c743c3a8ac2c02bec9930b3c6c013fe9c4ebee16fe5e2f64ff97d40ba15d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46322498836/artifacts/15334466993); expires **13 December 2026 at 23:19:37 UTC**.

This verifies a same-commit automated web/science test, Android debug build plus API 35 emulator launch, and Windows installer build. It does **not** establish a production release: the Android APK is debug-signed, the Windows installer is unsigned, and no physical Android/Windows installation or runtime acceptance has occurred. Persistent Android signing-key continuity and update compatibility, backup/restore against the user's existing phone data, physical Android visual/workflow acceptance, physical Windows installation/runtime, accessible web deployment/browser acceptance, and scientific field validation remain open. Do not uninstall, clear data or install any APK over an existing phone installation before backup and signing/update compatibility are established.

PR #2 remains open, draft and unmerged. No production signing, public deployment, merge or release was performed.



## Exact-head CI milestone — 30 November 2026 (run #46526805191)

Branch `ndwq-coordinate-system-upgrade`, commit `599a893bdb24c3cd72a5c98e42f37790671cb38e`, completed [workflow run #46526805191](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46526805191) with all three required jobs concluding **success**:

- `web-and-tests`: **306 tests passed, 0 failed**; production web build and artifact upload passed.
- `android`: debug APK build and package/signing metadata step passed; API 35 CI emulator installed and launched the original-identity app, observing `com.nigerdeltawq.mobile/.MainActivity` as the resumed activity. The isolated `com.nigerdeltawq.mobile.preview2` APK was also built, installed and launched. Android artifact upload passed.
- `windows-desktop`: NSIS installer build and artifact upload passed. Build logs explicitly state that no code-signing certificate is configured and signing was skipped.

Exact-head artifacts (GitHub archive metadata):
- Web `ndwq-integrated-web`: ID `15430596752`, **342,352 bytes**, SHA-256 `9de21d1236a203631329c27baba25489491c5244b8427234a1cffd19dc7eab24`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46526805191/artifacts/15430596752); expires **14 December 2026 at 22:25:10 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15430127962`, **8,175,533 bytes**, SHA-256 `e896801b09d486875cbf7a817a08ef9d7d1c7154203bc29c70f8eb662bda2e5c`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46526805191/artifacts/15430127962); expires **14 December 2026 at 22:29:46 UTC**. The archive contains the original-identity debug APK, preview APK and metadata.
- Windows `ndwq-integrated-windows-desktop`: ID `15429502834`, **95,617,506 bytes**, SHA-256 `fabadcbc2f23a5664415cbbffa8f9becb532b2b2171140e96dd1e0f77c1ff9f3`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46526805191/artifacts/15429502834); expires **14 December 2026 at 22:27:07 UTC**.

This establishes a completed same-commit automated web/test, Android build/emulator-smoke-test and Windows installer-build milestone. It does **not** establish production readiness or user-device acceptance. Android is CI debug-signed; its signing key is not established as compatible with existing phone installations. The Windows installer is unsigned and has not been installed/runtime-tested on a physical Windows machine. No real-device backup/restore, physical Android workflow acceptance, accessible web deployment/browser acceptance, or scientific field validation has been performed. Do not uninstall, clear app data or install over any existing phone copy before backup and signing/update compatibility are established. No production signing, public deployment, merge or release was performed.

PR #2 remains open, draft and unmerged.


## Completed exact-head cross-platform CI — 30 November 2026 (run #46527806174)

Branch `ndwq-coordinate-system-upgrade`, exact head `3e3936afbfd49536af17392509629d3b8e6c049f`, completed [workflow run #46527806174](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46527806174) successfully. All three required jobs concluded **success**:

- `web-and-tests`: scientific/geophysics test step passed, Vite production build passed, and web artifact upload passed.
- `android`: debug APK build and package/signing metadata passed; the original-identity package `com.nigerdeltawq.mobile` (label `Niger Delta WQ`, versionCode `1`, versionName `1.0`) installed and launched on the API 35 CI emulator, with `com.nigerdeltawq.mobile/.MainActivity` observed as the resumed activity. The separate preview package `com.nigerdeltawq.mobile.preview2` also installed and launched, with its preview MainActivity observed resumed. Both APKs are CI debug-signed test builds, not approved updates for the user's phone.
- `windows-desktop`: NSIS desktop installer build and artifact upload passed. The installer remains unsigned because no code-signing certificate is configured.

Android build evidence from the successful job log:
- Original-identity debug APK SHA-256: `792224129b9aad35670efcd9013675fed7903a6eeae854c856250e0b5800741b`.
- CI debug signing certificate SHA-256: `a7a6dae02ea74f09fbe534a55adbe48cb717bcd9e1cc12621d454797ee6699cf`. This generated debug certificate is not a persistent production key and has not been matched to any APK installed on the user's phone.
- Preview package: `com.nigerdeltawq.mobile.preview2`; preview APK SHA-256: `7e73482ee62d3d9a45e645250c44a3e51602f7e71ebfd689098d9f077a259d15`.

Artifacts (GitHub ZIP archive size and archive SHA-256):
- Web `ndwq-integrated-web`: ID `15430212226`, **342,352 bytes**, SHA-256 `e8c287407c885c4098822114831ddc2ff709d88a354f16ffa3a3379748fdcd99`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46527806174/artifacts/15430212226); expires **14 December 2026 at 22:31:04 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15429729207`, **8,175,525 bytes**, SHA-256 `bb73cae750c781bb876b500aba8df27296370c8e0a386ad19b23043eb0f5a9a2`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46527806174/artifacts/15429729207); expires **14 December 2026 at 22:35:26 UTC**. Archive contains original and preview debug APKs plus build metadata.
- Windows `ndwq-integrated-windows-desktop`: ID `15430682734`, **95,617,498 bytes**, SHA-256 `739fde42181d71b68df84eab71552fc1be0fd2fd04923c5928bbd17be494f670`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46527806174/artifacts/15430682734); expires **14 December 2026 at 22:32:48 UTC**.

This is a completed same-commit automated build and CI-emulator milestone, not a production release or user-device acceptance. Android remains debug-signed; signing-key continuity and safe update compatibility with existing installations are unverified. The Windows installer remains unsigned and has not been installed/runtime-tested on a physical Windows machine. Real-device backup/restore, physical Android workflow acceptance, accessible web deployment/browser acceptance, and scientific field validation remain open. Do not uninstall, clear app data, or install over any existing phone copy before backup and signing/update compatibility are established. No production signing, public deployment, merge, or release was performed.

PR #2 remains open, draft and unmerged.

## Exact-head CI milestone — 30 November 2026 (run #46528689779)

The current branch head `fab46bdf4893675026f0021590097a170f6f0a4b` completed [workflow run #46528689779](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46528689779), with all three required jobs concluding **success**:

- `web-and-tests`: **306 tests passed, 0 failed**; Vite production build and web artifact upload passed.
- `android`: debug APK build and signing metadata passed. The original package `com.nigerdeltawq.mobile` (label `Niger Delta WQ`, versionCode `1`, versionName `1.0`) installed and launched on the API 35 CI emulator. The isolated preview package `com.nigerdeltawq.mobile.preview2` also installed and launched. Both are debug builds.
- `windows-desktop`: NSIS installer build and artifact upload passed. Build logs explicitly report that no code-signing certificate is configured and signing is skipped.

Android build evidence:
- Original-identity debug APK SHA-256: `64edc199c6624a4cf9528d2f2a96c47f055cc334a0c7fc7052cca8c479c4e363`.
- CI debug certificate SHA-256: `391a0c1b61c7c8e522036ad7a96b2cb4c0c7ee2c25a599e75ae9c4dcc77641f7`.
- Preview package: `com.nigerdeltawq.mobile.preview2`; preview APK SHA-256: `ba8969c6b624d24f3844395bee330847483ee90c1a0dbed826eda051a9ed0901`.
- Both APKs in this run report the same CI debug certificate. This is not evidence of a user-held persistent release key or compatibility with APKs already installed on the user's phone.

Artifacts (GitHub archive metadata):
- Web `ndwq-integrated-web`: ID `15431255181`, **342,352 bytes**, SHA-256 `abe546b1ecc115613abad0abc155cf4863ab30242fde73b04939aaca7690ec1d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46528689779/artifacts/15431255181); expires **14 December 2026 at 22:36:22 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15430703413`, **8,175,533 bytes**, uploaded archive SHA-256 `8fa4f985ee327c805ff2a8d6b993fb934e43c0c187e44dee08edc868aed5f054`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46528689779/artifacts/15430703413); expires **14 December 2026 at 22:40:57 UTC**. Archive contains original and preview debug APKs and metadata.
- Windows `ndwq-integrated-windows-desktop`: ID `15431145433`, **95,617,602 bytes**, SHA-256 `5d6aa2855010da092680d11d2cafc3a425ccf82fa66f4ea9d7d758328e3ffbdf`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46528689779/artifacts/15431145433); expires **14 December 2026 at 22:38:11 UTC**.

This is completed same-commit automated web/test, Android build plus CI-emulator smoke-test, and Windows installer-build evidence. It is not a production release or user-device acceptance. Android signing continuity/update compatibility, physical Android acceptance, real-device backup/restore, physical Windows installation/runtime, accessible web deployment/browser acceptance, and scientific field validation remain open. Do not uninstall, clear app data, or install over any existing phone copy until backup and signing/update compatibility are established. No production signing, public deployment, merge, or release was performed.

PR #2 remains open, draft and unmerged.

### Latest cross-platform CI evidence — 1 December 2026

The latest branch head remains `e87e37cbc2b519d22d3c2437027c40fa64d92199`. Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains **open, draft and unmerged**.

[Run 46532635263](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46532635263) completed successfully on that exact commit. All three required jobs passed:

- `web-and-tests`: scientific/geophysics test step, web production build and web artifact upload all passed. Artifact `ndwq-integrated-web`, ID `15432208046`, 342,352 bytes (uploaded archive), SHA-256 `854f55f64b7c353b3f4ac64c291cacdb4236616061ebedd40f1132f0f069e778`; expires 14 December 2026 at 23:01:18 UTC.
- `android`: debug APK build passed; optional release-signing preparation passed in the no-secrets state; API 35 emulator install/launch of the original application identity passed; isolated side-by-side preview APK build passed; artifact upload passed. Artifact `ndwq-integrated-android-debug-apk`, ID `15431208623`, 8,175,525 bytes (uploaded archive), SHA-256 `1937386baf71e0e43ebcc7723cd63acd285432a09c35f348adf2057edd44e219`; expires 14 December 2026 at 23:05:08 UTC. This archive is a debug/preview build artifact, not a signed production release.
- `windows-desktop`: NSIS installer build and artifact upload passed. Artifact `ndwq-integrated-windows-desktop`, ID `15431933640`, 95,617,594 bytes (uploaded archive), SHA-256 `5cf4c2ed2eee798043e16e884a1f1287b6cae35d579e3b3129ae595dd9901cf3`; expires 14 December 2026 at 23:02:41 UTC.

The Android release build step was **skipped**, not passed: no Android release keystore secrets are configured. The successful emulator check establishes automated install/launcher activity only; it is not physical-phone acceptance. The Windows result establishes installer generation only, not installation/runtime on a physical Windows computer. Web artifact generation does not establish deployment to an accessible production URL.

**Release gate status after this run:** cross-platform CI build/test gates passed on one commit; permanent Android signing and signed-release verification remain blocked on an authorized keystore; physical Android acceptance, Windows installation/runtime acceptance, web deployment/browser acceptance, real-device backup/restore verification and scientific review/sign-off remain outstanding. Do not install this debug artifact on the user's phone or uninstall/clear existing app data as a shortcut.


## Android version-code progression — release preparation

The generated Capacitor Android project is now assigned an explicit application version immediately after `cap add android` / `cap sync android` and before any APK build. The next candidate build uses **versionCode 2** and **versionName 1.0.1**, advancing from the previously observed CI package metadata (versionCode 1, versionName 1.0) while retaining application ID `com.nigerdeltawq.mobile`. A regression-tested script validates both values and refuses ambiguous generated Gradle configuration rather than guessing. The separate preview build inherits the same version metadata and changes only its application ID suffix.

This is build-version preparation, not proof of update compatibility. It does not configure or establish a persistent Android signing identity. No signed release can be produced until an authorized, persistent keystore is configured and the release APK is verified. Do not install this debug build over existing phone installations; first establish signer continuity or plan a backed-up clean install, and verify restore/migration on a physical device.


## APK metadata verification gate

The Android CI job now checks the built debug APK itself with Android's `aapt dump badging`, requiring the exact package identity `com.nigerdeltawq.mobile`, versionCode `2`, and versionName `1.0.1`. A mismatch fails the job before emulator smoke testing or artifact upload. This verifies the version values in the compiled APK rather than merely trusting that the Gradle patch script ran. A regression test also confirms the version patch is idempotent.

## Exact-head cross-platform CI milestone — 1 December 2026 (run #46645698814)

Branch `ndwq-coordinate-system-upgrade`, exact head `9c47e817156d8879815e0faf033071bb75c5152d`, completed [workflow run #46645698814](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46645698814) with all three required jobs concluding **success**:

- `web-and-tests`: **316 tests passed, 0 failed**; Vite production build and artifact upload passed.
- `android`: debug APK built; compiled metadata verified as application ID `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, versionCode `2`, versionName `1.0.1`. API 35 CI emulator installed and launched the original package and observed `com.nigerdeltawq.mobile/.MainActivity` as resumed. The isolated preview package `com.nigerdeltawq.mobile.preview2` also installed and launched. The optional signed-release build was **skipped** because private release-signing material is not configured.
- `windows-desktop`: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` generated and uploaded. Build logs state no code-signing certificate is configured, so signing was skipped.

Android identity evidence:
- Original debug APK SHA-256: `fc10502428dc77300e114c300ee49dcd5ec439f7cea33cde35ff4fe7a525c2b1`.
- CI debug certificate SHA-256: `bc337454f3d6067000af1dc6785b90b154e2e6cb383d7ce2d7aa1111bd6d2438`. This is a generated CI debug certificate, not the user's persistent release key.
- Preview package: `com.nigerdeltawq.mobile.preview2`; preview APK SHA-256: `9e0543d12dafb3f9db70b561a214b200e030a3c5116c37e1601070aa35e1b278`.

Exact-head artifacts (GitHub ZIP archive size and SHA-256):
- Web `ndwq-integrated-web`: ID `15488065362`, **342,352 bytes**, SHA-256 `dfddd10cfa3193fa46ec0e995fba8453b6b0238f01716eac18fd90d3bb052a44`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46645698814/artifacts/15488065362); expires **15 December 2026 at 12:24:08 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15487783183`, **8,175,516 bytes**, SHA-256 `1bbef2a2bf425169165ec777bbb2a6fd12e841c0dea47f6bd4ff177b278aa514`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46645698814/artifacts/15487783183); expires **15 December 2026 at 12:28:35 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15487862638`, **95,617,493 bytes**, SHA-256 `4e46eb95ed4af318e807aabe220bb7d7ff88cf5bb428c5e41bdba5cd267d2e72`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46645698814/artifacts/15487862638); expires **15 December 2026 at 12:26:09 UTC**.

This is same-commit automated web/science test, Android build plus emulator install/launcher smoke test, and Windows installer-build evidence. It is **not** physical-device acceptance, production signing, or update-compatibility evidence. The Windows installer is unsigned and has not been installed/runtime-tested on a physical Windows machine. No accessible web deployment/browser acceptance or real-device backup/restore test has been performed. Do not install this debug APK over an existing phone copy, uninstall an existing app, or clear app data before persistent signer continuity and a recoverable backup/restore path are established.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is complete and its Android job **failed** at the legacy emulator launch step: after boot, the ADB settings service returned `Broken pipe (32)` while changing animation settings and ADB exited with code `224`, before APK installation/launch. Its Android artifact upload was skipped; it has no APK artifact. The newer bounded emulator workflow passed in run #46645698814, but this historical failure is retained as diagnostic evidence, not counted as a current branch failure.

PR #2 remains open, draft and unmerged. No merge, production signing, public deployment, or release was performed.


## Exact-head CI result — 2 December 2026 (run #46883091088)

Branch `ndwq-coordinate-system-upgrade`, commit `7f3c5fc30edf492a572236fede473e3be1b4110d`, completed [workflow run #46883091088](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46883091088):

- `web-and-tests`: **317 tests passed, 0 failed**; Vite production build and web artifact upload passed.
- `windows-desktop`: NSIS installer build and artifact upload passed. Installer creation is not Windows runtime acceptance.
- `android`: **failed** at `Build debug APK` during Gradle root-project classpath resolution. The log lists numerous unresolved transitive artifacts (including Kotlin stdlib, Apache HttpComponents, ASM, JNA and others) from the configured Google Maven and Maven Central repositories. The step retried four times and still failed. No APK was produced; emulator, signing, identity and upload steps were skipped. The available log does not establish whether the upstream cause was a repository outage, rate limit, or runner network issue. Do not change repository mirrors without confirming a trustworthy source and diagnosing the transport response.

Artifacts from this exact commit:
- Web `ndwq-integrated-web`: ID `15602833147`, **342,352 bytes**, SHA-256 `6db869a92d8bbac5a0c175341fb12f9faf6bc3a9513a5bd927019510457220a9`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46883091088/artifacts/15602833147); expires **16 December 2026 at 12:38:48 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15603003463`, **95,617,590 bytes**, SHA-256 `e3cb264265052fe211bb2fb23099a52c2c5e42a0ca0ceb1828343dae13f21dac`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46883091088/artifacts/15603003463); expires **16 December 2026 at 12:40:23 UTC**.
- No Android artifact exists for this run.

The release-signing guide's macOS Base64 newline command and its regression test are present in this commit. The web test/build evidence verifies that test, but the Android packaging workflow did not reach APK build. A prior same-branch run `#46645698814` passed all three platform jobs on commit `9c47e817156d8879815e0faf033071bb75c5152d`; it remains the latest successful three-platform evidence, not evidence for this newer commit.

**Current engineering checkpoint:** diagnose why Gradle cannot retrieve a broad set of Android build classpath artifacts in this runner and obtain a successful Android build on the current branch head. Do not treat this as an application source-code compilation failure; Gradle failed before Android project configuration completed. Do not claim an Android APK, emulator launch, or release-signing check for run #46883091088.


## Exact-head cross-platform recovery milestone — 3 December 2026 (run #47104515327)

Branch `ndwq-coordinate-system-upgrade`, exact commit `8760215def0963e8fed6243c0c2c6b23c9714ce2`, completed [workflow run #47104515327](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47104515327) with all three required jobs concluding **success**:

- `web-and-tests`: **317 tests passed, 0 failed**; Vite production build and web artifact upload passed.
- `android`: Gradle dependency resolution recovered on this run; debug APK built and its compiled metadata check passed: application ID `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, versionCode `2`, versionName `1.0.1`. API 35 emulator installed and launched the original package; `com.nigerdeltawq.mobile/.MainActivity` was observed as the resumed activity. The isolated preview package `com.nigerdeltawq.mobile.preview2` also installed and launched. The optional signed-release build was **skipped** because persistent private signing material is not configured.
- `windows-desktop`: NSIS installer built and uploaded. This confirms installer generation only, not installation/runtime acceptance on a physical Windows computer.

Android signing evidence:
- CI debug certificate SHA-256: `a51148cbc639b92de472d1b012e05ce65f73b70d4b75d3a9b8f68e8391c566ea`. This is an automatically generated CI debug certificate and is not a persistent production signing identity.
- The successful retry after the dependency-resolution failure on run #46883091088 shows that the failure was transient or runner/repository-transport related; it does not establish a specific upstream cause. No dependency mirror or supply-chain source was changed.

Exact-head artifacts (GitHub ZIP archive size and digest):
- Web `ndwq-integrated-web`: ID `15718780167`, **342,352 bytes**, SHA-256 `672de844366720baa5e79d2d4857471e6e038e774f03bd0b99bcf8b00b0c0601`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47104515327/artifacts/15718780167); expires **17 December 2026 at 12:20:03 UTC**.
- Android `ndwq-integrated-android-debug-apk`: ID `15716458817`, **8,175,520 bytes**, SHA-256 `95bc835235e07e64bf3de97f4605a3d7d1c15aab21e8634bab04f110489b9f1d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47104515327/artifacts/15716458817); expires **17 December 2026 at 12:23:44 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `15719120218`, **95,617,603 bytes**, SHA-256 `11350d89206160695b350b9420b7d6043f9c48a7312682c33f1efad2f2a023eb`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47104515327/artifacts/15719120218); expires **17 December 2026 at 12:21:41 UTC**.

This is the latest same-commit automated web/scientific test, Android build plus emulator install/launch smoke test, and Windows installer-build evidence. It is **not** physical-device acceptance, production signing, or update-compatibility evidence. The Windows installer remains unsigned and has not been installed/runtime-tested on a physical Windows machine. No accessible web deployment/browser acceptance or real-device backup/restore test has been performed. Scientific references, local calibration assumptions and acceptance sign-off remain to be completed. Do not install this debug APK over an existing phone copy, uninstall an existing app, or clear app data before persistent signer continuity and a recoverable backup/restore path are established.

PR #2 remains open, draft and unmerged. No merge, production signing, public deployment, or release was performed.


## Exact-head cross-platform CI verification — 4 December 2026 (run #47337883679)

The coordinate-system branch head at verification was `4545b225d08ea67f6de8a9c4a510a0b1cde43373`. Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open, draft and unmerged.

[Run #47337883679](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47337883679) completed successfully on that exact head. All three required jobs passed:

- `web-and-tests`: scientific/geophysics test command, web production build and artifact upload passed.
- `android`: Android debug APK built; package metadata verified as `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, versionCode `2`, versionName `1.0.1`. The API 35 CI emulator installed and launched the original-identity APK. The separate preview APK was also built and smoke-tested. The signed release build was **skipped** because the four persistent release-signing secrets are not configured.
- `windows-desktop`: NSIS installer build and artifact upload passed. This is installer-generation evidence only, not physical Windows installation/runtime acceptance.

Android original debug APK SHA-256: `331a07f9b3ec159fe6e0da0849ec6b74708469b43233e6f7d1846b599f421892`.
CI debug certificate SHA-256: `9f3e6019f58a4dd565dd28f4ec0f84a5c0a60e460e465f463558296d168fa04f`. This is a debug signing identity and does not establish compatibility with any existing phone installation.

Artifacts (GitHub uploaded ZIP archive metadata):
- Web `ndwq-integrated-web`: ID `15843405079`, 342,352 bytes, SHA-256 `6277501e71e4b758c3e219b94348f3a1906efce81f4c8e1201292ef0b60a2b13`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47337883679/artifacts/15843405079); expires 18 December 2026.
- Android `ndwq-integrated-android-debug-apk`: ID `15842014890`, 8,175,531 bytes, SHA-256 `80bcd2982a10409261db033ae5b66221fa17e4995df9773d5a6d09c9c4089ef7`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47337883679/artifacts/15842014890); expires 18 December 2026.
- Windows `ndwq-integrated-windows-desktop`: ID `15843120538`, 95,617,592 bytes, SHA-256 `924d3cbe6a327b3acd14061d28feb7d748f312e5210a85b0f649b20a661ad083`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47337883679/artifacts/15843120538); expires 18 December 2026.

**Release gate remains blocked:** the debug APK must not be installed over an existing phone copy. Persistent release signing, verification of the same signer across candidate updates, recoverable backup/restore, and physical-device acceptance are still outstanding. Web artifact creation is not public deployment; Windows installer creation is not physical Windows runtime acceptance. No merge, production signing, public deployment or release was performed.


## Latest exact-head verification — 5 December 2026

The branch head at this audit is `ab1ecbafa7fff9b215d7b51283561c4aeea0c06f`. PR #2 remains draft, unmerged.

[Run #47438035762](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47438035762) completed successfully on this exact commit. All three jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, web production build and upload passed.
- `android`: debug APK built; package identity/version verification passed; API 35 emulator installed and launched the original-identity APK; isolated side-by-side preview APK smoke test passed. Optional signed-release build was skipped because persistent release signing secrets are not configured.
- `windows-desktop`: installer build and upload passed.

Artifact metadata from this run (GitHub ZIP archives):
- Android `ndwq-integrated-android-debug-apk`: ID `15896258827`, 8,175,539 bytes, SHA-256 `be1fcd99d2a7cb8f1a8bba5203e092830591ce56cffba423f205ecf591c41a57`, expires 18 December 2026; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47438035762/artifacts/15896258827).
- Web `ndwq-integrated-web`: ID `15893913935`, 342,352 bytes, SHA-256 `6717507d338325fc5c61523c0846b2c6cafb08c67b9f1e1728733b900bfba368`, expires 18 December 2026; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47438035762/artifacts/15893913935).
- Windows `ndwq-integrated-windows-desktop`: ID `15894163818`, 95,617,495 bytes, SHA-256 `270ae34eca3e900a867c58bbddc2ccaaa2f512d867d10b3ddeda2f139904dc82`, expires 18 December 2026; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47438035762/artifacts/15894163818).

### Required historical run #43762079209 — terminal failure

The requested corrected-launch workflow run [#43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209), commit `0e81667b0876f6d3373fd4aa7b8d227843448676`, is terminally failed. Its web and Windows jobs passed; the Android job failed during the emulator smoke-test step and uploaded no Android artifact. The log shows an ADB settings-service `Broken pipe (32)` while changing global animation settings, followed by ADB exit code 224 during emulator teardown. This is an observed emulator/ADB failure; it does not prove an APK application defect. The later successful API 35 emulator smoke test on run #47438035762 provides newer evidence on the current branch head, but does not change the historical run's failed conclusion.

These CI results do not establish physical Android installation/visual acceptance, signing compatibility with an existing phone installation, backup/restore on real device data, Windows physical installation/runtime, or accessible web deployment. Keep all existing phone copies/data untouched until persistent signer continuity and a recoverable backup are verified. No release signing, merge, public deployment or release was performed.

## Latest exact-head CI verification — 6 December 2026

Branch `ndwq-coordinate-system-upgrade` is at commit `d6956a504cd257469787e3b674ab752c793e4619`. PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open, draft and unmerged.

[Run #47522336820](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47522336820) completed successfully on that exact head. All three required jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, web production build and artifact upload passed.
- `android`: debug APK build, package/version metadata and debug-certificate inspection, API 35 emulator launch of the original application identity, and isolated side-by-side preview APK smoke test all passed. The optional signed-release build was skipped because persistent private release-signing material is not configured.
- `windows-desktop`: installer generation and artifact upload passed.

Current uploaded artifact ZIP metadata:
- Web `ndwq-integrated-web`: ID `15933727613`, 342,352 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47522336820/artifacts/15933727613); expires 19 December 2026 at 12:57:22 UTC.
- Android `ndwq-integrated-android-debug-apk`: ID `15933254515`, 8,175,520 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47522336820/artifacts/15933254515); expires 19 December 2026 at 13:01:36 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `15932719984`, 95,617,597 bytes; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47522336820/artifacts/15932719984); expires 19 December 2026 at 12:59:03 UTC.

The requested historical run #43762079209 remains failed on its original commit; the later successful emulator smoke tests above supersede it as current evidence but do not rewrite its historical result. The new run's success is CI/emulator evidence only. The APK remains debug-signed, and no signer continuity with an existing phone installation is established. Do not uninstall existing app copies, clear data, or install this APK as an update.

Outstanding release gates: persistent Android release signing and signer/update compatibility; verified recoverable backup/restore on actual phone data; human physical-Android installation, first-screen and core-workflow acceptance; real Windows installer/runtime acceptance; accessible web deployment and browser acceptance; scientific-method/reference/local-calibration review and sign-off. No merge, production signing, public deployment or release was performed.


## Latest exact-head CI verification — 8 December 2026 audit

The current branch head at this audit is `e7ab9f6bbd783008f90d08a8cd4622250d386ccd`. PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) is open, draft and unmerged (98 changed files).

[Run #47647763088](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47647763088) ran on this exact commit and completed successfully. Job and key-step conclusions:
- `web-and-tests`: passed; dependency install, scientific/geophysics tests, production web build and upload passed.
- `android`: passed; debug APK built; optional signed-release build was skipped because persistent private signing material is not configured; API 35 emulator step **“Boot Android emulator and launch original-identity APK”** passed; isolated preview build and artifact upload passed.
- `windows-desktop`: passed; installer build and artifact upload passed.

Artifact metadata (GitHub ZIP archives; sizes are archive sizes):
- Web `ndwq-integrated-web`: ID `15987046109`, 342,352 bytes, SHA-256 `efbc86b69ef226718a0fb23a4a750ac543b715c1fb2d542913ff15f7d5744eaa`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47647763088/artifacts/15987046109); expires 20 December 2026 at 12:10:50 UTC.
- Android `ndwq-integrated-android-debug-apk`: ID `15986996877`, 8,175,536 bytes, SHA-256 `0771f941074f1390c862a3bd2e7da7d15e43513522c393c5a091b3ec753826f9`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47647763088/artifacts/15986996877); expires 20 December 2026 at 12:15:20 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `15986931723`, 95,617,500 bytes, SHA-256 `cb798902ff549d913d323d6743e4baeafafbc2486c43527bdb5e27bc26f90d2d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/47647763088/artifacts/15986931723); expires 20 December 2026 at 12:12:24 UTC.

The specifically requested historical run [#43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209), on commit `0e81667b0876f6d3373fd4aa7b8d227843448676`, is terminally failed: its Android **“Launch APK in Android emulator”** step failed; web and Windows jobs passed. The later successful emulator run above is newer evidence and does not alter the historical conclusion.

This run verifies CI and emulator launch only. It does not establish physical-phone installation/visual acceptance, release signing or signer continuity, safe update compatibility, backup/restore on real user data, Windows installation/runtime on a physical PC, or accessible web deployment. Keep existing phone installations and data untouched until a recoverable backup and signer/update compatibility are verified. No merge, secret/key configuration, public deployment or release was performed.



## Latest exact-head CI verification — 9 December 2026

Branch `ndwq-coordinate-system-upgrade` head: `a1ceaccbbd783008f90d08a8cd4622250d386ccd`. PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open, draft and unmerged.

[Run #48058050577](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48058050577) completed successfully on this exact branch head:
- `web-and-tests`: success.
- `android`: success; debug APK build, APK identity/signing-certificate inspection, API 35 emulator install/launch of the original-identity APK, isolated preview APK build and artifact upload all passed. The signed-release build step was **skipped** because persistent private signing material is not configured.
- `windows-desktop`: success; installer generation and upload passed.

Artifacts are GitHub ZIP archives; archive sizes and SHA-256 digests:
- Web `ndwq-integrated-web`: ID `16166252988`, 342,352 bytes, SHA-256 `d144112c045665e6a4dfe44e4b8df089e68201e14f28fe8b61a1fe92e29089a3`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48058050577/artifacts/16166252988); expires 22 December 2026 at 12:17:35 UTC.
- Android `ndwq-integrated-android-debug-apk`: ID `16166199197`, 8,175,525 bytes, SHA-256 `84709dbe41257d7a3ebeadaa5f42d24256e8a8a89f8e7a5b98066736df0bd041`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48058050577/artifacts/16166199197); expires 22 December 2026 at 12:21:31 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `16166786322`, 95,617,493 bytes, SHA-256 `dcd06e9059804cc540024eb229a24ec93c96ec5ebbefe38ed421f3c5a4441817`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48058050577/artifacts/16166786322); expires 22 December 2026 at 12:19:34 UTC.

This is CI and emulator evidence only. It does not establish persistent release signing, signer continuity with existing phone installations, safe update compatibility, physical-device visual/core-workflow acceptance, backup/restore on real phone data, Windows physical installation/runtime, or accessible web deployment/browser acceptance. Do not uninstall existing app copies, clear data, or install the debug APK over them. No signing secrets, private keys, repository settings, production deployment targets, or release permissions were changed. No merge or public release was performed.

The specifically requested historical run [#43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed in its Android emulator launch step; its web and Windows jobs passed. This newer successful Android emulator run supersedes it as current automated evidence but does not alter that historical failure.


## Exact-head CI failure checkpoint — 10 December 2026

Branch `ndwq-coordinate-system-upgrade` was inspected at `8b78afbd06f7dcfaad281aeeb616cb86639b6403`. PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open and unmerged.

[Run #48300854881](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881) ran on that exact branch head and completed with overall **failure**:
- `web-and-tests`: passed.
- `windows-desktop`: passed.
- `android`: failed at step **“Build debug APK”** (step 11). The emulator launch step was not reached, so this run provides no new Android launch evidence.
- Android artifact upload did not occur. No Android APK artifact is available from this run.

The run's web artifact `ndwq-integrated-web` (ID `16282986516`, 342,352 bytes) and Windows artifact `ndwq-integrated-windows-desktop` (ID `16284800199`, 95,617,500 bytes) were present and unexpired when checked; both expire 23 December 2026. Downloads: [web](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881/artifacts/16282986516) and [Windows](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881/artifacts/16284800199). No Android artifact exists for this run.

The workflow source at this head retries `./gradlew assembleDebug` up to four times, then exits non-zero. The job summary identifies the failed step but the available GitHub read interface did not expose its step log, so the underlying Gradle error is **not diagnosed**. Do not infer a dependency rate-limit or source-code regression without that log. Next action is to retrieve the exact Android job log, identify the failing Gradle task/error, and only then decide whether a code/workflow change is justified. No speculative retry or source change was made.

This failure supersedes the prior successful cross-platform run as the latest exact-head CI status. The 8 December successful run remains valid for its own parent commit only. Release signing remains skipped without private signing material; no physical-device acceptance, safe update compatibility, real-data backup/restore, Windows runtime acceptance, or deployed-web browser acceptance is established. No secrets, keys, settings, deployment targets, merge, or public release were changed.


### Android Gradle failure diagnosis — 10 December 2026 follow-up

The Android job log for run #48300854881 was retrieved after the checkpoint above. The failure is an external Maven Central HTTP 429 rate limit while Gradle resolves Android build dependencies, including `commons-codec:commons-codec:1.10`, `com.squareup:javawriter:2.5.0` and `com.google.code.findbugs:jsr305:3.0.2`. The existing workflow's four `assembleDebug` attempts all exhausted; the final log states `Android debug build failed after 4 attempts`. No Kotlin/Java compilation or application-source error was reported before dependency resolution failed.

This is consistent with transient repository throttling, not evidence of a regression in NDWQ source code. The current workflow already retries the same Gradle command, so simply repeating the same run is not a durable mitigation. A repository/mirror change is not made in this checkpoint because changing dependency provenance without a controlled allowlist and validation would weaken supply-chain assurance. Next engineering action: assess a pinned, checksum-verifiable Gradle dependency-cache strategy and a bounded retry/backoff policy; do not silently substitute an unverified Maven mirror. The failed run has no Android APK artifact.


### Android retry result — 11 December 2026

The failed Android job in [run #48300854881](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881), on commit `8b78afbd06f7dcfaad281aeeb616cb86639b6403`, was retried. The latest attempt's three jobs now all conclude **success**:
- `web-and-tests`: success.
- `android`: success. Dependency installation/build, debug APK build, APK identity/certificate recording, API 35 emulator launch of the original-identity APK, isolated preview APK build/launch and artifact upload all succeeded. Optional signed release build was skipped because persistent release-signing secrets are not configured.
- `windows-desktop`: success.

Artifacts from the successful retry attempt (GitHub ZIP archive metadata):
- Android `ndwq-integrated-android-debug-apk`: ID `16407532318`, 8,175,525 bytes, SHA-256 `0746f77434356292dae12c810a73a6fd8affd97eb96afa641c47a7a309c52771`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881/artifacts/16407532318); expires **24 December 2026 at 12:47:46 UTC**.
- Web `ndwq-integrated-web`: ID `16282986516`, 342,352 bytes, SHA-256 `508a02784a976d3c4de88fd065e4bdb5cd4730e0a2746f518ed7f514b18fcc98`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881/artifacts/16282986516); expires **23 December 2026 at 12:22:37 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `16284800199`, 95,617,500 bytes, SHA-256 `4a365fe6ff7c4573c4af3352e95b248fc12d551cdaa4b82fd9599f5d473fd77a`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48300854881/artifacts/16284800199); expires **23 December 2026 at 12:24:31 UTC**.

This successful retry demonstrates recovery from the earlier transient dependency-resolution failure on that commit. It does not establish that Maven Central throttling is permanently mitigated. The newer branch head is `190a488731f8283ca4603c53cfd736a83c2f5cf0`; a separate push workflow run for that documentation commit was cancelled by concurrency, and no PR-event run was returned for it at this check. These results therefore verify commit `8b78afbd06f7dcfaad281aeeb616cb86639b6403`, not the current documentation head.

The required historical run [#43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed specifically at `Launch APK in Android emulator`; its web and Windows jobs passed and Android artifact upload was skipped. The successful newer emulator smoke test does not change that historical result. Physical Android acceptance, persistent release signing/signer continuity, safe update compatibility, real-device backup/restore, physical Windows runtime, and accessible web deployment/browser acceptance remain outstanding. Do not uninstall existing phone apps, clear their data, or install this debug APK over them.

## Exact branch-head verification — 12 December 2026

The branch `ndwq-coordinate-system-upgrade` was inspected at `51fb178880fa915953cdf282acdab69761499fcc`. Pull request [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open, draft and unmerged (base `ndwq-desktop-build-integration`). The PR currently reports 98 changed files. No merge or repository configuration change was made.

[Run #48781067663](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48781067663) was triggered by a push to this exact branch head and completed successfully. All required jobs passed:
- `web-and-tests`: scientific/geophysics tests and web production build passed; web artifact uploaded.
- `android`: debug APK built; package/version identity and debug certificate recorded; API 35 emulator boot, original-identity APK launch, separate preview APK build/launch and artifact upload passed. The optional signed-release build was skipped because release-signing secrets are not configured.
- `windows-desktop`: NSIS installer build and artifact upload passed.

Artifacts (GitHub ZIP archive sizes, not installed binary sizes):
- Android `ndwq-integrated-android-debug-apk`: ID `16520162364`, 8,175,525 bytes, SHA-256 `5cb069ee0dd17e1ea805460910566ee09adafbd292572c27b3faa32307fa0b6f`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48781067663/artifacts/16520162364); expires 25 December 2026 at 12:22:32 UTC.
- Web `ndwq-integrated-web`: ID `16520931139`, 342,352 bytes, SHA-256 `991f6c48c676769eee12712bf94daf84d9573f9e17624abc9a1e2b84f549c303`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48781067663/artifacts/16520931139); expires 25 December 2026 at 12:18:39 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `16521443176`, 95,617,588 bytes, SHA-256 `553c9b887a417b06b08c20d5b8c1e9d60700d987b75fc087c893a72f9cde9536`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48781067663/artifacts/16521443176); expires 25 December 2026 at 12:20:59 UTC.

The requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is terminally failed. Its web and Windows jobs passed; Android debug APK build passed, but the exact step `Launch APK in Android emulator` failed and Android artifact upload was skipped. The newer successful emulator launch in run #48781067663 is current automated evidence, but it does not alter the historical result or establish physical-device visual acceptance.

Release-signing audit: the current workflow only runs `assembleRelease` when all four signing secrets are present. The signing-preparation script rejects partial configuration and malformed base64, writes the temporary keystore and Gradle init script with mode 0600, and keeps passwords out of the generated init script. The release workflow checks package/version metadata and runs `apksigner verify`; the setup guide requires the owner to compare the resulting certificate SHA-256 with the fingerprint recorded when the persistent keystore was created. No secret or key was accessed or changed. No signed release was produced in this run, so persistent signer continuity and update compatibility remain unverified.

This exact-head CI result proves automated build/test and emulator smoke-test success only. It does not establish physical Android acceptance, safe update/migration compatibility, real-device backup/restore, Windows installation/runtime on a physical PC, or public web deployment/browser acceptance. Do not uninstall existing apps, clear their data, or install this debug APK as an update. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not a field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.

## Exact branch-head CI verification — 13 December 2026

The current branch `ndwq-coordinate-system-upgrade` was inspected at `c71f0cc719c4181f2808249bf9e8ad3a9194694e`. PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open and draft; it is not merged. The branch head and PR head match. No repository settings, secrets, permissions, signing keys, deployment targets, or release publication were changed.

[Run #48975235767](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48975235767) was triggered by a push to this exact commit and completed successfully. Latest-attempt job and step inspection confirms:
- `web-and-tests`: success; dependency installation, scientific/geophysics tests, web production build and artifact upload all passed.
- `android`: success; Android SDK/emulator setup, dependency installation, debug APK build, package identity/certificate recording, API 35 emulator boot and original-identity APK launch, isolated preview APK build/launch and artifact upload passed. The optional signed-release APK step was skipped because persistent private signing material is not configured.
- `windows-desktop`: success; desktop installer build and artifact upload passed.

Artifacts from this exact run (ZIP archive sizes):
- Android `ndwq-integrated-android-debug-apk`: ID `16617690930`, 8,175,522 bytes, SHA-256 `7d949723fb20c5a0f53a0ebdc9807588394c47f82bbac78fb103784f8b05d46a`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48975235767/artifacts/16617690930); expires **26 December 2026 at 12:43:39 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `16617595772`, 95,617,490 bytes, SHA-256 `8a84ef39d0dcf7ba948f2d3639d8e22aa1076943da560128259970ec3503b6e6`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48975235767/artifacts/16617595772); expires **26 December 2026 at 12:41:08 UTC**.
- Web `ndwq-integrated-web`: ID `16617031556`, 342,352 bytes, SHA-256 `255070359478f2e1038814a83cb7a88c75e9278018de69c06b5d3aa24d94cf26`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/48975235767/artifacts/16617031556); expires **26 December 2026 at 12:39:36 UTC**.

Backup/restore regression audit at this head: `upgrade/src/storage/backup.js`, `upgrade/tests/backup.test.js`, `upgrade/tests/storage-integration.test.js` and `upgrade/tests/indexeddb-migration.test.js` were inspected. Existing automated coverage includes full-store backup, JSON serialization/deserialization, raw VES/ERT source and separate interpretation preservation, null/missing measurement preservation, partial-backup semantics, merge/replace behavior, empty-replacement refusal, duplicate/invalid primary-key rejection, rollback after a failed IndexedDB write, and historical schema upgrades. These tests passed as part of the exact-head `web-and-tests` job. This is automated fake-IndexedDB evidence, not a backup/restore test against the user's actual phone database.

The requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed at `Launch APK in Android emulator`; its Android artifact upload was skipped. Later successful emulator runs do not rewrite that historical result.

Remaining acceptance gates are unchanged: persistent production signing and signer continuity; safe signed update/migration compatibility; human physical Android installation, first-screen rendering and core workflows; recoverable backup/restore on real device data; Windows installer installation/runtime on a physical PC; accessible web deployment and supported-browser testing; and scientific references, local calibration assumptions and acceptance sign-off. Do not uninstall existing NDWQ installations, clear their data, or install a debug APK over them. ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands need local justification; WQI alone does not establish potability.



## Exact branch-head CI and backup-screen inspection — 14 December 2026

The live branch `ndwq-coordinate-system-upgrade` and PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) were rechecked. The PR is still open, draft and unmerged; its head is `8b464cf1217e110848663be2fc5e1994dbaee0a6` and its base is `ndwq-desktop-build-integration`. No merge or repository configuration change was made.

[Run #49108342316](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49108342316) is a completed successful push run on that exact branch head. Latest-attempt job and step inspection confirms:
- `web-and-tests`: passed dependency installation, scientific/geophysics tests, web production build and artifact upload.
- `android`: passed SDK/emulator setup, dependency installation, debug APK build, explicit version setup, identity/certificate recording, API 35 emulator boot and original-identity APK launch, isolated preview APK build and artifact upload. The optional signed-release build was skipped because persistent private signing material is not configured.
- `windows-desktop`: passed installer build and artifact upload.

Artifacts from this exact run (ZIP archive sizes; all were unexpired when checked):
- Android `ndwq-integrated-android-debug-apk`: ID `16673258817`, 8,175,535 bytes, SHA-256 `24b3177d857d6b20ede2ba7853d53ad67a534d2bff3584b57532ed8e6c846f83`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49108342316/artifacts/16673258817); expires **27 December 2026 at 12:20:21 UTC**.
- Web `ndwq-integrated-web`: ID `16673123569`, 342,352 bytes, SHA-256 `bc3c2704e7bcba7ca2be25c3a71a10d9bb3614d6c97695a7f7a170bc45d9141d`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49108342316/artifacts/16673123569); expires **27 December 2026 at 12:16:09 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `16673394681`, 95,617,492 bytes, SHA-256 `2fb150c0f5418a1ab6c545f77f55ab70229591b2e9c57f8cea795a2f37c9a399`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49108342316/artifacts/16673394681); expires **27 December 2026 at 12:17:37 UTC**.

User-facing backup screen review: `upgrade/src/pages/DataBackupPage.jsx` provides a full JSON backup download, file parsing and validation before restore, record-count preview, merge as the default mode, and a confirmation dialog warning that replace clears records and should only proceed after a fresh device backup. It surfaces backup/restore errors and completion counts. The screen does not independently prove that a downloaded backup is recoverable, and the replace warning relies on the user's confirmation; neither the screen nor fake-IndexedDB tests replace a real-device backup-and-restore acceptance test. No source change was justified by this inspection, so this run records evidence rather than changing restore behavior speculatively.

The separately requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed at `Launch APK in Android emulator`; its Android artifact upload was skipped. The later successful emulator launches do not change that historical result.

The successful run above verifies automated build/test and emulator smoke-test behavior only. It does not establish persistent production signing/signer continuity, safe update compatibility, physical Android acceptance, recoverable backup/restore on the user's phone, Windows installation/runtime on a physical PC, or accessible web deployment/browser acceptance. Do not uninstall existing phone apps, clear their data, or install a debug APK over them. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI and backup/restore recovery audit — 15 December 2026

The live PR #2 and branch `ndwq-coordinate-system-upgrade` were inspected before this update. PR #2 remains open, draft and unmerged; its head is `4499597ee867cbeeddc078ca0cf1b7c784262464`. The release document blob SHA before this update was `bccf290484098989171abb2e1033b3f9774d49cf`. No repository settings, secrets, permissions, signing keys, deployment targets, or release publication were changed.

[Push workflow run #49282135561](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49282135561) completed successfully on that exact branch head. Latest-attempt jobs and relevant steps:
- `web-and-tests`: success; dependency installation, scientific/geophysics tests, web production build and artifact upload all passed.
- `android`: success; debug APK build, explicit version setup, package identity/certificate recording, API 35 emulator boot and original-identity APK launch, isolated preview APK build and artifact upload all passed. The optional signed-release APK step was skipped because persistent private signing material is not configured.
- `windows-desktop`: success; installer build and artifact upload passed.

Artifacts from this exact run (ZIP archive size and GitHub artifact digest):
- Android `ndwq-integrated-android-debug-apk`: ID `16749281294`, 8,175,494 bytes, SHA-256 `46115af87f194832963db436d04be7519f5f25645cf68d736150108db1b8e055`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49282135561/artifacts/16749281294); expires **28 December 2026 at 12:10:23 UTC**.
- Web `ndwq-integrated-web`: ID `16748104282`, 342,361 bytes, SHA-256 `b42a40da42e7b6713e9c5334b6c9e70596cc581ad1c7dbfbfcb4efc0e92cfbf6`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49282135561/artifacts/16748104282); expires **28 December 2026 at 12:05:58 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `16747644775`, 95,724,918 bytes, SHA-256 `a620c9b3a7214f31cdcb9733efd29124576713ab2fdba3fc26eaea696499801a`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49282135561/artifacts/16747644775); expires **28 December 2026 at 12:07:32 UTC**.

Backup/restore source review at this head covered `upgrade/src/storage/backup.js` (blob `a67607e8b2d190507e018b4fa8f3b54350ab12ea`), `upgrade/src/pages/DataBackupPage.jsx` (blob `bbccfc901cc65627209a2a0761cb1b89548a0135`), `upgrade/tests/backup.test.js` (blob `fc3c523862683eefce81c36670d6c8a36b87220b`), `upgrade/tests/storage-integration.test.js` (blob `1bcd13550373157e0468bf8443eba501a2194e00`) and `upgrade/tests/indexeddb-migration.test.js` (blob `4d8d4f06e6726db8a07b6f0a65256facf9ee7e76`). Existing tests cover full-store JSON round-trip, null/missing measurement preservation, raw VES/ERT source and separate interpretation preservation, partial restore semantics, merge conflict handling, empty-replacement refusal, duplicate/invalid keys, failed-write rollback, and legacy schema upgrades. The exact-head test job passed these suites.

The UI validates a selected JSON backup before showing per-store record counts, defaults to merge, and asks for confirmation before replace. A review found no source defect sufficiently established to justify a speculative code change. The remaining usability/safety limitation is that the app cannot independently prove the user has retained a downloaded backup outside the device; the replace confirmation relies on the user's statement. Automated fake-IndexedDB rollback tests are not evidence of recovery on the user's actual phone.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) is terminally failed: its Android job failed at the exact step `Launch APK in Android emulator`; the Android artifact upload was skipped. Web and Windows jobs passed. This historical result remains failed despite later successful emulator launches; it produced no Android artifact to link.

Release gates remain: persistent production signing and signer continuity; safe signed update/migration compatibility; human physical Android install, first-screen rendering and core-workflow acceptance; recoverable backup/restore on actual device data; Windows installer installation/runtime on a real PC; accessible web deployment and supported-browser acceptance; and documented scientific references, local calibration assumptions and sign-off. Do not uninstall existing NDWQ installations, clear their data, or install a debug APK over them. ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI verification — 16 December 2026

At the start of this run, branch `ndwq-coordinate-system-upgrade` and open draft PR #2 both pointed to `2896a0031e9a77d884edd592946f77456e916b5d`. The branch was unchanged while this release-evidence update was prepared.

[Push workflow run #49538794891](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49538794891) completed successfully on that exact commit. All three latest-attempt jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, web production build and upload passed.
- `android`: debug APK build, package identity/certificate recording, API 35 emulator launch of the original-identity APK, side-by-side preview build and artifact upload passed. Optional signed-release build was skipped because persistent private signing material is not configured.
- `windows-desktop`: installer build and artifact upload passed.

Exact-run artifacts (ZIP archive metadata; all unexpired when inspected):
- Android `ndwq-integrated-android-debug-apk`: ID `16878968370`, 8,175,482 bytes, GitHub digest `sha256:cf1c698401ba1aaa10d49ee64f28e34f1dfd1977eac279e97485e0775a57c56c`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49538794891/artifacts/16878968370); expires 29 December 2026 at 12:25:53 UTC.
- Web `ndwq-integrated-web`: ID `16878927462`, 342,361 bytes, GitHub digest `sha256:e9d4de1e5cbd66afa0697fc30e6136e4ffc8c35ad0be42803a100bf434426672`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49538794891/artifacts/16878927462); expires 29 December 2026 at 12:22:00 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `16878112578`, 95,724,915 bytes, GitHub digest `sha256:895d28cc515324a9f796af6bc5e67d470e165d7bf61d5dba65f6c905b51c1d68`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/49538794891/artifacts/16878112578); expires 29 December 2026 at 12:24:00 UTC.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) was rechecked. It is terminally completed: web and Windows jobs succeeded; Android job failed at the exact step `Launch APK in Android emulator`; the subsequent Android artifact-upload step was skipped. No APK artifact exists for that historical run. The later successful emulator tests are separate evidence and do not rewrite that failure.

These exact-head CI results establish automated build/test and emulator smoke-test success only. They do not establish persistent release signing, signer continuity, safe signed update/migration compatibility, human physical-device acceptance, actual-device backup recovery, Windows installation/runtime, or accessible web deployment/browser acceptance. Do not uninstall existing phone apps, clear data, or install a debug APK over them. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI verification — 24 December 2026

The live branch `ndwq-coordinate-system-upgrade` and PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) were inspected. Branch HEAD and PR head match at `6b2ec3f29ca198da0d63b9fa389861e3218bd583`. PR #2 remains open, draft and unmerged; base branch remains `ndwq-desktop-build-integration`. No merge, settings, secrets, signing keys, deployment targets or releases were changed.

[Push workflow run #51334437724](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51334437724) completed successfully on this exact HEAD (run number 834; event `push`; 23 December 2026). Latest-attempt jobs and relevant steps:
- `web-and-tests`: success; dependency installation, scientific/geophysics tests, web production build and artifact upload passed.
- `android`: success; API 35 emulator setup, debug APK build, explicit version configuration, package identity and debug-certificate recording, original-identity APK emulator launch, side-by-side preview APK build/launch and artifact upload passed. Optional signed-release APK build was skipped because persistent private signing material is not configured.
- `windows-desktop`: success; Windows installer build and artifact upload passed.

Artifacts from this exact commit (GitHub ZIP archive sizes and archive digests; all unexpired when inspected on 24 December 2026):
- Android `ndwq-integrated-android-debug-apk`: ID `17664530239`, 8,175,488 bytes, SHA-256 `35428b5b7a0972bb3ccd8a99b42ec78b58ca35c87011f0865b9e05387d06f188`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51334437724/artifacts/17664530239); expires **6 January 2027 at 12:44:18 UTC**.
- Web `ndwq-integrated-web`: ID `17662183202`, 342,361 bytes, SHA-256 `044bcdcff48b06eb5409b86b444650498427c9d3cee69b0d50bc44c4ac9a4dca`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51334437724/artifacts/17662183202); expires **6 January 2027 at 12:40:15 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `17663426481`, 95,725,053 bytes, SHA-256 `7bad858f7a74d1d932ceb853a8f48d07fec10eb8afba0acf74efc5027bc913ea`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51334437724/artifacts/17663426481); expires **6 January 2027 at 12:42:07 UTC**.

The corrected Android version-script and fixture commits (`f2e9337`, then `7f2a214`, then `6b2ec3f`) are now covered by the successful exact-HEAD workflow. The intermediate `90addca9` run failed in the scientific/geophysics test job and was superseded by the corrected fixture; the final run passed all three jobs. This confirms the version guard and regression tests execute successfully in CI; it does not prove update compatibility with an APK already installed on a user's phone.

The requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed on commit `0e81667b0876f6d3373fd4aa7b8d227843448676`: web and Windows jobs passed; Android failed at the exact step `Launch APK in Android emulator`; Android artifact upload was skipped. The later successful emulator launch in run #51334437724 is separate evidence and does not alter that historical result.

Android update acceptance remains blocked on the installed app's actual package/version/signing identity and an approved persistent signing identity. Android's update rules require the same application ID, a matching signing certificate (or valid signing lineage), and a version code no lower than the installed version; see [Android app update requirements](https://developer.android.com/google/play/app-updates) and [Android app signing](https://developer.android.com/studio/publish/app-signing). The CI debug certificate is not established as the user's installed-app certificate. Do not uninstall existing installations, clear app data, or install this debug APK over them.

Remaining gates: production signing and signer continuity; safe signed update and database migration compatibility; human physical-device first-screen/core-workflow acceptance; backup/restore using recoverable real-device data; Windows installation/runtime on a physical PC; accessible web deployment and supported-browser testing; and documented scientific references, local DRASTIC calibration assumptions and acceptance sign-off. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI verification — 25 December 2026

At this run, the branch `ndwq-coordinate-system-upgrade` was compared with commit `8e51ec6d46ce1138a84b92ea6b5fd6d8009fe7d6`; GitHub reported identical refs (zero commits ahead or behind). PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open and draft; it has not been merged. The latest PR search snapshot reports 98 changed files. No repository settings, secrets, signing keys, deployment targets or release state were changed.

[Push workflow run #51582234121](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51582234121) completed successfully on exact HEAD `8e51ec6d46ce1138a84b92ea6b5fd6d8009fe7d6` (run 835; pushed 24 December 2026). All three latest-attempt jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, production web build and artifact upload passed.
- `android`: API 35 emulator setup, debug APK build, explicit version configuration, APK identity/signing metadata capture, original-identity emulator launch, side-by-side preview APK build and artifact upload passed. The optional signed-release APK step was skipped because persistent private signing material is not configured.
- `windows-desktop`: installer build and artifact upload passed.

Exact-run GitHub artifact metadata (ZIP archives; all reported unexpired when checked 25 December 2026):
- Android `ndwq-integrated-android-debug-apk`: ID `17765814158`, 8,175,483 bytes, digest `sha256:255228c7f867b3113fb7f8691fe120fc79793417e569dffa7398cbae39d66561`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51582234121/artifacts/17765814158); expires **7 January 2027 at 12:14:59 UTC**.
- Web `ndwq-integrated-web`: ID `17766328742`, 342,361 bytes, digest `sha256:90a73fc477ef8e5465e5add74d091726136ecfd51cd6825ac56ac411e2764d27`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51582234121/artifacts/17766328742); expires **7 January 2027 at 12:11:31 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `17766666817`, 95,724,932 bytes, digest `sha256:87f50d1f7aa1c463be524598c25b2ac900948f99cf81a94441babf08a40f8a94`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51582234121/artifacts/17766666817); expires **7 January 2027 at 12:13:25 UTC**.

This is automated web/scientific-test, Android build/emulator-smoke-test and Windows installer-generation evidence on one commit. It is not production signing, physical-device visual acceptance, real Windows runtime acceptance or public web deployment. The historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains failed at `Launch APK in Android emulator`; its Android artifact upload was skipped. The later successful emulator launch does not change that historical outcome.

Android update compatibility remains unverified: the user's installed package/version/signing identity is not available, and the CI debug certificate is not established as a persistent production signer. Do not uninstall existing installations, clear application data, or install a debug APK over an existing app. Remaining gates include production signing and signer continuity; safe signed update/database migration; physical Android first-screen and core-workflow acceptance; recoverable real-device backup/restore; Windows installation/runtime on a real PC; accessible web deployment and supported-browser testing; and scientific references, local DRASTIC calibration assumptions and acceptance sign-off. ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; WQI alone does not establish potability.


## Exact branch-head CI verification — 26 December 2026

The live PR #2 is open, draft and unmerged. Its head branch is `ndwq-coordinate-system-upgrade`, with exact HEAD `82128901e3a1eaad07478ad7732b32dbda13f421`. The PR base remains `ndwq-desktop-build-integration`. The PR changed-file list contains 98 paths. No repository settings, permissions, secrets, signing keys, deployment targets or release state were changed.

[Push workflow run #51788197400](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51788197400) completed successfully on that exact HEAD (run 836; pushed 25 December 2026). Latest-attempt jobs and key steps:
- `web-and-tests`: success; dependency installation, scientific/geophysics tests, production web build and artifact upload all passed.
- `android`: success; Android SDK/API 35 emulator setup, debug APK build, explicit version configuration, package identity/signing metadata capture, original-identity APK emulator launch, isolated side-by-side preview APK build and upload all passed. Optional signed-release APK build was skipped because persistent private signing material is not configured.
- `windows-desktop`: success; desktop installer build and artifact upload passed.

Exact-run artifact metadata (GitHub ZIP archive sizes and GitHub-provided SHA-256 digests; all unexpired when inspected on 26 December 2026):
- Android `ndwq-integrated-android-debug-apk`: ID `17849198715`, 8,175,501 bytes, digest `sha256:0e596465f42026875d4f715ccc8fd4cdfa7aff14d2235eab0107501dddec8358`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51788197400/artifacts/17849198715); expires **8 January 2027 at 12:57:49 UTC**.
- Web `ndwq-integrated-web`: ID `17849752259`, 342,361 bytes, digest `sha256:d11701d6fd7e5d0b9594b27c9d798f7e099457069fc5c11eead07a3a95c96eaf`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51788197400/artifacts/17849752259); expires **8 January 2027 at 12:54:24 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `17848444717`, 95,724,924 bytes, digest `sha256:fad2abe9bd6ea426703fff9ad7000d96209f08df932d67a929431cc2d7a3a821`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51788197400/artifacts/17848444717); expires **8 January 2027 at 12:56:11 UTC**.

The explicitly requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) was checked again. It is terminally completed: web/tests and Windows passed; Android failed at the exact step `Launch APK in Android emulator`; Android artifact upload was skipped and that run has no APK artifact. The later successful emulator launches above are separate evidence and do not change the historical failure.

This exact-head workflow proves automated tests/builds, CI emulator launch, and installer generation on one commit. It does not establish persistent production signing, signer continuity with the user's installed app, safe signed update/database migration, human physical-device visual acceptance, recoverable backup/restore on real phone data, Windows installation/runtime on a real PC, or accessible web deployment and browser acceptance. Do not uninstall existing phone installations, clear their data, or install a debug APK over them.

Remaining release gates include production signing and signer continuity; safe signed update and migration compatibility; physical Android first-screen and core-workflow acceptance; real-device backup/recovery; Windows installation/runtime; accessible web deployment and supported-browser testing; and documented scientific references, local DRASTIC calibration assumptions and acceptance sign-off. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; WQI alone does not establish potability.

## Android CI transient dependency-rate-limit incident — 27 December 2026

The exact-head push workflow [run #51946356405](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/51946356405) on commit `33d3fcbac443d6e3fea37f23e28ccd1781399858` completed its web/scientific tests and Windows installer jobs successfully, but its Android job failed at **Build debug APK**. The job log shows repeated HTTP 429 (Too Many Requests) responses from Maven Central while Gradle attempted to resolve Android Gradle Plugin transitive dependencies (including `jimfs`, `javax.activation`, and `org.jetbrains:annotations`). The APK build retry loop exhausted four attempts. No APK/emulator launch or Android artifact upload occurred in that attempt. This is evidence of an external dependency-repository rate limit, not an identified application compilation defect.

The failed Android job was re-run without changing source. Retry attempt 2 was later **cancelled** before the Android emulator/build steps completed when a newer branch-head workflow superseded it. It produced no Android APK artifact. Do not count that retry as a pass; use the separate exact-head run recorded below.

The requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed: web and Windows jobs passed; Android failed at the exact step **Launch APK in Android emulator**; its artifact list is empty (no APK was uploaded). The later successful emulator runs are separate evidence and do not alter this historical outcome.

The current branch head remains `33d3fcbac443d6e3fea37f23e28ccd1781399858`; PR #2 remains open, draft and unmerged. Android package identity, production signing, signer continuity, safe upgrade/migration, physical-device acceptance, real-device backup recovery, Windows runtime installation, accessible web deployment, and scientific sign-off remain separate release gates.


## Exact branch-head CI verification — 28 December 2026

The live branch `ndwq-coordinate-system-upgrade` and PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) were re-read from GitHub. Branch HEAD and PR head both equal `dac14ce4b6388128245f7c8b1543acbc206793ec`. PR #2 remains open, draft and unmerged; its base is `ndwq-desktop-build-integration`, with 98 changed files.

[Push workflow run #52108501146](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52108501146) completed successfully on this exact branch HEAD (run 838; push event, 27 December 2026). All three required latest-attempt jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, web production build and upload passed.
- `android`: Android SDK/API 35 emulator setup, debug APK build, explicit version configuration, APK identity/signing metadata capture, original-identity emulator launch, side-by-side preview build and artifact upload passed. Optional production-signed APK build was skipped because persistent private signing material is not configured.
- `windows-desktop`: desktop installer build and artifact upload passed.

Exact-run artifact metadata (GitHub ZIP archive sizes and GitHub-provided SHA-256 digests; all reported unexpired when inspected 28 December 2026):
- Android `ndwq-integrated-android-debug-apk`: ID `17975463320`, 8,175,494 bytes, digest `sha256:f0412acb2a79a9e198683fe170d43fa74b3f0a9bf71ab5fc2529e7f6251fc545`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52108501146/artifacts/17975463320); expires **10 January 2027 at 12:32:33 UTC**.
- Web `ndwq-integrated-web`: ID `17976036529`, 342,361 bytes, digest `sha256:e1b3429d75b5a0f995b9888c69d23bf9aab79d8b9032662f883ea45e7c692ada`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52108501146/artifacts/17976036529); expires **10 January 2027 at 12:28:45 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `17975538238`, 95,724,917 bytes, digest `sha256:bdad8f2309690c549286784d6b1ddd7c6897429b24d6f353845f0adebf687fcd`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52108501146/artifacts/17975538238); expires **10 January 2027 at 12:29:57 UTC**.

The previous Maven Central HTTP 429 incident on run #51946356405 is resolved for this later commit: the exact-head Android build and emulator launch passed on run #52108501146. The earlier retry attempt 2 was cancelled and generated no APK; it is not the evidence of success. The successful new run above is the evidence. This demonstrates that the observed dependency-rate-limit failure did not persist on the next exact-head workflow, but does not prove that Maven Central can never rate-limit future builds.

The explicitly requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed: web and Windows passed; Android failed at the exact step **Launch APK in Android emulator**; the Android artifact list is empty. The successful API 35 emulator launch on run #52108501146 is separate later evidence and does not alter that historical result.

This exact-head run proves automated web/scientific tests and build, CI Android APK build/emulator smoke test, and Windows installer generation on one commit. It does not establish persistent production signing or signer continuity with the user's installed app; safe signed update/database migration; human physical-device first-screen/core-workflow acceptance; backup/restore on actual phone data; Windows installation/runtime on a real PC; accessible web deployment/browser acceptance; or scientific sign-off. Do not uninstall existing phone installations, clear data, or install a debug APK over them. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI verification — 29 December 2026

The live branch `ndwq-coordinate-system-upgrade` and PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) were inspected from GitHub. Branch HEAD and PR head match at `d9b0870123dbf6f6b2b42e5e7a552c3f3fe71973`. PR #2 remains open, draft and unmerged; base branch is `ndwq-desktop-build-integration`. The PR changed-file listing contains 98 paths.

[Push workflow run #52293668322](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52293668322) completed successfully on this exact HEAD (run 839; push event, 28 December 2026). All three jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, production web build and artifact upload passed.
- `android`: API 35 emulator setup, debug APK build, explicit Android version configuration, package/signing metadata capture, original-identity APK emulator launch, isolated preview APK build and artifact upload passed. The optional production-signed release APK step was skipped because persistent private signing material is not configured.
- `windows-desktop`: desktop installer build and artifact upload passed.

Exact-run GitHub artifact metadata (ZIP archive sizes and GitHub-provided SHA-256 digests; all reported unexpired when inspected 29 December 2026):
- Android `ndwq-integrated-android-debug-apk`: ID `18050045940`, 8,175,477 bytes, digest `sha256:e7b19797be32d52469166be4aa9495a1078c65bdd5c11889630abfabb79d7233`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52293668322/artifacts/18050045940); expires **11 January 2027 at 12:25:05 UTC**.
- Web `ndwq-integrated-web`: ID `18047314881`, 342,361 bytes, digest `sha256:dec3ffc374ddfe4d495c06daf84c6a672f341de087b299cceca21dd230fba297`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52293668322/artifacts/18047314881); expires **11 January 2027 at 12:20:39 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `18048902661`, 95,725,063 bytes, digest `sha256:c70b344ed93bf68c64167d74d4053cba6a2daa06bef78a180fd5ec169fc248fb`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52293668322/artifacts/18048902661); expires **11 January 2027 at 12:22:25 UTC**.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) was rechecked on its exact commit `0e81667b0876f6d3373fd4aa7b8d227843448676`. Its Android job is terminally failed at step 9, `Launch APK in Android emulator`; web and Windows jobs passed; Android artifact upload was skipped. No APK artifact exists for that historical run. The later successful emulator launch on run #52293668322 is separate evidence and does not alter that historical failure.

This exact-head run verifies automated web/scientific tests and production build, CI Android debug APK build/emulator smoke test, and Windows installer generation on one commit. It does not establish persistent production signing or signer continuity with the user's installed app; safe signed update/database migration; human physical-device visual acceptance; real-device backup recovery; Windows installation/runtime on a real PC; accessible web deployment/browser acceptance; or scientific sign-off. Do not uninstall existing phone installations, clear data, or install a debug APK over them. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI verification — 31 December 2026

GitHub reports branch `ndwq-coordinate-system-upgrade` and PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) at the same HEAD, `b42bd298551253495177ff4240f473d2c75aea89`. PR #2 remains open, draft and unmerged; its base remains `ndwq-desktop-build-integration` and the changed-file count is 98.

[Push workflow run #52751917377](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52751917377) completed successfully on this exact HEAD (run 841; 30 December 2026). All three latest-attempt jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics test step, production web build and artifact upload passed.
- `android`: API 35 emulator setup, dependency/build, explicit Android version setting, debug APK build, signing metadata capture, original-identity emulator launch, isolated side-by-side preview build and artifact upload passed. The optional production-signed APK step was skipped because private release-signing material is not configured.
- `windows-desktop`: desktop installer build and artifact upload passed.

Exact-run artifact metadata (GitHub ZIP archive sizes and SHA-256 digests; all reported unexpired at inspection on 31 December 2026):
- Android `ndwq-integrated-android-debug-apk`: ID `18240709233`, 8,175,480 bytes, digest `sha256:b9340b8039a39105f6a5a317a16462c2ddc9976881362f4e878958d622826286`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52751917377/artifacts/18240709233); expires **13 January 2027 at 12:45:03 UTC**.
- Web `ndwq-integrated-web`: ID `18239894974`, 342,361 bytes, digest `sha256:7b35c7532067df20953dae8fcc63da18f7ed19982c94c97dbaae967c54981afb`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52751917377/artifacts/18239894974); expires **13 January 2027 at 12:40:44 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `18240678043`, 95,725,061 bytes, digest `sha256:7295482b7a28cf9e1de3fd0f59450cb56830f9b413edbdec425785aa8a6a9062`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52751917377/artifacts/18240678043); expires **13 January 2027 at 12:42:11 UTC**.

The additional IndexedDB regression test committed in this change was included in the successful web/scientific test job. This confirms the test suite passed on the exact branch head; the log inspection did not establish a fresh numerical test-count summary, so none is asserted here.

The requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed on commit `0e81667b0876f6d3373fd4aa7b8d227843448676`: web and Windows passed; Android failed at **Launch APK in Android emulator**; APK upload was skipped and no Android artifact exists. The successful emulator launch on run #52751917377 is later, separate evidence and does not alter that historical result.

This exact-head run verifies automated web/scientific tests and build, CI Android debug APK build/emulator smoke test, and Windows installer generation on one commit. It does not establish production signing or signer continuity with the user's installed app; safe signed update/database migration; human physical-device visual acceptance; backup/restore on actual phone data; Windows installation/runtime on a real PC; accessible web deployment/browser acceptance; or scientific sign-off. Do not uninstall existing phone installations, clear data, or install a debug APK over them. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.


## Exact branch-head CI verification — 1 January 2027

GitHub branch inspection confirms `ndwq-coordinate-system-upgrade` and PR #2 both point to `38788cb04d8b81640c4bfaa3714361455f30e501`. PR #2 remains open, draft and unmerged; its base remains `ndwq-desktop-build-integration` and its changed-file count is 98.

[Push workflow run #52967487406](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52967487406) completed successfully on this exact HEAD (run 842; push event, 31 December 2026). All three jobs passed:
- `web-and-tests`: dependency installation, scientific/geophysics tests, web production build and artifact upload passed.
- `android`: API 35 emulator setup, dependency/build, explicit version configuration, debug APK build, signing metadata capture, original-identity APK emulator launch, isolated preview APK build and artifact upload passed. The optional production-signed release APK step was skipped because persistent private signing material is not configured.
- `windows-desktop`: desktop installer build and artifact upload passed.

Exact-run GitHub artifact metadata (archive sizes and GitHub-provided SHA-256 digests; all reported unexpired when inspected on 1 January 2027):
- Android `ndwq-integrated-android-debug-apk`: ID `18331062746`, 8,175,484 bytes, digest `sha256:10dc0480627f0d753235aa304fff2fe7179deb107d404e36588ba85f5d92d705`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52967487406/artifacts/18331062746); expires **14 January 2027 at 12:53:42 UTC**.
- Web `ndwq-integrated-web`: ID `18330487865`, 342,361 bytes, digest `sha256:30492f3ceefc6b695d579970bfdbb8cbd2108f16d3f70a45bb3d9aceefc91a1b`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52967487406/artifacts/18330487865); expires **14 January 2027 at 12:49:01 UTC**.
- Windows `ndwq-integrated-windows-desktop`: ID `18330414617`, 95,725,057 bytes, digest `sha256:c1a2761c7515168a0ede515da36a74f1d295044951d0d4dd3b4f596d8ed59458`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/52967487406/artifacts/18330414617); expires **14 January 2027 at 12:50:19 UTC**.

The additional IndexedDB missing-index migration regression test is part of the successful scientific/geophysics test job on this exact branch head. The CI log confirms the test step passed; no fresh numerical test count is asserted.

The specifically requested historical [run #43762079209](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/43762079209) remains terminally failed on commit `0e81667b0876f6d3373fd4aa7b8d227843448676`: web/tests and Windows passed; Android failed at the exact step **Launch APK in Android emulator**; APK artifact upload was skipped and no Android artifact exists. The successful emulator launch on run #52967487406 is separate later evidence and does not alter that historical result.

This exact-head run verifies automated web/scientific tests and build, CI Android debug APK build/emulator smoke test, and Windows installer generation on one commit. It does not establish production signing or signer continuity with the user's installed app; safe signed update/database migration; human physical-device visual acceptance; backup/restore on actual phone data; Windows installation/runtime on a real PC; accessible web deployment/browser acceptance; or scientific sign-off. Do not uninstall existing phone installations, clear data, or install a debug APK over them. Scientific limitations remain: ERT inversion is not implemented; imported inversion/interpolation is not field-data inversion; DRASTIC bands require local justification; and WQI alone does not establish potability.
