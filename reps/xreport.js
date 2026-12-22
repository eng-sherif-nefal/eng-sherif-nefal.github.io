/* الأعمال المنفذة — فرع الشرقية (أمر 408، 22-12-2026). تعمل في لوحة م. شريف جبر فقط. ومعها «الجداول الزمنية للمشاريع» (أمر 409).
   الإرسال عبر سكربت nefal-form (who=xgabr) بنفس الرقم السري للوحة، والمشاريع تأتي من العقود الجارية. */
(function(){
'use strict';
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dig=v=>String(v==null?'':v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[,٬]/g,'').trim();
const NUM=v=>{const t=dig(v);if(t==='')return null;const n=Number(t);return isFinite(n)?n:NaN};
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh'}).format(new Date());
const dmy=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?m[3]+'-'+m[2]+'-'+m[1]:(s||'')};
const when=iso=>{try{return new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(iso))}catch(e){return ''}};
const LK='nefal-xr-new',MAXF=8,MAXB=25e6;
let call=null,D=null,FILES=[],busy=false,box=null,sbox=null;
const pend=()=>{try{return JSON.parse(localStorage.getItem(LK)||'[]')}catch(e){return []}};
const savePend=a=>{try{localStorage.setItem(LK,JSON.stringify(a.slice(-30)))}catch(e){}};
const CSS=`.xr{border:3px solid #8a4b00;border-radius:16px;margin:12px 0;background:var(--card)}
.xr>summary{list-style:none;cursor:pointer;background:#8a4b00;color:#fff;font-weight:800;font-size:22px;padding:16px;border-radius:12px;text-align:center}
.xr>summary::-webkit-details-marker{display:none}.xr .in{padding:12px}
.xr .xt{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.xr .xt button{flex:1 1 30%;min-height:54px;border-radius:12px;border:2px solid #8a4b00;background:transparent;color:inherit;font:inherit;font-weight:800;font-size:17px;cursor:pointer}
.xr .xt button.on{background:#8a4b00;color:#fff}.xr .xt b{background:#dc2626;color:#fff;border-radius:99px;padding:0 9px;margin-inline-start:4px}
.xr label.l{display:block;font-weight:800;font-size:18px;margin:14px 0 6px;text-align:right}
.xr input[type=text],.xr input[type=date],.xr select,.xr textarea{width:100%;box-sizing:border-box;min-height:52px;font:inherit;font-size:18px;padding:10px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:inherit;text-align:right}
.xr .card{border:2px solid var(--line);border-radius:12px;padding:10px;margin:8px 0;text-align:right}
.xr .stg{display:grid;grid-template-columns:1fr 120px;gap:10px;align-items:center}.xr .stg small,.xr .hint{color:var(--mute);font-size:16px}
.xr .hint{margin:4px 0;text-align:right}.xr input.n{text-align:center!important;direction:ltr}
.xr .qr{display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px}.xr .qr .w{grid-column:1/-1;display:flex;gap:8px}
.xr button.a,.xr label.a{display:block;width:100%;box-sizing:border-box;min-height:54px;line-height:1.5;padding:12px;border-radius:12px;border:2px dashed #8a4b00;background:transparent;color:inherit;font:inherit;font-weight:800;font-size:18px;text-align:center;cursor:pointer;margin-top:8px}
.xr button.s{width:100%;min-height:64px;border:0;border-radius:14px;background:#15803d;color:#fff;font:inherit;font-weight:800;font-size:22px;margin-top:16px;cursor:pointer}.xr button.s:disabled{opacity:.6}
.xr button.x{border:0;border-radius:10px;background:#dc2626;color:#fff;font:inherit;font-weight:800;padding:8px 14px;min-height:46px;cursor:pointer}
.xr button.o{border:0;border-radius:10px;background:#13294b;color:#fff;font:inherit;font-weight:800;padding:8px 16px;min-height:46px;cursor:pointer;margin:4px 0 0 6px}
.xr .m{font-weight:800;font-size:18px;margin-top:10px;text-align:right}.xr .m.bad{color:#dc2626}.xr .m.ok{color:#16a34a}
.xr .new{border-color:#dc2626}.xr ul{margin:6px 0;padding:0;list-style:none}.xr li{margin:6px 0;font-size:17px;text-align:right;overflow-wrap:anywhere}
@media(max-width:480px){.xr .stg{grid-template-columns:1fr 96px}.xr .qr{grid-template-columns:1fr 1fr}.xr .qr .t{grid-column:1/-1}}`;
const $=q=>box.querySelector(q);
/* أمر 409 (22-12-2026): «📅 الجداول الزمنية للمشاريع» — زر مستقل أعلى اللوحة، بطاقة لكل مشروع، وعدد الجديد بالأحمر على الزر */
const SCSS=`.xs{border-color:#0b5c6b}.xs>summary{background:#0b5c6b}.xs>summary b{display:inline-block;background:#dc2626;color:#fff;border-radius:99px;padding:0 14px;margin-inline-start:8px;font-size:20px}
.xs .note{background:#e6f4f6;color:#0b3d47;border-radius:12px;padding:12px;font-size:18px;font-weight:700;line-height:1.7;text-align:right;margin:0 0 10px}
.xs .card{padding:14px}.xs .card h4{margin:0 0 6px;font-size:20px;line-height:1.6;text-align:right}.xs .card p{margin:4px 0;font-size:18px;line-height:1.6;text-align:right}
.xs .wait{color:#8a4b00;font-weight:800}.xs .nw{display:inline-block;background:#dc2626;color:#fff;border-radius:99px;padding:0 12px;font-weight:800;font-size:16px}
.xs button.b,.xs a.b{display:block;width:100%;box-sizing:border-box;min-height:60px;padding:14px;margin-top:10px;border:0;border-radius:12px;background:#0b5c6b;color:#fff;font:inherit;font-weight:800;font-size:20px;text-align:center;text-decoration:none;cursor:pointer}
.xs a.b{background:#15803d}.xs details.old{margin-top:10px}.xs details.old summary{cursor:pointer;font-weight:800;font-size:17px;min-height:44px;text-align:right}.xs details.old button.b,.xs details.old a.b{min-height:50px;font-size:17px;background:#475569}`;
const SK='nefal-xs-seen',isSch=x=>/^\s*الجدول الزمني المعتمد/.test(x.name||''),nk=v=>String(v||'').replace(/\s+/g,'').toUpperCase();
const sseen=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}')}catch(e){return {}}};
const isNew=x=>!x.seen&&!sseen()[x.id];
const schNo=x=>{const f=String(x.path||'').split(' / ')[0]||String(x.name).replace(/^\s*الجدول الزمني المعتمد\s*-\s*/,'');const i=f.indexOf(' - ');return {no:i>0?f.slice(0,i):f,name:i>0?f.slice(i+3):''}};
function sched(){if(!sbox)return;const all=((D&&D.inbox)||[]).filter(isSch).sort((a,b)=>a.at<b.at?1:-1),by={};all.forEach(x=>{const k=nk(schNo(x).no);(by[k]=by[k]||[]).push(x)});
  const L=((D&&D.projects)||[]).filter(p=>!p.noContract).map(p=>{const k=nk(p.no),f=by[k]||[];delete by[k];return {no:p.no,name:p.name,rep:p.rep,f}});
  Object.values(by).forEach(f=>{const n=schNo(f[0]);L.push({no:n.no,name:n.name.replace(/\.pdf$/i,''),rep:'',f})});
  const rank=p=>!p.f.length?2:isNew(p.f[0])?0:1;L.sort((a,b)=>rank(a)-rank(b));
  const nw=L.filter(p=>p.f.length&&isNew(p.f[0])).length,ready=L.filter(p=>p.f.length).length;
  sbox.querySelector('summary').innerHTML='📅 الجداول الزمنية للمشاريع'+(nw?` <b>${nw} جديد</b>`:'');
  const btn=(x,t)=>`<button type="button" class="b" data-xf="${E(x.id)}" data-n="${E(x.name)}">${t}</button>`;
  sbox.querySelector('.in').innerHTML=`<p class="note">هذه الجداول معتمدة من م. شريف فتحي، والتنفيذ على أساسها. تشمل مشاريعك ومشاريع م. عامر شهزاد وم. محمد سامي، لأن تنفيذها تحت مسؤوليتك.</p>`+
   (L.length?`<p class="hint">وصل ${ready} من ${L.length}</p>`+L.map(p=>`<div class="card ${p.f.length&&isNew(p.f[0])?'new':''}"><h4>${p.no?'عقد <bdi>'+E(p.no)+'</bdi> — ':''}${E(p.name)}</h4>${p.rep?`<p>المهندس المسؤول: ${E(p.rep)}</p>`:''}${p.f.length?`<p>وصل بتاريخ: <bdi>${when(p.f[0].at)}</bdi> ${isNew(p.f[0])?'<span class="nw">جديد</span>':''}</p>${btn(p.f[0],'📄 افتح الجدول الزمني')}${p.f.length>1?`<details class="old"><summary>نسخ أقدم (${p.f.length-1}) — للرجوع إليها فقط</summary>${p.f.slice(1).map(x=>btn(x,'📄 نسخة '+when(x.at))).join('')}</details>`:''}`:'<p class="wait">⏳ لم يصل الجدول المعتمد بعد، وسيظهر هنا فور اعتماده.</p>'}</div>`).join(''):'<p class="hint">لا توجد مشاريع جارية حتى الآن.</p>')}
