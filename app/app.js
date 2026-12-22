var D = window.DATA;
var ICONS = {"a": "<svg class=\"ico\" viewBox=\"0 0 68 68\" width=\"34\" height=\"34\"><g transform=\"translate(34,34)\"><path d=\"M-31.0,0 a31.0,31.0 0 1,0 62.0,0 a31.0,31.0 0 1,0 -62.0,0 z\" fill=\"#59595B\"/><path d=\"M-13.0,-4.0 a6.0,6.0 0 1,0 12.0,0 a6.0,6.0 0 1,0 -12.0,0 z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-20 16C-20 6 6 6 6 16\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 -20h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-5 4v-4h-3a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>", "m": "<svg class=\"ico\" viewBox=\"0 0 68 68\" width=\"34\" height=\"34\"><g transform=\"translate(34,34)\"><path d=\"M-31.0,0 a31.0,31.0 0 1,0 62.0,0 a31.0,31.0 0 1,0 -62.0,0 z\" fill=\"#62BA47\"/><path d=\"M-17.0,2.0 h7.0 v13.0 h-7.0 z\" fill=\"#FFFFFF\"/><path d=\"M-6.0,-4.0 h7.0 v19.0 h-7.0 z\" fill=\"#FFFFFF\"/><path d=\"M5.0,-11.0 h7.0 v26.0 h-7.0 z\" fill=\"#FFFFFF\"/><path d=\"M-17.0,-5.0 L-7.0,-14.0 L0.0,-9.0 L15.0,-21.0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8.0,-21.0 L15.0,-21.0 L15.0,-14.0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>", "l": "<svg class=\"ico\" viewBox=\"0 0 68 68\" width=\"34\" height=\"34\"><g transform=\"translate(34,34)\"><path d=\"M-31.0,0 a31.0,31.0 0 1,0 62.0,0 a31.0,31.0 0 1,0 -62.0,0 z\" fill=\"#59595B\"/><path d=\"M-6.0,-20.0 h26.0 v17.0 h-26.0 z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-18.0,-10.0 a4.0,4.0 0 1,0 8.0,0 a4.0,4.0 0 1,0 -8.0,0 z\" fill=\"#FFFFFF\"/><path d=\"M-20 4v-6c0-3 3-4 6-4s6 1 6 4v6\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-8 -6l8 -4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-13.0,14.0 a3.0,3.0 0 1,0 6.0,0 a3.0,3.0 0 1,0 -6.0,0 z\" fill=\"#FFFFFF\"/><path d=\"M-3.0,14.0 a3.0,3.0 0 1,0 6.0,0 a3.0,3.0 0 1,0 -6.0,0 z\" fill=\"#FFFFFF\"/><path d=\"M7.0,14.0 a3.0,3.0 0 1,0 6.0,0 a3.0,3.0 0 1,0 -6.0,0 z\" fill=\"#FFFFFF\"/></g></svg>", "r": "<svg class=\"ico\" viewBox=\"0 0 68 68\" width=\"34\" height=\"34\"><g transform=\"translate(34,34)\"><path d=\"M-31.0,0 a31.0,31.0 0 1,0 62.0,0 a31.0,31.0 0 1,0 -62.0,0 z\" fill=\"#62BA47\"/><path d=\"M-16.0,-3.0 a14.0,14.0 0 1,0 28.0,0 a14.0,14.0 0 1,0 -28.0,0 z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-6.5,-7.0 a4.5,4.5 0 1,0 9.0,0 a4.5,4.5 0 1,0 -9.0,0 z\" fill=\"#FFFFFF\"/><path d=\"M-10 6c0-5 16-5 16 0\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 8l11 11\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>"};
var CAL = '<svg width="17" height="17" viewBox="0 0 24 24" style="vertical-align:-3px;margin-left:6px"><path d="M7,2 L7,5 M17,2 L17,5 M4,9 L20,9" stroke="#4E9E38" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M5,4 L19,4 A2,2 0 0 1 21,6 L21,19 A2,2 0 0 1 19,21 L5,21 A2,2 0 0 1 3,19 L3,6 A2,2 0 0 1 5,4 Z" stroke="#4E9E38" stroke-width="2" fill="none"/></svg>';
var BACK = '<svg width="18" height="18" viewBox="0 0 24 24"><path d="M9,5 L16,12 L9,19" stroke="#4E9E38" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function app(){ return document.getElementById('app'); }
function go(h){ location.hash = h; }
function head(title, sub){
  return '<div class="hd">'+(sub?'<a class="back" href="#" onclick="history.back();return false;">'+BACK+'</a>':'')+
    '<div><div class="t">'+esc(title)+'</div><div class="s">'+esc(sub||'')+'</div></div></div>';
}
function card(html, cls){ return '<div class="card '+(cls||'')+'">'+html+'</div>'; }
function liList(arr){ return arr.map(function(x){return '<div class="li">'+esc(x)+'</div>';}).join(''); }
function btn(label, action, cls){ return '<button class="btn '+(cls||'')+'" onclick="'+action+'">'+label+'</button>'; }

