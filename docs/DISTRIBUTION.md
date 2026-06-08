# Distribution & Signing Guide

This project is already configured for four distribution paths. Each one needs an account/cert that costs money — the build config and entitlements are all in place, so once you have the credentials it's mostly a matter of running the right command.

| Path | What it gives you | Recurring cost | Command |
|------|-------------------|----------------|---------|
| Unsigned `.dmg` | Works today; "unverified developer" warning | Free | `npm run build` |
| Mac, notarized (Developer ID) | Signed direct-download `.dmg`, no warning | $99/yr (Apple) | `npm run build` + notarize env |
| Mac App Store | Store listing, full trust | $99/yr (Apple) | `npm run build:mas` |
| Windows installer | `.exe` setup for Windows users | Free unsigned / cert extra | `npm run build:win` |

---

## 1. Apple Developer Program (covers both Mac paths)

Enroll at <https://developer.apple.com/programs/> — **$99/year**.
- **Individual** account → your personal legal name shows as the seller.
- **Organization** account → a company name shows (needs a free D-U-N-S number + a registered legal entity).

You'll create certificates in Xcode or the developer portal:
- **Developer ID Application** cert → for notarized direct downloads.
- **Apple Distribution** cert + a Mac App Store provisioning profile → for the App Store.

## 2. Mac — notarized direct download (Developer ID)

Lightest "official" path: a signed `.dmg` you host yourself, no Store review.

The Mac config already sets `hardenedRuntime: true` and `build/entitlements.mac.plist` (the JIT exceptions Electron needs). To sign + notarize, provide credentials via env vars and build:

```bash
export APPLE_ID="you@example.com"
export APPLE_APP_SPECIFIC_PASSWORD="xxxx-xxxx-xxxx-xxxx"   # appleid.apple.com → App-Specific Passwords
export APPLE_TEAM_ID="YOURTEAMID"
npm run build
```

electron-builder auto-signs with your Developer ID cert (in the login keychain) and notarizes via those env vars. Result: a `.dmg` that launches with no Gatekeeper warning.

## 3. Mac App Store

Requires the App Sandbox (already configured in `build/entitlements.mas.plist` / `.mas.inherit.plist`).

1. In **App Store Connect** (<https://appstoreconnect.apple.com>): create the app, register bundle id `com.mdxsyndicate.tapejournal`, set category **Finance**, add screenshots, description, age rating, and a **privacy policy URL** (required).
2. Add your provisioning profile path to the `mas` block in `package.json` (`"provisioningProfile": "build/embedded.provisionprofile"`).
3. Build the signed `.pkg`:
   ```bash
   npm run build:mas
   ```
4. Upload `dist/mas/*.pkg` with **Transporter** (free, Mac App Store) and submit for review.

> Notes: Electron apps are accepted on the MAS but expect possible review questions about a "web-based" app. The sandbox stores app data in `~/Library/Containers/com.mdxsyndicate.tapejournal/` (separate from the non-sandbox build's data).

## 4. Windows

The code is already cross-platform. `npm run build:win` produces `dist/TAPE Journal-1.0.0-Setup.exe` (NSIS installer).

- **Best built on Windows** (or CI). Cross-building from macOS works for testing but isn't guaranteed for release.
- **Unsigned** → users see Windows SmartScreen ("Windows protected your PC → More info → Run anyway").
- **To remove the warning**, sign with a Windows code-signing certificate:
  - Standard (OV) cert: ~$200–400/yr. Set `CSC_LINK` (path to `.pfx`) and `CSC_KEY_PASSWORD` env vars before building.
  - EV cert: clears SmartScreen reputation immediately; pricier, needs a hardware token / cloud HSM.
- **Microsoft Store** (alternative to your own cert): one-time **~$19** developer fee. Add an `appx` target and submit via Partner Center — the Store handles trust.

## Icons & assets

- `build/icon.icns` — macOS (1024px source)
- `build/icon.ico` — Windows (multi-resolution: 16–256px)
- `icon.png` — 1024×1024 source

## Privacy policy (needed for the App Store)

A short policy stating the app stores all data locally on the user's device, collects nothing, and transmits nothing will satisfy the requirement. Host it anywhere public and paste the URL into App Store Connect. A ready-to-use draft is in [PRIVACY.md](PRIVACY.md).

## Related prep docs

- **[PRIVACY.md](PRIVACY.md)** — ready-to-publish privacy policy (fill in 3 placeholders, host, paste URL).
- **[APPLE-ENROLLMENT.md](APPLE-ENROLLMENT.md)** — step-by-step organization (LLC) enrollment checklist, incl. the D-U-N-S lead time.
- **[APP-STORE-LISTING.md](APP-STORE-LISTING.md)** — ready-to-paste app name, description, keywords, screenshot specs, and the other App Store Connect fields.