async function openS(b){if(b.disabled)return;const t=b.textContent,id=b.dataset.xf;b.disabled=true;b.textContent='⏳ جاري الفتح…';const c=call;
  try{const j=await c({act:'pb-file',id});if(!j.ok)throw 0;const u=URL.createObjectURL(new Blob([Uint8Array.from(atob(j.b64),x=>x.charCodeAt(0))],{type:j.mime||'application/pdf'}));
    const a=document.createElement('a');a.href=u;a.className='b';a.target='_blank';a.rel='noopener';a.textContent='✅ الجدول جاهز — اضغط هنا لعرضه';b.replaceWith(a);
    a.addEventListener('click',()=>{if(a.dataset.k)return;a.dataset.k=1;try{const s=sseen();s[id]=1;localStorage.setItem(SK,JSON.stringify(s))}catch(e){}
      const f=((D&&D.inbox)||[]).find(x=>x.id===id);if(f)f.seen=f.seen||new Date().toISOString();const k=a.closest('.card');if(k){k.classList.remove('new');const n=k.querySelector('.nw');if(n)n.remove()}
      const m=((D&&D.inbox)||[]).filter(isSch);if(sbox){const g={};m.sort((x,y)=>x.at<y.at?1:-1).forEach(x=>{const q=nk(schNo(x).no);if(!g[q])g[q]=x});const n=Object.values(g).filter(isNew).length;sbox.querySelector('summary').innerHTML='📅 الجداول الزمنية للمشاريع'+(n?` <b>${n} جديد</b>`:'')}
      c({act:'pb-seen',id}).catch(()=>{})});
  }catch(e){b.disabled=false;b.textContent='تعذّر الفتح — أعد المحاولة';setTimeout(()=>{b.textContent=t},3000)}}
