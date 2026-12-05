# Mohammed Fayaz Hussain — Portfolio

Live: https://portfolio-muharib-01.vercel.app

A single-page, neo-brutalist portfolio in plain HTML, CSS and JavaScript, built and served by Vite on Vercel.

## How it is put together

- `index.html` — the page: layout, styles and the script that renders every section.
- `public/data.js` — all content (about, experience, case studies, projects, skills, "How I work with AI", contribution snapshot). Edit text here only.
- `public/extras.js` — shared helpers: the GitHub contribution calendar, stat tiles and the interactive "how I work" loop.
- `public/resume.pdf` — the resume behind the "Resume" button.

## Contact form

The form posts to Formspree when `VITE_FORMSPREE_ID` is set at build time (Vercel project environment variable). Without it, the form opens the visitor's email app instead.

## Run locally

```sh
npm ci
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
npm run preview
```
