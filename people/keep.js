/* أمر 427 (23-12-2026) — الدخول المباشر على الجهاز المحفوظ ومدة بقاء اللوحة مفتوحة.
   - «تذكّرني على هذا الجهاز»: يُحفظ الرقم السري على هذا الجهاز فقط، ويدخل صاحب اللوحة مباشرة
     حتى يضغط «خروج» أو يُغيَّر رقمه من «أوامر لوحات المتابعة».
   - الجهاز غير المحفوظ: تبقى اللوحة مفتوحة عدد الساعات المحدد في keep.json (8 ساعات) من وقت الدخول،
     ولا تُقفل عند إعادة تحميل الصفحة أو العودة من ملف أو تطبيق آخر.
   - المفاتيح في people/keep.json:  on (تشغيل/إيقاف الأمر كله)، hours (ساعات الجهاز غير المحفوظ)،
     off (قائمة اللوحات الموقوف عنها الدخول المباشر). */
(function(){
'use strict';
var CFG={on:true,hours:8,off:[]};
var ready=fetch('/people/keep.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()})
  .then(function(j){if(j&&typeof j==='object'){if(j.on===false)CFG.on=false;if(+j.hours>0)CFG.hours=+j.hours;if(Array.isArray(j.off))CFG.off=j.off}})
  .catch(function(){});
var LK=function(id){return 'nefal-keep-'+id},SK=function(id){return 'nefal-sess-'+id};
var span=function(){return CFG.hours*3600*1000};
function allowed(id){return CFG.on!==false&&CFG.off.indexOf(id)<0}
function sess(id){try{var s=JSON.parse(sessionStorage.getItem(SK(id))||'null');if(s&&s.pw&&Date.now()-s.at<span())return s;sessionStorage.removeItem(SK(id))}catch(e){}return null}
function peek(id){
  try{if(allowed(id)){var v=localStorage.getItem(LK(id));if(v)return {pw:v,keep:true}}else localStorage.removeItem(LK(id))}catch(e){}
  var s=sess(id);return s?{pw:s.pw,keep:false}:null}
function put(id,pw,keep){
  if(!pw)return;
  if(keep&&allowed(id)){try{localStorage.setItem(LK(id),pw);sessionStorage.removeItem(SK(id));return}catch(e){}}
  try{localStorage.removeItem(LK(id))}catch(e){}
  try{var s=sess(id);sessionStorage.setItem(SK(id),JSON.stringify({pw:pw,at:s&&s.pw===pw?s.at:Date.now()}))}catch(e){}}
function clear(id){try{localStorage.removeItem(LK(id))}catch(e){}try{sessionStorage.removeItem(SK(id))}catch(e){}}
/* المدة الباقية قبل القفل التلقائي بالمللي ثانية؛ Infinity للجهاز المحفوظ */
function left(id){try{if(allowed(id)&&localStorage.getItem(LK(id)))return Infinity}catch(e){}var s=sess(id);return s?Math.max(1000,s.at+span()-Date.now()):span()}
function boxHtml(cid){return '<label class="nkeep" style="display:flex;gap:10px;align-items:center;justify-content:center;margin-top:14px;font-size:18px;font-weight:700;line-height:1.5;cursor:pointer">'
  +'<input type="checkbox" id="'+cid+'" style="width:28px;height:28px;flex:0 0 auto"> تذكّرني على هذا الجهاز — دخول مباشر</label>'
  +'<div class="nkeepn" style="font-size:15px;opacity:.8;text-align:center;margin-top:4px">لا تفعّل هذا الخيار على جهاز يستخدمه غيرك.</div>'}

var cur=null,auto=false;
/* o = {id, form, pw, err, lock, out} معرّفات عناصر الصفحة */
function init(o){cur=o;return ready.then(function(){
  var g=function(i){return document.getElementById(i)},f=g(o.form),p=g(o.pw);if(!f||!p)return;
  var ok=allowed(o.id);
  if(ok&&!g('keep')){var w=document.createElement('div');w.innerHTML=boxHtml('keep');var b=f.querySelector('button[type=submit]');while(w.firstChild)f.insertBefore(w.firstChild,b)}
  /* السماح للمتصفح أو الجهاز بحفظ الرقم السري */
  f.setAttribute('autocomplete','on');p.setAttribute('autocomplete','current-password');p.setAttribute('name','password');
  if(!f.querySelector('input[name=username]')){var u=document.createElement('input');u.type='text';u.name='username';u.autocomplete='username';u.value='nefal-'+o.id;u.readOnly=true;u.tabIndex=-1;u.setAttribute('aria-hidden','true');u.style.cssText='position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';f.insertBefore(u,f.firstChild)}
  var out=g(o.out);if(out)out.addEventListener('click',function(){clear(o.id);var k=g('keep');if(k)k.checked=false});
  var s=peek(o.id);if(!s)return;
  var k=g('keep');if(k)k.checked=s.keep;
  auto=true;p.value=s.pw;
  if(f.requestSubmit)f.requestSubmit();else f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
  var n=0,t=setInterval(function(){var L=g(o.lock),E=g(o.err),m=E?E.textContent:'';
    if(L&&L.hidden){auto=false;clearInterval(t);return}
    if(/غير صحيح/.test(m)){auto=false;clearInterval(t);clear(o.id);if(k)k.checked=false;p.value='';E.textContent='تغيّر الرقم السري لهذه اللوحة — اكتب الرقم الجديد.';return}
    if(++n>120||(m&&!/جاري/.test(m))){auto=false;clearInterval(t);p.value=''}},250)})}
/* تُستدعى بعد نجاح الدخول: تحفظ حسب خانة «تذكّرني» وتعيد المدة الباقية قبل القفل */
function opened(pw){if(!cur)return span();var k=document.getElementById('keep');put(cur.id,pw,!!(k&&k.checked));return left(cur.id)}
/* مؤقّت القفل: لا مؤقّت للجهاز المحفوظ */
function arm(pw,fn){var ms=opened(pw);return ms===Infinity?null:setTimeout(fn,Math.min(ms,2147000000))}
window.NKEEP={ready:ready,allowed:allowed,peek:peek,put:put,clear:clear,left:left,boxHtml:boxHtml,init:init,opened:opened,arm:arm,cfg:CFG};
})();