const projects=()=>{const srv=(D&&D.projects)||[];const names=srv.map(p=>(p.pid||'')+'|'+p.name);
  const loc=pend().filter(n=>!srv.some(p=>(p.pid&&p.pid===n.pid)||(p.name===n.name&&p.client===n.client)));if(loc.length!==pend().length)savePend(loc);
  return {srv:srv.filter(p=>!p.noContract),added:srv.filter(p=>p.noContract),loc:loc}};
function sel(){const v=$('#xp').value,P=projects();if(v==='new')return {isNew:true};if(v.startsWith('s:'))return {p:((D&&D.projects)||[]).find(x=>x.key===v.slice(2))};if(v.startsWith('l:'))return {np:P.loc.find(x=>x.pid===v.slice(2))};return null}
function shell(){sched();const inbox=((D&&D.inbox)||[]).filter(x=>!isSch(x)),nw=inbox.filter(x=>!x.seen).length,sent=(D&&D.sent)||[];
  const g={};sent.forEach(x=>{const k=x.path||x.name;(g[k]=g[k]||{at:x.at,kind:x.kind,st:x.st,f:[]}).f.push(x)});const SG=Object.entries(g);
  $('.in').innerHTML=`<div class="xt"><button type="button" data-xt="send" class="on">📤 إرسال تقرير</button><button type="button" data-xt="sent">🗂️ ما أرسلته ${SG.length}</button><button type="button" data-xt="inb">📥 الوارد من الإدارة${nw?` <b>${nw}</b>`:''}</button></div>
  <div data-xp="send"></div>
  <div data-xp="sent" hidden>${SG.length?SG.map(([k,v])=>`<div class="card"><b>${E(k)}</b><br><small>${when(v.at)}${v.st?' — '+E(v.st):''}</small><br>${v.f.map(f=>`<button type="button" class="o" data-xf="${E(f.id)}" data-n="${E(f.name)}">📄 ${E(f.name)}</button>`).join('')}</div>`).join(''):'<p class="hint">لم تُرسل تقارير حتى الآن.</p>'}</div>
  <div data-xp="inb" hidden><p class="hint">العقود بدون أسعار، والمخططات المعتمدة، وأوامر الإيقاف، وتنبيهات التقارير. الجداول الزمنية لها زر مستقل أعلى اللوحة.</p>${inbox.length?inbox.map(x=>`<div class="card ${x.seen?'':'new'}"><b>${E(x.name)}</b><br><small>${x.path?E(x.path)+' — ':''}${when(x.at)}${x.seen?'':' — لم يُفتح'}</small><br><button type="button" class="o" data-xf="${E(x.id)}" data-n="${E(x.name)}">📄 فتح</button></div>`).join(''):'<p class="hint">لا يوجد وارد حتى الآن.</p>'}</div>`;
  formUi()}
