import { defineConfig } from 'vite';
import { renderPage, jsonLd } from './src/templates/page.js';
import { company } from './src/data/site.js';

// Renders every section into index.html at build time, so content is real HTML (good for SEO).
const prerender = () => ({
  name: 'prerender',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html
      .replace('<!--app-->', () => renderPage())
      .replace('<!--jsonld-->', () => `<script type="application/ld+json">${jsonLd()}</script>`)
      .replaceAll('%SITE_URL%', company.url),
  },
});

export default defineConfig({ plugins: [prerender()], build: { chunkSizeWarningLimit: 700 } });
