const fs = require('fs');
const path = require('path');
const http = require('http');

const BASE_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${BASE_URL}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;

const outputPath = path.join(__dirname, '..', 'frontend', 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, sitemap);
console.log(`Sitemap generado en: ${outputPath}`);
console.log(`URL base: ${BASE_URL}`);
