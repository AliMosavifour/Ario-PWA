/* Ario PWA helper: registers the service worker and offers «نصب برنامه» (Android / desktop Chrome: real install button; iPhone: a short how-to). */
(function(){
  var native=false;try{native=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){}
  if(native)return;
  var secure=location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1';
  if('serviceWorker' in navigator&&secure){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(function(){})})}
  /* the status bar / title bar takes the colour of the page */
  function theme(){try{var c=getComputedStyle(document.body).backgroundColor,m=document.querySelector('meta[name=theme-color]');if(m&&c&&c.indexOf('rgba(0, 0, 0, 0)')<0)m.setAttribute('content',c)}catch(e){}}
  setTimeout(theme,3500);document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(theme,300)});
  var standalone=false;try{standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){}
  var K='ario.pwa.dis',dis=0;try{dis=+localStorage.getItem(K)||0}catch(e){}
  if(standalone||dis===-1||Date.now()-dis<12096e5)return;   /* installed, or dismissed in the last 14 days */
  var fa=document.documentElement.getAttribute('dir')!=='ltr',ev=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var T=fa?{t:'Ario را نصب کن',s:'مثل یک برنامه روی صفحه‌ی اصلی بنشیند و بدون نوار مرورگر باز شود.',b:'نصب',i:'برای نصب: دکمه‌ی اشتراک‌گذاری (Share) را بزن و «Add to Home Screen» را انتخاب کن.',x:'بستن'}:{t:'Install Ario',s:'Add it to your home screen and open it like an app, without the browser bar.',b:'Install',i:'To install: tap the Share button, then “Add to Home Screen”.',x:'Close'};
  function hide(){var b=document.getElementById('arioPwa');if(b)b.remove()}
  function show(){
    if(document.getElementById('arioPwa'))return;
    var b=document.createElement('div');b.id='arioPwa';b.setAttribute('role','dialog');b.dir=fa?'rtl':'ltr';
    b.style.cssText='position:fixed;left:12px;right:12px;max-width:440px;margin-inline:auto;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:rgba(18,20,32,.96);color:#fff;box-shadow:0 10px 34px rgba(0,0,0,.4);font:13px/1.7 Vazirmatn,system-ui,sans-serif;transform:translateY(30px);opacity:0;transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .3s';
    b.innerHTML='<img src="icons/icon-192.png" alt="" width="42" height="42" style="border-radius:11px;flex:none"><div style="flex:1;min-width:0"><b style="display:block;font-size:14px">'+T.t+'</b><span style="opacity:.78">'+(ev?T.s:T.i)+'</span></div>'+(ev?'<button type="button" id="arioPwaI" style="flex:none;border:0;border-radius:14px;padding:9px 16px;background:#3d63f0;color:#fff;font:inherit;font-weight:700">'+T.b+'</button>':'')+'<button type="button" id="arioPwaX" aria-label="'+T.x+'" style="flex:none;border:0;background:none;color:#fff;opacity:.7;font:inherit;font-size:20px;line-height:1;padding:4px 6px">×</button>';
    document.body.appendChild(b);requestAnimationFrame(function(){requestAnimationFrame(function(){b.style.transform='none';b.style.opacity='1'})});
    document.getElementById('arioPwaX').onclick=function(){try{localStorage.setItem(K,String(Date.now()))}catch(e){}hide()};
    var bi=document.getElementById('arioPwaI');
    if(bi)bi.onclick=function(){
      if(!ev)return;var p=ev;ev=null;hide();
      try{p.prompt();p.userChoice.then(function(c){if(c&&c.outcome!=='accepted'){try{localStorage.setItem(K,String(Date.now()))}catch(e){}}})}catch(e){}
    };
  }
  function later(){   /* not while the intro is playing */
    var n=0;(function w(){if(document.getElementById('splash')&&n++<40){setTimeout(w,500);return}setTimeout(show,2500)})();
  }
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;later()});
  window.addEventListener('appinstalled',function(){try{localStorage.setItem(K,'-1')}catch(e){}hide()});
  if(ios&&!navigator.standalone)later();
})();
