# Casefile: Interrogation Noir (PWA)

A JSON-driven mobile detective interrogation Progressive Web App (PWA) designed for GitHub Pages.

## Deploy to GitHub Pages (2 Minutes)
1. Create a new public repository on GitHub (e.g., `casefile-noir`).
2. Upload all files and folders from this zip directly into the repository root (`index.html`, `style.css`, `app.js`, `manifest.json`, `service-worker.js`, `cases/`, `icons/`).
3. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)** → **Save**.
4. Wait ~60 seconds for your live link (`https://<your-username>.github.io/<repo-name>/`).
5. Open the link in Chrome on Android and tap **Install** (or Chrome menu → **Install app** / **Add to Home screen**) to play fullscreen offline.

## Adding New Cases Later (No Code Changes)
1. Create `cases/case2.json` following the structure of `cases/case1.json`.
2. Add one entry to `cases/index.json` pointing to `./cases/case2.json`.
3. Commit to GitHub. The service worker checks `cases/index.json` online first, so installed phones receive the new case automatically without reinstalling.
