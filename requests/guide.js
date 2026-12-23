/* «شرح البنود» — بيتولّد من تعريف النموذج نفسه (specs.js)، فالشرح والشروط دايمًا مطابقين للنموذج.
   بيستخدمه النموذج (زرار «📖 شرح البنود») وصفحة النماذج المجمعة. */
(function(){
const G={
 rep:{ar:'مسؤول المبيعات',en:'Sales representative'},repN:{ar:'اسم مسؤول المبيعات',en:'Sales rep name'},
 repHelp:{ar:'اسمك أنت — يُكتب على الطلب ويعود إليك الرد عليه.',en:'Your own name — it is written on the request and the reply comes back to you.'},
 flow:{ar:'<b>كيف يسير الطلب؟</b> تملأ الطلب ← يصل إلى الإدارة ← يعتمده م. شريف فتحي أو يرفضه ← يُصدَّر المعتمد إلى أ. ماجد (أرشيف نفال) في قسم «%s». ويُعاد المرفوض إليك مع سبب الرفض.',en:'<b>How the request moves:</b> you fill it in → it reaches management → Eng. Sherif Fathi approves or rejects → approved requests are filed with Mr. Majed (Nefal archive) under «%s». A rejected one comes back to you with the reason.'},
 req:{ar:'إجباري',en:'Required'},opt:{ar:'اختياري',en:'Optional'},cnd:{ar:'إجباري بشرط',en:'Required if…'},shw:{ar:'يظهر بشرط',en:'Shown if…'},
 rules:{ar:'يُرفض الطلب إذا:',en:'The request is rejected if:'},
 r1:{ar:'أي حقل إلزامي * فارغ — بما فيها الحقول التي تصبح إلزامية بشرط عند تحقق شرطها.',en:'Any required field * is empty — including conditional fields once their condition is met.'},
 r2:{ar:'رقم جوال أو بريد إلكتروني مكتوب بشكل خاطئ.',en:'A mobile number or e-mail is written wrongly.'},
 r3:{ar:'لا يُنشأ PDF للطلب المرفوض ولا يُرسل — تظهر لك أسباب الرفض لتستكملها أولًا.',en:'A rejected request makes no PDF and cannot be sent — you see the reasons and complete them first.'},
 files:{ar:'أي ملف ترفعه (PDF أو صورة) يُدمج كصفحات داخل ملف الـPDF الخاص بالطلب نفسه. وأي نوع آخر يُحفظ داخل الـPDF كملف مرفق.',en:'Any uploaded PDF or image is merged as pages into the same request PDF. Other file types are kept inside the PDF as attachments.'},
 show:{ar:'يظهر إذا ',en:'Shown if '},showR:{ar:'يظهر ويصبح إلزاميًا إذا ',en:'Shown and required if '},reqIf:{ar:'إلزامي إذا ',en:'Required if '},
 cin:{ar:'اخترت %v في «%l»',en:'you choose %v in «%l»'},chas:{ar:'حدّدت %v في «%l»',en:'you tick %v in «%l»'},cnhas:{ar:'لم تحدّد %v في «%l»',en:'you do not tick %v in «%l»'},or:{ar:' أو ',en:' or '},and:{ar:' و',en:' and '},
 tel:{ar:'يجب أن يتكون رقم الجوال من 10 أرقام ويبدأ بـ 05 أو 01',en:'Mobile must be 10 digits starting with 05 or 01'},mail:{ar:'البريد الإلكتروني بحروف إنجليزية ويحتوي على @',en:'E-mail must be English letters and contain @'},
 cols:{ar:'أعمدة كل بند: ',en:'Columns of each row: '}
};
function NGUIDE(F,L,opts){opts=opts||{};
 const t=o=>o==null?'':(typeof o==='string'?o:(o[L]||o.ar||'')),g=k=>t(G[k]);
 const esc=x=>String(x==null?'':x).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const FD={};F.secs.forEach(s=>s.f.forEach(f=>FD[f.n]=f));
 const optL=(f,v)=>{const o=(f.opts||[]).find(o=>o[0]===v);return o?(L==='en'?o[1]:o[0]):v};
 function cond(c,mode){const p=[];let x=c;while(x){const f=FD[x.f],lb=f?t(f.l):x.f,vs=(x.in||x.has||x.nhas||[]).map(v=>'«'+(f?optL(f,v):v)+'»').join(g('or'));p.push((x.nhas?g('cnhas'):x.has?g('chas'):g('cin')).replace('%v',vs).replace('%l',lb));x=x.and}
  return g(mode)+p.join(g('and'))}
 let h='';
 if(!opts.short)h+='<div class="hp-ab"><b>'+esc(F.icon+' '+t(F.title))+'</b><br>'+esc(t(F.about))+'</div><p class="flow">'+g('flow').replace('%s',esc(t(F.majed)))+'</p>';
 h+='<div class="hp-legend"><span class="tg r">'+g('req')+'</span><span class="tg c">'+g('cnd')+'</span><span class="tg o">'+g('opt')+'</span></div>'+
 '<div class="hp-rules"><h3>'+g('rules')+'</h3><ul><li>'+g('r1')+'</li><li>'+g('r2')+'</li>'+(F.rules||[]).map(r=>'<li><b>'+esc(t(r.reason))+'</b></li>').join('')+'<li>'+g('r3')+'</li></ul></div>'+
 '<div class="hp-s"><h3>'+g('rep')+'</h3><div class="hp-f"><b>'+g('repN')+' <span class="tg r">'+g('req')+'</span></b><p>'+g('repHelp')+'</p></div></div>';
 F.secs.forEach(sc=>{h+='<div class="hp-s"><h3>'+esc(t(sc.sec))+'</h3>'+sc.f.filter(f=>f.type!=='info').map(f=>{
  const tag=f.req&&!f.show?'r|req':(f.req&&f.show)||f.reqIf?'c|cnd':f.show?'o|shw':'o|opt',[tc,tk]=tag.split('|');
  const cs=[];if(f.show)cs.push(cond(f.show,f.req?'showR':'show'));if(f.reqIf)cs.push(cond(f.reqIf,'reqIf'));if(f.cond)cs.push(t(f.cond));
  if(f.type==='tel')cs.push(g('tel'));if(f.type==='email')cs.push(g('mail'));
  const cols=f.type==='items'?'<p>'+g('cols')+f.cols.map(c=>esc(t(c.l))+(c.req?' *':'')).join(' · ')+'</p>':'';
  return '<div class="hp-f"><b>'+esc(t(f.l))+' <span class="tg '+tc+'">'+g(tk)+'</span></b>'+(f.help?'<p>'+esc(t(f.help))+'</p>':(f.hint?'<p>'+esc(t(f.hint))+'</p>':''))+cols+cs.map(c=>'<div class="hp-c">'+esc(c)+'</div>').join('')+'</div>'}).join('')+'</div>'});
 return h+'<p class="ftip">'+g('files')+'</p>'}
window.NGUIDE=NGUIDE;
})();
