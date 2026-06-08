# Apple Developer Program — Organization Enrollment Checklist

Goal: enroll as an **organization** (so your LLC's name — not your personal name — appears as the app's seller/developer). Cost: **$99/year**.

## Before you start (gather these)

- [ ] **A legally registered entity** — your LLC must already be formed with the state.
- [ ] **D-U-N-S number** for the LLC. This is the usual bottleneck.
  - Free from Dun & Bradstreet. Check/request via Apple's tool: <https://developer.apple.com/enroll/duns-lookup/>
  - Can take **1–14 business days** to issue if you don't have one yet — request it first.
  - The entity's **legal name, address, and phone** in the D-U-N-S record must match your state registration. Mismatches are the #1 cause of enrollment delays.
- [ ] **A verifiable business phone number** in the entity's name (Apple may call to verify).
- [ ] **A public-facing website** for the entity (a simple one-page site is fine).
- [ ] **Legal authority** — you must be able to confirm you have authority to bind the LLC (as owner/member this is you).
- [ ] **An Apple ID with two-factor authentication enabled** — use one tied to the business, not a shared personal account.
- [ ] **Payment method** for the $99/year fee.

## Enrollment steps

1. Sign in at <https://developer.apple.com/programs/enroll/> with your business Apple ID.
2. Choose **Company / Organization** (not Individual).
3. Enter the entity's **legal name**, **D-U-N-S number**, address, and website — exactly as registered.
4. Confirm you have legal authority to enroll the organization.
5. Submit. Apple verifies the entity (this can take a few days and may include a phone call).
6. Once approved, pay the $99 fee to activate the membership.

## After approval

- [ ] In **Certificates, Identifiers & Profiles**, register the App ID `com.mdxsyndicate.tapejournal` (consider renaming to your LLC's reverse-domain, e.g. `com.<yourllc>.tapejournal`, before first submission — the bundle ID is permanent once published).
- [ ] Create a **Developer ID Application** certificate (for notarized direct downloads) and/or an **Apple Distribution** certificate + **Mac App Store provisioning profile** (for the store).
- [ ] Add the team ID / credentials to your build environment — see [DISTRIBUTION.md](DISTRIBUTION.md).

## Notes

- **Individual vs. Organization:** an individual account is faster (no D-U-N-S, no entity) but lists *your personal legal name*. Only the organization route shows the company name.
- If you change the App ID to your LLC's domain, also update `appId` and `productName` in `package.json` and the entitlements bundle references before building.
