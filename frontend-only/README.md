# Linux Buddy — Frontend-Only Copy

This is a **100% standalone frontend copy** of **Linux Buddy** (*One Linux. One Buddy.*) with **zero backend servers and zero API calls**. All command generation, package script & installer creation (`.run`, `.zip`, `.deb`, `.sh`), error decoding, global search, and community persistence (`localStorage`) run completely in the browser.

## Run Locally
```bash
npm install
npm run dev
```

## Build Static Site (Deploy to GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.)
```bash
npm run build
npm run preview
```
The production static site is output to `dist/`.
