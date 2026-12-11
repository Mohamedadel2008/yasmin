# yasmin — the birthday page

Live: https://mohamedadel2008.github.io/yasmin/ (GitHub Pages, `main` branch, repo root).

## What the page actually loads

`index.html` references only these files:

- `41-34-app4.js` — the bundle (React 18 + the app, minified). Built from the sources listed below.
- `33-35-style4.css`, `34-36-plus.css`
- Photos: `21-23-asset-01-hero.webp`, `22-24-asset-02-badges.webp`, `23-25-asset-03-badges.webp`
- Quiz memes: `24-36-meme-yes.webp`, `25-37-meme-no.webp`, `26-38-meme-clap.webp`, `27-39-meme-what.webp`
- Finale backdrop: `28-40-hero-blur.webp` (tiny pre-blurred copy of the hero)
- Fonts: `29-26-asset-cairo-arabic.woff2`, `30-27-asset-cairo-latin.woff2`, `31-28-asset-playfair-italic.woff2`
- Song: `32-29-asset-song.m4a` (AAC mono 56 kbps, preloaded and played on unlock)

## Sources of the current bundle

`1-app-1-core.js`, `2-app-2a-live.js`, `3-app-2b-gate.js`, `4-app-3a-story.js`, `5-app-3b-finale.js`
— concatenated in that order after these three import lines:

```js
import * as O from "react";
import * as a from "react/jsx-runtime";
import { createRoot as Sc } from "react-dom/client";
```

Built with:

```
esbuild entry.js --bundle --format=esm --minify --charset=utf8 \
  --define:process.env.NODE_ENV='"production"' --target=es2020 --outfile=41-34-app4.js
```

(`--charset=utf8` matters: without it esbuild escapes the Arabic text and the bundle grows.)

## Unused leftovers, safe to delete

The unnumbered `app-*.js` (the older v3.4 sources), `23-asset-01-hero.jpg`, `24-asset-02-badges.jpg`,
`25-asset-03-badges.jpg`, `29-asset-song.mp3`, `34-app4.js`, `35-style4.css`, `36-plus.css`,
`36-meme-yes.jpg`, `37-meme-no.jpg`, `38-meme-clap.jpg`, `39-meme-what.jpg`, and the `next/` folder.

## Note on the file names

GitHub's web uploader prefixes a sequence number to every uploaded file, which is why names look like
`21-23-asset-01-hero.webp`. The numbers carry no meaning beyond upload order.
