/* أمر 377 (20-12-2026): إشعار وصول الطلب للمندوب
   بعد «إرسال مباشر» تظهر شاشة كبيرة واضحة: وصل الطلب ✓ أو لم يصل ✗،
   ويُحفظ إيصال على جهاز المندوب في «طلباتي المرسلة» (sent.html). */
(function(){
var K='nefal-sent-log',MAX=300;
function en(){return /-en\.html|\/en\.html/.test(location.pathname)||document.documentElement.lang==='en'}
function p2(n){return String(n).padStart(2,'0')}
function fmt(d){d=new Date(d);return p2(d.getDate())+'-'+p2(d.getMonth()+1)+'-'+d.getFullYear()+'  '+p2(d.getHours())+':'+p2(d.getMinutes())}
function get(){try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return []}}
function put(a){try{localStorage.setItem(K,JSON.stringify(a.slice(0,MAX)));return true}catch(e){return false}}
function code(d){var c='';var s='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';for(var i=0;i<4;i++)c+=s[Math.floor(Math.random()*s.length)];return 'N'+String(d.getFullYear()).slice(2)+p2(d.getMonth()+1)+p2(d.getDate())+'-'+p2(d.getHours())+p2(d.getMinutes())+'-'+c}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function css(){if(document.getElementById('nsentcss'))return;var s=document.createElement('style');s.id='nsentcss';s.textContent=
'#nsent{position:fixed;inset:0;z-index:99999;background:rgba(10,20,35,.72);display:flex;align-items:center;justify-content:center;padding:14px;font-family:Cairo,Tahoma,Arial,sans-serif}'+
'#nsent .bx{background:#fff;border-radius:18px;max-width:520px;width:100%;padding:22px 20px;box-shadow:0 20px 60px rgba(0,0,0,.35);text-align:center;color:#0f172a}'+
'#nsent .ic{width:96px;height:96px;border-radius:50%;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;font-size:58px;color:#fff;font-weight:900}'+
'#nsent.ok .ic{background:#16a34a}#nsent.no .ic{background:#dc2626}'+
'#nsent h2{margin:4px 0 6px;font-size:1.6rem;background:none!important;padding:0!important;border:0!important;box-shadow:none!important}#nsent.ok h2{color:#15803d}#nsent.no h2{color:#b91c1c}'+
'#nsent .sb{font-size:1.05rem;margin:0 0 12px;line-height:1.7}'+
'#nsent table{width:100%;border-collapse:collapse;font-size:1rem;margin:6px 0 12px}#nsent td{border:1px solid #e2e8f0;padding:7px 9px;text-align:start}#nsent td:first-child{background:#f1f5f9;font-weight:700;width:38%}'+
'#nsent .cd{font-family:Arial,sans-serif;font-weight:900;letter-spacing:1px;direction:ltr;unicode-bidi:embed}'+
'#nsent .bt{display:block;width:100%;border:0;border-radius:12px;padding:14px;font-size:1.15rem;font-weight:800;cursor:pointer;margin-top:8px;font-family:inherit}'+
'#nsent .b1{background:#1e3a8a;color:#fff}#nsent .b2{background:#e2e8f0;color:#0f172a;text-decoration:none}';
document.head.appendChild(s)}
function base(){var p=location.pathname;var i=p.indexOf('/requests/');if(i>=0)return p.slice(0,i+1);i=p.indexOf('/forms/');if(i>=0)return p.slice(0,i+1);return p.replace(/[^\/]*$/,'')}
function box(cls,html){css();var o=document.getElementById('nsent');if(o)o.remove();o=document.createElement('div');o.id='nsent';o.className=cls;o.setAttribute('role','dialog');o.innerHTML='<div class="bx">'+html+'</div>';document.body.appendChild(o);
 var c=o.querySelector('[data-x]');if(c)c.onclick=function(){o.remove()};return o}
window.NefalSent={
 ok:function(r){var d=new Date(),E=en();var rec={id:code(d),at:d.toISOString(),kind:r.kind||'',name:r.name||'',rep:r.rep||'',prep:r.prep||'',page:location.pathname};
  var a=get();a.unshift(rec);var saved=put(a);
  box('ok','<div class="ic">✓</div><h2>'+(E?'Your request reached Nefal':'وصل طلبك إلى نفال')+'</h2>'+
  '<p class="sb">'+(E?'The request and all its files were saved in Nefal\'s cloud inbox. <b>Do not send it again.</b>':'حُفظ الطلب وجميع ملفاته في وارد نفال على السحابة. <b>لا تُرسله مرة ثانية.</b>')+'</p>'+
  '<table><tr><td>'+(E?'Receipt No.':'رقم الإيصال')+'</td><td class="cd">'+rec.id+'</td></tr>'+
  '<tr><td>'+(E?'Request':'نوع الطلب')+'</td><td>'+esc(rec.kind)+'</td></tr>'+
  '<tr><td>'+(E?'File':'اسم الطلب')+'</td><td>'+esc(rec.name)+'</td></tr>'+
  '<tr><td>'+(E?'Sales officer':'مسؤول المبيعات')+'</td><td>'+esc(rec.rep)+'</td></tr>'+
  '<tr><td>'+(E?'Received at':'وقت الوصول')+'</td><td class="cd">'+fmt(d)+'</td></tr></table>'+
  (saved?'':'<p class="sb">'+(E?'Take a screenshot of this receipt.':'خذ صورة شاشة لهذا الإيصال.')+'</p>')+
  '<button class="bt b1" data-x>'+(E?'Done':'تم')+'</button>'+
  '<a class="bt b2" href="'+base()+'sent.html" target="_blank">'+(E?'📨 My sent requests':'📨 طلباتي المرسلة')+' ('+get().length+')</a>');
  return rec},
 fail:function(r){var E=en();r=r||{};
  box('no','<div class="ic">✗</div><h2>'+(E?'The request did NOT reach Nefal':'الطلب لم يصل إلى نفال')+'</h2>'+
  '<p class="sb">'+esc(r.msg||(E?'Check your internet connection, then press «Send directly» again. Nothing was saved.':'تأكد من اتصال الإنترنت ثم اضغط «إرسال مباشر» مرة أخرى. لم يُحفظ شيء.'))+'</p>'+
  '<button class="bt b1" data-x>'+(E?'OK':'حسنًا')+'</button>')},
 list:get
};
})();
