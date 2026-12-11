const crypto = require('crypto');
const L = require('../_lib');

// Every question a visitor asks the site assistant. Stored for the office only
// (panel «أسئلة الطلاب» + the daily digest). The bot itself answers in the browser.
module.exports = async function handler(req, res) {
  try {
    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    const q = L.clean(b.q, 500);
    if (q.length < 4) return L.send(res, 400, { error: 'short' });
    const ip = L.clientIp(req);
    if (!(await L.rateLimit('rl:chat:' + ip, 40, 3600))) return L.send(res, 429, { error: 'slow_down' });

    const u = await L.supaUser(req);
    let name = 'زائر';
    if (u) {
      const raw = await L.cmd('HGET', 'd:students', u.id);
      if (raw) { try { const s = JSON.parse(raw); if (s && s.name) name = s.name; } catch (e) {} }
    }
    const it = {
      id: 'q' + Date.now().toString(36) + crypto.randomBytes(3).toString('hex'),
      uid: u ? u.id : '',
      name: name,
      text: q,
      created: new Date().toISOString(),
      answer: '',
      source: 'bot',
      matched: L.clean(b.matched, 140)
    };
    await L.cmd('HSET', 'd:questions', it.id, JSON.stringify(it));
    return L.send(res, 200, { ok: true });
  } catch (e) {
    return L.send(res, 500, { error: 'server_error' });
  }
};
