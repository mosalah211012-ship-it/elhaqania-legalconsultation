const fs = require('fs');
const path = require('path');
const L = require('../lib/_lib');

// صفحات بتتولد على السيرفر بلينكات <a href> حقيقية، عشان محركات البحث تلاقي
// المقالات والمواد من غير ما تشغّل جافاسكريبت. الشكل نفسه: بنقرا ملف الصفحة
// الأصلي ونحط المحتوى مكان عنصر التحميل، فالستايل والهيدر والفوتر زي ما هما.

const SITE = 'https://elhaqania-legalconsultation.vercel.app';

// الملفات الثابتة مش دايمًا بتتحط في باكدج الفانكشن، فلو مش لاقيناها على الديسك
// بنجيبها من نفس الدومين عبر HTTP. كده الصفحة ما تقعش لو الباكدج ناقص.
async function readFile(name) {
  const cands = [path.join(process.cwd(), name), path.join(__dirname, '..', name)];
  for (const p of cands) { try { return fs.readFileSync(p, 'utf8'); } catch (e) {} }
  // نقرا من نفس النشر اللي شغال (preview ولا production)، مش من الدومين الأساسي،
  // عشان البريفيو يعرض ملفاته هو مش ملفات الإنتاج.
  const self = process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : SITE;
  const r = await fetch(self + '/' + name);
  if (r && r.ok) return await r.text();
  throw new Error('missing ' + name);
}
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clean = t => String(t || '').replace(/^\s*(Title|Titre)\s*:\s*/i, '').replace(/^\s*#+\s*/, '');
function plain(s, n) {
  const t = String(s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t;
}

async function articlesPage() {
  let html = await readFile('articles-app.html');
  let items = [];
  try {
    items = (await L.getAll('articles')).filter(a => L.isPublished(a, Date.now()));
  } catch (e) { items = []; }
  items.sort((a, b) => new Date(b.publish_at || b.date || 0) - new Date(a.publish_at || a.date || 0));
  const cards = items.map(a => {
    const id = encodeURIComponent(String(a.id));
    const title = esc(clean(a.title_ar || a.title || ''));
    const short = esc(plain(a.content_ar || a.content || '', 150));
    const img = /^https:\/\//.test(String(a.image || '')) ? '<img src="' + esc(a.image) + '" alt="" loading="lazy" style="width:100%;height:170px;object-fit:cover;border-radius:10px;margin-bottom:12px;">' : '';
    const date = esc(a.date || '');
    const foreign = String(a.audience || '') === 'foreign' ? ' · <span style="background:#0f2a47;color:#fff;border-radius:20px;padding:2px 9px;font-size:.72rem;vertical-align:middle">للأجانب</span>' : '';
    return '<a class="article-card" href="/article-detail?id=' + id + '" style="display:block;text-decoration:none;color:inherit">' +
      img + '<div class="article-date">📅 ' + date + foreign + '</div>' +
      '<h3>' + title + '</h3><p>' + short + '</p>' +
      '<span class="read-more">اقرأ المزيد <i class="fas fa-arrow-left"></i></span></a>';
  }).join('\n');
  const gridInner = cards || '<p style="text-align:center;color:#666;padding:40px;">لا توجد مقالات حالياً</p>';
  if (html.indexOf('id="articlesGrid"') !== -1) {
    // بنحط الكروت جوه الشبكة زي ما هي ونشيل بلوك "جاري التحميل"، من غير ما نلمس
    // أي div تاني عشان هيكل الصفحة يفضل زي ما هو بالظبط.
    html = html.replace('<div class="articles-grid" id="articlesGrid">',
      '<div class="articles-grid" id="articlesGrid" data-ssr="1">' + gridInner);
    html = html.replace(/\s*<div class="loading"[\s\S]*?<\/div>/, '');
  }
  return html;
}

async function subjectPage(id) {
  let html = await readFile('subject-app.html');
  let subs = [];
  try { const j = await (await fetch(SITE + '/api/corner')).json(); subs = (j && j.subjects) || []; } catch (e) { subs = []; }
  const s = subs.find(x => String(x.id) === String(id));
  if (!s) return { html: html, status: 404 };
  const name = String(s.name || '');
  const blurb = plain(s.blurb || '', 200);
  const yearName = ['', 'الأولى', 'التانية', 'التالتة', 'الرابعة'][+s.year] || '';
  const title = name + ' — الفرقة ' + yearName + ' | ركن الطلبة - الحقانية';
  const canonical = SITE + '/subject?id=' + encodeURIComponent(s.id);
  html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/, '<title>' + esc(title) + '</title>');
  html = html.replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + esc(blurb || name) + '">');
  if (/rel="canonical"/.test(html)) {
    html = html.replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="' + canonical + '">');
  } else {
    html = html.replace('</head>', '<link rel="canonical" href="' + canonical + '">\n</head>');
  }
  // بنحط اسم المادة والوصف في نفس عناصر الصفحة اللي الجافاسكريبت بيملاها،
  // فالمحتوى بيبقى موجود في الـHTML من غير أي بلوك زيادة أو تكرار في الشكل.
  const nameEsc = esc(name);
  const blurbEsc = esc(s.blurb || '');
  html = html.replace(/(<h1[^>]*id="sName"[^>]*>)[\s\S]*?(<\/h1>)/, '$1' + nameEsc + '$2');
  html = html.replace(/(<h2[^>]*id="sTitle"[^>]*>)[\s\S]*?(<\/h2>)/, '$1' + nameEsc + '$2');
  html = html.replace(/(<p[^>]*id="sBlurb"[^>]*>)[\s\S]*?(<\/p>)/, '$1' + blurbEsc + '$2');
  return { html: html, status: 200 };
}

