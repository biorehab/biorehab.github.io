# BioRehab Group Website

This is the website of the Biological Learning and Rehabilitation group at the Christian Medical College Vellore, India.

It is built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions whenever `master` is pushed.

## Run locally

```bash
npm install     # first time, or after dependencies change
npm run dev     # http://localhost:4321, reloads on save
```

`npm run build` writes the production site to `dist/`; `npm run preview` serves that build.

## Editing content

Most content lives in YAML files in `src/data/` (team, alumni, publications, patents, news, projects). Edit those by hand; no code changes are needed. Images and downloads go in `public/`.
