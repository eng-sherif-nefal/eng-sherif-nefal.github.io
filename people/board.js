/* لوحات الأشخاص الحقيقيين — أمر 384 (21-12-2026)
   الوارد إليك من الإدارة، والإرسال إلى الإدارة، وما أرسلته، ونتائج طلباتك.
   البيانات من سكربت nefal-form بالرقم السري لكل لوحة. */
(function(){
'use strict';
const DIRU='https://script.google.com/macros/s/AKfycbxwqC36S4Qtwods9MkxVE0jJfRPe5cvHf3CQWaPKagV32-4icB3N0TGiSeS8uVKmOv2lQ/exec';
const W=window.PB_WHO;
const CONF={
 fin:{icon:'💰',title:'لوحة مدير الإدارة المالية',sub:'نفال للتكييف — الإدارة المالية',acc:'#0f6b3f',
  inT:'الوارد من المبيعات',inN:'طلبات تنفيذ الأعمال المعتمدة مع تأشيرة م. شريف، والعقود الجارية، والتدفق النقدي، وكل ما ترسله الإدارة إليكم.',
  kinds:['دفعة مستلمة من عميل','مستخلص','عقد مقاول باطن','مصروفات على مشروع','رد على طلب تنفيذ أعمال','أخرى'],
  outN:'أرسلوا إلى المبيعات الدفعات والمستخلصات المستلمة، وعقود مقاولي الباطن، والمصروفات على المشاريع. المرفق اختياري.'},
 exec:{icon:'🏗️',title:'لوحة مدير قسم التنفيذ',sub:'نفال للتكييف — قسم التنفيذ',acc:'#8a4b00',
  inT:'الوارد من الإدارة',inN:'العقود الجارية (بدون أسعار)، وآخر المخططات المعتمدة، وأوامر التعديل وإيقاف العمل، والجدول الزمني.',
  kinds:['تقرير الأعمال المنفذة اليومي','رد على طلب تنفيذ أعمال','طلب مواد','استفسار أو تعارض في الموقع','تعديل من العميل في الموقع','تقرير التشغيل والتسليم','أخرى'],
  outN:'أرسلوا تقرير الأعمال المنفذة يوميًا لكل مشروع (داكت، مواسير، عدد الوحدات…)، وطلبات المواد، واستفسارات الموقع.'},
 store:{icon:'📦',title:'لوحة إدارة المستودعات',sub:'نفال للتكييف — المستودعات',acc:'#1f4f8a',
  inT:'الوارد من الإدارة',inN:'ما ترسله الإدارة إليكم من طلبات ومتابعات.',
  kinds:['مواد ومعدات مصروفة لمشروع','وارد إلى المستودع','مرتجعات من موقع','رصيد المخزون','أخرى'],
  outN:'أرسلوا يوميًا المواد والمعدات المصروفة للمشاريع، والوارد إلى المستودع، والمرتجعات من المواقع.'},
 ali:{icon:'📣',title:'لوحة أ. علي شريف',sub:'نفال للتكييف — التسويق',acc:'#7a1f6b',
  inT:'استقبال من المبيعات',inN:'نسخ طلبات الاتصال بعد توجيهها إلى مسؤول المبيعات، وتوصيات التسويق المعتمدة، ومهام السوشيال ميديا.',
  kinds:['أرقام التسويق الأسبوعية','تقرير تنفيذ توصية تسويق','أخرى'],
  outN:'أرسل أرقام التسويق الأسبوعية كل خميس، وتقرير ما تم في كل توصية.',
  links:[['../../requests/mktreq.html','📣 طلب اعتماد تسويقي','big'],['../../requests/callreq.html','📞 طلب اتصال عميل'],['../../requests/calladd.html','📎 إضافة مرفقات لطلب اتصال قائم'],['../../requests/callcancel.html','↩️ سحب طلب اتصال لم يُعتمد'],['../../requests/services.html','🧾 طلب خدمات'],['../../requests/maint.html','🛠️ طلب صيانة'],['../../requests/support.html','💻 طلب دعم فني'],['../../requests/supplies.html','📦 طلب تأمين احتياجات']]},
 gm:{icon:'🏛️',title:'سعادة المدير العام',sub:'نفال للتكييف — المدير العام',acc:'#7a5c00',
  inT:'الوارد إليكم',inN:'طلبات تنفيذ الأعمال المعتمدة من م. شريف فتحي وما ترسله الإدارة إليكم. اضغط «✍️ اكتب في خانتك» لكتابة ملاحظاتكم والتوقيع في خانة المدير العام على النموذج نفسه، ويعود النموذج إلى الإدارة تلقائيًا.',
  kinds:['رد على طلب تنفيذ أعمال','توجيه','أخرى'],
  outN:'أرسلوا إلى الإدارة أي توجيه أو ملف. المرفق اختياري.'},
 ahmed:{icon:'📐',title:'م. أحمد سعد',sub:'الدراسات والتصميم',acc:'#0b5d3b',inT:'الوارد إليك',inN:'',kinds:['مخططات','رد على طلب','أخرى'],outN:''}
}[W];
if(!CONF){document.body.textContent='لوحة غير معروفة';return}
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='nefal-pb-'+W;let PW='',D=null,busy=false,FLASH='',KT=null;
const fmt=iso=>{try{const d=new Date(iso);return d.toLocaleDateString('en-GB',{timeZone:'Asia/Riyadh'})+' '+d.toLocaleTimeString('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}};
async function api(o){const r=await fetch(DIRU,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({who:W,p:PW},o))});return r.json()}
const ERR={pw:'الرقم السري غير صحيح',locked:'اللوحة مقفلة مؤقتًا بعد 5 محاولات خاطئة — تواصل مع م. شريف فتحي',off:'اللوحة غير مفعّلة حاليًا — تواصل مع م. شريف فتحي','not-setup':'اللوحات لم تُجهَّز بعد'};
function shell(){document.documentElement.style.setProperty('--acc',CONF.acc);document.title=CONF.title+' — نفال';
 document.body.innerHTML=`<header class="hd"><div><h1>${CONF.icon} ${esc(CONF.title)}</h1><p>${esc(CONF.sub)}</p></div><div class="hb" id="hb" hidden><button id="rf" type="button">🔄 تحديث</button><button id="lo" type="button">🚪 خروج</button></div></header>
 <main class="wrap"><section id="lock" class="box"><h2>الدخول إلى اللوحة</h2><p>اكتب الرقم السري الخاص بلوحتك</p><form id="lf" autocomplete="off"><input id="pw" type="password" inputmode="text" maxlength="12" autocomplete="off" placeholder="الرقم السري"><button type="submit">دخول</button></form><div id="lm" class="msg"></div></section>
 <section id="app" hidden></section></main>`;}
function render(){const A=$('app');const newIn=D.inbox.filter(x=>!x.seen).length;
 let h=FLASH?`<div class="flash">${esc(FLASH)}</div>`:'';FLASH='';
 if(CONF.links)h+=`<div class="links">${CONF.links.map(([u,t,c])=>`<a ${c?`class="${c}" `:''}href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div>`;
 h+=`<nav class="tabs"><button data-t="in" class="on">📥 ${esc(CONF.inT)} ${newIn?`<b class="bad">${newIn} جديد</b>`:''}</button><button data-t="send">📤 أرسل إلى الإدارة</button><button data-t="sent">🗂️ ما أرسلته <small>${D.sent.length}</small></button>${(W==='ali'||W==='ahmed'||D.mine.length)?`<button data-t="mine">📋 طلباتي وحالتها <small>${D.mine.length}</small></button>`:''}</nav>`;
 h+=`<div class="pane" data-p="in"><p class="note">${esc(CONF.inN)}</p>${D.inbox.length?D.inbox.map(x=>`<div class="it ${x.seen?'':'new'}"><div><b>${esc(x.name)}</b><small>${x.path?esc(x.path)+' — ':''}${fmt(x.at)}${x.seen?' — فُتح '+fmt(x.seen):' — <span class="red">لم يُفتح</span>'}</small></div><div class="fl"><button data-f="${x.id}" data-n="${esc(x.name)}">📄 فتح</button>${window.NFS&&NFS.is(W,x.name)?`<button class="nfsw" data-w="${x.id}">✍️ اكتب في خانتك</button>`:''}</div></div>`).join(''):'<p class="empty">لا يوجد وارد حتى الآن</p>'}</div>`;
 h+=`<div class="pane" data-p="send" hidden><p class="note">${esc(CONF.outN)}</p>
  <label>النوع</label><select id="sk">${CONF.kinds.map(k=>`<option>${esc(k)}</option>`).join('')}</select>
  <label>المشروع / رقم العقد (اختياري)</label><input id="sp" type="text">
  <label>الرسالة أو التفاصيل</label><textarea id="sn" rows="5" placeholder="اكتب ما تريد إرساله"></textarea>
  <label class="upb">📎 أرفق ملفات (اختياري — PDF أو صور أو Excel)<input id="sf" type="file" multiple hidden></label><ul id="sl"></ul>
  <button id="sb" class="send" type="button">📤 إرسال</button><div id="sm" class="msg"></div></div>`;
 h+=`<div class="pane" data-p="sent" hidden>${D.sent.length?D.sent.map(x=>`<div class="it"><div><b>${esc(x.kind||'رسالة')}${x.project?' — '+esc(x.project):''}</b><small>${esc(x.name)} — ${fmt(x.at)}</small></div><button data-f="${x.id}" data-n="${esc(x.name)}">📄 فتح</button></div>`).join(''):'<p class="empty">لم ترسل شيئًا بعد</p>'}</div>`;
 h+=`<div class="pane" data-p="mine" hidden>${D.mine.length?D.mine.map(x=>`<div class="it"><div><b>${esc(x.t||'طلب')}: ${esc(x.p)}</b><small>${mst(x.st)} — ${fmt(x.at)}</small></div><div class="fl">${x.f.map(f=>`<button data-f="${esc(String(f.u).replace(/^g:/,''))}" data-n="${esc(f.name)}">📄 ${x.st==='wait'?'أسباب انتظار القرار':esc(f.name)}</button>`).join('')}${x.st==='wait'&&(x.why||[]).length?`<small>${x.why.map(esc).join('<br>')}</small>`:''}${addLink(x)}</div></div>`).join(''):'<p class="empty">لا توجد نتائج بعد</p>'}</div>`;
 h+=`<p class="upd">آخر تحديث: ${fmt(D.updated)}</p>`;
 A.innerHTML=h;A.hidden=false;$('lock').hidden=true;$('hb').hidden=false;}
/* أمر 443: إضافة مرفقات لطلب اتصال قائم — نفس الطلب ونفس الرقم */
const addLink=x=>{if(!/اتصال/.test(String(x.t||'')+' '+String(x.p||'')))return '';const p=String(x.p||''),m=p.match(/(?:^|[^0-9])([0-9]{3,5})(?![0-9])/);const c=p.replace(/^[\s\-–—]*[0-9]{3,5}[\s\-–—]*/,'').trim();return `<a class="addatt" target="_blank" rel="noopener" href="../../requests/calladd.html?v=R1${m?'&a_no='+encodeURIComponent(m[1]):''}${c?'&a_client='+encodeURIComponent(c.slice(0,120)):''}">📎 أضف مرفقات لهذا الطلب</a>${x.st!=='ok'&&x.st!=='rej'?` <a class="addatt wd" target="_blank" rel="noopener" href="../../requests/callcancel.html?v=R1${m?'&w_no='+encodeURIComponent(m[1]):''}${c?'&w_client='+encodeURIComponent(c.slice(0,120)):''}">↩️ اسحب هذا الطلب</a>`:''}`};
const mst=k=>{const m={queue:['#64748b','🕓 الطلب في الطابور'],work:['#1d4ed8','⚙️ جاري العمل على الطلب'],wait:['#ea580c','⏳ الطلب في انتظار قرار المهندس شريف'],ok:['#15803d','✅ تم اعتماد الطلب'],rej:['#c81e1e','✕ تم رفض الطلب']}[k]||['#1d4ed8','⚙️ جاري العمل على الطلب'];return `<span style="display:inline-block;background:${m[0]};color:#fff;border-radius:999px;padding:3px 14px;font-weight:800">${m[1]}</span>`};
let FILES=[];
async function load(){$('lm').textContent='جاري التحميل…';try{const j=await api({act:'pb',v:419});if(!j.ok){$('lm').textContent=(ERR[j.err]||('خطأ: '+j.err))+(j.left!=null&&j.err==='pw'?' — متبقٍ '+j.left+' محاولات':'');$('app').hidden=true;$('lock').hidden=false;return false}
 D=j;clearTimeout(KT);KT=NKEEP.arm(PW,()=>{NKEEP.clear('pb-'+W);location.reload()});render();window.NTF&&NTF.login(W,PW);$('lm').textContent='';return true}catch(e){$('lm').textContent='تعذّر الاتصال — حاول مرة أخرى';return false}}
async function openFile(id,name,btn){if(busy)return;busy=true;const t=btn.textContent;btn.textContent='⏳ جاري الفتح…';
 try{const j=await api({act:'pb-file',id:id});if(!j.ok){if(j.url){window.open(j.url,'_blank');}else alert('تعذّر فتح الملف');return}
  const b=Uint8Array.from(atob(j.b64),c=>c.charCodeAt(0));const u=URL.createObjectURL(new Blob([b],{type:j.mime||'application/octet-stream'}));
  const a=document.createElement('a');a.href=u;if(!/pdf|image/.test(j.mime||''))a.download=j.name||name;a.target='_blank';document.body.appendChild(a);a.click();a.remove();
  const it=D.inbox.find(x=>x.id===id);if(it&&!it.seen){it.seen=new Date().toISOString();render();}}
 catch(e){alert('تعذّر فتح الملف')}finally{busy=false;btn.textContent=t}}
function b64(f){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)})}
async function send(){if(busy)return;const note=$('sn').value.trim();if(!note&&!FILES.length){$('sm').textContent='اكتب رسالة أو أرفق ملفًا';return}
 let tot=0;FILES.forEach(f=>tot+=f.size);if(tot>25e6){$('sm').textContent='حجم المرفقات كبير — الحد 25 ميجابايت';return}
 busy=true;$('sb').disabled=true;$('sm').textContent='⏳ جاري الإرسال…';
 try{const files=[];for(const f of FILES)files.push({name:f.name,mime:f.type||'application/octet-stream',b64:await b64(f)});
  const j=await api({act:'pb-send',kind:$('sk').value,project:$('sp').value.trim(),note:note,files:files});
  if(!j.ok){$('sm').textContent='⛔ لم يُرسل: '+(ERR[j.err]||j.err);return}
  FLASH='✓ أُرسل إلى الإدارة بنجاح';FILES=[];$('sn').value='';$('sp').value='';$('sl').innerHTML='';await load();
  document.querySelector('[data-t="sent"]').click();}
 catch(e){$('sm').textContent='⛔ تعذّر الإرسال — حاول مرة أخرى'}finally{busy=false;const b=$('sb');if(b)b.disabled=false}}
shell();
document.addEventListener('submit',async e=>{if(e.target.id!=='lf')return;e.preventDefault();PW=$('pw').value.trim();if(!PW)return;await load()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b===t));document.querySelectorAll('.pane').forEach(p=>p.hidden=p.dataset.p!==t.dataset.t);return}
 const w=e.target.closest('[data-w]');if(w){const it=D.inbox.find(x=>x.id===w.dataset.w);if(!it||busy)return;busy=true;const t=w.textContent;w.textContent='⏳';NFS.open(W,it,api,()=>{FLASH='✓ أُعيد النموذج إلى الإدارة بتعليقك';load()}).catch(err=>alert(err.message||err)).finally(()=>{busy=false;w.textContent=t});return}
 const f=e.target.closest('[data-f]');if(f){openFile(f.dataset.f,f.dataset.n,f);return}
 if(e.target.id==='sb'){send();return}
 if(e.target.id==='rf'){load();return}
 if(e.target.id==='lo'){NKEEP.clear('pb-'+W);try{sessionStorage.removeItem(KEY)}catch(_){}location.reload();return}
 const r=e.target.closest('[data-rm]');if(r){FILES.splice(+r.dataset.rm,1);$('sl').innerHTML=FILES.map((f,i)=>`<li>✓ ${esc(f.name)} <button type="button" data-rm="${i}">إزالة</button></li>`).join('')}});
document.addEventListener('change',e=>{if(e.target.id==='sf'){FILES=FILES.concat([...e.target.files]).slice(0,10);e.target.value='';$('sl').innerHTML=FILES.map((f,i)=>`<li>✓ ${esc(f.name)} <button type="button" data-rm="${i}">إزالة</button></li>`).join('')}});
/* أمر 427: الدخول المباشر على الجهاز المحفوظ */
try{sessionStorage.removeItem(KEY)}catch(e){}
NKEEP.init({id:'pb-'+W,form:'lf',pw:'pw',err:'lm',lock:'lock',out:'-'});
})();
