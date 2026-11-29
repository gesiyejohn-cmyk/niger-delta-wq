# NDWQ exact-head CI evidence — 29 November 2026

## Candidate identity

- Branch: `ndwq-coordinate-system-upgrade`
- Commit: `f1cb61e85bdbbcbbf70400592fc927a475dd4b86`
- Workflow: [GitHub Actions run #46200552584](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46200552584)
- The completed run's head SHA exactly matches the branch commit above.
- Result: **success**. All three required jobs completed successfully on this exact commit.

## Verified jobs

- `web-and-tests`: **292 tests passed, 0 failed**; production web build and artifact upload succeeded.
- `android`: original-identity debug APK built; package/signing metadata recorded; Android API 35 CI emulator booted and the original-identity app installed/launched; isolated side-by-side preview APK was also built and passed the emulator smoke test.
- `windows-desktop`: Windows NSIS installer build and artifact upload succeeded.

## Artifacts

All artifacts are temporary GitHub Actions artifacts with 14-day retention. Sizes below are uploaded artifact sizes.

- Web `ndwq-integrated-web`: ID `15284878209`, 341,185 bytes. [Download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46200552584/artifacts/15284878209). SHA-256: `a614f997c65cd357d7900e55caf8c76db8085bc263865231fd3644b7e9b1dddf`. Expires 12 December 2026 23:13:55 UTC.
- Android `ndwq-integrated-android-debug-apk`: ID `15284644198`, 8,172,517 bytes. [Download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46200552584/artifacts/15284644198). SHA-256: `1bc72b5c5bdd6140629848e8f910d907ac8ba6f18c00338fbb7e56ab59a17da1`. Expires 12 December 2026 23:18:17 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `15285810428`, 95,616,495 bytes. [Download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46200552584/artifacts/15285810428). SHA-256: `6897d51e296da869465e59fc5ee542ab6335fc4bad03631b9ef83344f38f6878`. Expires 12 December 2026 23:15:29 UTC.

## Scope and release boundary

This is same-commit automated CI evidence. Android evidence is a debug build and CI emulator install/launch, not a production-signed package or physical-phone acceptance. The CI debug signer does not establish update compatibility with any app already installed on the user's phone. Windows installer generation is not physical Windows workstation acceptance. The web artifact is not a public deployment.

Do not ask the user to install this APK as a routine update. The integrated acceptance candidate remains blocked on persistent Android release signing and update-compatibility verification, populated-device backup/restore and migration acceptance, independent scientific/reference-data acceptance, physical Android acceptance, Windows workstation acceptance, and web deployment/browser acceptance.

Pull requests #2 and #6 remain open drafts and unmerged. Neither may be merged without separate explicit user authorization.


## IDW export provenance and exact-head three-platform verification — 29 November 2026

- Branch: `ndwq-coordinate-system-upgrade`
- Commit: `6268eaf1b5e7169d2a0deba242c124ea7feaa38f`
- Workflow: [GitHub Actions run #46264250433](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433)
- Exact-head result: **success**. The run head SHA matches the branch head; `web-and-tests`, `android` and `windows-desktop` all completed successfully.

### Verified jobs

- `web-and-tests`: **296 passed, 0 failed**; production web build and upload passed.
- `android`: original package `com.nigerdeltawq.mobile`, label `Niger Delta WQ`, versionCode `1`, versionName `1.0`; API 35 emulator install/launch passed and observed the app process plus resumed `MainActivity`. The separate `com.nigerdeltawq.mobile.preview2` APK also passed. CI debug certificate fingerprint: `305766f037dff466287974a6194c174e00f119a26fc185cd133957e5b15c0342` (not a production key).
- `windows-desktop`: NSIS installer built and uploaded; the log confirms no code-signing certificate is configured and signing was skipped.

### Artifacts

- Web `ndwq-integrated-web`: ID `15311610920`, 341,662 bytes, SHA-256 `a8fe460e7c362a454026dee48480ba767ecf4a4aa6f86eea16c8e328c15ee3b9`. [Download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433/artifacts/15311610920). Expires 13 December 2026 12:49:38 UTC.
- Android `ndwq-integrated-android-debug-apk`: ID `15311268934`, 8,173,821 bytes, SHA-256 `35857df3209972c1739e1e5e4fdb2be36e47c434921f436bcb129aa57fc5d2a1`. [Download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433/artifacts/15311268934). Expires 13 December 2026 12:53:42 UTC.
- Windows `ndwq-integrated-windows-desktop`: ID `15311228558`, 95,616,803 bytes, SHA-256 `2017e1ec1e7579e3a1010828e59feeb6f7eddfb31812ae8c9b6492f86a70a7f7`. [Download](https://github.com/gesiyejohn-cmyk/niger-delta-wq/actions/runs/46264250433/artifacts/15311228558). Expires 13 December 2026 12:51:20 UTC.

### IDW export provenance fix

The export now includes a rectangular metadata/cell table. Each row identifies the source as `synthetic_training_example` or `saved_sample_registry`; synthetic exports are explicitly marked **not field observations**. Metadata records sample count, parameter, CRS, method, IDW power, neighbour limit, search distance and grid dimensions. Filenames distinguish the two sources. Saved sample records are not assumed to have independently verified field provenance. Masked values stay blank rather than becoming zero, formula-like metadata is neutralized, and changing settings clears stale calculated output. Regression tests cover both provenance modes, CSV rectangularity, blank masked values, formula escaping and filename separation.

The first two test attempts found a regex escaping error and a mistaken expected filename; both were corrected. The final run on this exact commit passed all 296 tests.

### Remaining acceptance gates

The successful emulator run is not human visual acceptance. Android production signing and update compatibility with the user's existing app, backup/restore against actual device data, physical Android first-screen/core-workflow checks, physical Windows installer/runtime testing, accessible web deployment/browser testing and scientific/reference/local-calibration sign-off remain outstanding. Do not uninstall, clear data or install the debug APK over an existing phone installation. PR #2 remains open/draft/unmerged; no public release or deployment was performed.
