# POTLI — Liquid wealth for a solid future

A rural Indian fintech prototype: 5-digit PIN lock, an automatic 70/30
money split into an Emergency Fund and Wealth Savings, 0%-interest Quick
Loans, a gamified Candy Jar reward store, 22-language support with
voice narration, and a floating "Sathi" AI companion.

## Run it locally

You'll need [Node.js](https://nodejs.org) (v18 or newer) installed.

```bash
npm install
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) —
open it in your browser to try the app.

To produce a production build:

```bash
npm run build
```

The output lands in the `dist/` folder — this is what you deploy.

## Deploying it live (pick one)

### Option A — Vercel or Netlify (easiest)

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com), sign in with GitHub, and "Import" the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — you'll get a live `https://your-app.vercel.app` (or `.netlify.app`) link within a minute or two.

Both also support "drag and drop" deploys: run `npm run build` locally
first, then drag the `dist` folder straight into the Netlify or Vercel
dashboard — no GitHub needed at all.

### Option B — GitHub Pages (free, no third-party account)

1. Push this folder to a new GitHub repository, with the default branch named `main`.
2. In the repo, go to **Settings → Pages** and set "Source" to **GitHub Actions**.
3. Push to `main` — the included workflow (`.github/workflows/deploy.yml`) builds and publishes the app automatically.
4. Your live link will be `https://<your-username>.github.io/<repo-name>/`.

### Option C — StackBlitz / CodeSandbox (fastest, no GitHub needed)

Go to [stackblitz.com](https://stackblitz.com) or
[codesandbox.io](https://codesandbox.io), start a new Vite + React
project, and drag all these files in (or import the GitHub repo once
you've pushed it). You get an instant shareable preview link.

## Notes

- All balances and PIN state reset on page refresh — there's no backend or database, everything lives in React state (by design, as a prototype).
- The PIN screen accepts any 5 digits, intentionally, per the prototype spec.
- Voice narration uses the browser's built-in Web Speech API — quality and language support vary by browser/OS.
