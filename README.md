# lucas-cubile.vercel.app

Personal site of Lucas Cubile: IT support & networking. Built with [Astro](https://astro.build), deployed on Vercel.
The previous React developer portfolio is kept on the `dev-portfolio` branch.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where to edit things

| What | File |
| --- | --- |
| Any translated text (EN / ES / IT) | `src/i18n/ui.js` |
| Email, links, certifications, skills, old dev projects, CV path | `src/data/site.js` |
| Page layout, `<head>`/SEO tags, colors (light & dark) | `src/layouts/Base.astro` |
| Home page sections | `src/components/Home.astro` |
| Lab write-ups | `src/labs/*.md` |
| Images, CV, favicon, social preview (`og.png`) | `public/` |

## Publishing a lab write-up

1. Copy `src/labs/_TEMPLATE.md` to a new file such as `src/labs/vlans-and-inter-vlan-routing.md`.
2. Fill in the frontmatter and the sections, and set `draft: false`.
3. Commit and push. It appears in the Labs section and at `/labs/<file-name>/`.

Write-ups are in English only; the rest of the site is in three languages.

## Adding your CV

Put the PDF in `public/` (for example `public/cv-lucas-cubile.pdf`) and set
`cvUrl: '/cv-lucas-cubile.pdf'` in `src/data/site.js`. The "Download CV" buttons
appear automatically.
