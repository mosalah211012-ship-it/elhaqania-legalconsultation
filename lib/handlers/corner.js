// Subjects of ركن الطلبة: years, terms, names, blurbs, doctors.
// Lives in one KV hash field so the admin panel can add a subject, move it
// between years and terms, and set the doctor without a deploy.
const L = require('../_lib');

const KEY = 'd:corner';
const FIELD = 'subjects';
const MAX_SUBJECTS = 120;

const YEAR_RANGE = [1, 2, 3, 4, 5];
const TERM_RANGE = [1, 2];

function cleanList(input) {
  if (!Array.isArray(input)) return null;
  if (input.length > MAX_SUBJECTS) return null;
  const out = [];
  for (let i = 0; i < input.length; i++) {
    const s = input[i] || {};
    const name = L.clean(s.name, 80);
    if (!name) continue;
    const year = parseInt(s.year, 10);
    const term = parseInt(s.term, 10);
    out.push({
      id: L.clean(s.id, 40) || 's' + Date.now().toString(36) + i,
      year: YEAR_RANGE.indexOf(year) >= 0 ? year : 3,
      term: TERM_RANGE.indexOf(term) >= 0 ? term : 1,
      name: name,
      blurb: L.clean(s.blurb, 160),
      doctor: L.clean(s.doctor, 80),
      slug: L.clean(s.slug, 40),
      order: parseInt(s.order, 10) || i
    });
  }
  return out;
}

module.exports = async function handler(req, res) {
  try {
    if (req.method === 'GET' || req.method === 'HEAD') {
      let list = [];
      try {
        const raw = await L.cmd('HGET', KEY, FIELD);
        if (raw) list = JSON.parse(raw);
      } catch (e) { list = []; }
      return L.send(res, 200, { subjects: Array.isArray(list) ? list : [] }, 'public, max-age=60, s-maxage=300');
    }

    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });

    if (!L.isAdmin(req)) return L.send(res, 401, { error: 'unauthorized' });

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (body.action && body.action !== 'save') return L.send(res, 400, { error: 'action' });

    const list = cleanList(body.subjects);
    if (!list) return L.send(res, 400, { error: 'subjects' });

    await L.cmd('HSET', KEY, FIELD, JSON.stringify(list));
    return L.send(res, 200, { ok: true, count: list.length });
  } catch (e) {
    return L.send(res, 500, { error: String(e.message || e) });
  }
};
