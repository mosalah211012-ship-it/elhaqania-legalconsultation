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
const VIDEOS = require('../lib/_videos');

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
  const vid = vidOf(a);
  const arts = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: plain(String(isForeign(a) ? (a.title_en || a.title_ar) : (a.title_ar || a.title_en) || ''), 110), inLanguage: isForeign(a) ? 'en' : 'ar',
    datePublished: a.publish_at || a.date || '', url,
    author: { '@type': 'Person', name: 'محمد صلاح' },
    publisher: { '@type': 'Organization', name: 'الحقانية للاستشارات القانونية والأبحاث العلمية' }
  };
  if (vid) arts.video = { '@type': 'VideoObject', name: plain(String(a.title_ar || ''), 110), embedUrl: 'https://www.youtube.com/shorts/' + vid, contentUrl: 'https://www.youtube.com/shorts/' + vid };
  out += '<script type="application/ld+json">' + JSON.stringify(arts) + '</script>\n';
  return out;
}
function vidOf(a) {
  const raw = String((a && a.video) || '').trim();
  const m = raw.match(/([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  return VIDEOS[String((a && a.id) || '')] || '';
}
const isForeign = a => String((a && a.audience) || '') === 'foreign';

// البلوك اللي تحت المقال: الفيديو (لو موجود) + دعوة للاستشارة.
// النص بيتغيّر مع لغة الصفحة عن طريق data-ar/data-en/data-fr، والمقال الأجنبي بياخد صياغة إنجليزي.
async function bodyExtra(a, url) {
  const vid = vidOf(a);
  const foreign = isForeign(a);
  const name = plain(String(foreign ? (a.title_en || a.title_ar) : (a.title_ar || a.title_en) || ''), 80);
  const wa = 'https://wa.me/201554797398?text=' + encodeURIComponent((foreign ? 'I would like a consultation about: ' : 'عايز أستشير بخصوص: ') + name);
  const tr = (ar, en, fr) => ' data-ar="' + esc(ar) + '" data-en="' + esc(en) + '" data-fr="' + esc(fr) + '"';
  const T = foreign
    ? { vh: 'Video on the same topic', vs: 'A short explainer on the same point.', ch: 'Need advice on the same point?', cb: 'Message us on WhatsApp and the office will reply with the appointment and the consultation fee.', bt: 'Request a consultation on WhatsApp', nt: 'This content is general information, not a substitute for legal advice on a specific case.' }
    : { vh: 'فيديو على نفس الموضوع', vs: 'شرح مختصر لنفس النقطة على قناة الحقانية.', ch: 'محتاج استشارة في نفس الموضوع؟', cb: 'ابعتلنا على واتساب، والمكتب يرد عليك بموعد وتكلفة الاستشارة.', bt: 'اطلب استشارة على واتساب', nt: 'المحتوى ده شرح عام ومش بديل عن رأي قانوني في واقعة معينة.' };
  let h = '<section id="hqVidBlock" style="max-width:900px;margin:26px auto;padding:0 16px;font-family:Cairo,Tahoma,sans-serif">';
  if (vid) {
    const label = plain(String(a.video_title || ''), 90) || (foreign ? name : ((await videoTitles())[vid] || name || ''));
    h += '<div style="background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:12px 18px;margin-bottom:14px">' +
      '<div style="font-weight:700;color:#0f2a47;font-size:.95rem"' + tr('فيديو على نفس الموضوع', 'Video on the same topic', 'Vidéo sur le même sujet') + '>' + T.vh + '</div>' +
      '<div style="color:#6b7a8c;font-size:.8rem;margin:3px 0 7px"' + tr('شرح مختصر لنفس النقطة على قناة الحقانية.', 'A short explainer on the same point.', 'Une courte explication sur le même point.') + '>' + T.vs + '</div>' +
      '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(vid) + '" target="_blank" rel="noopener" style="color:#0f2a47;font-weight:700;text-decoration:none">▶ ' + esc(label) + '</a></div>';
  }
  h += '<div style="background:#0f2a47;color:#fff;border-radius:14px;padding:18px 20px">' +
    '<b style="font-size:1.05rem"' + tr('محتاج استشارة في نفس الموضوع؟', 'Need advice on the same point?', "Besoin d'un avis sur le même point ?") + '>' + T.ch + '</b>' +
    '<p style="margin:8px 0 14px;color:#dfe7ef"' + tr('ابعتلنا على واتساب، والمكتب يرد عليك بموعد وتكلفة الاستشارة.', 'Message us on WhatsApp and the office will reply with the appointment and the consultation fee.', 'Écrivez-nous sur WhatsApp : le cabinet vous répondra avec le rendez-vous et les honoraires.') + '>' + T.cb + '</p>' +
    '<a href="' + wa + '" target="_blank" rel="noopener" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;font-weight:700;padding:11px 24px;border-radius:24px"' + tr('اطلب استشارة على واتساب', 'Request a consultation on WhatsApp', 'Demander une consultation sur WhatsApp') + '>' + T.bt + '</a></div>' +
    '<p style="color:#6b7a8c;font-size:.85rem;margin:12px 0 0"' + tr('المحتوى ده شرح عام ومش بديل عن رأي قانوني في واقعة معينة.', 'This content is general information, not a substitute for legal advice on a specific case.', "Ce contenu est une information générale et ne remplace pas un avis juridique sur un cas précis.") + '>' + T.nt + '</p></section>';
  return h;
}

module.exports = async function handler(req, res) {
  let html;
  let found = false;
  try { html = readTemplate(); } catch (e) { res.statusCode = 500; return res.end('error'); }
  try {
    const id = String((req.query && req.query.id) || '').slice(0, 40);
    const items = await L.getAll('articles');
    const a = items.find(x => String(x.id) === id && L.isPublished(x, Date.now()));
    if (a) {
      found = true;
      // مقال الأجانب بيتقدم إنجليزي من السيرفر نفسه: العنوان والوصف والاتجاه،
      // عشان جوجل وكل معاينة رابط تشوف إنجليزي قبل ما أي جافاسكريبت تشتغل.
      const foreign = isForeign(a) && !!String(a.content_en || '').trim();
      const title = plain(String((foreign ? (a.title_en || a.title_ar) : (a.title_ar || a.title_en)) || '').replace(/^\s*#+\s*/, ''), 110);
      const desc = plain((foreign ? (a.content_en || a.content_ar) : (a.content_ar || a.content_en)) || '', 200);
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
      // البلوك بيتحط تحت المقال على طول (قبل زر المشاركة)، مش آخر الصفحة،
      // عشان الزائر يشوف الفيديو من غير ما ينزل لآخر حاجة.
      html = html.replace('<div class="share-page" id="shareSection"', (await bodyExtra(a, url)) + '<div class="share-page" id="shareSection"');
      // نص المقال نفسه في HTML الصفحة، مش بيتحمل بالجافاسكريبت: جوجل والزائر
      // اللي الجافاسكريبت عنده مقفول بيشوفوا المقال كامل من أول طلب.
      // لو المحتوى HTML (المقالات الجديدة) بنحطه زي ما هو، ولو نص عادي بنعمله
      // escape والستايل white-space:pre-wrap بيتصرف في السطور.
      const rawBody = String((foreign ? (a.content_en || a.content_ar) : (a.content_ar || a.content_en)) || '');
      const bodyHtml = /<(p|h[1-6]|ul|ol|div|br|strong|em|blockquote)\b/i.test(rawBody) ? rawBody : esc(rawBody);
      const artDate = String(a.date || '').trim();
      const ssr = '<div class="article-header"><h1 class="article-title">' + esc(title) + '</h1>' +
        (artDate ? '<div class="article-date"><i class="fas fa-calendar-alt"></i> <span>' + esc(artDate) + '</span></div>' : '') +
        '</div><div class="article-body">' + bodyHtml + '</div>';
      html = html.replace('<div class="article-content" id="articleContainer">', '<div class="article-content" id="articleContainer">' + ssr);
      html = html.replace('<div class="loading">جاري التحميل...</div>', '');
      if (foreign) {
        html = html.replace('<html lang="ar" dir="rtl" id="mainHtml">', '<html lang="en" dir="ltr" id="mainHtml">');
        html = html.replace('<meta property="og:locale" content="ar_AR"', '<meta property="og:locale" content="en_US"');
        html = html.replace('<head>', '<head>\n<script>window.HQ_DEF_LANG="en";</script>');
      }
    }
  } catch (e) { /* fall back to the plain template */ }
  // رقم مقال مش موجود = 404 حقيقي، مش صفحة 200 فاضية (soft 404 بيدخّل جوجل في حيطة).
  if (!found) {
    html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/, '<title>المقال غير موجود - الحقانية</title>');
    html = html.replace('<head>', '<head>\n<meta name="robots" content="noindex">');
    res.statusCode = 404;
  } else {
    res.statusCode = 200;
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.end(html);
};
