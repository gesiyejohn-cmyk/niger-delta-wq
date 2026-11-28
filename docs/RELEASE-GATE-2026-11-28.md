# NDWQ release gate — 28 November 2026

This checklist is a release gate, not a declaration that the application is production-ready. Do not publish a production release or ask the user to replace an installed app until every applicable item below has evidence attached to the same release candidate.

## Verified automated baseline

- Candidate branch: `ndwq-coordinate-system-upgrade`
- Candidate commit: `1515f056de494ad42689b5797ae4780a1623be70`
- GitHub Actions run: [#46190758594](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46190758594)
- `web-and-tests`, `android`, and `windows-desktop` jobs all completed successfully on this exact commit.
- Scientific/geophysics and integration test suite: **279 passed, 0 failed**; web production build succeeded.
- Android debug APK installed and launched in the API 35 CI emulator; isolated side-by-side preview APK also built. This is not physical-device acceptance.
- Windows desktop installer artifact was generated. This is not evidence of installation/runtime on a Windows workstation.
- CI artifacts (all expire 12 December 2026):
  - Web: [artifact 15280474997](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46190758594/artifacts/15280474997) — 340,195 bytes.
  - Android debug APK: [artifact 15281357396](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46190758594/artifacts/15281357396) — 8,169,566 bytes.
  - Windows installer: [artifact 15281870886](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46190758594/artifacts/15281870886) — 95,615,546 bytes.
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
