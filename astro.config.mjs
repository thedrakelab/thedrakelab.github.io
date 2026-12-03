// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeBasePath from './src/lib/rehype-base-path.mjs';
import sitemap from './src/lib/sitemap-integration.mjs';

// SITE_URL and BASE_PATH are set automatically by the GitHub Pages workflow.
// Locally they default to serving the site from the root.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Put the CSS inside each page instead of a separate hashed file. GitHub Pages lets browsers cache
  // HTML for 10 minutes; after a deploy, a cached page would otherwise ask for the previous deploy's
  // CSS file, which no longer exists, and render unstyled until refreshed.
  build: { inlineStylesheets: 'always' },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeBasePath],
  },
});
