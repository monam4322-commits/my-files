const C='compass-v14';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&/^compass-v\d/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* افتح من النسخة المحفوظة فورًا، وحدّثها في الخلفية للمرة القادمة */
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  /* صور التخزين: رابطها يتغير كل مرة، فنحفظها حسب المسار ولا نعيد تنزيلها */
  if(r.method==='GET'&&r.destination==='image'&&u.pathname.indexOf('/storage/v1/object/sign/')>=0){
    const key=u.origin+u.pathname;
    e.respondWith(caches.open('sf-media').then(async c=>{
      const m=await c.match(key);if(m)return m;
      try{const res=await fetch(r.url,{mode:'cors',credentials:'omit'});
        if(res.ok){await c.put(key,res.clone()).catch(()=>{});const k=await c.keys();for(const x of k.slice(0,Math.max(0,k.length-150)))await c.delete(x)}
        return res}catch(x){return fetch(r)}
    }).catch(()=>fetch(r)));return}
  const lib=u.href.indexOf('https://cdn.jsdelivr.net/npm/sortablejs@')===0;
  if(r.method!=='GET'||(u.origin!==location.origin&&!lib)||r.cache==='reload')return;
  /* فحص التحديث: من الشبكة، ونحفظ الصفحة الجديدة قبل إعادة التحميل */
  if(r.cache==='no-store'){if(/(\/|index\.html)$/.test(u.pathname))e.respondWith(fetch(r).then(async res=>{
    if(res.ok){const c=await caches.open(C),base=new URL('./',location).href;for(const k of[base,base+'index.html'])await c.put(k,res.clone())}
    return res}));return}
  const hit=caches.open(C).then(c=>c.match(r,{ignoreSearch:r.mode==='navigate'}));
  const net=fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(res=>{
    if(res.ok){const cp=res.clone();return caches.open(C).then(c=>c.put(r,cp)).catch(()=>{}).then(()=>res)}
    return res});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(hit.then(m=>m||net.catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())));
});

/* ===== إشعارات بوصلتي ===== */
function logNtf(body){return new Promise(function(res){var q=indexedDB.open('sf-ntf',1);q.onupgradeneeded=function(){q.result.createObjectStore('n',{autoIncrement:true})};q.onerror=res;
  q.onsuccess=function(){var tx=q.result.transaction('n','readwrite');tx.objectStore('n').add({t:Date.now(),body:body});tx.oncomplete=tx.onerror=res}})}
function inChat(d){return clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
  return Promise.all(l.filter(function(c){return c.visibilityState==='visible'}).map(function(c){return new Promise(function(res){
    var ch=new MessageChannel();setTimeout(function(){res(false)},800);
    ch.port1.onmessage=function(ev){var a=ev.data;res(!!a&&(d.tag==='msg-'+a.id||String(d.title||'').trim()===String(a.name||'').trim()))};
    c.postMessage({askChat:true},[ch.port2])})})).then(function(r){return r.indexOf(true)>=0})}).catch(function(){return false})}
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data.json(); } catch (x) {}
  var o = { body: d.body || '', dir: 'rtl', lang: 'ar', silent: false, vibrate: [300, 150, 300], data: { done: d.done || '' } };
  if (d.tag) { o.tag = d.tag; o.renotify = true; }
  if (d.done) o.actions = [{ action: 'done', title: 'فتح' }];
  var msg = String(d.tag || '').indexOf('msg-') === 0;
  /* لا إشعار ولا تسجيل لرسائل المحادثة المفتوحة. Safari يلغي الاشتراك مع الإشعارات الصامتة، فنستثنيه */
  var canSkip = msg && /Chrome|Firefox/.test(navigator.userAgent);
  e.waitUntil((canSkip ? inChat(d) : Promise.resolve(false)).then(function (open) {
    if (open) return;
    return Promise.all([self.registration.showNotification(d.title || 'بوصلتي', o), logNtf(msg ? d.title + ': ' + (d.body || '') : d.body || d.title || '')]);
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var k = e.notification.data ? e.notification.data.done : '';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    if (!l.length) return clients.openWindow(k ? './#done-' + k : './');
    if (k) l[0].postMessage({ ntfDone: k });
    return l[0].focus();
  }));
});
