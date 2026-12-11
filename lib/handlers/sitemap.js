const L = require('../_lib');
const SITE = 'https://elhaqania-legalconsultation.vercel.app';
// Real last content change of each static page (from git). Update the date of a page
// when its HTML actually changes, so lastmod stays truthful instead of always "today".
const PAGES = [
  ['', '1.0', 'weekly', '2026-12-01'], ['about', '0.8', 'monthly', '2026-12-01'], ['services', '0.9', 'monthly', '2026-12-01'],
  ['library', '0.8', 'weekly', '2026-12-01'], ['family', '0.8', 'weekly', '2026-12-01'], ['foreigners-services', '0.8', 'monthly', '2026-12-06'],
  ['courts-guide', '0.7', 'monthly', '2026-12-06'], ['inheritance', '0.8', 'monthly', '2026-12-01'],
  ['inheritance-rules', '0.6', 'monthly', '2026-12-01'], ['inheritance-templates', '0.6', 'monthly', '2026-12-01'],
  ['calculator', '0.8', 'monthly', '2026-12-01'], ['articles', '0.9', 'daily', '2026-12-01'], ['videos', '0.8', 'weekly', '2026-12-01'],
  ['faq', '0.7', 'monthly', '2026-12-01'], ['reviews', '0.5', 'weekly', '2026-12-01'], ['extras', '0.5', 'monthly', '2026-12-01'],
  ['memo', '0.7', 'monthly', '2026-12-11'], ['refund-policy', '0.4', 'yearly', '2026-12-01'], ['privacy', '0.3', 'yearly', '2026-12-06'], ['terms', '0.3', 'yearly', '2026-12-06']
];
// Sitemap built on the fly: static pages plus every article that is published right now.
module.exports = async function handler(req, res) {
  let urls = PAGES.map(p => '  <url><loc>' + SITE + '/' + p[0] + '</loc><lastmod>' + p[3] + '</lastmod><changefreq>' + p[2] + '</changefreq><priority>' + p[1] + '</priority></url>');
  try {
    const items = await L.getAll('articles');
    const now = Date.now();
    items.filter(a => L.isPublished(a, now)).forEach(a => {
      const id = encodeURIComponent(String(a.id));
      let lm = '';
      const d = new Date(a.publish_at || a.date || '');
      if (!isNaN(d)) lm = '<lastmod>' + d.toISOString().slice(0, 10) + '</lastmod>';
      urls.push('  <url><loc>' + SITE + '/article-detail?id=' + id + '</loc>' + lm + '<changefreq>monthly</changefreq><priority>0.7</priority></url>');
    });
  } catch (e) {}
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.statusCode = 200;
  res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n');
};