function home(){
  var h = '<div class="hero"><img src="assets/logo.png" alt="Comatre"><div class="nm">Comatre للاستشارات والتدريب</div><div class="tg">PEOPLE &middot; SKILLS &middot; GROWTH</div></div>';
  h += '<div class="strip">'+ D.consultants.map(function(p){
      return '<div class="c" onclick="go(\'#/p/a/'+encodeURIComponent(p.name)+'\')"><img src="'+p.photo+'"><div>'+esc(p.name.replace('د. ',''))+'</div></div>';
    }).join('') + '</div>';
  h += '<h1>'+esc(D.hero)+'</h1><p class="lead">'+esc(D.heroSub)+'</p>';
  h += '<div class="lbl">خدماتنا</div><p class="wrap" style="padding:0 20px">اختر ما يناسبك:</p>';
  h += '<div class="wrap"><div class="chips">'+
       '<div class="chip on" onclick="setAud(this,\'all\')">الكل</div>'+
       '<div class="chip" onclick="setAud(this,\'co\')">للشركات</div>'+
       '<div class="chip" onclick="setAud(this,\'ind\')">للأفراد</div></div></div>';
  h += '<div class="wrap" id="svcList"></div>';
  h += '<div class="lbl">من نحن</div><div class="wrap">'+card('<p>'+esc(D.about)+'</p>')+
       D.aboutItems.map(function(x){return '<div style="padding:6px 4px"><h3>'+esc(x[0])+'</h3><p style="margin-top:3px">'+esc(x[1])+'</p></div>';}).join('')+'</div>';
  app().innerHTML = h;
  renderSvcs('all');
}
function setAud(el, aud){
  [].forEach.call(document.querySelectorAll('.chips .chip'), function(c){ c.classList.remove('on'); });
  el.classList.add('on');
  renderSvcs(aud);
}
function renderSvcs(aud){
  var box = document.getElementById('svcList');
  box.innerHTML = D.svcs.filter(function(s){
    if (aud === 'all') return true;
    if (aud === 'co') return true;
    return s.id === 'm' || s.id === 'l';
  }).map(function(s){
    return '<div class="card sc" onclick="go(\'#/s/'+s.id+'\')"><div>'+ICONS[s.id]+'</div><div class="b"><h3>'+esc(s.ar)+'</h3><p>'+esc(s.desc)+'</p></div></div>';
  }).join('');
}

