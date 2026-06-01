# Update Notes — Strategy Tracking & Screenshots

This update adds significant new capability. To install over your existing app:

1. Replace these files in your project folder with the new versions:
   - `index.html`
   - `main.js`
   - `preload.js`
2. Open Terminal, `cd` into the project folder
3. Run `npm run build`
4. Open the new `.dmg` from `dist/`, drag to Applications (replacing the old one)

Your trade data persists across updates — it's stored in your user library, not in the app bundle.

---

## What's new

### Strategy tagging
- New **Strategy** field on every trade (Swing, Intraday, Premium Sell, etc.)
- Managed list with custom-add — type a new strategy and it gets remembered for next time
- Per-instrument lists (stocks vs options vs futures don't pollute each other)

### Bulk Tag tool
- New **⚙ Bulk Tag** button in the top-right
- Tag old trades retroactively without opening each one
- Filter by instrument, by tag status, by existing tag
- Click rows to multi-select, hit Apply

### Strategy filter on Dashboard
- Filter buttons appear automatically when you have 2+ strategies
- All metrics, equity curve, setup table filter to selected strategy
- "Strategy Comparison" table always shows all strategies side-by-side regardless of filter

### Scanner tracking
- New **Scanner** field — track which scanner triggered the trade
- Same managed-list system as Strategy
- New "Scanner Edge" table on dashboard shows which scanners actually produce winners

### New form fields
- **Entry Time / Exit Time** for intraday trades
- **Holding period** auto-calculated in trading days
- **Pre-trade Setup Grade**: Prime / Proceed / Skip (vs post-trade A-F)
- **Conviction 1-5** and **Emotional state** (optional)
- **Exit Reason** dropdown (Stop Hit, Target Hit, Time Stop, Manual, etc.)
- **What Would I Do Differently** field
- **Dollar amount deployed** (auto-suggests from price × qty)

### Expanded market context
- **SPY Status** (above/below 50/200 SMA)
- **VIX Level** (numeric)
- **Sector ETF** + **Sector vs 50SMA**
- Existing Market Regime kept as your overall read

### Screenshots — unlimited, stored locally
- Click **+ Add Screenshots** in the form
- Multiple files at once
- Tag each as Entry / Exit / Other
- Add captions
- Stored in `~/Library/Application Support/TAPE Journal/screenshots/`
- File menu has **Show Screenshots Folder** for easy backup

---

## What you should do first

1. Run `npm run build` and reinstall
2. Open the app, verify your existing trades still appear
3. Open **⚙ Bulk Tag**, filter to "Untagged only," and tag your existing trades with the right strategy. This unlocks the strategy comparison view immediately.
4. Future trades just pick the strategy from the dropdown when logging.
