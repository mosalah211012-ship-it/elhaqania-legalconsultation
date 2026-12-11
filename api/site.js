// Site config, page views and article engagement in one function:
//   /api/site, /api/hit, /api/interact
module.exports = async function handler(req, res) {
  const s = req.query || {};
  if (s.__hit) return require('../lib/handlers/hit')(req, res);
  if (s.__int) return require('../lib/handlers/interact')(req, res);
  // which build is this? the Turnstile widget only runs on production
  if (s.__env) { res.setHeader('Cache-Control', 'no-store'); return res.status(200).json({ turnstile: process.env.VERCEL_ENV === 'production' }); }
  return require('../lib/handlers/site')(req, res);
};
