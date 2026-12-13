const L = require('../_lib');

// الاستشارة المدفوعة: العميل بيبعت بياناته وملفاته، والملفات بتتخزن في Redis (مفيش لينك عام خالص)،
// ومابتتفتحش غير من لوحة التحكم بعد تسجيل الدفع، وبلينك موقّع قصير العمر (٥ دقايق).
const TTL = 90 * 86400; // 90 يوم
const MAX_FILES = 6;
const MAX_FILE = 2.5 * 1024 * 1024;      // 2.5 ميجا للملف
const MAX_TOTAL = 9 * 1024 * 1024;       // 9 ميجا للطلب كله
const MAX_SUMMARY = 6000;
const OK_MIME = /^(image\/(jpeg|png|webp|heic|heif)|application\/pdf|audio\/(mpeg|mp4|ogg|wav|webm|aac|x-m4a|amr))$/i;

function recKey(id) { return 'consult:' + id; }
function fileKey(id, i) { return 'consult:' + id + ':f:' + i; }

async function load(id) {
  const raw = await L.cmd('GET', recKey(id));
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}
async function save(rec) { await L.cmd('SET', recKey(rec.id), JSON.stringify(rec), 'EX', TTL); }

function shortRef() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}

// ===== إشعار المكتب + الرد التلقائي على العميل =====
const OFFICE = process.env.CONSULT_TO || 'legalelhaqania@gmail.com';
const PANEL = 'https://elhaqania-legalconsultation.vercel.app/control-7f3k9';
// الرد التلقائي على العميل: النص جاهز بس الإرسال مقفول لحد ما الأستاذ يوافق على الصيغة.
const AUTOREPLY_ON = false;

async function mailer() {
  const user = process.env.BREVO_SMTP_USER, key = process.env.BREVO_SMTP_KEY;
  if (!user || !key) return null;
  const nodemailer = require('nodemailer');
  return nodemailer.createTransport({ host: 'smtp-relay.brevo.com', port: 587, auth: { user: user, pass: key } });
}

// إشعار المكتب: بيانات الطلب والملخص والرقم واللينك. مفيش مرفقات خالص.
async function notifyOffice(rec) {
  try {
    const t = await mailer();
    if (!t) return false;
    const lines = [
      'طلب استشارة جديد',
      '',
      'الاسم: ' + rec.name,
      'واتساب: ' + rec.phone,
      'البريد: ' + rec.email,
      'رقم الطلب: ' + rec.ref,
      'الجهة: ' + (rec.aud === 'eg' ? 'عميل مصري' : 'عميل أجنبي') + ' · اللغة: ' + String(rec.lang || 'ar').toUpperCase(),
      'نوع الاستشارة: ' + (rec.tier === 'urgent' ? 'مستعجلة' : 'عادية'),
      'عدد الملفات: ' + (rec.files || []).length,
      '',
      'ملخص المشكلة:',
      rec.summary,
      '',
      'الملفات مقفولة لحد ما تسجّل الدفع، وهتلاقيها في لوحة التحكم: تبويب «استشارات الأجانب».',
      PANEL
    ];
    await t.sendMail({
      from: '"الحقانية" <' + (process.env.ALERT_FROM || OFFICE) + '>',
      to: OFFICE,
      replyTo: rec.email || undefined,
      subject: 'استشارة جديدة ' + rec.ref + ' — ' + rec.name,
      text: lines.join('\n')
    });
    return true;
  } catch (e) { return false; }
}

// الرد التلقائي (مش مفعّل): النص اللي الأستاذ بيراجعه قبل ما نشغّل الإرسال.
function clientReply(rec, lang) {
  if (lang === 'en' || lang === 'fr') {
    return {
      subject: 'We received your request ' + rec.ref + ' — Haqania Legal Consultations',
      text: [
        'Dear ' + rec.name + ',',
        '',
        'Thank you for contacting Haqania Legal Consultations. We have received your request and the documents you uploaded, and the office is reviewing them.',
        '',
        'Your reference number is ' + rec.ref + '.',
        '',
        'A consultation is a paid service, and the office replies as soon as the fee has been received. If you have not sent it yet, you can pay by PayPal, or by Remitly to the office account or the Orange Cash wallet. Once you have paid, send the receipt on WhatsApp and we will continue with you from there.',
        '',
        'To follow up, you can reach the office on WhatsApp: https://wa.me/201554797398',
        '',
        'Haqania Legal Consultations',
        'Mr. Mohamed Salah'
      ].join('\n')
    };
  }
  return {
    subject: 'وصلنا طلبك ' + rec.ref + ' — الحقانية للاستشارات القانونية',
    text: [
      'الأستاذ/ة ' + rec.name + '،',
      '',
      'شكرًا لتواصلك مع الحقانية للاستشارات القانونية. وصلنا طلبك والملفات اللي رفعتها، والمكتب بيراجعها دلوقتي.',
      '',
      'رقم طلبك: ' + rec.ref,
      '',
      'الاستشارة خدمة مدفوعة، والمكتب بيرد بمجرد وصول قيمتها. لو لسه ما حولتش، تقدر تحول عن طريق PayPal، أو Remitly على حساب المكتب، أو محفظة أورنج كاش. وبعد التحويل ابعت صورة الإيصال على واتساب ونكمل معاك.',
      '',
      'للمتابعة تقدر تتواصل مع المكتب على واتساب: https://wa.me/201554797398',
      '',
      'الحقانية للاستشارات القانونية',
      'الأستاذ محمد صلاح'
    ].join('\n')
  };
}