// صفحة ركن الطلبة: بنحط قايمة HTML حقيقية لكل مواد الركن قبل الفوتر، عشان
// محركات البحث توصل لصفحات المواد من غير ما تشغّل جافاسكريبت. القايمة ظاهرة
// للزائر كمان (قسم «كل مواد الركن») مش مخفية.
async function studentsPage() {
  let html = await readFile('students.html');
  try {
    const self = process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : SITE;
    const j = await (await fetch(self + '/api/corner')).json();
    const subs = (j && j.subjects) || [];
    if (!subs.length) return html;
    const years = { 1: 'الفرقة الأولى', 2: 'الفرقة التانية', 3: 'الفرقة التالتة', 4: 'الفرقة الرابعة' };
    const groups = {};
    subs.forEach(s => { const y = +s.year || 0; (groups[y] = groups[y] || []).push(s); });
    let inner = '';
    Object.keys(groups).sort((a, b) => a - b).forEach(y => {
      inner += '<h3 style="color:#0f2a47;margin:18px 0 8px;font-size:1.05rem">' + esc(years[y] || 'مواد الركن') + '</h3><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px">';
      groups[y].forEach(s => {
        inner += '<li><a href="/subject?id=' + encodeURIComponent(String(s.id)) + '" style="display:block;padding:9px 12px;border:1px solid #e3dccb;border-radius:10px;color:#0f2a47;text-decoration:none;font-size:.95rem">' + esc(String(s.name || s.id)) + '</a></li>';
      });
      inner += '</ul>';
    });
    const block = '<section id="hqAllSubjects" style="max-width:1100px;margin:36px auto;padding:0 5%;font-family:Cairo,Tahoma,sans-serif">' +
      '<h2 style="color:#0f2a47;font-size:1.3rem;margin-bottom:6px">كل مواد الركن</h2>' +
      '<p style="color:#6b7a8c;font-size:.92rem;margin:0 0 6px">اختار المادة على طول من غير ما تدور في الفرق.</p>' + inner + '</section>';
    html = html.replace('<footer>', block + '\n<footer>');
  } catch (e) { /* لو حصل أي خطأ، الصفحة تفضل زي ما هي */ }
  return html;
}

module.exports = async function handler(req, res) {
  const p = String((req.query && req.query.p) || 'articles');
  try {
    let out;
    if (p === 'articles') out = { html: await articlesPage(), status: 200 };
    else if (p === 'students') out = { html: await studentsPage(), status: 200 };
    else if (p === 'subject') out = await subjectPage(String((req.query && req.query.id) || ''));
    else out = { html: 'not found', status: 404 };
    res.statusCode = out.status;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1800');
    res.end(out.html);
  } catch (e) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('error');
  }
};
