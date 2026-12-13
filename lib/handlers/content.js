const L = require('../_lib');

// Public read endpoint. Also accepts the legacy form: ?action=get_data&sheet=articles
module.exports = async function handler(req, res) {
  try {
    const q = req.query || {};
    const type = String(q.type || q.sheet || '');
    if (!['articles', 'library', 'products', 'judgments', 'extras', 'reviews'].includes(type)) {
      return L.send(res, 400, { error: 'bad_type' });
    }
    const now = Date.now();
    let items = await L.getAll(type);
    if (type === 'reviews') {
      items = items.filter(r => r.status === 'approved' && (!q.target || r.target === q.target));
      items.sort((a, b) => String(b.created || '').localeCompare(String(a.created || '')));
      return L.send(res, 200, items.map(r => ({ id: r.id, name: r.name, rating: Number(r.rating) > 0 && Number(r.rating) <= 5 ? Number(r.rating) : 0, text: r.text, target: r.target, article_id: r.article_id || '', reply: r.reply || '', created: r.created })), 'public, s-maxage=30, stale-while-revalidate=120');
    }
    items = items.filter(a => L.isPublished(a, now)).map(a => Object.assign({}, a, { status: 'active' }));
    // «الملفات والنماذج الجاهزة» was dropped by the office (Dec 11): no extras links inside article text.
    if (type === 'articles') {
      items = items.map(function (a) {
        const x = Object.assign({}, a);
        ['content_ar', 'content_en', 'content_fr', 'content'].forEach(function (k) {
          if (typeof x[k] !== 'string') return;
          x[k] = x[k]
            .replace(/<a\b[^>]*href="[^"]*\/extras(?:\.html)?[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '')
            .replace(/<li\b[^>]*>\s*<\/li>/gi, '');
        });
        return x;
      });
    }
    // نسخة خفيفة: العناوين بس — الشات بيستخدمها في الفهرس المحلي بدل ما يسحب كل نص المقالات
    if (type === 'articles' && (q.slim === '1' || q.slim === 1)) {
      return L.send(res, 200, items.map(a => ({ id: a.id, title_ar: a.title_ar, title_en: a.title_en, category: a.category, date: a.date, image: a.image, video: a.video, video_title: a.video_title, audience: a.audience, excerpt: String(a.content_ar || a.content || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160) })), 'public, s-maxage=60, stale-while-revalidate=300');
    }
    // Verified destination corrections, staged locally. Unknown distribution files stay hidden.
    if (type === 'extras') {
      const links = {
        '35': 'https://www.alamiria.com/Sec/Home', '36': 'https://elpai.idsc.gov.eg/',
        '39': 'https://esc.gov.eg', '40': 'https://aca.gov.eg',
        '41': 'https://ap.gov.eg', '42': 'https://www.sla.gov.eg',
        '38': 'https://www.sccourt.gov.eg/newportal/#/MainPage'
      };
      items = items.filter(a => !['2', '3'].includes(String(a.id))).map(a => {
        const x = Object.assign({}, a), id = String(a.id);
        if (links[id]) { x.link = links[id]; if ('Link' in x) x.Link = links[id]; }
        if (id === '1') { x.name = 'الموقع الرسمي لمحكمة النقض'; x.category = 'مواقع هامة'; if ('Name' in x) x.Name = x.name; if ('Category' in x) x.Category = x.category; }
        return x;
      });
    }
    if (type === 'products') {
      items = items.map(a => {
        const x = Object.assign({}, a);
        Object.keys(x).forEach(k => { if (typeof x[k] === 'string') x[k] = x[k].replace(/wa\.me\/201025256881/g, 'wa.me/201554797398'); });
        return x;
      });
    }

    if (type === 'articles') {
      items.sort((a, b) => Date.parse(b.publish_at || 0) - Date.parse(a.publish_at || 0));
      const counts = await L.pipeline(items.map(a => ['SCARD', 'likes:' + a.id]));
      items = items.map((a, i) => Object.assign({}, a, { date: a.publish_at ? L.fmtDate(a.publish_at) : (a.date || ''), likes: counts[i] || 0 }));
    } else {
      items.sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));
    }
    L.send(res, 200, items, 'public, s-maxage=30, stale-while-revalidate=120');
  } catch (e) {
    L.send(res, 500, { error: 'server_error' });
  }
};
