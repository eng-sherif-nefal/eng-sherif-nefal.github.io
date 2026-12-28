/* محرك نماذج طلبات نفال — نفس تصرفات نموذج العقود:
   خانات إجبارية * • الطلب الناقص يترفض عند المندوب ومايطلعش PDF ولا يتبعت (أمر 278) • الملفات بتترفع وبتتضم جوه نفس الـPDF (أمر 271)
   زراير: إرسال مباشر / PDF / أرشيفي / مسح • «إرسال مباشر» بيتفتح من صفحة الأوامر (r_direct) • كل نموذج يتقفل من صفحة الأوامر (rq_<id>) */
(function(){
const L=document.documentElement.lang==='en'?'en':'ar';
const ID=window.NFORM_ID,F=(window.NFORMS||{})[ID];
const t=o=>o==null?'':(typeof o==='string'?o:(o[L]||o.ar||''));
const S={
 by:{ar:'يُملأ ويُسلَّم لمساعد م. شريف فتحي – مساعد المدير العام للشؤون الفنية',en:'Filled in and handed to the assistant of Eng. Sherif Fathi – Assistant GM, Technical Affairs'},
 help:{ar:'📖 شرح البنود',en:'📖 Explain the fields'},
 lang:{ar:'English',en:'العربية'},
 all:{ar:'⬅️ كل النماذج',en:'⬅️ All forms'},
 rep:{ar:'مسؤول المبيعات',en:'Sales representative'},prepH:{ar:'معد الطلب ومسؤول المبيعات',en:'Preparer and sales representative'},prepN:{ar:'معد الطلب',en:'Request prepared by'},prepO:{ar:'اكتب اسم معد الطلب',en:"Type the preparer's name"},prepT:{ar:'من جهّز هذا الطلب؟ يصله الناتج أولًا للمراجعة، ثم يصل إلى مسؤول المبيعات بعد ضغط «تمت المراجعة». بيان داخلي لا يُكتب في أي مستند للعميل.',en:'Who prepared this request? The result reaches them first for review, then reaches the sales rep after «Review done» is pressed. Internal only — never written on any client document.'},repN:{ar:'اسم مسؤول المبيعات',en:'Sales rep name'},pick:{ar:'اختر الاسم',en:'Choose the name'},other:{ar:'أخرى',en:'Other'},repO:{ar:'اكتب اسم مسؤول المبيعات',en:'Type the sales rep name'},
 repHelp:{ar:'اسمك أنت — يُكتب على الطلب ويعود إليك الرد عليه.',en:'Your own name — it is written on the request and the reply comes back to you.'},
 done:{ar:'اكتمل',en:'Complete'},of:{ar:'من',en:'of'},
 rejNow:{ar:'⛔ إذا أُرسل بهذه الحالة فسيُرفض — الناقص: ',en:'⛔ It would be rejected now — missing: '},others:{ar:' و %n غيرهم',en:' and %n more'},allOk:{ar:'جميع الحقول الإلزامية مكتملة ✓',en:'All required fields are complete ✓'},
 flow:{ar:'<b>كيف يسير الطلب؟</b> تملأ الطلب ← يصل إلى الإدارة ← يعتمده م. شريف فتحي أو يرفضه ← يُصدَّر المعتمد إلى أ. ماجد (أرشيف نفال) في قسم «%s». ويُعاد المرفوض إليك مع سبب الرفض.',en:'<b>How the request moves:</b> you fill it in → it reaches management → Eng. Sherif Fathi approves or rejects → approved requests are filed with Mr. Majed (Nefal archive) under «%s». A rejected one comes back to you with the reason.'},
 reqNote:{ar:'الحقول التي عليها <b style="color:#c62828">*</b> إلزامية. لا يُنشأ PDF للطلب الناقص ولا يُرسل حتى يكتمل.',en:'Fields marked <b style="color:#c62828">*</b> are required. An incomplete request makes no PDF and cannot be sent until it is complete.'},
 creq:{ar:'إجباري بشرط',en:'required if'},
 up:{ar:'📎 ارفع الملف',en:'📎 Upload file'},upM:{ar:'📎 ارفع ملفًا أو أكثر',en:'📎 Upload one or more files'},upMore:{ar:'📎 أضف ملفًا آخر',en:'📎 Add another file'},del:{ar:'إزالة',en:'Remove'},
 ftip:{ar:'الأنواع المقبولة: PDF، Excel، Word، صور، ومخططات DXF أو DWG — ويُحفظ الملف داخل ملف الـPDF الخاص بالطلب نفسه.',en:'Accepted: PDF, Excel, Word, images and DXF or DWG drawings — the file is kept inside the same request PDF.'},
 row:{ar:'بند',en:'Item'},rowDel:{ar:'🗑️ حذف البند',en:'🗑️ Remove'},choose:{ar:'اختر',en:'Choose'},
 badTel:{ar:'يجب أن يتكون رقم الجوال من 10 أرقام ويبدأ بـ 05 أو 01',en:'Mobile must be 10 digits starting with 05 or 01'},badMail:{ar:'البريد الإلكتروني بحروف إنجليزية ويحتوي على @',en:'E-mail must be English letters and contain @'},badNum:{ar:'اكتب أرقامًا فقط',en:'Numbers only'},
 rowMiss:{ar:'%r — ناقص: %c',en:'%r — missing: %c'},
 bDirect:{ar:'إرسال مباشر',en:'Send directly'},bPdf:{ar:'PDF',en:'PDF'},bArc:{ar:'أرشيفي',en:'My archive'},bClr:{ar:'مسح',en:'Clear'},sure:{ar:'تأكيد؟',en:'Sure?'},
 cleared:{ar:'مُسحت جميع الحقول',en:'All fields cleared'},
 sDirect:{ar:'📤 إرسال مباشر',en:'📤 Send directly'},sPdf:{ar:'💾 حفظ PDF',en:'💾 Save PDF'},back:{ar:'العودة إلى النموذج',en:'Back to the form'},
 mPdf:{ar:'أرسل الطلب بالضغط على «إرسال مباشر» (الزر الأخضر) — الإرسال يتم من هنا فقط',en:'Send the request with «Direct Send» (the green button) — requests are sent from here only'},mBoth:{ar:'أرسل الطلب بالضغط على «إرسال مباشر» (الزر الأخضر) — الإرسال يتم من هنا فقط',en:'Send the request with «Direct Send» (the green button) — requests are sent from here only'},
 mRej:{ar:'⛔ الطلب مرفوض — أكمل الحقول الإلزامية الفارغة أولًا. لا يُنشأ PDF للطلب الناقص ولا يُرسل.',en:'⛔ Request rejected — complete the empty required fields first. No PDF and no sending for an incomplete request.'},
 rej:{ar:'⛔ الطلب مرفوض',en:'⛔ Request rejected'},rejH:{ar:'أسباب الرفض:',en:'Reasons:'},rejSt:{ar:'مرفوض',en:'REJECTED'},rejT:{ar:' — مرفوض',en:' — rejected'},
 empty:{ar:'حقل إلزامي * فارغ: ',en:'Required field * empty: '},
 sec:{ar:'قسم أرشيف نفال: ',en:'Nefal archive section: '},
 miss:{ar:'ناقص',en:'missing'},
 ck:{ar:'مراجعة الشروط',en:'Checklist'},ckI:{ar:'البند',en:'Item'},ckT:{ar:'النوع',en:'Type'},ckS:{ar:'الحالة',en:'Status'},ckR:{ar:'إجباري',en:'Required'},ckO:{ar:'اختياري',en:'Optional'},
 ckOk:{ar:'✓ تحقّق',en:'✓ Met'},ckBad:{ar:'✗ إلزامي ولم يتحقق',en:'✗ Required, not met'},ckSumB:{ar:'إلزامي ولم يتحقق: ',en:'Required not met: '},ckSumO:{ar:'تحقّق: ',en:'Met: '},
 hand:{ar:'يُسلَّم لمساعد م. شريف فتحي – مساعد المدير العام للشؤون الفنية',en:'Handed to the assistant of Eng. Sherif Fathi – Assistant GM, Technical Affairs'},
 prep:{ar:'⏳ جاري تجهيز الـPDF…',en:'⏳ Preparing the PDF…'},pdfOk:{ar:'✓ حُفظت نسخة PDF لك — لإرسال الطلب اضغط «إرسال مباشر» (الزر الأخضر)',en:'✓ A PDF copy was saved for you — to send the request press «Direct Send» (the green button)'},pdfReady:{ar:'الـPDF جاهز',en:'PDF ready'},
 pdfErr:{ar:'حدثت مشكلة في تجهيز الـPDF — تأكد من اتصال الإنترنت وأعد المحاولة، أو التقط صورة للشاشة (سكرين شوت) للورقة',en:'Could not prepare the PDF — check the internet and try again, or take a screenshot of the sheet'},
 sending:{ar:'⏳ جاري الإرسال…',en:'⏳ Sending…'},sent:{ar:'✓ أُرسل الطلب مباشرة — ووصل إلى الإدارة',en:'✓ Sent directly — it reached management'},sentT:{ar:'✓ أُرسل الطلب مباشرة',en:'✓ Sent directly'},
 sendErr:{ar:'لم يُرسل — تأكد من اتصال الإنترنت وأعد الضغط على «إرسال مباشر»',en:'Not sent — check the internet and press «Direct Send» again'},
 big:{ar:'⛔ حجم الطلب كبير على الإرسال المباشر — قلّل حجم الملفات المرفقة ثم أعد الإرسال',en:'⛔ The request is too large to send directly — reduce the size of the attached files and send again'},
 dirOff:{ar:'لم يُرسل — تأكد من اتصال الإنترنت وأعد الضغط على «إرسال مباشر»',en:'Not sent — check the internet and press «Direct Send» again'},
 badFile:{ar:'⚠️ «%f» لا يمكن عرضه كصفحات — حُفظ داخل الـPDF كملف مرفق',en:'⚠️ «%f» cannot be shown as pages — it is kept inside the PDF as an attachment'},
 arcT:{ar:'📂 أرشيف طلباتي',en:'📂 My requests archive'},arcSub:{ar:'محفوظ على جهازك وعلى هذا المتصفح',en:'Saved on this device and browser'},close:{ar:'إغلاق',en:'Close'},arcQ:{ar:'🔎 ابحث بالاسم أو الرقم',en:'🔎 Search by name or number'},
 arcN:{ar:' طلب',en:' requests'},arcRej:{ar:'⛔ مرفوض / ناقص',en:'⛔ Rejected / incomplete'},arcOk:{ar:'✓ مكتمل',en:'✓ Complete'},arcAt:{ar:'أُرشف: ',en:'Archived: '},arcEd:{ar:'آخر تعديل: ',en:'Last edit: '},
 arcOpen:{ar:'📂 فتح الطلب',en:'📂 Open'},arcSheet:{ar:'📄 الورقة',en:'📄 Sheet'},arcDel:{ar:'🗑️ حذف',en:'🗑️ Delete'},arcDel2:{ar:'اضغط مرة أخرى للتأكيد',en:'Press again to confirm'},
 arcNone:{ar:'لا توجد طلبات في أرشيفك حتى الآن.<br>يُؤرشف الطلب تلقائيًا بمجرد إنشاء الورقة أو الـPDF.',en:'No requests in your archive yet.<br>A request is archived automatically when you open the sheet or make the PDF.'},arcNoQ:{ar:'لا يوجد طلب بهذا الاسم',en:'No request matches'},
 arcDirty:{ar:'⚠️ الطلب الموجود في النموذج غير مؤرشف — اضغط مرة أخرى',en:'⚠️ The request in the form is not archived — press again'},arcOpened:{ar:'فُتح الطلب',en:'Request opened'},arcDeleted:{ar:'حُذف الطلب من الأرشيف',en:'Request deleted from the archive'},
 arcFull:{ar:'لم يُحفظ — مساحة المتصفح ممتلئة، احذف طلبات قديمة من الأرشيف',en:'Not saved — browser storage is full, delete old requests'},arcNA:{ar:'الأرشيف غير متاح على هذا المتصفح',en:'The archive is not available on this browser'},
 closed:{ar:'⛔ هذا النموذج مُغلق حاليًا من الإدارة.<br>تواصل مع م. شريف فتحي إذا احتجت إليه.',en:'⛔ This form is currently switched off by management.<br>Contact Eng. Sherif Fathi if you need it.'},
 hpT:{ar:'📖 شرح بنود النموذج',en:'📖 Field guide'},hpReq:{ar:'إجباري',en:'Required'},hpOpt:{ar:'اختياري',en:'Optional'},hpCond:{ar:'إجباري بشرط',en:'Required if…'},hpShow:{ar:'يظهر بشرط',en:'Shown if…'},
 hpRules:{ar:'يُرفض الطلب إذا:',en:'The request is rejected if:'},hpR1:{ar:'أي حقل إلزامي * فارغ — بما فيها الحقول التي تصبح إلزامية بشرط عند تحقق شرطها.',en:'Any required field * is empty — including conditional fields once their condition is met.'},
 hpR2:{ar:'رقم جوال أو بريد إلكتروني مكتوب بشكل خاطئ.',en:'A mobile number or e-mail is written wrongly.'},hpR3:{ar:'لا يُنشأ PDF للطلب المرفوض ولا يُرسل — تظهر لك أسباب الرفض لتستكملها أولًا.',en:'A rejected request makes no PDF and cannot be sent — you see the reasons and complete them first.'},
 hpFiles:{ar:'أي ملف ترفعه (PDF أو صورة) يُدمج كصفحات داخل ملف الـPDF الخاص بالطلب نفسه. وأي نوع آخر يُحفظ داخل الـPDF كملف مرفق.',en:'Any uploaded PDF or image is merged as pages into the same request PDF. Other file types are kept inside the PDF as attachments.'},
 cShow:{ar:'يظهر إذا ',en:'Shown if '},cShowR:{ar:'يظهر ويصبح إلزاميًا إذا ',en:'Shown and required if '},cReq:{ar:'إلزامي إذا ',en:'Required if '},
 cIn:{ar:'اخترت %v في «%l»',en:'you choose %v in «%l»'},cHas:{ar:'حدّدت %v في «%l»',en:'you tick %v in «%l»'},cOr:{ar:' أو ',en:' or '},cAnd:{ar:' و',en:' and '},
 needKind:{ar:'',en:''}
};
const s=k=>t(S[k]);
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const REPS=['أحمد سعد','تيسير الدباغ','حازم كرزون','شريف جبر','عامر شهزاد','علي شريف','عمر فتحي','ماجد','محمد سامي','مؤمن عادل','معتز حسين آغا','يوسف الدسوقي'];
const toast=x=>{const e=$('toast');e.textContent=x;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)};
const FIELDS=[];F.secs.forEach(sc=>sc.f.forEach(f=>FIELDS.push(f)));
const FD=Object.fromEntries(FIELDS.map(f=>[f.n,f]));
const ITEMS={},FILES={};
const AR_DIG=/[٠-٩]/g,toEn=v=>String(v||'').replace(AR_DIG,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const optL=(f,v)=>{const o=(f.opts||[]).find(o=>o[0]===v);return o?(L==='en'?o[1]:o[0]):v};

/* ===== القيم ===== */
function V(n){
 if(n==='r_prep'){const v=($('f_r_prep')||{}).value||'';return v==='أخرى'?(($('f_r_prep_o')||{}).value||'').trim():v}
 if(n==='r_rep'){const v=($('f_r_rep')||{}).value||'';return v==='أخرى'?(($('f_r_rep_o')||{}).value||'').trim():v}
 const f=FD[n];if(!f)return '';
 if(f.type==='radio'){const c=document.querySelector('input[name="f_'+n+'"]:checked');return c?c.value:''}
 if(f.type==='check')return [...document.querySelectorAll('input[name="f_'+n+'"]:checked')].map(x=>x.value);
 if(f.type==='file')return FILES[n]||[];
 if(f.type==='items')return ITEMS[n]||[];
 const el=$('f_'+n);return el?String(el.value||'').trim():''}
function cond(c){if(!c)return true;let ok;
 if(c.in){const v=V(c.f);ok=c.in.indexOf(v)>=0}else if(c.has){const v=V(c.f);ok=Array.isArray(v)&&c.has.some(x=>v.indexOf(x)>=0)}else if(c.nhas){const v=V(c.f);ok=!(Array.isArray(v)&&c.nhas.some(x=>v.indexOf(x)>=0))}else if(c.filled){const v=V(c.f);ok=Array.isArray(v)?v.length>0:!!v}else ok=true;
 return ok&&(c.and?cond(c.and):true)}
const shown=f=>!f.show||cond(f.show);
const required=f=>shown(f)&&(!!f.req||(!!f.reqIf&&cond(f.reqIf)));
function rowsInfo(f){const R=ITEMS[f.n]||[],bad=[];let good=0;
 R.forEach((r,i)=>{const any=f.cols.some(c=>String(r[c.n]||'').trim());if(!any)return;
  const m=f.cols.filter(c=>(c.req||(c.reqIf&&c.reqIf.in.indexOf(r[c.reqIf.col]||'')>=0))&&!String(r[c.n]||'').trim()).map(c=>t(c.l));
  if(m.length)bad.push([i,m]);else good++});return {good,bad}}
const isTel=v=>/^0[15]\d{8}$/.test(v),isMail=v=>/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v),isNum=v=>/^\d+(\.\d+)?$/.test(String(v).replace(/,/g,''));
function filled(f){const v=V(f.n);if(f.type==='items'){const r=rowsInfo(f);return r.good>0&&!r.bad.length}return Array.isArray(v)?v.length>0:!!v}
function fmtOk(f){const v=V(f.n);if(f.type==='file'&&f.ext){const a=FILES[f.n]||[];return !a.length||a.some(x=>f.ext.indexOf(String(x.name).split('.').pop().toLowerCase())>=0)}if(!v||Array.isArray(v))return true;if(f.type==='tel')return isTel(v);if(f.type==='email')return isMail(v);if(f.type==='amount'||f.type==='int')return isNum(v);return true}
function req(){const out=F.fixRep?[]:[[s('prepN'),!!V('r_prep')],[s('repN'),!!V('r_rep')]];
 FIELDS.forEach(f=>{if(!shown(f))return;const r=required(f);
  if(f.type==='items'&&r){const ri=rowsInfo(f);out.push([t(f.l),ri.good>0]);ri.bad.forEach(b=>out.push([s('rowMiss').replace('%r',s('row')+' '+(b[0]+1)).replace('%c',b[1].join('، ')),false]));return}
  if(r)out.push([t(f.l),filled(f)]);
  if(!fmtOk(f))out.push([t(f.l)+' — '+(f.type==='file'?t(f.extMsg):f.type==='tel'?s('badTel'):f.type==='email'?s('badMail'):s('badNum')),false])});
 if(F.oneOf&&!F.oneOf.some(n=>V(n)))out.push([t(F.oneOfMsg),false]);
 return out}
function ruleReasons(){return (F.rules||[]).filter(r=>cond(r.if)).map(r=>t(r.reason))}
function rejected(){return req().some(r=>!r[1])||ruleReasons().length>0}
function reasons(){return ruleReasons().concat(req().filter(x=>!x[1]).map(x=>s('empty')+x[0]))}

/* ===== رسم الفورم ===== */
function labelHTML(f,forId){const r=f.req&&!f.show?'<span class="req">*</span>':(f.req?'<span class="req">*</span>':(f.reqIf?'<span class="creq">'+s('creq')+'</span>':''));
 return '<'+(forId?'label for="'+forId+'"':'span')+' class="lbl">'+esc(t(f.l))+' '+r+'</'+(forId?'label':'span')+'>'+(f.hint?'<span class="hint">'+esc(t(f.hint))+'</span>':'')}
function fieldHTML(f){const id='f_'+f.n;let h='';
 switch(f.type){
  case 'radio':case 'check':h=labelHTML(f)+'<div class="ch">'+f.opts.map(o=>'<label><input type="'+(f.type==='radio'?'radio':'checkbox')+'" name="'+id+'" value="'+esc(o[0])+'">'+esc(L==='en'?o[1]:o[0])+'</label>').join('')+'</div>';break;
  case 'info':h='<div class="info">'+t(f.html)+'</div>';break;
  case 'textarea':h=labelHTML(f,id)+'<textarea id="'+id+'"></textarea>';break;
  case 'date':h=labelHTML(f,id)+'<input id="'+id+'" type="date">';break;
  case 'select':h=labelHTML(f,id)+'<select id="'+id+'"><option value="">'+s('choose')+'</option>'+f.opts.map(o=>'<option value="'+esc(o[0])+'">'+esc(L==='en'?o[1]:o[0])+'</option>').join('')+'</select>';break;
  case 'file':h=labelHTML(f)+'<label class="fbtn" id="fl_'+f.n+'"><input type="file" id="'+id+'" accept=".pdf,image/*,.dxf,.dwg,.zip,.xlsx,.xls,.doc,.docx"'+(f.multi?' multiple':'')+'><span id="ft_'+f.n+'">'+(f.multi?s('upM'):s('up'))+'</span></label><ul class="flist" id="fx_'+f.n+'"></ul>'+(f.ext?'<div class="bad">'+esc(t(f.extMsg))+'</div>':'')+'<div class="ftip">'+s('ftip')+'</div>';break;
  case 'items':h=labelHTML(f)+'<div class="items" id="'+id+'"></div><button type="button" class="addrow" data-add="'+f.n+'">'+esc(t(f.add)||'➕')+'</button>';break;
  default:{const ty=f.type==='tel'?'tel':f.type==='email'?'email':'text',im=(f.type==='tel'||f.type==='int'||f.num)?' inputmode="numeric"':f.type==='amount'?' inputmode="decimal"':'',dir=(f.ltr||f.type==='tel'||f.type==='email'||f.type==='amount'||f.type==='int')?' dir="ltr"':'';
   h=labelHTML(f,id)+'<input id="'+id+'" type="'+ty+'"'+im+dir+(f.type==='amount'?' placeholder="0"':'')+'>';
   if(f.type==='tel'||f.type==='email'||f.type==='amount'||f.type==='int')h+='<div class="bad">'+(f.type==='tel'?s('badTel'):f.type==='email'?s('badMail'):s('badNum'))+'</div>'}}
 return '<div class="f" id="w_'+f.n+'">'+h+'</div>'}
function drawItems(n){const f=FD[n],box=$('f_'+n);if(!ITEMS[n]||!ITEMS[n].length)ITEMS[n]=[{}];const bad=new Set(rowsInfo(f).bad.map(b=>b[0]));
 box.innerHTML=ITEMS[n].map((r,i)=>'<div class="it'+(bad.has(i)?' isbad':'')+'" data-row="'+i+'"><div class="it-h"><span>'+s('row')+' '+(i+1)+'</span>'+(ITEMS[n].length>1?'<button type="button" data-delrow="'+n+'|'+i+'">'+s('rowDel')+'</button>':'')+'</div><div class="it-g">'+
  f.cols.map(c=>{const v=r[c.n]||'',rq=c.req||(c.reqIf&&c.reqIf.in.indexOf(r[c.reqIf.col]||'')>=0);const lb='<label>'+esc(t(c.l))+(rq?' <span class="req">*</span>':'')+'</label>';
   const ctl=c.type==='select'?'<select data-c="'+n+'|'+i+'|'+c.n+'"><option value="">'+s('choose')+'</option>'+c.opts.map(o=>'<option value="'+esc(o[0])+'"'+(o[0]===v?' selected':'')+'>'+esc(L==='en'?o[1]:o[0])+'</option>').join('')+'</select>'
    :'<input type="text" data-c="'+n+'|'+i+'|'+c.n+'" value="'+esc(v)+'"'+(c.type==='num'?' inputmode="decimal" dir="ltr"':'')+'>';
   return '<div class="'+(c.w2?'w2':'')+'">'+lb+ctl+'</div>'}).join('')+'</div></div>').join('')}
function drawFiles(n){const f=FD[n],a=FILES[n]||[];$('fx_'+n).innerHTML=a.map((x,i)=>'<li><bdi>✓ '+esc(x.name)+'</bdi><button type="button" data-delf="'+n+'|'+i+'">'+s('del')+'</button></li>').join('');
 $('ft_'+n).textContent=a.length?(f.multi?s('upMore'):'✓ '+a[0].name):(f.multi?s('upM'):s('up'));$('fl_'+n).classList.toggle('has',a.length>0)}

function render(){
 document.title=t(F.title)+' — '+(L==='en'?'Nefal':'نفال');
 document.documentElement.style.setProperty('--acc',F.acc||'#0f2f57');
 const other=L==='en'?ID+'.html':ID+'-en.html';
 document.body.innerHTML='<header><img class="nlogo" alt="Nefal" src="../files/nefal_logo.jpg"><h1>'+esc(F.icon+' '+t(F.title))+' <small>'+window.NFORM_VER+'</small></h1><p>'+s('by')+'</p>'+
 '<div class="hbtns"><button type="button" class="helpb" id="helpOpen">'+s('help')+'</button><a class="lng" href="'+other+'?v='+window.NFORM_VER+'">'+s('lang')+'</a><a class="lng" href="../forms/'+(L==='en'?'#en':'')+'">'+s('all')+'</a></div></header>'+
 '<div class="wrap" id="wrap"></div>'+
 '<div class="acts"><button class="b6" id="direct2" type="button"><i>📤</i>'+s('bDirect')+'</button><button class="b1" id="sh" type="button"><i>📄</i>'+s('bPdf')+'</button><button class="b5" id="arcOpen" type="button"><i>📂<b id="arcN">0</b></i>'+s('bArc')+'</button><button class="b3" id="clr" type="button"><i>🧹</i>'+s('bClr')+'</button></div>'+
 '<div id="arc"><div class="in"><div class="top"><span>'+s('arcT')+' <small id="arcCnt"></small><small>'+s('arcSub')+'</small></span><button type="button" id="arcX">'+s('close')+'</button></div><div class="sr"><input id="arcQ" type="search" placeholder="'+s('arcQ')+'"></div><div id="arcList"></div></div></div>'+
 '<div class="sheetbg" id="sheetbg"><div class="sheet" id="sheet"></div><div class="sh-bar"><button type="button" id="direct" class="dirb" hidden>'+s('sDirect')+'</button><button type="button" id="pdf" class="pdfb">'+s('sPdf')+'</button><span id="pdfmsg"></span><button type="button" id="shx">'+s('back')+'</button></div></div>'+
 '<div class="ov" id="help"><div class="in"><div class="top"><span>'+s('hpT')+'</span><button type="button" id="helpX">'+s('close')+'</button></div><div class="body" id="helpBody"></div></div></div>'+
 '<div class="toast" id="toast"></div>';
 let h='<div class="meter" aria-live="polite"><div class="row"><span id="mtxt"></span><span id="mpct">0%</span></div><div class="bar"><i id="mbar"></i></div><div class="miss" id="miss"></div></div>'+
 '<p class="note">'+esc(t(F.about))+'<br>'+s('reqNote')+'</p><p class="flow">'+(F.flow?t(F.flow):s('flow').replace('%s',esc(t(F.majed))))+'</p><form id="frm" autocomplete="off" novalidate>'+
 '<section><h2>'+s('prepH')+'</h2><div class="f prep375"><label class="lbl" for="f_r_prep">'+s('prepN')+' <span class="req">*</span></label><span class="hint">'+s('prepT')+'</span><select id="f_r_prep"><option value="">'+s('pick')+'</option>'+REPS.map(r=>'<option value="'+r+'">'+r+'</option>').join('')+'<option value="أخرى">'+s('other')+'</option></select><input id="f_r_prep_o" type="text" placeholder="'+s('prepO')+'" hidden style="margin-top:8px"></div><div class="f"><label class="lbl" for="f_r_rep">'+s('repN')+' <span class="req">*</span></label><select id="f_r_rep"><option value="">'+s('pick')+'</option>'+REPS.map(r=>'<option value="'+r+'">'+r+'</option>').join('')+'<option value="أخرى">'+s('other')+'</option></select><input id="f_r_rep_o" type="text" placeholder="'+s('repO')+'" hidden style="margin-top:8px"></div></section>';
 F.secs.forEach((sc,i)=>{h+='<section id="sc_'+i+'"><h2>'+esc(t(sc.sec))+'</h2>'+sc.f.map(fieldHTML).join('')+'</section>'});
 $('wrap').innerHTML=h+'</form>';
 FIELDS.filter(f=>f.type==='items').forEach(f=>drawItems(f.n));
}

/* ===== التحديث ===== */
const DK='nefal-rq-'+ID+'-draft';
function snap(){const d={r_prep:($('f_r_prep')||{}).value||'',r_prep_o:($('f_r_prep_o')||{}).value||'',r_rep:($('f_r_rep')||{}).value||'',r_rep_o:($('f_r_rep_o')||{}).value||''};
 FIELDS.forEach(f=>{if(f.type==='file')return;if(f.type==='items'){d[f.n]=JSON.parse(JSON.stringify(ITEMS[f.n]||[]));return}const v=V(f.n);d[f.n]=v});return d}
function fill(d){d=d||{};$('f_r_prep').value=d.r_prep||'';$('f_r_prep_o').value=d.r_prep_o||'';$('f_r_rep').value=d.r_rep||'';$('f_r_rep_o').value=d.r_rep_o||'';
 FIELDS.forEach(f=>{const v=d[f.n];
  if(f.type==='file'){return}
  if(f.type==='items'){ITEMS[f.n]=Array.isArray(v)&&v.length?v:[{}];drawItems(f.n);return}
  if(f.type==='radio'||f.type==='check'){document.querySelectorAll('input[name="f_'+f.n+'"]').forEach(x=>x.checked=f.type==='radio'?x.value===v:[].concat(v||[]).indexOf(x.value)>=0);return}
  const el=$('f_'+f.n);if(el)el.value=v==null?'':v})}
function update(){
 if(F.fixRep){$('f_r_prep').value=F.fixRep;$('f_r_rep').value=F.fixRep;$('f_r_rep').closest('section').hidden=true}
 $('f_r_rep_o').hidden=$('f_r_rep').value!=='أخرى';$('f_r_prep_o').hidden=$('f_r_prep').value!=='أخرى';
 FIELDS.forEach(f=>{const w=$('w_'+f.n);if(w){w.hidden=!shown(f);w.classList.toggle('isbad',!fmtOk(f))}});
 F.secs.forEach((sc,i)=>{$('sc_'+i).hidden=!sc.f.some(shown)});
 const r=req(),done=r.filter(x=>x[1]).length,pct=Math.round(done/r.length*100),rj=rejected(),miss=r.filter(x=>!x[1]).map(x=>x[0]);
 $('mtxt').textContent=s('done')+' '+done+' '+s('of')+' '+r.length;$('mpct').textContent=pct+'%';$('mbar').style.width=pct+'%';$('mbar').classList.toggle('full',pct===100&&!rj);
 const rr=ruleReasons();
 $('miss').textContent=rj?(s('rejNow')+rr.concat(miss).slice(0,3).join('، ')+(rr.length+miss.length>3?s('others').replace('%n',rr.length+miss.length-3):'')):s('allOk');$('miss').style.color=rj?'':'var(--ok)';
 $('direct').hidden=!DIRECT||rj;$('pdf').hidden=rj;
 $('pdfmsg').textContent=rj?s('mRej'):(DIRECT?s('mBoth'):s('mPdf'));
 try{localStorage.setItem(DK,JSON.stringify(snap()))}catch(e){}
}

/* ===== الأحداث ===== */
let DIRECT=true,CLOSED=false; /* أمر 374: «إرسال مباشر» شغّال دايمًا */
function wire(){
 const frm=$('frm');
 frm.addEventListener('input',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c){const [n,i,k]=c.split('|');ITEMS[n][+i][k]=e.target.value;if(e.target.tagName==='SELECT'){}else{const it=e.target.closest('.it');const bad=new Set(rowsInfo(FD[n]).bad.map(b=>b[0]));it.classList.toggle('isbad',bad.has(+i))}}
  const f=FD[(e.target.id||'').replace(/^f_/,'')];if(f&&f.type==='amount'){let v=toEn(e.target.value).replace(/[^\d.]/g,'');const [a,b]=v.split('.');e.target.value=(a?Number(a).toLocaleString('en-US'):'')+(b!==undefined?'.'+b.slice(0,2):'')}
  if(f&&(f.type==='int'||f.type==='tel'||f.num)){e.target.value=toEn(e.target.value).replace(/[^\d]/g,'')}
  update()});
 frm.addEventListener('change',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c){const [n,i,k]=c.split('|');ITEMS[n][+i][k]=e.target.value;if(e.target.tagName==='SELECT')drawItems(n)}
  if(e.target.type==='file'){const n=e.target.id.replace(/^f_/,''),f=FD[n],nw=[...e.target.files];if(nw.length){FILES[n]=f.multi?(FILES[n]||[]).concat(nw):[nw[0]]}e.target.value='';drawFiles(n);saveDraftFiles()}
  update()});
 frm.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){const n=a.dataset.add;ITEMS[n].push({});drawItems(n);update();return}
  const d=e.target.closest('[data-delrow]');if(d){const [n,i]=d.dataset.delrow.split('|');ITEMS[n].splice(+i,1);drawItems(n);update();return}
  const x=e.target.closest('[data-delf]');if(x){e.preventDefault();const [n,i]=x.dataset.delf.split('|');FILES[n].splice(+i,1);drawFiles(n);saveDraftFiles();update()}});
 let armed=false;$('clr').addEventListener('click',()=>{if(!armed){armed=true;$('clr').innerHTML='<i>⚠️</i>'+s('sure');setTimeout(()=>{armed=false;$('clr').innerHTML='<i>🧹</i>'+s('bClr')},3000);return}
  armed=false;$('clr').innerHTML='<i>🧹</i>'+s('bClr');fill({});Object.keys(FILES).forEach(k=>{FILES[k]=[];drawFiles(k)});CUR=null;IDB('del','draft:'+ID);try{localStorage.removeItem(DK)}catch(x){}update();toast(s('cleared'))});
 $('sh').addEventListener('click',sheet);$('shx').addEventListener('click',()=>$('sheetbg').classList.remove('on'));
 $('direct2').addEventListener('click',()=>{if(!DIRECT){toast(s('dirOff'));return}if(!sheet())return;if(!rejected())setTimeout(()=>$('direct').click(),300)});
 $('pdf').addEventListener('click',doPdf);$('direct').addEventListener('click',doDirect);
 $('helpOpen').addEventListener('click',()=>{$('helpBody').innerHTML=helpHTML();$('help').classList.add('on')});$('helpX').addEventListener('click',()=>$('help').classList.remove('on'));
 $('help').addEventListener('click',e=>{if(e.target.id==='help')$('help').classList.remove('on')});
 $('arcOpen').addEventListener('click',()=>{$('arcQ').value='';arcShow()});$('arcX').addEventListener('click',()=>$('arc').classList.remove('on'));$('arcQ').addEventListener('input',arcShow);
 $('arcList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ao)arcOpen(b.dataset.ao,b,false);else if(b.dataset.as)arcOpen(b.dataset.as,b,true);else if(b.dataset.ad)arcDel(b.dataset.ad,b)});
 document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('#sh,#pdf,#direct,#direct2');if(b){try{arcSave(true)}catch(x){}}},true);
}

