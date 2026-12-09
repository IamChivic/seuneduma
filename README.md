# seuneduma

A personal site for Seun Edema, built as a phone-shaped interface. The page opens on a lock screen. Swipe up to unlock, then open apps and folders on the home screen.

Content lives in `src/data.js`. The layout and motion are in `src/styles.css`. The app logic is in `src/main.js`. Photos and wallpapers are in `public/images/`.

## Develop

Needs Node 20 or newer.

```bash
npm install
npm run dev
```

The dev server runs on http://localhost:3001.

## Build

```bash
npm run build
```

The files go to `dist/`. To look at the build:

```bash
npm run preview
```

## Turn on GitHub Pages

1. Push the files to the `main` branch.
2. Open the repo, then Settings, then Pages.
3. Set Source to "GitHub Actions".
4. Open the Actions tab. The "Deploy to GitHub Pages" run builds the site and publishes it.

The site is then at `https://<user>.github.io/<repo>/`.

Do not use "Deploy from a branch". The browser cannot read the raw source files, so that option gives a broken page.

All asset paths are relative (`base: "./"` in `vite.config.js`). The site works under a repo subpath, and also at a domain root.
