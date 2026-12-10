import { SITE_URL } from '../data/site.js';
import { getLabs } from '../data/labs.js';

export function GET() {
  const pages = ['/', '/es/', '/it/', ...getLabs().map((lab) => `/labs/${lab.slug}/`)];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((p) => `  <url><loc>${new URL(p, SITE_URL).href}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