/* ===== شرح البنود (guide.js) ===== */
function helpHTML(){return window.NGUIDE(F,L)}

/* ===== الورقة ===== */
const today=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()};
const dateTxt=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)?v.split('-').reverse().join('-'):v;
function valTxt(f){const v=V(f.n);if(f.type==='radio'||f.type==='select')return v?optL(f,v):'';if(f.type==='check')return v.map(x=>optL(f,x)).join('، ');if(f.type==='file')return v.map(x=>x.name).join(' / ');if(f.type==='date')return dateTxt(v);if(f.type==='amount')return v?(F.money2&&isNum(v)?Number(v.replace(/,/g,'')).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):v)+(L==='en'?' SAR':' ريال'):'';return v}
function sheet(){update();
 const row=(k,v,r)=>'<tr><th>'+esc(k)+'</th><td class="'+(!v&&r?'miss':'')+'">'+(v?'<bdi>'+esc(v)+'</bdi>':(r?s('miss'):'—'))+'</td></tr>';
 let body=F.fixRep?'<table><caption>'+(L==='en'?'Requested by':'مقدم الطلب')+'</caption>'+row(L==='en'?'Name':'الاسم',F.fixRep,1)+row(L==='en'?'Position':'الوظيفة',t(F.fixRole),1)+'</table>':'<table><caption>'+s('prepH')+'</caption>'+row(s('prepN'),V('r_prep'),1)+row(s('repN'),V('r_rep'),1)+'</table>';
 F.secs.forEach(sc=>{const fs=sc.f.filter(shown);if(!fs.length)return;let rows='',extra='';
  fs.forEach(f=>{if(f.type==='items'){const R=(ITEMS[f.n]||[]).filter(r=>f.cols.some(c=>String(r[c.n]||'').trim()));
    extra+='<table class="itb"><caption>'+esc(t(f.l))+'</caption><tr><th>#</th>'+f.cols.map(c=>'<th>'+esc(t(c.l))+'</th>').join('')+'</tr>'+(R.length?R.map((r,i)=>'<tr><td>'+(i+1)+'</td>'+f.cols.map(c=>'<td><bdi>'+esc(c.type==='select'?optL(c,r[c.n]||''):(r[c.n]||''))+'</bdi></td>').join('')+'</tr>').join(''):'<tr><td colspan="'+(f.cols.length+1)+'" class="miss">'+s('miss')+'</td></tr>')+'</table>';return}
   const v=valTxt(f);if(!v&&!required(f))return;rows+=row(t(f.l),v,required(f))});
  body+=(rows?'<table><caption>'+esc(t(sc.sec))+'</caption>'+rows+'</table>':'')+extra});
 const R=req(),n1=R.filter(x=>!x[1]).length;
 body+='<table class="ck"><caption>'+s('ck')+'</caption><tr><td colspan="3" class="ck-sum"><span class="ck-bad">'+s('ckSumB')+n1+'</span> — <span class="ck-ok">'+s('ckSumO')+(R.length-n1)+'</span></td></tr><tr><th>'+s('ckI')+'</th><th>'+s('ckT')+'</th><th>'+s('ckS')+'</th></tr>'+R.filter(x=>!x[1]).concat(R.filter(x=>x[1])).map(x=>'<tr><td>'+esc(x[0])+'</td><td>'+s('ckR')+'</td>'+(x[1]?'<td class="ck-ok">'+s('ckOk')+'</td>':'<td class="ck-bad">'+s('ckBad')+'</td>')+'</tr>').join('')+'</table>';
 const rj=rejected();
 $('sheet').innerHTML='<div class="sh-hd"><img class="sh-logo" alt="Nefal" src="../files/nefal_logo.jpg"><span>Nefal AC &amp; MEP<br>'+today()+'</span></div><div class="sh-t">'+esc(t(F.title))+(rj?s('rejT'):'')+'</div><div class="sh-sec">'+s('sec')+esc(F.no+' '+t(F.majed))+'</div>'+
 (rj?'<div class="rj-ban"><div class="t">'+s('rej')+'</div><div class="h">'+s('rejH')+'</div><ol>'+reasons().map((x,i)=>'<li>'+(i+1)+') '+esc(x)+'</li>').join('')+'</ol><div class="rj-sw"><div class="rj-st"><span>'+s('rejSt')+'</span>'+(window.NSIG?'<img alt="" src="'+window.NSIG+'">':'')+'<small>'+(L==='en'?'Eng. Sherif Fathi':'م. شريف فتحي')+'</small></div></div></div>':'')+
 body+'<div class="sh-ft"><span>'+s('hand')+'</span><span>'+today()+'</span></div>';
 $('sheet').classList.toggle('isrej',rj);$('sheetbg').classList.add('on');$('sheetbg').scrollTop=0;
 if(rj)toast(s('rej'));return true}

