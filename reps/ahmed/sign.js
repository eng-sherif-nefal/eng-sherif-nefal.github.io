/* أمر 383: طلبات تنفيذ الأعمال التي تحتاج توقيع قسم الدراسات — لوحة م. أحمد سعد */
(function(){'use strict';
const API='https://script.google.com/macros/s/AKfycbxwqC36S4Qtwods9MkxVE0jJfRPe5cvHf3CQWaPKagV32-4icB3N0TGiSeS8uVKmOv2lQ/exec';
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let PW='',KT=null;try{sessionStorage.removeItem('ahmed-pw')}catch(e){}
const K=window.NKEEP,KID='ahmed';
function kOut(){K.clear(KID);PW='';clearTimeout(KT);CUR=null;login()}
function kArm(){clearTimeout(KT);const ms=K.left(KID);if(ms!==Infinity)KT=setTimeout(kOut,Math.min(ms,2147000000))}
let CUR=null,SIGN=false;
async function api(o){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o),cache:'no-store'});return r.json()}
function ldS(u){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
const ERR={pw:'الرقم السري غير صحيح',locked:'اللوحة مقفلة بعد 5 محاولات خاطئة — تواصل مع م. شريف',off:'اللوحة موقوفة','not-setup':'لم تُفعَّل اللوحة بعد',item:'الطلب لم يعد موجودًا'};
const box=$('ahx');
function shell(){if(window.NTF)NTF.login('ahmed',PW);box.innerHTML='<h2>✍️ طلبات تنفيذ أعمال بانتظار توقيعك</h2><p class="sub">طلبات فيها تركيب مواسير أو داكت أو وحدات داخلية، وخانة قسم الدراسات غير موقّعة. راجع الطلب ووقّع، فيعود إلى م. شريف للاعتماد.</p><div id="ahL"></div><div id="ahS" hidden></div><button type="button" id="ahOut" class="cl">🚪 خروج</button>';$('ahOut').onclick=kOut;kArm()}
function login(msg){box.innerHTML='<h2>✍️ طلبات بانتظار توقيعك</h2><p class="sub">اكتب الرقم السري للوحتك لعرض الطلبات.</p><div class="lg"><input id="ahP" type="password" inputmode="text" autocomplete="current-password" placeholder="الرقم السري"><button type="button" id="ahGo">دخول</button></div>'+(K.allowed(KID)?K.boxHtml('ahK'):'')+'<p class="er">'+esc(msg||'')+'</p>';
 $('ahGo').onclick=async()=>{PW=$('ahP').value.trim();const j=await api({act:'ahmed-exec',p:PW}).catch(()=>null);if(j&&j.ok){K.put(KID,PW,!!($('ahK')&&$('ahK').checked));shell();draw(j.items)}else login(j?(ERR[j.err]||j.err)+(j.left!=null?' (متبقٍ '+j.left+')':''):'تعذّر الاتصال')}}
async function load(){if(!PW){login();return}const j=await api({act:'ahmed-exec',p:PW}).catch(()=>null);if(!j){if(!$('ahL'))login('تعذّر الاتصال — أعد المحاولة');return}if(!j.ok){PW='';K.clear(KID);login(j.err==='pw'?'تغيّر الرقم السري لهذه اللوحة — اكتب الرقم الجديد.':(ERR[j.err]||j.err));return}shell();draw(j.items)}
function age(at){const m=Math.round((Date.now()-new Date(at).getTime())/60000);return m<60?m+' دقيقة':Math.floor(m/60)+' ساعة'}
function draw(items){$('ahL').innerHTML=items.length?items.map(x=>'<div class="it'+((Date.now()-new Date(x.at).getTime())>36e5?' late':'')+'"><div><b>'+esc(x.name.replace(/\.pdf$/i,''))+'</b><small>وصل منذ '+age(x.at)+'</small></div><button type="button" data-o="'+esc(x.id)+'">افتح ووقّع</button></div>').join(''):'<p class="ok">✓ لا توجد طلبات بانتظار توقيعك</p>'}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-o]');if(!b)return;b.disabled=true;b.textContent='⏳';
 const j=await api({act:'ahmed-exec-file',p:PW,id:b.dataset.o}).catch(()=>null);b.disabled=false;b.textContent='افتح ووقّع';if(!j||!j.ok){alert(j?ERR[j.err]||j.err:'تعذّر الاتصال');return}
 CUR={id:b.dataset.o,name:j.name,bytes:Uint8Array.from(atob(j.b64),c=>c.charCodeAt(0))};openSign()});
