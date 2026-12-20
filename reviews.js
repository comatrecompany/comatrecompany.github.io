/* Comatre — تقييمات وآراء العملاء على بروفايل كل مستشار ومدرب
   البيانات في window.REVIEWS تحت، ومفتاحها اسم الشخص زي ما هو مكتوب في team.js
   كل تقييم: {n:"اسم العميل", r:5 (من 1 لـ 5), t:"نص الرأي", c:"الشركة / المسمى (اختياري)", d:"2026-12-20"} */
window.REVIEWS = window.REVIEWS || {
  "د. أحمد مختار": [
    {n: "محمود العبد", r: 5, c: "مدير موارد بشرية، كوماتري", t: "جلسة التشخيص مع د. أحمد مختار رتبت أولوياتنا للسنة، وخرجنا بهيكل واضح لكل دور.", d: "2026-12-20"}
  ],
  "د. محمد حنفي": [
    {n: "زينب شرف", r: 5, c: "مسؤولة تعيينات", t: "تدريب إدارة المقابلات غيّر طريقة اختيارنا للمرشحين، وقلّل إعادة التعيين.", d: "2026-12-20"}
  ],
  "د. رشا شوقي": [
    {n: "آيات أشرف", r: 4, c: "تلي سيلز، كوماتري", t: "شرح الباقات كان واضح وسريع، وعرفت أرد على اعتراضات العملاء بثقة.", d: "2026-12-20"}
  ]
};

