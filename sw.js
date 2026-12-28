const C='compass-v10';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})
    .catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});

/* ===== إشعارات بوصلتي ===== */
function logNtf(body){return new Promise(function(res){var q=indexedDB.open('sf-ntf',1);q.onupgradeneeded=function(){q.result.createObjectStore('n',{autoIncrement:true})};q.onerror=res;
  q.onsuccess=function(){var tx=q.result.transaction('n','readwrite');tx.objectStore('n').add({t:Date.now(),body:body});tx.oncomplete=tx.onerror=res}})}
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data.json(); } catch (x) {}
  var o = { body: d.body || '', dir: 'rtl', lang: 'ar', silent: false, vibrate: [300, 150, 300], data: { done: d.done || '' } };
  if (d.tag) { o.tag = d.tag; o.renotify = true; }
  if (d.done) o.actions = [{ action: 'done', title: 'فتح' }];
  e.waitUntil(Promise.all([self.registration.showNotification(d.title || 'بوصلتي', o), logNtf(d.body || d.title || '')]));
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