function formUi(){const P=projects(),opt=p=>`<option value="s:${E(p.key)}">${E((p.no?p.no+' — ':'')+p.name+(p.rep?' ('+p.rep+')':''))}</option>`;
  FILES=[];
  $('[data-xp=send]').innerHTML=`<label class="l" for="xp">المشروع</label><select id="xp"><option value="">— اختر المشروع —</option>${P.srv.length?`<optgroup label="العقود الجارية">${P.srv.map(opt).join('')}</optgroup>`:''}${P.added.length||P.loc.length?`<optgroup label="مشاريع أضفتها">${P.added.map(opt).join('')}${P.loc.map(n=>`<option value="l:${E(n.pid)}">${E(n.name)} (قيد التسجيل)</option>`).join('')}</optgroup>`:''}<option value="new">➕ مشروع غير موجود في القائمة</option></select>
  <div id="xb"></div>`;}
function body(){const s=sel(),B=$('#xb');if(!s){B.innerHTML='';return}
  const w=s.p?s.p.works||[]:[],sug=s.p?[].concat((s.p.req||[]).map(r=>r.t),(s.p.units||[]).map(u=>[u[0],u[2]].filter(Boolean).join(' '))):(s.np?(s.np.req||[]).map(r=>r.t):[]);
  B.innerHTML=`${s.isNew?`<div class="card"><p class="hint">تُكتب بيانات المشروع مرة واحدة، ثم يظهر في القائمة عند كل تقرير.</p>
   <label class="l">اسم المشروع (إجباري)</label><input type="text" id="nn" maxlength="100"><label class="l">الجهة أو العميل (إجباري)</label><input type="text" id="nc" maxlength="100">
   <label class="l">المدينة</label><input type="text" id="nt" maxlength="60"><label class="l">رقم العقد أو أمر العمل</label><input type="text" id="no" maxlength="40">
   <label class="l">الأعمال المطلوبة وكمياتها</label><p class="hint">تُحسب منها نسبة التنفيذ. ويمكن رفع العقد أو جدول الكميات في المرفقات بدلًا من الكتابة.</p><div id="rr"></div><button type="button" class="a" data-add="rr">➕ إضافة بند مطلوب</button></div>`:''}
  <label class="l">تاريخ التقرير</label><input type="date" id="xd" value="${today()}" max="${today()}">
  <label class="l">المهندس المنفّذ</label><input type="text" id="xe" list="xel" maxlength="60" value="${E(s.p&&s.p.rep||'')}"><datalist id="xel"><option>شريف جبر</option><option>عامر شهزاد</option><option>محمد سامي</option></datalist>
  ${w.length?`<label class="l">نسبة تنفيذ كل مرحلة</label><p class="hint">اكتب النسبة الإجمالية للمرحلة حتى تاريخه، واترك المرحلة التي لم تتغير كما هي.</p>${w.map((x,i)=>`<div class="card stg"><div><b>${E(x.t)}</b><br><small>آخر نسبة مسجلة: ${E(x.p)}%</small></div><input type="text" inputmode="decimal" class="n" data-stg="${i}" value="${E(x.p)}" aria-label="${E(x.t)}"></div>`).join('')}`
   :`<label class="l">نسبة التنفيذ الإجمالية حتى تاريخه (%)</label><p class="hint">${s.p&&s.p.done?'آخر نسبة: '+E(s.p.done)+'%. ':''}تُسجَّل «تقدير الفرع» إلى أن تتوفر كميات المشروع أو مراحله.</p><input type="text" inputmode="decimal" class="n" id="xo">`}
  <label class="l">الكميات المنفذة (اختياري)</label><p class="hint">الكمية المنفذة في هذا التقرير فقط، وليست الإجمالي السابق.</p><datalist id="xsg">${[...new Set(sug)].map(t=>`<option>${E(t)}</option>`).join('')}</datalist><div id="qr"></div><button type="button" class="a" data-add="qr">➕ إضافة كمية منفذة</button>
  <label class="l">ملاحظات أو معوقات</label><textarea id="xn" rows="4" maxlength="1500"></textarea>
  <label class="a">📎 إرفاق صور أو ملفات (PDF أو Excel) — حتى 25 ميجابايت<input type="file" id="xfl" multiple hidden></label><ul id="xfs"></ul>
  <button type="button" class="s" id="xs">📤 إرسال التقرير</button><div class="m" id="xm" role="alert"></div>`;}
