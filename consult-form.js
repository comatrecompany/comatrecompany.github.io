/* Comatre — تحديث فورم «اطلب استشارة الآن»
   بيضيف: المسمى الوظيفي، حجم البيزنس (اختياري)، نوع الصناعة/القطاع، أهم التحديات (كتابة حرة)، نوع المشكلة (اختيار متعدد)
   وبيشيل أي مسميات ليها علاقة بالأطباء والعيادات من «نوع الطالب». */
(function () {
  var JOBS = ["مدير شركة / مدير عام", "مدير تنفيذي", "رئيس مجلس إدارة", "مدير موارد بشرية", "مدير مالي", "مدير تسويق", "مدير مبيعات", "مدير عمليات / إنتاج", "صاحب عمل / شريك", "موظف", "أخرى"];
  var SECT = ["صناعي", "تجاري", "طبي / صحي", "خدمي", "تعليمي", "تقني / برمجيات", "غذائي", "مقاولات / عقارات", "سياحي / مطاعم", "غيره"];
  var PROB = ["مالية", "إدارية", "تعامل مع جهات حكومية", "تعامل مع التأمينات", "موارد بشرية", "تسويقية", "تشغيلية", "أخرى"];

  var CSS = ''
    + '.rqv2-full{grid-column:1/-1}'
    + '.rqv2-lbl{font-size:13px;font-weight:700;color:var(--ink2,#3c4448);margin:0 0 6px}'
    + '.rqv2-hint{font-size:11.5px;font-weight:600;color:#7b8481;margin:4px 0 0}'
    + '.rqv2-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}'
    + '.rqv2-chip{border:1.5px solid #d5dad7!important;background:#fafbfa!important;color:#3c4448!important;border-radius:999px!important;padding:8px 15px!important;font:inherit;font-size:13px!important;font-weight:700!important;cursor:pointer;box-shadow:none!important;transition:.18s}'
    + '.rqv2-chip:hover{border-color:var(--g1,#62ba47)!important;color:#2f7a20!important;background:#f3f9ef!important}'
    + '.rqv2-chip.on{background:#e7f2e1!important;border-color:var(--g1,#62ba47)!important;color:#2f7a20!important}'
    + '.rqv2-chip.on:before{content:"✓ ";font-weight:800}';

  function addCSS() {
    if (document.getElementById('rqv2css')) return;
    var s = document.createElement('style');
    s.id = 'rqv2css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function opts(a) {
    return a.map(function (x) { return '<option>' + x + '</option>'; }).join('');
  }

  function install() {
    var f = document.getElementById('rqForm');
    if (!f || f.dataset.rqv2) return;
    f.dataset.rqv2 = '1';
    addCSS();

    /* ١. نوع الطالب: مسميات أفراد وشركات فقط، بدون أطباء أو عيادات */
    var t = f.querySelector('select[name="النوع"]');
    if (t) {
      var cur = t.value;
      t.innerHTML = '<option value="">اختر</option><option>شركة</option><option>مؤسسة / جهة</option><option>فرد</option>';
      if (cur) t.value = cur;
    }

    /* اسم الجهة / العيادة ← اسم الشركة / الجهة */
    var org = f.querySelector('input[name="الجهة"]');
    if (org) {
      var ol = org.closest('label');
      if (ol && ol.firstChild && ol.firstChild.nodeType === 3) ol.firstChild.nodeValue = 'اسم الشركة / الجهة';
    }

    /* ٢-٥. الحقول الجديدة بعد البريد الإلكتروني */
    var mail = f.querySelector('input[name="email"]');
    if (mail && mail.closest('label') && !f.querySelector('[name="حجم البيزنس"]')) {
      mail.closest('label').insertAdjacentHTML('afterend',
        '<label>المسمى الوظيفي<select name="المسمى الوظيفي" style="width:100%;padding:10px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;font:inherit;box-sizing:border-box"><option value="">اختر</option>' + opts(JOBS) + '</select></label>'
        + '<label>نوع الصناعة / القطاع<select name="نوع الصناعة" style="width:100%;padding:10px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;font:inherit;box-sizing:border-box"><option value="">اختر</option>' + opts(SECT) + '</select></label>'
        + '<label class="rqv2-full">حجم البيزنس (اختياري)<input name="حجم البيزنس" type="number" min="1" step="1" inputmode="numeric" placeholder="عدد الموظفين التقريبي" style="width:100%;padding:10px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;font:inherit;box-sizing:border-box"></label>'
        + '<label class="rqv2-full">أهم التحديات (اختياري)<textarea name="أهم التحديات" rows="3" placeholder="اكتبها بحرية — برجراف أو نقاط مرقّمة" style="width:100%;padding:10px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;font:inherit;box-sizing:border-box"></textarea></label>'
        + '<div class="rqv2-full"><div class="rqv2-lbl">نوع المشكلة (اختياري — ممكن تختار أكتر من واحدة)</div>'
        + '<div class="rqv2-chips" role="group" aria-label="نوع المشكلة">'
        + PROB.map(function (p) { return '<button type="button" class="rqv2-chip" data-v="' + p + '" aria-pressed="false">' + p + '</button>'; }).join('')
        + '</div><input type="hidden" name="نوع المشكلة" value=""><p class="rqv2-hint">اختياراتك بتساعدنا نجهّز الاستشارة من أول اجتماع.</p></div>'
      );
    }

    /* تشغيل الـ chips */
    var wrap = f.querySelector('.rqv2-chips');
    if (wrap) {
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.rqv2-chip');
        if (!b) return;
        b.classList.toggle('on');
        b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false');
        var on = [].slice.call(wrap.querySelectorAll('.rqv2-chip.on')).map(function (x) { return x.dataset.v; });
        var hid = f.querySelector('input[name="نوع المشكلة"]');
        if (hid) hid.value = on.join('، ');
      });
    }

    /* بعد الإرسال الفورم بيتفضّى — نفضّي الاختيارات كمان */
    f.addEventListener('submit', function () {
      setTimeout(function () {
        if (!wrap) return;
        [].slice.call(wrap.querySelectorAll('.rqv2-chip.on')).forEach(function (x) {
          x.classList.remove('on');
          x.setAttribute('aria-pressed', 'false');
        });
        var hid = f.querySelector('input[name="نوع المشكلة"]');
        if (hid) hid.value = '';
      }, 0);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
  setTimeout(install, 400);
})();