function svcScreen(id){
  var s = D.svcs.filter(function(x){return x.id===id;})[0];
  if (!s) { go('#'); return; }
  var h = head(s.ar, s.en);
  h += '<div class="wrap">'+card('<h2 style="margin-top:0">'+esc(s.ar)+'</h2><p>'+esc(s.desc)+'</p>')+'</div>';
  if (s.co.length) h += '<div class="lbl">اللي بنقدمه للشركات</div><div class="wrap">'+card(liList(s.co))+'</div>';
  if (s.ind.length) h += '<div class="lbl">وللأفراد</div><div class="wrap">'+card(liList(s.ind))+'</div>';
  if (id === 'm') h += medBlock();
  if (id === 'l') h += coursesBlock();
  if (id === 'a') h += peopleBlock(D.consultants, 'المستشارون المعتمدون', 'a');
  if (id === 'l') h += peopleBlock(D.trainers, 'مدربونا', 'l');
  if (id === 'r') h += calcCard();
  if (s.opts.length) {
    h += '<div class="lbl">اختار الخدمة المطلوبة</div><div class="wrap">'+
      s.opts.map(function(o,i){
        return '<div class="opt" data-i="'+i+'" onclick="pickOpt(this,'+i+')"><div class="mk"></div><div class="nm">'+esc(o.n)+
          (o.sub?'<div class="sub">'+esc(o.sub)+'</div>':'')+'</div></div>';
      }).join('')+'</div>';
  }
  if (id === 'a') h += btn(CAL+' احجز جلسة استشارية', "go('#/book')", 'gh');
  if (id === 'r') h += btn('قدّم طلب تعيينات', "go('#/form/r')");
  else if (s.opts.length) h += btn('متابعة', "go('#/form/"+id+"')");
  else h += btn('اطلب الخدمة', "go('#/form/"+id+"')");
  app().innerHTML = h;
  window.__opt = -1; window.__svc = id;
}
function pickOpt(el, i){
  [].forEach.call(document.querySelectorAll('.opt'), function(o){ o.classList.remove('on'); });
  el.classList.add('on'); window.__opt = i;
}
function medBlock(){
  var m = D.med;
  return '<div class="lbl">التسويق الطبي</div><div class="wrap">'+card('<p>'+esc(m.why)+'</p>')+card('<p>'+esc(m.about)+'</p>')+'</div>'+
    '<div class="lbl">ماذا نقدم؟</div><div class="wrap">'+card(liList(m.svc))+'</div>'+
    '<div class="lbl">من نخدم؟</div><div class="wrap">'+card(liList(m.who))+'</div>'+
    '<div class="lbl">كيف نبدأ؟</div><div class="wrap">'+card(liList(m.steps))+'</div>'+
    '<div class="wrap">'+card(m.notes.map(function(n){return '<div class="li">'+esc(n)+'</div>';}).join(''))+'</div>';
}
function coursesBlock(){
  var h = '<div class="lbl">الكورسات المتاحة</div><div class="wrap">';
  h += '<div class="card green" onclick="go(\'#/intro\')"><span class="badge">'+esc(D.intro.badge)+'</span>'+
       '<h3 style="margin-top:8px">'+esc(D.intro.title)+'</h3><p style="margin-top:4px">'+esc(D.intro.desc)+'</p>'+
       '<p style="color:var(--gd);font-weight:700;margin-top:8px">اتفرج على المحاضرة التعريفية</p></div>';
  h += '</div><div class="wrap">';
  D.courses.forEach(function(c,i){
    h += '<div class="card" onclick="go(\'#/course/'+i+'\')"><div style="display:flex;justify-content:space-between;gap:8px">'+
         '<h3>'+esc(c.t)+'</h3>'+(c.b?'<span class="badge">'+esc(c.b)+'</span>':'')+'</div>'+
         '<p style="margin-top:4px">'+esc(c.d)+'</p><p style="color:var(--gd);font-weight:700;margin-top:6px">التفاصيل</p></div>';
  });
  return h+'</div>';
}
function peopleBlock(list, title, kind){
  var h = '<div class="lbl">'+title+'</div><div class="wrap">';
  list.forEach(function(p){
    h += '<div class="person" onclick="go(\'#/p/'+kind+'/'+encodeURIComponent(p.name)+'\')"><img src="'+p.photo+'">'+
      '<div><h3>'+esc(p.name)+'</h3><div class="role">'+esc(p.title)+'</div>'+
      (p.bio&&p.bio.length?'<p style="margin-top:4px">'+esc(p.bio[0])+'</p>':'')+
      '<div class="hint">اضغط لقراءة النبذة الكاملة &middot; فيديو</div></div></div>';
  });
  return h+'</div>';
}
function calcCard(){
  return '<div class="wrap"><div class="card green" onclick="go(\'#/calc\')"><h3>حاسبة تكلفة التوظيف الغلط</h3>'+
    '<p style="margin-top:4px">دخّل 4 أرقام — المرتب، مصاريف التوظيف، شهور التدريب، ومدة بقاء الموظف — وشوف بالجنيه الفلوس اللي بتضيع.</p>'+
    '<p style="color:var(--gd);font-weight:700;margin-top:6px">افتح الحاسبة</p></div></div>';
}

