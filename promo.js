/* ==========================================================================
   كوماتري — بانر العروض (الصفحة الرئيسية) + شريط صور التدريبات
   --------------------------------------------------------------------------
   عشان تغيّر العرض بعد كده: عدّل OFFERS تحت وبس.
     enabled      = true / false        (قفل البانر خالص)
     startAt      = وقت بداية العرض     (بيتظبط يوم النشر)
     durationDays = مدة العرض بالأيام    (البانر بيختفي لوحده بعد انتهاء المدة)
     offers[]     = عرض أو أكتر — لو أكتر من واحد بيتقلبوا لوحدهم كل rotateSeconds
   عشان تضيف صور التدريبات: حط مسارات الصور في TRAINING_IMAGES (سطر واحد لكل صورة)
   ========================================================================== */
(function () {
  var PROMO = {
    enabled: true,
    startAt: '2026-12-30T17:11:00+02:00',
    durationDays: 7,
    rotateSeconds: 6,
    offers: [
      {
        href: 'training.html?course=Data%20Analysis%20Course%202026',
        ar: { tag: 'عرض خاص', title: 'خصم 50% على كورس تحليل البيانات', note: 'لفترة محدودة', cta: 'احجز مكانك الآن' },
        en: { tag: 'Special offer', title: '50% off the Data Analysis course', note: 'Limited time', cta: 'Book your place' }
      }
    ]
  };

  /* صور التدريبات — مثال: 'media/train-1.jpg' */
  var TRAINING_IMAGES = [];

  var LBL = {
    ar: { ends: 'ينتهي خلال', d: 'يوم', h: 'ساعة', m: 'دقيقة', s: 'ثانية', close: 'إغلاق البانر' },
    en: { ends: 'Ends in', d: 'DAYS', h: 'HRS', m: 'MIN', s: 'SEC', close: 'Close banner' }
  };

  function isEn() {
    var h = document.documentElement;
    return h.getAttribute('lang') === 'en' || h.classList.contains('en');
  }
  function txt() { return isEn() ? 'en' : 'ar'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var bar, slides, endsAt, timer, rotTimer, idx = 0;

  function endTime() {
    var s = new Date(PROMO.startAt).getTime();
    if (isNaN(s)) return NaN;
    return s + PROMO.durationDays * 86400000;
  }

  function kill() {
    if (timer) clearInterval(timer);
    if (rotTimer) clearInterval(rotTimer);
    timer = rotTimer = null;
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  }

  function slideHTML(o) {
    var L = LBL[txt()], t = o[txt()] || o.ar;
    return '<div class="pslide">' +
      '<span class="ptag">' + t.tag + '</span>' +
      '<span class="ptxt"><b class="ptitle">' + t.title + '</b>' +
      '<i class="pnote">' + t.note + '</i></span>' +
      '<i class="pends">' + L.ends + '</i>' +
      '<span class="pcount" dir="ltr" aria-live="off">' +
        '<span class="cd"><b data-u="d">00</b><u>' + L.d + '</u></span>' +
        '<span class="cd"><b data-u="h">00</b><u>' + L.h + '</u></span>' +
        '<span class="cd"><b data-u="m">00</b><u>' + L.m + '</u></span>' +
        '<span class="cd"><b data-u="s">00</b><u>' + L.s + '</u></span>' +
      '</span>' +
      '<a class="pcta" href="' + o.href + '">' + t.cta + ' <span aria-hidden="true">←</span></a>' +
      '</div>';
  }

  function render() {
    var html = '';
    for (var i = 0; i < PROMO.offers.length; i++) html += slideHTML(PROMO.offers[i]);
    slides.innerHTML = html;
    var dots = bar.querySelector('.pdots');
    if (PROMO.offers.length > 1) {
      var d = '';
      for (var j = 0; j < PROMO.offers.length; j++) d += '<i' + (j === idx ? ' class="on"' : '') + '></i>';
      dots.innerHTML = d;
      dots.hidden = false;
    } else { dots.innerHTML = ''; dots.hidden = true; }
    bar.querySelector('.pclose').setAttribute('aria-label', LBL[txt()].close);
    show(idx);
  }

  function show(n) {
    idx = n % PROMO.offers.length;
    var all = slides.querySelectorAll('.pslide');
    for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', i === idx);
    var dots = bar.querySelectorAll('.pdots i');
    for (var k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === idx);
    tick();
  }

  function tick() {
    if (!endsAt) return;
    var left = endsAt - Date.now();
    if (left <= 0) { kill(); return; }
    var cur = slides.querySelector('.pslide.on');
    if (!cur) return;
    var s = Math.floor(left / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;
    var map = { d: d, h: h, m: m, s: s };
    var cells = cur.querySelectorAll('.cd b');
    for (var i = 0; i < cells.length; i++) {
      var u = cells[i].getAttribute('data-u');
      cells[i].textContent = pad(map[u]);
    }
  }

  function init() {
    bar = document.getElementById('promoBar');
    if (!bar) return;
    if (!PROMO.enabled || !PROMO.offers || !PROMO.offers.length) { kill(); return; }
    endsAt = endTime();
    if (!endsAt || Date.now() >= endsAt) { kill(); return; }
    try { if (sessionStorage.getItem('comatrePromoOff') === '1') { kill(); return; } } catch (e) {}

    slides = bar.querySelector('.pslides');
    render();
    bar.hidden = false;
    bar.classList.add('on');

    timer = setInterval(tick, 1000);
    if (PROMO.offers.length > 1) {
      rotTimer = setInterval(function () { show(idx + 1); }, Math.max(3, PROMO.rotateSeconds) * 1000);
    }

    bar.querySelector('.pclose').addEventListener('click', function () {
      try { sessionStorage.setItem('comatrePromoOff', '1'); } catch (e) {}
      kill();
    });

    /* لو الزائر بدّل اللغة، نعيد رسم نصوص البانر بالإنجليزي/العربي */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (bar && bar.parentNode) render(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'class'] });
    }
  }

  /* شريط صور التدريبات: مخفي لحد ما الصور تتضاف في TRAINING_IMAGES */
  function strip() {
    var host = document.getElementById('trainStrip');
    if (!host || !TRAINING_IMAGES.length) return;
    var row = '';
    for (var i = 0; i < TRAINING_IMAGES.length; i++) {
      row += '<img src="' + TRAINING_IMAGES[i] + '" alt="من تدريبات كوماتري" loading="lazy">';
    }
    /* الصف بيتكرر مرتين عشان الحركة تبقى متصلة */
    host.innerHTML = '<div class="tstrip-row">' + row + row + '</div>';
    host.hidden = false;
  }

  function boot() { init(); strip(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
