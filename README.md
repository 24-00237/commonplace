# Commonplace

A personal moodboard for images, notes, links, and colors — saved right in your browser.

A commonplace book is a place to keep fragments: an image, a thought, a color, a passage. Save a block, connect it to one or more collections, and follow an idea without needing to know where it leads.

## Features

- **Four kinds of blocks** — images (upload or URL), links, notes, and colors
- **Collections** — connect the same block to several collections
- **Drag to arrange** — reorder blocks into your own curated layout
- **Favorites & search** — press `/` to search, `Esc` to close
- **Private by default** — everything is stored locally in your browser
- **Export / import archives** — back up your boards or move them to another device

## Project structure

```
commonplace/
├── docs/                  # Ready-to-serve static site (GitHub Pages serves this folder)
│   ├── index.html
│   ├── app.js             # Bundled app (built from source/)
│   ├── style.css
│   ├── favicon.svg
│   ├── fonts/             # Self-hosted web fonts
│   └── images/            # Sample images
└── source/                # Editable source code
    ├── app/               # React UI (studio.tsx) and styles
    ├── lib/               # Data model and browser storage / archive logic
    ├── standalone/        # Entry point for the static build
    ├── package.json
    └── tsconfig.json
```

## Run locally

```bash
cd docs
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Rebuild the app

After editing anything in `source/`:

```bash
cd source
npm ci
npm run build      # writes ../docs/app.js
```

CSS and HTML live directly in `docs/` and are edited by hand.

## Deploy with GitHub Pages

**Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/docs`.**
All asset paths are relative, so the site works at `https://<user>.github.io/commonplace/`.

> Note: your data is stored per browser and per site address. Use **Export archive** to move your boards between devices or addresses.
