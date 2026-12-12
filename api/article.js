const fs = require('fs');
const path = require('path');
const L = require('../lib/_lib');

const SITE = 'https://elhaqania-legalconsultation.vercel.app';
const CARD = 'https://jfa9qoskskljefrl.public.blob.vercel-storage.com/og-card-0Sh3IiYikRb9yjJDLLfGx3NOMcn2ln.jpg';

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function plain(s, n) {
  const t = String(s || '').replace(/<[^>]*>/g, ' ').replace(/[*_#>`]+/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t;
}
function readTemplate() {
  const cands = [path.join(process.cwd(), 'article-template.html'), path.join(__dirname, '..', 'article-template.html')];
  for (const p of cands) { try { return fs.readFileSync(p, 'utf8'); } catch (e) {} }
  throw new Error('template_missing');
}

// Serves the article page with per-article title, description and image in the HTML head,
// so Facebook, WhatsApp and other crawlers (which do not run JS) show a proper preview.

// فيديو واحد بس لكل مقال، وبيتحط لما الفيديو يشرح نفس النقطة اللي في المقال.
// مقال من غير فيديو بيفضل من غير بلوك: فيديو غلط أسوأ من مفيش فيديو.
// كل الفيديوهات هنا عامة على القناة (بتظهر في RSS بتاع القناة = مش خاصة ومش unlisted).
const VIDEOS = {
  '1': 'r1bBHaZ2tzI', // ما هي نفقة العدة → نفقة العدة والمتعة للمطلقة
  '5': 'OPYt9djKVRQ', // قائمة المنقولات → إمضاء الزوج على قائمة المنقولات
  '16': 'i6C1NSpo0aA', // نصيب الزوجة والبنات في الميراث → نفس الموضوع
  '17': 'OPYt9djKVRQ', // إمضاء الزوج على قائمة المنقولات → نفس الموضوع
  '18': 'taCnQ8Oi_0I', // مصاريف المدرسة والنفقة → نفس الموضوع
  '19': 'cDqdRJjiaGA', '20': 'vIFAP-zM0hc', '21': '2VrQAMBys7I', '22': 'cV-Phhn3pzk',
  '23': '5XHDHNt1YWo', '24': 'r1bBHaZ2tzI', '25': 'IviveblVQpw'
};

// Real titles from the channel feed, so the article links the video by its own name.
let VT = { at: 0, map: {} };
async function videoTitles() {
  const now = Date.now();
  if (VT.at && now - VT.at < 3600 * 1000) return VT.map;
  const map = {};
  try {
    const r = await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=UC5nTJrYLObJhjMlw6hicCUA', { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HaqaniaSite/1.0)' } });
    if (r.ok) {
      const xml = await r.text();
      xml.split('<entry>').slice(1).forEach(function (e) {
        const id = (e.match(/<yt:videoId>([^<]+)</) || [])[1];
        const t = (e.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
        if (id) map[id] = t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      });
    }
  } catch (e) { /* feed down: fall back to the article title */ }
  VT = { at: now, map: map };
  return map;
}
function faqPairs(a) {
  const lines = String(a.content_ar || '').split(/\n+/).map(x => x.trim()).filter(Boolean);
  const out = [];
  for (let i = 0; i < lines.length && out.length < 6; i++) {
    const q = lines[i];
    if (!/[؟?]\s*$/.test(q) || q.length < 8 || q.length > 120) continue;
    const ans = lines[i + 1] || '';
    if (!ans || /[؟?]\s*$/.test(ans)) continue;
    out.push({ q: plain(q, 120), a: plain(ans, 320) });
  }
  return out;
}
function extraHead(a, url) {
  const pairs = faqPairs(a);
  let out = '';
  if (pairs.length >= 2) {
    const ld = {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: pairs.map(p => ({ '@type': 'Question', name: p.q, acceptedAnswer: { '@type': 'Answer', text: p.a } }))
    };
    out += '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>\n';
  }
  const vid = VIDEOS[String(a.id)];
  const arts = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: plain(String(a.title_ar || ''), 110), inLanguage: 'ar',
    datePublished: a.publish_at || a.date || '', url,
    author: { '@type': 'Person', name: 'محمد صلاح' },
    publisher: { '@type': 'Organization', name: 'الحقانية للاستشارات القانونية والأبحاث العلمية' }
  };
  if (vid) arts.video = { '@type': 'VideoObject', name: plain(String(a.title_ar || ''), 110), embedUrl: 'https://www.youtube.com/shorts/' + vid, contentUrl: 'https://www.youtube.com/shorts/' + vid };
  out += '<script type="application/ld+json">' + JSON.stringify(arts) + '</script>\n';
  return out;
}
async function bodyExtra(a, url) {
  const vid = VIDEOS[String(a.id)];
  const wa = 'https://wa.me/201554797398?text=' + encodeURIComponent('عايز أستشير بخصوص: ' + plain(String(a.title_ar || ''), 80));
  let h = '<section style="max-width:900px;margin:26px auto;padding:0 16px;font-family:Cairo,Tahoma,sans-serif" dir="rtl">';
  if (vid) {
    const titles = await videoTitles();
    const label = titles[vid] || plain(String(a.title_ar || ''), 70) || 'الفيديو المتعلق بالمقال';
    h += '<div style="background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 18px;margin-bottom:14px">' +
      '<div style="font-weight:700;color:#0f2a47;font-size:.95rem">فيديو على نفس الموضوع</div>' +
      '<div style="color:#6b7a8c;font-size:.8rem;margin:3px 0 7px">شرح مختصر لنفس النقطة على قناة الحقانية.</div>' +
      '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(vid) + '" target="_blank" rel="noopener" style="color:#0f2a47;font-weight:700;text-decoration:none">▶ ' + esc(label) + '</a></div>';
  }
  h += '<div style="background:#0f2a47;color:#fff;border-radius:14px;padding:18px 20px">' +
    '<b style="font-size:1.05rem">محتاج استشارة في نفس الموضوع؟</b>' +
    '<p style="margin:8px 0 14px;color:#dfe7ef">ابعتلنا على واتساب، والمكتب يرد عليك بموعد وتكلفة الاستشارة.</p>' +
    '<a href="' + wa + '" target="_blank" rel="noopener" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;font-weight:700;padding:11px 24px;border-radius:24px">اطلب استشارة على واتساب</a></div>' +
    '<p style="color:#6b7a8c;font-size:.85rem;margin:12px 0 0">المحتوى ده شرح عام ومش بديل عن رأي قانوني في واقعة معينة.</p></section>';
  return h;
}