/* ===== PDF ===== */
const ldS=src=>new Promise((ok,no)=>{const x=document.createElement('script');x.src=src;x.onload=ok;x.onerror=no;document.head.appendChild(x)});
const cl=x=>String(x||'').normalize('NFC').replace(/[​-‏‪-‮⁦-⁩﻿\u0000-\u001F]/g,'').replace(/[\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim().slice(0,60);
function fnameOut(){const parts=[t(F.short)].concat((F.name||[]).map(n=>{const f=FD[n];return f?(f.type==='radio'?optL(f,V(n)):V(n)):''}),[V('r_rep')]);return parts.map(cl).filter(Boolean).join(' - ')+'.pdf'}
function allFiles(){const o=[];FIELDS.forEach(f=>{if(f.type==='file'&&shown(f))(FILES[f.n]||[]).forEach(x=>o.push(x))});return o}
async function ctPdfImgs(f){if(!window.pdfjsLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 const d=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise;const out=[];
 for(let i=1;i<=Math.min(d.numPages,150);i++){const pg=await d.getPage(i);const v0=pg.getViewport({scale:1});const k=Math.min(2,2200/Math.max(v0.width,v0.height));const v=pg.getViewport({scale:k});
  const c=document.createElement('canvas');c.width=Math.round(v.width);c.height=Math.round(v.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:v}).promise;out.push({d:c.toDataURL('image/jpeg',.85),w:v0.width,h:v0.height})}
 if(!out.length)throw 0;return out}
/* أمر 437 — مرفقات الـPDF: دالة attach الأصلية في pdf-lib تكتب اسم الملف العربي كما هو فيتلف ما بعده عند وجود أكثر من مرفق؛ هذه الدالة تكتب الاسم بصيغة سليمة وترتّب فهرس المرفقات */
function nfAtt(doc){const L=window.PDFLib,c=doc.context,A=[],sv=doc.save.bind(doc),N=L.PDFName.of;
 doc.attach=async(buf,name,o)=>{o=o||{};name=String(name||'file');const u8=buf instanceof Uint8Array?buf:new Uint8Array(buf);
  let k=name,i=1;while(A.some(x=>x[0]===k)){i++;k=name.replace(/(\.[^.]*)?$/,' ('+i+')$1')}
  const P={Size:u8.length};try{P.ModDate=L.PDFString.fromDate(o.modificationDate||new Date());if(o.creationDate)P.CreationDate=L.PDFString.fromDate(o.creationDate)}catch(e){}
  const st=c.register(c.flateStream(u8,{Type:'EmbeddedFile',Subtype:o.mimeType||'application/octet-stream',Params:P}));
  const d={Type:'Filespec',F:L.PDFString.of(k.replace(/[^\x20-\x7E]/g,'_').replace(/[()\\]/g,'_')),UF:L.PDFHexString.fromText(k),EF:{F:st,UF:st}};
  if(o.description)d.Desc=L.PDFHexString.fromText(String(o.description));
  A.push([k,c.register(c.obj(d))])};
 doc.save=async x=>{if(A.length){const s=A.slice().sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0),arr=[];s.forEach(e=>{arr.push(L.PDFHexString.fromText(e[0]));arr.push(e[1])});
   let nm=doc.catalog.lookupMaybe(N('Names'),L.PDFDict);if(!nm){nm=c.obj({});doc.catalog.set(N('Names'),nm)}nm.set(N('EmbeddedFiles'),c.obj({Names:arr}));doc.catalog.set(N('AF'),c.obj(s.map(e=>e[1])))}
  return sv(x)};return doc}
async function buildPdf(){
 if(!window.html2canvas)await ldS('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
 if(!window.jspdf)await ldS('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
 if(!window.PDFLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');
 await document.fonts.ready;
 const src=$('sheet'),box=document.createElement('div');box.style.cssText='position:fixed;left:-10000px;top:0;width:700px;background:#fff';
 const c=src.cloneNode(true);c.style.maxWidth='700px';c.style.borderRadius='0';box.appendChild(c);document.body.appendChild(box);
 await Promise.all([...c.querySelectorAll('img')].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})));
 const cv=await html2canvas(c,{scale:2,backgroundColor:'#ffffff',width:700,windowWidth:900});box.remove();
 const pdf=new jspdf.jsPDF({unit:'mm',format:'a4'}),W=190,pageH=277,h=cv.height*W/cv.width;
 if(h<=pageH){pdf.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',10,10,W,h)}
 else{const sl=Math.floor(cv.width*pageH/W);for(let y=0,i=0;y<cv.height;y+=sl,i++){const p=document.createElement('canvas');p.width=cv.width;p.height=Math.min(sl,cv.height-y);p.getContext('2d').drawImage(cv,0,-y);if(i)pdf.addPage();pdf.addImage(p.toDataURL('image/jpeg',.92),'JPEG',10,10,W,p.height*W/cv.width)}}
 let bl=pdf.output('blob');const files=allFiles();
 const Lb=PDFLib,out=nfAtt(await Lb.PDFDocument.load(await bl.arrayBuffer()));
 for(const f of files){const buf=await f.arrayBuffer();
  try{
   if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){const s2=await Lb.PDFDocument.load(buf,{ignoreEncryption:true});
    if(s2.isEncrypted){const pgs=await ctPdfImgs(f);for(const u of pgs){const im=await out.embedJpg(u.d);const pp=out.addPage([u.w,u.h]);pp.drawImage(im,{x:0,y:0,width:u.w,height:u.h})}try{await out.attach(buf,f.name,{mimeType:'application/pdf'})}catch(e){}}
    else{const pg=await out.copyPages(s2,s2.getPageIndices());pg.forEach(p=>out.addPage(p))}}
   else if(/image\//.test(f.type)||/\.(jpe?g|png|webp|heic|heif|gif|bmp)$/i.test(f.name)){let img;try{if(f.size>2500000||!/jpe?g|png/i.test(f.type))throw 0;img=/png/i.test(f.type)?await out.embedPng(buf):await out.embedJpg(buf)}catch(e){const im=await createImageBitmap(f);const k=Math.min(1,2800/Math.max(im.width,im.height));const cc=document.createElement('canvas');cc.width=Math.round(im.width*k);cc.height=Math.round(im.height*k);const g=cc.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cc.width,cc.height);g.drawImage(im,0,0,cc.width,cc.height);img=await out.embedJpg(await (await fetch(cc.toDataURL('image/jpeg',.85))).arrayBuffer())}
    const A4=[595.28,841.89],k=Math.min((A4[0]-40)/img.width,(A4[1]-40)/img.height,1),pg=out.addPage(A4);pg.drawImage(img,{x:(A4[0]-img.width*k)/2,y:(A4[1]-img.height*k)/2,width:img.width*k,height:img.height*k})}
   else throw 0;
  }catch(e){try{await out.attach(buf,f.name,{mimeType:f.type||'application/octet-stream'});toast(s('badFile').replace('%f',f.name))}catch(x){}}}
 const ti=fnameOut().replace(/\.pdf$/i,'');out.setTitle(ti,{showInWindowTitleBar:true});out.setSubject(t(F.title));out.setAuthor('Nefal A.C');out.setCreator('Nefal A.C');out.setProducer('Nefal A.C');out.setKeywords(['NEFAL-RQ',ID,F.no]);
 return new Blob([await out.save()],{type:'application/pdf'})}
let busy=false;
async function doPdf(){if(busy)return;if(rejected()){sheet();$('pdfmsg').textContent=s('mRej');return}busy=true;const b=$('pdf'),m=$('pdfmsg');b.textContent=s('prep');
 try{const fn=fnameOut(),bl=await buildPdf();let ok=false;
  try{const f=new File([bl],fn,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:fn});ok=true}}catch(e){if(e&&e.name==='AbortError')ok=true}
  if(!ok){const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
  m.textContent=s('pdfOk');toast(s('pdfReady'));window.__lastPdf={name:fn,size:bl.size};
 }catch(e){m.textContent=s('pdfErr');window.__lastErr=String(e&&e.message||e)}
 b.textContent=s('sPdf');busy=false}
