/* أمر 393 (21-12-2026): كل جهة لها خانة على نموذج «طلب تنفيذ أعمال» تكتب فيها تعليقها وتوقّع من لوحتها
   ثم يعود النموذج إلى الإدارة (pb-send) دون طباعة. الإحداثيات بنقاط PDF من أسفل يسار صفحة 612×792. */
(function(){'use strict';
const SEC={
 fin:{h:'خانة الحسابات (الإدارة المالية)',kind:'رد على طلب تنفيذ أعمال',f:[
  {n:'paid',l:'نسبة الدفعات المسددة',r:[288,322,458,340]},
  {n:'st',l:'حالة الدفعة',type:'radio',opts:[['دفعة مسددة',[262,324,276,338]],['دفعة غير مسددة',[38,324,52,338]]]},
  {n:'note',l:'الملاحظات (تعليقكم)',type:'area',r:[14,296,512,316]},
  {n:'due',l:'المبلغ المستحق لإكمال العمل',r:[318,270,433,288]}],sig:[170,266,278,292],dt:[14,270,100,288]},
 exec:{h:'خانة قسم التنفيذ',kind:'رد على طلب تنفيذ أعمال',f:[
  {n:'dir',l:'توجيه مدير التنفيذ أو من ينوب عنه (تعليقكم)',type:'area',r:[14,224,572,244]},
  {n:'xdate',l:'تاريخ التنفيذ',r:[392,206,514,222]},
  {n:'way',l:'طريقة التواصل مع العميل',r:[196,206,284,222]},
  {n:'sup',l:'المهندس المشرف',r:[10,206,102,222]},
  {n:'note',l:'ملاحظات القسم',type:'area',r:[18,188,500,204]}],sig:[238,168,346,191],dt:[64,172,162,188]},
 gm:{h:'خانة المدير العام',kind:'رد على طلب تنفيذ أعمال',f:[
  {n:'note',l:'ملاحظات المدير العام',type:'area',r:[14,110,570,146]}],sig:[182,58,269,84],dt:[19,80,86,98]}
};
window.NFS={is:(who,name)=>!!SEC[who]&&/تنفيذ أعمال/.test(String(name||'')),open:openSec};
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ldS(u){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
let CTX=null;
async function openSec(who,item,api,done){const S=SEC[who];const j=await api({act:'pb-file',id:item.id});if(!j.ok)throw new Error('تعذّر فتح الملف');
 CTX={who,S,api,done,name:item.name,bytes:Uint8Array.from(atob(j.b64),c=>c.charCodeAt(0)),sig:false};
 if(!window.pdfjsLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 const ov=document.createElement('div');ov.id='nfs';ov.className='nfs';
 ov.innerHTML=`<div class="nfsb"><button type="button" id="nfsX" class="nfsk">⬅️ رجوع</button><h2>✍️ ${esc(S.h)}</h2><p class="nfsn">${esc(item.name)}</p><div id="nfsPg"></div>
 ${S.f.map(f=>f.type==='radio'?`<label class="nfsl">${esc(f.l)}</label><div class="nfso">${f.opts.map(o=>`<label><input type="radio" name="nfs_${f.n}" value="${esc(o[0])}"> ${esc(o[0])}</label>`).join('')}</div>`:
  `<label class="nfsl" for="nfs_${f.n}">${esc(f.l)}</label>${f.type==='area'?`<textarea id="nfs_${f.n}" rows="3"></textarea>`:`<input id="nfs_${f.n}" type="text">`}`).join('')}
 <label class="nfsl">التوقيع</label><canvas id="nfsC" width="900" height="280"></canvas>
 <div class="nfso"><button type="button" id="nfsCl">🧹 امسح</button><label class="nfsu">📎 ارفع صورة توقيعك<input type="file" id="nfsUp" accept="image/*" hidden></label><button type="button" id="nfsSv" hidden>✍️ توقيعي المحفوظ</button></div>
 <button type="button" id="nfsGo" class="nfsg">📤 احفظ في خانتي وأعد النموذج إلى الإدارة</button><p id="nfsM" class="nfsm"></p></div>`;
 document.body.appendChild(ov);window.scrollTo(0,0);
 $('nfsX').onclick=()=>{ov.remove();CTX=null};
 const doc=await pdfjsLib.getDocument({data:CTX.bytes.slice()}).promise;const pg=await doc.getPage(1);const vp=pg.getViewport({scale:1.5});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;$('nfsPg').appendChild(c);
 pad();$('nfsGo').onclick=save}
function pad(){const c=$('nfsC'),g=c.getContext('2d');g.lineWidth=5;g.lineCap='round';g.strokeStyle='#0b1f6b';let dn=false,last=null;c.style.touchAction='none';
 const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{dn=true;last=pt(e);c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!dn)return;const p=pt(e);g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(p[0],p[1]);g.stroke();last=p;CTX.sig=true};c.onpointerup=()=>dn=false;
 $('nfsCl').onclick=()=>{g.clearRect(0,0,c.width,c.height);CTX.sig=false};
 const SK='nefal-my-signature';const sv=()=>{let h=false;try{h=!!localStorage.getItem(SK)}catch(e){}$('nfsSv').hidden=!h};sv();
 const put=(src,keep)=>{const im=new Image();im.onload=()=>{g.clearRect(0,0,c.width,c.height);const k=Math.min((c.width-20)/im.width,(c.height-20)/im.height),w=im.width*k,h=im.height*k;g.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);
  const id=g.getImageData(0,0,c.width,c.height),d=id.data;let ink=0;for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]+d[i+2])/3;if(d[i+3]<20||l>205)d[i+3]=0;else{ink++;if(l>150)d[i+3]=Math.round(d[i+3]*(205-l)/55)}}g.putImageData(id,0,0);
  if(ink<30){g.clearRect(0,0,c.width,c.height);CTX.sig=false;alert('لم يظهر توقيع واضح في الصورة — صوّر التوقيع بقلم غامق على ورقة بيضاء');return}
  CTX.sig=true;if(keep){try{localStorage.setItem(SK,c.toDataURL('image/png'))}catch(e){}sv()}};im.onerror=()=>alert('تعذّر فتح الصورة');im.src=src};
 $('nfsUp').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();r.onload=()=>put(r.result,confirm('حفظ توقيعك على هذا الجهاز لاستخدامه لاحقًا بضغطة واحدة؟'));r.readAsDataURL(f)};
 $('nfsSv').onclick=()=>{let s='';try{s=localStorage.getItem(SK)||''}catch(e){}if(s)put(s,false)}}
