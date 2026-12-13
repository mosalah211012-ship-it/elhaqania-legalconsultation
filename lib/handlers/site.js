const L = require('../_lib');

const DEFAULT_PRICES = {
  eg: { wa: 300, call: 500, urgent_wa: 450, urgent_call: 750 },
  foreign: { wa: 50, urgent: 100 },
  urgent_promise_hours: 1
};
// بيانات الدفع بقت من هنا: السيرفر هو المصدر، والصفحة بتقراها من /api/site.
// أزرار PayPal للاستشارة الأجنبية: العادية 50 دولار والمستعجلة 100 دولار (اتأكدنا منهم لايف).
const PAY_LINK = 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=NZ58WNL6JH77A&return=https://wa.me/201554797398';
const PAY_LINK_URGENT = 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=LRPGJFH7KVCBQ&return=https://wa.me/201554797398';
// Remitly على حساب المكتب.
const REMITLY_ACCOUNT = 'https://www.remitly.com/pay/mohamedr3914';
// رقم واحد للمصريين: أورنج كاش وإنستاباي (وRemitly بيوصل على نفس المحفظة).
const WALLET = '01278683280';
// إنستاباي: لينك الدفع الرسمي للمكتب + عنوان الدفع + صورة الكود.
const INSTAPAY_LINK = 'https://ipn.eg/S/mosalah221995/instapay/7JpKDX';
const INSTAPAY_ADDR = 'mosalah221995@instapay';
const INSTAPAY_QR = '/img/instapay-qr.png';
const ARAB = ['EG','SA','AE','KW','QA','BH','OM','JO','LB','SY','IQ','YE','PS','LY','SD','TN','DZ','MA','MR','SO','DJ','KM'];
const FRENCH = ['FR','BE','LU','CH','MC','SN','CI','CM','CD','GA','CG','ML','BF','NE','TG','BJ','GN','MG','HT'];

async function getJson(key, def) {
  try { const r = await L.cmd('GET', key); return r ? JSON.parse(r) : def; } catch (e) { return def; }
}

module.exports = async function handler(req, res) {
  try {
    const country = String(req.headers['x-vercel-ip-country'] || '').toUpperCase();
    const lang = ARAB.includes(country) ? 'ar' : FRENCH.includes(country) ? 'fr' : 'en';
    const dev = String((req.query && req.query.dev) || '').slice(0, 64);
    const keys = ['site:ov', 'site:certs', 'site:prices'];
    const [ov, certs, prices] = await Promise.all(keys.map((k, i) => getJson(k, i === 0 ? { t: {}, i: {} } : i === 1 ? null : null)));
    let banned = false;
    if (dev || true) { try { banned = await L.banCheck(req, null, dev); } catch (e) {} }
    L.send(res, 200, {
      country, lang, ov: ov || { t: {}, i: {} }, certs: certs, prices: Object.assign({}, DEFAULT_PRICES, prices || {}),
      banned,
      pay: PAY_LINK,
      pay_urgent: PAY_LINK_URGENT,
      remitly: REMITLY_ACCOUNT,
      wallet: WALLET,
      instapay: INSTAPAY_LINK,
      instapay_addr: INSTAPAY_ADDR,
      instapay_qr: INSTAPAY_QR
    }, 'no-store');
  } catch (e) {
    L.send(res, 200, { country: '', lang: 'ar', ov: { t: {}, i: {} }, certs: null, prices: DEFAULT_PRICES, banned: false, pay: PAY_LINK, pay_urgent: PAY_LINK_URGENT, remitly: REMITLY_ACCOUNT, wallet: WALLET, instapay: INSTAPAY_LINK, instapay_addr: INSTAPAY_ADDR, instapay_qr: INSTAPAY_QR });
  }
};
