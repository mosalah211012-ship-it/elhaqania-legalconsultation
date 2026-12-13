// مصدر واحد لأسعار الاستشارات: أي تغيير في الأسعار بيتعمل هنا بس،
// ومن هنا بيقراه السيرفر (/api/site) والشات بوت (/api/ai).
// القيم الافتراضية بتتغلب بأي قيمة محفوظة في cfg على Redis (site:prices).
const DEFAULT_PRICES = {
  eg: { wa: 300, call: 500, urgent_wa: 450, urgent_call: 750 },
  foreign: { wa: 50, urgent: 100 },
  urgent_promise_hours: 1
};
module.exports = { DEFAULT_PRICES };
