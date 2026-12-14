importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyAitQuUaqZ4a0662VVVl_UvbTpliBAD434',authDomain:'shehabpharamcyapp.firebaseapp.com',projectId:'shehabpharamcyapp',storageBucket:'shehabpharamcyapp.firebasestorage.app',messagingSenderId:'152350818232',appId:'1:152350818232:web:60a0f7e6fc12d5601f594d'});
const fcm=firebase.messaging();
function savePushInbox(payload){return new Promise((resolve,reject)=>{const r=indexedDB.open('shehab-notifications-v1',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('items'))r.result.createObjectStore('items',{keyPath:'id'})};r.onsuccess=()=>{const db=r.result,d=payload.data||{},n=payload.notification||{},tx=db.transaction('items','readwrite');tx.objectStore('items').put({id:String(d.id||Date.now()+'-'+Math.random().toString(36).slice(2)),title:n.title||d.title||'صيدليات شهاب',body:n.body||d.body||'لديك تحديث جديد',date:Date.now(),read:false});tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error)}};r.onerror=()=>reject(r.error)})}
/* مهم: Firebase بيعرض إشعار حقل notification تلقائياً في الخلفية.
   لو عرضنا الإشعار تاني من هنا بيظهر مرتين، فبنكتفي بتخزينه
   في صندوق إشعارات التطبيق بس (وFirebase يعرض الإشعار الواحد). */
fcm.onBackgroundMessage(payload=>savePushInbox(payload));
self.addEventListener('notificationclick',e=>{e.notification.close();const url=e.notification.data&&e.notification.data.url||'https://amersn.github.io/shehabpharmacies/';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(xs=>{for(const c of xs){if(c.url.startsWith('https://amersn.github.io/shehabpharmacies/'))return c.focus().then(()=>c.navigate(url))}return clients.openWindow(url)}))});
const C='shehab-v31-centered-symbol-buttons',F=['./','index.html','config.js','logo.png','icon-192.png','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
