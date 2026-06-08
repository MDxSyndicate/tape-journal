# Contributing to TAPE Journal

Thanks for your interest! TAPE Journal is intentionally simple to hack on — and because every trader's rules differ, adapting it to your own methodology is encouraged.

## Project layout

```
index.html        The entire app — UI + logic (React + Babel, compiled in-browser)
main.js           Electron main process (window, native menus, screenshot storage)
preload.js        Electron preload bridge (exposes safe filesystem APIs)
vendor/           React, ReactDOM, Babel, XLSX — bundled locally so the app runs offline
build/            Icons + entitlements for packaging/signing
docs/             Build, distribution, and publishing guides
```

Almost all changes happen in **`index.html`**. It's one large file organized into clearly commented sections (constants, calculators, components). There's no build step for the app code — Babel compiles the JSX in the browser at runtime.

## Running it

**Quickest:** double-click `index.html` — it opens in your browser and works (data saved in browser storage).

**As the desktop app:**
```bash
npm install      # one time — installs Electron + build tools
npm start        # launches the Electron app
```

## Making changes

1. Edit `index.html` (or `main.js` / `preload.js` for the Electron shell).
2. Reload the app (Cmd/Ctrl+R) or restart `npm start` to see changes.
3. Test the flow you touched. There's no automated test suite, so verify by hand: log a trade, run the calculator, open the dashboard, etc.

A handy way to preview in a plain browser with live data is to serve the folder statically (e.g. `npx serve`) and open `localhost`.

## Coding notes

- Keep it dependency-light. New runtime libraries should be vendored into `vendor/` (so the app stays offline-capable), not loaded from a CDN.
- Match the existing style: the app uses a shared color object `C`, helper components (`Section`, `Field`, `Row`, `ModalShell`), and monospace/display fonts. Reuse them rather than introducing new patterns.
- Data is stored in `localStorage` (browser) or the Electron `userData` dir. Keep keys namespaced like the existing ones (`dt:trade:`, `trades:stocks:`, etc.).

## Submitting a pull request

1. Fork the repo and create a branch (`git checkout -b my-feature`).
2. Make your change and test it by hand.
3. Open a PR with a short description of *what* changed and *why*. Screenshots help for UI changes.

## Building installers

See [docs/BUILD.md](docs/BUILD.md) for building the app, and [docs/DISTRIBUTION.md](docs/DISTRIBUTION.md) for signing and store submission.

## A note on scope

This is a personal-discipline tool with opinionated defaults (signal scoring, risk rules, R:R thresholds). PRs that make those configurable are welcome; PRs that simply change the defaults to a different fixed methodology may be better kept as a fork.

## License

By contributing, you agree your contributions are licensed under the project's [MIT License](LICENSE).
