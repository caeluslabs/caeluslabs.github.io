# Caelus Labs

[![OpenRepos](https://img.shields.io/badge/openrepos.org-caeluslabs.openrepos.org-blue?style=flat-square)](https://caeluslabs.openrepos.org/)

The website for [Caelus Labs](https://github.com/caeluslabs). The mountain illustration and [Ordinate](https://github.com/caeluslabs/ordinate) demo use the same simulated elevation profile.

## Preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` at the repository root and visit <http://127.0.0.1:8000>. GitHub Pages serves the files on `main` directly.

## Assets

The site serves Inter (Latin variable, via @fontsource-variable/inter 5.3.2) and Ordinate locally. Their licenses are in `assets/`. No build step is needed for site edits.

To regenerate the illustration, data and chart library, run these commands from the root with Node.js installed.

```sh
npm install --no-save --package-lock=false playwright esbuild @caelushq/ordinate@0.10.0
npx playwright install chromium
node tools/render.mjs
npx esbuild tools/ordinate-entry.js --bundle --minify --outfile=assets/ordinate.js
```

The terrain generator uses a seeded noise field. It records the highest visible point at each horizontal sample for the interactive readout and chart. The elevation and distance scales are illustrative.
