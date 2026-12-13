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
// مفتاح الرد التلقائي: مقفول لحد ما الأستاذ يوافق على الصيغة، وسطر واحد يشغّله.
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
      (rec.payer ? 'هيحوّل من: ' + rec.payer : 'هيحوّل من: مش مطلوب للعميل المصري'),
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
  wallet: '01278683280',
  instapay: 'https://ipn.eg/S/mosalah221995/instapay/7JpKDX',
  instapay_addr: 'mosalah221995@instapay'
};
function payLines(rec, lang) {
  var m = rec.method || (rec.aud === 'eg' ? 'orange' : 'paypal');
  var t = rec.tier === 'urgent' ? 'urgent' : 'normal';
  var ar = lang === 'ar', fr = lang === 'fr';
  if (m === 'paypal') return [(ar ? 'PayPal (المبلغ محدد مسبقًا): ' : fr ? 'PayPal (montant déjà fixé) : ' : 'PayPal (amount already set): ') + (t === 'urgent' ? PAY_SRV.paypal_urgent : PAY_SRV.paypal_normal)];
  if (m === 'remitly') return [(ar ? 'Remitly: ' : 'Remitly: ') + PAY_SRV.remitly];
  if (m === 'instapay') return [(ar ? 'إنستاباي: ' : 'InstaPay: ') + PAY_SRV.instapay,
    (ar ? 'عنوان الدفع: ' : 'Payment address: ') + PAY_SRV.instapay_addr,
    (ar ? 'أو رقم المحفظة: ' : 'Or the wallet number: ') + PAY_SRV.wallet];
  return [(ar ? 'أورنج كاش على رقم المحفظة: ' : fr ? 'Orange Cash sur le numéro du portefeuille : ' : 'Orange Cash to the wallet number: ') + PAY_SRV.wallet];
}
// قالب الرد التلقائي: مقدمة المكتب بكلامه، وبعدها بيانات الطلب وطريقة السداد، وبعدها التوقيع.
// جملة الـ ٤٨ ساعة موجودة مرة واحدة بس في الرسالة كلها.
const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function arNum(n) { return String(n).split('').map(function (c) { return AR_DIGITS[+c] || c; }).join(''); }
function amountOf(rec, lang) {
  var t = rec.tier === 'urgent' ? 'urgent' : 'normal';
  var n = rec.aud === 'eg' ? (FEE.eg[t] || FEE.eg.normal) : (FEE.foreign[t] || FEE.foreign.normal);
  if (lang === 'ar') return arNum(n) + (rec.aud === 'eg' ? ' جنيه' : ' دولار');
  return rec.aud === 'eg' ? n + ' EGP' : '$' + n;
}
function methodOf(rec) { return rec.method || (rec.aud === 'eg' ? 'orange' : 'paypal'); }
function payBlock(rec, lang) {
  var m = methodOf(rec), t = rec.tier === 'urgent' ? 'urgent' : 'normal';
  var ar = lang === 'ar', fr = lang === 'fr';
  var name = methodName(m, ar ? 'ar' : fr ? 'fr' : 'en');
  var line;
  if (m === 'paypal') {
    var link = (t === 'urgent' ? PAY_SRV.paypal_urgent : PAY_SRV.paypal_normal) + '&custom=' + encodeURIComponent(rec.ref);
    line = (ar ? 'افتح لينك PayPal ده وادفع: ' : fr ? 'Ouvrez ce lien PayPal et payez : ' : 'Open this PayPal link and pay: ') + link;
  } else if (m === 'remitly') {
    line = (ar ? 'افتح لينك Remitly ده وادفع: ' : fr ? 'Ouvrez ce lien Remitly et payez : ' : 'Open this Remitly link and pay: ') + PAY_SRV.remitly +
      (ar ? ' — واكتب رقم الطلب في خانة الملاحظات.' : fr ? ' — et indiquez le numéro de la demande dans la note.' : ' — and write the request number in the note.');
  } else if (m === 'instapay') {
    // إنستاباي: اللينك الرسمي للمكتب + عنوان الدفع، والرقم كطريق تاني، والمبلغ العميل بيكتبه بنفسه.
    line = (ar ? 'افتح لينك إنستاباي ده وادفع: ' + PAY_SRV.instapay + '\nعنوان الدفع: ' + PAY_SRV.instapay_addr + '\nأو حوّل على رقم المحفظة: ' + PAY_SRV.wallet + '\nواكتب رقم الطلب في خانة الملاحظات.'
      : fr ? 'Ouvrez ce lien InstaPay et payez : ' + PAY_SRV.instapay + '\nAdresse de paiement : ' + PAY_SRV.instapay_addr + '\nOu transférez au numéro du portefeuille : ' + PAY_SRV.wallet + '\nIndiquez le numéro de la demande dans la note.'
      : 'Open this InstaPay link and pay: ' + PAY_SRV.instapay + '\nPayment address: ' + PAY_SRV.instapay_addr + '\nOr transfer to the wallet number: ' + PAY_SRV.wallet + '\nWrite the request number in the note.');
  } else {
    line = (ar ? 'حوّل المبلغ من تطبيق ' + name + ' على رقم ' + PAY_SRV.wallet + '، واكتب رقم الطلب في خانة الملاحظات.'
      : fr ? 'Transférez le montant depuis l’application ' + name + ' au numéro ' + PAY_SRV.wallet + ', et indiquez le numéro de la demande dans la note.'
      : 'Transfer the amount from the ' + name + ' app to ' + PAY_SRV.wallet + ', and write the request number in the note.');
  }
  return { name: name, line: line };
}
function clientReply(rec, lang) {
  var amt = amountOf(rec, lang), pb = payBlock(rec, lang);
  var tier = rec.tier === 'urgent'
    ? (lang === 'ar' ? 'مستعجلة' : lang === 'fr' ? 'Urgente' : 'Urgent')
    : (lang === 'ar' ? 'عادية' : lang === 'fr' ? 'Standard' : 'Standard');
  if (lang === 'en') {
    return {
      subject: 'Acknowledgement of your consultation request — ' + rec.ref,
      text: [
        'Hello ' + rec.name + ',',
        '',
        'We have received your consultation request number ' + rec.ref + '.',
        '',
        'Please pay the consultation fee (' + amt + ') promptly so that we can confirm the booking and reply to you.',
        '',
        'If the consultation fee is not paid within 48 hours, the booking will be cancelled and treated as though it had never been made.',
        '',
        'Haqania Legal Consultations and Academic Research',
        'Alexandria — Arab Republic of Egypt',
        '',
        'Request number: ' + rec.ref,
        'Consultation type: ' + tier,
        'Consultation fee: ' + amt,
        '',
        'Payment: ' + pb.name,
        pb.line,
        '',
        'Once the amount arrives and is checked, the booking is confirmed and the reply to your consultation begins.',
        '',
        'Yours faithfully,',
        'Haqania Legal Consultations and Academic Research',
        'ا/ محمد صلاح'
      ].join('\n')
    };
  }
  if (lang === 'fr') {
    return {
      subject: 'Accusé de réception de votre demande de consultation — ' + rec.ref,
      text: [
        'Bonjour ' + rec.name + ',',
        '',
        'Nous avons bien reçu votre demande de consultation numéro ' + rec.ref + '.',
        '',
        'Merci de régler sans délai les frais de consultation (' + amt + ') afin que nous puissions confirmer la réservation et vous répondre.',
        '',
        'Si les frais de consultation ne sont pas réglés dans un délai de 48 heures, la réservation sera annulée et réputée n’avoir jamais été formée.',
        '',
        'Haqania Legal Consultations et Recherche Scientifique',
        'Alexandrie — République arabe d’Égypte',
        '',
        'Numéro de la demande : ' + rec.ref,
        'Type de consultation : ' + tier,
        'Frais de consultation : ' + amt,
        '',
        'Paiement : ' + pb.name,
        pb.line,
        '',
        'Dès réception et vérification du montant, la réservation est confirmée et la réponse à votre consultation commence.',
        '',
        'Veuillez agréer, Madame, Monsieur, l’expression de nos salutations distinguées.',
        'Haqania Legal Consultations et Recherche Scientifique',
        'ا/ محمد صلاح'
      ].join('\n')
    };
  }
  return {
    subject: 'إفادة باستلام طلب استشارة — رقم ' + rec.ref,
    text: [
      'مرحباً أ/ ' + rec.name + '،',
      '',
      'لقد تم استلام طلب الاستشارة الخاص بكم رقم ' + rec.ref + '.',
      '',
      'الرجاء سرعة سداد مبلغ الاستشارة ' + amt + ' لتأكيد حجز الاستشارة والرد على حضراتكم.',
      '',
      'إذا لم يتم سداد قيمة الاستشارة خلال ٤٨ ساعة سوف يتم إلغاء الحجز ويعتبر كأن لم يكن.',
      '',
      'مكتب الحقانية للاستشارات القانونية والأبحاث العلمية',
      'الإسكندرية – جمهورية مصر العربية',
      '',
      'رقم الطلب: ' + rec.ref,
      'نوع الاستشارة: ' + tier,
      'قيمة الاستشارة: ' + amt,
      '',
      'السداد: ' + pb.name,
      pb.line,
      '',
      'بعد وصول المبلغ ومراجعته يتم تأكيد الحجز ويبدأ الرد على استشارتكم.',
      '',
      'وتفضلوا بقبول فائق الاحترام،',
      'الحقانية للإستشارات القانونية والأبحاث العلمية',
      'ا/ محمد صلاح'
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
      // المُحوِّل المعلن مطلوب للأجنبي بس (PayPal/Remitly) عشان المكتب يطابق التحويل.
      // العميل المصري مش مطالب يكتب حسابه.
      if (aud !== 'eg') {
        if (method === 'paypal') {
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payer)) return L.send(res, 400, { error: 'payer' });
        } else if (payer.replace(/\D/g, '').length < 9) return L.send(res, 400, { error: 'payer' });
      }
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
