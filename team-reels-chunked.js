(function(){
var REELS={
  "د. أحمد العياري":["media/r01-00.txt?v=1","media/r01-01.txt?v=1","media/r01-02.txt?v=1","media/r01-03.txt?v=1","media/r01-04.txt?v=1","media/r01-05.txt?v=1","media/r01-06.txt?v=1","media/r01-07.txt?v=1","media/r01-08.txt?v=1","media/r01-09.txt?v=1","media/r01-10.txt?v=1","media/r01-11.txt?v=1"],
  "د. أحمد مختار":["media/r02-00.txt?v=1","media/r02-01.txt?v=1","media/r02-02.txt?v=1","media/r02-03.txt?v=1","media/r02-04.txt?v=1","media/r02-05.txt?v=1","media/r02-06.txt?v=1","media/r02-07.txt?v=1","media/r02-08.txt?v=1","media/r02-09.txt?v=1","media/r02-10.txt?v=1"],
  "د. براءة نبيل":["media/r03-00.txt?v=1","media/r03-01.txt?v=1","media/r03-02.txt?v=1","media/r03-03.txt?v=1","media/r03-04.txt?v=1","media/r03-05.txt?v=1","media/r03-06.txt?v=1","media/r03-07.txt?v=1","media/r03-08.txt?v=1","media/r03-09.txt?v=1","media/r03-10.txt?v=1"],
  "د. رشا شوقي":["media/r04-00.txt?v=1","media/r04-01.txt?v=1","media/r04-02.txt?v=1","media/r04-03.txt?v=1","media/r04-04.txt?v=1","media/r04-05.txt?v=1","media/r04-06.txt?v=1","media/r04-07.txt?v=1","media/r04-08.txt?v=1","media/r04-09.txt?v=1","media/r04-10.txt?v=1"],
  "د. عمرو سمير":["media/r05-00.txt?v=1","media/r05-01.txt?v=1","media/r05-02.txt?v=1","media/r05-03.txt?v=1","media/r05-04.txt?v=1","media/r05-05.txt?v=1","media/r05-06.txt?v=1","media/r05-07.txt?v=1","media/r05-08.txt?v=1","media/r05-09.txt?v=1"],
  "د. لميس فايز":["media/r06-00.txt?v=1","media/r06-01.txt?v=1","media/r06-02.txt?v=1","media/r06-03.txt?v=1","media/r06-04.txt?v=1","media/r06-05.txt?v=1","media/r06-06.txt?v=1","media/r06-07.txt?v=1","media/r06-08.txt?v=1"],
  "د. محمد حنفي":["media/r07-00.txt?v=1","media/r07-01.txt?v=1","media/r07-02.txt?v=1","media/r07-03.txt?v=1","media/r07-04.txt?v=1","media/r07-05.txt?v=1","media/r07-06.txt?v=1","media/r07-07.txt?v=1","media/r07-08.txt?v=1","media/r07-09.txt?v=1"],
  "د. محمد طنطاوي":["media/r08-00.txt?v=1","media/r08-01.txt?v=1","media/r08-02.txt?v=1","media/r08-03.txt?v=1","media/r08-04.txt?v=1","media/r08-05.txt?v=1","media/r08-06.txt?v=1","media/r08-07.txt?v=1","media/r08-08.txt?v=1","media/r08-09.txt?v=1","media/r08-10.txt?v=1","media/r08-11.txt?v=1"],
  "د. محمد غنايم":["media/r09-00.txt?v=1","media/r09-01.txt?v=1","media/r09-02.txt?v=1","media/r09-03.txt?v=1","media/r09-04.txt?v=1","media/r09-05.txt?v=1","media/r09-06.txt?v=1","media/r09-07.txt?v=1","media/r09-08.txt?v=1","media/r09-09.txt?v=1"],
  "د. محمد يوسف":["media/r10-00.txt?v=1","media/r10-01.txt?v=1","media/r10-02.txt?v=1","media/r10-03.txt?v=1","media/r10-04.txt?v=1","media/r10-05.txt?v=1","media/r10-06.txt?v=1","media/r10-07.txt?v=1","media/r10-08.txt?v=1","media/r10-09.txt?v=1","media/r10-10.txt?v=1"],
  "د. رشا فهمي":["media/r11-00.txt?v=1","media/r11-01.txt?v=1","media/r11-02.txt?v=1","media/r11-03.txt?v=1","media/r11-04.txt?v=1","media/r11-05.txt?v=1","media/r11-06.txt?v=1","media/r11-07.txt?v=1","media/r11-08.txt?v=1","media/r11-09.txt?v=1"],
  "د. ريهام عز الدين":["media/r12-00.txt?v=1","media/r12-01.txt?v=1","media/r12-02.txt?v=1","media/r12-03.txt?v=1","media/r12-04.txt?v=1","media/r12-05.txt?v=1","media/r12-06.txt?v=1","media/r12-07.txt?v=1","media/r12-08.txt?v=1","media/r12-09.txt?v=1","media/r12-10.txt?v=1","media/r12-11.txt?v=1"]
};
var CSS=[".treel{margin:6px 0 4px;text-align:center}",".treel video{display:block;width:auto;max-width:100%;max-height:520px;border-radius:14px;background:#0f1512;margin:0 auto}",".trplay{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:0;border-radius:999px;background:linear-gradient(135deg,#62ba47,#4e9e38);color:#fff;font:800 14px/1 Tahoma,Arial,sans-serif;cursor:pointer;box-shadow:0 10px 24px -10px rgba(60,130,40,.9)}",".trplay:disabled{opacity:.85;cursor:default}",".trnote{margin:6px 0 0;font-size:13px;color:#67736c}"].join("\n");
function style(){ if(document.getElementById("trst")) return; var s=document.createElement("style"); s.id="trst"; s.textContent=CSS; document.head.appendChild(s); }
function play(btn,name){
  var box=btn.closest(".treel"), v=box.querySelector("video"), parts=REELS[name];
  if(v.dataset.ready){ v.play().catch(function(){}); return; }
  btn.disabled=true; btn.textContent="بيتحمّل…";
  Promise.all(parts.map(function(u){ return fetch(u,{cache:"force-cache"}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.text(); }); }))
  .then(function(t){
    var b64=t.join("").replace(/\s+/g,""), bin=atob(b64), u8=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
    v.src=URL.createObjectURL(new Blob([u8],{type:"video/mp4"}));
    v.dataset.ready="1"; btn.remove(); var nt=box.parentNode.querySelector(".trnote"); if(nt) nt.remove(); v.play().catch(function(){});
  }).catch(function(){ btn.disabled=false; btn.textContent="مش قادر يحمّل الفيديو — جرّب تاني"; });
}
function mark(){
  document.querySelectorAll("[data-bio]").forEach(function(el){
    var n=el.getAttribute("data-bio"); if(!REELS[n]) return;
    var m=el.querySelector(".more");
    if(m&&!m.querySelector(".vbadge")){ var s=document.createElement("span"); s.className="vbadge"; s.textContent=" · ▶ فيديو"; m.appendChild(s); }
  });
}
function wrap(){
  var o=window.bioOpen; if(typeof o!=="function"||o.__rw) return;
  var w=function(n){
    o(n);
    if(!REELS[n]) return;
    style();
    var bb=document.querySelector("#bov .bb"); if(!bb) return;
    var d=document.createElement("div"); d.className="bs";
    d.innerHTML='<h4>فيديو تعريفي</h4><div class="treel"><video controls playsinline preload="none"></video></div><p class="trnote">اضغط لتشغيل الفيديو</p>';
    var box=d.querySelector(".treel"), b=document.createElement("button");
    b.className="trplay"; b.type="button"; b.textContent="▶ شغّل الفيديو";
    b.onclick=function(){ play(b,n); };
    box.appendChild(b);
    bb.insertBefore(d, bb.firstChild);
  };
  w.__rw=1; window.bioOpen=w;
}
window.addEventListener("load", function(){ wrap(); mark(); });
document.addEventListener("DOMContentLoaded", function(){
  mark();
  var mo=new MutationObserver(function(){ wrap(); mark(); });
  mo.observe(document.body,{childList:true,subtree:true});
  setTimeout(function(){ mo.disconnect(); },20000);
});
})();
