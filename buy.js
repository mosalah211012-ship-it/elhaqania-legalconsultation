/* شراء مذكرة المواريث — واجهة واحدة تشتغل في أي صفحة.
   نفس مسار الشراء اللي في ركن الطلبة: إنشاء الطلب، تحويل بالمبلغ المميز،
   رفع لقطة التحويل، وبعدها التحميل. بتتنادى كده: HQ_BUY.mount(document.getElementById('buyBox')) */
(function () {
  var KEY = 'sb-vjzhmbdkrsanzmedremg-auth-token';
  var CSS =
    '.hqb{font-family:Cairo,Tahoma,sans-serif;direction:rtl;max-width:760px;margin:18px auto;background:#fff;border:1px solid #e6d7bd;border-top:4px solid #b59461;border-radius:16px;padding:20px 18px}' +
    '.hqb h3{margin:0 0 8px;color:#0f2a47;font-size:1.1rem;text-align:center}' +
    '.hqb p{margin:0 0 10px;line-height:1.9;color:#4b5b6b;font-size:.93rem}' +
    '.hqb .hqb-small{font-size:.84rem;color:#6b7683}' +
    '.hqb .hqb-amt{display:inline-block;direction:ltr;font-weight:700;color:#0f2a47;background:#f6efe2;border-radius:8px;padding:2px 8px}' +
    '.hqb .hqb-num{display:inline-block;direction:ltr;font-weight:700;color:#0f2a47}' +
    '.hqb button{border:0;border-radius:11px;background:#b59461;color:#fff;padding:12px 24px;font:700 1rem Cairo,Tahoma,sans-serif;cursor:pointer;margin-top:6px}' +
    '.hqb button[disabled]{opacity:.6;cursor:default}' +
    '.hqb button.hqb-go{background:#0f2a47;width:100%;margin-top:12px}' +
    '.hqb label{display:block;font-size:.85rem;color:#44505c;margin:12px 0 5px}' +
    '.hqb input[type=text],.hqb input[type=file]{width:100%;padding:11px 12px;border:1px solid #dfe3e8;border-radius:10px;font:inherit;background:#fbfcfd}' +
    '.hqb .hqb-msg{margin-top:10px;font-size:.87rem;line-height:1.8;padding:9px 11px;border-radius:9px;display:none}' +
    '.hqb .hqb-msg.e{display:block;background:#fdecec;color:#a32222;border:1px solid #f3c6c6}' +
    '.hqb .hqb-msg.ok{display:block;background:#eaf7ee;color:#1d6b39;border:1px solid #bfe3cb}' +
    '.hqb .hqb-msg.info{display:block;background:#f4f6f8;color:#44505c;border:1px solid #e2e7ec}';

  function style() {
    try {
      var s = document.createElement('style');
      s.textContent = CSS;
      document.head.appendChild(s);
    } catch (e) {}
  }

  function token() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return '';
      var o = JSON.parse(raw);
      return o.access_token || (o.currentSession && o.currentSession.access_token) || '';
    } catch (e) { return ''; }
  }

  function api(action, body) {
    var t = token();
    if (!t) return Promise.reject(new Error('auth'));
    var payload = { action: action };
    if (body) for (var k in body) payload[k] = body[k];
    return fetch('/api/student', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + t },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); });
  }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function msg(box, text, kind) {
    if (!box) return;
    box.className = 'hqb-msg ' + (kind || '');
    box.textContent = text;
  }

  function mount(el) {
    if (!el) return;
    style();
    el.className = 'hqb';
    el.innerHTML = '<p class="hqb-small" style="text-align:center">جاري التحميل…</p>';

    if (!token()) {
      el.innerHTML = '<h3>اطلب المذكرة</h3><p>سجّل دخولك الأول وهتكمل الشراء من هنا على طول.</p>' +
        '<button type="button" class="hqb-login">سجّل دخولك</button>';
      var b0 = el.querySelector('.hqb-login');
      if (b0) b0.onclick = function () { if (window.HQ_GATE_OPEN) window.HQ_GATE_OPEN(); };
      return;
    }

    api('me').then(function (r) {
      if (r.s === 401 || !r.j || !r.j.me) {
        el.innerHTML = '<h3>اطلب المذكرة</h3><p>محتاج تسجّل دخولك تاني عشان تكمل.</p>' +
          '<button type="button" class="hqb-login">سجّل دخولك</button>';
        var b1 = el.querySelector('.hqb-login');
        if (b1) b1.onclick = function () { location.reload(); };
        return;
      }
      var m = r.j;
      var order = (m.orders || [])[0] || null;
      render(el, m, order);
      if (location.hash === '#buyBox') setTimeout(function () {
        try { el.scrollIntoView({ block: 'start' }); } catch (e) {}
      }, 200);
    }).catch(function () {
      el.innerHTML = '<h3>اطلب المذكرة</h3><p>حصلت مشكلة في الاتصال. حدّث الصفحة وجرّب تاني.</p>';
    });
  }

  /* اسم وموبايل بس، لأن الطلب محتاجهم عشان النسخة تطلع باسم الطالب.
     بنسألهم هنا في نفس المكان بدل ما نبعته لصفحة تانية. */
  function profileStep(el, m, retry) {
    el.innerHTML = '<h3>قبل الطلب: اسمك ورقمك</h3>' +
      '<p class="hqb-small">النسخة بتطلع باسمك، والمكتب بيحتاج رقمك للتواصل لو حصل حاجة في التحويل.</p>' +
      '<label>الاسم (الأول والأخير)</label><input type="text" class="hqb-name" value="' + esc(m.me && m.me.name) + '">' +
      '<label>رقم الموبايل</label><input type="text" class="hqb-mob" dir="ltr" value="' + esc(m.me && m.me.mobile) + '" placeholder="01xxxxxxxxx">' +
      '<div class="hqb-msg"></div>' +
      '<button type="button" class="hqb-go hqb-save">حفظ وكمّل الطلب</button>';
    var box = el.querySelector('.hqb-msg');
    el.querySelector('.hqb-save').onclick = function () {
      var btn = this;
      var name = el.querySelector('.hqb-name').value.replace(/\s+/g, ' ').trim();
      var mob = el.querySelector('.hqb-mob').value.replace(/[^0-9+]/g, '');
      if (name.split(' ').length < 2 || name.length < 5) { msg(box, 'اكتب اسمك الأول والأخير.', 'e'); return; }
      if (!/^\+?[0-9]{8,15}$/.test(mob)) { msg(box, 'رقم الموبايل مش مظبوط.', 'e'); return; }
      btn.disabled = true;
      msg(box, 'بنحفظ…', 'info');
      api('profile_save', { profile: { name: name, mobile: mob, whatsapp_no: mob } }).then(function (r) {
        if (r.j && r.j.error) { btn.disabled = false; msg(box, 'تعذّر الحفظ، جرّب تاني.', 'e'); return; }
        retry();
      }).catch(function () { btn.disabled = false; msg(box, 'تعذّر الاتصال، جرّب تاني.', 'e'); });
    };
  }

  function startOrder(el, m, body) {
    el.innerHTML = '<h3>مذكرة المواريث</h3><p class="hqb-small" style="text-align:center">لحظة…</p>';
    api('order_start', body || {}).then(function (r) {
      if (r.j && r.j.order) { render(el, m, r.j.order); return; }
      var e = r.j && r.j.error;
      if (e === 'need_profile') { profileStep(el, m, function () { startOrder(el, m, body); }); return; }
      if (e === 'gov' || e === 'city' || e === 'street') { render(el, m, null); msg(el.querySelector('.hqb-msg'), 'العنوان ناقص، اكتب المحافظة والمدينة والشارع.', 'e'); return; }
      render(el, m, null);
      var box = el.querySelector('.hqb-msg');
      msg(box, e === 'owned' ? 'عندك المذكرة بالفعل — افتحها من ركن الطلبة.' : 'حاول بعد لحظة.', 'e');
    }).catch(function () {
      render(el, m, null);
      msg(el.querySelector('.hqb-msg'), 'تعذّر الاتصال، جرّب تاني.', 'e');
    });
  }

  function render(el, m, o) {
    var pay = m.pay || {};
    var price = m.price;

    if (!o || o.status === 'rejected') {
      var me0 = m.me || {};
      el.innerHTML = '<h3>مذكرة المواريث</h3>' +
        '<p>ملف PDF على ورق المكتب، باسمك وكودك، والتحميل بيقفل بعد ٣ مرات.</p>' +
        '<p>الثمن: <b>' + esc(price) + ' جنيهًا</b> (تُضاف قروش مميزة لطلبك عشان نعرف تحويلك).</p>' +
        '<label>الاسم (الأول والأخير)</label><input type="text" class="hqb-name" value="' + esc(me0.name) + '">' +
        '<label>الموبايل</label><input type="text" class="hqb-mob" dir="ltr" value="' + esc(me0.mobile) + '" placeholder="01xxxxxxxxx">' +
        '<label>عليه واتساب؟</label><select class="hqb-wa"><option value="1">أيوه</option><option value="0">لا</option></select>' +
        '<label>الإيميل</label><input type="text" class="hqb-mail" dir="ltr" value="' + esc(me0.email) + '" readonly>' +
        '<label>عايز المذكرة إزاي؟</label><select class="hqb-deliv">' +
        '<option value="pdf">PDF بس</option>' +
        '<option value="pdf_paper">PDF + نسخة ورقية</option></select>' +
        '<div class="hqb-paper" style="display:none">' +
        '<label>المحافظة</label><input type="text" class="hqb-gov" placeholder="مثال: الإسكندرية">' +
        '<label>المدينة / المركز</label><input type="text" class="hqb-city">' +
        '<label>الشارع</label><input type="text" class="hqb-street">' +
        '<label>رقم العمارة</label><input type="text" class="hqb-building" dir="ltr">' +
        '<label>علامة مميزة (اختياري)</label><input type="text" class="hqb-landmark" placeholder="جنب مسجد كذا">' +
        '<label>عدد النسخ الورقية</label><select class="hqb-copies">' +
        '<option value="1">نسخة واحدة</option><option value="2">نسختين</option><option value="3">٣ نسخ</option></select>' +
        '</div>' +
        '<div class="hqb-msg"></div>' +
        '<button type="button" class="hqb-go hqb-start">اطلب المذكرة</button>';

      var deliv = el.querySelector('.hqb-deliv');
      var paper = el.querySelector('.hqb-paper');
      deliv.onchange = function () { paper.style.display = deliv.value === 'pdf_paper' ? '' : 'none'; };
      var startBtn = el.querySelector('.hqb-start');
      var startBox = el.querySelector('.hqb-msg');
      startBtn.onclick = function () {
        var name = el.querySelector('.hqb-name').value.replace(/\s+/g, ' ').trim();
        var mob = el.querySelector('.hqb-mob').value.replace(/[^0-9+]/g, '');
        if (name.split(' ').length < 2 || name.length < 5) { msg(startBox, 'اكتب اسمك الأول والأخير.', 'e'); return; }
        if (!/^\+?[0-9]{8,15}$/.test(mob)) { msg(startBox, 'رقم الموبايل مش مظبوط.', 'e'); return; }
        var paperOn = deliv.value === 'pdf_paper';
        var body = {
          want_paper: paperOn ? '1' : '',
          delivery_choice: deliv.value,
          copies: paperOn ? el.querySelector('.hqb-copies').value : '',
          gov: paperOn ? el.querySelector('.hqb-gov').value.trim() : '',
          city: paperOn ? el.querySelector('.hqb-city').value.trim() : '',
          street: paperOn ? el.querySelector('.hqb-street').value.trim() : '',
          building: paperOn ? el.querySelector('.hqb-building').value.trim() : '',
          landmark: paperOn ? el.querySelector('.hqb-landmark').value.trim() : ''
        };
        if (paperOn) {
          if (!body.gov) { msg(startBox, 'اكتب المحافظة.', 'e'); return; }
          if (!body.city) { msg(startBox, 'اكتب المدينة أو المركز.', 'e'); return; }
          if (!body.street) { msg(startBox, 'اكتب اسم الشارع.', 'e'); return; }
        }
        startBtn.disabled = true;
        msg(startBox, 'لحظة…', 'info');
        api('profile_save', { profile: { name: name, mobile: mob, whatsapp_no: mob, whatsapp: el.querySelector('.hqb-wa').value === '1' } })
          .then(function () { return startOrder(el, m, body); })
          .catch(function () { startBtn.disabled = false; msg(startBox, 'تعذّر الاتصال، جرّب تاني.', 'e'); });
      };
      return;
    }

    if (o.status === 'awaiting') {
      var paperTxt = o.delivery_choice === 'pdf_paper'
        ? '<p class="hqb-small">هتستلم كمان ' + esc(o.copies || 1) + ' نسخة ورقية على العنوان: ' +
          esc([o.ship && o.ship.gov, o.ship && o.ship.city, o.ship && o.ship.street, o.ship && o.ship.building].filter(Boolean).join(' - ')) + '</p>'
        : '<p class="hqb-small">التسليم PDF بس.</p>';
      el.innerHTML = '<h3>خطوة التحويل</h3>' +
        '<p>حوّل <b class="hqb-amt">' + esc(o.amount) + '</b> جنيهًا بالظبط (بنفس القروش) على رقم ' +
        '<b class="hqb-num">' + esc(pay.number || '') + '</b>' + (pay.methods && pay.methods.length ? ' (' + esc(pay.methods.join(' أو ')) + ')' : '') + '.</p>' +
        paperTxt +
        '<p class="hqb-small">المبلغ مميز لطلبك، ما تغيّرهوش. بعد التحويل ارفع لقطة الشاشة واكتب رقم العملية.</p>' +
        '<label>لقطة شاشة التحويل (مطلوبة)</label><input type="file" class="hqb-file" accept="image/*">' +
        '<div class="hqb-proof"></div>' +
        '<label>رقم العملية (المرجع)</label><input type="text" class="hqb-txn" dir="ltr">' +
        '<label>المبلغ اللي حوّلته</label><input type="text" class="hqb-paid" dir="ltr" value="' + esc(o.amount) + '">' +
        '<div class="hqb-msg"></div>' +
        '<button type="button" class="hqb-go hqb-sub" disabled>إرسال وإتمام الطلب</button>';

      var box = el.querySelector('.hqb-msg');
      var proofBox = el.querySelector('.hqb-proof');
      var subBtn = el.querySelector('.hqb-sub');
      var proofUrl = '';
      function gate() {
        var t = el.querySelector('.hqb-txn').value.replace(/\s+/g, '');
        subBtn.disabled = !(proofUrl && t.length >= 6);
      }
      el.querySelector('.hqb-txn').oninput = gate;

      el.querySelector('.hqb-file').onchange = function () {
        var f = this.files && this.files[0];
        if (!f) return;
        if (f.size > 6e6) { msg(box, 'الصورة أكبر من ٦ ميجا.', 'e'); return; }
        proofUrl = '';
        gate();
        msg(box, 'بنرفع الصورة…', 'info');
        var ext = (f.type.split('/')[1] || 'jpg').replace(/[^a-z0-9]/g, '');
        import('https://esm.sh/@vercel/blob@1.0.2/client').then(function (mod) {
          return mod.upload('pay-' + o.id + '.' + ext, f, {
            access: 'public', handleUploadUrl: '/api/upload', clientPayload: 'S:' + token()
          });
        }).then(function (b) {
          proofUrl = b.url;
          proofBox.innerHTML = '<div class="hqb-attached" style="display:flex;align-items:center;gap:10px;border:1px solid #bfe3cb;background:#eaf7ee;border-radius:10px;padding:8px 10px;margin-top:8px">' +
            '<img src="' + esc(b.url) + '" alt="" style="width:46px;height:46px;object-fit:cover;border-radius:6px">' +
            '<span style="font-size:.85rem;color:#1d6b39;font-weight:700">تم إرفاق لقطة التحويل</span></div>';
          msg(box, 'الصورة اترفعت. اكتب رقم العملية وبعدها ابعت.', 'ok');
          gate();
        }).catch(function () { msg(box, 'تعذّر رفع الصورة، جرّب تاني.', 'e'); });
      };

      subBtn.onclick = function () {
        var btn = this;
        if (!proofUrl) { msg(box, 'لازم ترفع لقطة التحويل الأول.', 'e'); return; }
        btn.disabled = true;
        msg(box, 'بنبعت…', 'info');
        api('order_paid', {
          order: o.id,
          txn: el.querySelector('.hqb-txn').value,
          paid_amount: el.querySelector('.hqb-paid').value,
          shot: proofUrl
        }).then(function (r) {
          if (r.j && r.j.ok) { render(el, m, r.j.order); return; }
          btn.disabled = false;
          var map = {
            txn: 'رقم العملية مش صحيح.',
            amount_mismatch: 'المبلغ مش مطابق للمبلغ المطلوب بالقروش.',
            expired: 'انتهت مهلة الطلب، ابدأ طلب جديد.',
            shot: 'الصورة مش صالحة.',
            txn_used: 'رقم العملية ده مستخدم قبل كده.'
          };
          msg(box, map[r.j && r.j.error] || 'تعذّر الإرسال، جرّب تاني.', 'e');
        }).catch(function () { btn.disabled = false; msg(box, 'تعذّر الإرسال، جرّب تاني.', 'e'); });
      };
      return;
    }

    var done = o.status === 'approved';
    el.innerHTML = '<h3>التحميل</h3>' +
      '<div class="hqb-msg ok">' + (done ? 'تم اعتماد الدفع. المذكرة جاهزة.' : 'استلمنا بيانات الدفع والتحميل متاح الآن. المكتب بيراجع وصول المبلغ.') + '</div>' +
      '<p>روابط التحميل المتبقية: <b>' + esc(o.dl_left) + '</b> — كل رابط يشتغل مرة واحدة ولمدة ١٥ دقيقة، والنسخة تحمل اسمك.</p>' +
      '<button type="button" class="hqb-dl"' + (o.dl_left < 1 ? ' disabled' : '') + '>تحميل المذكرة</button>' +
      '<div class="hqb-msg"></div>';
    var dl = el.querySelector('.hqb-dl');
    var box2 = el.querySelector('.hqb-msg:last-of-type');
    if (dl) dl.onclick = function () {
      dl.disabled = true;
      api('download', { order: o.id }).then(function (r) {
        if (r.j && r.j.url) { location.href = r.j.url; return; }
        dl.disabled = false;
        msg(box2, 'مفيش روابط متبقية، كلّم المكتب على واتساب.', 'e');
      }).catch(function () { dl.disabled = false; msg(box2, 'تعذّر التحميل، جرّب تاني.', 'e'); });
    };
  }

  window.HQ_BUY = { mount: mount };
})();
