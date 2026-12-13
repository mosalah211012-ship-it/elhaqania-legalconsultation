/* الحقانية: طبقة مشتركة لكل الصفحات: لغة حسب البلد، حجز الاستشارة، أزرار التواصل، التذييل، تعديلات الأدمن، الشهادات */
(function () {
  'use strict';
  // رجوع تسجيل الدخول (فيسبوك/جوجل): لو رجع لأي صفحة غير صفحة المواريث، حوّله لها مع بيانات الدخول
  try { var _h = location.hash || '', _q = location.search || '', _p = location.pathname.replace(/\.html$/, '');
    if (_p !== '/inheritance' && _p !== '/calculator' && _p !== '/students' && (/access_token=|error_description=|error_code=/.test(_h) || /[?&](code|error_description)=/.test(_q)) && !/control-7f3k9/.test(_p)) location.replace('/inheritance' + _q + _h); } catch (e) {}
  var WA = '201554797398', TEL = '+201554797398', MAIL = 'legalelhaqania@gmail.com';
  var GA_ID = 'G-RZW8N3VJGM';
  var CFG = null;

  function lang() { try { if (typeof currentLang !== 'undefined' && currentLang) return currentLang; } catch (e) {} try { return localStorage.getItem('siteLang') || 'ar'; } catch (e) { return 'ar'; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function devId() {
    var d = ''; try { d = localStorage.getItem('hq_dev') || ''; } catch (e) {}
    if (!d) { var m = document.cookie.match(/(?:^|; )hq_dev=([^;]+)/); if (m) d = m[1]; }
    if (!d) d = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
    try { localStorage.setItem('hq_dev', d); } catch (e) {}
    document.cookie = 'hq_dev=' + d + '; max-age=315360000; path=/; samesite=lax';
    return d;
  }
  window.HQDEV = devId();

  // ---------- Google Analytics (one real tag) ----------
  if (!window.__hqGA) {
    window.__hqGA = 1;
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
  }

  // ---------- text ----------
  var TX = {
    ar: { book: 'حجز استشارة', title: 'حجز استشارة', normal: 'استشارة عادية', urgent: 'استشارة مستعجلة', urgentNote: 'تشمل الاستشارات يوم الجمعة والإجازات الرسمية. الرد خلال ساعة.',
      wa: 'واتساب', call: 'مكالمة', bookWa: 'احجز عبر واتساب', bookCall: 'احجز مكالمة', after: 'بعد الحجز، يصلك على واتساب تفاصيل الدفع وموعد الاستشارة.', close: 'إغلاق', cur: 'جنيه',
      callOnly: 'المكالمات الهاتفية متاحة للمصريين فقط.', phone: 'اتصال', email: 'البريد', addr: 'الإسكندرية، مصر', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', students: 'ركن الطالب',
      waMsgN: 'أريد حجز استشارة عادية', waMsgU: 'أريد حجز استشارة مستعجلة', byWa: 'عبر واتساب', byCall: 'مكالمة', admin: 'إدارة', certs: 'الشهادات', certsSub: 'اضغط على أي شهادة لتكبيرها', order: 'اطلب الخدمة', waOrder: 'أريد طلب خدمة: ' },
    en: { book: 'Book a consultation', title: 'Book a consultation', normal: 'Standard consultation', urgent: 'Urgent consultation', urgentNote: 'Also applies on Fridays and official holidays. Reply within one hour.',
      wa: 'WhatsApp', call: 'Call', bookWa: 'Book on WhatsApp', bookCall: 'Book a call', after: 'After booking, payment details and the appointment time reach you on WhatsApp.', close: 'Close', cur: 'USD',
      callOnly: 'Phone calls are available for clients in Egypt only.', phone: 'Call', email: 'Email', addr: 'Alexandria, Egypt', privacy: 'Privacy Policy', terms: 'Terms of Use', students: 'Students',
      waMsgN: 'I would like to book a standard consultation', waMsgU: 'I would like to book an urgent consultation', byWa: 'on WhatsApp', byCall: 'call', admin: 'Admin', certs: 'Certificates', certsSub: 'Tap any certificate to enlarge', order: 'Request service', waOrder: 'I would like to request a service: ' },
    fr: { book: 'Réserver une consultation', title: 'Réserver une consultation', normal: 'Consultation standard', urgent: 'Consultation urgente', urgentNote: 'S\'applique aussi les vendredis et jours fériés. Réponse sous une heure.',
      wa: 'WhatsApp', call: 'Appel', bookWa: 'Réserver sur WhatsApp', bookCall: 'Réserver un appel', after: 'Après la réservation, les détails de paiement et l\'heure du rendez-vous vous parviennent sur WhatsApp.', close: 'Fermer', cur: 'USD',
      callOnly: 'Les appels téléphoniques sont réservés aux clients en Égypte.', phone: 'Appeler', email: 'E-mail', addr: 'Alexandrie, Égypte', privacy: 'Politique de confidentialité', terms: 'Conditions d\'utilisation', students: 'Espace étudiants',
      waMsgN: 'Je souhaite réserver une consultation standard', waMsgU: 'Je souhaite réserver une consultation urgente', byWa: 'sur WhatsApp', byCall: 'appel', admin: 'Admin', certs: 'Certificats', certsSub: 'Touchez un certificat pour l\'agrandir', order: 'Demander le service', waOrder: 'Je souhaite demander un service : ' }
  };
  function t(k) { return (TX[lang()] || TX.ar)[k]; }
  function nf(n) { return Number(n).toLocaleString('en-US'); }

  var DEF_CERTS = [
    { image: '/assets/certs/cert-1.jpg', ar: 'حاصل على شهادة «مكافحة الفساد المتقدمة: الوقاية من الفساد» (مكتب الأمم المتحدة المعني بالمخدرات والجريمة)', en: 'Holds a certificate in "Advanced Anti-Corruption: Prevention of Corruption" (UN Office on Drugs and Crime)', fr: 'Titulaire d\'un certificat en « Lutte avancée contre la corruption : prévention de la corruption » (Office des Nations Unies contre la drogue et le crime)' },
    { image: '/assets/certs/cert-2.jpg', ar: 'حاصل على شهادة «مقدمة لمكافحة الفساد» (مكتب الأمم المتحدة المعني بالمخدرات والجريمة)', en: 'Holds a certificate in "Introduction to Anti-Corruption" (UN Office on Drugs and Crime)', fr: 'Titulaire d\'un certificat en « Introduction à la lutte contre la corruption » (ONUDC)' },
    { image: '/assets/certs/cert-3.jpg', ar: 'حاصل على شهادة «آلية استعراض تنفيذ اتفاقية الأمم المتحدة لمكافحة الجريمة المنظمة عبر الوطنية والبروتوكولات الملحقة بها» (مكتب الأمم المتحدة المعني بالمخدرات والجريمة)', en: 'Holds a certificate in "Review Mechanism of the UN Convention against Transnational Organized Crime and its Protocols" (UN Office on Drugs and Crime)', fr: 'Titulaire d\'un certificat en « Mécanisme d\'examen de l\'application de la Convention des Nations Unies contre la criminalité transnationale organisée et de ses protocoles » (ONUDC)' },
    { image: '/assets/certs/cert-4.jpg', ar: 'حاصل على شهادة «ما ندافع عنه: أساسيات حقوق الأطفال» (اليونيسف عبر منصة أجورا)', en: 'Holds a certificate in "What We Stand For: Child Rights Basics" (UNICEF through the Agora platform)', fr: 'Titulaire d\'un certificat en « Ce que nous défendons : les bases des droits de l\'enfant » (UNICEF via la plateforme Agora)' },
    { image: '/assets/certs/cert-5.jpg', ar: 'حاصل على شهادة «مقدمة لحقوق الإنسان» (منظمة العفو الدولية، أكاديمية حقوق الإنسان، ١٠ ساعات تعلّم ذاتي)', en: 'Holds a certificate in "Introduction to Human Rights" (Amnesty International Human Rights Academy, 10 hours, self-paced)', fr: 'Titulaire d\'un certificat en « Introduction aux droits humains » (Amnesty International, Académie des droits humains, 10 heures, apprentissage autonome)' }
  ];

  // ---------- styles ----------
  var css = document.createElement('style');
  css.textContent =
    '.hq-bk{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:100000;display:none;align-items:center;justify-content:center;padding:14px;font-family:Cairo,Tahoma,sans-serif}.hq-bk.on{display:flex}' +
    '.hq-bk .box{background:#fff;border-radius:16px;max-width:560px;width:100%;max-height:92vh;overflow:auto;padding:22px;position:relative;color:#222;text-align:center}' +
    '.hq-bk h3{margin:0 0 14px;color:#9c7e4d;font-size:1.3rem}.hq-bk .x{position:absolute;top:10px;left:10px;border:0;background:#dc3545;color:#fff;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:1.1rem}' +
    'html[dir=ltr] .hq-bk .x{left:auto;right:10px}.hq-bk .tabs{display:flex;gap:8px;margin-bottom:14px}.hq-bk .tabs button{flex:1;border:2px solid #b59461;background:#fff;color:#7d6238;padding:10px;border-radius:12px;font:inherit;font-weight:700;cursor:pointer}' +
    '.hq-bk .tabs button.on{background:#b59461;color:#fff}.hq-bk .pr{display:flex;flex-direction:column;gap:10px;margin:8px 0}.hq-bk .opt{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #e2d6bd;border-radius:12px;padding:12px 14px;background:#faf6ec}' +
    '.hq-bk .opt b{font-size:1.15rem;color:#111}.hq-bk .opt a{background:#25d366;color:#fff;text-decoration:none;border-radius:22px;padding:9px 16px;font-weight:700;font-size:.9rem;white-space:nowrap}.hq-bk .opt a.c{background:#111;color:#e8c872}' +
    '.hq-bk .note{font-size:.85rem;color:#666;margin:6px 0}.hq-bk .urg{background:#fff4e0;border:1px solid #f0c36b;border-radius:10px;padding:8px 10px;font-size:.88rem;color:#7a5200;margin:6px 0}' +
    '.hq-call{position:fixed;bottom:25px;width:60px;height:60px;border-radius:50%;background:#111;color:#e8c872;display:flex;align-items:center;justify-content:center;font-size:26px;z-index:9999;text-decoration:none;box-shadow:0 4px 15px rgba(0,0,0,.35)}' +
    '.hq-addr{margin:10px 0 4px;font-size:.95rem;opacity:.9}.hq-flinks{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin:8px 0;font-size:.9rem}.hq-flinks a{color:#e8c872;text-decoration:none}' +
    'body>.hq-adm{position:fixed;bottom:100px;right:14px;z-index:9998;background:#0f2a47;color:#e8c872;border-radius:20px;padding:8px 14px;font:700 .85rem Cairo,Tahoma,sans-serif;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.3)}' +
    /* HQ_ACTIVE_STYLE: one active look on every page, plus phone clearance */
    '.nav-menu a.active{color:#b59461!important;background:#f1f2f4!important;border-radius:8px}'+
    /* HQ_HEADER_FIX: same header metrics everywhere */
    'header .nav-menu{margin:0!important;padding:0!important}'+
    /* HQ_HEADER_TIGHT: الهيدر الأبيض كان بياخد جزء كبير من الشاشة، فبقى أقصر
       من غير ما اللوجو أو المنيو يتقطعوا */
    'header:has(.logo-box){padding:8px 5%!important;min-height:0!important}'+
    'header:has(.logo-box) .logo-box img{height:58px!important;width:58px!important}'+
    'header:has(.logo-box) .logo-text{font-size:1rem!important;line-height:1.25}'+
    'header:has(.logo-box) .logo-sub{font-size:.78rem!important}'+
    'header:has(.logo-box) .nav-menu a{font-size:.82rem!important;padding:6px 9px!important}'+
    '@media(min-width:769px){header:has(.logo-box){min-height:112px}}'+
    '.cross-link-section a{color:#b59461!important;text-decoration:none!important;font-weight:700;border-bottom:1px solid rgba(181,148,97,.45)}'+
    '.cross-link-section a:hover{color:#0f2a47!important}'+
    /* HQ_FLOAT_ONE: on phones a single small WhatsApp button floats; call and
       chat live in the footer, so nothing sits on top of the text */
    '.hq-mobile-actions{display:none}'+
    '@media(max-width:768px){body{padding-bottom:96px!important}.container{padding-bottom:88px!important}.hero-small,.hero{padding-bottom:26px}.hq-edit,.hq-adm{display:none!important}'+
    '.hq-call{display:none!important}'+
    '#hqChatBtn,.hq-chat-btn{display:none!important}'+
    '.whatsapp-float{width:40px!important;height:40px!important;font-size:19px!important;bottom:10px!important;left:10px!important;right:auto!important;box-shadow:0 3px 10px rgba(0,0,0,.18)!important}'+
    '.calculator-section,.year-card,.subject-card,.memo,.card{padding-bottom:18px}'+
    'body{padding-bottom:112px!important}'+
    '#hqChat{bottom:10px!important;left:8px!important;right:8px!important;width:auto!important;max-width:none!important}'+
    '.hq-mobile-actions{display:flex!important;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0 4px}'+
    '.hq-mobile-actions a,.hq-mobile-actions button{display:inline-flex;align-items:center;gap:8px;background:#0f2a47;color:#fff!important;border:0;border-radius:10px;padding:11px 16px;font:700 .9rem Cairo,Tahoma,sans-serif;text-decoration:none;cursor:pointer}'+
    '.hq-mobile-actions .hq-ma-wa{background:#25d366}}'+
    /* HQ_BURGER: phones get a compact header and a tap-to-open menu panel;
       desktop keeps the full nav row untouched */
    '.hq-burger{display:none;width:44px;height:44px;border:1px solid #e2d6bd;border-radius:10px;background:#fff;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0}'+
    '.hq-burger span{display:block;width:22px;height:2px;background:#0f2a47;border-radius:2px;transition:transform .18s,opacity .18s}'+
    '.hq-burger[aria-expanded="true"] span:nth-child(1){transform:translateY(7px) rotate(45deg)}'+
    '.hq-burger[aria-expanded="true"] span:nth-child(2){opacity:0}'+
    '.hq-burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}'+
    '@media(max-width:768px){header{padding:8px 4%!important;min-height:0!important;align-items:center;flex-direction:row!important;justify-content:space-between!important;flex-wrap:nowrap!important;gap:8px!important}'+
    'header:has(.logo-box) .logo-box img{width:46px!important;height:46px!important}'+
    'header:has(.logo-box) .logo-text{font-size:.92rem!important;line-height:1.2}'+
    '.logo-sub{font-size:.72rem!important}'+
    '.hq-burger{display:flex}'+
    '.nav-menu{display:none!important;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:stretch;gap:0;padding:10px 14px 14px;border-bottom:2px solid #b59461;box-shadow:0 16px 30px rgba(0,0,0,.14);max-height:calc(100vh - 122px);overflow-y:auto;z-index:1002;flex-wrap:nowrap;padding-bottom:6px}'+
    'header.hq-nav-open .nav-menu{display:flex!important}'+
    '.nav-menu li{width:100%}'+
    '.nav-menu a{display:block;padding:11px 10px!important;font-size:.93rem;border-bottom:1px solid #f1eee6;border-radius:0!important}'+
    '.nav-menu li:last-child a{border-bottom:0}'+
    'header > .lang-switcher{display:none!important}'+
    '.nav-menu .lang-switcher{display:flex!important;justify-content:center;gap:8px;margin:12px 0 2px}'+
    'body.hq-nav-lock{overflow:hidden}}'+
    '.hq-edit{position:fixed;bottom:150px;right:14px;z-index:9998;background:#c9a64a;color:#111;border:0;border-radius:20px;padding:8px 14px;font:700 .85rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    'body.hq-editing [data-ar]:hover,body.hq-editing img:hover{outline:2px dashed #c0392b;cursor:pointer}' +
    '.hq-certs{max-width:1100px;margin:30px auto;padding:0 16px;font-family:Cairo,Tahoma,sans-serif}.hq-certs h2{text-align:center;color:#9c7e4d;margin-bottom:6px}.hq-certs p.sub{text-align:center;color:#777;font-size:.9rem;margin:0 0 16px}' +
    '.hq-cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.hq-cc{background:#fff;border:1px solid #e2d6bd;border-radius:14px;padding:12px;text-align:center}.hq-cc img{width:100%;height:170px;object-fit:cover;object-position:top;border-radius:8px;cursor:zoom-in;border:1px solid #eee}.hq-cc div{font-size:.88rem;margin-top:8px;line-height:1.6}' +
    '.hq-zoom{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:100001;display:none;align-items:center;justify-content:center;padding:14px}.hq-zoom.on{display:flex}.hq-zoom img{max-width:100%;max-height:100%;border-radius:6px;background:#fff}' +
    '.hq-ed{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:100002;display:flex;align-items:center;justify-content:center;padding:14px}.hq-ed .b{background:#fff;border-radius:12px;padding:16px;max-width:600px;width:100%;max-height:90vh;overflow:auto;font-family:Cairo,Tahoma,sans-serif;direction:rtl}' +
    '.hq-ed textarea{width:100%;min-height:70px;margin:4px 0 10px;padding:8px;border:1px solid #ccc;border-radius:8px;font:inherit;user-select:text}.hq-ed button{border:0;border-radius:8px;padding:8px 16px;font:inherit;cursor:pointer;margin-inline-end:6px}' +
    '.hq-pay-box{background:#fff;border:1px solid #b59461;border-radius:16px;padding:22px 24px;box-shadow:0 6px 24px rgba(15,42,71,.06);font-family:Cairo,Tahoma,sans-serif}' +
    '.hq-pay-box .hq-pay-t{font-weight:800;color:#0f2a47;font-size:1.15rem;margin-bottom:8px}' +
    '.hq-pay-box .hq-pay-fee{font-size:1.15rem;font-weight:800;color:#9c7e4d;margin:2px 0 12px}' +
    '.hq-pay-box .hq-pay-p{color:#31465e;margin:0 0 10px;line-height:1.9}' +
    '.hq-pay-box .hq-pay-ways{color:#6b7a8c;font-size:.9rem;line-height:1.8;margin:0 0 16px}' +
    '.hq-pay-box .hq-pay-form{display:grid;gap:10px;margin:4px 0 6px}' +
    '.hq-pay-box .hq-pay-in{width:100%;padding:12px 14px;border:1px solid #dcd3c0;border-radius:10px;font-family:inherit;font-size:.95rem;background:#fff}' +
    '.hq-pay-box .hq-pay-in:focus{outline:none;border-color:#b59461}' +
    '.hq-pay-box .hq-pay-drop{border:2px dashed #b59461;border-radius:12px;padding:20px 14px;text-align:center;color:#31465e;font-weight:700;cursor:pointer;background:#fffdf7;font-size:.92rem}' +
    '.hq-pay-box .hq-pay-drop.on{border-color:#2f9e44;color:#2f9e44;background:#f4fbf5}' +
    '.hq-pay-box .hq-pay-ok{background:#f4fbf5;border:1px solid #b7e4c7;color:#1b6b34;border-radius:12px;padding:14px 16px;margin:4px 0 14px;line-height:1.8}' +
    '.hq-pay-box .hq-pay-msg{font-size:.85rem;color:#6b7a8c;min-height:18px}' +
    '.hq-pay-box .hq-pay-msg.e{color:#c0392b}' +
    '.hq-pay-box .hq-pay-lab{font-weight:800;color:#0f2a47;margin-top:4px}' +
    '.hq-pay-box .hq-pay-ta{min-height:96px;resize:vertical;line-height:1.7}' +
    '.hq-pay-box .hq-pay-guide{color:#6b7a8c;font-size:.84rem;line-height:1.7;margin:-4px 0 0}' +
    '.hq-pay-box .hq-pay-count{color:#9aa6b2;font-size:.76rem;text-align:left;margin:-6px 0 4px}' +
    '.hq-pay-box .hq-pay-files{margin-top:8px;display:grid;gap:4px}' +
    '.hq-pay-box .hq-pay-f{font-size:.8rem;color:#31465e;background:#fff;border:1px solid #eee7d8;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;gap:8px}' +
    '.hq-pay-box .hq-pay-f b{color:#c0392b;cursor:pointer}' +
    '.hq-pay-box .hq-pay-hint{color:#8a96a3;font-size:.8rem;line-height:1.7}' +
    '.hq-pay-box .hq-pay-btn{display:inline-block;background:#b59461;color:#fff;font-weight:700;padding:12px 26px;border-radius:26px;text-decoration:none;border:0;cursor:pointer;font-family:inherit;font-size:.95rem}' +
    '.hq-pay-box .hq-pay-btn.wa{background:#25d366}' +
    '.hq-pay-box .hq-pay-note{color:#8a96a3;font-size:.8rem;margin:12px 0 0}' +
    '.hq-pay-box .hq-pay-tiers{display:flex;gap:8px;flex-wrap:wrap}' +
    '.hq-pay-box .hq-pay-tiers button{flex:1;min-width:130px;padding:10px 12px;border:1px solid #dcd3c0;background:#fff;border-radius:10px;font-family:inherit;font-size:.88rem;cursor:pointer;color:#31465e}' +
    '.hq-pay-box .hq-pay-tiers button.on{background:#0f2a47;border-color:#0f2a47;color:#fff;font-weight:700}' +
    '.hq-pay-box .hq-pay-urg{background:#fff8e6;border:1px solid #f0d79a;border-radius:10px;padding:8px 12px;font-size:.83rem;color:#7a5c1e;line-height:1.7}' +
    '.hq-pc-fee{font-size:1.35rem;font-weight:800;color:#9c7e4d;text-align:center;margin:6px 0 18px}' +
    '.hq-pc-btns{display:grid;gap:10px;justify-items:center}' +
    '.hq-pc-btn{display:block;width:100%;max-width:320px;text-align:center;text-decoration:none;font-weight:800;font-family:Cairo,Tahoma,sans-serif;font-size:1rem;padding:13px 20px;border-radius:26px;border:0;cursor:pointer}' +
    '.hq-pc-btn.pp{background:#ffc439;color:#111}' +
    '.hq-pc-btn.rm{background:#0f2a47;color:#fff}' +
    '.hq-pc-btn.off{opacity:.45;cursor:default}' +
    '.hq-pc-btn.oc{background:#ff7900;color:#fff}' +
    '.hq-pc-btn.ip{background:#5b2d8e;color:#fff}' +
    '.hq-pay-box .hq-pay-fact{color:#31465e;font-size:.9rem;line-height:1.7;margin:0 0 4px}' +
    '.hq-pc-qr{max-width:190px;width:100%;border:1px solid #eee7d8;border-radius:12px;padding:8px;background:#fff}' +
    '.hq-bk-sep{height:1px;background:#eee7d8;margin:18px 0 16px}' +
    '#hqPayBk.hq-pay-box{border:0;padding:0;box-shadow:none;background:transparent}' +
    '.hq-msg .box{max-width:430px}' +
    '.hq-msg-t{font-weight:800;color:#0f2a47;font-size:1.05rem;margin:6px 0 4px}' +
    '.hq-msg-code{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;flex-wrap:wrap}' +
    '.hq-msg-code b{font-size:1.75rem;letter-spacing:.1em;color:#0f2a47}' +
    '.hq-msg-copy{border:0;background:#0f2a47;color:#fff;font-family:inherit;font-weight:700;font-size:.82rem;padding:8px 18px;border-radius:999px;cursor:pointer}' +
    '.hq-msg-copy.on{background:#1e8e5a}' +
    '.hq-msg-l{font-size:.87rem;color:#5b6b7c;line-height:1.85;margin:6px 0}' +
    '.hq-msg-ok{margin-top:16px;border:0;background:#b59461;color:#fff;font-family:inherit;font-weight:700;padding:11px 28px;border-radius:24px;cursor:pointer}' +
    '.hq-msg.err .hq-msg-t{color:#a32222}' +
    '.hq-pay-state{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0 4px;font-size:.9rem;color:#5b6b7c}' +
    '.hq-pay-state b{font-size:1.25rem;letter-spacing:.1em;color:#0f2a47}' +
    '.hq-ref-lab{margin-top:10px;font-size:.85rem;color:#3f6b4f}' +
    '.hq-ref-code{font-size:1.7rem;font-weight:800;letter-spacing:.12em;color:#0f2a47;margin:4px 0 6px}' +
    '.hq-ref-line{font-size:.82rem;color:#3f6b4f;line-height:1.8}' +
    '.hq-wal{display:none;flex-direction:column;align-items:center;gap:10px;margin:14px 0 2px;padding:16px;border:1px dashed #d8c9a8;border-radius:14px;background:#fffdf7}' +
    '.hq-wal.on{display:flex}' +
    '.hq-wal-n{font-size:1.15rem;font-weight:800;color:#0f2a47;letter-spacing:.03em;direction:ltr}' +
    '.hq-wal-row{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;margin:4px 0}' +
    '.hq-wal-lab{font-size:.85rem;font-weight:700;color:#31465e}' +
    '.hq-wal-c{border:0;background:#0f2a47;color:#fff;font-family:inherit;font-weight:700;font-size:.8rem;padding:7px 16px;border-radius:999px;cursor:pointer}' +
    '.hq-ip-link{background:#5b2d8e;color:#fff;text-decoration:none;padding:10px 22px;border-radius:24px;font-family:inherit;font-weight:800;display:inline-flex;align-items:center;justify-content:center}' +
    '.hq-ip-qr{width:152px;height:152px;object-fit:contain;background:#fff;border:1px solid #eee7d8;border-radius:10px;padding:5px;display:block}' +
    '.hq-ip-help{font-size:.82rem;color:#6b7a8c;line-height:1.7;text-align:center;max-width:360px}' +
    '@media(max-width:600px){.hq-ip-qr{display:none}.hq-wal{padding:12px 8px}.hq-wal-n{font-size:1rem}}' +
    '.hq-rm{display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0 2px}' +
    '.hq-rm img{width:112px;height:112px;object-fit:contain;background:#fff;border:1px solid #eee7d8;border-radius:10px;padding:5px;display:block}' +
    '.hq-rm div{font-size:.78rem;color:#6b7a8c;line-height:1.65;max-width:190px}' +
    '@media(max-width:480px){.hq-rm{gap:10px}.hq-rm img{width:96px;height:96px}.hq-rm div{font-size:.74rem}}' +
    '.hq-aud{display:inline-flex;gap:4px;background:#f1ece1;border-radius:999px;padding:4px;margin:0 0 14px}' +
    '.hq-aud button{border:0;background:transparent;font-family:inherit;font-weight:700;font-size:.88rem;padding:7px 20px;border-radius:999px;color:#6b7a8c;cursor:pointer}' +
    '.hq-aud button.on{background:#0f2a47;color:#fff}' +
    '@media(max-width:480px){.hq-pay-box{padding:18px 16px}.hq-pay-box .hq-pay-btn{display:block;text-align:center}}';
  document.head.appendChild(css);

  // ---------- نافذة الدفع: بطاقة عائمة فيها القيمة وزر PayPal وخيار Remitly ----------
  // القيم دي هي المكان الوحيد اللي بيتغير فيه: لينك PayPal، ولينك Remitly أو صورة QR.
  var PAY_LINKS = {
    // أزرار PayPal للاستشارة الأجنبية: العادية 50 دولار والمستعجلة 100 دولار (اتأكدنا منهم لايف).
    paypal: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=NZ58WNL6JH77A&return=https://wa.me/201554797398',
    paypal_urgent: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=LRPGJFH7KVCBQ&return=https://wa.me/201554797398',
    // Remitly: نفس اللينك زرار وكود QR (الكود اللي المكتب بعته، وصورته في /img/remitly-qr.jpg).
    remitly: 'https://www.remitly.com/pay/mohamedr3914',
    remitly_qr: '/img/remitly-qr.jpg',                 // الأجانب
    // رقم واحد للمصريين: أورنج كاش وإنستاباي، وRemitly بيوصل على نفس المحفظة.
    // مفيش لينك دفع متأكد لأورنج كاش ولا إنستاباي، فالطريق هو الرقم + تعليمات التحويل من التطبيق.
    wallet: '01278683280',
    orange: '', orange_qr: '', instapay: '', instapay_qr: ''   // المصريين
  };

  // ---------- الجمهور: مصري / أجنبي ----------
  // اختيار الزائر بيتحفظ على متصفحه، فبيسأل مرة واحدة وبيفضل بعد تغيير اللغة.
  // الـ IP بيحدد أول وصول بس (خارج مصر → صفحة الأجانب)، وبعد كده اختيار الزائر هو اللي يحكم.
  var AUD_KEY = 'hq_aud';
  function audStored() { try { var v = localStorage.getItem(AUD_KEY); return v === 'eg' || v === 'foreign' ? v : ''; } catch (e) { return ''; } }
  function audSet(v) { try { localStorage.setItem(AUD_KEY, v === 'eg' ? 'eg' : 'foreign'); } catch (e) {} }
  function audDefault() { return (CFG && CFG.country && CFG.country !== 'EG') ? 'foreign' : 'eg'; }
  function audOf(el) {
    var lk = audLock(); if (lk) return lk;
    var st = audStored(); if (st) return st;
    if (el) { var a = el.getAttribute('data-aud'); if (a === 'eg' || a === 'foreign') return a; }
    return audDefault();
  }
  // صفحة بتتكلم عن جمهور واحد بس (صفحة الأجانب) بتقفل الجمهور عليه: مفيش اختيار
  // مصري/أجنبي جواها، والفورم بيحجز للأجانب على طول.
  function audLock() {
    var el = document.getElementById('hqPay') || document.getElementById('hqPayBk');
    var v = el && el.getAttribute('data-aud-lock');
    return (v === 'eg' || v === 'foreign') ? v : '';
  }
  function audSwitch(L, aud) {
    if (audLock()) return '';
    var ar = L === 'ar', fr = L === 'fr';
    var eg = ar ? 'مصري' : fr ? 'Égyptien' : 'Egyptian';
    var fo = ar ? 'أجنبي' : fr ? 'Étranger' : 'Foreign';
    return '<div class="hq-aud" role="group" aria-label="' + esc(ar ? 'الجمهور' : fr ? 'Public' : 'Audience') + '">' +
      '<button type="button" data-aud-set="eg" class="' + (aud === 'eg' ? 'on' : '') + '">' + esc(eg) + '</button>' +
      '<button type="button" data-aud-set="foreign" class="' + (aud === 'foreign' ? 'on' : '') + '">' + esc(fo) + '</button></div>';
  }
  var bk, mode = 'normal';
  // كود آخر طلب: بيتحط في لينك PayPal كـ custom، فيوصل في إيصال المكتب ويتطابق فورًا.
  var LAST_REF = '';
  function prices() { return (CFG && CFG.prices) || { eg: { wa: 300, call: 500, urgent_wa: 450, urgent_call: 750 }, foreign: { wa: 50, urgent: 100 }, urgent_promise_hours: 1 }; }
  function waLink(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  function payCtl(label, link, qr, cls) {
    var h = '';
    if (qr) h += '<img class="hq-pc-qr" src="' + esc(qr) + '" alt="' + esc(label) + ' QR">';
    if (link) h += '<a class="hq-pc-btn ' + cls + '" target="_blank" rel="noopener" href="' + esc(link) + '">' + esc(label) + '</a>';
    else if (!qr) h += '<button type="button" class="hq-pc-btn ' + cls + ' off" disabled>' + esc(label) + '</button>';
    return h;
  }
  function pageAud() { return audOf(document.getElementById('hqPay')); }
  // الكود ده نفس لينك Remitly، مش طريق تاني: الزرار بيفتح اللينك، والكود للّي فاتح من كمبيوتر.
  function remitlyQr(L) {
    if (!PAY_LINKS.remitly_qr) return '';
    var ar = L === 'ar', fr = L === 'fr';
    var lab = ar ? 'امسح الكود' : fr ? 'Scannez le code' : 'Scan the code';
    return '<div class="hq-rm"><a href="' + esc(PAY_LINKS.remitly) + '" target="_blank" rel="noopener">' +
      '<img src="' + esc(PAY_LINKS.remitly_qr) + '" alt="Remitly"></a><div>' + esc(lab) + '</div></div>';
  }
  function renderBook() {
    var L = lang(), ar = L === 'ar', T = payTxt(L, pageAud(), mode), h = '';
    h += '<button class="x" aria-label="' + esc(t('close')) + '">×</button>';
    h += audSwitch(L, pageAud());
    h += '<div class="hq-pc-fee">' + esc(T.fee) + '</div>';
    h += '<div class="hq-pc-btns">';
    if (pageAud() === 'eg') {
      if (PAY_LINKS.wallet) {
        h += '<button type="button" class="hq-pc-btn oc" data-wal="oc">Orange Cash</button>';
        h += '<button type="button" class="hq-pc-btn ip" data-wal="ip">InstaPay</button>';
      } else {
        h += payCtl('Orange Cash', PAY_LINKS.orange, PAY_LINKS.orange_qr, 'oc');
        h += payCtl('InstaPay', PAY_LINKS.instapay, PAY_LINKS.instapay_qr, 'ip');
      }
    } else {
      var ppl = (mode === 'urgent' ? PAY_LINKS.paypal_urgent : PAY_LINKS.paypal) || PAY_LINKS.paypal;
      if (ppl && LAST_REF) ppl += (ppl.indexOf('?') > -1 ? '&' : '?') + 'custom=' + encodeURIComponent(LAST_REF);
      h += payCtl('PayPal', ppl, '', 'pp');
      h += payCtl('Remitly', PAY_LINKS.remitly, '', 'rm');
      h += remitlyQr(L);
    }
    h += '</div>';
    if (pageAud() === 'eg' && PAY_LINKS.wallet) h += '<div class="hq-wal" id="hqWal"></div>';
    bk.querySelector('.box').innerHTML = h;
    bk.querySelector('.box').setAttribute('dir', ar ? 'rtl' : 'ltr');
    bk.querySelector('.x').onclick = closeBook;
    bk.querySelectorAll('[data-aud-set]').forEach(function (b) {
      b.onclick = function () { audSet(b.getAttribute('data-aud-set')); renderAllPay(); renderBook(); };
    });
    bk.querySelectorAll('[data-wal]').forEach(function (b) {
      b.onclick = function () { showWallet(b.getAttribute('data-wal')); };
    });
  }
  // تفاصيل الدفع المحلية للمصريين: لينك إنستا باي الرسمي، QR، وبيانات التحويل مع النسخ.
  function paymentDetails(aud, tier, L) {
    if (aud !== 'eg') return '';
    L = L || lang();
    var ar = L === 'ar', fr = L === 'fr';
    var copy = ar ? 'نسخ' : fr ? 'Copier' : 'Copy';
    var amount = feeLine('eg', tier || 'normal', L);
    var open = ar ? 'افتح InstaPay' : fr ? 'Ouvrir InstaPay' : 'Open InstaPay';
    var accountLabel = ar ? 'عنوان الدفع' : fr ? 'Adresse de paiement' : 'Payment address';
    var walletLabel = ar ? 'رقم محفظة أورنج كاش' : fr ? 'Numéro du portefeuille Orange Cash' : 'Orange Cash wallet number';
    var instruction = ar ? 'اكتب قيمة الاستشارة الظاهرة بالأعلى في تطبيق إنستا باي، وراجع اسم المستفيد قبل التأكيد.'
      : fr ? 'Saisissez dans InstaPay le montant de consultation indiqué ci-dessus et vérifiez le bénéficiaire avant de confirmer.'
      : 'Enter the consultation amount shown above in InstaPay and check the recipient before confirming.';
    return '<a class="hq-ip-link" target="_blank" rel="noopener" href="https://ipn.eg/S/mosalah221995/instapay/7JpKDX">' + esc(open) + '</a>' +
      '<a href="https://ipn.eg/S/mosalah221995/instapay/7JpKDX" target="_blank" rel="noopener" aria-label="InstaPay QR"><img class="hq-ip-qr" src="/img/instapay-qr.png" alt="InstaPay QR code"></a>' +
      '<div class="hq-ip-help">' + esc(instruction) + '<br><strong>' + esc(amount) + '</strong></div>' +
      '<div class="hq-wal-row"><span class="hq-wal-lab">' + esc(accountLabel) + '</span><b class="hq-wal-n">mosalah221995@instapay</b><button type="button" class="hq-wal-c" data-copy="mosalah221995@instapay">' + esc(copy) + ' ' + (ar ? 'عنوان الدفع' : fr ? 'adresse' : 'address') + '</button></div>' +
      '<div class="hq-wal-row"><span class="hq-wal-lab">' + esc(walletLabel) + '</span><b class="hq-wal-n">' + esc(PAY_LINKS.wallet) + '</b><button type="button" class="hq-wal-c" data-copy="' + esc(PAY_LINKS.wallet) + '">' + esc(copy) + ' ' + (ar ? 'الرقم' : fr ? 'numéro' : 'number') + '</button></div>';
  }
  function showWallet(kind) {
    var box = bk && bk.querySelector('#hqWal'); if (!box) return;
    var tier = mode === 'urgent' ? 'urgent' : 'normal';
    box.innerHTML = paymentDetails('eg', tier, lang());
    box.classList.add('on');
    box.querySelectorAll('[data-copy]').forEach(function (cb) {
      cb.onclick = function () { copyText(cb.getAttribute('data-copy'), cb, MSG_LAB[lang()] || MSG_LAB.ar); };
    });
  }
  function openBook(m) {
    if (!bk) { bk = document.createElement('div'); bk.className = 'hq-bk'; bk.innerHTML = '<div class="box"></div>'; bk.addEventListener('click', function (e) { if (e.target === bk) closeBook(); }); document.body.appendChild(bk); }
    mode = m === 'urgent' ? 'urgent' : 'normal'; renderBook(); bk.classList.add('on');
  }
  function closeBook() { if (bk) bk.classList.remove('on'); }
  // ---------- كل رسالة للزائر بتيجي كبطاقة عائمة زي بطاقة الدفع، وأي كود أو رقم جوّاها ليه زرار نسخ ----------
  var MSG_LAB = {
    ar: { code: 'نسخ الكود', num: 'نسخ الرقم', done: 'اتنسخ ✓', close: 'تمام', shut: 'إغلاق' },
    en: { code: 'Copy code', num: 'Copy the number', done: 'Copied ✓', close: 'Done', shut: 'Close' },
    fr: { code: 'Copier le code', num: 'Copier le numéro', done: 'Copié ✓', close: 'OK', shut: 'Fermer' }
  };
  function copyText(txt, btn, lab) {
    var val = String(txt);
    function done() { btn.textContent = lab.done; btn.classList.add('on'); }
    function fb() {
      try {
        var t = document.createElement('textarea'); t.value = val; t.setAttribute('readonly', '');
        t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t);
        t.select(); document.execCommand('copy'); document.body.removeChild(t); done();
      } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).then(done).catch(fb);
    else fb();
  }
  function msgCard(o) {
    o = o || {};
    var L = lang(), lab = MSG_LAB[L] || MSG_LAB.ar, ar = L === 'ar';
    var wrap = document.createElement('div');
    wrap.className = 'hq-bk on hq-msg' + (o.kind === 'err' ? ' err' : '');
    var h = '<div class="box"><button class="x" aria-label="' + esc(lab.shut) + '">×</button>';
    if (o.title) h += '<div class="hq-msg-t">' + esc(o.title) + '</div>';
    if (o.code) {
      h += '<div class="hq-msg-code"><b dir="ltr">' + esc(o.code) + '</b>' +
        '<button type="button" class="hq-msg-copy" data-copy="' + esc(o.code) + '">' + esc(o.copyLabel || lab.code) + '</button></div>';
    }
    (o.lines || []).forEach(function (t) { if (t) h += '<div class="hq-msg-l">' + esc(t) + '</div>'; });
    h += '<button type="button" class="hq-msg-ok">' + esc(o.closeLabel || lab.close) + '</button></div>';
    wrap.innerHTML = h;
    document.body.appendChild(wrap);
    wrap.querySelector('.box').setAttribute('dir', ar ? 'rtl' : 'ltr');
    function shut() {
      wrap.classList.remove('on');
      setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 220);
      if (typeof o.onClose === 'function') o.onClose();
    }
    wrap.querySelector('.x').onclick = shut;
    wrap.querySelector('.hq-msg-ok').onclick = shut;
    wrap.addEventListener('click', function (e) { if (e.target === wrap) shut(); });
    var cb = wrap.querySelector('.hq-msg-copy');
    if (cb) cb.onclick = function () { copyText(cb.getAttribute('data-copy'), cb, lab); };
    return { close: shut };
  }
  window.HQ = window.HQ || {}; window.HQ.book = openBook; window.HQ.card = msgCard; window.HQ.copy = copyText;

  // ---------- نموذج الاستشارة المدفوعة: نفس النموذج على مسار الأجانب وعلى المسار المصري ----------
  // البيانات + الملخص + ملفات (صور/PDF/صوت) → تخزين خاص في Redis، ومفيش لينك عام للملفات.
  var PAY = {};
  var PAY_MAX = 6000;
  function payState(id) {
    if (!PAY[id]) PAY[id] = { id: '', token: '', ref: '', name: '', busy: false, done: false, tier: 'normal', method: '', payer: '', draft: { name: '', phone: '', email: '', summary: '' } };
    return PAY[id];
  }
  // السعر بيتبع القسم اللي الزائر فيه، مش لغة الواجهة: الأجانب بالدولار، المصريين بالجنيه.
  function payFeeN(aud, tier) {
    var P = prices();
    if (aud === 'eg') return tier === 'urgent' ? (P.eg.urgent_wa || 450) : (P.eg.wa || 300);
    return tier === 'urgent' ? (P.foreign.urgent || 100) : (P.foreign.wa || 50);
  }
  function feeLine(aud, tier, L) {
    var n = nf(payFeeN(aud, tier));
    if (aud === 'eg') return L === 'ar' ? 'قيمة الاستشارة ' + n + ' ' + t('cur') + '.' : (L === 'fr' ? 'Frais de consultation : ' + n + ' EGP.' : 'The fee is ' + n + ' EGP.');
    return L === 'ar' ? 'قيمة الاستشارة ' + n + ' دولار.' : (L === 'fr' ? 'Frais de consultation : ' + n + ' USD.' : 'The fee is $' + n + '.');
  }
  // الزرار بيقول النوع بس من غير رقم؛ الرقم بيظهر في البطاقة اللي بتفتح.
  function tierLabel(aud, tier, L) {
    var ar = L === 'ar', fr = L === 'fr', u = tier === 'urgent';
    return ar ? (u ? 'مستعجلة' : 'عادية') : fr ? (u ? 'Urgente' : 'Standard') : (u ? 'Urgent' : 'Standard');
  }
  function payTxt(L, aud, tier) {
    var ar = L === 'ar', fr = L === 'fr', n = payFeeN(aud, tier);
    var fee = feeLine(aud, tier, L);
    return {
      head: ar ? 'الاستشارة مدفوعة' : fr ? 'La consultation est payante' : 'The consultation is paid',
      fee: fee,
      ways: aud === 'eg'
        ? (ar ? 'التحويل على أورنج كاش أو إنستاباي على رقم المكتب اللي في البطاقة، وأول ما توصل قيمة الاستشارة نبدأ فيها.'
          : fr ? 'Le règlement se fait par Orange Cash ou InstaPay sur le numéro du cabinet indiqué dans la carte, et la consultation démarre dès réception des frais.'
          : 'Pay by Orange Cash or InstaPay to the office number in the card, and the consultation starts as soon as the fee arrives.')
        : (ar ? 'يمكن التحويل عبر PayPal، أو Remitly على حساب المكتب، أو Remitly على محفظة أورنج كاش (بيانات المحفظة نرسلها لك على واتساب).'
          : fr ? 'Le règlement se fait par PayPal, par Remitly sur le compte du cabinet, ou par Remitly sur le portefeuille Orange Cash du cabinet (nous envoyons les coordonnées du portefeuille sur WhatsApp).'
          : 'You can pay by PayPal, by Remitly to the office account, or by Remitly to the office Orange Cash wallet (we send the wallet details on WhatsApp).'),
      fact1: ar ? 'الرد بيبدأ بعد وصول قيمة الاستشارة.' : fr ? 'La réponse commence dès réception des frais de consultation.' : 'The reply starts once the consultation fee is received.',
      fact2: ar ? 'بيانات الدفع توصلك على بريدك بعد إرسال الطلب.' : fr ? 'Les coordonnées de paiement vous parviennent par e-mail après l’envoi.' : 'The payment details reach your email after you submit.',
      intro: ar ? 'املأ البيانات دي وارفع اللي معاك من أوراق، والمكتب يراجعها ويوصلك الرد بعد وصول قيمة الاستشارة.'
        : fr ? 'Remplissez ces champs et joignez vos pièces ; le cabinet les examine et vous répond dès réception des frais de consultation.'
        : 'Fill in the fields below and attach what you have; the office reviews it and replies once the consultation fee is received.',
      tierLab: ar ? 'نوع الاستشارة' : fr ? 'Type de consultation' : 'Consultation type',
      methodLab: ar ? 'تقدر تدفع ب' : fr ? 'Vous pouvez payer par' : 'You can pay with',
      payerPaypal: ar ? 'البريد اللي هتحوّل منه على PayPal' : fr ? 'L’e-mail depuis lequel vous paierez sur PayPal' : 'The email you will pay from on PayPal',
      payerWallet: ar ? 'الرقم اللي هتحوّل منه' : fr ? 'Le numéro depuis lequel vous transférerez' : 'The number you will transfer from',
      errPayer: ar ? 'اكتب الحساب اللي هتحوّل منه.' : fr ? 'Indiquez le compte depuis lequel vous transférerez.' : 'Please enter the account you will pay from.',
      refLine: ar ? 'اكتب الكود ده في خانة الملاحظات أو المرجع عند التحويل، وحوّل من نفس الحساب اللي كتبته فوق.' : fr ? 'Indiquez ce code dans le champ note ou référence du virement, et payez depuis le compte indiqué ci-dessus.' : 'Write this code in the note or reference field of the transfer, and pay from the account you entered above.',
      tierN: tierLabel(aud, 'normal', L),
      tierU: tierLabel(aud, 'urgent', L),
      name: ar ? 'الاسم' : fr ? 'Nom' : 'Name',
      phone: ar ? 'رقم الواتساب' : fr ? 'Numéro WhatsApp' : 'WhatsApp number',
      email: ar ? 'البريد الإلكتروني' : fr ? 'E-mail' : 'Email',
      sum: ar ? 'ملخص المشكلة' : fr ? 'Résumé du problème' : 'Summary of the problem',
      guide1: ar ? 'اكتب مشكلتك لحجز الاستشارة' : fr ? 'Écrivez votre problème pour réserver la consultation' : 'Write your problem to book the consultation',
      guide2: ar ? 'خلّيها مختصرة في حدود 6000 حرف.' : fr ? 'Restez dans la limite de 6 000 caractères.' : 'Keep it within 6,000 characters.',
      files: ar ? 'أضف صورًا أو ملفات PDF أو تسجيلًا صوتيًا (حتى ٦ ملفات، ٢.٥ ميجا للملف، ٩ ميجا للطلب).' : fr ? 'Ajoutez des images, des PDF ou un enregistrement audio (6 fichiers maximum, 2,5 Mo par fichier, 9 Mo au total).' : 'Add images, PDFs or an audio recording (up to 6 files, 2.5 MB each, 9 MB in total).',
      drop: ar ? 'اضغط هنا لاختيار الملفات' : fr ? 'Cliquez ici pour choisir les fichiers' : 'Click here to choose the files',
      send: ar ? 'إرسال الطلب' : fr ? 'Envoyer la demande' : 'Send the request',
      sending: ar ? 'جاري الإرسال…' : fr ? 'Envoi en cours…' : 'Sending…',
      ok: ar ? 'وصلنا طلبك وملفاته. المكتب يراجعه ويوصلك الرد بعد وصول قيمة الاستشارة.' : fr ? 'Nous avons reçu votre demande et vos pièces. Le cabinet l’examine et vous répond dès réception des frais.' : 'We have received your request and your files. The office is reviewing it and replies once the consultation fee is received.',
      ref: ar ? 'رقم طلبك' : fr ? 'Votre référence' : 'Your reference',
      wa: ar ? 'تواصل مع المكتب على واتساب' : fr ? 'Contacter le cabinet sur WhatsApp' : 'Contact the office on WhatsApp',
      note: ar ? 'شكرًا لثقتك، ونحن في خدمتك. الاستشارة رأي قانوني في حالتك.' : fr ? 'Merci de votre confiance. La consultation est un avis juridique sur votre situation.' : 'Thank you for your trust. The consultation is legal advice on your situation.',
      errName: ar ? 'اكتب اسمك من فضلك.' : fr ? 'Veuillez indiquer votre nom.' : 'Please enter your name.',
      errPhone: ar ? 'اكتب رقم واتساب صحيح.' : fr ? 'Veuillez indiquer un numéro WhatsApp valide.' : 'Please enter a valid WhatsApp number.',
      errMail: ar ? 'اكتب بريد إلكتروني صحيح.' : fr ? 'Veuillez indiquer un e-mail valide.' : 'Please enter a valid email.',
      errSum: ar ? 'اكتب ملخص من ٢٠ حرف على الأقل.' : fr ? 'Écrivez un résumé d’au moins 20 caractères.' : 'Please write at least 20 characters.',
      errFile: ar ? 'أضف ملف واحد على الأقل.' : fr ? 'Ajoutez au moins un fichier.' : 'Please add at least one file.',
      errUp: ar ? 'الإرسال ماحصلش. جرّب تاني.' : fr ? 'L’envoi a échoué. Réessayez.' : 'The upload did not go through. Please try again.',
      errBig: ar ? 'في ملف أكبر من المسموح (٢.٥ ميجا للملف).' : fr ? 'Un fichier dépasse 2,5 Mo.' : 'One file is larger than 2.5 MB.'
    };
  }
  function waConsult(rec, L) {
    var msg = L === 'ar'
      ? 'السلام عليكم، أنا ' + rec.name + '. أرسلت طلب استشارة على الموقع. رقم الطلب: ' + (rec.ref || rec.id)
      : 'Hello, I am ' + rec.name + '. I submitted a consultation request on the website. Reference: ' + (rec.ref || rec.id);
    return waLink(msg);
  }
  function renderPay(mountId, aud) {
    var box = document.getElementById(mountId);
    if (!box) return;
    aud = audOf(box);
    box.classList.add('hq-pay-box');
    var L = lang(), ar = L === 'ar', st = payState(mountId), T = payTxt(L, aud, st.tier);
    var p = mountId + '_';
    var h = '';
    h += audSwitch(L, aud);
    h += '<div class="hq-pay-t">' + esc(T.head) + '</div>';
    h += '<p class="hq-pay-fee">' + esc(T.fee) + '</p>';
    h += '<p class="hq-pay-fact">' + esc(T.fact1) + '</p>';
    h += '<p class="hq-pay-fact">' + esc(T.fact2) + '</p>';
    h += '<button type="button" class="hq-pay-btn book" id="' + p + 'Book">' + esc(t('book')) + '</button>';
    if (st.done) {
      h += '<div class="hq-pay-state"><span>' + esc(T.ref) + '</span> <b dir="ltr">' + esc(st.ref) + '</b> <button type="button" class="hq-msg-copy" data-copy="' + esc(st.ref) + '">' + esc((MSG_LAB[L] || MSG_LAB.ar).code) + '</button></div>';
    } else {
      h += '<div class="hq-pay-form">';
      {
        h += '<div class="hq-pay-lab">' + esc(T.tierLab) + '</div>';
        h += '<div class="hq-pay-tiers"><button type="button" data-tier="normal" class="' + (st.tier === 'urgent' ? '' : 'on') + '">' + esc(T.tierN) + '</button><button type="button" data-tier="urgent" class="' + (st.tier === 'urgent' ? 'on' : '') + '">' + esc(T.tierU) + '</button></div>';
        var METH = aud === 'eg' ? [['orange', 'Orange Cash'], ['instapay', 'InstaPay']] : [['paypal', 'PayPal'], ['remitly', 'Remitly']];
        if (!st.method || !METH.some(function (m) { return m[0] === st.method; })) st.method = METH[0][0];
        h += '<div class="hq-pay-lab">' + esc(T.methodLab) + '</div>';
        h += '<div class="hq-pay-tiers">' + METH.map(function (m) {
          return '<button type="button" data-method="' + m[0] + '" class="' + (st.method === m[0] ? 'on' : '') + '">' + esc(m[1]) + '</button>';
        }).join('') + '</div>';
        if (aud === 'eg') h += '<div class="hq-wal on" id="' + p + 'PayDetails">' + paymentDetails(aud, st.tier, L) + '</div>';
        h += '<input class="hq-pay-in" id="' + p + 'Payer" autocomplete="off" placeholder="' + esc(st.method === 'paypal' ? T.payerPaypal : T.payerWallet) + '" value="' + esc(st.payer) + '">';
        if (st.tier === 'urgent') h += '<div class="hq-pay-urg">' + esc(t('urgentNote').replace(/ساعة|one hour|une heure/, function (m) { var nn = prices().urgent_promise_hours || 1; return nn === 1 ? m : (ar ? nn + ' ساعات' : nn + ' hours'); })) + '</div>';
      }
      h += '<input class="hq-pay-in" id="' + p + 'Name" placeholder="' + esc(T.name) + '" autocomplete="name" value="' + esc(st.draft.name) + '">';
      h += '<input class="hq-pay-in" id="' + p + 'Phone" placeholder="' + esc(T.phone) + '" inputmode="tel" autocomplete="tel" value="' + esc(st.draft.phone) + '">';
      h += '<input class="hq-pay-in" id="' + p + 'Mail" placeholder="' + esc(T.email) + '" inputmode="email" autocomplete="email" value="' + esc(st.draft.email) + '">';
      h += '<div class="hq-pay-lab">' + esc(T.sum) + '</div>';
      h += '<textarea class="hq-pay-in hq-pay-ta" id="' + p + 'Sum" maxlength="' + PAY_MAX + '" rows="4">' + esc(st.draft.summary) + '</textarea>';
      h += '<div class="hq-pay-guide">' + esc(T.guide1) + '<br>' + esc(T.guide2) + '</div>';
      h += '<div class="hq-pay-count" id="' + p + 'Count" dir="ltr">' + st.draft.summary.length + ' / ' + PAY_MAX + '</div>';
      h += '<input type="text" id="' + p + 'Hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">';
      h += '<div class="hq-pay-drop" id="' + p + 'Drop">📎 ' + esc(T.drop) + '<div class="hq-pay-files" id="' + p + 'Files"></div></div>';
      h += '<div class="hq-pay-hint">' + esc(T.files) + '</div>';
      h += '<input type="file" id="' + p + 'File" multiple accept="image/*,application/pdf,audio/*" style="display:none">';
      h += '<button type="button" class="hq-pay-btn" id="' + p + 'Send">' + esc(T.send) + '</button>';
      h += '<div class="hq-pay-msg" id="' + p + 'Msg"></div>';
      h += '</div>';
    }
    h += '<p class="hq-pay-note">' + esc(T.note) + '</p>';
    box.innerHTML = h;
    box.setAttribute('dir', ar ? 'rtl' : 'ltr');
    if (st.done) return;

    var fileEl = document.getElementById(p + 'File'), drop = document.getElementById(p + 'Drop'),
        listEl = document.getElementById(p + 'Files'), send = document.getElementById(p + 'Send'),
        msg = document.getElementById(p + 'Msg'), nameEl = document.getElementById(p + 'Name'),
        phoneEl = document.getElementById(p + 'Phone'), mailEl = document.getElementById(p + 'Mail'),
        sumEl = document.getElementById(p + 'Sum'), cntEl = document.getElementById(p + 'Count'),
        hpEl = document.getElementById(p + 'Hp'), payerEl = document.getElementById(p + 'Payer');
    var picked = st.files || (st.files = []);
    function drawFiles() {
      listEl.innerHTML = picked.map(function (f, i) {
        return '<div class="hq-pay-f">' + esc(f.name.slice(0, 46)) + ' · ' + Math.round(f.size / 1024) + ' KB <b data-rm="' + i + '">×</b></div>';
      }).join('');
      listEl.querySelectorAll('[data-rm]').forEach(function (b) {
        b.onclick = function (ev) { ev.stopPropagation(); picked.splice(+b.getAttribute('data-rm'), 1); fileEl.value = ''; drawFiles(); };
      });
      drop.classList.toggle('on', picked.length > 0);
    }
    if (picked.length) drawFiles();
    function fail(t) { msgCard({ kind: 'err', lines: [t] }); }
    box.querySelectorAll('.hq-pay-state [data-copy]').forEach(function (b) {
      b.onclick = function () { copyText(b.getAttribute('data-copy'), b, MSG_LAB[L] || MSG_LAB.ar); };
    });
    box.querySelectorAll('[data-method]').forEach(function (b) {
      b.onclick = function () { st.method = b.getAttribute('data-method'); st.payer = ''; renderPay(mountId, aud); };
    });
    box.querySelectorAll('#' + p + 'PayDetails [data-copy]').forEach(function (b) {
      b.onclick = function () { copyText(b.getAttribute('data-copy'), b, MSG_LAB[L] || MSG_LAB.ar); };
    });
    box.querySelectorAll('[data-aud-set]').forEach(function (b) {
      b.onclick = function () {
        audSet(b.getAttribute('data-aud-set'));
        renderAllPay();
        if (bk && bk.classList.contains('on')) renderBook();
      };
    });
    var bookBtn = document.getElementById(p + 'Book');
    if (bookBtn) bookBtn.onclick = function () { openBook(st.tier); };
    box.querySelectorAll('[data-tier]').forEach(function (b) {
      b.onclick = function () {
        st.tier = b.getAttribute('data-tier');
        renderPay(mountId, aud);
        openBook(st.tier);
      };
    });
    if (payerEl) payerEl.oninput = function () { st.payer = payerEl.value; };
    sumEl.oninput = function () { st.draft.summary = sumEl.value; cntEl.textContent = sumEl.value.length + ' / ' + PAY_MAX; };
    nameEl.oninput = function () { st.draft.name = nameEl.value; };
    phoneEl.oninput = function () { st.draft.phone = phoneEl.value; };
    mailEl.oninput = function () { st.draft.email = mailEl.value; };
    drop.onclick = function (e) { if (e.target === drop || e.target === listEl) fileEl.click(); };
    fileEl.onchange = function () {
      var fs = [].slice.call(fileEl.files || []);
      fs.forEach(function (f) { if (picked.length < 6 && !picked.some(function (x) { return x.name === f.name && x.size === f.size; })) picked.push(f); });
      drawFiles();
    };
    function readB64(f) {
      return new Promise(function (res2, rej) {
        var r = new FileReader();
        r.onload = function () { res2(String(r.result).split(',')[1] || ''); };
        r.onerror = rej;
        r.readAsDataURL(f);
      });
    }
    send.onclick = async function () {
      if (st.busy) return;
      var name = String(nameEl.value || '').trim(), phone = String(phoneEl.value || '').trim();
      var mail = String(mailEl.value || '').trim(), summary = String(sumEl.value || '').trim();
      msg.className = 'hq-pay-msg';
      if (name.length < 3) { fail(T.errName); return; }
      if (phone.replace(/\D/g, '').length < 8) { fail(T.errPhone); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { fail(T.errMail); return; }
      if (summary.length < 20) { fail(T.errSum); return; }
      var payer = String((payerEl && payerEl.value) || st.payer || '').trim();
      if (st.method === 'paypal') { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payer)) { fail(T.errPayer); return; } }
      else if (payer.replace(/\D/g, '').length < 9) { fail(T.errPayer); return; }
      if (!picked.length) { fail(T.errFile); return; }
      if (picked.some(function (f) { return f.size > 2.5 * 1024 * 1024; })) { fail(T.errBig); return; }
      st.busy = true; send.disabled = true;
      try {
        var r = await fetch('/api/content?__q=1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'start', name: name, phone: phone, email: mail, summary: summary, lang: L, aud: aud, tier: st.tier, method: st.method, payer: payer, hp: hpEl ? hpEl.value : '' }) });
        var j = await r.json();
        if (!j || !j.token) throw new Error('start');
        for (var i = 0; i < picked.length; i++) {
          send.textContent = T.sending + ' ' + (i + 1) + '/' + picked.length;
          var f = picked[i];
          var b64 = await readB64(f);
          var r2 = await fetch('/api/content?__q=1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'file', id: j.id, token: j.token, name: f.name, mime: f.type || 'application/octet-stream', data: b64 }) });
          var j2 = await r2.json();
          if (!j2 || !j2.ok) throw new Error('file');
        }
        var r3 = await fetch('/api/content?__q=1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'done', id: j.id, token: j.token }) });
        var j3 = await r3.json();
        if (!j3 || !j3.ok) throw new Error('done');
        st.id = j.id; st.token = j.token; st.ref = j.ref || ''; st.name = name; st.done = true; st.busy = false;
        LAST_REF = st.ref || '';
        renderPay(mountId, aud);
        msgCard({ title: T.fee, code: st.ref, lines: [T.refLine] });
      } catch (e) {
        st.busy = false; send.disabled = false; send.textContent = T.send;
        fail(T.errUp);
      }
    };
  }
  function renderAllPay() {
    var a = document.getElementById('hqPay');
    if (a) renderPay('hqPay', a.getAttribute('data-aud'));
    var b = document.getElementById('hqPayBk');
    if (b) renderPay('hqPayBk', b.getAttribute('data-aud'));
  }

  // legacy hooks on old pages now open the single booking window
  window.openModal = function () { openBook('normal'); };
  window.closeModal = function () { closeBook(); };
  window.openPaymentModal = function () { openBook('urgent'); };
  window.closePaymentModal = closeBook;
  window.openServiceModal = function () {};
  window.closeServiceModal = function () {};

  // ---------- contact: call + WhatsApp side by side, footer ----------
  function addFloatCall() {
    var w = document.querySelector('.whatsapp-float');
    if (!w || document.querySelector('.hq-call')) return;
    var cs = getComputedStyle(w), a = document.createElement('a');
    a.className = 'hq-call'; a.href = 'tel:' + TEL; a.setAttribute('aria-label', 'Call'); a.innerHTML = '<i class="fas fa-phone-alt"></i>';
    var side = cs.left !== 'auto' && parseInt(cs.left, 10) < parseInt(cs.right || 9999, 10) ? 'left' : 'right';
    if (cs.right !== 'auto' && cs.left === 'auto') side = 'right';
    a.style[side] = (parseInt(cs[side], 10) + 70) + 'px';
    document.body.appendChild(a);
  }
  function fixFooter() {
    var f = document.querySelector('footer'); if (!f) return;
    var links = f.querySelector('.footer-links');
    if (links && !links.querySelector('.hq-mail')) {
      var mail = document.createElement('a'); mail.className = 'hq-mail'; mail.href = 'mailto:' + MAIL; mail.innerHTML = '<i class="fas fa-envelope"></i> ' + MAIL; links.appendChild(mail);
    }
    var old = f.querySelector('.hq-extra'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'hq-extra';
    d.innerHTML = '<div class="hq-addr"><i class="fas fa-location-dot"></i> ' + esc(t('addr')) + '</div><div class="hq-flinks"><a href="/privacy">' + esc(t('privacy')) + '</a><a href="/terms">' + esc(t('terms')) + '</a></div>';
    if (!f.querySelector('.hq-mobile-actions')) {
      var ar = (typeof lang === 'function' && lang() === 'en');
      var ma = document.createElement('div');
      ma.className = 'hq-mobile-actions';
      ma.innerHTML = '<a href="tel:' + TEL + '"><i class="fas fa-phone-alt"></i> ' + (ar ? 'Call us' : 'اتصل بينا') + '</a>' +
        '<button type="button" class="hq-ma-chat"><i class="fas fa-comment-dots"></i> ' + (ar ? 'Ask the assistant' : 'اسأل المساعد') + '</button>' +
        '<a class="hq-ma-wa" href="https://wa.me/' + String(TEL).replace(/\D/g, '') + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> ' + (ar ? 'WhatsApp' : 'واتساب') + '</a>';
      var chatBtn = ma.querySelector('.hq-ma-chat');
      chatBtn.addEventListener('click', function () {
        var b = document.getElementById('hqChatBtn');
        if (b) b.click();
      });
      f.appendChild(ma);
    }
    var prot = f.querySelector('.protection-notice');
    if (prot) f.insertBefore(d, prot); else f.appendChild(d);
    
  }
  function adminBtn() {
    var on = false, tok = ''; try { on = localStorage.getItem('hq_adm') === '1'; tok = localStorage.getItem('hq_t') || ''; } catch (e) {}
    if (!on || !tok || document.querySelector('.hq-adm')) return;
    fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ action: 'ping' }) }).then(function (r) {
      if (r.status === 401) { try { localStorage.removeItem('hq_t'); localStorage.removeItem('hq_adm'); } catch (e) {} return; }
      if (!r.ok || document.querySelector('.hq-adm')) return;
      var menu = document.querySelector('.nav-menu');
      function item(cls, href, ar, en, fr) { var li = document.createElement('li'); li.className = 'hq-own'; var a = document.createElement('a'); a.className = cls; a.href = href; a.setAttribute('data-ar', ar); a.setAttribute('data-en', en); a.setAttribute('data-fr', fr); a.setAttribute('data-hqk', '__own_' + cls); a.textContent = lang() === 'en' ? en : lang() === 'fr' ? fr : ar; li.appendChild(a); return li; }
      if (menu) {
        menu.appendChild(item('hq-adm', '/control-7f3k9', '⚙ الإعدادات', '⚙ Settings', '⚙ Paramètres'));
        menu.appendChild(item('hq-prev', '/students', '👁 معاينة', '👁 Preview', '👁 Aperçu'));
      } else {
        var a = document.createElement('a'); a.className = 'hq-adm'; a.href = '/control-7f3k9'; a.textContent = '⚙ ' + t('admin'); document.body.appendChild(a);
      }
      var b = document.createElement('button'); b.className = 'hq-edit'; b.textContent = '✏️ تعديل النصوص والصور'; b.onclick = function () { document.body.classList.toggle('hq-editing'); b.textContent = document.body.classList.contains('hq-editing') ? '✔ إنهاء التعديل' : '✏️ تعديل النصوص والصور'; };
      document.body.appendChild(b); wireEditor();
    }).catch(function () {});
  }

  // ---------- admin overrides ----------
  function applyOverrides() {
    var ov = CFG && CFG.ov; if (!ov) return;
    var changed = false;
    document.querySelectorAll('[data-ar]').forEach(function (el) {
      var key = el.getAttribute('data-hqk') || el.getAttribute('data-ar'); el.setAttribute('data-hqk', key);
      var o = ov.t && ov.t[key];
      if (o) { if (o.ar) el.setAttribute('data-ar', o.ar); if (o.en) el.setAttribute('data-en', o.en); if (o.fr) el.setAttribute('data-fr', o.fr); changed = true; }
    });
    document.querySelectorAll('img').forEach(function (im) {
      var key = im.getAttribute('data-hqk') || im.getAttribute('src'); im.setAttribute('data-hqk', key);
      if (ov.i && ov.i[key]) im.src = ov.i[key];
    });
    if (changed && typeof window.setLang === 'function') { try { window.setLang(lang()); } catch (e) {} }
  }
  var edState = null;
  function wireEditor() {
    if (wireEditor.done) return; wireEditor.done = 1;
    document.addEventListener('click', function (e) {
      if (!document.body.classList.contains('hq-editing')) return;
      if (e.target.closest('.hq-edit,.hq-adm,.hq-ed')) return;
      var img = e.target.closest('img'), el = e.target.closest('[data-ar]');
      if (!img && !el) return;
      e.preventDefault(); e.stopPropagation();
      if (img) return editImage(img);
      editText(el);
    }, true);
  }
  function adminApi(body) {
    return fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('hq_t') }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('http_' + r.status); return r.json(); });
  }
  function editText(el) {
    var key = el.getAttribute('data-hqk') || el.getAttribute('data-ar');
    var cur = (CFG.ov.t || {})[key] || { ar: el.getAttribute('data-ar'), en: el.getAttribute('data-en'), fr: el.getAttribute('data-fr') };
    var d = document.createElement('div'); d.className = 'hq-ed';
    d.innerHTML = '<div class="b"><b>تعديل النص</b><br>عربي<textarea id="e_ar"></textarea>English<textarea id="e_en" dir="ltr"></textarea>Français<textarea id="e_fr" dir="ltr"></textarea><button style="background:#1e8e5a;color:#fff" id="e_ok">حفظ</button><button id="e_no">إلغاء</button><button style="background:#c0392b;color:#fff" id="e_rs">رجوع للأصل</button></div>';
    document.body.appendChild(d);
    d.querySelector('#e_ar').value = cur.ar || ''; d.querySelector('#e_en').value = cur.en || ''; d.querySelector('#e_fr').value = cur.fr || '';
    d.querySelector('#e_no').onclick = function () { d.remove(); };
    function save(del) {
      var ov = JSON.parse(JSON.stringify(CFG.ov)); ov.t = ov.t || {}; ov.i = ov.i || {};
      if (del) delete ov.t[key]; else ov.t[key] = { ar: d.querySelector('#e_ar').value, en: d.querySelector('#e_en').value, fr: d.querySelector('#e_fr').value };
      adminApi({ action: 'site_set', ov: ov }).then(function () { CFG.ov = ov; d.remove(); location.reload(); }).catch(function () { alert('فشل الحفظ، سجل دخول الأدمن تاني'); });
    }
    d.querySelector('#e_ok').onclick = function () { save(false); };
    d.querySelector('#e_rs').onclick = function () { save(true); };
  }
  function editImage(img) {
    var key = img.getAttribute('data-hqk') || img.getAttribute('src');
    var url = prompt('رابط الصورة الجديدة (https). اتركه فاضي للرجوع للأصلية:', (CFG.ov.i || {})[key] || '');
    if (url === null) return;
    var ov = JSON.parse(JSON.stringify(CFG.ov)); ov.i = ov.i || {}; ov.t = ov.t || {};
    if (!url) delete ov.i[key]; else if (!/^https:\/\//.test(url)) return alert('لازم الرابط يبدأ بـ https');
    else ov.i[key] = url;
    adminApi({ action: 'site_set', ov: ov }).then(function () { location.reload(); }).catch(function () { alert('فشل الحفظ'); });
  }

  // ---------- certificates (about page) ----------
  var zoom;
  function renderCerts() {
    var box = document.getElementById('hqCerts'); if (!box) return;
    var list = (CFG && CFG.certs && CFG.certs.length) ? CFG.certs : DEF_CERTS, L = lang();
    box.className = 'hq-certs';
    box.innerHTML = '<h2>' + esc(t('certs')) + '</h2><p class="sub">' + esc(t('certsSub')) + '</p><div class="hq-cgrid">' + list.map(function (c, i) {
      var tx = c[L] || c.ar; return '<div class="hq-cc"><img src="' + esc(c.image) + '" alt="' + esc(tx) + '" loading="lazy" data-z="' + i + '"><div>' + esc(tx) + '</div></div>';
    }).join('') + '</div>';
    box.querySelectorAll('img').forEach(function (im) { im.onclick = function () {
      if (document.body.classList.contains('hq-editing')) return;
      if (!zoom) { zoom = document.createElement('div'); zoom.className = 'hq-zoom'; zoom.innerHTML = '<img alt="">'; zoom.onclick = function () { zoom.classList.remove('on'); }; document.body.appendChild(zoom); }
      zoom.querySelector('img').src = im.src; zoom.classList.add('on'); }; });
  }

  // ---------- language by country (first visit only) ----------
  function wrapSetLang() {
    if (typeof window.setLang !== 'function' || window.setLang.__hq) return;
    var orig = window.setLang;
    window.setLang = function (l) { orig.apply(this, arguments); try { localStorage.setItem('hq_lang_set', '1'); } catch (e) {} afterLang(); };
    window.setLang.__hq = 1;
  }
  function afterLang() { renderCerts(); fixFooter(); renderAllPay(); if (bk && bk.classList.contains('on')) renderBook(); var a = document.querySelector('body>.hq-adm'); if (a) a.textContent = '⚙ ' + t('admin'); try { document.dispatchEvent(new CustomEvent('hq:lang', { detail: { lang: lang() } })); } catch (e) {} }

  // ---------- account avatar (students, all pages) ----------
  var ACC_KEY = 'sb-vjzhmbdkrsanzmedremg-auth-token';
  var ACC_URL = 'https://vjzhmbdkrsanzmedremg.supabase.co';
  var ACC_ANON = 'sb_publishable_S7_fqWmzfh-SfpaC5oQ5sg_2JG7Av4D';
  function accToken() {
    try {
      var raw = localStorage.getItem(ACC_KEY);
      if (!raw) return '';
      var j = JSON.parse(raw);
      return (j && (j.access_token || (j.currentSession && j.currentSession.access_token))) || '';
    } catch (e) { return ''; }
  }
  function accStyles() {
    if (document.getElementById('hqAccCss')) return;
    var st = document.createElement('style'); st.id = 'hqAccCss';
    st.textContent = '.hq-acc{position:relative;display:inline-flex;align-items:center;margin-inline-start:8px}.hq-acc-btn{width:44px;height:44px;border-radius:50%;border:2px solid #b59461;background:#b59461;color:#fff;font:inherit;font-weight:700;font-size:1.1rem;cursor:pointer;overflow:hidden;padding:0;display:flex;align-items:center;justify-content:center}.hq-acc-btn img{width:100%;height:100%;object-fit:cover;display:block}.hq-acc-menu{position:absolute;top:52px;inset-inline-end:0;background:#fff;border:1px solid #e3dccb;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.14);min-width:170px;padding:6px;display:none;z-index:1200}.hq-acc.open .hq-acc-menu{display:block}.hq-acc-menu a,.hq-acc-menu button{display:block;width:100%;text-align:start;background:none;border:0;font:inherit;color:#111;padding:10px 12px;border-radius:8px;text-decoration:none;cursor:pointer}.hq-acc-menu a:hover,.hq-acc-menu button:hover{background:#f8f9fa;color:#9c7e4d}';
    document.head.appendChild(st);
  }
  function accountMenu() {
    var tok = accToken();
    var old = document.querySelector('.hq-acc');
    if (!tok) { if (old) old.parentNode.removeChild(old); return; }
    if (old) return;
    fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ action: 'me', dev: window.HQDEV }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.me) return;
        var me = j.me;
        accStyles();
        var header = document.querySelector('header') || document.querySelector('.header');
        if (!header || document.querySelector('.hq-acc')) return;
        var box = document.createElement('div'); box.className = 'hq-acc';
        var initial = (me.name || '').trim().charAt(0) || '؟';
        box.innerHTML = '<button class="hq-acc-btn" type="button" aria-label="الحساب">' +
          (me.photo ? '<img src="' + esc(me.photo) + '" alt="">' : esc(initial)) +
          '</button><div class="hq-acc-menu">' +
          '<a href="/inheritance#student/profile">البروفايل</a>' +
          '<a href="/inheritance#student/memos">مذكراتي</a>' +
          '<button type="button" class="hq-acc-out">تسجيل خروج</button></div>';
        header.appendChild(box);
        box.querySelector('.hq-acc-btn').onclick = function (e) { e.stopPropagation(); box.classList.toggle('open'); };
        document.addEventListener('click', function () { box.classList.remove('open'); });
        box.querySelector('.hq-acc-out').onclick = function () {
          fetch(ACC_URL + '/auth/v1/logout', { method: 'POST', headers: { apikey: ACC_ANON, Authorization: 'Bearer ' + tok } }).catch(function () {}).then(function () {
            try { localStorage.removeItem(ACC_KEY); } catch (e) {}
            location.href = '/';
          });
        };
      }).catch(function () {});
  }
  window.HQAccount = { refresh: function () { var o = document.querySelector('.hq-acc'); if (o) o.parentNode.removeChild(o); accountMenu(); } };

  function mobileNav() {
    var header = document.querySelector('header');
    if (!header) return;
    var menu = header.querySelector('.nav-menu');
    if (!menu) return;
    var burger = header.querySelector('.hq-burger');
    function close() {
      header.classList.remove('hq-nav-open');
      document.body.classList.remove('hq-nav-lock');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    }
    if (!burger) {
      burger = document.createElement('button');
      burger.className = 'hq-burger';
      burger.type = 'button';
      burger.setAttribute('aria-label', 'القائمة');
      burger.setAttribute('aria-expanded', 'false');
      burger.innerHTML = '<span></span><span></span><span></span>';
      header.insertBefore(burger, menu);
      burger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = header.classList.toggle('hq-nav-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('hq-nav-lock', open);
      });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
      document.addEventListener('click', function (e) {
        if (header.classList.contains('hq-nav-open') && !header.contains(e.target)) close();
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    var langBox = header.querySelector('.lang-switcher');
    var mq = window.matchMedia('(max-width: 768px)');
    function place() {
      if (!langBox) return;
      if (mq.matches) {
        if (!menu.contains(langBox)) {
          var li = document.createElement('li');
          li.className = 'hq-lang-li';
          li.appendChild(langBox);
          menu.appendChild(li);
        }
      } else {
        var holder = langBox.closest('.hq-lang-li');
        if (holder) {
          header.appendChild(langBox);
          if (holder.parentNode) holder.parentNode.removeChild(holder);
        }
        close();
      }
    }
    place();
    if (mq.addEventListener) mq.addEventListener('change', place);
    else if (mq.addListener) mq.addListener(place);
  }

  function init() {
    wrapSetLang(); addFloatCall(); fixFooter(); mobileNav(); adminBtn(); renderCerts(); accountMenu();
    // site assistant (free, browser-side): loaded on every page
    try {
      if (!document.querySelector('script[data-hq-chat]')) {
        var cs = document.createElement('script'); cs.src = '/chat.js'; cs.defer = true; cs.setAttribute('data-hq-chat', '1'); document.head.appendChild(cs);
      }
    } catch (e) {}
    // buttons that open the booking window
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hq-book]'); if (b) { e.preventDefault(); openBook(b.getAttribute('data-hq-book')); }
    });
    var dev = window.HQDEV;
    fetch('/api/site?dev=' + encodeURIComponent(dev)).then(function (r) { return r.json(); }).then(function (j) {
      CFG = j; window.HQCFG = j;
      // بيانات الدفع بتيجي من السيرفر (/api/site)، والكود هنا احتياطي لو السيرفر رجّع فاضي.
      if (j.pay) PAY_LINKS.paypal = j.pay;
      if (j.pay_urgent) PAY_LINKS.paypal_urgent = j.pay_urgent;
      if (j.remitly) PAY_LINKS.remitly = j.remitly;
      if (j.wallet) PAY_LINKS.wallet = j.wallet;
      var first = false; try { first = !localStorage.getItem('siteLang') && !localStorage.getItem('hq_lang_set'); } catch (e) {}
      if (first && j.lang && j.lang !== lang() && typeof window.setLang === 'function') { try { window.setLang(j.lang); } catch (e) {} }
      // أول وصول بس: الزائر من بره مصر يبدأ من صفحة الأجانب. بعد ما يختار بنفسه، الاختيار بيلغي الـ IP.
      try {
        var pth = location.pathname.replace(/\.html$/, '');
        if (!audStored() && j.country && j.country !== 'EG' && (pth === '/' || pth === '/index' || pth === '')) { location.replace('/foreigners-services'); return; }
      } catch (e) {}
      applyOverrides(); renderCerts(); renderAllPay();
(function () {
  'use strict';
  // رجوع تسجيل الدخول (فيسبوك/جوجل): لو رجع لأي صفحة غير صفحة المواريث، حوّله لها مع بيانات الدخول
  try { var _h = location.hash || '', _q = location.search || '', _p = location.pathname.replace(/\.html$/, '');
    if (_p !== '/inheritance' && _p !== '/calculator' && _p !== '/students' && (/access_token=|error_description=|error_code=/.test(_h) || /[?&](code|error_description)=/.test(_q)) && !/control-7f3k9/.test(_p)) location.replace('/inheritance' + _q + _h); } catch (e) {}
  var WA = '201554797398', TEL = '+201554797398', MAIL = 'legalelhaqania@gmail.com';
  var GA_ID = 'G-RZW8N3VJGM';
  var CFG = null;

  function lang() { try { if (typeof currentLang !== 'undefined' && currentLang) return currentLang; } catch (e) {} try { return localStorage.getItem('siteLang') || 'ar'; } catch (e) { return 'ar'; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function devId() {
    var d = ''; try { d = localStorage.getItem('hq_dev') || ''; } catch (e) {}
  if (!d) { var m = document.cookie.match(/(?:^|; )hq_dev=([^;]+)/); if (m) d = m[1]; }
    if (!d) d = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
    try { localStorage.setItem('hq_dev', d); } catch (e) {}
    document.cookie = 'hq_dev=' + d + '; max-age=315360000; path=/; samesite=lax';
    return d;
  }
  window.HQDEV = devId();

  // ---------- Google Analytics (one real tag) ----------
  if (!window.__hqGA) {
    window.__hqGA = 1;
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
  }

  // ---------- text ----------
  var TX = {
    ar: { book: 'حجز استشارة', title: 'حجز استشارة', normal: 'استشارة عادية', urgent: 'استشارة مستعجلة', urgentNote: 'تشمل الاستشارات يوم الجمعة والإجازات الرسمية. الرد خلال ساعة.',
      wa: 'واتساب', call: 'مكالمة', bookWa: 'احجز عبر واتساب', bookCall: 'احجز مكالمة', after: 'بعد الحجز، يصلك على واتساب تفاصيل الدفع وموعد الاستشارة.', close: 'إغلاق', cur: 'جنيه',
      callOnly: 'المكالمات الهاتفية متاحة للمصريين فقط.', phone: 'اتصال', email: 'البريد', addr: 'الإسكندرية، مصر', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', students: 'ركن الطالب',
      waMsgN: 'أريد حجز استشارة عادية', waMsgU: 'أريد حجز استشارة مستعجلة', byWa: 'عبر واتساب', byCall: 'مكالمة', admin: 'إدارة', certs: 'الشهادات', certsSub: 'اضغط على أي شهادة لتكبيرها', order: 'اطلب الخدمة', waOrder: 'أريد طلب خدمة: ' },
    en: { book: 'Book a consultation', title: 'Book a consultation', normal: 'Standard consultation', urgent: 'Urgent consultation', urgentNote: 'Also applies on Fridays and official holidays. Reply within one hour.',
      wa: 'WhatsApp', call: 'Call', bookWa: 'Book on WhatsApp', bookCall: 'Book a call', after: 'After booking, payment details and the appointment time reach you on WhatsApp.', close: 'Close', cur: 'USD',
      callOnly: 'Phone calls are available for clients in Egypt only.', phone: 'Call', email: 'Email', addr: 'Alexandria, Egypt', privacy: 'Privacy Policy', terms: 'Terms of Use', students: 'Students',
      waMsgN: 'I would like to book a standard consultation', waMsgU: 'I would like to book an urgent consultation', byWa: 'on WhatsApp', byCall: 'call', admin: 'Admin', certs: 'Certificates', certsSub: 'Tap any certificate to enlarge', order: 'Request service', waOrder: 'I would like to request a service: ' },
    fr: { book: 'Réserver une consultation', title: 'Réserver une consultation', normal: 'Consultation standard', urgent: 'Consultation urgente', urgentNote: 'S\'applique aussi les vendredis et jours fériés. Réponse sous une heure.',
      wa: 'WhatsApp', call: 'Appel', bookWa: 'Réserver sur WhatsApp', bookCall: 'Réserver un appel', after: 'Après la réservation, les détails de paiement et l\'heure du rendez-vous vous parviennent sur WhatsApp.', close: 'Fermer', cur: 'USD',
      callOnly: 'Les appels téléphoniques sont réservés aux clients en Égypte.', phone: 'Appeler', email: 'E-mail', addr: 'Alexandrie, Égypte', privacy: 'Politique de confidentialité', terms: 'Conditions d\'utilisation', students: 'Espace étudiants',
      waMsgN: 'Je souhaite réserver une consultation standard', waMsgU: 'Je souhaite réserver une consultation urgente', byWa: 'sur WhatsApp', byCall: 'appel', admin: 'Admin', certs: 'Certificats', certsSub: 'Touchez un certificat pour l\'agrandir', order: 'Demander le service', waOrder: 'Je souhaite demander un service : ' }
  };
  function t(k) { return (TX[lang()] || TX.ar)[k]; }
  function nf(n) { return Number(n).toLocaleString('en-US'); }

  var DEF_CERTS = [
    { image: '/assets/certs/cert-1.jpg', ar: 'حاصل على شهادة «مكافحة الفساد المتقدمة: الوقاية من الفساد» (مكتب الأمم المتحدة المعني بالمخدرات والجريمة)', en: 'Holds a certificate in "Advanced Anti-Corruption: Prevention of Corruption" (UN Office on Drugs and Crime)', fr: 'Titulaire d\'un certificat en « Lutte avancée contre la corruption : prévention de la corruption » (Office des Nations Unies contre la drogue et le crime)' },
    { image: '/assets/certs/cert-2.jpg', ar: 'حاصل على شهادة «مقدمة لمكافحة الفساد» (مكتب الأمم المتحدة المعني بالمخدرات والجريمة)', en: 'Holds a certificate in "Introduction to Anti-Corruption" (UN Office on Drugs and Crime)', fr: 'Titulaire d\'un certificat en « Introduction à la lutte contre la corruption » (ONUDC)' },
    { image: '/assets/certs/cert-3.jpg', ar: 'حاصل على شهادة «آلية استعراض تنفيذ اتفاقية الأمم المتحدة لمكافحة الجريمة المنظمة عبر الوطنية والبروتوكولات الملحقة بها» (مكتب الأمم المتحدة المعني بالمخدرات والجريمة)', en: 'Holds a certificate in "Review Mechanism of the UN Convention against Transnational Organized Crime and its Protocols" (UN Office on Drugs and Crime)', fr: 'Titulaire d\'un certificat en « Mécanisme d\'examen de l\'application de la Convention des Nations Unies contre la criminalité transnationale organisée et de ses protocoles » (ONUDC)' },
    { image: '/assets/certs/cert-4.jpg', ar: 'حاصل على شهادة «ما ندافع عنه: أساسيات حقوق الأطفال» (اليونيسف عبر منصة أجورا)', en: 'Holds a certificate in "What We Stand For: Child Rights Basics" (UNICEF through the Agora platform)', fr: 'Titulaire d\'un certificat en « Ce que nous défendons : les bases des droits de l\'enfant » (UNICEF via la plateforme Agora)' },
    { image: '/assets/certs/cert-5.jpg', ar: 'حاصل على شهادة «مقدمة لحقوق الإنسان» (منظمة العفو الدولية، أكاديمية حقوق الإنسان، ١٠ ساعات تعلّم ذاتي)', en: 'Holds a certificate in "Introduction to Human Rights" (Amnesty International Human Rights Academy, 10 hours, self-paced)', fr: 'Titulaire d\'un certificat en « Introduction aux droits humains » (Amnesty International, Académie des droits humains, 10 heures, apprentissage autonome)' }
  ];

  // ---------- styles ----------
  var css = document.createElement('style');
  css.textContent =
    '.hq-bk{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:100000;display:none;align-items:center;justify-content:center;padding:14px;font-family:Cairo,Tahoma,sans-serif}.hq-bk.on{display:flex}' +
    '.hq-bk .box{background:#fff;border-radius:16px;max-width:560px;width:100%;max-height:92vh;overflow:auto;padding:22px;position:relative;color:#222;text-align:center}' +
    '.hq-bk h3{margin:0 0 14px;color:#9c7e4d;font-size:1.3rem}.hq-bk .x{position:absolute;top:10px;left:10px;border:0;background:#dc3545;color:#fff;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:1.1rem}' +
    'html[dir=ltr] .hq-bk .x{left:auto;right:10px}.hq-bk .tabs{display:flex;gap:8px;margin-bottom:14px}.hq-bk .tabs button{flex:1;border:2px solid #b59461;background:#fff;color:#7d6238;padding:10px;border-radius:12px;font:inherit;font-weight:700;cursor:pointer}' +
    '.hq-bk .tabs button.on{background:#b59461;color:#fff}.hq-bk .pr{display:flex;flex-direction:column;gap:10px;margin:8px 0}.hq-bk .opt{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #e2d6bd;border-radius:12px;padding:12px 14px;background:#faf6ec}' +
    '.hq-bk .opt b{font-size:1.15rem;color:#111}.hq-bk .opt a{background:#25d366;color:#fff;text-decoration:none;border-radius:22px;padding:9px 16px;font-weight:700;font-size:.9rem;white-space:nowrap}.hq-bk .opt a.c{background:#111;color:#e8c872}' +
    '.hq-bk .note{font-size:.85rem;color:#666;margin:6px 0}.hq-bk .urg{background:#fff4e0;border:1px solid #f0c36b;border-radius:10px;padding:8px 10px;font-size:.88rem;color:#7a5200;margin:6px 0}' +
    '.hq-call{position:fixed;bottom:25px;width:60px;height:60px;border-radius:50%;background:#111;color:#e8c872;display:flex;align-items:center;justify-content:center;font-size:26px;z-index:9999;text-decoration:none;box-shadow:0 4px 15px rgba(0,0,0,.35)}' +
    '.hq-addr{margin:10px 0 4px;font-size:.95rem;opacity:.9}.hq-flinks{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin:8px 0;font-size:.9rem}.hq-flinks a{color:#e8c872;text-decoration:none}' +
    'body>.hq-adm{position:fixed;bottom:100px;right:14px;z-index:9998;background:#0f2a47;color:#e8c872;border-radius:20px;padding:8px 14px;font:700 .85rem Cairo,Tahoma,sans-serif;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.3)}' +
    /* HQ_ACTIVE_STYLE: one active look on every page, plus phone clearance */
    '.nav-menu a.active{color:#b59461!important;background:#f1f2f4!important;border-radius:8px}'+
    /* HQ_HEADER_FIX: same header metrics everywhere */
    'header .nav-menu{margin:0!important;padding:0!important}'+
    /* HQ_HEADER_TIGHT: الهيدر الأبيض كان بياخد جزء كبير من الشاشة، فبقى أقصر
       من غير ما اللوجو أو المنيو يتقطعوا */
    'header:has(.logo-box){padding:8px 5%!important;min-height:0!important}'+
    'header:has(.logo-box) .logo-box img{height:58px!important;width:58px!important}'+
    'header:has(.logo-box) .logo-text{font-size:1rem!important;line-height:1.25}'+
    'header:has(.logo-box) .logo-sub{font-size:.78rem!important}'+
    'header:has(.logo-box) .nav-menu a{font-size:.82rem!important;padding:6px 9px!important}'+
    '@media(min-width:769px){header:has(.logo-box){min-height:112px}}'+
    '.cross-link-section a{color:#b59461!important;text-decoration:none!important;font-weight:700;border-bottom:1px solid rgba(181,148,97,.45)}'+
    '.cross-link-section a:hover{color:#0f2a47!important}'+
    /* HQ_FLOAT_ONE: on phones a single small WhatsApp button floats; call and
       chat live in the footer, so nothing sits on top of the text */
    '.hq-mobile-actions{display:none}'+
    '@media(max-width:768px){body{padding-bottom:96px!important}.container{padding-bottom:88px!important}.hero-small,.hero{padding-bottom:26px}.hq-edit,.hq-adm{display:none!important}'+
    '.hq-call{display:none!important}'+
    '#hqChatBtn,.hq-chat-btn{display:none!important}'+
    '.whatsapp-float{width:40px!important;height:40px!important;font-size:19px!important;bottom:10px!important;left:10px!important;right:auto!important;box-shadow:0 3px 10px rgba(0,0,0,.18)!important}'+
    '.calculator-section,.year-card,.subject-card,.memo,.card{padding-bottom:18px}'+
    'body{padding-bottom:112px!important}'+
    '#hqChat{bottom:10px!important;left:8px!important;right:8px!important;width:auto!important;max-width:none!important}'+
    '.hq-mobile-actions{display:flex!important;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0 4px}'+
    '.hq-mobile-actions a,.hq-mobile-actions button{display:inline-flex;align-items:center;gap:8px;background:#0f2a47;color:#fff!important;border:0;border-radius:10px;padding:11px 16px;font:700 .9rem Cairo,Tahoma,sans-serif;text-decoration:none;cursor:pointer}'+
    '.hq-mobile-actions .hq-ma-wa{background:#25d366}}'+
    /* HQ_BURGER: phones get a compact header and a tap-to-open menu panel;
       desktop keeps the full nav row untouched */
    '.hq-burger{display:none;width:44px;height:44px;border:1px solid #e2d6bd;border-radius:10px;background:#fff;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0}'+
    '.hq-burger span{display:block;width:22px;height:2px;background:#0f2a47;border-radius:2px;transition:transform .18s,opacity .18s}'+
    '.hq-burger[aria-expanded="true"] span:nth-child(1){transform:translateY(7px) rotate(45deg)}'+
    '.hq-burger[aria-expanded="true"] span:nth-child(2){opacity:0}'+
    '.hq-burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}'+
    '@media(max-width:768px){header{padding:8px 4%!important;min-height:0!important;align-items:center;flex-direction:row!important;justify-content:space-between!important;flex-wrap:nowrap!important;gap:8px!important}'+
    'header:has(.logo-box) .logo-box img{width:46px!important;height:46px!important}'+
    'header:has(.logo-box) .logo-text{font-size:.92rem!important;line-height:1.2}'+
    '.logo-sub{font-size:.72rem!important}'+
    '.hq-burger{display:flex}'+
    '.nav-menu{display:none!important;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:stretch;gap:0;padding:10px 14px 14px;border-bottom:2px solid #b59461;box-shadow:0 16px 30px rgba(0,0,0,.14);max-height:calc(100vh - 122px);overflow-y:auto;z-index:1002;flex-wrap:nowrap;padding-bottom:6px}'+
    'header.hq-nav-open .nav-menu{display:flex!important}'+
    '.nav-menu li{width:100%}'+
    '.nav-menu a{display:block;padding:11px 10px!important;font-size:.93rem;border-bottom:1px solid #f1eee6;border-radius:0!important}'+
    '.nav-menu li:last-child a{border-bottom:0}'+
    'header > .lang-switcher{display:none!important}'+
    '.nav-menu .lang-switcher{display:flex!important;justify-content:center;gap:8px;margin:12px 0 2px}'+
    'body.hq-nav-lock{overflow:hidden}}'+
    '.hq-edit{position:fixed;bottom:150px;right:14px;z-index:9998;background:#c9a64a;color:#111;border:0;border-radius:20px;padding:8px 14px;font:700 .85rem Cairo,Tahoma,sans-serif;cursor:pointer}' +
    'body.hq-editing [data-ar]:hover,body.hq-editing img:hover{outline:2px dashed #c0392b;cursor:pointer}' +
    '.hq-certs{max-width:1100px;margin:30px auto;padding:0 16px;font-family:Cairo,Tahoma,sans-serif}.hq-certs h2{text-align:center;color:#9c7e4d;margin-bottom:6px}.hq-certs p.sub{text-align:center;color:#777;font-size:.9rem;margin:0 0 16px}' +
    '.hq-cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.hq-cc{background:#fff;border:1px solid #e2d6bd;border-radius:14px;padding:12px;text-align:center}.hq-cc img{width:100%;height:170px;object-fit:cover;object-position:top;border-radius:8px;cursor:zoom-in;border:1px solid #eee}.hq-cc div{font-size:.88rem;margin-top:8px;line-height:1.6}' +
    '.hq-zoom{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:100001;display:none;align-items:center;justify-content:center;padding:14px}.hq-zoom.on{display:flex}.hq-zoom img{max-width:100%;max-height:100%;border-radius:6px;background:#fff}' +
    '.hq-ed{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:100002;display:flex;align-items:center;justify-content:center;padding:14px}.hq-ed .b{background:#fff;border-radius:12px;padding:16px;max-width:600px;width:100%;max-height:90vh;overflow:auto;font-family:Cairo,Tahoma,sans-serif;direction:rtl}' +
    '.hq-ed textarea{width:100%;min-height:70px;margin:4px 0 10px;padding:8px;border:1px solid #ccc;border-radius:8px;font:inherit;user-select:text}.hq-ed button{border:0;border-radius:8px;padding:8px 16px;font:inherit;cursor:pointer;margin-inline-end:6px}' +
    '.hq-pay-box{background:#fff;border:1px solid #b59461;border-radius:16px;padding:22px 24px;box-shadow:0 6px 24px rgba(15,42,71,.06);font-family:Cairo,Tahoma,sans-serif}' +
    '.hq-pay-box .hq-pay-t{font-weight:800;color:#0f2a47;font-size:1.15rem;margin-bottom:8px}' +
    '.hq-pay-box .hq-pay-fee{font-size:1.15rem;font-weight:800;color:#9c7e4d;margin:2px 0 12px}' +
    '.hq-pay-box .hq-pay-p{color:#31465e;margin:0 0 10px;line-height:1.9}' +
    '.hq-pay-box .hq-pay-ways{color:#6b7a8c;font-size:.9rem;line-height:1.8;margin:0 0 16px}' +
    '.hq-pay-box .hq-pay-form{display:grid;gap:10px;margin:4px 0 6px}' +
    '.hq-pay-box .hq-pay-in{width:100%;padding:12px 14px;border:1px solid #dcd3c0;border-radius:10px;font-family:inherit;font-size:.95rem;background:#fff}' +
    '.hq-pay-box .hq-pay-in:focus{outline:none;border-color:#b59461}' +
    '.hq-pay-box .hq-pay-drop{border:2px dashed #b59461;border-radius:12px;padding:20px 14px;text-align:center;color:#31465e;font-weight:700;cursor:pointer;background:#fffdf7;font-size:.92rem}' +
    '.hq-pay-box .hq-pay-drop.on{border-color:#2f9e44;color:#2f9e44;background:#f4fbf5}' +
    '.hq-pay-box .hq-pay-ok{background:#f4fbf5;border:1px solid #b7e4c7;color:#1b6b34;border-radius:12px;padding:14px 16px;margin:4px 0 14px;line-height:1.8}' +
    '.hq-pay-box .hq-pay-msg{font-size:.85rem;color:#6b7a8c;min-height:18px}' +
    '.hq-pay-box .hq-pay-msg.e{color:#c0392b}' +
    '.hq-pay-box .hq-pay-lab{font-weight:800;color:#0f2a47;margin-top:4px}' +
    '.hq-pay-box .hq-pay-ta{min-height:96px;resize:vertical;line-height:1.7}' +
    '.hq-pay-box .hq-pay-guide{color:#6b7a8c;font-size:.84rem;line-height:1.7;margin:-4px 0 0}' +
    '.hq-pay-box .hq-pay-count{color:#9aa6b2;font-size:.76rem;text-align:left;margin:-6px 0 4px}' +
    '.hq-pay-box .hq-pay-files{margin-top:8px;display:grid;gap:4px}' +
    '.hq-pay-box .hq-pay-f{font-size:.8rem;color:#31465e;background:#fff;border:1px solid #eee7d8;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between;gap:8px}' +
    '.hq-pay-box .hq-pay-f b{color:#c0392b;cursor:pointer}' +
    '.hq-pay-box .hq-pay-hint{color:#8a96a3;font-size:.8rem;line-height:1.7}' +
    '.hq-pay-box .hq-pay-btn{display:inline-block;background:#b59461;color:#fff;font-weight:700;padding:12px 26px;border-radius:26px;text-decoration:none;border:0;cursor:pointer;font-family:inherit;font-size:.95rem}' +
    '.hq-pay-box .hq-pay-btn.wa{background:#25d366}' +
    '.hq-pay-box .hq-pay-note{color:#8a96a3;font-size:.8rem;margin:12px 0 0}' +
    '.hq-pay-box .hq-pay-tiers{display:flex;gap:8px;flex-wrap:wrap}' +
    '.hq-pay-box .hq-pay-tiers button{flex:1;min-width:130px;padding:10px 12px;border:1px solid #dcd3c0;background:#fff;border-radius:10px;font-family:inherit;font-size:.88rem;cursor:pointer;color:#31465e}' +
    '.hq-pay-box .hq-pay-tiers button.on{background:#0f2a47;border-color:#0f2a47;color:#fff;font-weight:700}' +
    '.hq-pay-box .hq-pay-urg{background:#fff8e6;border:1px solid #f0d79a;border-radius:10px;padding:8px 12px;font-size:.83rem;color:#7a5c1e;line-height:1.7}' +
    '.hq-pc-fee{font-size:1.35rem;font-weight:800;color:#9c7e4d;text-align:center;margin:6px 0 18px}' +
    '.hq-pc-btns{display:grid;gap:10px;justify-items:center}' +
    '.hq-pc-btn{display:block;width:100%;max-width:320px;text-align:center;text-decoration:none;font-weight:800;font-family:Cairo,Tahoma,sans-serif;font-size:1rem;padding:13px 20px;border-radius:26px;border:0;cursor:pointer}' +
    '.hq-pc-btn.pp{background:#ffc439;color:#111}' +
    '.hq-pc-btn.rm{background:#0f2a47;color:#fff}' +
    '.hq-pc-btn.off{opacity:.45;cursor:default}' +
    '.hq-pc-btn.oc{background:#ff7900;color:#fff}' +
    '.hq-pc-btn.ip{background:#5b2d8e;color:#fff}' +
    '.hq-pay-box .hq-pay-fact{color:#31465e;font-size:.9rem;line-height:1.7;margin:0 0 4px}' +
    '.hq-pc-qr{max-width:190px;width:100%;border:1px solid #eee7d8;border-radius:12px;padding:8px;background:#fff}' +
    '.hq-bk-sep{height:1px;background:#eee7d8;margin:18px 0 16px}' +
    '#hqPayBk.hq-pay-box{border:0;padding:0;box-shadow:none;background:transparent}' +
    '.hq-msg .box{max-width:430px}' +
    '.hq-msg-t{font-weight:800;color:#0f2a47;font-size:1.05rem;margin:6px 0 4px}' +
    '.hq-msg-code{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;flex-wrap:wrap}' +
    '.hq-msg-code b{font-size:1.75rem;letter-spacing:.1em;color:#0f2a47}' +
    '.hq-msg-copy{border:0;background:#0f2a47;color:#fff;font-family:inherit;font-weight:700;font-size:.82rem;padding:8px 18px;border-radius:999px;cursor:pointer}' +
    '.hq-msg-copy.on{background:#1e8e5a}' +
    '.hq-msg-l{font-size:.87rem;color:#5b6b7c;line-height:1.85;margin:6px 0}' +
    '.hq-msg-ok{margin-top:16px;border:0;background:#b59461;color:#fff;font-family:inherit;font-weight:700;padding:11px 28px;border-radius:24px;cursor:pointer}' +
    '.hq-msg.err .hq-msg-t{color:#a32222}' +
    '.hq-pay-state{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0 4px;font-size:.9rem;color:#5b6b7c}' +
    '.hq-pay-state b{font-size:1.25rem;letter-spacing:.1em;color:#0f2a47}' +
    '.hq-ref-lab{margin-top:10px;font-size:.85rem;color:#3f6b4f}' +
    '.hq-ref-code{font-size:1.7rem;font-weight:800;letter-spacing:.12em;color:#0f2a47;margin:4px 0 6px}' +
    '.hq-ref-line{font-size:.82rem;color:#3f6b4f;line-height:1.8}' +
    '.hq-wal{display:none;flex-direction:column;align-items:center;gap:10px;margin:14px 0 2px;padding:16px;border:1px dashed #d8c9a8;border-radius:14px;background:#fffdf7}' +
    '.hq-wal.on{display:flex}' +
    '.hq-wal-n{font-size:1.15rem;font-weight:800;color:#0f2a47;letter-spacing:.03em;direction:ltr}' +
    '.hq-wal-row{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;margin:4px 0}' +
    '.hq-wal-lab{font-size:.85rem;font-weight:700;color:#31465e}' +
    '.hq-wal-c{border:0;background:#0f2a47;color:#fff;font-family:inherit;font-weight:700;font-size:.8rem;padding:7px 16px;border-radius:999px;cursor:pointer}' +
    '.hq-ip-link{background:#5b2d8e;color:#fff;text-decoration:none;padding:10px 22px;border-radius:24px;font-family:inherit;font-weight:800;display:inline-flex;align-items:center;justify-content:center}' +
    '.hq-ip-qr{width:152px;height:152px;object-fit:contain;background:#fff;border:1px solid #eee7d8;border-radius:10px;padding:5px;display:block}' +
    '.hq-ip-help{font-size:.82rem;color:#6b7a8c;line-height:1.7;text-align:center;max-width:360px}' +
    '@media(max-width:600px){.hq-ip-qr{display:none}.hq-wal{padding:12px 8px}.hq-wal-n{font-size:1rem}}' +
    '.hq-rm{display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0 2px}' +
    '.hq-rm img{width:112px;height:112px;object-fit:contain;background:#fff;border:1px solid #eee7d8;border-radius:10px;padding:5px;display:block}' +
    '.hq-rm div{font-size:.78rem;color:#6b7a8c;line-height:1.65;max-width:190px}' +
    '@media(max-width:480px){.hq-rm{gap:10px}.hq-rm img{width:96px;height:96px}.hq-rm div{font-size:.74rem}}' +
    '.hq-aud{display:inline-flex;gap:4px;background:#f1ece1;border-radius:999px;padding:4px;margin:0 0 14px}' +
    '.hq-aud button{border:0;background:transparent;font-family:inherit;font-weight:700;font-size:.88rem;padding:7px 20px;border-radius:999px;color:#6b7a8c;cursor:pointer}' +
    '.hq-aud button.on{background:#0f2a47;color:#fff}' +
    '@media(max-width:480px){.hq-pay-box{padding:18px 16px}.hq-pay-box .hq-pay-btn{display:block;text-align:center}}';
  document.head.appendChild(css);

  // ---------- نافذة الدفع: بطاقة عائمة فيها القيمة وزر PayPal وخيار Remitly ----------
  // القيم دي هي المكان الوحيد اللي بيتغير فيه: لينك PayPal، ولينك Remitly أو صورة QR.
  var PAY_LINKS = {
    // أزرار PayPal للاستشارة الأجنبية: العادية 50 دولار والمستعجلة 100 دولار (اتأكدنا منهم لايف).
    paypal: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=NZ58WNL6JH77A&return=https://wa.me/201554797398',
    paypal_urgent: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=LRPGJFH7KVCBQ&return=https://wa.me/201554797398',
    // Remitly: نفس اللينك زرار وكود QR (الكود اللي المكتب بعته، وصورته في /img/remitly-qr.jpg).
    remitly: 'https://www.remitly.com/pay/mohamedr3914',
    remitly_qr: '/img/remitly-qr.jpg',                 // الأجانب
    // رقم واحد للمصريين: أورنج كاش وإنستاباي، وRemitly بيوصل على نفس المحفظة.
    // مفيش لينك دفع متأكد لأورنج كاش ولا إنستاباي، فالطريق هو الرقم + تعليمات التحويل من التطبيق.
    wallet: '01278683280',
    orange: '', orange_qr: '', instapay: '', instapay_qr: ''   // المصريين
  };

  // ---------- الجمهور: مصري / أجنبي ----------
  // اختيار الزائر بيتحفظ على متصفحه، فبيسأل مرة واحدة وبيفضل بعد تغيير اللغة.
  // الـ IP بيحدد أول وصول بس (خارج مصر → صفحة الأجانب)، وبعد كده اختيار الزائر هو اللي يحكم.
  var AUD_KEY = 'hq_aud';
  function audStored() { try { var v = localStorage.getItem(AUD_KEY); return v === 'eg' || v === 'foreign' ? v : ''; } catch (e) { return ''; } }
  function audSet(v) { try { localStorage.setItem(AUD_KEY, v === 'eg' ? 'eg' : 'foreign'); } catch (e) {} }
  function audDefault() { return (CFG && CFG.country && CFG.country !== 'EG') ? 'foreign' : 'eg'; }
  function audOf(el) {
    var lk = audLock(); if (lk) return lk;
    var st = audStored(); if (st) return st;
    if (el) { var a = el.getAttribute('data-aud'); if (a === 'eg' || a === 'foreign') return a; }
    return audDefault();
  }
  // صفحة بتتكلم عن جمهور واحد بس (صفحة الأجانب) بتقفل الجمهور عليه: مفيش اختيار
  // مصري/أجنبي جواها، والفورم بيحجز للأجانب على طول.
  function audLock() {
    var el = document.getElementById('hqPay') || document.getElementById('hqPayBk');
    var v = el && el.getAttribute('data-aud-lock');
    return (v === 'eg' || v === 'foreign') ? v : '';
  }
  function audSwitch(L, aud) {
    if (audLock()) return '';
    var ar = L === 'ar', fr = L === 'fr';
    var eg = ar ? 'مصري' : fr ? 'Égyptien' : 'Egyptian';
    var fo = ar ? 'أجنبي' : fr ? 'Étranger' : 'Foreign';
    return '<div class="hq-aud" role="group" aria-label="' + esc(ar ? 'الجمهور' : fr ? 'Public' : 'Audience') + '">' +
      '<button type="button" data-aud-set="eg" class="' + (aud === 'eg' ? 'on' : '') + '">' + esc(eg) + '</button>' +
      '<button type="button" data-aud-set="foreign" class="' + (aud === 'foreign' ? 'on' : '') + '">' + esc(fo) + '</button></div>';
  }
  var bk, mode = 'normal';
  // كود آخر طلب: بيتحط في لينك PayPal كـ custom، فيوصل في إيصال المكتب ويتطابق فورًا.
  var LAST_REF = '';
  function prices() { return (CFG && CFG.prices) || { eg: { wa: 300, call: 500, urgent_wa: 450, urgent_call: 750 }, foreign: { wa: 50, urgent: 100 }, urgent_promise_hours: 1 }; }
  function waLink(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  function payCtl(label, link, qr, cls) {
    var h = '';
    if (qr) h += '<img class="hq-pc-qr" src="' + esc(qr) + '" alt="' + esc(label) + ' QR">';
    if (link) h += '<a class="hq-pc-btn ' + cls + '" target="_blank" rel="noopener" href="' + esc(link) + '">' + esc(label) + '</a>';
    else if (!qr) h += '<button type="button" class="hq-pc-btn ' + cls + ' off" disabled>' + esc(label) + '</button>';
    return h;
  }
  function pageAud() { return audOf(document.getElementById('hqPay')); }
  // الكود ده نفس لينك Remitly، مش طريق تاني: الزرار بيفتح اللينك، والكود للّي فاتح من كمبيوتر.
  function remitlyQr(L) {
    if (!PAY_LINKS.remitly_qr) return '';
    var ar = L === 'ar', fr = L === 'fr';
    var lab = ar ? 'امسح الكود' : fr ? 'Scannez le code' : 'Scan the code';
    return '<div class="hq-rm"><a href="' + esc(PAY_LINKS.remitly) + '" target="_blank" rel="noopener">' +
      '<img src="' + esc(PAY_LINKS.remitly_qr) + '" alt="Remitly"></a><div>' + esc(lab) + '</div></div>';
  }
  function renderBook() {
    var L = lang(), ar = L === 'ar', T = payTxt(L, pageAud(), mode), h = '';
    h += '<button class="x" aria-label="' + esc(t('close')) + '">×</button>';
    h += audSwitch(L, pageAud());
    h += '<div class="hq-pc-fee">' + esc(T.fee) + '</div>';
    h += '<div class="hq-pc-btns">';
    if (pageAud() === 'eg') {
      if (PAY_LINKS.wallet) {
        h += '<button type="button" class="hq-pc-btn oc" data-wal="oc">Orange Cash</button>';
        h += '<button type="button" class="hq-pc-btn ip" data-wal="ip">InstaPay</button>';
      } else {
        h += payCtl('Orange Cash', PAY_LINKS.orange, PAY_LINKS.orange_qr, 'oc');
        h += payCtl('InstaPay', PAY_LINKS.instapay, PAY_LINKS.instapay_qr, 'ip');
      }
    } else {
      var ppl = (mode === 'urgent' ? PAY_LINKS.paypal_urgent : PAY_LINKS.paypal) || PAY_LINKS.paypal;
      if (ppl && LAST_REF) ppl += (ppl.indexOf('?') > -1 ? '&' : '?') + 'custom=' + encodeURIComponent(LAST_REF);
      h += payCtl('PayPal', ppl, '', 'pp');
      h += payCtl('Remitly', PAY_LINKS.remitly, '', 'rm');
      h += remitlyQr(L);
    }
    h += '</div>';
    if (pageAud() === 'eg' && PAY_LINKS.wallet) h += '<div class="hq-wal" id="hqWal"></div>';
    bk.querySelector('.box').innerHTML = h;
    bk.querySelector('.box').setAttribute('dir', ar ? 'rtl' : 'ltr');
    bk.querySelector('.x').onclick = closeBook;
    bk.querySelectorAll('[data-aud-set]').forEach(function (b) {
      b.onclick = function () { audSet(b.getAttribute('data-aud-set')); renderAllPay(); renderBook(); };
    });
    bk.querySelectorAll('[data-wal]').forEach(function (b) {
      b.onclick = function () { showWallet(b.getAttribute('data-wal')); };
    });
  }
  // تفاصيل الدفع المحلية للمصريين: لينك إنستا باي الرسمي، QR، وبيانات التحويل مع النسخ.
  function paymentDetails(aud, tier, L) {
    if (aud !== 'eg') return '';
    L = L || lang();
    var ar = L === 'ar', fr = L === 'fr';
    var copy = ar ? 'نسخ' : fr ? 'Copier' : 'Copy';
    var amount = feeLine('eg', tier || 'normal', L);
    var open = ar ? 'افتح InstaPay' : fr ? 'Ouvrir InstaPay' : 'Open InstaPay';
    var accountLabel = ar ? 'عنوان الدفع' : fr ? 'Adresse de paiement' : 'Payment address';
    var walletLabel = ar ? 'رقم محفظة أورنج كاش' : fr ? 'Numéro du portefeuille Orange Cash' : 'Orange Cash wallet number';
    var instruction = ar ? 'اكتب قيمة الاستشارة الظاهرة بالأعلى في تطبيق إنستا باي، وراجع اسم المستفيد قبل التأكيد.'
      : fr ? 'Saisissez dans InstaPay le montant de consultation indiqué ci-dessus et vérifiez le bénéficiaire avant de confirmer.'
      : 'Enter the consultation amount shown above in InstaPay and check the recipient before confirming.';
    return '<a class="hq-ip-link" target="_blank" rel="noopener" href="https://ipn.eg/S/mosalah221995/instapay/7JpKDX">' + esc(open) + '</a>' +
      '<a href="https://ipn.eg/S/mosalah221995/instapay/7JpKDX" target="_blank" rel="noopener" aria-label="InstaPay QR"><img class="hq-ip-qr" src="/img/instapay-qr.png" alt="InstaPay QR code"></a>' +
      '<div class="hq-ip-help">' + esc(instruction) + '<br><strong>' + esc(amount) + '</strong></div>' +
      '<div class="hq-wal-row"><span class="hq-wal-lab">' + esc(accountLabel) + '</span><b class="hq-wal-n">mosalah221995@instapay</b><button type="button" class="hq-wal-c" data-copy="mosalah221995@instapay">' + esc(copy) + ' ' + (ar ? 'عنوان الدفع' : fr ? 'adresse' : 'address') + '</button></div>' +
      '<div class="hq-wal-row"><span class="hq-wal-lab">' + esc(walletLabel) + '</span><b class="hq-wal-n">' + esc(PAY_LINKS.wallet) + '</b><button type="button" class="hq-wal-c" data-copy="' + esc(PAY_LINKS.wallet) + '">' + esc(copy) + ' ' + (ar ? 'الرقم' : fr ? 'numéro' : 'number') + '</button></div>';
  }
  function showWallet(kind) {
    var box = bk && bk.querySelector('#hqWal'); if (!box) return;
    var tier = mode === 'urgent' ? 'urgent' : 'normal';
    box.innerHTML = paymentDetails('eg', tier, lang());
    box.classList.add('on');
    box.querySelectorAll('[data-copy]').forEach(function (cb) {
      cb.onclick = function () { copyText(cb.getAttribute('data-copy'), cb, MSG_LAB[lang()] || MSG_LAB.ar); };
    });
  }
  function openBook(m) {
    if (!bk) { bk = document.createElement('div'); bk.className = 'hq-bk'; bk.innerHTML = '<div class="box"></div>'; bk.addEventListener('click', function (e) { if (e.target === bk) closeBook(); }); document.body.appendChild(bk); }
    mode = m === 'urgent' ? 'urgent' : 'normal'; renderBook(); bk.classList.add('on');
  }
  function closeBook() { if (bk) bk.classList.remove('on'); }
  // ---------- كل رسالة للزائر بتيجي كبطاقة عائمة زي بطاقة الدفع، وأي كود أو رقم جوّاها ليه زرار نسخ ----------
  var MSG_LAB = {
    ar: { code: 'نسخ الكود', num: 'نسخ الرقم', done: 'اتنسخ ✓', close: 'تمام', shut: 'إغلاق' },
    en: { code: 'Copy code', num: 'Copy the number', done: 'Copied ✓', close: 'Done', shut: 'Close' },
    fr: { code: 'Copier le code', num: 'Copier le numéro', done: 'Copié ✓', close: 'OK', shut: 'Fermer' }
  };
  function copyText(txt, btn, lab) {
    var val = String(txt);
    function done() { btn.textContent = lab.done; btn.classList.add('on'); }
    function fb() {
      try {
        var t = document.createElement('textarea'); t.value = val; t.setAttribute('readonly', '');
        t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t);
        t.select(); document.execCommand('copy'); document.body.removeChild(t); done();
      } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).then(done).catch(fb);
    else fb();
  }
  function msgCard(o) {
    o = o || {};
    var L = lang(), lab = MSG_LAB[L] || MSG_LAB.ar, ar = L === 'ar';
    var wrap = document.createElement('div');
    wrap.className = 'hq-bk on hq-msg' + (o.kind === 'err' ? ' err' : '');
    var h = '<div class="box"><button class="x" aria-label="' + esc(lab.shut) + '">×</button>';
    if (o.title) h += '<div class="hq-msg-t">' + esc(o.title) + '</div>';
    if (o.code) {
      h += '<div class="hq-msg-code"><b dir="ltr">' + esc(o.code) + '</b>' +
        '<button type="button" class="hq-msg-copy" data-copy="' + esc(o.code) + '">' + esc(o.copyLabel || lab.code) + '</button></div>';
    }
    (o.lines || []).forEach(function (t) { if (t) h += '<div class="hq-msg-l">' + esc(t) + '</div>'; });
    h += '<button type="button" class="hq-msg-ok">' + esc(o.closeLabel || lab.close) + '</button></div>';
    wrap.innerHTML = h;
    document.body.appendChild(wrap);
    wrap.querySelector('.box').setAttribute('dir', ar ? 'rtl' : 'ltr');
    function shut() {
      wrap.classList.remove('on');
      setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 220);
      if (typeof o.onClose === 'function') o.onClose();
    }
    wrap.querySelector('.x').onclick = shut;
    wrap.querySelector('.hq-msg-ok').onclick = shut;
    wrap.addEventListener('click', function (e) { if (e.target === wrap) shut(); });
    var cb = wrap.querySelector('.hq-msg-copy');
    if (cb) cb.onclick = function () { copyText(cb.getAttribute('data-copy'), cb, lab); };
    return { close: shut };
  }
  window.HQ = window.HQ || {}; window.HQ.book = openBook; window.HQ.card = msgCard; window.HQ.copy = copyText;

  // ---------- نموذج الاستشارة المدفوعة: نفس النموذج على مسار الأجانب وعلى المسار المصري ----------
  // البيانات + الملخص + ملفات (صور/PDF/صوت) → تخزين خاص في Redis، ومفيش لينك عام للملفات.
  var PAY = {};
  var PAY_MAX = 6000;
  function payState(id) {
    if (!PAY[id]) PAY[id] = { id: '', token: '', ref: '', name: '', busy: false, done: false, tier: 'normal', method: '', payer: '', draft: { name: '', phone: '', email: '', summary: '' } };
    return PAY[id];
  }
  // السعر بيتبع القسم اللي الزائر فيه، مش لغة الواجهة: الأجانب بالدولار، المصريين بالجنيه.
  function payFeeN(aud, tier) {
    var P = prices();
    if (aud === 'eg') return tier === 'urgent' ? (P.eg.urgent_wa || 450) : (P.eg.wa || 300);
    return tier === 'urgent' ? (P.foreign.urgent || 100) : (P.foreign.wa || 50);
  }
  function feeLine(aud, tier, L) {
    var n = nf(payFeeN(aud, tier));
    if (aud === 'eg') return L === 'ar' ? 'قيمة الاستشارة ' + n + ' ' + t('cur') + '.' : (L === 'fr' ? 'Frais de consultation : ' + n + ' EGP.' : 'The fee is ' + n + ' EGP.');
    return L === 'ar' ? 'قيمة الاستشارة ' + n + ' دولار.' : (L === 'fr' ? 'Frais de consultation : ' + n + ' USD.' : 'The fee is $' + n + '.');
  }
  // الزرار بيقول النوع بس من غير رقم؛ الرقم بيظهر في البطاقة اللي بتفتح.
  function tierLabel(aud, tier, L) {
    var ar = L === 'ar', fr = L === 'fr', u = tier === 'urgent';
    return ar ? (u ? 'مستعجلة' : 'عادية') : fr ? (u ? 'Urgente' : 'Standard') : (u ? 'Urgent' : 'Standard');
  }
  function payTxt(L, aud, tier) {
    var ar = L === 'ar', fr = L === 'fr', n = payFeeN(aud, tier);
    var fee = feeLine(aud, tier, L);
    return {
      head: ar ? 'الاستشارة مدفوعة' : fr ? 'La consultation est payante' : 'The consultation is paid',
      fee: fee,
      ways: aud === 'eg'
        ? (ar ? 'التحويل على أورنج كاش أو إنستاباي على رقم المكتب اللي في البطاقة، وأول ما توصل قيمة الاستشارة نبدأ فيها.'
          : fr ? 'Le règlement se fait par Orange Cash ou InstaPay sur le numéro du cabinet indiqué dans la carte, et la consultation démarre dès réception des frais.'
          : 'Pay by Orange Cash or InstaPay to the office number in the card, and the consultation starts as soon as the fee arrives.')
        : (ar ? 'يمكن التحويل عبر PayPal، أو Remitly على حساب المكتب، أو Remitly على محفظة أورنج كاش (بيانات المحفظة نرسلها لك على واتساب).'
          : fr ? 'Le règlement se fait par PayPal, par Remitly sur le compte du cabinet, ou par Remitly sur le portefeuille Orange Cash du cabinet (nous envoyons les coordonnées du portefeuille sur WhatsApp).'
          : 'You can pay by PayPal, by Remitly to the office account, or by Remitly to the office Orange Cash wallet (we send the wallet details on WhatsApp).'),
      fact1: ar ? 'الرد بيبدأ بعد وصول قيمة الاستشارة.' : fr ? 'La réponse commence dès réception des frais de consultation.' : 'The reply starts once the consultation fee is received.',
      fact2: ar ? 'بيانات الدفع توصلك على بريدك بعد إرسال الطلب.' : fr ? 'Les coordonnées de paiement vous parviennent par e-mail après l’envoi.' : 'The payment details reach your email after you submit.',
      intro: ar ? 'املأ البيانات دي وارفع اللي معاك من أوراق، والمكتب يراجعها ويوصلك الرد بعد وصول قيمة الاستشارة.'
        : fr ? 'Remplissez ces champs et joignez vos pièces ; le cabinet les examine et vous répond dès réception des frais de consultation.'
        : 'Fill in the fields below and attach what you have; the office reviews it and replies once the consultation fee is received.',
      tierLab: ar ? 'نوع الاستشارة' : fr ? 'Type de consultation' : 'Consultation type',
      methodLab: ar ? 'تقدر تدفع ب' : fr ? 'Vous pouvez payer par' : 'You can pay with',
      payerPaypal: ar ? 'البريد اللي هتحوّل منه على PayPal' : fr ? 'L’e-mail depuis lequel vous paierez sur PayPal' : 'The email you will pay from on PayPal',
      payerWallet: ar ? 'الرقم اللي هتحوّل منه' : fr ? 'Le numéro depuis lequel vous transférerez' : 'The number you will transfer from',
      errPayer: ar ? 'اكتب الحساب اللي هتحوّل منه.' : fr ? 'Indiquez le compte depuis lequel vous transférerez.' : 'Please enter the account you will pay from.',
      refLine: ar ? 'اكتب الكود ده في خانة الملاحظات أو المرجع عند التحويل، وحوّل من نفس الحساب اللي كتبته فوق.' : fr ? 'Indiquez ce code dans le champ note ou référence du virement, et payez depuis le compte indiqué ci-dessus.' : 'Write this code in the note or reference field of the transfer, and pay from the account you entered above.',
      tierN: tierLabel(aud, 'normal', L),
      tierU: tierLabel(aud, 'urgent', L),
      name: ar ? 'الاسم' : fr ? 'Nom' : 'Name',
      phone: ar ? 'رقم الواتساب' : fr ? 'Numéro WhatsApp' : 'WhatsApp number',
      email: ar ? 'البريد الإلكتروني' : fr ? 'E-mail' : 'Email',
      sum: ar ? 'ملخص المشكلة' : fr ? 'Résumé du problème' : 'Summary of the problem',
      guide1: ar ? 'اكتب مشكلتك لحجز الاستشارة' : fr ? 'Écrivez votre problème pour réserver la consultation' : 'Write your problem to book the consultation',
      guide2: ar ? 'خلّيها مختصرة في حدود 6000 حرف.' : fr ? 'Restez dans la limite de 6 000 caractères.' : 'Keep it within 6,000 characters.',
      files: ar ? 'أضف صورًا أو ملفات PDF أو تسجيلًا صوتيًا (حتى ٦ ملفات، ٢.٥ ميجا للملف، ٩ ميجا للطلب).' : fr ? 'Ajoutez des images, des PDF ou un enregistrement audio (6 fichiers maximum, 2,5 Mo par fichier, 9 Mo au total).' : 'Add images, PDFs or an audio recording (up to 6 files, 2.5 MB each, 9 MB in total).',
      drop: ar ? 'اضغط هنا لاختيار الملفات' : fr ? 'Cliquez ici pour choisir les fichiers' : 'Click here to choose the files',
      send: ar ? 'إرسال الطلب' : fr ? 'Envoyer la demande' : 'Send the request',
      sending: ar ? 'جاري الإرسال…' : fr ? 'Envoi en cours…' : 'Sending…',
      ok: ar ? 'وصلنا طلبك وملفاته. المكتب يراجعه ويوصلك الرد بعد وصول قيمة الاستشارة.' : fr ? 'Nous avons reçu votre demande et vos pièces. Le cabinet l’examine et vous répond dès réception des frais.' : 'We have received your request and your files. The office is reviewing it and replies once the consultation fee is received.',
      ref: ar ? 'رقم طلبك' : fr ? 'Votre référence' : 'Your reference',
      wa: ar ? 'تواصل مع المكتب على واتساب' : fr ? 'Contacter le cabinet sur WhatsApp' : 'Contact the office on WhatsApp',
      note: ar ? 'شكرًا لثقتك، ونحن في خدمتك. الاستشارة رأي قانوني في حالتك.' : fr ? 'Merci de votre confiance. La consultation est un avis juridique sur votre situation.' : 'Thank you for your trust. The consultation is legal advice on your situation.',
      errName: ar ? 'اكتب اسمك من فضلك.' : fr ? 'Veuillez indiquer votre nom.' : 'Please enter your name.',
      errPhone: ar ? 'اكتب رقم واتساب صحيح.' : fr ? 'Veuillez indiquer un numéro WhatsApp valide.' : 'Please enter a valid WhatsApp number.',
      errMail: ar ? 'اكتب بريد إلكتروني صحيح.' : fr ? 'Veuillez indiquer un e-mail valide.' : 'Please enter a valid email.',
      errSum: ar ? 'اكتب ملخص من ٢٠ حرف على الأقل.' : fr ? 'Écrivez un résumé d’au moins 20 caractères.' : 'Please write at least 20 characters.',
      errFile: ar ? 'أضف ملف واحد على الأقل.' : fr ? 'Ajoutez au moins un fichier.' : 'Please add at least one file.',
      errUp: ar ? 'الإرسال ماحصلش. جرّب تاني.' : fr ? 'L’envoi a échoué. Réessayez.' : 'The upload did not go through. Please try again.',
      errBig: ar ? 'في ملف أكبر من المسموح (٢.٥ ميجا للملف).' : fr ? 'Un fichier dépasse 2,5 Mo.' : 'One file is larger than 2.5 MB.'
    };
  }
  function waConsult(rec, L) {
    var msg = L === 'ar'
      ? 'السلام عليكم، أنا ' + rec.name + '. أرسلت طلب استشارة على الموقع. رقم الطلب: ' + (rec.ref || rec.id)
      : 'Hello, I am ' + rec.name + '. I submitted a consultation request on the website. Reference: ' + (rec.ref || rec.id);
    return waLink(msg);
  }
  function renderPay(mountId, aud) {
    var box = document.getElementById(mountId);
    if (!box) return;
    aud = audOf(box);
    box.classList.add('hq-pay-box');
    var L = lang(), ar = L === 'ar', st = payState(mountId), T = payTxt(L, aud, st.tier);
    var p = mountId + '_';
    var h = '';
    h += audSwitch(L, aud);
    h += '<div class="hq-pay-t">' + esc(T.head) + '</div>';
    h += '<p class="hq-pay-fee">' + esc(T.fee) + '</p>';
    h += '<p class="hq-pay-fact">' + esc(T.fact1) + '</p>';
    h += '<p class="hq-pay-fact">' + esc(T.fact2) + '</p>';
    h += '<button type="button" class="hq-pay-btn book" id="' + p + 'Book">' + esc(t('book')) + '</button>';
    if (st.done) {
      h += '<div class="hq-pay-state"><span>' + esc(T.ref) + '</span> <b dir="ltr">' + esc(st.ref) + '</b> <button type="button" class="hq-msg-copy" data-copy="' + esc(st.ref) + '">' + esc((MSG_LAB[L] || MSG_LAB.ar).code) + '</button></div>';
    } else {
      h += '<div class="hq-pay-form">';
      {
        h += '<div class="hq-pay-lab">' + esc(T.tierLab) + '</div>';
        h += '<div class="hq-pay-tiers"><button type="button" data-tier="normal" class="' + (st.tier === 'urgent' ? '' : 'on') + '">' + esc(T.tierN) + '</button><button type="button" data-tier="urgent" class="' + (st.tier === 'urgent' ? 'on' : '') + '">' + esc(T.tierU) + '</button></div>';
        var METH = aud === 'eg' ? [['orange', 'Orange Cash'], ['instapay', 'InstaPay']] : [['paypal', 'PayPal'], ['remitly', 'Remitly']];
        if (!st.method || !METH.some(function (m) { return m[0] === st.method; })) st.method = METH[0][0];
        h += '<div class="hq-pay-lab">' + esc(T.methodLab) + '</div>';
        h += '<div class="hq-pay-tiers">' + METH.map(function (m) {
          return '<button type="button" data-method="' + m[0] + '" class="' + (st.method === m[0] ? 'on' : '') + '">' + esc(m[1]) + '</button>';
        }).join('') + '</div>';
        if (aud === 'eg') h += '<div class="hq-wal on" id="' + p + 'PayDetails">' + paymentDetails(aud, st.tier, L) + '</div>';
        h += '<input class="hq-pay-in" id="' + p + 'Payer" autocomplete="off" placeholder="' + esc(st.method === 'paypal' ? T.payerPaypal : T.payerWallet) + '" value="' + esc(st.payer) + '">';
        if (st.tier === 'urgent') h += '<div class="hq-pay-urg">' + esc(t('urgentNote').replace(/ساعة|one hour|une heure/, function (m) { var nn = prices().urgent_promise_hours || 1; return nn === 1 ? m : (ar ? nn + ' ساعات' : nn + ' hours'); })) + '</div>';
      }
      h += '<input class="hq-pay-in" id="' + p + 'Name" placeholder="' + esc(T.name) + '" autocomplete="name" value="' + esc(st.draft.name) + '">';
      h += '<input class="hq-pay-in" id="' + p + 'Phone" placeholder="' + esc(T.phone) + '" inputmode="tel" autocomplete="tel" value="' + esc(st.draft.phone) + '">';
      h += '<input class="hq-pay-in" id="' + p + 'Mail" placeholder="' + esc(T.email) + '" inputmode="email" autocomplete="email" value="' + esc(st.draft.email) + '">';
      h += '<div class="hq-pay-lab">' + esc(T.sum) + '</div>';
      h += '<textarea class="hq-pay-in hq-pay-ta" id="' + p + 'Sum" maxlength="' + PAY_MAX + '" rows="4">' + esc(st.draft.summary) + '</textarea>';
      h += '<div class="hq-pay-guide">' + esc(T.guide1) + '<br>' + esc(T.guide2) + '</div>';
      h += '<div class="hq-pay-count" id="' + p + 'Count" dir="ltr">' + st.draft.summary.length + ' / ' + PAY_MAX + '</div>';
      h += '<input type="text" id="' + p + 'Hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">';
      h += '<div class="hq-pay-drop" id="' + p + 'Drop">📎 ' + esc(T.drop) + '<div class="hq-pay-files" id="' + p + 'Files"></div></div>';
      h += '<div class="hq-pay-hint">' + esc(T.files) + '</div>';
      h += '<input type="file" id="' + p + 'File" multiple accept="image/*,application/pdf,audio/*" style="display:none">';
      h += '<button type="button" class="hq-pay-btn" id="' + p + 'Send">' + esc(T.send) + '</button>';
      h += '<div class="hq-pay-msg" id="' + p + 'Msg"></div>';
      h += '</div>';
    }
    h += '<p class="hq-pay-note">' + esc(T.note) + '</p>';
    box.innerHTML = h;
    box.setAttribute('dir', ar ? 'rtl' : 'ltr');
    if (st.done) return;

    var fileEl = document.getElementById(p + 'File'), drop = document.getElementById(p + 'Drop'),
        listEl = document.getElementById(p + 'Files'), send = document.getElementById(p + 'Send'),
        msg = document.getElementById(p + 'Msg'), nameEl = document.getElementById(p + 'Name'),
        phoneEl = document.getElementById(p + 'Phone'), mailEl = document.getElementById(p + 'Mail'),
        sumEl = document.getElementById(p + 'Sum'), cntEl = document.getElementById(p + 'Count'),
        hpEl = document.getElementById(p + 'Hp'), payerEl = document.getElementById(p + 'Payer');
    var picked = st.files || (st.files = []);
    function drawFiles() {
      listEl.innerHTML = picked.map(function (f, i) {
        return '<div class="hq-pay-f">' + esc(f.name.slice(0, 46)) + ' · ' + Math.round(f.size / 1024) + ' KB <b data-rm="' + i + '">×</b></div>';
      }).join('');
      listEl.querySelectorAll('[data-rm]').forEach(function (b) {
        b.onclick = function (ev) { ev.stopPropagation(); picked.splice(+b.getAttribute('data-rm'), 1); fileEl.value = ''; drawFiles(); };
      });
      drop.classList.toggle('on', picked.length > 0);
    }
    if (picked.length) drawFiles();
    function fail(t) { msgCard({ kind: 'err', lines: [t] }); }
    box.querySelectorAll('.hq-pay-state [data-copy]').forEach(function (b) {
      b.onclick = function () { copyText(b.getAttribute('data-copy'), b, MSG_LAB[L] || MSG_LAB.ar); };
    });
    box.querySelectorAll('[data-method]').forEach(function (b) {
      b.onclick = function () { st.method = b.getAttribute('data-method'); st.payer = ''; renderPay(mountId, aud); };
    });
    box.querySelectorAll('#' + p + 'PayDetails [data-copy]').forEach(function (b) {
      b.onclick = function () { copyText(b.getAttribute('data-copy'), b, MSG_LAB[L] || MSG_LAB.ar); };
    });
    box.querySelectorAll('[data-aud-set]').forEach(function (b) {
      b.onclick = function () {
        audSet(b.getAttribute('data-aud-set'));
        renderAllPay();
        if (bk && bk.classList.contains('on')) renderBook();
      };
    });
    var bookBtn = document.getElementById(p + 'Book');
    if (bookBtn) bookBtn.onclick = function () { openBook(st.tier); };
    box.querySelectorAll('[data-tier]').forEach(function (b) {
      b.onclick = function () {
        st.tier = b.getAttribute('data-tier');
        renderPay(mountId, aud);
        openBook(st.tier);
      };
    });
    if (payerEl) payerEl.oninput = function () { st.payer = payerEl.value; };
    sumEl.oninput = function () { st.draft.summary = sumEl.value; cntEl.textContent = sumEl.value.length + ' / ' + PAY_MAX; };
    nameEl.oninput = function () { st.draft.name = nameEl.value; };
    phoneEl.oninput = function () { st.draft.phone = phoneEl.value; };
    mailEl.oninput = function () { st.draft.email = mailEl.value; };
    drop.onclick = function (e) { if (e.target === drop || e.target === listEl) fileEl.click(); };
    fileEl.onchange = function () {
      var fs = [].slice.call(fileEl.files || []);
      fs.forEach(function (f) { if (picked.length < 6 && !picked.some(function (x) { return x.name === f.name && x.size === f.size; })) picked.push(f); });
      drawFiles();
    };
    function readB64(f) {
      return new Promise(function (res2, rej) {
        var r = new FileReader();
        r.onload = function () { res2(String(r.result).split(',')[1] || ''); };
        r.onerror = rej;
        r.readAsDataURL(f);
      });
    }
    send.onclick = async function () {
      if (st.busy) return;
      var name = String(nameEl.value || '').trim(), phone = String(phoneEl.value || '').trim();
      var mail = String(mailEl.value || '').trim(), summary = String(sumEl.value || '').trim();
      msg.className = 'hq-pay-msg';
      if (name.length < 3) { fail(T.errName); return; }
      if (phone.replace(/\D/g, '').length < 8) { fail(T.errPhone); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) { fail(T.errMail); return; }
      if (summary.length < 20) { fail(T.errSum); return; }
      var payer = String((payerEl && payerEl.value) || st.payer || '').trim();
      if (st.method === 'paypal') { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payer)) { fail(T.errPayer); return; } }
      else if (payer.replace(/\D/g, '').length < 9) { fail(T.errPayer); return; }
      if (!picked.length) { fail(T.errFile); return; }
      if (picked.some(function (f) { return f.size > 2.5 * 1024 * 1024; })) { fail(T.errBig); return; }
      st.busy = true; send.disabled = true;
      try {
        var r = await fetch('/api/content?__q=1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'start', name: name, phone: phone, email: mail, summary: summary, lang: L, aud: aud, tier: st.tier, method: st.method, payer: payer, hp: hpEl ? hpEl.value : '' }) });
        var j = await r.json();
        if (!j || !j.token) throw new Error('start');
        for (var i = 0; i < picked.length; i++) {
          send.textContent = T.sending + ' ' + (i + 1) + '/' + picked.length;
          var f = picked[i];
          var b64 = await readB64(f);
          var r2 = await fetch('/api/content?__q=1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'file', id: j.id, token: j.token, name: f.name, mime: f.type || 'application/octet-stream', data: b64 }) });
          var j2 = await r2.json();
          if (!j2 || !j2.ok) throw new Error('file');
        }
        var r3 = await fetch('/api/content?__q=1', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'done', id: j.id, token: j.token }) });
        var j3 = await r3.json();
        if (!j3 || !j3.ok) throw new Error('done');
        st.id = j.id; st.token = j.token; st.ref = j.ref || ''; st.name = name; st.done = true; st.busy = false;
        LAST_REF = st.ref || '';
        renderPay(mountId, aud);
        msgCard({ title: T.fee, code: st.ref, lines: [T.refLine] });
      } catch (e) {
        st.busy = false; send.disabled = false; send.textContent = T.send;
        fail(T.errUp);
      }
    };
  }
  function renderAllPay() {
    var a = document.getElementById('hqPay');
    if (a) renderPay('hqPay', a.getAttribute('data-aud'));
    var b = document.getElementById('hqPayBk');
    if (b) renderPay('hqPayBk', b.getAttribute('data-aud'));
  }

  // legacy hooks on old pages now open the single booking window
  window.openModal = function () { openBook('normal'); };
  window.closeModal = function () { closeBook(); };
  window.openPaymentModal = function () { openBook('urgent'); };
  window.closePaymentModal = closeBook;
  window.openServiceModal = function () {};
  window.closeServiceModal = function () {};

  // ---------- contact: call + WhatsApp side by side, footer ----------
  function addFloatCall() {
    var w = document.querySelector('.whatsapp-float');
    if (!w || document.querySelector('.hq-call')) return;
    var cs = getComputedStyle(w), a = document.createElement('a');
    a.className = 'hq-call'; a.href = 'tel:' + TEL; a.setAttribute('aria-label', 'Call'); a.innerHTML = '<i class="fas fa-phone-alt"></i>';
    var side = cs.left !== 'auto' && parseInt(cs.left, 10) < parseInt(cs.right || 9999, 10) ? 'left' : 'right';
    if (cs.right !== 'auto' && cs.left === 'auto') side = 'right';
    a.style[side] = (parseInt(cs[side], 10) + 70) + 'px';
    document.body.appendChild(a);
  }
  function fixFooter() {
    var f = document.querySelector('footer'); if (!f) return;
    var links = f.querySelector('.footer-links');
    if (links && !links.querySelector('.hq-mail')) {
      var mail = document.createElement('a'); mail.className = 'hq-mail'; mail.href = 'mailto:' + MAIL; mail.innerHTML = '<i class="fas fa-envelope"></i> ' + MAIL; links.appendChild(mail);
    }
    var old = f.querySelector('.hq-extra'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'hq-extra';
    d.innerHTML = '<div class="hq-addr"><i class="fas fa-location-dot"></i> ' + esc(t('addr')) + '</div><div class="hq-flinks"><a href="/privacy">' + esc(t('privacy')) + '</a><a href="/terms">' + esc(t('terms')) + '</a></div>';
    if (!f.querySelector('.hq-mobile-actions')) {
      var ar = (typeof lang === 'function' && lang() === 'en');
      var ma = document.createElement('div');
      ma.className = 'hq-mobile-actions';
      ma.innerHTML = '<a href="tel:' + TEL + '"><i class="fas fa-phone-alt"></i> ' + (ar ? 'Call us' : 'اتصل بينا') + '</a>' +
        '<button type="button" class="hq-ma-chat"><i class="fas fa-comment-dots"></i> ' + (ar ? 'Ask the assistant' : 'اسأل المساعد') + '</button>' +
        '<a class="hq-ma-wa" href="https://wa.me/' + String(TEL).replace(/\D/g, '') + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> ' + (ar ? 'WhatsApp' : 'واتساب') + '</a>';
      var chatBtn = ma.querySelector('.hq-ma-chat');
      chatBtn.addEventListener('click', function () {
        var b = document.getElementById('hqChatBtn');
        if (b) b.click();
      });
      f.appendChild(ma);
    }
    var prot = f.querySelector('.protection-notice');
    if (prot) f.insertBefore(d, prot); else f.appendChild(d);
    
  }
  function adminBtn() {
    var on = false, tok = ''; try { on = localStorage.getItem('hq_adm') === '1'; tok = localStorage.getItem('hq_t') || ''; } catch (e) {}
    if (!on || !tok || document.querySelector('.hq-adm')) return;
    fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ action: 'ping' }) }).then(function (r) {
      if (r.status === 401) { try { localStorage.removeItem('hq_t'); localStorage.removeItem('hq_adm'); } catch (e) {} return; }
      if (!r.ok || document.querySelector('.hq-adm')) return;
      var menu = document.querySelector('.nav-menu');
      function item(cls, href, ar, en, fr) { var li = document.createElement('li'); li.className = 'hq-own'; var a = document.createElement('a'); a.className = cls; a.href = href; a.setAttribute('data-ar', ar); a.setAttribute('data-en', en); a.setAttribute('data-fr', fr); a.setAttribute('data-hqk', '__own_' + cls); a.textContent = lang() === 'en' ? en : lang() === 'fr' ? fr : ar; li.appendChild(a); return li; }
      if (menu) {
        menu.appendChild(item('hq-adm', '/control-7f3k9', '⚙ الإعدادات', '⚙ Settings', '⚙ Paramètres'));
        menu.appendChild(item('hq-prev', '/students', '👁 معاينة', '👁 Preview', '👁 Aperçu'));
      } else {
        var a = document.createElement('a'); a.className = 'hq-adm'; a.href = '/control-7f3k9'; a.textContent = '⚙ ' + t('admin'); document.body.appendChild(a);
      }
      var b = document.createElement('button'); b.className = 'hq-edit'; b.textContent = '✏️ تعديل النصوص والصور'; b.onclick = function () { document.body.classList.toggle('hq-editing'); b.textContent = document.body.classList.contains('hq-editing') ? '✔ إنهاء التعديل' : '✏️ تعديل النصوص والصور'; };
      document.body.appendChild(b); wireEditor();
    }).catch(function () {});
  }

  // ---------- admin overrides ----------
  function applyOverrides() {
    var ov = CFG && CFG.ov; if (!ov) return;
    var changed = false;
    document.querySelectorAll('[data-ar]').forEach(function (el) {
      var key = el.getAttribute('data-hqk') || el.getAttribute('data-ar'); el.setAttribute('data-hqk', key);
      var o = ov.t && ov.t[key];
      if (o) { if (o.ar) el.setAttribute('data-ar', o.ar); if (o.en) el.setAttribute('data-en', o.en); if (o.fr) el.setAttribute('data-fr', o.fr); changed = true; }
    });
    document.querySelectorAll('img').forEach(function (im) {
      var key = im.getAttribute('data-hqk') || im.getAttribute('src'); im.setAttribute('data-hqk', key);
      if (ov.i && ov.i[key]) im.src = ov.i[key];
    });
    if (changed && typeof window.setLang === 'function') { try { window.setLang(lang()); } catch (e) {} }
  }
  var edState = null;
  function wireEditor() {
    if (wireEditor.done) return; wireEditor.done = 1;
    document.addEventListener('click', function (e) {
      if (!document.body.classList.contains('hq-editing')) return;
      if (e.target.closest('.hq-edit,.hq-adm,.hq-ed')) return;
      var img = e.target.closest('img'), el = e.target.closest('[data-ar]');
      if (!img && !el) return;
      e.preventDefault(); e.stopPropagation();
      if (img) return editImage(img);
      editText(el);
    }, true);
  }
  function adminApi(body) {
    return fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('hq_t') }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('http_' + r.status); return r.json(); });
  }
  function editText(el) {
    var key = el.getAttribute('data-hqk') || el.getAttribute('data-ar');
    var cur = (CFG.ov.t || {})[key] || { ar: el.getAttribute('data-ar'), en: el.getAttribute('data-en'), fr: el.getAttribute('data-fr') };
    var d = document.createElement('div'); d.className = 'hq-ed';
    d.innerHTML = '<div class="b"><b>تعديل النص</b><br>عربي<textarea id="e_ar"></textarea>English<textarea id="e_en" dir="ltr"></textarea>Français<textarea id="e_fr" dir="ltr"></textarea><button style="background:#1e8e5a;color:#fff" id="e_ok">حفظ</button><button id="e_no">إلغاء</button><button style="background:#c0392b;color:#fff" id="e_rs">رجوع للأصل</button></div>';
    document.body.appendChild(d);
    d.querySelector('#e_ar').value = cur.ar || ''; d.querySelector('#e_en').value = cur.en || ''; d.querySelector('#e_fr').value = cur.fr || '';
    d.querySelector('#e_no').onclick = function () { d.remove(); };
    function save(del) {
      var ov = JSON.parse(JSON.stringify(CFG.ov)); ov.t = ov.t || {}; ov.i = ov.i || {};
      if (del) delete ov.t[key]; else ov.t[key] = { ar: d.querySelector('#e_ar').value, en: d.querySelector('#e_en').value, fr: d.querySelector('#e_fr').value };
      adminApi({ action: 'site_set', ov: ov }).then(function () { CFG.ov = ov; d.remove(); location.reload(); }).catch(function () { alert('فشل الحفظ، سجل دخول الأدمن تاني'); });
    }
    d.querySelector('#e_ok').onclick = function () { save(false); };
    d.querySelector('#e_rs').onclick = function () { save(true); };
  }
  function editImage(img) {
    var key = img.getAttribute('data-hqk') || img.getAttribute('src');
    var url = prompt('رابط الصورة الجديدة (https). اتركه فاضي للرجوع للأصلية:', (CFG.ov.i || {})[key] || '');
    if (url === null) return;
    var ov = JSON.parse(JSON.stringify(CFG.ov)); ov.i = ov.i || {}; ov.t = ov.t || {};
    if (!url) delete ov.i[key]; else if (!/^https:\/\//.test(url)) return alert('لازم الرابط يبدأ بـ https');
    else ov.i[key] = url;
    adminApi({ action: 'site_set', ov: ov }).then(function () { location.reload(); }).catch(function () { alert('فشل الحفظ'); });
  }

  // ---------- certificates (about page) ----------
  var zoom;
  function renderCerts() {
    var box = document.getElementById('hqCerts'); if (!box) return;
    var list = (CFG && CFG.certs && CFG.certs.length) ? CFG.certs : DEF_CERTS, L = lang();
    box.className = 'hq-certs';
    box.innerHTML = '<h2>' + esc(t('certs')) + '</h2><p class="sub">' + esc(t('certsSub')) + '</p><div class="hq-cgrid">' + list.map(function (c, i) {
      var tx = c[L] || c.ar; return '<div class="hq-cc"><img src="' + esc(c.image) + '" alt="' + esc(tx) + '" loading="lazy" data-z="' + i + '"><div>' + esc(tx) + '</div></div>';
    }).join('') + '</div>';
    box.querySelectorAll('img').forEach(function (im) { im.onclick = function () {
      if (document.body.classList.contains('hq-editing')) return;
      if (!zoom) { zoom = document.createElement('div'); zoom.className = 'hq-zoom'; zoom.innerHTML = '<img alt="">'; zoom.onclick = function () { zoom.classList.remove('on'); }; document.body.appendChild(zoom); }
      zoom.querySelector('img').src = im.src; zoom.classList.add('on'); }; });
  }

  // ---------- language by country (first visit only) ----------
  function wrapSetLang() {
    if (typeof window.setLang !== 'function' || window.setLang.__hq) return;
    var orig = window.setLang;
    window.setLang = function (l) { orig.apply(this, arguments); try { localStorage.setItem('hq_lang_set', '1'); } catch (e) {} afterLang(); };
    window.setLang.__hq = 1;
  }
  function afterLang() { renderCerts(); fixFooter(); renderAllPay(); if (bk && bk.classList.contains('on')) renderBook(); var a = document.querySelector('body>.hq-adm'); if (a) a.textContent = '⚙ ' + t('admin'); try { document.dispatchEvent(new CustomEvent('hq:lang', { detail: { lang: lang() } })); } catch (e) {} }

  // ---------- account avatar (students, all pages) ----------
  var ACC_KEY = 'sb-vjzhmbdkrsanzmedremg-auth-token';
  var ACC_URL = 'https://vjzhmbdkrsanzmedremg.supabase.co';
  var ACC_ANON = 'sb_publishable_S7_fqWmzfh-SfpaC5oQ5sg_2JG7Av4D';
  function accToken() {
    try {
      var raw = localStorage.getItem(ACC_KEY);
      if (!raw) return '';
      var j = JSON.parse(raw);
      return (j && (j.access_token || (j.currentSession && j.currentSession.access_token))) || '';
    } catch (e) { return ''; }
  }
  function accStyles() {
    if (document.getElementById('hqAccCss')) return;
    var st = document.createElement('style'); st.id = 'hqAccCss';
    st.textContent = '.hq-acc{position:relative;display:inline-flex;align-items:center;margin-inline-start:8px}.hq-acc-btn{width:44px;height:44px;border-radius:50%;border:2px solid #b59461;background:#b59461;color:#fff;font:inherit;font-weight:700;font-size:1.1rem;cursor:pointer;overflow:hidden;padding:0;display:flex;align-items:center;justify-content:center}.hq-acc-btn img{width:100%;height:100%;object-fit:cover;display:block}.hq-acc-menu{position:absolute;top:52px;inset-inline-end:0;background:#fff;border:1px solid #e3dccb;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.14);min-width:170px;padding:6px;display:none;z-index:1200}.hq-acc.open .hq-acc-menu{display:block}.hq-acc-menu a,.hq-acc-menu button{display:block;width:100%;text-align:start;background:none;border:0;font:inherit;color:#111;padding:10px 12px;border-radius:8px;text-decoration:none;cursor:pointer}.hq-acc-menu a:hover,.hq-acc-menu button:hover{background:#f8f9fa;color:#9c7e4d}';
    document.head.appendChild(st);
  }
  function accountMenu() {
    var tok = accToken();
    var old = document.querySelector('.hq-acc');
    if (!tok) { if (old) old.parentNode.removeChild(old); return; }
    if (old) return;
    fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ action: 'me', dev: window.HQDEV }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.me) return;
        var me = j.me;
        accStyles();
        var header = document.querySelector('header') || document.querySelector('.header');
        if (!header || document.querySelector('.hq-acc')) return;
        var box = document.createElement('div'); box.className = 'hq-acc';
        var initial = (me.name || '').trim().charAt(0) || '؟';
        box.innerHTML = '<button class="hq-acc-btn" type="button" aria-label="الحساب">' +
          (me.photo ? '<img src="' + esc(me.photo) + '" alt="">' : esc(initial)) +
          '</button><div class="hq-acc-menu">' +
          '<a href="/inheritance#student/profile">البروفايل</a>' +
          '<a href="/inheritance#student/memos">مذكراتي</a>' +
          '<button type="button" class="hq-acc-out">تسجيل خروج</button></div>';
        header.appendChild(box);
        box.querySelector('.hq-acc-btn').onclick = function (e) { e.stopPropagation(); box.classList.toggle('open'); };
        document.addEventListener('click', function () { box.classList.remove('open'); });
        box.querySelector('.hq-acc-out').onclick = function () {
          fetch(ACC_URL + '/auth/v1/logout', { method: 'POST', headers: { apikey: ACC_ANON, Authorization: 'Bearer ' + tok } }).catch(function () {}).then(function () {
            try { localStorage.removeItem(ACC_KEY); } catch (e) {}
            location.href = '/';
          });
        };
      }).catch(function () {});
  }
  window.HQAccount = { refresh: function () { var o = document.querySelector('.hq-acc'); if (o) o.parentNode.removeChild(o); accountMenu(); } };

  function mobileNav() {
    var header = document.querySelector('header');
    if (!header) return;
    var menu = header.querySelector('.nav-menu');
    if (!menu) return;
    var burger = header.querySelector('.hq-burger');
    function close() {
      header.classList.remove('hq-nav-open');
      document.body.classList.remove('hq-nav-lock');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    }
    if (!burger) {
      burger = document.createElement('button');
      burger.className = 'hq-burger';
      burger.type = 'button';
      burger.setAttribute('aria-label', 'القائمة');
      burger.setAttribute('aria-expanded', 'false');
      burger.innerHTML = '<span></span><span></span><span></span>';
      header.insertBefore(burger, menu);
      burger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = header.classList.toggle('hq-nav-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.classList.toggle('hq-nav-lock', open);
      });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
      document.addEventListener('click', function (e) {
        if (header.classList.contains('hq-nav-open') && !header.contains(e.target)) close();
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    var langBox = header.querySelector('.lang-switcher');
    var mq = window.matchMedia('(max-width: 768px)');
    function place() {
      if (!langBox) return;
      if (mq.matches) {
        if (!menu.contains(langBox)) {
          var li = document.createElement('li');
          li.className = 'hq-lang-li';
          li.appendChild(langBox);
          menu.appendChild(li);
        }
      } else {
        var holder = langBox.closest('.hq-lang-li');
        if (holder) {
          header.appendChild(langBox);
          if (holder.parentNode) holder.parentNode.removeChild(holder);
        }
        close();
      }
    }
    place();
    if (mq.addEventListener) mq.addEventListener('change', place);
    else if (mq.addListener) mq.addListener(place);
  }

  function init() {
    wrapSetLang(); addFloatCall(); fixFooter(); mobileNav(); adminBtn(); renderCerts(); accountMenu();
    // site assistant (free, browser-side): loaded on every page
    try {
      if (!document.querySelector('script[data-hq-chat]')) {
        var cs = document.createElement('script'); cs.src = '/chat.js'; cs.defer = true; cs.setAttribute('data-hq-chat', '1'); document.head.appendChild(cs);
      }
    } catch (e) {}
    // buttons that open the booking window
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hq-book]'); if (b) { e.preventDefault(); openBook(b.getAttribute('data-hq-book')); }
    });
    var dev = window.HQDEV;
    fetch('/api/site?dev=' + encodeURIComponent(dev)).then(function (r) { return r.json(); }).then(function (j) {
      CFG = j; window.HQCFG = j;
      // بيانات الدفع بتيجي من السيرفر (/api/site)، والكود هنا احتياطي لو السيرفر رجّع فاضي.
      if (j.pay) PAY_LINKS.paypal = j.pay;
      if (j.pay_urgent) PAY_LINKS.paypal_urgent = j.pay_urgent;
      if (j.remitly) PAY_LINKS.remitly = j.remitly;
      if (j.wallet) PAY_LINKS.wallet = j.wallet;
      var first = false; try { first = !localStorage.getItem('siteLang') && !localStorage.getItem('hq_lang_set'); } catch (e) {}
      if (first && j.lang && j.lang !== lang() && typeof window.setLang === 'function') { try { window.setLang(j.lang); } catch (e) {} }
      // أول وصول بس: الزائر من بره مصر يبدأ من صفحة الأجانب. بعد ما يختار بنفسه، الاختيار بيلغي الـ IP.
      try {
        var pth = location.pathname.replace(/\.html$/, '');
        if (!audStored() && j.country && j.country !== 'EG' && (pth === '/' || pth === '/index' || pth === '')) { location.replace('/foreigners-services'); return; }
      } catch (e) {}
      applyOverrides(); renderCerts(); renderAllPay();
      if (bk && bk.classList.contains('on')) renderBook();
    }).catch(function () {});
    // admin pages: mark this device as owner device
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();