function profile(kind, name){
  var list = (kind === 'l') ? D.trainers : D.consultants;
  var p = list.filter(function(x){ return x.name === name; })[0];
  if (!p) { go('#'); return; }
  var h = head(p.name, (kind === 'l') ? 'التدريب' : 'الاستشارات');
  h += '<div class="wrap">'+card('<div style="display:flex;gap:12px;align-items:center"><img src="'+p.photo+'" style="width:64px;height:64px;border-radius:50%;object-fit:cover">'+
       '<div><h3 style="font-size:16px">'+esc(p.name)+'</h3><div class="role" style="color:var(--gd);font-size:12.5px">'+esc(p.title)+'</div></div></div>')+'</div>';
  if (p.mp4) {
    h += '<div class="wrap"><div class="video"><video src="'+p.mp4+'" poster="" controls playsinline webkit-playsinline preload="metadata"></video></div></div>';
  }
  if (p.bio && p.bio.length) h += '<div class="lbl">نبذة</div><div class="wrap">'+card(liList(p.bio))+'</div>';
  if (p.exp && p.exp.length) {
    h += '<div class="lbl">الخبرات الرئيسية</div><div class="wrap">'+card(p.exp.map(function(g){
      return (g.h?'<h3 style="margin-bottom:6px">'+esc(g.h)+'</h3>':'') + liList(g.items||[]);
    }).join(''))+'</div>';
  }
  if (p.edu && p.edu.length) h += '<div class="lbl">المؤهلات والشهادات</div><div class="wrap">'+card(liList(p.edu))+'</div>';
  if (p.courses && p.courses.length) h += '<div class="lbl">الكورسات</div><div class="wrap">'+card(liList(p.courses))+'</div>';
  if (p.quote) h += '<div class="wrap">'+card('<p style="color:var(--ink)">&laquo;'+esc(p.quote)+'&raquo;</p>')+'</div>';
  h += btn('اطلب خدمة مع '+esc(p.name), "go('#/form/"+(kind==='l'?'l':'a')+"?c="+encodeURIComponent(p.name)+"')");
  app().innerHTML = h;
}

var F = { svc:'', opt:'', type:'', cons:'', sector:'', probs:[], recKind:'شركة', time:'', details:'' };

