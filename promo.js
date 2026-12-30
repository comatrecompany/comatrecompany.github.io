/* ==========================================================================
   كوماتري — شريط العروض المتحرك (الصفحة الرئيسية) + شريط صور التدريبات
   --------------------------------------------------------------------------
   عشان تغيّر العرض بعد كده: عدّل PROMO تحت وبس.
     enabled      = true / false        (قفل الشريط خالص)
     startAt      = وقت بداية العرض     (بيتظبط يوم النشر)
     durationDays = مدة العرض بالأيام    (الشريط بيختفي لوحده بعد انتهاء المدة)
     speed        = سرعة الحركة بالبكسل في الثانية (مرجع ليدي: 55)
     href         = لينك الشريط (صفحة الكورس)
     msg1/msg2    = الرسالتين، وshort للنسخة القصيرة على الموبايل
   عشان تضيف صور التدريبات: حط مسارات الصور في TRAINING_IMAGES (سطر لكل صورة)
   ========================================================================== */
(function () {
  'use strict';

  var PROMO = {
    enabled: true,
    startAt: '2026-12-30T17:11:00+02:00',
    durationDays: 7,
    speed: 55,
    href: 'training.html?course=Data%20Analysis%20Course%202026',
    msg1: {
      ar: 'خصم ٥٠٪ على كورس تحليل البيانات',
      en: '50% off the Data Analysis course',
      arShort: 'خصم ٥٠٪ على كورس البيانات',
      enShort: '50% off the Data course'
    }
  };

  /* صور التدريبات — مثال: 'media/train-1.jpg' */
  var TRAINING_IMAGES = [];

  function isEn() {
    var h = document.documentElement;
    return h.getAttribute('lang') === 'en' || h.classList.contains('en');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toAr(v) {
    var map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(v).replace(/[0-9]/g, function (d) { return map[+d]; });
  }
  function num(v) { return isEn() ? String(v) : toAr(v); }
  function isShort() {
    return !!(window.matchMedia && window.matchMedia('(max-width:600px)').matches);
  }

  var bar, marq, track, count, timer, endsAt, lastDays = -1;

  function endTime() {
    var s = new Date(PROMO.startAt).getTime();
    if (isNaN(s)) return NaN;
    return s + PROMO.durationDays * 86400000;
  }
  function daysLeft() {
    return Math.ceil((endsAt - Date.now()) / 86400000);
  }
  function arDays(d) {
    if (d === 1) return 'يوم';
    if (d === 2) return 'يومين';
    if (d >= 3 && d <= 10) return 'أيام';
    return 'يوم';
  }
  function msgs() {
    var en = isEn(), short = isShort(), d = daysLeft();
    var m1 = en ? (short ? PROMO.msg1.enShort : PROMO.msg1.en)
                : (short ? PROMO.msg1.arShort : PROMO.msg1.ar);
    var m2;
    if (en) {
      m2 = d >= 2 ? (short ? 'Ends in ' + d + ' days' : 'Offer ends in ' + d + ' days')
                  : (d === 1 ? (short ? 'Ends tomorrow' : 'Offer ends tomorrow')
                             : (short ? 'Ends today' : 'Offer ends today'));
    } else {
      m2 = d >= 2 ? (short ? 'ينتهي بعد ' + num(d) + ' ' + arDays(d) : 'العرض ينتهي بعد ' + num(d) + ' ' + arDays(d))
                  : (d === 1 ? (short ? 'ينتهي غدًا' : 'العرض ينتهي غدًا')
                             : (short ? 'ينتهي اليوم' : 'العرض ينتهي اليوم'));
    }
    return [m1, m2];
  }

  function cells() {
    var L = isEn() ? { d: 'd', h: 'h', m: 'm', s: 's' } : { d: 'ي', h: 'س', m: 'د', s: 'ث' };
    return '<b data-u="d">00</b><u>' + L.d + '</u>' +
           '<b data-u="h">00</b><u>' + L.h + '</u>' +
           '<b data-u="m">00</b><u>' + L.m + '</u>' +
           '<b data-u="s">00</b><u>' + L.s + '</u>';
  }

  function tickCount() {
    if (!endsAt || !count) return;
    var left = endsAt - Date.now();
    if (left < 0) left = 0;
    var s = Math.floor(left / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;
    var map = { d: d, h: h, m: m, s: s };
    var bs = count.querySelectorAll('b');
    for (var i = 0; i < bs.length; i++) {
      var u = bs[i].getAttribute('data-u');
      if (map[u] != null) { var v = pad(map[u]); bs[i].textContent = isEn() ? v : toAr(v); }
    }
  }

  function render() {
    if (!bar || !track) return;
    var m = msgs();
    var sep = '<span class="psep" aria-hidden="true">✦</span>';
    var pair = '<span class="pmsg">' + esc(m[0]) + '</span>' + sep +
               '<span class="pmsg">' + esc(m[1]) + '</span>' + sep;

    /* نقيس عرض الزوج مرة واحدة عشان نعرف نكرره كفاية لتغطية الشريط */
    var probe = document.createElement('div');
    probe.className = 'pgroup';
    probe.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0;pointer-events:none';
    probe.innerHTML = pair;
    marq.appendChild(probe);
    var pairW = probe.offsetWidth || 220;
    marq.removeChild(probe);

    var barW = marq.clientWidth || 800;
    var n = Math.max(2, Math.min(12, Math.ceil((barW * 1.25) / Math.max(pairW, 1))));
    var one = '';
    for (var i = 0; i < n; i++) one += pair;

    track.innerHTML = '<div class="pgroup">' + one + '</div>' +
                      '<div class="pgroup" aria-hidden="true">' + one + '</div>';

    var g = track.firstChild.offsetWidth || pairW * n;
    var dur = Math.max(8, g / (PROMO.speed || 55));
    track.style.setProperty('--dur', dur.toFixed(2) + 's');

    if (count) count.innerHTML = cells();
    lastDays = daysLeft();
    tickCount();
  }

  function setOffset() {
    try {
      document.documentElement.style.setProperty('--promoH', (bar && !bar.hidden ? bar.offsetHeight : 0) + 'px');
    } catch (e) {}
  }

  function kill() {
    if (timer) { clearInterval(timer); timer = null; }
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    try { document.documentElement.style.setProperty('--promoH', '0px'); } catch (e) {}
  }

  function init() {
    bar = document.getElementById('promoBar');
    if (!bar) return;
    if (!PROMO.enabled) { kill(); return; }
    endsAt = endTime();
    if (!endsAt || isNaN(endsAt) || Date.now() >= endsAt) { kill(); return; }
    try { if (sessionStorage.getItem('comatrePromoOff') === '1') { kill(); return; } } catch (e) {}

    marq = bar.querySelector('.pmarq');
    track = bar.querySelector('.ptrack');
    count = bar.querySelector('.pcount');

    var cover = bar.querySelector('.pcover');
    if (cover && PROMO.href) cover.setAttribute('href', PROMO.href);

    render();
    bar.hidden = false;
    setOffset();

    timer = setInterval(function () {
      if (Date.now() >= endsAt) { kill(); return; }
      tickCount();
      if (daysLeft() !== lastDays) render();  /* النص بيتحدّث كل ما يوم يعدّي */
    }, 1000);

    bar.querySelector('.pclose').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      try { sessionStorage.setItem('comatrePromoOff', '1'); } catch (err) {}
      kill();
    });

    /* لو الزائر بدّل اللغة، نعيد بناء الرسائل باللغة التانية */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (bar && bar.parentNode) render(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'class'] });
    }

    /* الخط بيغيّر عرض النص، فبنعيد القياس بعد ما يحمّل */
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { if (bar && bar.parentNode) render(); });
    }
    window.addEventListener('load', function () { if (bar && bar.parentNode) render(); });

    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (!bar || !bar.parentNode) return;
        setOffset();
        render();
      }, 200);
    });
  }

  /* شريط صور التدريبات: مخفي لحد ما الصور تتضاف في TRAINING_IMAGES */
  function strip() {
    var host = document.getElementById('trainStrip');
    if (!host || !TRAINING_IMAGES.length) return;
    var row = '';
    for (var i = 0; i < TRAINING_IMAGES.length; i++) {
      row += '<img src="' + TRAINING_IMAGES[i] + '" alt="من تدريبات كوماتري" loading="lazy">';
    }
    host.innerHTML = '<div class="tstrip-row">' + row + row + '</div>';
    host.hidden = false;
  }

  function boot() { init(); strip(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
