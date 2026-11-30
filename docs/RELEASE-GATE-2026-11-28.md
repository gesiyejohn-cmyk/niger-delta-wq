# NDWQ release gate — 28 November 2026

This checklist is a release gate, not a declaration that the application is production-ready. Do not publish a production release or ask the user to replace an installed app until every applicable item below has evidence attached to the same release candidate.

## Verified automated baseline

- Candidate branch: `ndwq-coordinate-system-upgrade`
- Candidate commit: `1f61e70b11f1c7848e00b45b570d3e05a2d0ae66`
- GitHub Actions run: [#46191322677](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46191322677)
- `web-and-tests`, `android`, and `windows-desktop` jobs all completed successfully on this exact commit.
- Scientific/geophysics and integration test suite: **279 passed, 0 failed**; web production build succeeded.
- Android debug APK installed and launched in the API 35 CI emulator; isolated side-by-side preview APK also built. This is not physical-device acceptance.
- Windows desktop installer artifact was generated. This is not evidence of installation/runtime on a Windows workstation.
- CI artifacts (all expire 12 December 2026):
  - Web: [artifact 15281860902](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46191322677/artifacts/15281860902) — 340,195 bytes.
  - Android debug APK: [artifact 15282091794](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46191322677/artifacts/15282091794) — 8,169,564 bytes.
  - Windows installer: [artifact 15282151374](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46191322677/artifacts/15282151374) — 95,615,438 bytes.
- Artifacts are CI outputs, not signed production packages or a web deployment.

## Verified implementation scope and remaining engineering work

- Coordinate engine supports DD, DMS, DDM, hemisphere validation, WGS84 validation, UTM conversion, and zone exceptions; the latest CI includes independent UTM reference checks.
- VES engine calculates Schlumberger and Wenner geometric factors/apparent resistivity. ERT field acquisition and imported inversion-cell visualisation are separate workflows.
- WQI includes configurable weighted arithmetic and CCME calculations, including dataset-level CCME, with missing measurements excluded rather than zero-filled.
- Analytics provides descriptive statistics, sample-value charts, pairwise Pearson correlation, PCA and deterministic k-means clustering. PCA reports explained variance, loadings and sample scores; clustering reports cluster assignments and sizes. Both multivariate routines use listwise-complete rows, exclude null/blank/invalid/non-finite measurements rather than imputing zero, standardize selected variables, and reject inadequate or degenerate inputs. The new tests cover correlated variables, deterministic grouping, missing-value exclusion, constant fields, insufficient rows and invalid cluster configurations. Scientific interpretation and field-data validation remain acceptance tasks.
- Synthetic IDW training data and instructions are committed under `upgrade/test-data/idw/`. The dataset is explicitly synthetic and is loaded into the workspace only, not the saved sample register.

## Mandatory release blockers

- [ ] **PCA and clustering acceptance:** review outputs against independently calculated reference datasets, assess scale/standardisation choices and component interpretation, and validate cluster stability on representative field observations. Automated implementation tests now pass; scientific/field acceptance remains open.
- [ ] **Persistent Android release identity:** configure and securely manage a persistent release signing key; document package ID, certificate fingerprint, versionCode/versionName and update compatibility. Do not assume the CI debug signer can update any existing phone installation.
- [ ] **Physical Android acceptance:** on a controlled test device, install/update the candidate only after backing up the existing app data and confirming signer compatibility. Verify launch, navigation, offline operation, export and app restart. Record Android version, device model, APK hash and test results.
- [ ] **Data-preservation acceptance:** create a full backup from a populated device; verify the downloaded JSON; test merge restore and replace restore on a separate test profile/device; verify samples, settings, sync queue, raw VES readings, separate VES interpretations, ERT models, raw ERT field readings, original ERT CSV source, ERT interpretations, vulnerability assessments and WQI history. Confirm blank/unmeasured values remain blank/null, not zero.
- [ ] **Migration acceptance:** exercise upgrades from the supported legacy database versions using representative populated databases. Confirm every pre-existing record and index survives. Keep a pre-upgrade backup and attach before/after record counts and test logs.
- [ ] **Coordinate acceptance:** test DD, DMS and DDM entry; hemisphere sign handling; boundary values; WGS84 storage; original-entry preservation; UTM zone/hemisphere selection and round-trip checks. Confirm the Niger Delta test locations resolve to the expected UTM zone and that no empty coordinate becomes (0,0).
- [ ] **Scientific/module acceptance:** verify VES calculations and clearly labelled interpretation; ERT array geometry and field-reading calculations; imported inversion-cell interpolation and geological overlay; hydrochemistry meq/L, charge-balance error and diagrams; WQI method/standards labelling; DRASTIC rating provenance; analytics missing-data handling; and IDW convex-hull masking. Synthetic fixtures must remain clearly identified as synthetic, never as independent field validation.
- [ ] **Windows acceptance:** install and launch the generated installer on a supported Windows machine; verify local database persistence, backup/restore, charts, file import/export and uninstall/reinstall behaviour. Document installer signing status.
- [ ] **Web release acceptance:** deploy the tested web build to the intended hosting environment, verify the public URL, HTTPS, routing, browser storage, backup/restore and mobile-responsive operation. A CI build artifact alone does not count as deployment.

## Scientific scope labels that must remain visible

- ERT section rendering is interpolation/visualisation of imported inversion cells; the application does not perform ERT inversion.
- Geological layers are provisional manual interpretations and require independent geological control.
- DRASTIC is an intrinsic-vulnerability screening index; local ratings and classification thresholds need hydrogeological justification.
- WQI results depend on the selected standard and method and do not independently certify water potability.
- IDW is exploratory interpolation within the supported convex hull; it is not a groundwater-potential or vulnerability prediction.
- Synthetic IDW data are training/demo data only and must not be represented as NDU field measurements.

## Release decision

Release is **blocked** until the mandatory checks above are completed and their evidence is reviewed on one identified release candidate. Keep draft PRs #2 and #6 unmerged unless the user explicitly changes that instruction. Do not ask the user to install another APK before the integrated candidate passes the data-safety, signing and physical-device gates.

## Latest integrated E. coli candidate — 28 November 2026

- Candidate branch: `ndwq-coordinate-system-upgrade`
- Candidate commit: `7d64b9ef327a773d7e6c64906cd95e3a8eb31546`
- GitHub Actions run: [#46196865420](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46196865420) — all three jobs completed successfully on this exact commit.
- Web/scientific/integration tests: **286 passed, 0 failed**; web production build passed.
- Android: original-identity debug APK built; package/signing metadata recorded; API 35 emulator boot, install and launch smoke test passed; separate preview APK build passed.
- Windows desktop installer build and upload passed.
- Artifacts (all expire 12 December 2026):
  - Web: [artifact 15283498352](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46196865420/artifacts/15283498352) — 340,370 bytes.
  - Android debug APK: [artifact 15284425891](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46196865420/artifacts/15284425891) — 8,170,275 bytes.
  - Windows installer: [artifact 15284097492](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46196865420/artifacts/15284097492) — 95,615,745 bytes.
- E. coli is present in the microbiological parameter registry with reported CFU/100 mL or MPN/100 mL units. The WHO objective is non-detection in 100 mL (max 0); no CFU↔MPN conversion is assumed. SON objective remains unconfigured pending confirmation against the applicable current national standard.
- E. coli is excluded from the weighted-arithmetic chemical WQI and included in registry-driven CCME objective comparison. Tests cover non-detection, positive detection, blank/unmeasured values, and the separate weighted-arithmetic path.
- This run is automated CI evidence only. Debug signing is not production signing; emulator launch is not physical-device acceptance; Windows installer generation is not workstation acceptance; the web artifact is not a public deployment.
- Pull requests #2 and #6 remain open drafts and unmerged. Do not merge either without separate explicit authorization.
- Release blockers remain: persistent Android release signing/update compatibility, physical-device acceptance, populated-device backup/restore and legacy migration, scientific/reference-data acceptance for analytical/geophysical modules, Windows workstation acceptance, and web deployment.

## Latest IDW validation candidate — 28 November 2026

- Candidate branch: `ndwq-coordinate-system-upgrade`
- Candidate commit: `8da8cb38f573651ebe4f2bfaff3f60551a881c57`
- GitHub Actions run: [#46197865869](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46197865869) — `web-and-tests`, `android`, and `windows-desktop` all completed successfully on this exact commit.
- Automated test suite: **287 passed, 0 failed**; web production build succeeded.
- Android: original application ID `com.nigerdeltawq.mobile` debug APK installed and launched successfully in the API 35 CI emulator. A separate side-by-side preview package `com.nigerdeltawq.mobile.preview2` was also installed and launched. This is emulator smoke-test evidence, not physical-device acceptance.
- IDW data-integrity correction: the shared measurement validator now rejects booleans, objects, blanks, null and non-finite values while preserving genuine numeric zero and numeric string zero. The page uses the same validator before candidate selection. Geographic input is bounded to latitude [-80, 84] and longitude [-180, 180] before UTM conversion.
- Artifacts (all expire 12 December 2026):
  - Web: [artifact 15283674244](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46197865869/artifacts/15283674244) — 340,414 bytes.
  - Android debug APK: [artifact 15283699494](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46197865869/artifacts/15283699494) — 8,170,398 bytes; SHA-256 `69f24e8b911bd7dae3adb50585f24ba3387b7dc013da2fddeed99d0b2ca74304`.
  - Windows installer: [artifact 15284273602](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46197865869/artifacts/15284273602) — 95,615,892 bytes.
- These are CI artifacts. The Android APK is debug-signed; no production release key/update compatibility is established. Windows installer generation is not workstation acceptance; web artifact is not deployment.
- Draft PRs #2 and #6 remain open and unmerged.
- All mandatory release blockers in this document remain in force; do not request a user APK installation before the integrated candidate passes data-safety, signing and physical-device acceptance.


## Latest VES migration integrity candidate — 28 November 2026

- Candidate branch: `ndwq-coordinate-system-upgrade`
- Candidate commit: `2cc6de7868b6f4d432d584d1d6b99d44a8c8fdd8`
- GitHub Actions run: [#46198836585](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46198836585) — `web-and-tests`, `android`, and `windows-desktop` all completed successfully on this exact commit.
- Automated test suite: **288 passed, 0 failed**; web production build succeeded.
- VES migration integrity correction: legacy interpretations embedded in VES raw records are migrated transactionally into the separate interpretation store. If a separate interpretation with the same VES ID already exists but differs, migration aborts rather than overwriting either interpretation. Stable comparison ignores object-key ordering. The regression test verifies that an earlier record's attempted migration writes are rolled back when a later conflict is encountered.
- Android: debug APK build passed; package/signing identity recording passed; original-identity APK installed and launched successfully in the API 35 CI emulator; isolated side-by-side preview APK build passed. This is emulator smoke-test evidence, not physical-device acceptance.
- Windows desktop installer build and upload passed.
- CI artifacts (all expire 12 December 2026):
  - Web: [artifact 15284364461](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46198836585/artifacts/15284364461) — 340,607 bytes.
  - Android debug APK: [artifact 15284702999](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46198836585/artifacts/15284702999) — 8,170,914 bytes.
  - Windows installer: [artifact 15285221122](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46198836585/artifacts/15285221122) — 95,615,734 bytes.
- These are CI artifacts. Debug signing is not production signing; emulator launch is not physical-device acceptance; Windows installer generation is not workstation acceptance; the web artifact is not a public deployment.
- Pull requests #2 and #6 remain open drafts and unmerged.
- Mandatory release blockers remain in force: persistent Android release signing/update compatibility, physical-device acceptance, populated-device backup/restore and legacy migration acceptance, independent scientific/reference-data acceptance, Windows workstation acceptance, and web deployment. Do not request another APK installation before the integrated candidate passes data-safety, signing and physical-device gates.

## Latest exact-head cross-platform verification — 30 November 2026

- Candidate branch: `ndwq-coordinate-system-upgrade`; exact head commit: `f8e8f99256553cc6f8b316668da264fd2e6c2d63` (commit message: "docs: record latest exact-head cross-platform CI evidence").
- [GitHub Actions run #46414724567](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46414724567) completed with **success** on this exact commit. PR [#2](https://github.com/gesiyejohn-cmyk/niger-delta-wq/pull/2) remains open, draft and unmerged.
- Web/scientific tests: **306 passed, 0 failed**; Vite production build passed.
- Android: original-identity debug APK built with package `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, versionCode `1`, versionName `1.0`. API 35 emulator install returned `Success`; launcher `com.nigerdeltawq.mobile/.MainActivity` started and was observed as the resumed activity. The CI-generated debug certificate SHA-256 fingerprint is `47eb0a1eb02db674d4debd1dbcd1298fe47be0c8cbaafda98eee9eaef6167bac`. The isolated preview APK with package `com.nigerdeltawq.mobile.preview2` also installed and launched in the emulator.
- Windows: NSIS installer `Niger-Delta-WQ-Setup-1.0.0.exe` built and uploaded. Electron Builder explicitly reported that no code-signing certificate was configured and signing was skipped.
- Uploaded artifacts (archive sizes and SHA-256 digests; all expire 14 December 2026):
  - Web `ndwq-integrated-web`, ID `15376232380`, 342,352 bytes; SHA-256 `642f58743f8bb4a15c04018675bbb249435afae6be419daae813f774b6f72817`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46414724567/artifacts/15376232380).
  - Android `ndwq-integrated-android-debug-apk`, ID `15376311147`, 8,175,538 bytes; SHA-256 `6e26a7f56192ff03f5dd1bee5ceb4026fec12f61691d79d52691cc5d4808d0ae`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46414724567/artifacts/15376311147).
  - Windows `ndwq-integrated-windows-desktop`, ID `15375339137`, 95,617,498 bytes; SHA-256 `7d716de46a592ce81f76853b1cb66eca66a4a8d995a77b5f1149dee75645caee`; [download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46414724567/artifacts/15375339137).
- This is a successful **CI build and emulator smoke test**, not production release approval. The Android artifact is debug-signed and must not be installed over the user's existing app; persistent release-key custody and update-signature compatibility remain unverified. Do not uninstall or clear existing app data. Physical Android acceptance and populated-device backup/restore remain open. Windows installer signing and real-machine install/runtime acceptance remain open. Web deployment and browser acceptance remain open. Scientific method/reference-data review and sign-off remain open.
- No Android release signing key, Windows signing certificate, deployment target or credentials were created or changed during this verification.

