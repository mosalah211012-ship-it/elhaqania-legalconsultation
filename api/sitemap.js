const L = require('./_lib');
const SITE = 'https://elhaqania-legalconsultation.vercel.app';
// Real last content change of the static pages (last commit touching them: 2026-12-01).
// Bump this date when the static HTML pages change, so lastmod stays truthful.
const STATIC_LASTMOD = '2026-12-01';
const PAGES = [
  ['', '1.0', 'weekly'], ['about', '0.8', 'monthly'], ['services', '0.9', 'monthly'], ['library', '0.8', 'weekly'],
  ['family', '0.8', 'weekly'], ['foreigners-services', '0.8', 'monthly'], ['courts-guide', '0.7', 'monthly'],
  ['inheritance', '0.8', 'monthly'], ['inheritance-rules', '0.6', 'monthly'], ['inheritance-templates', '0.6', 'monthly'],
  ['calculator', '0.8', 'monthly'], ['articles', '0.9', 'daily'], ['videos', '0.8', 'weekly'], ['faq', '0.7', 'monthly'],
  ['reviews', '0.5', 'weekly'], ['extras', '0.5', 'monthly'], ['refund-policy', '0.4', 'yearly'], ['privacy', '0.3', 'yearly'], ['terms', '0.3', 'yearly']
];
// Sitemap built on the fly: static pages plus every article that is published right now.
module.exports = async function handler(req, res) {
  let urls = PAGES.map(p => '  <url><loc>' + SITE + '/' + p[0] + '</loc><lastmod>' + STATIC_LASTMOD + '</lastmod><changefreq>' + p[2] + '</changefreq><priority>' + p[1] + '</priority></url>');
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
