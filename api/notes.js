const fs = require('fs');
const path = require('path');
const L = require('./_lib');
const AR = require('./_ar');

// One-time download of the inheritance memo with the buyer's name + code stamped
// on it. Arabic is drawn with Noto Naskh Arabic (presentation forms via _ar.js);
// pdf-lib cannot shape Arabic on its own.
function fontPath(name) {
  return [
    path.join(process.cwd(), 'assets-fonts', name),
    path.join(__dirname, '..', 'assets-fonts', name)
  ].find(p => fs.existsSync(p));
}

// bytes: the source PDF, order: { name, code }. Returns the stamped PDF bytes.
async function stamp(bytes, order) {
  const { PDFDocument, rgb, degrees } = require('pdf-lib');
  const fontkit = require('@pdf-lib/fontkit');
  const doc = await PDFDocument.load(bytes);
  doc.registerFontkit(fontkit);

  const reg = fontPath('NotoNaskhArabic-Regular.ttf');
  const boldFile = fontPath('NotoNaskhArabic-Bold.ttf');
  if (!reg) throw new Error('font_missing');
  // subset:false on purpose - pdf-lib's subsetter drops most Arabic glyphs
  const font = await doc.embedFont(fs.readFileSync(reg), { subset: false });
  const bold = boldFile ? await doc.embedFont(fs.readFileSync(boldFile), { subset: false }) : font;

  const name = String(order.name || '').slice(0, 60);
  const code = String(order.code || order.id || '').slice(0, 24);
  const pages = doc.getPages();

  // ---- cover page: a small printed strip at the bottom ----
  const cover = pages[0];
  if (cover) {
    const W = cover.getWidth();
    const boxW = Math.min(320, W - 60);
    const boxH = 78;
    const boxX = (W - boxW) / 2;
    const boxY = 26;
    cover.drawRectangle({ x: boxX, y: boxY, width: boxW, height: boxH, color: rgb(1, 1, 1), opacity: 0.94, borderColor: rgb(0.71, 0.58, 0.38), borderWidth: 1.2 });
    AR.drawAr(cover, 'مذكرة خاصة بالطالب', { font: bold, size: 15, y: boxY + 52, color: rgb(0.06, 0.16, 0.28) });
    AR.drawAr(cover, name, { font: font, size: 13, y: boxY + 31, color: rgb(0.15, 0.15, 0.15) });
    const wc = font.widthOfTextAtSize(code, 10);
    cover.drawText(code, { x: boxX + (boxW - wc) / 2, y: boxY + 12, size: 10, font: font, color: rgb(0.42, 0.42, 0.42) });
  }

  // ---- every page: light footer (name + code) and a faint watermark ----
  pages.forEach(p => {
    const { width, height } = p.getSize();
    const size = 8;
    const wName = font.widthOfTextAtSize(AR.shape(name), size);
    const wCode = font.widthOfTextAtSize(' | ' + code, size);
    const total = wName + wCode;
    const x0 = Math.max(10, (width - total) / 2);
    p.drawText(' | ' + code, { x: x0, y: 8, size: size, font: font, color: rgb(0.45, 0.45, 0.45), opacity: 0.8 });
    p.drawText(AR.shape(name), { x: x0 + wCode, y: 8, size: size, font: font, color: rgb(0.45, 0.45, 0.45), opacity: 0.8 });
    const wm = AR.shape(name);
    const wmw = font.widthOfTextAtSize(wm, 34);
    p.drawText(wm, { x: width / 2 - wmw * 0.35, y: height / 2 - wmw * 0.25, size: 34, font: font, color: rgb(0.45, 0.45, 0.45), opacity: 0.10, rotate: degrees(32) });
  });

  doc.setTitle('Mawarith memo');
  doc.setAuthor('Elhaqania');
  return Buffer.from(await doc.save());
}

module.exports = async function handler(req, res) {
  try {
    const t = String((req.query && req.query.t) || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
    if (!t) { res.statusCode = 400; return res.end('bad'); }
    const oid = await L.cmd('GETDEL', 'dl:' + t);
    if (!oid) {
      res.statusCode = 410; res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      return res.end('الرابط انتهى أو اتستخدم قبل كده. اطلب رابط جديد من حسابك.');
    }
    const raw = await L.cmd('HGET', 'd:orders', oid);
    const o = raw ? JSON.parse(raw) : null;
    if (!o || (o.status !== 'approved' && o.status !== 'provisional')) { res.statusCode = 403; return res.end('no'); }

    const cfg = await L.getCfg();
    const url = String(cfg.notes_file || '');
    if (!/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url)) { res.statusCode = 503; return res.end('file_missing'); }
    const r = await fetch(url);
    if (!r.ok) { res.statusCode = 502; return res.end('fetch_failed'); }
    const out = await stamp(Buffer.from(await r.arrayBuffer()), o);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="' + (o.code || 'mawarith') + '.pdf"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Length', out.length);
    res.end(out);
  } catch (e) {
    res.statusCode = 500; res.end('error');
  }
};

module.exports.stamp = stamp;
