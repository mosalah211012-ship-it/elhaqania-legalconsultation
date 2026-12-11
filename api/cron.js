// Daily job: keep Supabase + Redis awake, and send the office a digest of new
// student questions and payments waiting for review.
const L = require('../lib/_lib');

const TO = 'legalelhaqania@gmail.com';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}

async function digest() {
  const user = process.env.BREVO_SMTP_USER, key = process.env.BREVO_SMTP_KEY;
  if (!user || !key) return 'no_smtp';
  const [qs, orders] = await Promise.all([L.getAll('questions'), L.getAll('orders')]);
  const lastRaw = await L.cmd('GET', 'digest:last');
  const last = lastRaw ? Date.parse(lastRaw) : 0;
  const isNew = x => {
    const t = Date.parse(x.created || x.at || '') || 0;
    return t > last;
  };
  const newQ = qs.filter(q => !q.answer && isNew(q));
  const openQ = qs.filter(q => !q.answer);
  const pending = orders.filter(o => o.status === 'provisional');
  if (!newQ.length && !openQ.length && !pending.length) {
    await L.cmd('SET', 'digest:last', new Date().toISOString());
    return 'nothing_to_send';
  }
  const lines = [];
  lines.push('ملخص يومي — الحقانية');
  lines.push('');
  lines.push('أسئلة جديدة من الطلبة: ' + newQ.length + ' | أسئلة بدون رد: ' + openQ.length);
  newQ.slice(0, 25).forEach(q => {
    lines.push('• ' + (q.name || 'طالب') + ': ' + String(q.text || '').slice(0, 300));
  });
  if (openQ.length > newQ.length) {
    lines.push('');
    lines.push('أقدم أسئلة لسه بدون رد:');
    openQ.slice(0, 10).forEach(q => lines.push('• ' + (q.name || 'طالب') + ': ' + String(q.text || '').slice(0, 160)));
  }
  lines.push('');
  lines.push('مدفوعات بانتظار تأكيدك: ' + pending.length);
  pending.slice(0, 15).forEach(o => lines.push('• ' + (o.name || '') + ' — ' + o.amount + ' جنيه — رقم العملية ' + (o.txn || '-')));
  lines.push('');
  lines.push('اللوحة: https://elhaqania-legalconsultation.vercel.app/control-7f3k9');
  const nodemailer = require('nodemailer');
  const t = nodemailer.createTransport({ host: 'smtp-relay.brevo.com', port: 587, auth: { user: user, pass: key } });
  // same 12 columns as the panel's CSV export, attached so the office keeps the sheet data
  let attachment = null;
  try {
    const rows = await require('./admin').boardRows();
    const head = ['الاسم التلاتي', 'الموبايل', 'عليه واتساب؟', 'الإيميل', 'العنوان', 'الفرقة', 'المواد', 'تاريخ التسجيل', 'الكود', 'حالة الدفع', 'تاريخ الطلب', 'طريقة التسليم'];
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [head.map(q).join(',')].concat(rows.map(r => [r.name, r.mobile, r.whatsapp, r.email, r.address, r.year, r.subjects, r.registered, r.code, r.pay, r.ordered, r.delivery].map(q).join(',')));
    attachment = { filename: 'elhaqania-orders.csv', content: '\ufeff' + lines.join('\r\n') };
  } catch (e) { attachment = null; }
  await t.sendMail({
    from: '"الحقانية" <' + (process.env.ALERT_FROM || TO) + '>',
    to: TO,
    subject: 'ملخص يومي: ' + newQ.length + ' سؤال جديد، ' + openQ.length + ' بدون رد، ' + pending.length + ' دفعة للمراجعة',
    text: lines.join('\n'),
    html: '<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.9">' + lines.map(x => '<div>' + esc(x) + '</div>').join('') + '</div>',
    attachments: attachment ? [attachment] : []
  });
  await L.cmd('SET', 'digest:last', new Date().toISOString());
  return 'sent';
}

module.exports = async function handler(req, res) {
  const auth = req.headers.authorization || '';
  if (process.env.CRON_SECRET && auth !== 'Bearer ' + process.env.CRON_SECRET) { res.statusCode = 401; return res.end('no'); }
  const out = {};
  try {
    const r = await fetch((process.env.SUPABASE_URL || 'https://vjzhmbdkrsanzmedremg.supabase.co') + '/auth/v1/settings', { headers: { apikey: process.env.SUPABASE_ANON_KEY || 'sb_publishable_S7_fqWmzfh-SfpaC5oQ5sg_2JG7Av4D' } });
    out.supabase = r.status;
  } catch (e) { out.supabase = 'err'; }
  try { out.redis = await L.cmd('PING'); } catch (e) { out.redis = 'err'; }
  try { out.digest = await digest(); } catch (e) { out.digest = 'err:' + String(e.message || e).slice(0, 60); }
  L.send(res, 200, out);
};

module.exports.digest = digest;
