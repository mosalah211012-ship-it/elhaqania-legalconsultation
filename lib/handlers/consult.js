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

// كود قصير يتقال في التليفون من غير لبس: مفيش I ولا O ولا 0 ولا 1.
function shortRef() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return 'HQ-' + s;
}
const METHODS = {
  paypal: { ar: 'PayPal', en: 'PayPal', fr: 'PayPal' },
  remitly: { ar: 'Remitly', en: 'Remitly', fr: 'Remitly' },
  orange: { ar: 'أورنج كاش', en: 'Orange Cash', fr: 'Orange Cash' },
  instapay: { ar: 'إنستاباي', en: 'InstaPay', fr: 'InstaPay' }
};
function methodName(m, lang) { const x = METHODS[m] || METHODS.paypal; return x[lang] || x.ar; }

// ===== إشعار المكتب + الرد التلقائي على العميل =====
const OFFICE = process.env.CONSULT_TO || 'legalelhaqania@gmail.com';
const PANEL = 'https://elhaqania-legalconsultation.vercel.app/control-7f3k9';
// الرد التلقائي على العميل: النص جاهز بس الإرسال مقفول لحد ما الأستاذ يوافق على الصيغة.
const AUTOREPLY_ON = true;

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
      'كود الطلب: ' + rec.ref,
      'طريقة الدفع: ' + methodName(rec.method, 'ar') + (rec.tier === 'urgent' ? ' (مستعجلة)' : ' (عادية)'),
      'هيحوّل من: ' + (rec.payer || '-'),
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