async function openSign(){if(!window.pdfjsLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 $('ahL').hidden=true;const S=$('ahS');S.hidden=false;S.innerHTML='<button type="button" id="ahB" class="bk">⬅️ رجوع للقائمة</button><h3>'+esc(CUR.name)+'</h3><div id="ahPg"></div>'+
 '<label class="lb">ملاحظات قسم الدراسات والتصميم</label><textarea id="ahN" rows="3"></textarea>'+
 '<label class="lb">تطابق كميات المخطط المعتمد مع العقد</label><div class="op"><label><input type="radio" name="ahQ" value="مطابق"> مطابق</label><label><input type="radio" name="ahQ" value="غير مطابق"> غير مطابق</label></div><textarea id="ahQN" rows="2" placeholder="ملاحظات التطابق (اختياري)"></textarea>'+
 '<label class="lb">توقيعك</label><canvas id="ahC" width="900" height="280"></canvas><button type="button" id="ahCl" class="cl">🧹 امسح التوقيع</button><label class="cl" style="display:inline-block;cursor:pointer;margin-inline-start:8px">📎 ارفع صورة توقيعك<input type="file" id="ahUp" accept="image/*" hidden></label><button type="button" id="ahSv" class="cl" style="margin-inline-start:8px" hidden>✍️ توقيعي المحفوظ</button>'+
 '<button type="button" id="ahSend" class="go" disabled>✅ وقّعت — أعده إلى م. شريف</button><p id="ahM" class="er"></p>';
 $('ahB').onclick=()=>{CUR=null;S.hidden=true;$('ahL').hidden=false;load()};
 const doc=await pdfjsLib.getDocument({data:CUR.bytes.slice()}).promise;for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);const vp=pg.getViewport({scale:1.6});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;$('ahPg').appendChild(c)}
 const c=$('ahC'),g=c.getContext('2d');g.lineWidth=5;g.lineCap='round';g.strokeStyle='#0b1f6b';let dn=false,last=null;c.style.touchAction='none';SIGN=false;
 const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{dn=true;last=pt(e);c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!dn)return;const p=pt(e);g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(p[0],p[1]);g.stroke();last=p;SIGN=true;$('ahSend').disabled=false};c.onpointerup=()=>dn=false;
 $('ahCl').onclick=()=>{g.clearRect(0,0,c.width,c.height);SIGN=false;$('ahSend').disabled=true};
 const SK='nefal-my-signature';const sv=()=>{let h=false;try{h=!!localStorage.getItem(SK)}catch(e){}$('ahSv').hidden=!h};sv();
 const put=(src,keep)=>{const im=new Image();im.onload=()=>{g.clearRect(0,0,c.width,c.height);const k=Math.min((c.width-20)/im.width,(c.height-20)/im.height),w=im.width*k,h=im.height*k;g.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);
  const id=g.getImageData(0,0,c.width,c.height),d=id.data;let ink=0;for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]+d[i+2])/3;if(d[i+3]<20||l>205)d[i+3]=0;else{ink++;if(l>150)d[i+3]=Math.round(d[i+3]*(205-l)/55)}}g.putImageData(id,0,0);
  if(ink<30){g.clearRect(0,0,c.width,c.height);SIGN=false;$('ahSend').disabled=true;alert('لم يظهر توقيع واضح في الصورة — صوّر التوقيع بقلم غامق على ورقة بيضاء');return}
  SIGN=true;$('ahSend').disabled=false;if(keep){try{localStorage.setItem(SK,c.toDataURL('image/png'))}catch(e){}sv()}};im.onerror=()=>alert('تعذّر فتح الصورة — جرّب JPG أو PNG');im.src=src};
 $('ahUp').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();r.onload=()=>put(r.result,confirm('حفظ توقيعك على هذا الجهاز لاستخدامه لاحقًا بضغطة واحدة؟'));r.readAsDataURL(f)};
 $('ahSv').onclick=()=>{let src='';try{src=localStorage.getItem(SK)||''}catch(e){}if(src)put(src,false)};
 $('ahSend').onclick=send}
function trim(c){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return x1<0?null:{x:Math.max(0,x0-6),y:Math.max(0,y0-6),w:x1-x0+14,h:y1-y0+14}}
function txt(g,t,r,k,H){if(!t)return;const x2=r[2]*k,yT=(H-r[3])*k,w=(r[2]-r[0]-6)*k,h=(r[3]-r[1])*k;let fs=Math.min(h*.6,12*k);g.fillStyle='#0b2a6b';g.textAlign='right';g.textBaseline='middle';g.direction='rtl';g.font='600 '+fs+'px Cairo,Tahoma,sans-serif';
 const words=String(t).split(/\s+/),L=[];let cur='';for(const wd of words){const z=cur?cur+' '+wd:wd;if(g.measureText(z).width>w&&cur){L.push(cur);cur=wd}else cur=z}if(cur)L.push(cur);while(L.length*fs*1.25>h&&fs>5*k){fs*=.9;g.font='600 '+fs+'px Cairo,Tahoma,sans-serif'}
 const lh=fs*1.25,top=yT+(h-L.length*lh)/2+lh/2;L.forEach((l,i)=>g.fillText(l,x2-3*k,top+i*lh,w))}