const DIRU='https://script.google.com/macros/s/AKfycbxwqC36S4Qtwods9MkxVE0jJfRPe5cvHf3CQWaPKagV32-4icB3N0TGiSeS8uVKmOv2lQ/exec',DIRK='nefal-qr-2026';
function b64(bl){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(bl)})}
async function doDirect(){if(busy||!DIRECT)return;const m=$('pdfmsg');if(rejected()){m.textContent=s('mRej');return}
 busy=true;const b=$('direct');b.textContent=s('sending');
 try{const bl=await buildPdf();if(bl.size>34*1024*1024){m.textContent=s('big');throw {code:'big'}}
  const r=await fetch(DIRU,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:DIRK,name:fnameOut(),prep:V('r_prep'),rep:V('r_rep'),type:F.type||('rq-'+ID),pdf:await b64(bl)})});
  const j=await r.json();if(!j||!j.ok)throw new Error((j&&j.err)||'send');m.textContent=s('sent');toast(s('sentT'));try{NefalSent.ok({kind:t(F&&F.title),name:fnameOut(),rep:V('r_rep'),prep:V('r_prep')})}catch(_){}
 }catch(e){if(!(e&&e.code==='big')){m.textContent=s('sendErr');try{NefalSent.fail()}catch(_){}}else{try{NefalSent.fail({msg:m.textContent})}catch(_){}}}
 b.textContent=s('sDirect');busy=false}

