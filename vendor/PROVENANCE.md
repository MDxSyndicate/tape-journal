# Vendored dependency provenance

Every third-party file the app loads is bundled here in `vendor/` — there are **no runtime CDN or network requests**. This document records exactly where each file came from and its checksum so anyone can verify the bundled copies are the genuine, untampered upstream builds.

## JavaScript libraries

All four are byte-identical to the official builds published on **cdnjs**. You can confirm this yourself: the SHA-512 below is in [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity) form and matches the hash cdnjs publishes for the same file.

| File | Version | Source (cdnjs) |
|------|---------|----------------|
| `react.production.min.js` | 18.2.0 | `https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js` |
| `react-dom.production.min.js` | 18.2.0 | `https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js` |
| `babel.min.js` | 7.23.5 (babel-standalone) | `https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js` |
| `xlsx.full.min.js` | 0.18.5 (SheetJS) | `https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js` |

**SHA-512 (SRI — matches cdnjs's published integrity hash):**
```
react.production.min.js      sha512-8Q6Y9XnTbOE+JNvjBQwJ2H8S+UV4uA6hiRykhdtIyDYZ2TprdNmWOUaKdGzOhyr4dCyk287OejbPvwl7lrfqrQ==
react-dom.production.min.js  sha512-MOCpqoRoisCTwJ8vQQiciZv0qcpROCidek3GTFS6KTk2+y7munJIlKCVkFCYY+p3ErYFXCjmFjnfTTRSC1OHWQ==
babel.min.js                 sha512-BfcEFQ1SddlO+7JRhcagE5aEc/jc+KUtCsMGjzwkM4WHPgdHmGaYQPmW9snfgfU73cGW7+9sjdk70YErPPVi0w==
xlsx.full.min.js             sha512-r22gChDnGvBylk90+2e/ycr3RVrDi8DIOkIGNhJlKfuyQM4tIRAI062MaV8sfjQKYVGjOBaZBOA87z+IhZE9DA==
```

Reproduce the check for any file:
```bash
echo "sha512-$(openssl dgst -sha512 -binary vendor/react.production.min.js | openssl base64 -A)"
# compare to the value above, and to cdnjs:
curl -s "https://api.cdnjs.com/libraries/react/18.2.0?fields=sri" | grep -o 'umd/react.production.min.js[^,]*'
```

## Fonts

Pulled from **Google Fonts** (latin subset only). JetBrains Mono and Syne are *variable* fonts, so one `.woff2` per family covers all weights; `fonts.css` declares the weights the app uses (Mono 300/400/500/700, Syne 600/700/800).

- Source CSS: `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@600;700;800&display=swap`
- `JetBrainsMono.woff2` — JetBrains Mono (latin subset, variable)
- `Syne.woff2` — Syne (latin subset, variable)

Fonts are licensed under the SIL Open Font License.

## SHA-256 (hex) — all vendored files

```
react.production.min.js      4b4969fa4ef3594324da2c6d78ce8766fbbc2fd121fff395aedf997db0a99a06
react-dom.production.min.js  21758ed084cd0e37e735722ee4f3957ea960628a29dfa6c3ce1a1d47a2d6e4f7
babel.min.js                 558a1f7f5ffe218499dcfe5e4fe28d8c890553131b2f718fd4c547be2e09c484
xlsx.full.min.js             c9506197caf809a075b6dee1da0d36fb19da7158ffe8a88e7b0c96c5d8623c99
fonts.css                    a3b81dbabffd2be5848475d9c3c337ef1f71493b1eecdec3d569800d058e0d34
fonts/JetBrainsMono.woff2    1e06740a02a443fb7f3eeda8fcaa685a0f6c620e3f01e6666e847295469ce3ad
fonts/Syne.woff2             cfff412005eed2f0152d1c110c78ac564642b943e64322fbd687083177d6fa70
```

Verify all at once: `shasum -a 256 vendor/*.js vendor/fonts.css vendor/fonts/*.woff2`
