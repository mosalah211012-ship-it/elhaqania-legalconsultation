const L = require('../_lib');
const SITE = 'https://elhaqania-legalconsultation.vercel.app';
// Real last content change of each static page (from git). Update the date of a page
// when its HTML actually changes, so lastmod stays truthful instead of always "today".
const PAGES = [
  ['', '1.0', 'weekly', '2026-12-01'], ['about', '0.8', 'monthly', '2026-12-01'], ['services', '0.9', 'monthly', '2026-12-01'],
  ['library', '0.8', 'weekly', '2026-12-01'], ['family', '0.8', 'weekly', '2026-12-01'], ['foreigners-services', '0.8', 'monthly', '2026-12-06'],
  ['courts-guide', '0.7', 'monthly', '2026-12-06'], ['extras', '0.6', 'monthly', '2026-12-15'], ['inheritance', '0.8', 'monthly', '2026-12-01'],
  ['inheritance-rules', '0.6', 'monthly', '2026-12-01'], ['inheritance-templates', '0.6', 'monthly', '2026-12-01'],
  ['calculator', '0.8', 'monthly', '2026-12-01'], ['articles', '0.9', 'daily', '2026-12-01'], ['videos', '0.8', 'weekly', '2026-12-01'],
  ['faq', '0.7', 'monthly', '2026-12-01'], ['reviews', '0.5', 'weekly', '2026-12-01'], ['refund-policy', '0.4', 'yearly', '2026-12-01'], ['privacy', '0.3', 'yearly', '2026-12-06'], ['terms', '0.3', 'yearly', '2026-12-06'],
  // صفحات الطلبة والمذكرة بقت عامة (12 ديسمبر 2026) وبقى لازم تتزحف
  ['memo', '0.9', 'weekly', '2026-12-12'], ['students', '0.9', 'weekly', '2026-12-12'],
  ['students?year=1', '0.8', 'weekly', '2026-12-12'], ['students?year=2', '0.8', 'weekly', '2026-12-12'],
  ['students?year=3', '0.8', 'weekly', '2026-12-12'], ['students?year=4', '0.8', 'weekly', '2026-12-12']
];
// كل صفحات المواد العامة (ids حقيقية من corner-seed.js). subject.html آخر تعديل ليه 2026-12-12.
const SUBJECTS = ['madkhal', 'tanzim-dawli', 'ejram', 'tarikh-nuzum', 'sharia', 'nuzum-siyasiya', 'eqtisad', 'english', 'francais',
  'madani-masadir', 'idari', 'sharia-zawaj', 'ahwal-ghair', 'eqtisad2', 'madani-ihkam', 'genai-am', 'dawli-am', 'tarikh-misri', 'lugha-mustalahat',
  'madani-uqud', 'genai-khas', 'tijari', 'amal-taminat', 'ginsiya', 'qada-idari', 'warith', 'murafaat', 'malia-dariba', 'qarar-agnabi',
  'tanfiz-jabri', 'dawli-khas', 'usul-fiqh', 'qada-dusturi', 'bahri-jawwi', 'huquq-aini', 'taminat-ainiya', 'ijraat-jinaiya', 'tijari4'];
// Sitemap built on the fly: static pages plus every article that is published right now.
module.exports = async function handler(req, res) {
  let urls = PAGES.map(p => '  <url><loc>' + SITE + '/' + p[0] + '</loc><lastmod>' + p[3] + '</lastmod><changefreq>' + p[2] + '</changefreq><priority>' + p[1] + '</priority></url>');
  SUBJECTS.forEach(id => {
    urls.push('  <url><loc>' + SITE + '/subject?id=' + id + '</loc><lastmod>2026-12-12</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>');
  });
  try {
    const items = await L.getAll('articles');
    const now = Date.now();
    // الأحدث الأول: المقالات بتتخزن في hash فترتيبها عشوائي، وكان آخر السايت ماب
    // بيطلع مقال قديم فيبان إن الجديد ناقص. بنرتب بتاريخ النشر تنازلي.
    items.filter(a => L.isPublished(a, now))
      .sort((x, y) => new Date(y.publish_at || y.date || 0) - new Date(x.publish_at || x.date || 0))
      .forEach(a => {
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