function formScreen(svcId, qs){
  var s = D.svcs.filter(function(x){return x.id===svcId;})[0] || D.svcs[0];
  var pref = (qs && qs.c) ? decodeURIComponent(qs.c) : '';
  F.svc = s.id; F.type=''; F.cons=''; F.sector=''; F.probs=[]; F.time='';
  F.recKind = (s.id === 'r') ? 'شركة' : '';
  F.opt = (window.__svc === s.id && window.__opt >= 0 && s.opts[window.__opt]) ? s.opts[window.__opt].n : '';
  F.details = window.__prefillDetails || ''; window.__prefillDetails = '';
  var h = head('طلب خدمة', s.ar + (F.opt ? ' — ' + F.opt : ''));
  h += '<div class="wrap">';
  h += '<div class="fl">نوع الطالب *</div><select class="fld" id="fType" onchange="F.type=this.value"><option value="">اختر</option>'+D.types.map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select>';
  h += '<div class="fl">الاسم بالكامل *</div><input class="fld" id="fName" placeholder="الاسم بالكامل">';
  h += '<div class="fl">اسم الشركة / الجهة</div><input class="fld" id="fEntity" placeholder="اسم الشركة / الجهة">';
  h += '<div class="fl">رقم الهاتف *</div><input class="fld" id="fPhone" type="tel" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx">';
  h += '<div class="fl">البريد الإلكتروني *</div><input class="fld" id="fMail" type="email" inputmode="email" dir="ltr" placeholder="name@example.com">';
  h += '<div class="fl">المسمى الوظيفي</div><select class="fld" id="fJob"><option value="">اختر</option>'+D.jobs.map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select>';
  h += '<div class="fl">نوع الصناعة / القطاع</div><select class="fld" id="fSector" onchange="F.sector=this.value"><option value="">اختر</option>'+D.sectors.map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select>';
  h += '<div class="fl">حجم البيزنس (اختياري)</div><input class="fld" id="fSize" type="number" inputmode="numeric" dir="ltr" placeholder="عدد الموظفين التقريبي">';
  h += '<div class="fl">أهم التحديات (اختياري)</div><textarea class="fld" id="fChal" rows="3" placeholder="اكتبها بحرية — برجراف أو نقاط مرقّمة"></textarea>';
  h += '<div class="fl">نوع المشكلة (اختياري — ممكن تختار أكتر من واحدة)</div><div class="chips" style="flex-wrap:wrap">'+
       D.probs.map(function(p){return '<div class="chip" style="flex:0 0 auto;padding:7px 12px" onclick="togProb(this,\''+esc(p)+'\')">'+esc(p)+'</div>';}).join('')+'</div>';
  if (F.opt) h += '<div class="pk">الباقة المطلوبة: '+esc(F.opt)+'</div>';
  if (s.id === 'a' || s.id === 'l') {
    var opts = ['<option value="">اختر</option>'];
    if (s.id === 'a') { opts.push('<option>أي مستشار متاح</option>'); D.consultants.forEach(function(c){opts.push('<option>'+esc(c.name)+'</option>');}); }
    else { opts.push('<option>أي مدرب متاح</option>'); D.trainers.forEach(function(c){opts.push('<option>'+esc(c.name)+'</option>');}); }
    h += '<div class="fl">'+(s.id==='a'?'المستشار':'المدرب')+' *</div><select class="fld" id="fCons" onchange="F.cons=this.value">'+opts.join('')+'</select>';
  }
  if (s.id === 'r') {
    h += '<div class="fl">الطلب لصالح</div><div class="chips">'+
      '<div class="chip on" id="rkCo" onclick="setRec(\'شركة\')">شركة (احتياج توظيف)</div>'+
      '<div class="chip" id="rkInd" onclick="setRec(\'فرد\')">فرد (سيرة ذاتية)</div></div>';
    h += '<div id="recCo">'+
      '<div class="fl">اسم الشركة *</div><input class="fld" id="fCompany" placeholder="اسم الشركة">'+
      '<div class="fl">الوظائف المطلوبة *</div><input class="fld" id="fJobs" placeholder="مثال: مندوب بيع، محاسب، صيدلي">'+
      '<div class="fl">عدد الأفراد المطلوبين</div><input class="fld" id="fCount" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 3">'+
      '<div class="fl">المتطلبات والاحتياج</div><textarea class="fld" id="fReqs" rows="3" placeholder="المتطلبات، الخبرة، مدة التوظيف"></textarea></div>';
    h += '<div id="recInd" style="display:none">'+
      '<div class="fl">الوظيفة *</div><input class="fld" id="fJobTitle" placeholder="الوظيفة المطلوبة أو التخصص">'+
      '<div class="fl">السن</div><input class="fld" id="fAge" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 28">'+
      '<div class="fl">عدد سنوات الخبرة</div><input class="fld" id="fExp" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 5">'+
      '<div class="fl">السيرة الذاتية (PDF أو Word — حتى 5 ميجا)</div><input class="fld" id="fCv" type="file" accept=".pdf,.doc,.docx"></div>';
  }
  h += '<div class="fl">ملاحظات (اختياري)</div><textarea class="fld" id="fDetails" rows="3" placeholder="اكتب طلبك باختصار">'+esc(F.details)+'</textarea>';
  h += '<label class="cb"><input type="checkbox" id="fConsent"> أوافق على استخدام بياناتي للتواصل معي *</label>';
  h += '<div class="err" id="fErr"></div>';
  h += '</div>';
  h += btn('إرسال الطلب', 'submitForm()');
  app().innerHTML = h;
  if (pref) {
    var sel = document.getElementById('fCons');
    if (sel) { for (var i=0;i<sel.options.length;i++){ if (sel.options[i].text === pref) { sel.selectedIndex = i; F.cons = pref; break; } } }
  }
}
function togProb(el, p){
  el.classList.toggle('on');
  var i = F.probs.indexOf(p);
  if (i >= 0) F.probs.splice(i,1); else F.probs.push(p);
}
function setRec(k){
  F.recKind = k;
  document.getElementById('rkCo').classList.toggle('on', k === 'شركة');
  document.getElementById('rkInd').classList.toggle('on', k === 'فرد');
  document.getElementById('recCo').style.display = (k === 'شركة') ? 'block' : 'none';
  document.getElementById('recInd').style.display = (k === 'فرد') ? 'block' : 'none';
}

function err(msg){ var e=document.getElementById('fErr'); if(e){ e.style.display='block'; e.textContent=msg; window.scrollTo(0, document.body.scrollHeight); } }

