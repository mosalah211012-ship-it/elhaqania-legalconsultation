// One function, several public read paths (the Hobby plan allows only 12, so the
// small handlers live in /lib/handlers and are routed here by vercel.json):
//   /api/content, /api/chat, /api/videos, /api/sitemap, /sitemap.xml
const q = (req) => req.query || {};

module.exports = async function handler(req, res) {
  const s = q(req);
  if (s.__c) return require('../lib/handlers/chat')(req, res);
  if (s.__v) return require('../lib/handlers/videos')(req, res);
  if (s.__s) return require('../lib/handlers/sitemap')(req, res);
  if (s.__k) return require('../lib/handlers/corner')(req, res);
  if (s.__q) return require('../lib/handlers/consult')(req, res);
  if (s.__f) return require('../lib/handlers/consult')(req, res);
  return require('../lib/handlers/content')(req, res);
};
