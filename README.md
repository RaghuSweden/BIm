# BIMLOGIQ Copilot — PWA

A deploy-ready **Progressive Web App** with a chat UI to generate **Revit API**, **Dynamo Nodes**, or **Python** code.  
Includes a **Netlify Function** (`/.netlify/functions/generate`) that returns mock code to prove the round-trip.

## Quick Start (Local)
- Double-click `index.html` (service worker requires `https` or localhost; for full PWA behavior, host via Netlify or any http server).

## Deploy to Netlify (GitHub flow)
1. Push this folder to a GitHub repo (root of repo = this folder).
2. In Netlify: **Add new site → Import from Git** → select your repo.
3. Netlify will auto-detect `netlify.toml`.
   - **Publish directory**: `.`
   - **Functions directory**: `netlify/functions`
   - **Build command**: _leave empty_
4. Deploy. Open the URL → click **Install App** (PWA).

## How it works
- `index.html` + `app.js` + `styles.css` are static.
- When you click **Generate**, the app first calls the Netlify Function
  `/.netlify/functions/generate`. If that fails (offline), it falls back to a local stub.
- **Execute in Revit** is a placeholder. Wire it to your Revit add-in.

## Replace mock with real AI
- Update `netlify/functions/generate.js` to call your AI model (OpenAI, Azure, local).
- Update `app.js → generateCode()` structure if your API returns different fields.

## Offline
- `service-worker.js` caches the app shell and `offline.html`.
- If you're offline and navigate, the app serves `offline.html`.

## License
MIT

## Using OpenAI directly from the browser
- Enter your API key in the login screen. The key is stored in `localStorage` only.
- The app verifies the key via `GET https://api.openai.com/v1/models`.
- Generation uses `POST https://api.openai.com/v1/chat/completions` with `gpt-4o-mini`.