function submitForm(){
  var g = function(id){ var e=document.getElementById(id); return e ? e.value.trim() : ''; };
  var name=g('fName'), phone=g('fPhone'), mail=g('fMail');
  if (!F.type) return err('اختار نوع الطالب الأول.');
  if (name.length < 3) return err('اكتب الاسم بالكامل.');
  if (phone.replace(/[^0-9]/g,'').length < 8) return err('رقم الموبايل مش كامل.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return err('اكتب بريد إلكتروني صحيح.');
  var extra = {};
  extra['النوع'] = F.type;
  var entity = g('fEntity'); if (entity) extra['الجهة'] = entity;
  var job = g('fJob'); if (job) extra['المسمى الوظيفي'] = job;
  if (F.sector) extra['نوع الصناعة'] = F.sector;
  var size = g('fSize'); if (size) extra['حجم البيزنس'] = size;
  var chal = g('fChal'); if (chal) extra['أهم التحديات'] = chal;
  if (F.probs.length) extra['نوع المشكلة'] = F.probs.join('، ');
  if (F.cons) extra[(F.svc === 'a' ? 'المستشار' : 'المدرب')] = F.cons;
  var cvFile = document.getElementById('fCv') ? document.getElementById('fCv').files[0] : null;
  if (F.svc === 'r') {
    extra['نوع طلب التعيينات'] = F.recKind;
    if (F.recKind === 'شركة') {
      if (g('fCompany').length < 2) return err('اكتب اسم الشركة.');
      if (g('fJobs').length < 2) return err('اكتب الوظائف المطلوبة.');
      extra['الشركة'] = g('fCompany'); extra['الوظائف المطلوبة'] = g('fJobs');
      if (g('fCount')) extra['عدد الأفراد'] = g('fCount');
      if (g('fReqs')) extra['المتطلبات'] = g('fReqs');
    } else {
      if (g('fJobTitle').length < 2) return err('اكتب الوظيفة.');
      if (!cvFile) return err('ارفع السيرة الذاتية الأول.');
      extra['الوظيفة'] = g('fJobTitle');
      if (g('fAge')) extra['السن'] = g('fAge');
      if (g('fExp')) extra['سنوات الخبرة'] = g('fExp');
    }
  }
  if (!document.getElementById('fConsent').checked) return err('لازم توافق على استخدام بياناتك للتواصل معك.');
  send({ service: (D.svcs.filter(function(x){return x.id===F.svc;})[0]||D.svcs[0]).ar,
         option: F.opt, name: name, phone: phone, mail: mail, details: g('fDetails'), extra: extra, cv: cvFile });
}

function send(p){
  var body = new URLSearchParams();
  body.set('_form','rqForm');
  body.set('_subject','طلب خدمة من تطبيق كوماترى: ' + p.service);
  body.set('الخدمة', p.service);
  if (p.option) body.set('الباقة', p.option);
  body.set('الاسم', p.name); body.set('الهاتف', p.phone); body.set('email', p.mail);
  var notes = p.details || '';
  Object.keys(p.extra||{}).forEach(function(k){
    var v = p.extra[k]; if (!v) return;
    body.set(k, v);
    notes += (notes ? '\n' : '') + k + ': ' + v;
  });
  body.set('ملاحظات', notes);
  body.set('موافقة','نعم'); body.set('المصدر','تطبيق ويب (PWA)');
  var go2 = function(){
    var done = document.querySelectorAll('.btn');
    [].forEach.call(done, function(b){ b.disabled = true; });
    fetch(D.endpoint, { method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=UTF-8'}, body: body.toString() })
      .then(function(){ okScreen(p.name); })
      .catch(function(){ err('الطلب ماتبعتش — جرّب تاني، أو اتصل على 01500401712.'); [].forEach.call(done, function(b){ b.disabled = false; }); });
  };
  if (p.cv) {
    var r = new FileReader();
    r.onload = function(){
      var s = String(r.result), i = s.indexOf(',');
      body.set('cvName', p.cv.name); body.set('cvType', p.cv.type || 'application/octet-stream');
      body.set('cvData', s.slice(i+1));
      go2();
    };
    r.onerror = function(){ err('مش قادر أقرا الملف.'); };
    r.readAsDataURL(p.cv);
  } else go2();
}

function okScreen(name){
  app().innerHTML = '<div class="ok"><div class="ic"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M5,13 L10,18 L19,7" stroke="#62BA47" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'+
    '<h2 style="margin:0 0 6px">وصلنا طلبك يا '+esc(name)+'</h2>'+
    '<p>فريق كوماترى هيتواصل معك في أقرب وقت.</p></div>'+
    '<a class="btn" href="https://wa.me/'+D.wa+'?text='+encodeURIComponent('أهلاً كوماترى، بعت طلب من التطبيق واسمي '+name)+'">كلّمنا على واتساب</a>'+
    '<button class="btn gh" onclick="go(\'#\')">رجوع للرئيسية</button>';
  window.scrollTo(0,0);
}

function bookScreen(){
  var h = head('طلب خدمة', 'حجز جلسة استشارية');
  h += '<div class="wrap">'+card('<p>اختر المستشار والوقت المناسب لك، وسيتواصل معك فريقنا لتأكيد الموعد.</p>');
  h += '<div class="fl">الاسم بالكامل *</div><input class="fld" id="bName" placeholder="الاسم بالكامل">';
  h += '<div class="fl">رقم الهاتف *</div><input class="fld" id="bPhone" type="tel" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx">';
  h += '<div class="fl">البريد الإلكتروني *</div><input class="fld" id="bMail" type="email" inputmode="email" dir="ltr" placeholder="name@example.com">';
  h += '<div class="fl">الشركة (اختياري)</div><input class="fld" id="bCompany" placeholder="الشركة">';
  h += '<div class="fl">المستشار المطلوب *</div><select class="fld" id="bCons" onchange="F.cons=this.value"><option value="">اختر المستشار</option>'+
       D.consultants.map(function(c){return '<option>'+esc(c.name)+'</option>';}).join('')+'<option>أي مستشار متاح</option></select>';
  h += '<div class="fl">اليوم المفضل *</div><input class="fld" id="bDate" type="date" dir="ltr">';
  h += '<div class="fl">الوقت المفضل *</div><select class="fld" id="bTime" onchange="F.time=this.value"><option value="">اختر الوقت</option>'+D.times.map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select>';
  h += '<div class="fl">موضوع الجلسة (اختياري)</div><textarea class="fld" id="bTopic" rows="3" placeholder="موضوع الجلسة"></textarea>';
  h += '<label class="cb"><input type="checkbox" id="bConsent"> أوافق على استخدام بياناتي للتواصل معي *</label>';
  h += '<div class="err" id="fErr"></div></div>';
  h += btn('إرسال طلب الحجز', 'submitBook()');
  app().innerHTML = h;
}
function submitBook(){
  var g=function(id){var e=document.getElementById(id);return e?e.value.trim():'';};
  if (!F.cons) return err('اختار المستشار المطلوب.');
  if (!g('bDate')) return err('اختار اليوم المفضل.');
  if (!F.time) return err('اختار الوقت المفضل.');
  if (g('bName').length < 3) return err('اكتب الاسم بالكامل.');
  if (g('bPhone').replace(/[^0-9]/g,'').length < 8) return err('رقم الموبايل مش كامل.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g('bMail'))) return err('اكتب بريد إلكتروني صحيح.');
  if (!document.getElementById('bConsent').checked) return err('لازم توافق على استخدام بياناتك.');
  var extra = {'المستشار': F.cons, 'اليوم المفضل': g('bDate'), 'الوقت المفضل': F.time};
  if (g('bCompany')) extra['الشركة'] = g('bCompany');
  if (g('bTopic')) extra['موضوع الجلسة'] = g('bTopic');
  send({ service:'الاستشارات', option:'حجز جلسة استشارية', name:g('bName'), phone:g('bPhone'), mail:g('bMail'), details:'', extra:extra });
}

function calcScreen(){
  var h = head('حاسبة تكلفة التوظيف الغلط', 'التعيينات');
  h += '<div class="wrap">';
  h += '<div class="fl">المرتب الشهري (بعد الخصومات)</div><input class="fld" id="cSalary" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 8000">';
  h += '<div class="fl">مصاريف التوظيف (مرة واحدة)</div><input class="fld" id="cHiring" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 5000">';
  h += '<div class="fl">شهور التدريب</div><input class="fld" id="cTrain" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 2">';
  h += '<div class="fl">مدة بقاء الموظف (بالشهور)</div><input class="fld" id="cTenure" type="number" inputmode="numeric" dir="ltr" placeholder="مثال: 6">';
  h += '<div class="err" id="fErr"></div><div id="cOut"></div></div>';
  h += btn('احسب', 'runCalc()');
  app().innerHTML = h;
}
function egp(v){ return Math.round(v).toLocaleString('en-US') + ' ج.م'; }
function runCalc(){
  var n=function(id){var e=document.getElementById(id);var v=parseFloat(e.value);return isNaN(v)?0:v;};
  var salary=n('cSalary'), hiring=n('cHiring'), train=n('cTrain'), tenure=n('cTenure');
  if (!(salary>0)) return err('اكتب المرتب الشهري الأول (أكبر من صفر).');
  if (train<0) return err('شهور التدريب مينفعش تكون بالسالب.');
  if (train>12) return err('شهور التدريب لحد 12 شهر.');
  if (tenure<=0) return err('اكتب مدة بقاء الموظف بالشهور.');
  var annual=salary*12, salaryPaid=salary*tenure, trainCost=salary*train*0.30, lostWork=salary*(train*0.5+1);
  var total=salaryPaid+hiring+trainCost+lostWork, replace=hiring+trainCost+lostWork;
  document.getElementById('fErr').style.display='none';
  document.getElementById('cOut').innerHTML = card('<h3 style="color:var(--gd)">الرقم ده بيتكرر كل مرة توظّف بالطريقة دي</h3>'+
    '<div style="font-size:20px;font-weight:700;margin-top:8px">'+egp(total)+'</div>'+
    '<p>يعني '+Math.round(total/annual*100)+'% من مرتب سنة كاملة</p>'+
    '<div style="font-size:13px;font-weight:700;margin-top:10px">اللي بيتخسر لو الموظف مشي: '+egp(replace)+' ('+Math.round(replace/annual*100)+'% من مرتب سنة)</div>'+
    '<p style="margin-top:6px">مرتبات مدفوعة: '+egp(salaryPaid)+'</p><p>مصاريف التوظيف: '+egp(hiring)+'</p>'+
    '<p>تكلفة التدريب: '+egp(trainCost)+'</p><p>شغل ضايع في فترة التدريب: '+egp(lostWork)+'</p>');
}

function introScreen(){
  var i = D.intro;
  var h = head('المحاضرة التعريفية', 'التدريب');
  h += '<div class="wrap">'+card('<span class="badge">'+esc(i.badge)+'</span><h1 style="text-align:right;font-size:20px;margin:10px 0 8px">'+esc(i.h1)+'</h1>'+
       i.paras.map(function(p){return '<p style="margin-bottom:8px">'+esc(p)+'</p>';}).join('')+
       '<a class="btn" style="width:100%;margin:10px 0 0" href="'+i.video+'" target="_blank" rel="noopener">شغّل المحاضرة التعريفية</a>'+
       '<p style="text-align:center;margin-top:10px;font-size:12px">الفيديو مش شغال عندك؟ افتحه على يوتيوب</p>','green')+'</div>';
  h += btn('احجز في الكورس', "bookCourse()", 'gh');
  app().innerHTML = h;
}
function bookCourse(){ window.__prefillDetails = 'حابب أحجز في كورس تحليل البيانات (8 محاضرات · 5000 ج.م)'; window.__svc='l'; window.__opt=-1; go('#/form/l'); }

function courseScreen(i){
  var c = D.courses[i]; if (!c) { go('#'); return; }
  var h = head(c.t, 'التدريب');
  h += '<div class="wrap">'+card('<p>'+esc(c.d)+'</p>'+(c.b?'<p style="color:var(--gd);font-weight:700;margin-top:8px">'+esc(c.b)+'</p>':'<p style="color:var(--gd);font-weight:700;margin-top:8px">'+esc(c.tag||'')+'</p>'))+'</div>';
  if (i === 0) h += '<div class="lbl">المحاضرات</div><div class="wrap">'+card(liList(D.lectures))+'</div>';
  h += btn('سجّل اهتمامك بالكورس', "askCourse("+i+")");
  app().innerHTML = h;
}
function askCourse(i){ window.__prefillDetails = 'مهتم بكورس: ' + D.courses[i].t; window.__svc='l'; window.__opt=-1; go('#/form/l'); }

function closeSheet(){ document.getElementById('sheet').classList.remove('on'); }
function route(){
  var h = location.hash.replace(/^#\/?/, '');
  var parts = h.split('?');
  var seg = parts[0].split('/').filter(Boolean);
  var qs = {};
  if (parts[1]) parts[1].split('&').forEach(function(kv){ var a=kv.split('='); qs[a[0]]=a[1]; });
  window.scrollTo(0,0);
  if (!seg.length) return home();
  if (seg[0] === 's') return svcScreen(seg[1]);
  if (seg[0] === 'p') return profile(seg[1], decodeURIComponent(seg[2]||''));
  if (seg[0] === 'form') return formScreen(seg[1], qs);
  if (seg[0] === 'book') return bookScreen();
  if (seg[0] === 'calc') return calcScreen();
  if (seg[0] === 'intro') return introScreen();
  if (seg[0] === 'course') return courseScreen(parseInt(seg[1],10)||0);
  return home();
}
window.addEventListener('hashchange', route);
route();

(function(){
  var sp = document.getElementById('splash');
  if (location.search.indexOf('nosplash') >= 0) { sp.style.display='none'; }
  var hide = function(){ sp.classList.add('gone'); setTimeout(function(){ sp.style.display='none'; }, 460); };
  sp.addEventListener('click', hide);
  setTimeout(hide, 2600);
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(function(){}); }
})();
