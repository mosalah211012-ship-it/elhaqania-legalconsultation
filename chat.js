/* مساعد الحقانية: شات بوت مجاني بيشتغل في المتصفح.
   بيطابق سؤال الزائر على صفحات الموقع والمقالات (من /sitemap.xml و/api/content)،
   وبيحوّل للمكتب على واتساب لو مفيش إجابة، وكل سؤال بيتسجل في لوحة «أسئلة الطلاب». */
(function () {
  if (window.__hqChat) return;
  window.__hqChat = 1;
  var WA = '201554797398', MAIL = 'legalelhaqania@gmail.com';

  var PAGES = [
    ['/', 'الصفحة الرئيسية', 'الرئيسية المكتب عنوان'],
    ['/about', 'من نحن', 'المكتب المحامي محمد صلاح خبرة شهادات'],
    ['/services', 'خدماتنا', 'خدمات استشارة ترافع عقود صياغة بحث علمي'],
    ['/library', 'المكتبة القانونية', 'كتب مراجع قانونية تحميل'],
    ['/foreigners-services', 'خدمات الأجانب', 'أجانب إقامة تأشيرة عمل تصريح'],
    ['/family', 'الأحوال الشخصية', 'طلاق خلع نفقة حضانة ميراث زواج قائمة منقولات'],
    ['/inheritance', 'قسم المواريث', 'ميراث تركة مواريث فرائض قسمة'],
    ['/inheritance-rules', 'قواعد الميراث', 'قواعد الفرائض حجب عصبة أصحاب الفروض'],
    ['/inheritance-templates', 'نماذج قسمة التركة', 'نموذج قسمة تركة إنهاء إعلام وراثة'],
    ['/calculator', 'حاسبة الميراث', 'حاسبة حساب نصيب ميراث مسألة'],
    ['/courts-guide', 'دليل المحاكم', 'محكمة محاكم نيابة جلسات أجندة توزيع'],
    ['/articles', 'المقالات القانونية', 'مقالات مقالات قانونية شروح'],
    ['/videos', 'الفيديوهات', 'فيديو يوتيوب قناة شرح'],
    ['/students#memo', 'مذكرة المواريث (داخل ركن الطلبة)', 'مذكرة المواريث شراء سعر ١٥٠ طلبة pdf'],
    ['/faq', 'الأسئلة الشائعة', 'أسئلة شائعة استشارة سعر دفع'],
    ['/reviews', 'تقييمات العملاء', 'تقييم رأي عملاء تجارب'],
    ['/refund-policy', 'سياسة الاسترجاع', 'استرجاع فلوس رد مبلغ إلغاء'],
    ['/privacy', 'سياسة الخصوصية', 'خصوصية بيانات'],
    ['/terms', 'الشروط والأحكام', 'شروط أحكام استخدام']
  ];

  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\u0621-\u064A0-9a-zA-Z\s]/g, ' ')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }
  var STOP = ('من في على عن الي الى مع كان كانه هو هي ان انا انت احنا ايه ايش ازاي كيف ليه لماذا هل ما ماذا لو كمان برضو عايز عاوز اريد ابغى محتاج ممكن ينفع فيه فيها بيه منه منها ده دي دة دا اللي التي الذي كل بعض او ثم لكن و يا ازا').split(' ');
  function toks(s) {
    return norm(s).split(' ').filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; });
  }

  var IDX = [];       // {u, t, txt, toks}
  function addDoc(u, t, extra) {
    if (!u || IDX.some(function (d) { return d.u === u; })) return;
    var txt = t + ' ' + (extra || '');
    IDX.push({ u: u, t: t, txt: txt, toks: toks(txt) });
  }
  PAGES.forEach(function (p) { addDoc(p[0], p[1], p[2]); });

  function labelFromUrl(u) {
    try {
      var path = u.replace(/^https?:\/\/[^/]+/, '').split('?')[0].split('#')[0];
      if (!path || path === '/') return '';
      var last = decodeURIComponent(path.split('/').filter(Boolean).pop() || '');
      return last.replace(/[-_]+/g, ' ').replace(/\.html$/, '').trim();
    } catch (e) { return ''; }
  }
  fetch('/sitemap.xml').then(function (r) { return r.ok ? r.text() : ''; }).then(function (x) {
    if (!x) return;
    (x.match(/<loc>([^<]+)<\/loc>/g) || []).forEach(function (m) {
      var u = m.replace(/<\/?loc>/g, '').trim();
      var lab = labelFromUrl(u);
      if (lab) addDoc(u.replace(/^https?:\/\/[^/]+/, ''), lab, '');
    });
  }).catch(function () {});

  fetch('/api/content?type=articles&slim=1').then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
    (list || []).forEach(function (a) {
      var t = String(a.title_ar || a.title_en || '').trim();
      if (!t) return;
      var body = String(a.content_ar || a.content || '').replace(/<[^>]*>/g, ' ').slice(0, 1200);
      addDoc('/article-detail?id=' + encodeURIComponent(a.id), t, body);
    });
  }).catch(function () {});

  var LEGAL = /(حالتي|حالتى|قضيتي|قضيتى|رأي|راي|رأيك|استشاره|استشارة|فاتني|ضدي|حقي|حقوقي|موكل|محامي|قضيه|قضية|جلسه|جلسة|حكم ليا|توقيع|عقد بيني)/;

  function search(q) {
    var qt = toks(q);
    if (!qt.length) return [];
    var scored = IDX.map(function (d) {
      var s = 0;
      qt.forEach(function (w) {
        if (d.toks.indexOf(w) >= 0) s += 1;
        else if (d.toks.some(function (x) { return x.indexOf(w) === 0 || w.indexOf(x) === 0; })) s += 0.6;
        if (norm(d.t).indexOf(w) >= 0) s += 0.5;
      });
      return { d: d, s: s };
    }).filter(function (x) { return x.s >= 1.2; });
    scored.sort(function (a, b) { return b.s - a.s; });
    return scored.slice(0, 3);
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = '#hqChatBtn{position:fixed;z-index:9998;bottom:24px;right:24px;width:56px;height:56px;border-radius:50%;background:#0f2a47;color:#fff;border:0;font-size:1.5rem;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}'
    + '#hqChatBtn:hover{background:#16395f}'
    + '#hqChat{position:fixed;z-index:9999;bottom:96px;right:24px;width:340px;max-width:calc(100vw - 32px);max-height:70vh;background:#fff;border:1px solid #e3dccb;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.22);display:none;flex-direction:column;overflow:hidden;font-family:Cairo,Tahoma,sans-serif;direction:rtl}'
    + '#hqChat.on{display:flex}'
    + '#hqChat .hd{background:#0f2a47;color:#fff;padding:12px 14px;font-weight:700;display:flex;justify-content:space-between;align-items:center}'
    + '#hqChat .hd button{background:none;border:0;color:#e8c872;font-size:1.2rem;cursor:pointer}'
    + '#hqChat .bd{padding:12px;overflow-y:auto;flex:1;font-size:.92rem;line-height:1.8;background:#f7f4ee}'
    + '#hqChat .m{background:#fff;border-radius:12px;padding:10px 12px;margin:8px 0;border:1px solid #eee}'
    + '#hqChat .m.u{background:#0f2a47;color:#fff;border-color:#0f2a47;margin-inline-start:26px}'
    + '#hqChat .m a{color:#0f2a47;font-weight:700}'
    + '#hqChat .m.u a{color:#e8c872}'
    + '#hqChat .ft{display:flex;gap:6px;padding:10px;border-top:1px solid #eee;background:#fff}'
    + '#hqChat .ft input{flex:1;padding:10px;border:1px solid #ddd;border-radius:10px;font:inherit}'
    + '#hqChat .ft button{background:#b59461;color:#fff;border:0;border-radius:10px;padding:0 14px;font:inherit;font-weight:700;cursor:pointer}'
    + '#hqChat .wa{display:inline-block;background:#25d366;color:#fff;text-decoration:none;padding:8px 14px;border-radius:20px;font-weight:700;margin-top:6px}'
    + '@media(max-width:520px){#hqChat{right:8px;width:calc(100vw - 16px);bottom:90px}}';

  function mount() {
    if (document.getElementById('hqChatBtn')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button'); b.id = 'hqChatBtn'; b.type = 'button'; b.setAttribute('aria-label', 'مساعد الموقع');
    b.innerHTML = '<i class="fas fa-comment-dots"></i>';
    var p = document.createElement('div'); p.id = 'hqChat';
    p.innerHTML = '<div class="hd"><span>مساعد الحقانية</span><button type="button" id="hqChatX" aria-label="إغلاق">✕</button></div>'
      + '<div class="bd" id="hqChatBd"></div>'
      + '<div class="ft"><input id="hqChatIn" placeholder="اكتب سؤالك..."><button type="button" id="hqChatGo">إرسال</button></div>';
    document.body.appendChild(b); document.body.appendChild(p);
    var bd = p.querySelector('#hqChatBd'), inp = p.querySelector('#hqChatIn');
    function say(txt, mine) {
      var d = document.createElement('div'); d.className = 'm' + (mine ? ' u' : ''); d.innerHTML = txt; bd.appendChild(d); bd.scrollTop = bd.scrollHeight;
    }
    function handoff(q) {
      var w = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(q ? ('سؤال من الموقع: ' + q) : 'عايز أستشير');
      return 'السؤال ده محتاج رأي المكتب نفسه، ومش هينفع أجاوب عليه من غير ما حد يشوفه.<br>'
        + '<a class="wa" target="_blank" rel="noopener" href="' + w + '">كلّمنا على واتساب</a>'
        + '<div style="margin-top:6px;font-size:.85rem">أو ابعت على <a href="mailto:' + MAIL + '">' + MAIL + '</a></div>';
    }
    function log(q, matched) {
      try {
        fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q, matched: matched || '' }) }).catch(function () {});
      } catch (e) {}
    }
    function localAnswer(q) {
      if (LEGAL.test(norm(q)) && /(حالتي|قضيتي|رأي|راي|استشارة|استشاره|موكل|حكم)/.test(norm(q))) {
        say(handoff(q)); log(q, 'legal'); return;
      }
      var hits = search(q);
      if (!hits.length) {
        say('مفيش صفحة على الموقع بتجاوب على السؤال ده بالنص. ' + handoff(q)); log(q, ''); return;
      }
      var best = hits[0].d;
      var html = 'لقيت دي على الموقع:';
      hits.slice(0, 3).forEach(function (h) {
        var u = h.d.u;
        var t = h.d.t;
        html += '<div style="margin:8px 0"><a href="' + esc(u) + '">' + esc(t) + '</a></div>';
      });
      html += '<div style="font-size:.85rem;color:#6b7a8c;margin-top:6px">لو مش ده اللي بتدور عليه، ' +
        '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('سؤال من الموقع: ' + q) + '" target="_blank" rel="noopener">كلّمنا على واتساب</a></div>';
      say(html);
      log(q, best.t);
    }
    // المساعد الذكي: بيرد من محتوى الموقع على السيرفر. لو وقع أو اتأخر، المطابقة المحلية بتكمّل.
    function aiAsk(q, cb) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; cb(null); } }, 12000);
      try {
        fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q }) })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) { if (done) return; done = true; clearTimeout(t); cb(j && j.answer ? j : null); })
          .catch(function () { if (done) return; done = true; clearTimeout(t); cb(null); });
      } catch (e) { if (!done) { done = true; clearTimeout(t); cb(null); } }
    }
    function fmtAi(j, q) {
      var txt = esc(String(j.answer || '')).replace(/\n+/g, '<br>');
      var html = txt;
      (j.links || []).slice(0, 2).forEach(function (l) {
        html += '<div style="margin-top:8px"><a href="' + esc(l.u) + '">' + esc(l.t) + '</a></div>';
      });
      html += '<div style="font-size:.85rem;color:#6b7a8c;margin-top:8px">محتاج تفصيل أكتر؟ ' +
        '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('سؤال من الموقع: ' + q) + '" target="_blank" rel="noopener">كلّمنا على واتساب</a></div>';
      return html;
    }
    function ask(q) {
      q = String(q || '').trim();
      if (q.length < 3) return;
      say(esc(q), true);
      var wait = document.createElement('div');
      wait.className = 'm'; wait.textContent = 'بكتب الرد...';
      var bd2 = document.getElementById('hqChatBd');
      bd2.appendChild(wait); bd2.scrollTop = bd2.scrollHeight;
      aiAsk(q, function (j) {
        if (wait.parentNode) wait.parentNode.removeChild(wait);
        if (j) { say(fmtAi(j, q)); log(q, 'ai'); }
        else { localAnswer(q); }
      });
    }
    b.onclick = function () {
      p.classList.toggle('on');
      if (p.classList.contains('on') && !bd.dataset.init) {
        bd.dataset.init = '1';
        say('أهلاً بيك في الحقانية. اسألني عن أي حاجة في الموقع (الميراث، الحاسبة، المذكرة، الخدمات، المحاكم) وأنا أوديك للصفحة الصح. للاستشارة في واقعة معينة كلّمني على واتساب.');
      }
    };
    p.querySelector('#hqChatX').onclick = function () { p.classList.remove('on'); };
    p.querySelector('#hqChatGo').onclick = function () { ask(inp.value); inp.value = ''; };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { ask(inp.value); inp.value = ''; } };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
