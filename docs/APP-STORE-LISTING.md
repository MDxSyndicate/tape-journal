# App Store Listing — Ready-to-Paste Copy

Draft metadata for the Mac App Store submission (App Store Connect). Character limits are Apple's; counts below are within limit. Tweak voice to taste.

## Names & categories

- **App Name** (max 30 chars): `TAPE Journal` *(13)*
- **Subtitle** (max 30 chars): `Trade journal & risk sizing` *(27)*
- **Primary category:** Finance
- **Secondary category:** Productivity
- **Bundle ID:** `com.mdxsyndicate.tapejournal` *(or your LLC domain — decide before first submission, it's permanent)*

## Promotional text (max 170 chars — editable any time without review)

```
Log every trade, score setups before you take them, size by risk, and see which signals actually make you money. 100% local — your data never leaves your Mac.
```
*(159 chars)*

## Description (max 4000 chars)

```
TAPE Journal is a focused trade journal for active traders — swing and day trading across stocks, options, and futures. It doesn't just record what you did; it helps you trade with discipline and learn from your own history.

Everything runs locally on your Mac. No account, no cloud, no subscription, no tracking. Your trading data never leaves your device.

THE JOURNAL
• Full trade log with entries, exits, R-multiples, P&L, and holding periods
• Strategy and scanner tagging, plus a bulk-tag tool to backfill old trades
• Performance dashboard: equity curve, win rate, profit factor, expectancy
• Breakdowns by strategy, scanner, and setup
• Market-context fields (SPY vs. moving averages, VIX, sector, regime)
• Unlimited screenshots per trade and Excel import/export

THE DAY-TRADE WORKFLOW
• Pre-trade calculator that scores your setup on six signals and gives a clear GO / REVIEW verdict
• Risk-based position sizing — tighter stops size up, weaker setups size down, with a hard position cap
• Discipline guardrails: daily loss limit, consecutive-loss cooldown, and logged overrides
• Open/closed position tracking with partial (scaled) exits
• End-of-day review: plan adherence, emotion, execution grade, mistakes, and lessons
• Slippage tracking: compare your trigger time and actual fill to your plan
• Analytics that show which signals actually predict your winners, plus performance by time of day, market regime, and discipline

WHY IT'S DIFFERENT
TAPE Journal is built around a simple idea: the edge isn't just in the trades you take, it's in honestly reviewing them. The app makes the pre-trade plan and the post-trade review fast enough that you'll actually do them.

PRIVACY
No servers. No analytics. No accounts. All data is stored locally and only leaves your device if you export it yourself.

TAPE Journal is a journaling and analysis tool. It is not financial advice and does not connect to any broker.
```

## Keywords (max 100 chars, comma-separated, no spaces after commas)

```
trade journal,trading,day trading,swing,stocks,options,futures,risk,position size,P&L,journal,investing
```
*(~99 chars — trim if App Store Connect flags it. Don't repeat words already in the app name.)*

## URLs

- **Privacy Policy URL** (required): host `docs/PRIVACY.md` content publicly → paste URL
- **Support URL** (required): a page with a contact email (can be the same simple site)
- **Marketing URL** (optional)

## App icon

- 1024×1024 PNG, no alpha/transparency, no rounded corners (Apple rounds it). You already have `icon.png` at 1024×1024. ✅

## Screenshots (Mac)

Required: at least 1, up to 10. Must be one of these exact sizes (16:10):

| Size | Notes |
|------|-------|
| 2560 × 1600 | Recommended (Retina) |
| 2880 × 1800 | Retina alt |
| 1280 × 800 | Non-Retina |
| 1440 × 900 | Non-Retina alt |

Suggested shot list (in order — first screenshot matters most):
1. Day-Trade **Dashboard** with data (the analytics hero shot)
2. The **pre-trade calculator** showing a GO verdict + position sizing
3. The **end-of-day review** modal
4. The main **swing journal** dashboard / equity curve
5. A **trade log** table

> I can auto-generate these at 2560×1600 with seeded demo data using the same script that made `docs/screenshot.png` — just ask and I'll produce the set.

## Other App Store Connect fields

- **Age rating:** 4+ (no objectionable content)
- **Price:** Free (Tier 0) — no in-app purchases
- **Copyright:** `© 2026 MDxSyndicate` *(update to your LLC name if you form one)*
- **Export compliance:** The app uses only standard OS/HTTPS encryption (and is fully offline). You'll typically answer "No" to using non-exempt encryption, or claim the standard exemption. Confirm with the on-screen questions.
- **App Review notes:** mention it's a local-only journaling tool with no login required, so the reviewer can use it immediately.

## Heads-up for review

- A reviewer may probe whether this is "just a web page." It's a genuine app with offline local storage, native menus, and filesystem screenshot storage — note that in the review notes.
- Finance category + the disclaimer ("not financial advice") is good to keep in the description.