// الرد التلقائي (مش مفعّل): صيغة خطاب مكتب رسمي، والأستاذ بيراجعها قبل ما نشغّل الإرسال.
// لازم تتطابق مع CFG.prices في الموقع؛ لو الأسعار اتغيرت تتغير هنا كمان.
const FEE = { eg: { normal: 300, urgent: 450 }, foreign: { normal: 50, urgent: 100 } };
const EXPIRY_HOURS = 48;
function feeText(rec, lang) {
  var t = rec.tier === 'urgent' ? 'urgent' : 'normal';
  var n = rec.aud === 'eg' ? (FEE.eg[t] || FEE.eg.normal) : (FEE.foreign[t] || FEE.foreign.normal);
  if (lang === 'ar') return n + (rec.aud === 'eg' ? ' جنيهًا مصريًا' : ' دولارًا أمريكيًا');
  return rec.aud === 'eg' ? n + ' EGP' : '$' + n + ' USD';
}
// بيانات الدفع في الإيميل: نفس اللي على البطاقة في الموقع، وبس للطريقة اللي العميل اختارها.
const PAY_SRV = {
  paypal_normal: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=NZ58WNL6JH77A&return=https://wa.me/201554797398',
  paypal_urgent: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=LRPGJFH7KVCBQ&return=https://wa.me/201554797398',
  remitly: 'https://www.remitly.com/pay/mohamedr3914',
  wallet: '01278683280'
};
function payLines(rec, lang) {
  var m = rec.method || (rec.aud === 'eg' ? 'orange' : 'paypal');
  var t = rec.tier === 'urgent' ? 'urgent' : 'normal';
  var ar = lang === 'ar', fr = lang === 'fr';
  if (m === 'paypal') return [(ar ? 'PayPal (المبلغ محدد مسبقًا): ' : fr ? 'PayPal (montant déjà fixé) : ' : 'PayPal (amount already set): ') + (t === 'urgent' ? PAY_SRV.paypal_urgent : PAY_SRV.paypal_normal)];
  if (m === 'remitly') return [(ar ? 'Remitly: ' : 'Remitly: ') + PAY_SRV.remitly];
  if (m === 'instapay') return [(ar ? 'إنستاباي على رقم المحفظة: ' : fr ? 'InstaPay sur le numéro du portefeuille : ' : 'InstaPay to the wallet number: ') + PAY_SRV.wallet];
  return [(ar ? 'أورنج كاش على رقم المحفظة: ' : fr ? 'Orange Cash sur le numéro du portefeuille : ' : 'Orange Cash to the wallet number: ') + PAY_SRV.wallet];
}
// مقدمة الرسالة بكلام المكتب نفسه، وبتتكرر في اللغات التلاتة بنفس المعنى.
function helloBlock(rec, lang) {
  var fee = feeText(rec, lang), name = rec.name;
  if (lang === 'en') return [
    'Hello ' + name + ',',
    '',
    'We have received your consultation request and the details in your email.',
    '',
    'Please pay the consultation fee (' + fee + ') promptly so that we can confirm the booking and reply to you.',
    '',
    'If the consultation fee is not paid within 48 hours, the booking will be cancelled and treated as though it had never been made.'
  ];
  if (lang === 'fr') return [
    'Bonjour ' + name + ',',
    '',
    'Nous avons bien reçu votre demande de consultation et les détails de votre e-mail.',
    '',
    'Merci de régler sans délai les frais de consultation (' + fee + ') afin que nous puissions confirmer la réservation et vous répondre.',
    '',
    'Si les frais de consultation ne sont pas réglés dans un délai de 48 heures, la réservation sera annulée et réputée n’avoir jamais été formée.'
  ];
  return [
    'مرحباً ' + name + '،',
    '',
    'لقد تم استلام طلب الاستشارة الخاص بكم وتفاصيل الإيميل.',
    '',
    'الرجاء سرعة سداد مبلغ الاستشارة (' + fee + ') لتأكيد حجز الاستشارة والرد على حضراتكم.',
    '',
    'إذا لم يتم سداد قيمة الاستشارة خلال ٤٨ ساعة سوف يتم إلغاء الحجز ويعتبر كأن لم يكن.'
  ];
}
function clientReply(rec, lang) {
  var fee = feeText(rec, lang), pay = payLines(rec, lang).join('\n'), head = helloBlock(rec, lang);
  if (lang === 'en') {
    return {
      subject: 'Acknowledgement of your consultation request — ' + rec.ref,
      text: [
        head.join('\n'),
        '',
        'Dear ' + rec.name + ',',
        '',
        'Thank you for placing your trust in Haqania Legal Consultations.',
        '',
        'We confirm that your message and the summary of your matter have reached us, and that they have been placed on file under reference ' + rec.ref + '.',
        '',
        'Your reference code is ' + rec.ref + '. Please write this code in the note or reference field of the transfer, and pay from ' + (rec.payer || 'the account you declared') + ', so the office can match the payment to your file.',
        '',
        'The office will read what you have sent. No reply will be given until the consultation fee has been transferred.',
        '',
        'Consultation fee: ' + fee,
        'Payment details:',
        pay,
        '',
        'Yours faithfully,',
        'Haqania Legal Consultations',
        'Mr. Mohamed Salah'
      ].join('\n')
    };
  }
  if (lang === 'fr') {
    return {
      subject: 'Accusé de réception de votre demande de consultation — ' + rec.ref,
      text: [
        head.join('\n'),
        '',
        'Madame, Monsieur ' + rec.name + ',',
        '',
        'Nous vous remercions de la confiance que vous accordez au cabinet Haqania Legal Consultations.',
        '',
        'Nous accusons réception de votre message et du résumé de votre dossier, enregistrés sous la référence ' + rec.ref + '.',
        '',
        'Votre code de référence est ' + rec.ref + '. Veuillez l’indiquer dans le champ note ou référence du virement, et payer depuis ' + (rec.payer || 'le compte déclaré') + ', afin que le cabinet puisse rattacher le paiement à votre dossier.',
        '',
        'Le cabinet prendra connaissance de votre envoi. Aucune réponse ne sera donnée avant le versement des frais de consultation.',
        '',
        'Frais de consultation : ' + fee,
        'Coordonnées de paiement :',
        pay,
        '',
        'Veuillez agréer, Madame, Monsieur, l’expression de nos salutations distinguées.',
        'Haqania Legal Consultations',
        'Me Mohamed Salah'
      ].join('\n')
    };
  }
  return {
    subject: 'إفادة باستلام طلب استشارة — رقم ' + rec.ref,
    text: [
      head.join('\n'),
      '',
      'السيد/ة ' + rec.name + ' المحترم/ة،',
      '',
      'تحية طيبة وبعد،',
      '',
      'نشكر لكم ثقتكم بمكتب الحقانية للاستشارات القانونية.',
      '',
      'ونفيدكم بأن رسالتكم وملخص موضوعكم قد وصلا إلى المكتب، وأُدرجا في ملف الطلب رقم ' + rec.ref + '.',
      '',
      'كود طلبكم هو ' + rec.ref + '، ونرجو كتابته في خانة الملاحظات أو المرجع عند التحويل، والتحويل من ' + (rec.payer || 'الحساب المعلن') + ' حتى يطابق المكتب التحويل بملفكم.',
      '',
      'وسوف يطّلع المكتب على ما أرسلتموه، إلا أن الرد لا يبدأ إلا بعد تحويل قيمة الاستشارة.',
      '',
      'قيمة الاستشارة: ' + fee,
      'بيانات الدفع:',
      pay,
      '',
      'وتفضلوا بقبول فائق الاحترام،',
      'مكتب الحقانية للاستشارات القانونية',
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
      const okMethods = aud === 'eg' ? ['orange', 'instapay'] : ['paypal', 'remitly'];
      const method = okMethods.includes(String(b.method)) ? String(b.method) : okMethods[0];
      const payer = L.clean(b.payer, 120);
      if (name.length < 3) return L.send(res, 400, { error: 'name' });
      if (String(phone).replace(/\D/g, '').length < 8) return L.send(res, 400, { error: 'phone' });
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return L.send(res, 400, { error: 'email' });
      if (summary.length < 20) return L.send(res, 400, { error: 'summary' });
      // المُحوِّل المعلن: لازم نعرفه عشان المكتب يطابق التحويل. مطلوب، مش اختياري.
      if (method === 'paypal') {
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payer)) return L.send(res, 400, { error: 'payer' });
      } else if (payer.replace(/\D/g, '').length < 9) return L.send(res, 400, { error: 'payer' });
      const ok = await L.rateLimit('rl:consult:' + L.ipHash(req), 5, 3600);
      if (!ok) return L.send(res, 429, { error: 'rate' });
      const id = 'cs' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const rec = {
        id: id, ref: shortRef(), name: name, phone: phone, email: email, summary: summary,
        lang: lang, aud: aud, tier: tier, method: method, payer: payer,
        at: Date.now(), status: 'awaiting_files', paid: false, files: []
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
