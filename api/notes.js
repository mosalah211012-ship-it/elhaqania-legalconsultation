const fs = require('fs');
const path = require('path');
const L = require('../lib/_lib');
const AR = require('../lib/_ar');

// One-time download of the inheritance memo with the buyer's name + code stamped
// on it. Arabic is drawn with Noto Naskh Arabic (presentation forms via _ar.js);
// pdf-lib cannot shape Arabic on its own.
function fontPath(name) {
  // the function bundle can place included files at the project root or beside
  // the handler depending on how Vercel traced them, so try every layout
  return [
    path.join(process.cwd(), 'assets-fonts', name),
    path.join(__dirname, '..', 'assets-fonts', name),
    path.join(__dirname, 'assets-fonts', name),
    path.join(process.cwd(), 'api', 'assets-fonts', name),
    path.join(process.cwd(), '..', 'assets-fonts', name)
  ].find(p => { try { return fs.existsSync(p); } catch (e) { return false; } });
}

// The font files are shipped next to the handler when the platform bundles them,
// and are also served as static assets. Read the local copy when it is there and
// fall back to the site's own /assets-fonts/ URL when it is not, so stamping does
// not depend on how the function bundle was laid out.
async function fontBytes(name, base) {
  const p = fontPath(name);
  if (p) { try { return fs.readFileSync(p); } catch (e) {} }
  const host = base || 'https://elhaqania-legalconsultation.vercel.app';
  const r = await fetch(host.replace(/\/$/, '') + '/assets-fonts/' + name);
  if (!r.ok) throw new Error('font_http_' + r.status + '_' + name);
  return Buffer.from(await r.arrayBuffer());
}