/* ===== الأرشيف (على جهاز المندوب) ===== */
const AK='nefal-rq-'+ID+'-archive';let CUR=null,ldArm='',dlArm='';
function IDB(op,k,v){return new Promise(ok=>{try{const r=indexedDB.open('nefal-rq-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=()=>ok(null);
 r.onsuccess=()=>{try{const tx=r.result.transaction('f',op==='get'?'readonly':'readwrite'),st=tx.objectStore('f');if(op==='get'){const q=st.get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)}else{op==='put'?st.put(v,k):st.delete(k);tx.oncomplete=()=>ok(true);tx.onerror=tx.onabort=()=>ok(false)}}catch(e){ok(null)}}}catch(e){ok(null)}})}
function snapF(){const o={};Object.keys(FILES).forEach(k=>{if(FILES[k]&&FILES[k].length)o[k]=FILES[k].slice()});return o}
function putF(o){FIELDS.filter(f=>f.type==='file').forEach(f=>{FILES[f.n]=(o&&o[f.n])?o[f.n].slice():[];drawFiles(f.n)})}
function saveDraftFiles(){IDB('put','draft:'+ID,snapF())}
const arcGet=()=>{try{return JSON.parse(localStorage.getItem(AK)||'[]')}catch(e){return null}},arcSet=a=>{try{localStorage.setItem(AK,JSON.stringify(a));return true}catch(e){return false}};
const arcFmt=x=>{const d=new Date(x),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()+' — '+p(d.getHours())+':'+p(d.getMinutes())};
function arcTitle(){return (F.name||[]).map(n=>{const f=FD[n];return f?(f.type==='radio'?optL(f,V(n)):V(n)):''}).filter(Boolean).join(' — ')}
function arcBtn(){const a=arcGet();$('arcN').textContent=a?a.length:'—'}
function arcDirty(){const a=arcGet()||[],x=JSON.stringify(snap());return !!arcTitle()&&!a.some(e=>JSON.stringify(e.data)===x)}
function arcSave(auto){const a=arcGet();if(!a){if(!auto)toast(s('arcNA'));return}const ti=arcTitle();if(!ti)return;
 const d=snap(),now=new Date().toISOString(),id=CUR&&a.find(x=>x.id===CUR)?CUR:('R'+Date.now().toString(36)+Math.random().toString(36).slice(2,5));
 const e={id,at:now,title:ti,rep:V('r_rep'),prep:V('r_prep'),rej:rejected(),data:d};const i=a.findIndex(x=>x.id===id);if(i>=0){e.first=a[i].first||a[i].at;a[i]=e}else{e.first=now;a.unshift(e)}
 if(!arcSet(a)){toast(s('arcFull'));return}CUR=id;IDB('put','arc:'+ID+':'+id,snapF());arcBtn()}
