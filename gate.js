/* ركن الطلبة gate — in-page floating login card.
   A logged-out visitor stays exactly where they are: the page is locked behind a
   dismissible login card that sits on top of the same URL. No redirect, no
   back-navigation, no login form at the top of another page. After signing in the
   page reloads in place and the content they came for is right there. */
(function () {
  var KEY = 'sb-vjzhmbdkrsanzmedremg-auth-token';
  var SB_URL = 'https://vjzhmbdkrsanzmedremg.supabase.co';
  var SB_KEY = 'sb_publishable_S7_fqWmzfh-SfpaC5oQ5sg_2JG7Av4D';
  var TS_KEY = '0x4AAAAAAGWKJsI0Vbxjc7ar';

  function hasSession() {
    try { if (localStorage.getItem('hq_adm') === '1' && localStorage.getItem('hq_t')) return true; } catch (e) {}
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return false;
      var s = JSON.parse(raw);
      var exp = s && (s.expires_at || (s.currentSession && s.currentSession.expires_at));
      if (!exp) return true;
      return exp * 1000 > Date.now() + 30000;
    } catch (e) { return false; }
  }
  if (hasSession()) return;

  /* only the gated blocks are hidden, and they are hidden as soon as this file runs */
  var LOCKED_CSS = '#sSpecial,.hq-locked{display:none!important}';
  try {
    var _ls = document.createElement('style');
    _ls.textContent = LOCKED_CSS;
    (document.head || document.documentElement).appendChild(_ls);
  } catch (e) {}

  var CSS =
    'html.hq-cardopen body{overflow:hidden!important}' +
    '#hqGate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;' +
    'background:rgba(9,18,30,.55);font-family:Cairo,Tahoma,sans-serif;direction:rtl}' +
    '#hqGate *{box-sizing:border-box}' +
    '.hq-inline{max-width:560px;margin:26px auto;background:#fff;border:1px solid #e6d7bd;border-top:4px solid #b59461;border-radius:16px;' +
    'padding:22px 18px;text-align:center;font-family:Cairo,Tahoma,sans-serif;direction:rtl;box-shadow:0 10px 30px rgba(15,42,71,.08)}' +
    '.hq-inline .ic{font-size:2rem;line-height:1;margin-bottom:6px}' +
    '.hq-inline h3{margin:0 0 8px;color:#0f2a47;font-size:1.05rem}' +
    '.hq-inline p{margin:0 0 14px;color:#66707b;font-size:.87rem;line-height:1.9}' +
    '.hq-inline button{border:0;border-radius:11px;background:#b59461;color:#fff;padding:11px 26px;font:700 .95rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    '#hqGate .hq-card{background:#fff;border-radius:18px;width:100%;max-width:430px;max-height:92vh;overflow:auto;padding:22px 20px 18px;' +
    'box-shadow:0 24px 70px rgba(0,0,0,.35);position:relative;border-top:4px solid #b59461}' +
    '#hqGate .hq-x{position:absolute;top:10px;left:10px;width:34px;height:34px;border:0;border-radius:50%;background:#f1f2f4;color:#41505f;font-size:20px;line-height:1;cursor:pointer}' +
    '#hqGate h3{margin:2px 0 6px;color:#0f2a47;font-size:1.15rem;text-align:center}' +
    '#hqGate p.hq-sub{margin:0 0 14px;color:#66707b;font-size:.85rem;line-height:1.8;text-align:center}' +
    '#hqGate .hq-tabs{display:flex;gap:8px;margin:0 0 14px}' +
    '#hqGate .hq-tabs button{flex:1;border:1.5px solid #b59461;background:#fff;color:#7d6238;padding:9px;border-radius:11px;font:700 .9rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    '#hqGate .hq-tabs button.on{background:#b59461;color:#fff}' +
    '#hqGate label{display:block;font-size:.82rem;color:#44505c;margin:10px 0 5px}' +
    '#hqGate input{width:100%;padding:11px 12px;border:1px solid #dfe3e8;border-radius:10px;font:400 .95rem Cairo,Tahoma,sans-serif;background:#fbfcfd}' +
    '#hqGate input:focus{outline:0;border-color:#b59461;background:#fff}' +
    '#hqGate .hq-ts{margin:12px 0 4px;min-height:65px;display:flex;justify-content:center}' +
    '#hqGate .hq-go{width:100%;margin-top:10px;border:0;border-radius:11px;background:#0f2a47;color:#fff;padding:12px;font:700 1rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    '#hqGate .hq-go[disabled]{opacity:.6;cursor:default}' +
    '#hqGate .hq-google{width:100%;margin-top:8px;border:1px solid #dfe3e8;border-radius:11px;background:#fff;color:#0f2a47;padding:11px;font:700 .9rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    '#hqGate .hq-msg{margin-top:10px;font-size:.85rem;line-height:1.8;padding:9px 11px;border-radius:9px;display:none}' +
    '#hqGate .hq-msg.e{display:block;background:#fdecec;color:#a32222;border:1px solid #f3c6c6}' +
    '#hqGate .hq-msg.ok{display:block;background:#eaf7ee;color:#1d6b39;border:1px solid #bfe3cb}' +
    '#hqGate .hq-fine{margin:12px 0 0;font-size:.76rem;color:#8a939c;text-align:center;line-height:1.7}' +
    '#hqGate .hq-lock{text-align:center}' +
    '#hqGate .hq-lock .ic{font-size:2.2rem;line-height:1;margin-bottom:8px}' +
    '#hqGate .hq-lock h3{margin-bottom:8px}' +
    '#hqGate .hq-lock p{color:#66707b;font-size:.87rem;line-height:1.9;margin:0 0 16px}' +
    '#hqGate .hq-open{border:0;border-radius:11px;background:#b59461;color:#fff;padding:12px 26px;font:700 1rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    '@media(max-width:480px){#hqGate{align-items:flex-end;padding:0}#hqGate .hq-card{max-width:none;border-radius:18px 18px 0 0;max-height:88vh;padding-bottom:24px}}';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function msg(box, text, kind) {
    box.className = 'hq-msg ' + (kind || '');
    box.textContent = text;
  }
  function loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src; s.async = true; s.onload = cb; s.onerror = cb;
    document.head.appendChild(s);
  }

  function boot() {
    var style = el('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = el('div'); root.id = 'hqGate';
    document.body.appendChild(root);

    var sb = null, tsToken = '', tsWidget = null, mode = 'login', open = true;

    /* the floating card: opens over the page, dimming it but never blanking it */
    function openCard() {
      open = true;
      root.style.display = 'flex';
      document.documentElement.className += ' hq-cardopen';
      showForm();
    }
    /* the X: the card and the veil go away completely and the page is usable again */
    function closeCard() {
      open = false;
      root.style.display = 'none';
      root.innerHTML = '';
      document.documentElement.className = document.documentElement.className.replace(/\s*hq-cardopen/g, '');
    }

    /* what stays locked when the card is closed: a small box where the content would be */
    function buildInlineLock() {
      var locked = [];
      var sp = document.getElementById('sSpecial');
      if (sp) locked.push(sp);
      var secs = document.querySelectorAll('.container .calculator-section');
      for (var i = 0; i < secs.length; i++) {
        if (/مذكرات المادة/.test(secs[i].textContent || '')) locked.push(secs[i]);
      }
      if (!locked.length) { var c = document.querySelector('.container'); if (c) locked.push(c); }
      if (!locked.length) return;
      var box = el('div', 'hq-inline',
        '<div class="ic">🔒</div>' +
        '<h3>المحتوى ده لطلبة ركن الطلبة</h3>' +
        '<p>سجّل دخولك تكمل — وهتفضل في نفس الصفحة ونفس المكان بعد الدخول.</p>' +
        '<button type="button">سجّل دخولك</button>');
      box.querySelector('button').onclick = function () { openCard(); };
      var first = locked[0];
      for (var j = 0; j < locked.length; j++) {
        locked[j].style.display = 'none';
        locked[j].className += ' hq-locked';
      }
      if (first && first.parentNode) first.parentNode.insertBefore(box, first);
    }

    function showForm() {
      root.innerHTML = '';
      var card = el('div', 'hq-card');
      card.innerHTML =
        '<button class="hq-x" type="button" aria-label="إغلاق">×</button>' +
        '<h3>' + (mode === 'signup' ? 'حساب جديد' : 'تسجيل الدخول') + '</h3>' +
        '<p class="hq-sub">سجّل دخولك تكمل — الصفحة اللي انت عليها هتفضل زي ما هي.</p>' +
        '<div class="hq-tabs"><button type="button" data-m="login" class="' + (mode === 'login' ? 'on' : '') + '">دخول</button>' +
        '<button type="button" data-m="signup" class="' + (mode === 'signup' ? 'on' : '') + '">حساب جديد</button></div>' +
        (mode === 'signup' ? '<label>الاسم (الأول والأخير)</label><input class="hq-name" type="text" autocomplete="name">' : '') +
        '<label>البريد الإلكتروني</label><input class="hq-mail" type="email" dir="ltr" autocomplete="email">' +
        '<label>كلمة المرور</label><input class="hq-pw" type="password" dir="ltr" autocomplete="' + (mode === 'signup' ? 'new-password' : 'current-password') + '">' +
        '<div class="hq-ts"></div>' +
        '<button class="hq-go" type="button">' + (mode === 'signup' ? 'إنشاء الحساب' : 'دخول') + '</button>' +
        '<button class="hq-google" type="button">الدخول بحساب جوجل</button>' +
        '<div class="hq-msg"></div>' +
        '<p class="hq-fine">بالتسجيل أنت توافق على <a href="/terms" target="_blank">الشروط</a> و<a href="/privacy" target="_blank">سياسة الخصوصية</a>.</p>';
      root.appendChild(card);

      var box = card.querySelector('.hq-msg');
      var go = card.querySelector('.hq-go');

      card.querySelector('.hq-x').onclick = closeCard;
      card.querySelectorAll('.hq-tabs button').forEach(function (b) {
        b.onclick = function () { mode = b.dataset.m; showForm(); };
      });
      card.querySelector('.hq-google').onclick = function () {
        if (!sb) { msg(box, 'جاري التحميل، جرّب بعد لحظة.', 'e'); return; }
        sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.href } });
      };
      go.onclick = function () {
        if (!sb) { msg(box, 'جاري التحميل، جرّب بعد لحظة.', 'e'); return; }
        var mail = card.querySelector('.hq-mail').value.trim();
        var pw = card.querySelector('.hq-pw').value;
        var nm = card.querySelector('.hq-name') ? card.querySelector('.hq-name').value.trim().replace(/\s+/g, ' ') : '';
        if (!mail || pw.length < 8) { msg(box, 'اكتب البريد وكلمة مرور من 8 أحرف على الأقل.', 'e'); return; }
        if (mode === 'signup' && (nm.split(' ').length < 2 || nm.length < 5)) { msg(box, 'اكتب اسمك الحقيقي: الاسم الأول والأخير.', 'e'); return; }
        if (!tsToken) { msg(box, 'استنى ثانية لحد ما التحقق يخلص، وبعدها اضغط تاني.', 'e'); return; }
        go.disabled = true; msg(box, 'لحظة…', '');
        var cap = { captchaToken: tsToken };
        var p = mode === 'signup'
          ? sb.auth.signUp({ email: mail, password: pw, options: { data: { full_name: nm }, emailRedirectTo: location.href, captchaToken: tsToken } })
          : sb.auth.signInWithPassword({ email: mail, password: pw, options: cap });
        p.then(function (r) {
          if (r.error) {
            go.disabled = false;
            msg(box, mode === 'signup' ? ('تعذّر إنشاء الحساب: ' + r.error.message) : 'البريد أو كلمة المرور غير صحيحة، أو لم تفعّل بريدك بعد.', 'e');
            if (tsWidget && window.turnstile) { try { turnstile.reset(tsWidget); tsToken = ''; } catch (e) {} }
            return;
          }
          if (mode === 'signup') {
            go.disabled = false;
            msg(box, 'تم إنشاء الحساب. افتح بريدك واضغط رابط التفعيل، وبعدها سجّل الدخول من هنا.', 'ok');
            return;
          }
          msg(box, 'تمام، بندخّلك…', 'ok');
          location.reload();
        }).catch(function () {
          go.disabled = false;
          msg(box, 'حصلت مشكلة في الاتصال، جرّب تاني.', 'e');
        });
      };

      /* Turnstile (Supabase refuses a sign-in without its token).
         If Cloudflare's check fails (its 300x / 600x error codes), the visitor gets a plain
         Arabic line and a retry button instead of Cloudflare's red error box. */
      function tsFailed(slot) {
        tsToken = '';
        slot.innerHTML = '<div style="border:1px solid #e2c9a0;background:#fdf7ee;border-radius:11px;padding:12px;text-align:center;font:600 .85rem Cairo,Tahoma,sans-serif;color:#7d6238">' +
          'التأكيد فشل — دوس حاول تاني' +
          '<button type="button" class="hq-tsretry" style="display:block;margin:9px auto 0;border:0;background:#0f2a47;color:#fff;padding:9px 22px;border-radius:9px;font:700 .85rem Cairo,Tahoma,sans-serif;cursor:pointer">حاول تاني</button></div>';
        var b = slot.querySelector('.hq-tsretry');
        if (b) b.onclick = function () { slot.innerHTML = ''; renderTs(); };
      }
      function renderTs() {
        if (!window.turnstile) { setTimeout(renderTs, 300); return; }
        var slot = card.querySelector('.hq-ts');
        if (!slot) return;
        slot.innerHTML = '';
        try {
          tsWidget = turnstile.render(slot, {
            sitekey: TS_KEY,
            callback: function (t) { tsToken = t; },
            'expired-callback': function () { tsToken = ''; },
            'error-callback': function () { tsFailed(slot); return true; }
          });
        } catch (e) { tsFailed(slot); }
      }
      renderTs();
    }

    /* supabase client: also catches the OAuth/hash return and reloads once the session lands */
    loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', function () {
      if (!window.supabase) return;
      sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      sb.auth.getSession().then(function (r) {
        if (r && r.data && r.data.session) { location.reload(); return; }
        sb.auth.onAuthStateChange(function (ev, s) {
          if (ev === 'SIGNED_IN' && s) location.reload();
        });
      });
    });
    loadScript('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', function () {});

    window.HQ_GATE_OPEN = openCard;
    buildInlineLock();
    openCard();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