async function notifyClient(rec, lang) {
  if (!AUTOREPLY_ON) return false;
  if (!rec.email) return false;
  try {
    const t = await mailer();
    if (!t) return false;
    const m = clientReply(rec, lang);
    await t.sendMail({
      from: '"الحقانية للاستشارات القانونية" <' + (process.env.ALERT_FROM || OFFICE) + '>',
      to: rec.email,
      subject: m.subject,
      text: m.text
    });
    return true;
  } catch (e) { return false; }
}

module.exports = async function handler(req, res) {
  try {
    const q = req.query || {};

    // تنزيل ملف: لينك موقّع قصير العمر فقط
    if (q.__f) {
      const t = L.verify(String(q.__f));
      if (!t || t.p !== 'cfile') return L.send(res, 403, { error: 'denied' });
      const raw = await L.cmd('GET', fileKey(t.id, t.i));
      if (!raw) return L.send(res, 404, { error: 'gone' });
      let f;
      try { f = JSON.parse(raw); } catch (e) { return L.send(res, 500, { error: 'bad' }); }
      const buf = Buffer.from(f.b64 || '', 'base64');
      res.setHeader('Content-Type', f.mime || 'application/octet-stream');
      res.setHeader('Content-Disposition', 'inline; filename="' + encodeURIComponent(f.name || 'file') + '"');
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.statusCode = 200;
      return res.end(buf);
    }

    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    const action = String(b.action || '');

    if (action === 'start') {
      if (String(b.hp || '').trim()) return L.send(res, 400, { error: 'spam' }); // honeypot
      const name = L.clean(b.name, 80);
      const phone = L.clean(b.phone, 24);
      const email = L.clean(b.email, 120);
      const summary = String(b.summary || '').slice(0, MAX_SUMMARY).trim();
      const lang = ['ar', 'en', 'fr'].includes(String(b.lang)) ? String(b.lang) : 'ar';
      const aud = String(b.aud) === 'eg' ? 'eg' : 'foreign';
      const tier = String(b.tier) === 'urgent' ? 'urgent' : 'normal';
      if (name.length < 3) return L.send(res, 400, { error: 'name' });
      if (String(phone).replace(/\D/g, '').length < 8) return L.send(res, 400, { error: 'phone' });
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return L.send(res, 400, { error: 'email' });
      if (summary.length < 20) return L.send(res, 400, { error: 'summary' });
      const ok = await L.rateLimit('rl:consult:' + L.ipHash(req), 5, 3600);
      if (!ok) return L.send(res, 429, { error: 'rate' });
      const id = 'cs' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const rec = {
        id: id, ref: shortRef(), name: name, phone: phone, email: email, summary: summary,
        lang: lang, aud: aud, tier: tier, at: Date.now(), status: 'awaiting_files', paid: false, files: []
      };
      await save(rec);
      await L.cmd('LPUSH', 'consult:list', id);
      const token = L.sign({ p: 'consult', id: id, exp: Date.now() + 3 * 3600 * 1000 });
      return L.send(res, 200, { ok: true, id: id, ref: rec.ref, token: token });
    }

    if (action === 'file') {
      const t = L.verify(String(b.token || ''));
      if (!t || t.p !== 'consult' || String(t.id) !== String(b.id)) return L.send(res, 400, { error: 'auth' });
      const rec = await load(String(b.id));
      if (!rec) return L.send(res, 400, { error: 'notfound' });
      if (rec.files.length >= MAX_FILES) return L.send(res, 400, { error: 'too_many' });
      const name = L.clean(b.name, 120) || 'file';
      const mime = String(b.mime || '').slice(0, 80);
      if (!OK_MIME.test(mime)) return L.send(res, 400, { error: 'type' });
      const data = String(b.data || '');
      if (!data) return L.send(res, 400, { error: 'empty' });
      const size = Math.floor(data.length * 3 / 4);
      if (size > MAX_FILE) return L.send(res, 400, { error: 'big' });
      const used = rec.files.reduce((n, f) => n + (f.size || 0), 0);
      if (used + size > MAX_TOTAL) return L.send(res, 400, { error: 'total' });
      const idx = rec.files.length;
      await L.cmd('SET', fileKey(rec.id, idx), JSON.stringify({ name: name, mime: mime, size: size, b64: data }), 'EX', TTL);
      rec.files.push({ i: idx, name: name, mime: mime, size: size });
      await save(rec);
      return L.send(res, 200, { ok: true, i: idx, count: rec.files.length });
    }

    if (action === 'done') {
      const t = L.verify(String(b.token || ''));
      if (!t || t.p !== 'consult' || String(t.id) !== String(b.id)) return L.send(res, 400, { error: 'auth' });
      const rec = await load(String(b.id));
      if (!rec) return L.send(res, 400, { error: 'notfound' });
      if (!rec.files.length) return L.send(res, 400, { error: 'nofiles' });
      rec.status = 'awaiting_payment';
      rec.submitted = Date.now();
      if (!rec.notified) {
        rec.notified = await notifyOffice(rec) ? 1 : 0;
        rec.replied = await notifyClient(rec, rec.lang) ? 1 : 0;
      }
      await save(rec);
      return L.send(res, 200, { ok: true, id: rec.id, ref: rec.ref });
    }

    return L.send(res, 400, { error: 'action' });
  } catch (e) {
    return L.send(res, 400, { error: 'error' });
  }
};
