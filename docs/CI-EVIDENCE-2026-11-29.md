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
