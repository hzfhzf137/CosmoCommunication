/**
 * Vite Plugin to generate XML Sitemap dynamically
 * Add this to vite.config.js to auto-generate sitemaps
 * 
 * Usage in vite.config.js:
 * import sitemapPlugin from './src/utils/sitemapPlugin.js'
 * 
 * export default {
 *   plugins: [
 *     sitemapPlugin(),
 *     react(),
 *   ]
 * }
 */

import fs from 'fs';
import path from 'path';

export default function sitemapPlugin() {
  const routes = [
    { path: '/', changefreq: 'weekly', priority: 1.0 },
    { path: '/about-us', changefreq: 'monthly', priority: 0.8 },
    { path: '/product-and-services', changefreq: 'weekly', priority: 0.9 },
    { path: '/blog', changefreq: 'weekly', priority: 0.8 },
    { path: '/contact-us', changefreq: 'monthly', priority: 0.7 },
    
    // Blog posts
    { path: '/blog/bleed-lines-safety-zones-custom-packaging', changefreq: 'monthly', priority: 0.7 },
    { path: '/blog/air-express-sea-freight-book-printing-costs', changefreq: 'monthly', priority: 0.7 },
    { path: '/blog/paper-density-gsm-mailer-boxes', changefreq: 'monthly', priority: 0.7 },
  ];

  return {
    name: 'sitemap-plugin',
    apply: 'build',
    generateBundle() {
      const sitemapXml = generateSitemap(routes);
      
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemapXml,
      });

      console.log('✓ Sitemap generated: sitemap.xml');
    },
  };
}

function generateSitemap(routes) {
  const baseUrl = 'https://cosmocommunication.com';
  const today = new Date().toISOString().split('T')[0];

  const urlEntries = routes
    .map(
      (route) => `
  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0">
${urlEntries}
</urlset>`;
}
