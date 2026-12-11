// Arabic text for pdf-lib: pdf-lib/fontkit draw a string with its glyphs in RTL
// visual order but do not join letters, so the text must already be in its
// contextual (presentation) forms. bidi-js is deliberately NOT used: reversing
// the string here would double-reverse it.
const reshaper = require('arabic-persian-reshaper');

function shape(text) {
  const src = String(text == null ? '' : text);
  if (!src) return '';
  return reshaper.ArabicShaper.convertArabic(src);
}

// Draw Arabic text and return its width in points.
function drawAr(page, text, opts) {
  const o = opts || {};
  const font = o.font;
  const size = o.size || 10;
  const s = shape(text);
  const w = font.widthOfTextAtSize(s, size);
  const x = o.x != null ? o.x : (page.getWidth() - w) / 2;
  page.drawText(s, { x: x, y: o.y || 0, size: size, font: font, color: o.color, opacity: o.opacity, rotate: o.rotate });
  return w;
}

module.exports = { shape, drawAr };
