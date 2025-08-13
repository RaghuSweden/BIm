# BIMLOGIQ PWA — Self-Checklist

- [x] `index.html` references only relative paths.
- [x] `manifest.webmanifest` exists with icons.
- [x] `service-worker.js` registers and caches core files + `offline.html`.
- [x] `styles.css` present (Tailwind via CDN is used; app remains usable if CDN fails).
- [x] Netlify function at `netlify/functions/generate.js` (mock AI).
- [x] `netlify.toml` sets `publish` and `functions` dirs; no build step required.
- [x] `404.html` exists for Netlify routing.
- [x] App tries API first; falls back to local stub when offline or function errors.
- [x] All assets under `assets/icons` available.
- [x] PWA install button works via `beforeinstallprompt`.
- [x] Tested for missing references (automated).

## Known trade-offs
- Tailwind CSS is loaded via CDN. For 100% offline styling, compile Tailwind and replace with local CSS build.
- The “Execute in Revit” button is a stub; needs wiring to your plugin.