/* أمر 422 (23-12-2026): زر «تفعيل الإشعارات» وزر التجربة على كل لوحة.
   تستدعيه اللوحة بعد الدخول: NTF.login(مفتاح اللوحة، الرقم السري). */
(function(){'use strict';
const API='https://script.google.com/macros/s/AKfycbxwqC36S4Qtwods9MkxVE0jJfRPe5cvHf3CQWaPKagV32-4icB3N0TGiSeS8uVKmOv2lQ/exec';
const KEY='BMQ1fdnt6Bwy3T0I5rEgiutWHz1NBmgL1-X_MuU65tgsfAGK9Xw0peyxWgsoUOA4wzRWX604tp6inxaibXPzyHg';
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const ALONE=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const CAN='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
let B='',PW='',box=null,busy=false,AC=null;
const LS=k=>'nefal-ntf-'+B+'-'+k;
const get=k=>{try{return localStorage.getItem(LS(k))}catch(_){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(LS(k)):localStorage.setItem(LS(k),v)}catch(_){}};
async function api(o){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({b:B,p:PW},o)),cache:'no-store'});return r.json()}
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));
const b64=u=>btoa(String.fromCharCode.apply(null,new Uint8Array(u))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const late=(p,ms,m)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error(m)),ms))]);
const css=document.createElement('style');css.textContent='.ntf{background:#fff;color:#0f1c33;border:3px solid #c9a227;border-radius:16px;padding:14px 16px;margin:0 0 16px;font:600 18px/1.6 Cairo,Tahoma,sans-serif;text-align:right;direction:rtl}.ntf.ok{border-color:#15803d}.ntf b{font-weight:800}.ntf .nb{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.ntf button{flex:1 1 200px;min-height:60px;border:0;border-radius:14px;background:#13294b;color:#fff;font:800 21px/1.3 Cairo,Tahoma,sans-serif;padding:8px 14px;cursor:pointer}.ntf button.t{background:#15803d}.ntf button.x{flex:0 1 auto;min-height:44px;background:#fff;color:#13294b;border:2px solid #13294b;font-size:16px}.ntf button:disabled{opacity:.6}.ntf .m{margin-top:8px;font-weight:800}.ntf .e{color:#b91c1c}.ntf ol{margin:8px 0 0;padding:0 26px 0 0}.nfo{position:fixed;inset:0;z-index:99999;background:rgba(10,20,40,.75);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl}.nfo div{background:#fff;color:#0f1c33;border-radius:18px;padding:20px;max-width:460px;width:100%;font:700 19px/1.6 Cairo,Tahoma,sans-serif;text-align:right;overflow-wrap:anywhere}.nfo button{display:block;width:100%;min-height:58px;margin-top:12px;border-radius:14px;border:2px solid #13294b;background:#13294b;color:#fff;font:800 20px Cairo,Tahoma,sans-serif}.nfo button.c{background:#fff;color:#13294b}';
document.head.appendChild(css);
function chime(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();[[880,0],[1175,.18],[1568,.36]].forEach(([f,t])=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.45,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.5);o.start(s);o.stop(s+.55)})}catch(_){}}
if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.nefalPush&&!document.hidden)chime()});
const reg=()=>navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready);
const dev=()=>IOS?'آيفون / آيباد':/Android/.test(UA)?'أندرويد':/Windows/.test(UA)?'ويندوز':/Mac/.test(UA)?'ماك':'جهاز';
async function save(s){const j=s.toJSON();const r=await api({act:'ntf-on',ep:s.endpoint,k:j.keys.p256dh,a:j.keys.auth,dev:dev()});if(!r||!r.ok)throw new Error('reg');put('on','1');put('ep',s.endpoint);put('at',String(Date.now()))}
async function subscribe(){const r=await late(reg(),20000,'sw');let s=await r.pushManager.getSubscription();
  if(s&&s.options&&s.options.applicationServerKey&&b64(s.options.applicationServerKey)!==KEY){await s.unsubscribe();s=null}
  if(!s)s=await late(r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(KEY)}),30000,'sub');await save(s);return s}
function msg(t,bad){const m=box&&box.querySelector('.m');if(m){m.textContent=t||'';m.classList.toggle('e',!!bad)}}
function draw(note){if(!box)return;box.className='ntf';
  if(!CAN){box.innerHTML=IOS&&!ALONE?'<b>🔔 لتصلك الإشعارات بصوت على آيفون</b><ol><li>افتح هذه الصفحة من متصفح Safari، وليس من داخل واتساب.</li><li>اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية».</li><li>افتح اللوحة من الأيقونة الجديدة، وأدخل رقمك السري، ثم اضغط «تفعيل الإشعارات».</li></ol>':IOS?'<b>🔔 الإشعارات تحتاج iOS 16.4 أو أحدث.</b> حدّث نظام الجوال، ثم افتح اللوحة من الأيقونة مرة أخرى.':'<b>🔔 هذا المتصفح لا يدعم الإشعارات.</b> افتح رابط اللوحة من متصفح Chrome.';return}
  if(Notification.permission==='denied'){box.innerHTML='<b>🔕 الإشعارات محظورة على هذا الجهاز.</b> اسمح بها من إعدادات الجوال أو إعدادات الموقع في المتصفح، ثم افتح اللوحة مرة أخرى.';return}
  if(Notification.permission==='granted'&&get('on')==='1'){box.className='ntf ok';box.innerHTML='<b>✅ الإشعارات مفعّلة على هذا الجهاز</b><div class="nb"><button type="button" class="t" data-n="test">🔊 تجربة الإشعار والصوت</button><button type="button" class="x" data-n="off">إيقاف</button></div><div class="m" role="status"></div>'}
  else box.innerHTML='<b>فعّل الإشعارات ليصلك صوت عند وصول أي جديد إلى لوحتك.</b><div class="nb"><button type="button" data-n="on">🔔 تفعيل الإشعارات</button></div><div class="m" role="status"></div>';
  msg(note)}
