/* =========================================================
   دالة فيرسيل السحابية — تجلب أحدث فيديوهات قناة يوتيوب تلقائياً
   المسار داخل المشروع: api/videos.js
   ---------------------------------------------------------
   بعد إنشاء القناة: ضع معرّف القناة هنا (يبدأ بـ UC...)
   تجده في يوتيوب ستوديو > الإعدادات > القناة > معرّف القناة
   ========================================================= */
const CHANNEL_ID = "UC5nTJrYLObJhjMlw6hicCUA";
const L = require('../_lib');
const VIDEOS = require('../_videos');

// كل فيديو مربوط بمقاله، وكل مقال مربوط بفيديوه. الربط من بيانات المقالات نفسها
// (حقل «رابط فيديو يوتيوب» في فورم المقال)، فمفيش جدول تاني يتنسّى.
function videoIdOf(url) {
  const s = String(url || '');
  const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(s) ? s : '');
}

module.exports = async function handler(req, res) {
  // تخزين مؤقت على شبكة فيرسيل: 5 دقائق، مع تحديث خلفي حتى 10 دقائق
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (!CHANNEL_ID) {
    return res.status(200).json({ videos: [], reason: 'channel_id_not_set', generated: new Date().toISOString() });
  }

  try {
    const feedUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + encodeURIComponent(CHANNEL_ID);
    const r = await fetch(feedUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; HaqaniaSite/1.0)' } });
    if (!r.ok) throw new Error('feed status ' + r.status);
    const xml = await r.text();

    const videos = [];
    const entries = xml.split('<entry>').slice(1);
    for (const e of entries) {
      const id = (e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
      const rawTitle = (e.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
      const published = (e.match(/<published>([^<]+)<\/published>/) || [])[1] || '';
      if (id) videos.push({ id: id, title: decodeEntities(rawTitle), published: published });
    }
    // خريطة الفيديو → المقال: من حقل «فيديو» في المقال، ومن خريطة المقال → الفيديو المشتركة
    let byVideo = {};
    try {
      const arts = await L.getAll('articles');
      const byId = {};
      arts.forEach(function (a) { byId[String(a.id)] = a; });
      Object.keys(VIDEOS).forEach(function (aid) {
        const vid = VIDEOS[aid];
        if (vid && !byVideo[vid]) byVideo[vid] = aid;
      });
      arts.forEach(function (a) {
        const vid = videoIdOf(a.video);
        if (vid) byVideo[vid] = String(a.id);
      });
      const out = {};
      Object.keys(byVideo).forEach(function (vid) {
        const a = byId[String(byVideo[vid])];
        if (!a || !L.isPublished(a, Date.now())) return;
        out[vid] = { id: String(a.id), title_ar: a.title_ar || '', title_en: a.title_en || '', audience: a.audience || '' };
      });
      byVideo = out;
    } catch (e) { byVideo = {}; }
    videos.forEach(function (v) { if (byVideo[v.id]) v.article = byVideo[v.id]; });
    return res.status(200).json({ videos: videos, generated: new Date().toISOString() });
  } catch (err) {
    // أي عطل في الجلب يرجع خطأً صريحاً، والصفحة تعرض حالة إعادة المحاولة لا صمتًا
    return res.status(200).json({ videos: [], error: 'feed_unavailable', generated: new Date().toISOString() });
  }
};

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
}
