# sheriff-hoti.github.io

My personal site and resume, live at [sheriff-hoti.github.io](https://sheriff-hoti.github.io). Built with [Astro](https://astro.build).

## Edit

- Page text: `src/pages/index.md`
- Name, description, links and structured data: `src/consts.ts`
- CV PDF: `public/Sherif-Hoti-CV.pdf`, built separately from LaTeX with xelatex

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type check and build to dist/
```

## Portrait

The dithered portrait at the top of the page comes from a photo with the background removed:

```sh
rembg i -m u2net_human_seg photo.jpg cutout.png
node scripts/create-portrait.mjs cutout.png                   # public/portrait-light.webp and portrait-dark.webp
magick cutout.png -resize 288x288 public/portrait.webp        # real photo shown on hover
```

## Deploy

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Credits

The design comes from [twoism](https://github.com/esafev/twoism) by Vlad Esafev (MIT, see `LICENSE-twoism`). The project started from [astro-resume](https://github.com/EmaSuriano/astro-resume) by Ema Suriano. Font: IBM Plex Mono (OFL, see `public/fonts/OFL.txt`).
