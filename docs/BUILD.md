# TAPE Journal — Mac App Build Guide

You're going to build your trade journal into a real `.app` bundle that runs natively on macOS. No browser, no Safari issues, just a proper app.

**Time required:** ~10 minutes (most of it is waiting for downloads).

---

## STEP 1: Install Node.js

Node.js is the JavaScript runtime that Electron needs. You only do this once on your Mac.

1. Go to **https://nodejs.org**
2. You'll see two big green buttons. Click the **LTS** version (left button — currently labeled 22.x or higher).
3. The `.pkg` installer downloads. Open it.
4. Click through the installer (Continue → Continue → Agree → Install). Enter your Mac password when prompted.
5. Wait for "Installation Successful." Close the installer.

To verify it worked, open **Terminal** (Cmd+Space, type "terminal", hit enter), and type:

```
node --version
```

You should see something like `v22.11.0`. If you see "command not found," restart Terminal and try again.

---

## STEP 2: Move the project folder somewhere easy

The folder you downloaded is called `TapeJournal-electron`. Move it to your Desktop or Documents — somewhere you can find it.

In Terminal, navigate into the folder. Type `cd ` (with a space after) and then **drag the folder from Finder onto the Terminal window**. It auto-fills the path. Then hit Enter.

You should see your prompt change to show the folder name. Confirm by typing:

```
ls
```

You should see: `index.html  main.js  package.json  preload.js  icon.png  README.md`

---

## STEP 3: Install dependencies

Still in Terminal, in the project folder, run:

```
npm install
```

This downloads Electron and the build tools (~200 MB). Takes 1-3 minutes. You'll see lots of text scroll by. When it's done, you'll see a new `node_modules` folder.

You may see warnings about "deprecated" packages or "vulnerabilities" — ignore them. They're standard noise.

---

## STEP 4: Test it

Run:

```
npm start
```

Your app window should pop up immediately — same dark interface as the HTML version, but in its own window with a real title bar and dock icon.

**Test it:** Log a trade. Close the app. Reopen with `npm start`. Your trade should still be there — Electron uses persistent storage that doesn't get wiped like Safari's.

When you're done testing, close the window or hit `Ctrl+C` in Terminal.

---

## STEP 5: Build the actual `.app`

This packages everything into a real macOS app you can put in your Applications folder.

```
npm run build
```

Takes 1-2 minutes. You'll see a progress bar and lots of code-signing warnings — ignore them, they only matter if you're publishing to the App Store.

When finished, look in the new `dist/` folder. You'll find:
- **TAPE Journal-1.0.0-arm64.dmg** — the installer
- **mac-arm64/TAPE Journal.app** — the app itself

---

## STEP 6: Install it

Either:
- **Open the DMG** and drag "TAPE Journal" to your Applications folder (standard Mac install), OR
- Just **drag `TAPE Journal.app` from `dist/mac-arm64/`** directly to `/Applications`

Then launch it from Spotlight (Cmd+Space → "tape").

**First launch warning:** macOS will say "TAPE Journal cannot be opened because the developer cannot be verified." This is normal for unsigned apps. Right-click the app → "Open" → "Open" again. After this once, it launches normally forever.

---

## You're done

You now have a real native Mac app for your trade journal. Pin it to your Dock if you want quick access.

**Your existing trades from the HTML version do NOT transfer automatically** — they're stored in Safari's localStorage, the app uses its own. To bring them over:
1. Open the HTML version in Safari one more time
2. Hit "↓ Export Excel" to download a backup
3. Open the new app
4. Hit "↑ Import" and select that file

---

## Updating later

If you want to make changes (tweaks I push you, new features, etc.):
1. Replace `index.html` with the new version
2. Run `npm run build` again
3. Reinstall from the new `.dmg`

Your trade data persists across updates — it's stored in your user library, not inside the app bundle.

---

## Things that go wrong

- **"npm: command not found"** → Node.js install didn't complete. Restart Terminal or reinstall.
- **"npm install" fails partway** → Network issue. Just run it again.
- **Build fails with code signing errors** → Should still produce a working `.app` despite the errors. Check `dist/mac-arm64/`.
- **App opens then closes immediately** → Run `npm start` instead and check Terminal output for the actual error.