function chk(g,r,k,H){const x=(r[0]+r[2])/2*k,y=(H-(r[1]+r[3])/2)*k,s=(r[2]-r[0])*k;g.strokeStyle='#0b2a6b';g.lineWidth=s*.16;g.beginPath();g.moveTo(x-s*.38,y);g.lineTo(x-s*.08,y+s*.32);g.lineTo(x+s*.42,y-s*.36);g.stroke()}
function sig(g,r,k,H){const c=$('ahC'),b=trim(c);if(!b)return;const w=(r[2]-r[0])*k,h=(r[3]-r[1])*k,s=Math.min(w/b.w,h/b.h);g.drawImage(c,b.x,b.y,b.w,b.h,r[0]*k+(w-b.w*s)/2,(H-r[3])*k+(h-b.h*s)/2,b.w*s,b.h*s)}
async function send(){const m=$('ahM'),b=$('ahSend');b.disabled=true;b.textContent='⏳ جاري الحفظ…';
 try{if(!window.PDFLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');const {PDFDocument}=PDFLib;const doc=await PDFDocument.load(CUR.bytes,{ignoreEncryption:true});
  const d=new Date(),dt=String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear();const note=$('ahN').value.trim(),q=(document.querySelector('input[name=ahQ]:checked')||{}).value||'',qn=$('ahQN').value.trim();
  const rep=/nefal-replica:execution:v1/.test(doc.getSubject()||'');let pg,W,H;
  if(rep){pg=doc.getPage(0);W=612;H=792}else{pg=doc.addPage([595,842]);W=595;H=842}
  const k=3,c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d');
  if(rep){txt(g,note,[277,518,573,558],k,H);sig(g,[140,522,232,552],k,H);txt(g,dt,[10,526,106,547],k,H);
   if(q==='مطابق')chk(g,[223,472,241,487],k,H);if(q==='غير مطابق')chk(g,[111,471,129,488],k,H);txt(g,qn,[12,435,229,468],k,H);if(q||qn){sig(g,[105,409,200,434],k,H);txt(g,dt,[11,413,99,431],k,H)}}
  else{g.fillStyle='#13294b';g.font='800 '+18*k+'px Cairo,Tahoma';g.textAlign='center';g.direction='rtl';g.fillText('اعتماد قسم الدراسات والتصميم',W*k/2,90*k);
   txt(g,'الطلب: '+CUR.name.replace(/\.pdf$/i,''),[40,700,555,730],k,H);txt(g,'ملاحظات قسم الدراسات: '+(note||'لا توجد'),[40,560,555,690],k,H);txt(g,'تطابق كميات المخطط المعتمد مع العقد: '+(q||'—')+(qn?' — '+qn:''),[40,500,555,550],k,H);
   txt(g,'م. أحمد سعد — مدير قسم الدراسات والتصميم',[300,420,555,450],k,H);sig(g,[300,340,555,415],k,H);txt(g,'التاريخ: '+dt,[300,300,555,330],k,H)}
  const png=await doc.embedPng(await (await fetch(c.toDataURL('image/png'))).arrayBuffer());pg.drawImage(png,{x:0,y:0,width:W,height:H});
  const out=await doc.save();const b64=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.readAsDataURL(new Blob([out]))});
  const j=await api({act:'ahmed-exec-sign',p:PW,id:CUR.id,pdf:b64,note:note,qty:q});if(!j||!j.ok)throw new Error(j?ERR[j.err]||j.err:'تعذّر الاتصال');
  m.className='ok';m.textContent='✓ وُقِّع الطلب وعاد إلى م. شريف للاعتماد';b.textContent='✓ تم';setTimeout(()=>{CUR=null;load()},2500)}
 catch(e){m.className='er';m.textContent='⛔ '+(e.message||e);b.disabled=false;b.textContent='✅ وقّعت — أعده إلى م. شريف'}}
K.ready.then(()=>{const s=K.peek(KID);if(s)PW=s.pw;load()});setInterval(()=>{if(!CUR&&PW)load()},300000);
})();
