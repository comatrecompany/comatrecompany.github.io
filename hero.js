/* Page-wide fixed background photo (Pexels 9034242, RDNE Stock project).
   The image is shipped as base64 text parts so the page needs no binary upload.
   Credit and license: CREDITS.md */
(function(){
  var WIDE="media/hero-photo.txt?v=1", MOBILE="media/hero-photo-m.txt?v=1";
  var DESK="linear-gradient(180deg,rgba(246,248,245,.60) 0%,rgba(246,248,245,.70) 45%,rgba(246,248,245,.78) 100%)";
  var MOBG="linear-gradient(180deg,rgba(246,248,245,.52) 0%,rgba(246,248,245,.66) 50%,rgba(246,248,245,.80) 100%)";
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
      +'background-image:'+MOBG+','+u[1]+'!important;background-size:cover,cover!important}}';
    document.head.appendChild(st);
  }).catch(function(){ /* keep the plain background if the photo cannot load */ });
})();