// bytes: the source PDF, order: { name, code }. Returns the stamped PDF bytes.
async function stamp(bytes, order, base) {
  const { PDFDocument, rgb, degrees } = require('pdf-lib');
  const fontkit = require('@pdf-lib/fontkit');
  const doc = await PDFDocument.load(bytes);
  doc.registerFontkit(fontkit);

  // subset:false on purpose - pdf-lib's subsetter drops most Arabic glyphs
  const font = await doc.embedFont(await fontBytes('NotoNaskhArabic-Regular.ttf', base), { subset: false });
  let bold = font;
  try { bold = await doc.embedFont(await fontBytes('NotoNaskhArabic-Bold.ttf', base), { subset: false }); } catch (e) {}
  // the office typeface, for the cover stamp only
  let cairo = font, cairoB = bold;
  try { cairo = await doc.embedFont(await fontBytes('Cairo-Regular.ttf', base), { subset: false }); } catch (e) {}
  try { cairoB = await doc.embedFont(await fontBytes('Cairo-Bold.ttf', base), { subset: false }); } catch (e) {}

  const name = String(order.name || '').slice(0, 60);
  const code = String(order.code || order.id || '').slice(0, 24);
  const pages = doc.getPages();

  // ---- cover: the buyer's own stamp, set in the office typeface (Cairo) ----
  // A slim gold frame in the empty band between the author line and the contact
  // footer: gold caption, the student's name in white, and the download code.
  const cover = pages[0];
  if (cover) {
    const W = cover.getWidth();
    const H = cover.getHeight();
    const gold = rgb(0.710, 0.580, 0.380);   // #b59461
    const cx = W / 2;
    const cy = H * 0.157;                    // empty band between the author line and the contact footer

    // measure first, so the frame hugs the text instead of floating around it.
    // Arabic here is drawn with Noto Naskh Bold: the bundled Cairo files have no
    // glyph for the isolated alef-with-hamza (أ) or teh-marbuta (ة) presentation
    // forms, so Cairo printed empty boxes in the name and the caption.
    const cap = 'مذكرة خاصة بالطالب';
    const capSize = 8.5;
    const capW = bold.widthOfTextAtSize(AR.shape(cap), capSize);
    let nameSize = 15;
    while (nameSize > 9 && bold.widthOfTextAtSize(AR.shape(name), nameSize) > W * 0.42) nameSize -= 0.5;
    const nameW = bold.widthOfTextAtSize(AR.shape(name), nameSize);
    const codeSize = 10;
    const codeW = code ? cairoB.widthOfTextAtSize(code, codeSize) : 0;
    const inner = Math.max(capW, nameW, codeW);
    const frameW = Math.min(W * 0.74, Math.max(210, inner + 64));
    const frameH = 56;
    const y0 = cy - frameH / 2;

    cover.drawRectangle({ x: cx - frameW / 2, y: y0, width: frameW, height: frameH, color: rgb(1, 1, 1), opacity: 0.045, borderColor: gold, borderWidth: 0.7, borderOpacity: 0.7 });

    cover.drawText(AR.shape(cap), { x: cx - capW / 2, y: cy + 17, size: capSize, font: bold, color: gold, opacity: 0.9 });
    cover.drawText(AR.shape(name), { x: cx - nameW / 2, y: cy - 1, size: nameSize, font: bold, color: rgb(1, 1, 1), opacity: 0.97 });
    if (code) cover.drawText(code, { x: cx - codeW / 2, y: cy - 17, size: codeSize, font: cairoB, color: gold, opacity: 0.95 });
  }

  // ---- inner pages: light footer (name + code) and a faint watermark ----
  pages.forEach((p, i) => {
    // the cover keeps its own stamp only: no footer line bleeding into the trim
    if (i === 0) return;
    const { width, height } = p.getSize();
    const size = 7;
    const gap = 3;
    const wName = font.widthOfTextAtSize(AR.shape(name), size);
    const wCode = font.widthOfTextAtSize(' | ' + code, size);
    const total = wName + wCode + gap;
    const x0 = Math.max(10, (width - total) / 2);
    p.drawText(' | ' + code, { x: x0, y: 6, size: size, font: font, color: rgb(0.45, 0.45, 0.45), opacity: 0.8 });
    p.drawText(AR.shape(name), { x: x0 + wCode + gap, y: 6, size: size, font: font, color: rgb(0.45, 0.45, 0.45), opacity: 0.8 });
    const wm = AR.shape(name);
    const wmw = font.widthOfTextAtSize(wm, 34);
    p.drawText(wm, { x: width / 2 - wmw * 0.35, y: height / 2 - wmw * 0.25, size: 34, font: font, color: rgb(0.45, 0.45, 0.45), opacity: 0.10, rotate: degrees(32) });
  });

  doc.setTitle('Mawarith memo');
  doc.setAuthor('Elhaqania');
  return Buffer.from(await doc.save());
}

module.exports = async function handler(req, res) {
  let stage = 'start';
  try {
    const t = String((req.query && req.query.t) || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
    if (!t) { res.statusCode = 400; return res.end('bad'); }
    stage = 'del';
    const oid = await L.cmd('GETDEL', 'dl:' + t);
    if (!oid) {
      res.statusCode = 410; res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('الرابط انتهى أو اتستخدم قبل كده. اطلب رابط جديد من حسابك.');
    }
    stage = 'order';
    const raw = await L.cmd('HGET', 'd:orders', oid);
    const o = raw ? JSON.parse(raw) : null;
    if (!o || (o.status !== 'approved' && o.status !== 'provisional')) { res.statusCode = 403; return res.end('no'); }

    stage = 'cfg';
    const cfg = await L.getCfg();
    const url = String(cfg.notes_file || '');
    if (!/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url)) { res.statusCode = 503; return res.end('file_missing'); }
    stage = 'fetch';
    const r = await fetch(url);
    if (!r.ok) { res.statusCode = 502; return res.end('fetch_failed'); }
    stage = 'stamp';
    const host = 'https://' + String(req.headers['x-forwarded-host'] || req.headers.host || 'elhaqania-legalconsultation.vercel.app');
    const out = await stamp(Buffer.from(await r.arrayBuffer()), o, host);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="' + (o.code || 'mawarith') + '.pdf"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Length', out.length);
    res.end(out);
  } catch (e) {
    console.error('notes_failed', stage, (e && e.message) || String(e));
    res.statusCode = 500; res.end('error');
  }
};

module.exports.stamp = stamp;