module.exports = async function handler(req, res) {
  let html;
  try { html = readTemplate(); } catch (e) { res.statusCode = 500; return res.end('error'); }
  try {
    const id = String((req.query && req.query.id) || '').slice(0, 40);
    const items = await L.getAll('articles');
    const a = items.find(x => String(x.id) === id && L.isPublished(x, Date.now()));
    if (a) {
      const title = plain(String(a.title_ar || a.title_en || '').replace(/^\s*#+\s*/, ''), 110);
      const desc = plain(a.content_ar || a.content_en || '', 200);
      const img = /^https:\/\//.test(String(a.image || '')) ? a.image : CARD;
      const url = SITE + '/article-detail?id=' + encodeURIComponent(id);
      const t = esc(title + ' - الحقانية'), d = esc(desc), i = esc(img), u = esc(url);
      html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/, '<title>' + t + '</title>');
      html = html.replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + d + '">');
      html = html.replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="' + u + '">');
      html = html.replace(/<meta property="og:(title|description|url|type|image)"[^>]*>\s*/g, '');
      html = html.replace(/<meta name="twitter:(card|title|description|image)"[^>]*>\s*/g, '');
      const tags = [
        '<meta property="og:type" content="article">',
        '<meta property="og:title" content="' + esc(title) + '">',
        '<meta property="og:description" content="' + d + '">',
        '<meta property="og:url" content="' + u + '">',
        '<meta property="og:image" content="' + i + '">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="' + esc(title) + '">',
        '<meta name="twitter:description" content="' + d + '">',
        '<meta name="twitter:image" content="' + i + '">'
      ].join('\n');
      html = html.replace('</head>', tags + '\n' + extraHead(a, url) + '</head>');
      html = html.replace('<footer', (await bodyExtra(a, url)) + '<footer');
    }
  } catch (e) { /* fall back to the plain template */ }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.end(html);
};
