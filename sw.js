/* أمر 422 (23-12-2026): إشعارات لوحات نفال. لا يخزّن صفحات ولا يعترض أي طلب. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){}
  const t=d.t||'نفال للتكييف',o={body:d.m||'وصلك جديد على لوحتك',icon:'/notify/icon-192.png',badge:'/notify/badge.png',dir:'rtl',lang:'ar',tag:d.g||String(Date.now()),renotify:true,silent:false,vibrate:[250,120,250],data:{u:d.u||'/'}};
  e.waitUntil(Promise.all([self.registration.showNotification(t,o),self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L.forEach(c=>c.postMessage({nefalPush:1})))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.u)||'/',self.location.origin);
  if(u.origin!==self.location.origin)return;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>new URL(x.url).pathname===u.pathname);return c?c.focus():self.clients.openWindow(u.pathname)}))});
