const L = require('../_lib');

// طلب استشارة مدفوعة للأجانب: خطوتين — بيانات العميل، وبعدها إثبات التحويل.
// الملف نفسه بيرفع من نفس مسار /api/upload اللي بتستخدمه مذكرة الطلبة، ببصمة موقّعة قصيرة العمر.
const TTL = 60 * 86400; // 60 يوم

function publicRec(r) {
  return { id: r.id, name: r.name, phone: r.phone, lang: r.lang, at: r.at, proof: r.proof || '', status: r.status || 'awaiting_proof', proof_at: r.proof_at || 0 };
}

module.exports = async function handler(req, res) {
  try {
    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    const action = String(b.action || '');

    if (action === 'start') {
      const name = L.clean(b.name, 80);
      const phone = L.clean(b.phone, 24);
      const lang = ['ar', 'en', 'fr'].includes(String(b.lang)) ? String(b.lang) : 'ar';
      if (name.length < 3) return L.send(res, 400, { error: 'name' });
      if (!/[0-9]{6,}/.test(phone.replace(/\D/g, ''))) return L.send(res, 400, { error: 'phone' });
      const ok = await L.rateLimit('rl:consult:' + L.ipHash(req), 8, 3600);
      if (!ok) return L.send(res, 429, { error: 'rate' });
      const id = 'cs' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const rec = { id, name, phone, lang, at: Date.now(), proof: '', status: 'awaiting_proof' };
      await L.pipeline([
        ['SET', 'consult:' + id, JSON.stringify(rec), 'EX', TTL],
        ['LPUSH', 'consult:list', id]
      ]);
      const token = L.sign({ p: 'consult', id, exp: Date.now() + 2 * 3600 * 1000 });
      return L.send(res, 200, { ok: true, id, token });
    }

    if (action === 'proof') {
      const t = L.verify(String(b.token || ''));
      if (!t || t.p !== 'consult' || String(t.id) !== String(b.id)) return L.send(res, 400, { error: 'auth' });
      const url = String(b.url || '').slice(0, 500);
      if (!/^https:\/\//.test(url)) return L.send(res, 400, { error: 'url' });
      const raw = await L.cmd('GET', 'consult:' + t.id);
      const rec = raw ? JSON.parse(raw) : null;
      if (!rec) return L.send(res, 400, { error: 'notfound' });
      rec.proof = url;
      rec.status = 'pending';
      rec.proof_at = Date.now();
      await L.cmd('SET', 'consult:' + rec.id, JSON.stringify(rec), 'EX', TTL);
      return L.send(res, 200, { ok: true, id: rec.id });
    }

    return L.send(res, 400, { error: 'action' });
  } catch (e) {
    return L.send(res, 400, { error: 'error' });
  }
};

module.exports.publicRec = publicRec;
