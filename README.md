# Nublix Tech website

A static multi-page site. Open `index.html` through any web server, or deploy the folder to Vercel as it is. No build step is needed to deploy, because the generated HTML, CSS and JS are already in the folder.

## Structure
- `index.html`, `about.html`, `services.html`, `projects.html`, `developers.html`, `technologies.html`, `process.html`, `pricing.html`, `blog.html`, `blog-post.html`, `contact.html`, `careers.html`, `faq.html`, `testimonials.html`, `privacy.html`, `terms.html`, `404.html`
- `assets/css/style.css`, `assets/js/script.js`, `assets/js/hero3d.js` (3D hero, loaded on the home page only), `assets/fonts/`
- Root images: team portraits (`jaf.png`, `aki.png`, `fer.png`, `bes.png`), project screenshots (`jjposter.png`, `eduposter.png`, `composter.png`, `ng.png`, `jm.png`), `icon.png`, `ic.png`, `og-image.png`
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `vercel.json`

## Editing content
All text, links, team, projects, prices and FAQ live in `tools/src/data/site.js`. Page layouts are in `tools/src/templates/html.js`, styles in `tools/src/styles/`, scripts in `tools/src/scripts/`.

```
npm install
npm run build     # regenerates every .html file, sitemap, CSS and JS
```

Do not edit the generated `.html` files by hand if you plan to rebuild, because the build overwrites them.

## Forms
Both forms post to Formspree (contact: `xjybgyed`, careers: `mrpzepjy`). No environment variables are needed. If a send fails, the form says so and offers a copy button instead of pretending it worked.

## Deploy
Push the folder to GitHub and import it in Vercel with the framework set to "Other". `SITE` in `tools/src/data/site.js` sets canonical and sitemap URLs. Change it if you use your own domain, then rebuild.
