/* Hero background photo (Pexels 9034242) shipped as base64 text parts so the
   page needs no binary upload. Desktop and mobile crops are separate files.
   Credit and license: CREDITS.md */
(function(){
  var WIDE="media/hero-photo.txt?v=1", MOBILE="media/hero-photo-m.txt?v=1";
  function toUrl(u){
    return fetch(u,{cache:"force-cache"}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.text(); })
      .then(function(t){ return 'url("data:image/jpeg;base64,'+t.replace(/\s+/g,"")+'")'; });
  }
  Promise.all([toUrl(WIDE),toUrl(MOBILE)]).then(function(u){
    var st=document.createElement("style"); st.id="heroPhoto";
    st.textContent='.phero .art{background-image:'+u[0]+';background-position:center 42%}'
      +'@media(max-width:560px){.phero .art{background-image:'+u[1]+';background-position:center top}}';
    document.head.appendChild(st);
  }).catch(function(){ /* keep the plain gradient if the photo cannot load */ });
})();
