const L = require('../_lib');
const VID = /^[A-Za-z0-9_-]{8,64}$/;
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|headless|lighthouse|monitor|gptbot|chatgpt-user|oai-searchbot|claudebot|claude-web|anthropic-ai|perplexity|google-extended|ccbot|bytespider|amazonbot|applebot|meta-externalagent|cohere-ai|diffbot|youbot|bingpreview|semrush|ahrefs|mj12|dotbot|petalbot/i;

module.exports = async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const cfg = await L.getCfg();
      if (cfg.show_counter === '0') return L.send(res, 200, { hidden: true }, 'public, s-maxage=30');
      const d = L.today();
      const r = await L.pipeline([['GET', 'st:views'], ['PFCOUNT', 'st:uv'], ['GET', 'st:views:' + d], ['PFCOUNT', 'st:uv:' + d]]);
      return L.send(res, 200, { views: Number(r[0] || 0), visitors: r[1] || 0, today_views: Number(r[2] || 0), today_visitors: r[3] || 0 }, 'public, s-maxage=60, stale-while-revalidate=300');
    }
    if (req.method !== 'POST') return L.send(res, 405, { error: 'method' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    const ua = String(req.headers['user-agent'] || '');
    // نسخ المعاينة والسيرفر المحلي مش زوار حقيقيين: متتحسبش خالص
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
    if (/-git-|localhost|127\.0\.0\.1/.test(host)) return L.send(res, 200, { ok: false, preview: true });
    if (BOT.test(ua) || !VID.test(String(b.vid || ''))) return L.send(res, 200, { ok: false });
    if (!(await L.rateLimit('rl:hit:' + L.clientIp(req), 200, 3600))) return L.send(res, 200, { ok: false });
    let path = L.clean(b.path, 80).split('?')[0].replace(/\.html$/, '') || '/';
    if (!path.startsWith('/')) path = '/' + path;
    const d = L.today();
    const ref = String(b.ref || req.headers.referer || '');
    let src = 'direct';
    try {
      if (ref) {
        const h = new URL(ref).hostname.replace(/^www\./, '');
        if (/google\./.test(h)) src = 'google';
        else if (/bing\./.test(h)) src = 'bing';
        else if (/facebook\.|^fb\./.test(h)) src = 'facebook';
        else if (/instagram\./.test(h)) src = 'instagram';
        else if (/youtube\.|youtu\.be$/.test(h)) src = 'youtube';
        else if (/tiktok\./.test(h)) src = 'tiktok';
        else if (/whatsapp\.|^wa\.me$/.test(h)) src = 'whatsapp';
        else if (/elhaqania-legalconsultation\.vercel\.app$/.test(h)) src = 'internal';
        else src = 'other:' + h.slice(0, 40);
      }
    } catch (e) { src = 'direct'; }
    const country = String(req.headers['x-vercel-ip-country'] || '').slice(0, 2).toUpperCase() || '??';
    const device = /ipad|tablet/i.test(ua) ? 'tablet' : /mobile|android|iphone/i.test(ua) ? 'mobile' : 'desktop';
    const internal = String(b.int) === '1' || b.int === 1;
    if (b.ev === 'wa') {
      await L.pipeline([['INCR', 'st:wa'], ['INCR', 'st:wa:' + d], ['EXPIRE', 'st:wa:' + d, 60 * 86400, 'NX'], ['HINCRBY', 'st:wapages', path, 1]]);
      return L.send(res, 200, { ok: true });
    }
    const meta = [['HINCRBY', 'st:src', src, 1], ['HINCRBY', 'st:geo', country, 1], ['HINCRBY', 'st:dev', device, 1]];
    if (internal) {
      await L.pipeline([['INCR', 'st:views_int']].concat(meta));
      return L.send(res, 200, { ok: true, internal: true });
    }
    await L.pipeline([
      ['INCR', 'st:views'], ['INCR', 'st:views:' + d], ['EXPIRE', 'st:views:' + d, 60 * 86400, 'NX'],
      ['PFADD', 'st:uv', b.vid], ['PFADD', 'st:uv:' + d, b.vid], ['EXPIRE', 'st:uv:' + d, 60 * 86400, 'NX'],
      ['HINCRBY', 'st:pages', path, 1]
    ].concat(meta));
    L.send(res, 200, { ok: true });
  } catch (e) {
    L.send(res, 200, { ok: false });
  }
};
