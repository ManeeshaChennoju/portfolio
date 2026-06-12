# Maneesha Chennoju — Portfolio

Built with React + TypeScript + SCSS + Framer Motion.
No native binaries — works on Windows, Mac, Linux.

## Run locally

```
npm install
npm run dev
```
Opens at http://localhost:5173

## Build for production

```
npm run build
```
Output goes to the `dist/` folder.

## Deploy to GitHub Pages

1. Push to a GitHub repo
2. Add to package.json scripts:
   "deploy": "npm run build && npx gh-pages -d dist"
3. Run: npm install --save-dev gh-pages && npm run deploy
4. Go to repo Settings → Pages → branch: gh-pages

Live at: https://<your-username>.github.io/<repo-name>/

## Deploy to Netlify (easiest)

1. Run: npm run build
2. Drag the `dist/` folder to https://app.netlify.com/drop
3. Get a live URL instantly — free, no account needed.
