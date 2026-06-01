# Pass 1 Update — Day Trade Section (Calculator + Position Management)

## What's new

### Top-level "⚡ Day Trade" tab
- Added next to Stocks / Options / Futures
- Completely separate from the swing journal
- Five sub-tabs: Calculator, Open Positions, Today's Closed, Skip Log, History

### Account Settings
- Account size, risk %, position cap %, daily loss multiplier
- All math derives from these settings
- Click "⚙ Account Settings" in the status bar to configure
- Defaults: $72,000, 1% risk, 138.9% pos cap (= $100K), 3× daily loss limit ($2,160)

### Daily Context (set once at market open)
- SPY direction, VIX level, regime, macro events, sectors to watch, one-sentence plan
- Auto-attached to every trade you log that day
- Click "+ Set Context" / "Edit Context" in the status bar
- Persists per date — change days, set new context

### Status Bar (always visible on Day Trade page)
- Day P&L (live as fills come in)
- Trade count (closed + open)
- Daily loss limit
- Account size + 1% risk amount
- Consecutive loss counter
- Status indicator: GREEN / YELLOW / 15 MIN PAUSE / TRADE LIMIT / LIMIT HIT

### The Calculator (the heart of Pass 1)
- Setup section: ticker, direction, strategy, instrument, timeframe, optional trigger time
- If options selected: strike, expiry, delta, spread, 0DTE flag (auto-caps risk at 0.5%)
- Six-signal scoring: tap-to-toggle buttons with helper text
- Live score → verdict → sizing modifier (0/50%/75%/Full)
- Numbers: entry, stop, target, target 2 (optional), ATR, stop type
- **Live calculations panel**:
  - Risk per share
  - Position size (auto-rounded for shares vs contracts)
  - Position value + % of account + cap check
  - Stop % (must ≤ 3%) — pass/fail indicator
  - ATR multiple (must ≥ 1.0×) — pass/fail indicator
  - Planned R:R + tier — must ≥ 2:1
  - Auto-suggested scaling plan based on R:R tier
  - Daily loss limit and position cap displayed
- **Verdict block**:
  - Big GO / REVIEW header
  - All failed checks listed with specific reasons
  - "Enter Trade" button (green) when GO
  - "Override + Enter" button (red, prompts for reason) when REVIEW
  - "Save as Skip" button always available (logs to Skip Log)

### Discipline Enforcement
- **Daily loss limit hit** → New trades blocked. Override available but logged.
- **Two consecutive losses** → 15-min pause enforced (countdown shown). Override available.
- **Override on individual trades** → Logged with reason for end-of-day analysis.
- All overrides marked with ⚠ in the Open Positions panel and Today's log.

### Open Positions
- Sticky list of trades with remaining shares
- Each row shows: ticker, direction, strategy/score, entry/stop/target, size remaining, realized P&L from partials
- "+ Exit Fill" button per position
- Fills are tracked individually — supports scaled exits (multiple fills per trade)
- Fill modal: shares, price, time (auto-fills now), reason, fees
- When all shares filled, trade auto-moves to "Today's Closed"

### Today's Closed Log
- Compact table of today's completed trades
- Shows entry time, ticker, direction, strategy, score (with * if override), instrument, entry, weighted avg exit, P&L, R-multiple
- Edit button (full review functionality coming in Pass 2)

### Skip Log
- 5-field quick log: ticker, score, strategy, reason, optional follow-up note
- Triggered from the Calculator's "Save as Skip" button
- Captures setup score so you can later analyze whether your skip filter is calibrated correctly

### History
- All days, grouped by date with daily P&L + win count
- Compact view across all completed days

## What's NOT in this Pass yet (coming in Pass 2)
- End-of-day batch review (qualitative fields, emotion, plan-followed, mistakes, tags, lessons)
- Trigger-time backfill (slippage analysis)
- Day Trade dashboard (performance by signal score, by individual signal, override frequency analysis, plan adherence, mistake frequency, time-of-day, market regime breakdown)
- Multi-Day Extension fields when Strategy = Multi-Day Extension

## How to install

1. Replace `index.html` in your project folder with the new one
2. Open Terminal, `cd` into the project folder
3. Run `npm run build`
4. Open the new `.dmg` in `dist/`, drag to Applications (replaces old)

Existing data persists across reinstalls.

## What to test in Pass 1

1. Open the app, click "⚡ Day Trade" tab
2. Click "⚙ Account Settings" — verify defaults match your account ($72K, 1%, etc.). Adjust if needed.
3. Click "+ Set Context" — fill out today's market read.
4. Try the Calculator with a test setup:
   - Score 6/6, valid R:R, valid stop → should show GO
   - Score 4/6 → should show smaller risk allowance
   - Stop too tight (< 1× ATR) → should show REVIEW with specific reason
   - R:R below 2:1 → should show REVIEW
5. Hit Enter Trade on a GO setup → should appear in Open Positions
6. Add an exit fill (partial or full) → should compute realized P&L
7. Close all shares → trade moves to Today's Closed

If anything breaks, check browser console (View → Toggle Developer Tools) and let me know what error you see.
