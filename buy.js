/* شراء مذكرة المواريث — خطوتين قصيرتين في نفس الصفحة:
   ١) بياناتك (الاسم، الموبايل، واتساب، المحافظة، المدينة) + اختيار نسخة ورقية لو عايز.
   ٢) الدفع: المبلغ بالقروش، رقم التحويل، وخانة رفع إثبات التحويل واضحة، وبعدها رقم العملية.
   العنوان التفصيلي وعدد النسخ بيظهروا بس لو اختار نسخة ورقية. */
(function () {
  var KEY = 'sb-vjzhmbdkrsanzmedremg-auth-token';
  var CSS =
    '.hqb{font-family:Cairo,Tahoma,sans-serif;direction:rtl;max-width:760px;margin:18px auto;background:#fff;border:1px solid #e6d7bd;border-top:4px solid #b59461;border-radius:16px;padding:20px 18px}' +
    '.hqb h3{margin:0 0 4px;color:#0f2a47;font-size:1.1rem;text-align:center}' +
    '.hqb .hqb-step{text-align:center;font-size:.78rem;color:#b59461;font-weight:700;margin:0 0 12px}' +
    '.hqb p{margin:0 0 10px;line-height:1.9;color:#4b5b6b;font-size:.93rem}' +
    '.hqb .hqb-small{font-size:.84rem;color:#6b7683}' +
    '.hqb .hqb-amt{display:inline-block;direction:ltr;font-weight:800;font-size:1.15rem;color:#0f2a47;background:#f6efe2;border-radius:8px;padding:4px 12px}' +
    '.hqb .hqb-num{display:inline-block;direction:ltr;font-weight:800;font-size:1.1rem;color:#0f2a47}' +
    '.hqb button{border:0;border-radius:11px;background:#b59461;color:#fff;padding:12px 24px;font:700 1rem Cairo,Tahoma,sans-serif;cursor:pointer;margin-top:6px}' +
    '.hqb button[disabled]{opacity:.55;cursor:default}' +
    '.hqb button.hqb-go{background:#0f2a47;width:100%;margin-top:14px;padding:14px}' +
    '.hqb label{display:block;font-size:.85rem;color:#44505c;margin:12px 0 5px;font-weight:700}' +
    '.hqb input[type=text],.hqb select{width:100%;padding:11px 12px;border:1px solid #dfe3e8;border-radius:10px;font:inherit;background:#fbfcfd}' +
    '.hqb .hqb-two{display:flex;gap:10px}.hqb .hqb-two>div{flex:1}' +
    '.hqb .hqb-drop{border:2px dashed #b59461;background:#fdf9f2;border-radius:12px;padding:18px 12px;text-align:center;cursor:pointer;margin-top:6px}' +
    '.hqb .hqb-drop.on{border-color:#2f8f4e;background:#f1faf3}' +
    '.hqb .hqb-drop .ic{font-size:1.7rem;line-height:1}' +
    '.hqb .hqb-drop b{display:block;color:#0f2a47;margin:6px 0 2px;font-size:.95rem}' +
    '.hqb .hqb-drop span{font-size:.8rem;color:#6b7683}' +
    '.hqb .hqb-drop input{display:none}' +
    '.hqb .hqb-attached{display:flex;align-items:center;gap:10px;border:1px solid #bfe3cb;background:#eaf7ee;border-radius:10px;padding:8px 10px;margin-top:8px}' +
    '.hqb .hqb-attached img{width:52px;height:52px;object-fit:cover;border-radius:6px}' +
    '.hqb .hqb-msg{margin-top:10px;font-size:.87rem;line-height:1.8;padding:9px 11px;border-radius:9px;display:none}' +
    '.hqb .hqb-msg.e{display:block;background:#fdecec;color:#a32222;border:1px solid #f3c6c6}' +
    '.hqb .hqb-msg.ok{display:block;background:#eaf7ee;color:#1d6b39;border:1px solid #bfe3cb}' +
    '.hqb .hqb-msg.info{display:block;background:#f4f6f8;color:#44505c;border:1px solid #e2e7ec}';

  function style() {
    try { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); } catch (e) {}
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
    // كل رسالة للطالب بتيجي كبطاقة عائمة زي بطاقة الدفع.
    if (window.HQ && window.HQ.card) { window.HQ.card({ kind: kind === 'e' ? 'err' : '', lines: [text] }); return; }
    if (!box) return;
    box.className = 'hqb-msg ' + (kind || '');
    box.textContent = text;
  }
  function setVal(el, v) {
    try {
      var d = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value');
      d.set.call(el, v);
    } catch (e) { el.value = v; }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function mount(el) {
    if (!el) return;
    style();
    el.className = 'hqb';
    el.innerHTML = '<p class="hqb-small" style="text-align:center">جاري التحميل…</p>';

    if (!token()) {
      el.innerHTML = '<h3>اطلب المذكرة</h3><p>سجّل دخولك الأول وهتكمل الطلب من هنا على طول.</p>' +
        '<button type="button" class="hqb-login">سجّل دخولك</button>';
      var b0 = el.querySelector('.hqb-login');
      if (b0) b0.onclick = function () { if (window.HQ_GATE_OPEN) window.HQ_GATE_OPEN(); else location.reload(); };
      return;
    }

    api('me').then(function (r) {
      if (r.s === 401 || !r.j || !r.j.me) {
        el.innerHTML = '<h3>اطلب المذكرة</h3><p>محتاج تسجّل دخولك تاني عشان تكمل.</p><button type="button" class="hqb-login">سجّل دخولك</button>';
        var b1 = el.querySelector('.hqb-login');
        if (b1) b1.onclick = function () { location.reload(); };
        return;
      }
      var m = r.j;
      var order = (m.orders || [])[0] || null;
      render(el, m, order);
      if (location.hash === '#buyBox') setTimeout(function () { try { el.scrollIntoView({ block: 'start' }); } catch (e) {} }, 200);
    }).catch(function () {
      el.innerHTML = '<h3>اطلب المذكرة</h3><p>حصلت مشكلة في الاتصال. حدّث الصفحة وجرّب تاني.</p>';
    });
  }

  /* ---------------- الخطوة ١: بياناتك ---------------- */
  function step1(el, m) {
    var me = m.me || {};
    var hint = m.ship_hint || {};
    var paper = me.want_paper ? true : false;
    el.innerHTML = '<h3>مذكرة المواريث</h3><p class="hqb-step">خطوة ١ من ٢ — بياناتك</p>' +
      '<label>الاسم (الأول والأخير)</label><input type="text" class="hqb-name" value="' + esc(me.name) + '">' +
      '<div class="hqb-two"><div><label>الموبايل</label><input type="text" class="hqb-mob" dir="ltr" value="' + esc(me.mobile) + '" placeholder="01xxxxxxxxx"></div>' +
      '<div><label>رقم الواتساب (لازم)</label><input type="text" class="hqb-wan" dir="ltr" value="' + esc(me.whatsapp_no || me.mobile) + '" placeholder="01xxxxxxxxx"></div></div>' +
      '<div class="hqb-two"><div><label>المحافظة</label><input type="text" class="hqb-gov" value="' + esc(hint.gov) + '" placeholder="الإسكندرية"></div>' +
      '<div><label>المدينة / المركز</label><input type="text" class="hqb-city" value="' + esc(hint.city) + '" placeholder="سموحة"></div></div>' +
      '<label>عايز نسخة ورقية كمان؟</label><select class="hqb-deliv"><option value="pdf">لأ، PDF بس</option><option value="pdf_paper">أيوه، PDF + نسخة ورقية</option></select>' +
      '<div class="hqb-paper" style="display:none">' +
      '<label>الشارع</label><input type="text" class="hqb-street">' +
      '<div class="hqb-two"><div><label>رقم العمارة</label><input type="text" class="hqb-building" dir="ltr"></div>' +
      '<div><label>عدد النسخ</label><select class="hqb-copies"><option value="1">نسخة</option><option value="2">نسختين</option><option value="3">٣ نسخ</option></select></div></div>' +
      '<label>علامة مميزة (اختياري)</label><input type="text" class="hqb-landmark" placeholder="جنب مسجد كذا">' +
      '</div>' +
      '<div class="hqb-msg"></div>' +
      '<button type="button" class="hqb-go hqb-start">التالي: الدفع</button>';

    var deliv = el.querySelector('.hqb-deliv');
    var paperBox = el.querySelector('.hqb-paper');
    deliv.onchange = function () { paperBox.style.display = deliv.value === 'pdf_paper' ? '' : 'none'; };
    if (paper) { deliv.value = 'pdf_paper'; paperBox.style.display = ''; }

    var box = el.querySelector('.hqb-msg');
    el.querySelector('.hqb-start').onclick = function () {
      var btn = this;
      var name = el.querySelector('.hqb-name').value.replace(/\s+/g, ' ').trim();
      var mob = el.querySelector('.hqb-mob').value.replace(/[^0-9+]/g, '');
      var wan = el.querySelector('.hqb-wan').value.replace(/[^0-9+]/g, '');
      var gov = el.querySelector('.hqb-gov').value.trim();
      var city = el.querySelector('.hqb-city').value.trim();
      var paperOn = deliv.value === 'pdf_paper';
      if (name.split(' ').length < 2 || name.length < 5) { msg(box, 'اكتب اسمك الأول والأخير.', 'e'); return; }
      if (!/^\+?[0-9]{8,15}$/.test(mob)) { msg(box, 'رقم الموبايل مش مظبوط.', 'e'); return; }
      if (!/^\+?[0-9]{8,15}$/.test(wan)) { msg(box, 'رقم الواتساب لازم ويكون مظبوط — ده الرقم اللي المكتب هيكلمك عليه.', 'e'); return; }
      if (!gov) { msg(box, 'اكتب المحافظة.', 'e'); return; }
      if (!city) { msg(box, 'اكتب المدينة أو المركز.', 'e'); return; }
      var street = el.querySelector('.hqb-street').value.trim();
      if (paperOn && !street) { msg(box, 'اكتب اسم الشارع عشان النسخة الورقية.', 'e'); return; }
      btn.disabled = true;
      msg(box, 'لحظة…', 'info');
      api('profile_save', { profile: { name: name, mobile: mob, whatsapp_no: wan, whatsapp: true } })
        .then(function () {
          return api('order_start', {
            want_paper: paperOn ? '1' : '',
            delivery_choice: paperOn ? 'pdf_paper' : 'pdf',
            copies: paperOn ? el.querySelector('.hqb-copies').value : '',
            gov: gov, city: city,
            street: paperOn ? street : '',
            building: paperOn ? el.querySelector('.hqb-building').value.trim() : '',
            landmark: paperOn ? el.querySelector('.hqb-landmark').value.trim() : ''
          });
        })
        .then(function (r) {
          if (r.j && r.j.order) { render(el, m, r.j.order); return; }
          btn.disabled = false;
          var e = r.j && r.j.error;
          if (e === 'need_profile') { msg(box, 'كمّل بياناتك من ركن الطلبة الأول.', 'e'); return; }
          if (e === 'owned') { msg(box, 'عندك المذكرة بالفعل — افتحها من «مذكراتي».', 'e'); return; }
          msg(box, 'حاول بعد لحظة.', 'e');
        })
        .catch(function () { btn.disabled = false; msg(box, 'تعذّر الاتصال، جرّب تاني.', 'e'); });
    };
  }

  /* ---------------- الخطوة ٢: الدفع والإثبات ---------------- */
  function step2(el, m, o) {
    var pay = m.pay || {};
    var paperTxt = o.delivery_choice === 'pdf_paper'
      ? '<p class="hqb-small">وكمان ' + esc(o.copies || 1) + ' نسخة ورقية على: ' +
        esc([o.ship && o.ship.gov, o.ship && o.ship.city, o.ship && o.ship.street, o.ship && o.ship.building].filter(Boolean).join(' - ')) + '</p>'
      : '<p class="hqb-small">التسليم PDF بس.</p>';
    el.innerHTML = '<h3>الدفع</h3><p class="hqb-step">خطوة ٢ من ٢ — حوّل وارفع الإثبات</p>' +
      '<p>حوّل <b class="hqb-amt">' + esc(o.amount) + '</b> جنيه على رقم <b class="hqb-num">' + esc(pay.number || '') + '</b>' +
      (pay.methods && pay.methods.length ? '<span class="hqb-small"> (' + esc(pay.methods.join(' أو ')) + ')</span>' : '') + '</p>' +
      '<p class="hqb-small">حوّل <b>' + esc(o.amount) + '</b> بالقروش بالظبط — القروش دي اللي بتعرّفنا تحويلك.</p>' +
      paperTxt +
      '<label>ارفع لقطة التحويل (مطلوبة)</label>' +
      '<div class="hqb-drop"><div class="ic">📷</div><b>دوس هنا واختار صورة لقطة التحويل</b><span>صورة من تطبيق البنك أو المحفظة</span>' +
      '<input type="file" class="hqb-file" accept="image/*"></div>' +
      '<div class="hqb-proof"></div>' +
      '<label>رقم العملية (المرجع)</label><input type="text" class="hqb-txn" dir="ltr" placeholder="من رسالة التحويل">' +
      '<div class="hqb-msg"></div>' +
      '<button type="button" class="hqb-go hqb-sub" disabled>ابعت الطلب</button>';

    var box = el.querySelector('.hqb-msg');
    var drop = el.querySelector('.hqb-drop');
    var proofBox = el.querySelector('.hqb-proof');
    var subBtn = el.querySelector('.hqb-sub');
    var proofUrl = '';
    function gate() {
      var t = el.querySelector('.hqb-txn').value.replace(/\s+/g, '');
      subBtn.disabled = !(proofUrl && t.length >= 6);
    }
    el.querySelector('.hqb-txn').oninput = gate;
    drop.onclick = function () { el.querySelector('.hqb-file').click(); };

    el.querySelector('.hqb-file').onchange = function () {
      var f = this.files && this.files[0];
      if (!f) return;
      if (f.size > 6e6) { msg(box, 'الصورة أكبر من ٦ ميجا.', 'e'); return; }
      proofUrl = '';
      gate();
      msg(box, 'بنرفع الصورة…', 'info');
      var ext = (f.type.split('/')[1] || 'jpg').replace(/[^a-z0-9]/g, '');
      import('https://esm.sh/@vercel/blob@1.0.2/client').then(function (mod) {
        return mod.upload('pay-' + o.id + '.' + ext, f, { access: 'public', handleUploadUrl: '/api/upload', clientPayload: 'S:' + token() });
      }).then(function (b) {
        proofUrl = b.url;
        drop.className = 'hqb-drop on';
        proofBox.innerHTML = '<div class="hqb-attached"><img src="' + esc(b.url) + '" alt=""><div><b style="color:#1d6b39">تم إرفاق لقطة التحويل</b><div class="hqb-small">لو غلطت، اضغط الخانة فوق واختار صورة تانية.</div></div></div>';
        msg(box, 'تمام. اكتب رقم العملية وبعدها ابعت الطلب.', 'ok');
        gate();
      }).catch(function () { msg(box, 'تعذّر رفع الصورة، جرّب تاني.', 'e'); });
    };

    subBtn.onclick = function () {
      var btn = this;
      if (!proofUrl) { msg(box, 'لازم ترفع لقطة التحويل الأول.', 'e'); return; }
      btn.disabled = true;
      msg(box, 'بنبعت…', 'info');
      api('order_paid', { order: o.id, txn: el.querySelector('.hqb-txn').value, paid_amount: o.amount, shot: proofUrl })
        .then(function (r) {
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
        })
        .catch(function () { btn.disabled = false; msg(box, 'تعذّر الإرسال، جرّب تاني.', 'e'); });
    };
  }

  function render(el, m, o) {
    if (!o || o.status === 'rejected') { step1(el, m); return; }
    if (o.status === 'awaiting') { step2(el, m, o); return; }

    var done = o.status === 'approved';
    var paperLine = o.delivery_choice === 'pdf_paper'
      ? '<p class="hqb-small">' + (o.paper_status === 'delivered'
          ? 'النسخة الورقية اتسلّمت.'
          : 'النسخة الورقية (' + esc(o.copies || 1) + ') هتتسلّم على العنوان اللي كتبته، والمكتب هيتواصل معاك.') + '</p>'
      : '';
    var okLine = done ? 'تم اعتماد الدفع. المذكرة جاهزة.' : 'استلمنا بيانات الدفع والتحميل متاح الآن. المكتب بيراجع وصول المبلغ.';
    if (window.HQ && window.HQ.card) window.HQ.card({ title: okLine });
    el.innerHTML = '<h3>التحميل</h3>' +
      paperLine +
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