function txt(g,t,r,k,H){if(!t)return;const x2=r[2]*k,yT=(H-r[3])*k,w=(r[2]-r[0]-6)*k,h=(r[3]-r[1])*k;let fs=Math.min(h*.62,12*k);g.fillStyle='#0b2a6b';g.textAlign='right';g.textBaseline='middle';g.direction='rtl';const F=()=>g.font='700 '+fs+'px Cairo,Tahoma,sans-serif';F();
 const words=String(t).split(/\s+/),L=[];let cur='';for(const wd of words){const z=cur?cur+' '+wd:wd;if(g.measureText(z).width>w&&cur){L.push(cur);cur=wd}else cur=z}if(cur)L.push(cur);
 while(L.length*fs*1.2>h&&fs>4*k){fs*=.9;F();L.length=0;cur='';for(const wd of words){const z=cur?cur+' '+wd:wd;if(g.measureText(z).width>w&&cur){L.push(cur);cur=wd}else cur=z}if(cur)L.push(cur)}
 const lh=fs*1.2,top=yT+(h-L.length*lh)/2+lh/2;L.forEach((l,i)=>g.fillText(l,x2-3*k,top+i*lh,w))}
function chk(g,r,k,H){const x=(r[0]+r[2])/2*k,y=(H-(r[1]+r[3])/2)*k,s=(r[2]-r[0])*k;g.strokeStyle='#0b2a6b';g.lineWidth=s*.16;g.lineCap='round';g.beginPath();g.moveTo(x-s*.38,y);g.lineTo(x-s*.08,y+s*.32);g.lineTo(x+s*.42,y-s*.36);g.stroke()}
function trim(c){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return x1<0?null:{x:Math.max(0,x0-6),y:Math.max(0,y0-6),w:x1-x0+14,h:y1-y0+14}}
function sig(g,r,k,H){const c=$('nfsC'),b=trim(c);if(!b)return;const w=(r[2]-r[0])*k,h=(r[3]-r[1])*k,s=Math.min(w/b.w,h/b.h);g.drawImage(c,b.x,b.y,b.w,b.h,r[0]*k+(w-b.w*s)/2,(H-r[3])*k+(h-b.h*s)/2,b.w*s,b.h*s)}
function vals(){const S=CTX.S,V={};S.f.forEach(f=>{if(f.type==='radio')V[f.n]=(document.querySelector('input[name=nfs_'+f.n+']:checked')||{}).value||'';else V[f.n]=($('nfs_'+f.n).value||'').trim()});return V}
async function save(){const m=$('nfsM'),b=$('nfsGo'),S=CTX.S,V=vals();
 if(!S.f.some(f=>V[f.n])&&!CTX.sig){m.textContent='اكتب تعليقًا أو وقّع أولًا';return}
 b.disabled=true;b.textContent='⏳ جاري الحفظ…';
 try{if(!window.PDFLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');const {PDFDocument}=PDFLib;const doc=await PDFDocument.load(CTX.bytes,{ignoreEncryption:true});
  const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();
  const rep=/nefal-replica:execution:v1/.test(doc.getSubject()||'');let pg,W,H;if(rep){pg=doc.getPage(0);W=612;H=792}else{pg=doc.addPage([595,842]);W=595;H=842}
  const k=3,c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d');
  if(rep){S.f.forEach(f=>{if(f.type==='radio'){const o=f.opts.find(o=>o[0]===V[f.n]);if(o)chk(g,o[1],k,H)}else txt(g,V[f.n],f.r,k,H)});if(CTX.sig)sig(g,S.sig,k,H);txt(g,dt,S.dt,k,H)}
  else{g.fillStyle='#13294b';g.font='800 '+18*k+'px Cairo,Tahoma';g.textAlign='center';g.direction='rtl';g.fillText(S.h,W*k/2,80*k);let y=740;
   txt(g,'الطلب: '+CTX.name.replace(/\.pdf$/i,''),[40,y,555,y+24],k,H);y-=40;S.f.forEach(f=>{if(!V[f.n])return;txt(g,f.l+': '+V[f.n],[40,y-40,555,y],k,H);y-=50});
   if(CTX.sig)sig(g,[300,y-90,555,y-10],k,H);txt(g,'التاريخ: '+dt,[300,y-130,555,y-100],k,H)}
  const png=await doc.embedPng(await (await fetch(c.toDataURL('image/png'))).arrayBuffer());pg.drawImage(png,{x:0,y:0,width:W,height:H});
  const out=await doc.save();const b64=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.readAsDataURL(new Blob([out]))});
  const note=S.h+' — '+S.f.filter(f=>V[f.n]).map(f=>f.l+': '+V[f.n]).join(' | ')+(CTX.sig?' | موقّع':'');
  const fname=CTX.name.replace(/\.pdf$/i,'')+' - '+S.h.replace(/[()]/g,'')+'.pdf';
  const j=await CTX.api({act:'pb-send',kind:S.kind,project:CTX.name.replace(/\.pdf$/i,''),note:note,files:[{name:fname,mime:'application/pdf',b64:b64}]});
  if(!j.ok)throw new Error(j.err||'تعذّر الإرسال');
  m.className='nfsm ok';m.textContent='✓ حُفظ تعليقك في خانتك وعاد النموذج إلى الإدارة';b.textContent='✓ تم';const dn=CTX.done;setTimeout(()=>{const o=$('nfs');if(o)o.remove();CTX=null;dn&&dn()},1800)}
 catch(e){m.className='nfsm';m.textContent='⛔ '+(e.message||e);b.disabled=false;b.textContent='📤 احفظ في خانتي وأعد النموذج إلى الإدارة'}}
})();