(function () {
  var CSS = ''
    + '.rvsec .rv-sum{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#f6f8f5;border:1px solid #e6efe2;border-radius:12px;padding:12px 14px;margin:0 0 14px}'
    + '.rv-avg{font-size:26px;font-weight:800;color:#2f7a20;line-height:1}'
    + '.rv-meta{font-size:13px;font-weight:700;color:#5c6663}'
    + '.rv-stars{position:relative;display:inline-block;direction:ltr;unicode-bidi:isolate;font-size:16px;letter-spacing:2px;color:#d8ded9;line-height:1;white-space:nowrap}'
    + '.rv-stars .rv-on{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;color:#f0a51e;width:var(--p,0%)}'
    + '.rv-list{display:grid;gap:10px}'
    + '.rv-card{border:1px solid #e6efe2;border-radius:12px;padding:12px 14px;background:#fff}'
    + '.rv-h{display:flex;justify-content:space-between;gap:10px;align-items:baseline;margin:0 0 4px}'
    + '.rv-n{font-weight:800;color:#2b3336;font-size:14.5px}'
    + '.rv-d{font-size:11.5px;color:#8a938f;font-weight:700}'
    + '.rv-c{font-size:12px;color:#6d7773;font-weight:700}'
    + '.rv-t{margin:6px 0 0;font-size:14px;line-height:1.85;color:#3c4448}'
    + '.rv-empty{font-size:13.5px;color:#6d7773;background:#f6f8f5;border:1px dashed #cfe0c8;border-radius:12px;padding:12px 14px}'
    + '.rv-add{margin:14px 0 0;border-top:1px dashed #d5dad7;padding-top:12px}'
    + '.rv-addbtn{background:#f1f6ef!important;color:#2f7a20!important;border:1.5px solid #cfe0c8!important;border-radius:10px!important;padding:9px 16px!important;font:inherit;font-size:13px!important;font-weight:800!important;cursor:pointer}'
    + '.rv-form{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;margin:10px 0 0}'
    + '.rv-form input,.rv-form select,.rv-form textarea{border:1.5px solid #d5dad7;border-radius:10px;padding:9px 10px;font:inherit;font-size:13.5px;background:#fafbfa;width:100%;box-sizing:border-box}'
    + '.rv-form .rv-w{grid-column:1/-1}'
    + '.rv-form textarea{min-height:72px;resize:vertical}'
    + '.rv-save{grid-column:1/-1;background:linear-gradient(135deg,#62ba47,#4e9e38)!important;color:#fff!important;border:0!important;border-radius:10px!important;padding:11px 18px!important;font:inherit;font-size:14px!important;font-weight:800!important;cursor:pointer}'
    + '.rv-out{margin:10px 0 0;background:#f6f8f5;border:1px solid #e6efe2;border-radius:10px;padding:10px 12px}'
    + '.rv-out p{margin:0 0 8px;font-size:12.5px;color:#4a5452;font-weight:700;line-height:1.7}'
    + '.rv-code{width:100%;box-sizing:border-box;font:12px/1.6 monospace;border:1px solid #d5dad7;border-radius:8px;padding:8px;background:#fff;direction:ltr;text-align:left;min-height:64px}'
    + '.rv-copy{margin:8px 0 0;background:#fff!important;border:1.5px solid #cfe0c8!important;color:#2f7a20!important;border-radius:8px!important;padding:7px 14px!important;font:inherit;font-size:12.5px!important;font-weight:800!important;cursor:pointer}'
    + '.rv-del{background:none!important;border:0!important;color:#b4472f!important;font:inherit;font-size:11.5px!important;font-weight:800!important;cursor:pointer;padding:0!important;margin-inline-start:8px}'
    + '@media(max-width:520px){.rv-form{grid-template-columns:1fr}}';

  function addCSS() {
    if (document.getElementById('rvcss')) return;
    var s = document.createElement('style');
    s.id = 'rvcss';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function canon(name) { return String(name || '').replace(/^د\.\s*/, '').trim(); }

  function seeded(name) {
    var R = window.REVIEWS || {}, alt = canon(name);
    for (var k in R) { if (canon(k) === alt && R[k] && R[k].length) return R[k]; }
    return [];
  }

  function drafts(name) {
    try { return JSON.parse(localStorage.getItem('rv2:' + canon(name)) || '[]') || []; } catch (e) { return []; }
  }

  function saveDrafts(name, arr) {
    try { localStorage.setItem('rv2:' + canon(name), JSON.stringify(arr)); } catch (e) {}
  }

  function all(name) { return seeded(name).concat(drafts(name)); }

  function stars(r) {
    var p = Math.max(0, Math.min(5, Number(r) || 0)) / 5 * 100;
    return '<span class="rv-stars" style="--p:' + p + '%" aria-label="' + (Number(r) || 0) + ' من 5"><span class="rv-on">★★★★★</span>★★★★★</span>';
  }

  function isAdmin() { try { return typeof role === 'function' && role() === 'admin'; } catch (e) { return false; } }

  function block(name) {
    addCSS();
    var list = all(name);
    var admin = isAdmin();
    if (!list.length && !admin) return '';
    var avg = 0, sum = 0;
    list.forEach(function (x) { sum += Math.max(1, Math.min(5, Number(x.r) || 5)); });
    avg = list.length ? (sum / list.length) : 0;
    var html = '<div class="bs rvsec" data-rv="' + esc(name) + '"><h4>تقييمات وآراء العملاء</h4>';
    if (list.length) {
      html += '<div class="rv-sum"><span class="rv-avg">' + avg.toFixed(1) + '</span>' + stars(avg)
        + '<span class="rv-meta">من 5 · ' + list.length + (list.length === 1 ? ' تقييم' : ' تقييمات') + '</span></div>';
      html += '<div class="rv-list">' + list.map(function (x, i) {
        return '<div class="rv-card"><div class="rv-h"><span class="rv-n">' + esc(x.n || 'عميل') + '</span><span class="rv-d">' + esc(x.d || '') + '</span></div>'
          + (x.c ? '<div class="rv-c">' + esc(x.c) + '</div>' : '')
          + '<div style="margin:4px 0 0">' + stars(x.r) + '</div>'
          + '<p class="rv-t">' + esc(x.t) + '</p>'
          + (x.draft ? '<button type="button" class="rv-del" data-i="' + (i - seeded(name).length) + '">حذف المسودة</button>' : '')
          + '</div>';
      }).join('') + '</div>';
    } else {
      html += '<div class="rv-empty">لسه مفيش تقييمات منشورة. التقييمات بتتضاف من إدارة كوماتري بعد كل تعامل.</div>';
    }
    if (admin) {
      html += '<div class="rv-add"><button type="button" class="rv-addbtn">+ أضف تقييم</button>'
        + '<div class="rv-form" hidden>'
        + '<input class="rv-f-n" placeholder="اسم العميل" maxlength="60">'
        + '<input class="rv-f-c" placeholder="الشركة / المسمى (اختياري)" maxlength="60">'
        + '<select class="rv-f-r"><option value="5">5 نجوم — ممتاز</option><option value="4">4 نجوم — كويس جدًا</option><option value="3">3 نجوم</option><option value="2">نجمتين</option><option value="1">نجمة</option></select>'
        + '<textarea class="rv-f-t rv-w" placeholder="نص رأي العميل" maxlength="600"></textarea>'
        + '<button type="button" class="rv-save">حفظ التقييم</button>'
        + '<div class="rv-out" hidden><p>التقييم ظاهر عندك على الجهاز ده بس. عشان يظهر لكل الزوار، انسخ السطر ده وحطه في ملف <b>reviews.js</b> (أو ابعته لفريق الموقع):</p><textarea class="rv-code" readonly></textarea><button type="button" class="rv-copy">نسخ السطر</button></div>'
        + '</div></div>';
    }
    return html + '</div>';
  }

  function wireCopy(out) {
    var cp = out.querySelector('.rv-copy');
    if (!cp) return;
    cp.onclick = function () {
      var ta = out.querySelector('.rv-code');
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      if (navigator.clipboard) { try { navigator.clipboard.writeText(ta.value); } catch (e) {} }
      cp.textContent = 'اتنسخ ✓';
      setTimeout(function () { cp.textContent = 'نسخ السطر'; }, 2000);
    };
  }

  function bind(name, root) {
    var sec = root.querySelector('.rvsec[data-rv="' + name.replace(/"/g, '\\"') + '"]') || root.querySelector('.rvsec');
    if (!sec) return;
    var addBtn = sec.querySelector('.rv-addbtn');
    var form = sec.querySelector('.rv-form');
    if (addBtn && form) addBtn.addEventListener('click', function () {
      form.hidden = !form.hidden;
      if (!form.hidden) { var i = form.querySelector('.rv-f-n'); if (i) i.focus(); }
    });
    var save = sec.querySelector('.rv-save');
    if (save) save.addEventListener('click', function () {
      var n = (sec.querySelector('.rv-f-n').value || '').trim();
      var c = (sec.querySelector('.rv-f-c').value || '').trim();
      var r = Number(sec.querySelector('.rv-f-r').value || 5);
      var t = (sec.querySelector('.rv-f-t').value || '').trim();
      if (!n || !t) { alert('اكتب اسم العميل ونص الرأي.'); return; }
      var d = new Date();
      var ds = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var arr = drafts(name);
      arr.push({ n: n, r: r, t: t, c: c, d: ds, draft: 1 });
      saveDrafts(name, arr);
      var line = '"' + canon(name) + '": [{n: ' + JSON.stringify(n) + ', r: ' + r + ', t: ' + JSON.stringify(t) + (c ? ', c: ' + JSON.stringify(c) : '') + ', d: "' + ds + '"}]';
      var wrap = sec.parentNode;
      var tmp = document.createElement('div');
      tmp.innerHTML = block(name);
      var fresh = tmp.firstElementChild;
      wrap.replaceChild(fresh, sec);
      bind(name, wrap);
      var form2 = fresh.querySelector('.rv-form');
      if (form2) form2.hidden = false;
      var out = fresh.querySelector('.rv-out');
      if (out) { out.hidden = false; out.querySelector('.rv-code').value = line; wireCopy(out); }
      try { fresh.scrollIntoView({ block: 'nearest' }); } catch (e) {}
    });
    [].slice.call(sec.querySelectorAll('.rv-del')).forEach(function (b) {
      b.addEventListener('click', function () {
        var arr = drafts(name);
        var i = Number(b.dataset.i);
        if (i >= 0 && i < arr.length) { arr.splice(i, 1); saveDrafts(name, arr); }
        var wrap = sec.parentNode;
        var tmp = document.createElement('div');
        tmp.innerHTML = block(name);
        sec.parentNode.replaceChild(tmp.firstElementChild, sec);
        bind(name, wrap);
      });
    });
  }

  function wrapBio() {
    if (typeof window.bioOpen !== 'function' || window.bioOpen.__rv) return false;
    var orig = window.bioOpen;
    window.bioOpen = function (n) {
      orig(n);
      try {
        var bb = document.querySelector('#bov .bb');
        if (!bb) return;
        var html = block(n);
        if (!html) return;
        bb.insertAdjacentHTML('beforeend', html);
        bind(n, bb);
      } catch (e) {}
    };
    window.bioOpen.__rv = 1;
    return true;
  }

  if (!wrapBio()) {
    var tries = 0;
    var t = setInterval(function () { if (wrapBio() || ++tries > 60) clearInterval(t); }, 60);
    document.addEventListener('DOMContentLoaded', wrapBio);
    window.addEventListener('load', wrapBio);
  }
})();