async function act(k,b){if(busy)return;busy=true;b.disabled=true;chimeReady();
  try{if(k==='on'){const p=await Notification.requestPermission();if(p!=='granted'){draw();if(p!=='denied')msg('لم يُسمح بالإشعارات. اضغط الزر مرة أخرى واختر «سماح».',1);return}
      msg('⏳ جاري التفعيل…');await subscribe();draw('تم التفعيل. اضغط زر التجربة وتأكد من سماع الصوت.')}
    else if(k==='test'){msg('⏳ جاري إرسال إشعار تجريبي…');const s=await subscribe();const j=await api({act:'ntf-test',ep:s.endpoint});if(!j||!j.ok)throw new Error('test');
      if(!j.sent){const r=await reg();await r.showNotification('🔔 إشعار تجريبي من نفال',{body:'ظهر الإشعار بنجاح. تأكد من سماع الصوت.',icon:'/notify/icon-192.png',badge:'/notify/badge.png',dir:'rtl',lang:'ar',tag:'test-'+Date.now(),vibrate:[250,120,250],data:{u:location.pathname}});chime()}
      msg('✓ ظهر الإشعار؟ إن لم تسمع صوتًا، فتأكد أن الجوال ليس على الصامت أو «عدم الإزعاج».')}
    else if(k==='off'){const r=await reg(),s=await r.pushManager.getSubscription();if(s){const j=await api({act:'ntf-off',ep:s.endpoint});if(!j||!j.ok)throw new Error('off')}put('on',null);draw('أُوقفت الإشعارات على هذا الجهاز.')}}
  catch(e){console.warn('ntf',e);msg(k==='off'?'تعذّر الإيقاف. حاول مرة أخرى.':'تعذّر الاتصال بخدمة الإشعارات. تأكد من الإنترنت وحاول مرة أخرى.',1)}
  finally{busy=false;b.disabled=false}}
function chimeReady(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(_){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ntf [data-n]');if(b)act(b.dataset.n,b)});
/* من أيقونة الشاشة الرئيسية في آيفون لا تُفتح الملفات المؤقتة في نافذة جديدة: نعرضها عبر قائمة المشاركة (فتح / حفظ / واتساب). */
if(IOS&&ALONE){const M=new Map(),c0=URL.createObjectURL.bind(URL),w0=window.open.bind(window),k0=HTMLAnchorElement.prototype.click;
  URL.createObjectURL=o=>{const u=c0(o);if(o instanceof Blob)M.set(u,o);return u};
  const show=(u,n)=>{const b=M.get(u);if(!b)return false;const ext={'application/pdf':'.pdf','text/csv':'.csv','image/png':'.png','image/jpeg':'.jpg'}[(b.type||'').split(';')[0]]||'';let name=n||b.name||'ملف نفال';if(!/\.[A-Za-z0-9]{2,5}$/.test(name))name+=ext;
    const f=new File([b],name,{type:b.type||'application/octet-stream'}),d=document.createElement('div');d.className='nfo';d.innerHTML='<div><span></span><button type="button">📄 فتح الملف أو حفظه</button><button type="button" class="c">إغلاق</button></div>';d.querySelector('span').textContent=name;
    const [a,x]=d.querySelectorAll('button');a.onclick=()=>{if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).then(()=>d.remove()).catch(()=>{});else{location.href=u}};x.onclick=()=>d.remove();document.body.appendChild(d);return true};
  window.open=(u,...r)=>show(String(u||''))?null:w0(u,...r);
  HTMLAnchorElement.prototype.click=function(){if(!show(this.href,this.download))k0.call(this)};
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="blob:"]');if(a&&show(a.href,a.download||a.textContent==='فتح'&&(a.parentNode.querySelector('a[download]')||{}).download))e.preventDefault()},true)}
window.NTF={login(b,p){B=b;PW=p;const host=document.querySelector('main.wrap')||document.body;if(!box){box=document.createElement('section');box.setAttribute('aria-label','الإشعارات')}
    if(box.parentNode!==host)host.insertBefore(box,host.firstChild);box.hidden=false;draw();
    if(CAN&&Notification.permission==='granted'&&get('on')==='1')reg().then(r=>r.pushManager.getSubscription()).then(s=>{if(!s||s.endpoint!==get('ep')||Date.now()-Number(get('at')||0)>3*864e5)return subscribe()}).catch(()=>{})},
  logout(){PW='';if(box)box.hidden=true}};
})();
