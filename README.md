# Argus / Electron + TypeScript mal

## Oppsett på ny maskin

1. `git clone <repo-url>`
2. `npm install`
3. `npm start`

## Struktur

- `src/main/` — Electron main-prosess (Node.js)
- `src/renderer/` — UI (Chromium)
- `src/shared/` — delt logikk

## Viktige filer

- `tsconfig.preload.json` — preload må kompileres til CommonJS (sandkasse-krav)
- `copy-assets`-script i package.json — kopierer HTML/CSS til dist/ (tsc gjør kun .ts)
