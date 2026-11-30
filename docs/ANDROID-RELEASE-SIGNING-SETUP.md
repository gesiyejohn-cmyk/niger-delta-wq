# NDWQ Android release-signing setup

This procedure creates a persistent Android upload/release keystore on a computer you control and stores its contents only in GitHub Actions secrets. **Do not send the keystore, its passwords, or its base64 representation in chat, email, or an issue.** Do not commit the keystore to Git.

## 1. Create the keystore locally

Install a trusted JDK (the project CI uses Java 21). In a private local directory that is not inside the repository, run:

```sh
keytool -genkeypair -v \
  -keystore ndwq-release-upload.keystore \
  -alias ndwq-upload \
  -keyalg RSA -keysize 4096 -sigalg SHA256withRSA \
  -validity 10000
```

Keytool prompts for a keystore password, key password, and certificate details. Use strong unique passwords and store them in a reputable password manager. For the least surprise with the CI workflow, use the same password for the keystore and key when prompted; if you choose different passwords, enter each accurately in its matching secret. The alias above is `ndwq-upload`.

Confirm the keystore can be read locally:

```sh
keytool -list -v -keystore ndwq-release-upload.keystore -alias ndwq-upload
```

Record the certificate SHA-256 fingerprint from this output in your secure release records. Keep at least two encrypted offline backups of the keystore and its passwords, stored separately. Losing the keystore can prevent future in-place updates signed with that identity. Never regenerate it after the first production release.

## 2. Add the four GitHub Actions secrets

Open the repository on GitHub, then **Settings → Secrets and variables → Actions → New repository secret**. Add these exact names:

| Secret name | Value |
|---|---|
| `NDWQ_RELEASE_KEYSTORE_BASE64` | Base64 encoding of the complete `.keystore` file |
| `NDWQ_RELEASE_KEYSTORE_PASSWORD` | Keystore password |
| `NDWQ_RELEASE_KEY_ALIAS` | `ndwq-upload` |
| `NDWQ_RELEASE_KEY_PASSWORD` | Password for the key entry |

Create the base64 value locally; do not upload the raw keystore to GitHub as a repository file.

**Linux (GNU coreutils):**

```sh
base64 -w 0 ndwq-release-upload.keystore
```

**macOS:**

```sh
base64 < ndwq-release-upload.keystore | tr -d '\\n'
```

**Windows PowerShell:**

```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path .\\ndwq-release-upload.keystore)))
```

Copy the resulting single-line output directly into the GitHub secret value field. Treat this encoded value as the private keystore itself: it is sensitive. Avoid shell history, temporary text files, clipboard sync, and shared computers where possible. Close the local terminal after use and keep the original keystore in encrypted backup.

## 3. Trigger and verify the signed build

After all four secrets are saved, a new push to `ndwq-coordinate-system-upgrade` will run the workflow. The signing-preparation step should report that signing is configured; the release build then runs `assembleRelease`, verifies the APK signature with Android `apksigner`, and records the certificate and APK SHA-256 in the artifact metadata.

A successful debug build is not a signed release. Accept a signed build only when the run on the intended commit completes successfully and its uploaded artifact contains `ndwq-integrated-android-release.apk` plus `ndwq-release-build-metadata.txt`. Check that the recorded certificate SHA-256 matches the fingerprint recorded in step 1.

Do not install or distribute a candidate until the signed APK, application ID, version code/name, and certificate fingerprint have been checked. This CI procedure does not by itself prove migration safety, backup recovery, or physical-device acceptance.

## 4. Important safeguards

- Keep the same keystore, alias, and signing identity for every future production update.
- Never commit secrets or keystore files; never paste them into chat or support tickets.
- Limit GitHub repository write/admin access to trusted maintainers.
- If any secret or keystore is exposed, treat it as compromised and stop release work until the signing recovery plan is reviewed.
- The current CI debug APK is not a production update and must not be installed over an existing app as a shortcut.
