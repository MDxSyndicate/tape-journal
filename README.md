# ▲ TAPE Journal

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg) ![Platform: macOS | Windows | Browser](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Browser-blue) ![No tracking](https://img.shields.io/badge/data-100%25%20local-success)

A free, local-first **trade journal for active traders** — swing and day trading across stocks, options, and futures. It logs your trades, scores your setups *before* you take them, sizes positions by risk, and turns your history into honest performance analytics. No account, no cloud, no subscription. Your data never leaves your machine.

![TAPE Journal — Day Trade dashboard](docs/screenshots/dashboard.png)

---

## What it does

**Swing / position journal** (Stocks · Options · Futures)
- Full trade log with entry/exit, R-multiples, P&L, holding period
- Strategy & scanner tagging, with a bulk-tag tool for backfilling old trades
- Dashboard: equity curve, win rate, profit factor, expectancy, breakdowns by strategy/scanner/setup
- Market-context fields (SPY vs SMAs, VIX, sector, regime), conviction & emotion
- Unlimited screenshots per trade, Excel import/export

**⚡ Day Trade module** — a disciplined intraday workflow
- **Pre-trade calculator**: six-signal setup score → GO / REVIEW verdict, with risk-based position sizing (tighter stop = bigger size, lower score = smaller size) and a hard position-value cap
- **Discipline enforcement**: daily loss limit, consecutive-loss cooldown, and logged overrides
- **Open/closed position tracking** with scaled (partial) exits
- **End-of-day review**: plan-followed, emotion, execution grade, mistake & context tags, lessons
- **Slippage tracking**: backfill trigger time and actual fill to see your entry delay and price slippage (in $, %, and R)
- **Analytics dashboard**: performance by signal score, *per-signal edge* (which signals actually predict winners), override vs. clean, plan adherence, mistake frequency, time-of-day, and market regime

---

## Screenshots

**Pre-trade calculator** — six-signal scoring, risk-based sizing, and a clear GO / REVIEW verdict:

![Pre-trade calculator](docs/screenshots/calculator.png)

**End-of-day review** — plan adherence, execution grade, mistakes, tags, and slippage backfill:

![End-of-day review](docs/screenshots/review.png)

## Try it (no install)

The whole app is a single HTML file. The fastest way to look around:

1. Download or clone this folder.
2. Double-click **`index.html`** — it opens in your browser and just works.

Everything runs locally in your browser; your trades are saved in that browser's storage.

> Browser mode keeps screenshots in browser storage (limited). For unlimited screenshots saved to disk, use the Mac app below.

## Install the Mac app (recommended for daily use)

Download the latest **universal** `.dmg` (runs on both Apple Silicon and Intel Macs) from the [**Releases**](../../releases) page, then:

1. Open the `.dmg` and drag the app to Applications.
2. **First launch:** the app is open-source and *unsigned*, so macOS will say "developer cannot be verified." Right-click the app → **Open** → **Open**. You only do this once.

The Mac app stores data in `~/Library/Application Support/TAPE Journal/` and keeps screenshots on disk. Your data persists across updates.

## Install on Windows

Download the latest **`Setup.exe`** from the [**Releases**](../../releases) page, then:

1. Run the installer and follow the prompts.
2. **First launch:** the installer is currently *unsigned*, so Windows SmartScreen may say "Windows protected your PC." Click **More info → Run anyway**. (This goes away once the app is code-signed.)

The Windows app stores data under `%APPDATA%\TAPE Journal\`.

*Building from source yourself? See [docs/BUILD.md](docs/BUILD.md).*

---

## Your data & privacy

- **100% local.** No servers, no accounts, no telemetry. Nothing is uploaded.
- Data lives in your browser's `localStorage` (browser mode) or your Mac's Application Support folder (app mode) — the two are separate.
- **Back up regularly** with **↓ Export Excel**, and restore with **↑ Import**. Browser storage can be cleared by the browser, so export is your safety net.

## Notes & limitations

- The Mac build is **unsigned** (no paid Apple Developer cert) — hence the one-time right-click-to-open step.
- Multi-day holds are captured as planning notes; full cross-day exit tracking (a position closed on a later date) isn't modeled yet.
- This is a personal trading tool shared as-is. It is **not financial advice**, and the calculator's rules reflect one risk framework — adjust the account settings to your own.

## Tech

Single-file [`index.html`](index.html): React 18 + Babel (in-browser). **Every dependency — React, Babel, the spreadsheet library, and even the fonts — is bundled locally in [`vendor/`](vendor/), so the app makes zero network requests at runtime and works fully offline.** The vendored libraries are byte-identical to their official cdnjs builds; see [`vendor/PROVENANCE.md`](vendor/PROVENANCE.md) for sources and checksums you can verify. The Mac/Windows app is a thin [Electron](https://www.electronjs.org/) shell ([`main.js`](main.js), [`preload.js`](preload.js)) that adds filesystem screenshot storage.

## License

[MIT](LICENSE) — free to use, modify, and share.