function arcShow(){const all=arcGet();if(!all){toast(s('arcNA'));return}const a=all.slice().sort((x,y)=>x.at<y.at?1:-1),q=String($('arcQ').value||'').trim().toLowerCase();
 const Ls=a.filter(e=>!q||(e.title+' '+(e.rep||'')).toLowerCase().indexOf(q)>=0);
 $('arcList').innerHTML=Ls.length?Ls.map(e=>'<div class="ar-it'+(e.id===CUR?' cur':'')+'"><div class="ar-h"><b>'+esc(e.title)+'</b>'+(e.rej?'<span class="ar-rj">'+s('arcRej')+'</span>':'<span class="ar-ok">'+s('arcOk')+'</span>')+'</div><div class="ar-m">'+(e.rep?esc(s('rep'))+': '+esc(e.rep)+'<br>':'')+s('arcAt')+arcFmt(e.first||e.at)+(e.first&&e.first!==e.at?'<br>'+s('arcEd')+arcFmt(e.at):'')+'</div><div class="ar-b"><button type="button" data-ao="'+e.id+'">'+s('arcOpen')+'</button><button type="button" data-as="'+e.id+'">'+s('arcSheet')+'</button><button type="button" class="del" data-ad="'+e.id+'">'+s('arcDel')+'</button></div></div>').join(''):'<div class="ar-empty">'+(a.length?s('arcNoQ'):s('arcNone'))+'</div>';
 $('arcCnt').textContent=a.length+s('arcN');$('arc').classList.add('on')}