function row(id){const d=document.createElement('div');d.className='card qr';d.innerHTML=`<input type="text" class="t" data-k="t" list="xsg" placeholder="البند: داكت، نحاس، وحدات…" maxlength="100"><input type="text" class="n" inputmode="decimal" data-k="q" placeholder="الكمية"><input type="text" data-k="u" list="xun" placeholder="الوحدة" maxlength="20">
  <div class="w">${id==='qr'?'<input type="text" data-k="loc" placeholder="الدور أو المنطقة" maxlength="60">':''}<button type="button" class="x" data-del>حذف</button></div>`;$('#'+id).appendChild(d)}
function rows(id){const out=[];let bad='';box.querySelectorAll('#'+id+' .qr').forEach(r=>{const o={};r.querySelectorAll('[data-k]').forEach(i=>o[i.dataset.k]=i.value.trim());if(!o.t&&!o.q)return;const q=NUM(o.q);if(!o.t)bad='اكتب اسم البند أمام كل كمية';else if(q===null||isNaN(q)||q<=0)bad='اكتب كمية صحيحة للبند «'+o.t+'»';o.q=q;out.push(o)});return {out,bad}}
function msg(t,ok){const m=$('#xm');m.textContent=t;m.className='m '+(ok?'ok':'bad')}
const b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=no;r.readAsDataURL(f)});
const utf=s=>{const b=new TextEncoder().encode(s);let o='';for(let i=0;i<b.length;i+=8192)o+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(o)};
function collect(){const s=sel();if(!s)return {bad:'اختر المشروع أولًا'};const R={v:1,src:'xreport',branch:'east',id:'xr-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:$('#xd').value,engineer:$('#xe').value.trim(),note:$('#xn').value.trim(),stages:[],items:[],overall:null,files:FILES.map(f=>f.name)};
  if(!R.date||R.date>today())return {bad:'اختر تاريخًا صحيحًا للتقرير'};
  if(s.isNew){const n=$('#nn').value.trim(),c=$('#nc').value.trim();if(!n||!c)return {bad:'اكتب اسم المشروع والجهة أو العميل'};const q=rows('rr');if(q.bad)return {bad:q.bad};
    R.newProject={pid:'EB-'+Date.now().toString(36),name:n,client:c,city:$('#nt').value.trim(),contractNo:$('#no').value.trim(),req:q.out.map(x=>({t:x.t,q:x.q,u:x.u}))};R.project={no:R.newProject.contractNo,name:n,client:c}}
  else if(s.np){R.newProject=s.np;R.project={no:s.np.contractNo,name:s.np.name,client:s.np.client}}
  else if(s.p)R.project={key:s.p.key,pid:s.p.pid||'',no:s.p.no,name:s.p.name,client:s.p.client};else return {bad:'اختر المشروع أولًا'};
  let bad='';if(s.p)box.querySelectorAll('[data-stg]').forEach(i=>{const w=s.p.works[+i.dataset.stg],v=NUM(i.value);if(v===null||isNaN(v)||v<0||v>100){bad='نسبة المرحلة «'+w.t+'» يجب أن تكون من 0 إلى 100';return}if(v!==+w.p)R.stages.push({i:+i.dataset.stg,t:w.t,from:+w.p,to:v})});
  if(bad)return {bad};const o=$('#xo');if(o&&o.value.trim()){const v=NUM(o.value);if(isNaN(v)||v<0||v>100)return {bad:'نسبة التنفيذ يجب أن تكون من 0 إلى 100'};R.overall=v}
  const q=rows('qr');if(q.bad)return {bad:q.bad};R.items=q.out;
  const low=R.stages.find(x=>x.to<x.from);if(low&&!R.note)return {bad:'نسبة «'+low.t+'» أقل من المسجلة سابقًا — اكتب السبب في الملاحظات'};
  if(!R.stages.length&&!R.items.length&&R.overall===null&&!R.note&&!FILES.length)return {bad:'اكتب ما تم تنفيذه أو أرفق ملفًا'};
  return {R}}
function text(R){const L=['تقرير الأعمال المنفذة — فرع الشرقية','المشروع: '+(R.project.no?R.project.no+' — ':'')+R.project.name,'العميل: '+R.project.client,'تاريخ التقرير: '+dmy(R.date),'المهندس المنفذ: '+(R.engineer||'—')];
  if(R.newProject){L.push('مشروع غير مسجل في العقود الجارية'+(R.newProject.city?' — '+R.newProject.city:''));R.newProject.req.forEach(x=>L.push('مطلوب: '+x.t+' — '+x.q+' '+x.u))}
  R.stages.forEach(x=>L.push('مرحلة: '+x.t+' — من '+x.from+'% إلى '+x.to+'%'));if(R.overall!==null)L.push('نسبة التنفيذ الإجمالية (تقدير الفرع): '+R.overall+'%');
  R.items.forEach(x=>L.push('منفذ: '+x.t+' — '+x.q+' '+x.u+(x.loc?' — '+x.loc:'')));if(R.note)L.push('ملاحظات: '+R.note);if(R.files.length)L.push('المرفقات: '+R.files.join('، '));return L.join('\n')}
async function send(){if(busy)return;const c=collect();if(c.bad){msg(c.bad);return}
  if(FILES.reduce((a,f)=>a+f.size,0)>MAXB){msg('حجم المرفقات أكبر من 25 ميجابايت');return}
  busy=true;$('#xs').disabled=true;msg('جاري الإرسال…',1);const R=c.R;
  try{const files=[{name:'تقرير الأعمال المنفذة.json',mime:'application/json',b64:utf(JSON.stringify(R))}];for(const f of FILES)files.push({name:f.name,mime:f.type||'application/octet-stream',b64:await b64(f)});
    const j=await call({act:'pb-send',kind:'تقرير الأعمال المنفذة',project:((R.project.no?R.project.no+' - ':'')+R.project.name).slice(0,115),note:text(R).slice(0,1990),files});
    if(!j.ok){msg('لم يُرسل التقرير: '+(j.err==='big'?'حجم المرفقات كبير':j.err==='locked'?'المحاولات موقوفة مؤقتًا':j.err));return}
    if(R.newProject&&!pend().some(n=>n.pid===R.newProject.pid))savePend(pend().concat([R.newProject]));
    try{await load()}catch(e){}
    formUi();$('#xb').innerHTML='<div class="m ok">✓ وصل التقرير إلى الإدارة، ويُسجَّل على المشروع في الجولة القادمة.</div>';
  }catch(e){msg('تعذّر الإرسال — تأكد من الإنترنت ثم أعد المحاولة')}finally{busy=false;const b=$('#xs');if(b)b.disabled=false}}
async function load(){const j=await call({act:'pb'});if(!j||!j.ok)throw new Error(j&&j.err||'x');D=j;shell()}
async function openF(b){const t=b.textContent;b.textContent='جاري الفتح…';try{const j=await call({act:'pb-file',id:b.dataset.xf});if(!j.ok)throw 0;const u=URL.createObjectURL(new Blob([Uint8Array.from(atob(j.b64),c=>c.charCodeAt(0))],{type:/^text\//.test(j.mime)?'text/plain;charset=utf-8':j.mime}));
   const a=document.createElement('a');a.href=u;a.className='o';a.target='_blank';a.rel='noopener';a.textContent='📄 اضغط لفتح: '+b.dataset.n;a.style.cssText='display:inline-block;background:#15803d;color:#fff;border-radius:10px;padding:10px 16px;font-weight:800;text-decoration:none;margin-top:4px';if(!/pdf|image|text/.test(j.mime||''))a.download=j.name||b.dataset.n;b.replaceWith(a)}catch(e){b.textContent='تعذّر الفتح — أعد المحاولة';setTimeout(()=>{b.textContent=t},3000)}}
function start(fn){call=fn;D=null;const host=document.querySelector('.sndg');if(!host)return;
  if(!document.getElementById('xrcss')){const s=document.createElement('style');s.id='xrcss';s.textContent=CSS+SCSS;document.head.appendChild(s)}
  stop();call=fn;box=document.createElement('details');box.className='xr';box.id='xr';box.dir='rtl';box.innerHTML='<summary>🏗️ الأعمال المنفّذة – فرع الشرقية</summary><datalist id="xun"><option>عدد</option><option>متر طولي</option><option>متر مربع</option><option>كجم</option><option>طن تبريد</option></datalist><div class="in"><p class="hint">جاري التحميل…</p></div>';
  host.parentNode.insertBefore(box,host);
  sbox=document.createElement('details');sbox.className='xr xs';sbox.id='xs-sch';sbox.dir='rtl';sbox.innerHTML='<summary>📅 الجداول الزمنية للمشاريع</summary><div class="in"><p class="hint">جاري التحميل…</p></div>';
  const top=document.querySelector('.sndtop')||box;top.parentNode.insertBefore(sbox,top);
  sbox.addEventListener('click',e=>{const f=e.target.closest('button[data-xf]');if(f){openS(f);return}if(e.target.closest('[data-re]')){go();sbox.querySelector('.in').innerHTML='<p class="hint">جاري التحميل…</p>'}});
  const go=()=>load().catch(()=>{$('.in').innerHTML='<p class="m bad">تعذّر تحميل المشاريع.</p><button type="button" class="a" data-re>🔄 إعادة المحاولة</button>';if(sbox)sbox.querySelector('.in').innerHTML='<p class="m bad">تعذّر تحميل الجداول.</p><button type="button" class="a" data-re>🔄 إعادة المحاولة</button>'});
  box.addEventListener('click',e=>{const t=e.target;const x=t.closest('[data-xt]');if(x){box.querySelectorAll('[data-xt]').forEach(b=>b.classList.toggle('on',b===x));box.querySelectorAll('[data-xp]').forEach(p=>p.hidden=p.dataset.xp!==x.dataset.xt);return}
    if(t.closest('[data-re]')){$('.in').innerHTML='<p class="hint">جاري التحميل…</p>';go();return}
    const a=t.closest('[data-add]');if(a){row(a.dataset.add);return}if(t.closest('[data-del]')){t.closest('.qr').remove();return}
    const f=t.closest('[data-xf]');if(f){openF(f);return}const r=t.closest('[data-rf]');if(r){FILES.splice(+r.dataset.rf,1);fl();return}if(t.closest('#xs'))send()});
  box.addEventListener('input',e=>{const t=e.target;if(t.classList&&t.classList.contains('n')&&/[٠-٩٫]/.test(t.value))t.value=t.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.')});
  box.addEventListener('change',e=>{if(e.target.id==='xp')body();if(e.target.id==='xfl'){const n=FILES.length+e.target.files.length;FILES=FILES.concat([...e.target.files]).slice(0,MAXF);e.target.value='';fl();if(n>MAXF)msg('الحد الأقصى '+MAXF+' ملفات في التقرير الواحد')}});
  go()}
const fl=()=>{$('#xfs').innerHTML=FILES.map((f,i)=>`<li>✓ ${E(f.name)} <button type="button" class="x" data-rf="${i}">حذف</button></li>`).join('')};
function stop(){const o=document.getElementById('xr');if(o)o.remove();const q=document.getElementById('xs-sch');if(q)q.remove();sbox=null;box=null;D=null;call=null;FILES=[]}
window.XRep={start,stop};
})();
