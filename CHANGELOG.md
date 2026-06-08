# Changelog

All notable changes to TAPE Journal are documented here.

## [1.0.0] — 2026

First public release.

### Swing / position journal
- Trade log for stocks, options, and futures with R-multiples, P&L, and holding periods
- Strategy & scanner tagging, plus a bulk-tag tool for backfilling old trades
- Performance dashboard: equity curve, win rate, profit factor, expectancy, and breakdowns by strategy/scanner/setup
- Market-context fields (SPY vs. SMAs, VIX, sector, regime), conviction, and emotion
- Unlimited per-trade screenshots and Excel import/export

### ⚡ Day Trade module
- Pre-trade calculator with six-signal setup scoring → GO / REVIEW verdict
- Risk-based position sizing (size scales with stop distance and setup score) with a hard position-value cap
- Discipline enforcement: daily loss limit, consecutive-loss cooldown, logged overrides
- Open/closed position tracking with scaled (partial) exits
- End-of-day review: plan adherence, emotion, execution grade, mistake/context tags, lessons
- Trigger-time + actual-fill backfill with slippage analysis ($, %, and R)
- Analytics dashboard: performance by signal score, per-signal edge, override vs. clean, plan adherence, mistake frequency, time-of-day, and market regime
- Multi-Day Extension planning fields (planned hold, thesis, management plan)

### Packaging
- Universal macOS build (Apple Silicon + Intel)
- Windows (NSIS) installer
- All libraries vendored locally — the app runs fully offline
- Mac App Store and Developer ID (notarization) build configs included
