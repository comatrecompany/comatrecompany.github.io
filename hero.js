/* Page-wide fixed background photo (Pexels 9034242, RDNE Stock project).
   The image is shipped as base64 text parts so the page needs no binary upload.
   Credit and license: CREDITS.md */
(function(){
  /* لو الصفحة قافلة صورة الخلفية (window.COMATRE_NO_PAGE_PHOTO) بنسيب الخلفية الفاتحة */
  if (window.COMATRE_NO_PAGE_PHOTO) {
    var off=document.createElement("style"); off.id="pagePhotoOff";
    off.textContent='body{background-color:#f6f8f5!important;background-image:none!important}'
      +'.clall{background:rgba(217,219,219,.86)!important}'
      +'.phero .art{display:none!important}';
    document.head.appendChild(off);
    return;
  }
  var WIDE=window.COMATRE_PAGE_PHOTO_WIDE||"media/hero-photo.txt?v=1", MOBILE=window.COMATRE_PAGE_PHOTO_MOBILE||"media/hero-photo-m.txt?v=1";
  var DESK="linear-gradient(180deg,rgba(246,248,245,.48) 0%,rgba(246,248,245,.56) 45%,rgba(246,248,245,.66) 100%)";
  var MOBG="linear-gradient(180deg,rgba(246,248,245,.50) 0%,rgba(246,248,245,.60) 50%,rgba(246,248,245,.70) 100%)";
  function toUrl(u){
    return fetch(u,{cache:"force-cache"}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.text(); })
      .then(function(t){ return 'url("data:image/jpeg;base64,'+t.replace(/\s+/g,"")+'")'; });
  }
  Promise.all([toUrl(WIDE),toUrl(MOBILE)]).then(function(u){
    var st=document.createElement("style"); st.id="pagePhoto";
    st.textContent=
      'body{background-color:#f6f8f5!important;'
      +'background-image:'+DESK+','+u[0]+'!important;'
      +'background-position:center center,center center!important;'
      +'background-size:cover,cover!important;'
      +'background-repeat:no-repeat,no-repeat!important;'
      +'background-attachment:fixed,fixed!important}'
      +'.clall{background:rgba(217,219,219,.86)!important}'
      +'.phero .art{display:none!important}'
      +'@media(max-width:560px){body{background-attachment:scroll,scroll!important;'
      +'background-position:center top,center top!important;'
      +'background-image:'+MOBG+','+u[1]+'!important;background-size:cover,100% auto!important;background-repeat:no-repeat,repeat-y!important}}';
    document.head.appendChild(st);
  }).catch(function(){ /* keep the plain background if the photo cannot load */ });
})();
/* Comatre leads -> Google Sheet + instant alert (Apps Script webhook) */
(function(){
  var U="https://script.google.com/macros/s/AKfycbxXQex_fjk8LaOZkeBSRXPPDL2jjFB8ySIjHSZoBfDmigqJsPjw5E5mPh2DaMy9qKab/exec";
  var FORMS=["rqForm","bkForm","enForm","cvForm"];
  window.__cvBridge=1;
  function push(p,keepalive){
    try{
      return fetch(U,{method:"POST",body:p.toString(),headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},mode:"no-cors",keepalive:!!keepalive}).catch(function(){});
    }catch(x){return Promise.resolve();}
  }
  function send(e){
    var f=e.target;
    if(!f||!f.id||FORMS.indexOf(f.id)<0)return;
    if(f._cvPosted)return;
    var d;
    try{d=new FormData(f);}catch(x){return;}
    if(!d.get("الاسم")||!d.get("الهاتف"))return;
    var p=new URLSearchParams();
    d.forEach(function(v,k){if(typeof v==="string")p.append(k,v);});
    p.set("_form",f.id);
    var fi=null;
    if(f.id==="cvForm"){var el=f.querySelector('input[type=file]');if(el&&el.files&&el.files.length)fi=el.files[0];}
    if(!fi||fi.size>5*1024*1024){push(p,true);return;}
    /* CV with a file: send the file first, then let the page's own submit continue
       (the page navigates to FormSubmit, which would cancel an in-flight upload). */
    e.preventDefault();e.stopPropagation();
    var done=false,go=function(){
      if(done)return;done=true;f._cvPosted=1;
      if(window.__cvDone){window.__cvDone();return;}
      try{f.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));}catch(x){}
    };
    setTimeout(go,12000);
    var r=new FileReader();
    r.onload=function(){
      var s=String(r.result||""),i=s.indexOf(",");if(i>0)s=s.slice(i+1);
      p.set("cvName",fi.name||"cv.pdf");
      p.set("cvType",fi.type||"application/octet-stream");
      p.set("cvData",s);
      push(p,false).then(go,go);
    };
    r.onerror=function(){p.set("cvNote","تعذر قراءة الملف");push(p,true).then(go,go);};
    r.readAsDataURL(fi);
  }
  document.addEventListener("submit",send,true);
})();