async function arcOpen(id,b,asSheet){const e=(arcGet()||[]).find(x=>x.id===id);if(!e)return;
 if(id!==CUR&&arcDirty()&&ldArm!==id){ldArm=id;const tx=b.textContent;b.textContent=s('arcDirty');b.classList.add('warnb');setTimeout(()=>{if(ldArm===id){ldArm='';b.textContent=tx;b.classList.remove('warnb')}},5000);return}
 ldArm='';fill(e.data);putF(await IDB('get','arc:'+ID+':'+id));CUR=id;update();$('arc').classList.remove('on');window.scrollTo(0,0);if(asSheet)sheet();else toast(s('arcOpened'))}
function arcDel(id,b){if(dlArm!==id){dlArm=id;b.textContent=s('arcDel2');setTimeout(()=>{if(dlArm===id){dlArm='';b.textContent=s('arcDel')}},4000);return}
 dlArm='';IDB('del','arc:'+ID+':'+id);arcSet((arcGet()||[]).filter(x=>x.id!==id));if(CUR===id)CUR=null;arcBtn();arcShow();toast(s('arcDeleted'))}

/* ===== التشغيل ===== */
async function boot(){
 if(!F){document.body.textContent='?';return}
 render();
 let d=null;try{d=JSON.parse(localStorage.getItem(DK)||'null')}catch(e){}
 fill(d||{});FIELDS.filter(f=>f.type==='file').forEach(f=>{FILES[f.n]=[];drawFiles(f.n)});
 wire();update();arcBtn();
 /* أمر 443: تعبئة مسبقة من الرابط (?a_no=1034&a_client=…) لحقول النص فقط */
 const pre=()=>{try{new URLSearchParams(location.search).forEach((v,k)=>{const f=FD[k],el=$('f_'+k);if(f&&el&&(f.type==='text'||f.type==='textarea')&&v){el.value=String(v).slice(0,200)}});update()}catch(e){}};pre();
 IDB('get','draft:'+ID).then(o=>{if(o){putF(o);update()}pre()});
 try{const r=await fetch('../config.json?t='+Date.now(),{cache:'no-store'});const c=r.ok?await r.json():{};const off=(c&&c.off)||[];CLOSED=off.indexOf('rq_'+ID)>=0;
  /* مفاتيح الاختيارات (أمر 426): اختيار له مفتاح في العنصر الثالث يبقى ظاهرًا للمندوب لكنه معطّل (لا يُختار) ما دام مفتاحه مقفلًا؛ وإذا بقي اختيار واحد فعّال يُحدَّد تلقائيًا */
  FIELDS.forEach(f=>{if(!f.opts||(f.type!=='radio'&&f.type!=='check'))return;const gone=f.opts.filter(o=>o[2]&&off.indexOf(o[2])>=0);if(!gone.length)return;
   gone.forEach(o=>{document.querySelectorAll('input[name="f_'+f.n+'"]').forEach(x=>{if(x.value===o[0]){x.disabled=true;x.checked=false;const l=x.closest('label');if(l&&!l.classList.contains('optoff')){l.classList.add('optoff');const b=document.createElement('span');b.className='offtag';b.textContent=L==='en'?'Not available yet':'غير متاح حاليًا';l.appendChild(b)}}})});
   const left=document.querySelectorAll('input[name="f_'+f.n+'"]:not(:disabled)');if(f.req&&!f.show&&left.length===0)CLOSED=true; /* كل اختيارات حقل إجباري مقفلة = النموذج كله مغلق */
   if(f.type==='radio'&&left.length===1&&!left[0].checked)left[0].checked=true})}catch(e){}
 if(CLOSED){$('wrap').innerHTML='<div class="closed">'+s('closed')+'</div>';document.querySelector('.acts').hidden=true;return}
 update();
 window.__NRQ={V,req,rejected,reasons,fnameOut,buildPdf,ITEMS,FILES,update,sheet,helpHTML};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
