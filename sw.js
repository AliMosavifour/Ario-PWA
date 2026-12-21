/* Ario PWA service worker, build 54214ae7.
   The app shell (page, script, styles, manifest) is network-first: you always get the newest version when online and the saved copy when offline.
   Pictures, sounds, fonts and the rest are served from the saved copy at once and refreshed in the background.
   Only files of this site are handled: Supabase and every other site go straight to the network. */
var V='ario-pwa-54214ae7',CORE=["./","index.html","css/app.css?v=54214ae7","css/desktop.css?v=54214ae7","js/app.js?v=54214ae7","manifest.webmanifest","pwa.js","audio/ario-wake.mp3","audio/ario-listen.mp3","audio/ario-done.mp3","fonts/Vazirmatn.woff2","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","img/app-icon.webp","img/ario-ghost.webp","img/ario-ghost-th.webp","img/splash/s0.webp","img/splash/s1.webp","img/splash/s2.webp","img/splash/s3.webp","img/splash/s4.webp","img/splash/s5.webp","img/splash/s6.webp"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){
    return Promise.all(CORE.map(function(u){return c.add(new Request(new URL(u,self.registration.scope).href,{cache:'reload'})).catch(function(){})}));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k.indexOf('ario-pwa-')===0&&k!==V}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
function isShell(u){var p=u.pathname;return /\/$/.test(p)||/\/index\.html$/.test(p)||/\/js\/app\.js$/.test(p)||/\/css\/(app|desktop)\.css$/.test(p)||/\/manifest\.webmanifest$/.test(p)||/\/pwa\.js$/.test(p)}
function put(k,res){if(res&&res.ok&&res.type==='basic'){var c=res.clone();caches.open(V).then(function(s){s.put(k,c)}).catch(function(){})}}
function netFirst(r){
  var nav=r.mode==='navigate',key=nav?new Request(new URL('index.html',self.registration.scope).href):r;
  return new Promise(function(resolve){
    var settled=false,timer;
    function done(x){if(!settled&&x){settled=true;resolve(x)}}
    function saved(){return caches.match(key,{ignoreSearch:true})}
    timer=setTimeout(function(){saved().then(done)},5000);   /* a very slow network: show the saved copy */
    fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(function(res){clearTimeout(timer);put(key,res);done(res)}).catch(function(){
      clearTimeout(timer);saved().then(function(m){if(m)done(m);else if(!settled){settled=true;resolve(Response.error())}});
    });
  });
}
function swr(r){
  return caches.match(r).then(function(m){
    var net=fetch(r).then(function(res){put(r,res);return res}).catch(function(){return null});
    return m||net.then(function(x){return x||Response.error()});
  });
}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.headers.has('range'))return;   /* audio / video seeking goes straight to the network */
  e.respondWith(r.mode==='navigate'||isShell(u)?netFirst(r):swr(r));
});
