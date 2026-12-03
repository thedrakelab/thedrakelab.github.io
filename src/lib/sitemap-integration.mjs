// Writes dist/sitemap.xml and dist/robots.txt after the build, so search engines can find every page.
// A few lines here instead of the @astrojs/sitemap dependency.
import fs from 'node:fs/promises';

export default function sitemap() {
  let root;
  return {
    name: 'drakelab-sitemap',
    hooks: {
      'astro:config:done': ({ config }) => {
        const base = config.base.endsWith('/') ? config.base : config.base + '/';
        root = new URL(base, config.site);
      },
      'astro:build:done': async ({ dir, pages, logger }) => {
        const urls = pages
          .map((p) => p.pathname.replace(/^\//, ''))
          .filter((p) => !/^404\/?$/.test(p))
          .map((p) => new URL(p, root).href)
          .sort();
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls.map((u) => `  <url><loc>${u}</loc></url>`),
          '</urlset>',
          '',
        ].join('\n');
        await fs.writeFile(new URL('sitemap.xml', dir), xml);
        await fs.writeFile(
          new URL('robots.txt', dir),
          `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', root).href}\n`,
        );
        logger.info(`sitemap.xml written with ${urls.length} URLs`);
      },
    },
  };
}