/* ---------- «ركن الطلبة» in the header menu on every page ---------- */
(function () {
  function addTab() {
    var menu = document.querySelector('header .nav-menu') || document.querySelector('.nav-menu');
    if (!menu || menu.querySelector('a[href="/students"]')) return;
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '/students';
    a.setAttribute('data-ar', '🎓 ركن الطلبة');
    a.setAttribute('data-en', "🎓 Students' Corner");
    a.setAttribute('data-fr', '🎓 Espace Étudiants');
    if (location.pathname.replace(/\.html$/, '') === '/students') a.className = 'active';
    var lg = 'ar'; try { lg = localStorage.getItem('siteLang') || 'ar'; } catch (e) {}
    a.textContent = lg === 'en' ? "🎓 Students' Corner" : lg === 'fr' ? '🎓 Espace Étudiants' : '🎓 ركن الطلبة';
    li.appendChild(a);
    var anchor = menu.querySelector('a[href="/inheritance"]');
    if (anchor && anchor.parentNode) anchor.parentNode.parentNode.insertBefore(li, anchor.parentNode.nextSibling);
    else menu.appendChild(li);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addTab); else addTab();
})();

/* ---------- HQ_MARK_ACTIVE: highlight the nav item of the page you are on ---------- */
(function () {
  function mark() {
    var path = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    if (path === '/memo') path = '/students'; /* the memo lives inside ركن الطلبة */
    if (path === '/article-detail') path = '/articles';
    if (path === '/subject') path = '/students';
    var links = document.querySelectorAll('header .nav-menu a, .nav-menu a');
    for (var i = 0; i < links.length; i++) {
      var h = (links[i].getAttribute('href') || '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
      if (h === path) links[i].className = 'active';
      else if (links[i].className === 'active') links[i].className = '';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
})();

/* deployment nudge: preview env ADMIN_PASSWORD added 2026-12-11T21:52Z */
