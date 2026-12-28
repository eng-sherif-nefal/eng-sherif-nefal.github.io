/* نماذج نفال «طبق الأصل» — أمر 383 (21-12-2026)
   النموذج الورقي نفسه يظهر كما هو، والخانات تُملأ من القائمة فتظهر فورًا مكانها على الورقة.
   التوقيع بالإصبع في مكانه على النموذج. يوجد بديل: رفع النموذج الورقي موقّعًا كاملًا.
   الإرسال المباشر إلى نفال السحابية بنفس طريق باقي النماذج (السكربت nefal-form). */
(function(){
'use strict';
const DIRU='https://script.google.com/macros/s/AKfycbxwqC36S4Qtwods9MkxVE0jJfRPe5cvHf3CQWaPKagV32-4icB3N0TGiSeS8uVKmOv2lQ/exec',DIRK='nefal-qr-2026';
const REPS=['أحمد سعد','تيسير الدباغ','حازم كرزون','شريف جبر','عامر شهزاد','علي شريف','عمر فتحي','ماجد','محمد سامي','مؤمن عادل','معتز حسين آغا','يوسف الدسوقي'];
const today=()=>{const d=new Date();return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()};
/* المستطيلات بنقاط PDF من أسفل يسار الصفحة: [x1,y1,x2,y2] */
const FORMS={
 execution:{title:'طلب تنفيذ أعمال بالمشاريع',no:'12',tpl:'execution',W:612,H:792,acc:'#0b5d3b',type:'rq-execution',prep:true,upload:true,att:true,attH:'أرفق ما يلزم للتنفيذ: المخططات المعتمدة (PDF أو DWG أو DXF)، جدول الكميات (Excel)، صور الموقع، أو أي مستند آخر',
  intro:'هذا هو نموذج «مذكرة داخلية — طلب تنفيذ أعمال بالمشاريع» نفسه. املأ خانات قسم المبيعات ووقّع في مكان توقيعك. إذا كانت الأعمال تشمل تركيب مواسير أو داكت أو وحدات داخلية ولم يوقّع قسم الدراسات، يمر الطلب على م. أحمد سعد ليوقّع، ثم يصل إلى م. شريف للاعتماد. بعد الاعتماد تصل نسخة إلى أ. ماجد وإليك وإلى معد الطلب وإلى الإدارة المالية.',
  name:v=>['طلب تنفيذ أعمال',v.client,v.contract,v.rep_name].filter(Boolean).join(' - '),
  rep:v=>v.rep_name,
  secs:[
   {h:'بيانات العميل',f:[
    {n:'date',l:'التاريخ',def:today,r:[455,658,555,682]},
    {n:'client',l:'اسم العميل',req:1,r:[346,628,512,649]},
    {n:'callno',l:'رقم الاتصال',r:[102,627,273,648]},
    {n:'eng',l:'اسم المهندس المشرف',r:[345,603,462,626]},
    {n:'contract',l:'رقم العقد',req:1,r:[192,604,273,625]},
    {n:'cdate',l:'تاريخ العقد',r:[10,603,113,627]},
    {n:'works',l:'الأعمال المطلوب تنفيذها',type:'multi',req:1,opts:['توريد وحدات','تركيب مواسير (نحاس)','تركيب داكت','تركيب وحدات داخلية','تركيب وحدات خارجية','تشغيل','أخرى'],hint:'تُكتب في بداية «الغرض من الطلب». تركيب المواسير أو الداكت أو الوحدات الداخلية يمر على م. أحمد سعد إذا لم يوقّع قسم الدراسات.'},
    {n:'purpose',l:'الغرض من الطلب (تفاصيل)',r:[11,584,462,602],compose:v=>[v.works&&v.works.length?v.works.join('، '):'',v.purpose].filter(Boolean).join(' — ')}
   ]},
   {h:'قسم المبيعات',f:[
    {n:'pay_now',l:'نسبة السداد الحالية',hint:'مثال: 30%',r:[467,472,555,487]},
    {n:'pay_due',l:'نسبة السداد المستحقة',r:[326,473,406,488]},
    {n:'s_notes',l:'ملاحظات وتعليقات المندوب (اختياري)',hint:'اكتب أي تعليق تريده، ويُكتب في خانة «ملاحظات» تحت قسم المبيعات على النموذج.',type:'area',r:[278,434,524,469]},
    {n:'rep_name',l:'اسم المندوب',req:1,type:'rep',r:[450,413,525,429]},
    {n:'s_sign',l:'توقيع المندوب',type:'sign',req:1,r:[362,409,428,439]},
    {n:'s_date',l:'تاريخ توقيع المندوب',def:today,r:[277,414,331,430]}
   ]}
  ]},
 callreq:{oneOf:['phone','client_email'],oneOfMsg:'رقم التواصل أو البريد الإلكتروني للعميل',title:'طلب اتصال عميل',no:'14',tpl:'callreq',W:595.276,H:841.89,acc:'#1b5e8a',type:'rq-callreq',prep:false,upload:false,att:true,
  intro:'هذا هو نموذج «طلب اتصال عميل» الخاص بقسم التسويق نفسه. اختر المرسل (أ. علي شريف أو أ. ماجد) وأكمل البيانات ووقّع. «رقم الطلب» يُعطى تلقائيًا من التسلسل الخاص بالمرسل لحظة الإرسال، ولا يُكتب يدويًا. يصل الطلب إلى م. شريف ليوجّهه إلى مسؤول المبيعات، ثم تعود إليك نسخة موقّعة.',
  name:v=>['طلب اتصال',v._no,v.contact_name,v.sender].filter(Boolean).join(' - '),
  rep:v=>v.sender,
  secs:[
   {h:'المرسل والرقم',f:[
    {n:'sender',l:'المرسل',type:'radio',req:1,opts:['علي شريف','ماجد'],hint:'تسلسل علي شريف يبدأ من 1022، وتسلسل ماجد يبدأ من 1560.'},
    {n:'_no',l:'رقم الطلب',type:'auto',r:[389,695,440,708]},
    {n:'urgent',l:'عاجل',type:'check',r:[557,696,567,706]}
   ]},
   {h:'بيانات العميل',f:[
    {n:'contact_name',l:'اسم العميل / المشروع',req:1,r:[168,625,566,643]},
    {n:'contact_date',l:'تاريخ الاتصال',def:today,r:[29,625,152,643]},
    {n:'company_engineer',l:'الشركة / مهندس المشروع',r:[301,587,566,605]},
    {n:'phone',l:'رقم تواصل العميل',type:'tel',r:[29,587,285,605],hint:'اكتب رقم التواصل أو البريد الإلكتروني — واحد منهما يكفي، ويمكن كتابة الاثنين.',draw:v=>[v.phone,v.client_email].filter(Boolean).join('   |   ')},
    {n:'client_email',l:'البريد الإلكتروني للعميل',type:'email'}
   ]},
   {h:'بيانات المشروع',f:[
    {n:'location',l:'موقع المشروع',r:[254,503,553,518]},
    {n:'construction_stage',l:'مرحلة البناء',r:[409,469,553,483]},
    {n:'project_area',l:'مساحة المشروع (م²)',r:[254,469,398,483]},
    {n:'ptype',l:'نوع المشروع',type:'radio',opts:[['سكني',[544,436,555,446]],['تجاري',[488,436,498,446]],['صناعي',[431,436,442,446]],['أخرى',[368,436,378,446]]]},
    {n:'ptype_o',l:'نوع المشروع (أخرى)',r:[254,435,307,447],show:v=>v.ptype==='أخرى'},
    {n:'dwg',l:'المخططات',type:'multi',opts:[['معماري',[544,392,555,402]],['تكييف',[489,392,500,402]],['غير متوفرة',[439,392,450,402]]]},
    {n:'boq',l:'جدول الكميات (BOQ)',type:'radio',opts:[['يوجد',[345,392,355,402]],['لا يوجد',[298,392,308,402]]]}
   ]},
   {h:'الأعمال المطلوبة',f:[
    {n:'scope',l:'نطاق الأعمال',type:'radio',light:1,opts:[['توريد وتركيب',[202,514,212,524]],['توريد فقط',[116,514,126,524]],['تركيب فقط',[202,499,212,510]]]},
    {n:'systems',l:'الأنظمة المطلوبة',type:'multi',light:1,opts:[['مخفي',[202,461,212,471]],['مركزي',[116,461,126,471]],['تهوية',[202,447,212,457]],['VRF / VRV',[116,447,126,457]],['مياه مبردة',[202,432,212,443]],['Air2O',[116,432,126,443]],['MEP',[202,419,212,429]],['كهرباء',[116,419,126,429]],['حريق',[202,405,212,415]],['صحي',[116,405,126,415]],['غير محدد',[202,391,212,401]]]},
    {n:'notes',l:'ملاحظات الطلب',type:'area',r:[40,251,555,338]}
   ]},
   {h:'المسؤول عن الطلب',f:[
    {n:'assigned_to',l:'المسؤول عن الطلب',type:'auto',r:[241,199,566,215],compose:v=>v.sender==='ماجد'?'أ. ماجد':v.sender==='علي شريف'?'أ. علي شريف':''},
    {n:'sig',l:'التوقيع',type:'sign',req:1,r:[30,193,185,228]}
   ]}
  ]},
 services:{title:'نموذج طلب الخدمات (للموظفين)',no:'13',tpl:'services',W:595.32,H:841.92,acc:'#8a4b00',type:'rq-services',prep:false,upload:true,att:true,attH:'أرفق أي مستند يدعم الطلب: PDF أو Word أو Excel أو صور',
  intro:'هذا هو «نموذج طلب الخدمات الإلكتروني (للموظفين)» نفسه — إجازة أو سلفة أو بدل سكن أو مباشرة عمل. املأ الخانات الخاصة بطلبك ووقّع في خانة «توقيع طالب الخدمة». يصل الطلب إلى م. شريف، وبعد اعتماده يُوقَّع في خانة «توقيع مدير الإدارة» وتصل نسخة إلى أ. ماجد وإليك.',
  name:v=>['طلب خدمات',(v.kind||[]).join(' و '),v.name].filter(Boolean).join(' - '),
  rep:v=>v.name,
  secs:[
   {h:'بيانات الموظف',f:[
    {n:'name',l:'الاسم',req:1,type:'rep',r:[23,716,338,752]},
    {n:'job',l:'الوظيفة',r:[23,676,337,712]},
    {n:'empno',l:'الرقم الوظيفي',r:[23,635,338,670]}
   ]},
   {h:'نوع الخدمة',f:[
    {n:'kind',l:'نوع الخدمة',type:'multi',req:1,opts:[['اجازه',[288,566,306,584]],['سلفه',[202,566,220,584]],['بدل سكن',[120,566,138,584]],['مباشرة عمل',[231,542,249,560]]]},
    {n:'leave_days',l:'مدة الإجازة',r:[24,593,338,629],show:v=>(v.kind||[]).includes('اجازه')},
    {n:'leave_from',l:'تاريخ بداية الإجازة',r:[177,491,336,527],show:v=>(v.kind||[]).includes('اجازه')},
    {n:'back',l:'تاريخ المباشرة',r:[178,449,336,485],show:v=>(v.kind||[]).includes('اجازه')||(v.kind||[]).includes('مباشرة عمل')},
    {n:'adv',l:'مبلغ السلفة',hint:'بالريال',r:[23,408,339,445],show:v=>(v.kind||[]).includes('سلفه')},
    {n:'ded',l:'مبلغ الاستقطاع (الشهري)',r:[24,367,337,405],show:v=>(v.kind||[]).includes('سلفه')},
    {n:'house',l:'مدة بدل السكن',type:'radio',opts:[['ستة اشهر',[256,339,274,357]],['سنة',[135,339,153,357]]],show:v=>(v.kind||[]).includes('بدل سكن')},
    {n:'travel',l:'وجهة السفر',r:[23,286,338,321],show:v=>(v.kind||[]).includes('اجازه')},
    {n:'hometel',l:'رقم الاتصال في بلد الإقامة',r:[22,238,337,277],show:v=>(v.kind||[]).includes('اجازه')}
   ]},
   {h:'التوقيع',f:[
    {n:'sig',l:'توقيع طالب الخدمة',type:'sign',req:1,r:[60,198,330,230]},
    {n:'mgr',l:'رأي المدير المباشر (اختياري)',r:[22,156,339,193]}
   ]}
  ]},
 supplies:{title:'طلب تأمين احتياجات',no:'13',tpl:'supplies',W:612,H:792,acc:'#5b3c8a',type:'rq-services',prep:false,upload:true,att:true,attH:'أرفق أي مستند يدعم الطلب: عرض سعر، قائمة أصناف (Excel)، صور، أو أي ملف آخر',upName:'name',
  intro:'هذا هو نموذج «طلب تأمين احتياجات» نفسه. اكتب اسمك والغرض من الطلب والأصناف المطلوبة (حتى 6 أصناف). يصل الطلب إلى م. شريف ليبدي رأيه ويوقّع في خانة «رأي المدير المباشر»، وبعد الاعتماد تصل نسخة إلى أ. ماجد ليرسله إلى الجهة المختصة.',
  name:v=>['طلب تأمين احتياجات',v.name].filter(Boolean).join(' - '),
  rep:v=>v.name,
  secs:[
   {h:'بيانات الطلب',f:[
    {n:'date',l:'التاريخ',def:today,r:[401.3, 694.9, 528.8, 711.4]},
    {n:'name',l:'اسم الموظف صاحب الطلب',req:1,type:'rep',r:[50.3, 620.6, 411.8, 638.6]},
    {n:'purpose',l:'الغرض من الطلب',req:1,type:'area',r:[50.3, 582, 411.8, 615]}
   ]},
   {h:'الأصناف المطلوبة',f:[
    {n:'i1n',l:'الصنف 1 — اسم الصنف',req:1,r:[237.8, 501.4, 536.3, 519.4]},
    {n:'i1u',l:'الصنف 1 — الوحدة',r:[132.8, 501.4, 225, 519.4]},
    {n:'i1q',l:'الصنف 1 — الكمية',req:1,r:[50.3, 501.4, 120, 519.4]},
    {n:'i2n',l:'الصنف 2 — اسم الصنف',r:[237.8, 475.9, 536.3, 493.9],show:v=>!!v.i1n},
    {n:'i2u',l:'الصنف 2 — الوحدة',r:[132.8, 475.9, 225, 493.9],show:v=>!!v.i1n},
    {n:'i2q',l:'الصنف 2 — الكمية',r:[50.3, 475.9, 120, 493.9],show:v=>!!v.i1n},
    {n:'i3n',l:'الصنف 3 — اسم الصنف',r:[237.8, 450.4, 536.3, 468.4],show:v=>!!v.i2n},
    {n:'i3u',l:'الصنف 3 — الوحدة',r:[132.8, 450.4, 225, 468.4],show:v=>!!v.i2n},
    {n:'i3q',l:'الصنف 3 — الكمية',r:[50.3, 450.4, 120, 468.4],show:v=>!!v.i2n},
    {n:'i4n',l:'الصنف 4 — اسم الصنف',r:[237.8, 424.9, 536.3, 442.9],show:v=>!!v.i3n},
    {n:'i4u',l:'الصنف 4 — الوحدة',r:[132.8, 424.9, 225, 442.9],show:v=>!!v.i3n},
    {n:'i4q',l:'الصنف 4 — الكمية',r:[50.3, 424.9, 120, 442.9],show:v=>!!v.i3n},
    {n:'i5n',l:'الصنف 5 — اسم الصنف',r:[237.8, 399.4, 536.3, 417.4],show:v=>!!v.i4n},
    {n:'i5u',l:'الصنف 5 — الوحدة',r:[132.8, 399.4, 225, 417.4],show:v=>!!v.i4n},
    {n:'i5q',l:'الصنف 5 — الكمية',r:[50.3, 399.4, 120, 417.4],show:v=>!!v.i4n},
    {n:'i6n',l:'الصنف 6 — اسم الصنف',r:[237.8, 373.9, 536.3, 391.9],show:v=>!!v.i5n},
    {n:'i6u',l:'الصنف 6 — الوحدة',r:[132.8, 373.9, 225, 391.9],show:v=>!!v.i5n},
    {n:'i6q',l:'الصنف 6 — الكمية',r:[50.3, 373.9, 120, 391.9],show:v=>!!v.i5n}
   ]}
  ]},
 maint:{title:'نموذج طلب صيانة',no:'13',tpl:'maint',W:612,H:792,acc:'#9a2b2b',type:'rq-services',prep:false,upload:true,att:true,attH:'أرفق صور العطل أو أي مستند يوضحه: صور، PDF، أو أي ملف آخر',upName:'name',
  intro:'هذا هو «نموذج طلب صيانة» نفسه، لمكاتب نفال وفروعها. اكتب الفرع واسمك ورقم جوالك ووصف العطل ومكانه، ثم وقّع في خانة «توقيع مقدم الطلب». يصل الطلب إلى م. شريف ليكتب توجيهه ويوقّع، وبعد الاعتماد تصل نسخة إلى أ. ماجد.',
  name:v=>['طلب صيانة',v.branch,v.name].filter(Boolean).join(' - '),
  rep:v=>v.name,
  secs:[
   {h:'بيانات الطلب',f:[
    {n:'urgent',l:'عاجل',type:'check',r:[307.3, 692.3, 319.3, 704.3]},
    {n:'date',l:'تاريخ الطلب',def:today,r:[376.6, 694.9, 504.1, 711.4]},
    {n:'branch',l:'الفرع',req:1,r:[43.5, 618.8, 531, 638.3]},
    {n:'name',l:'اسم مقدم الطلب',req:1,type:'rep',r:[43.5, 587.3, 465.6, 606.8]},
    {n:'mobile',l:'رقم الجوال',type:'tel',r:[275, 555.8, 500, 575.3]}
   ]},
   {h:'العطل',f:[
    {n:'fault',lines:2,l:'وصف العطل',req:1,type:'area',r:[43.5, 498.8, 490.6, 546.8]},
    {n:'place',lines:2,l:'مكان وجود العطل',type:'area',r:[43.5, 441.8, 461.3, 489.8]}
   ]},
   {h:'التوقيع',f:[
    {n:'sig',l:'توقيع مقدم الطلب',type:'sign',req:1,r:[281.7, 399.8, 454.2, 432.8]}
   ]}
  ]},
 support:{title:'نموذج طلب دعم فني',no:'13',tpl:'support',W:612,H:792,acc:'#1f6f6f',type:'rq-services',prep:false,upload:true,att:true,attH:'أرفق لقطة شاشة للمشكلة أو أي ملف يوضحها: صور، PDF، أو أي ملف آخر',upName:'name',
  intro:'هذا هو «نموذج طلب دعم فني» نفسه. اكتب اسمك وقسمك ووصف المشكلة ووقّع. يصل الطلب إلى م. شريف ليعتمده ويوقّع في خانة «توقيع مساعد المدير العام للشؤون الفنية»، وبعد الاعتماد تصل نسخة إلى أ. ماجد ليرسله إلى الجهة المختصة.',
  name:v=>['طلب دعم فني',v.dept,v.name].filter(Boolean).join(' - '),
  rep:v=>v.name,
  secs:[
   {h:'بيانات الطلب',f:[
    {n:'date',l:'التاريخ',def:today,r:[401.3, 694.9, 528.8, 711.4]},
    {n:'name',l:'الاسم',req:1,type:'rep',r:[424.5, 629.3, 524.1, 651]},
    {n:'dept',l:'القسم / الإدارة',r:[50.3, 629.3, 331.3, 651]},
    {n:'problem',l:'المشكلة',req:1,type:'area',r:[50.3, 548.6, 411.8, 623.6]},
    {n:'sig',l:'توقيع مقدم الطلب',type:'sign',req:1,r:[50.3, 508.1, 411.8, 542.6]}
   ]}
  ]}
};
const ID=window.RFORM_ID,F=FORMS[ID];if(!F){document.body.textContent='نموذج غير معروف';return}
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const V={},SIG={};let MODE='form',UPL=[],ATT=[],busy=false,IMG=null;
const ALLF=[];F.secs.forEach(s=>s.f.forEach(f=>ALLF.push(f)));
const DKEY='nefal-replica-'+ID;
function optName(o){return Array.isArray(o)?o[0]:o}
function optRect(o){return Array.isArray(o)?o[1]:null}
function shown(f){return !f.show||f.show(V)}
function val(f){if(f.compose)return f.compose(V);return V[f.n]}
function fieldHTML(f){if(f.type==='auto'&&!f.compose)return '<div class="rf auto"><label>'+esc(f.l)+'</label><div class="autov">يُعطى تلقائيًا عند الإرسال</div></div>';
 if(f.type==='auto')return '';
 const req=f.req?'<b class="req">*</b>':'',hint=f.hint?'<small>'+esc(f.hint)+'</small>':'';
 let h='<div class="rf" id="w_'+f.n+'"><label for="i_'+f.n+'">'+esc(f.l)+' '+req+'</label>'+hint;
 if(f.type==='area')h+='<textarea id="i_'+f.n+'" rows="3"></textarea>';
 else if(f.type==='radio'||f.type==='multi')h+='<div class="opts">'+f.opts.map(o=>{const nm=optName(o);return '<label class="opt"><input type="'+(f.type==='radio'?'radio':'checkbox')+'" name="i_'+f.n+'" value="'+esc(nm)+'"><span>'+esc(nm)+'</span></label>'}).join('')+'</div>';
 else if(f.type==='check')h+='<label class="opt"><input type="checkbox" id="i_'+f.n+'"><span>نعم</span></label>';
 else if(f.type==='sign')h+='<div class="sigw"><canvas class="sigc" id="c_'+f.n+'" width="900" height="300"></canvas><div class="sigb"><button type="button" data-clr="'+f.n+'">🧹 امسح التوقيع</button><span>وقّع بإصبعك داخل المربع — أو ارفع صورة توقيعك</span></div><div class="sigu"><label class="sigup">📎 ارفع صورة توقيعك من جهازك<input type="file" accept="image/*" data-sigup="'+f.n+'" hidden></label><button type="button" class="sigsv" data-sigsv="'+f.n+'" hidden>✍️ استخدم توقيعي المحفوظ على هذا الجهاز</button></div></div>';
 else if(f.type==='rep')h+='<select id="i_'+f.n+'"><option value="">اختر الاسم</option>'+REPS.map(r=>'<option>'+r+'</option>').join('')+'<option value="__o">أخرى</option></select><input id="o_'+f.n+'" type="text" placeholder="اكتب الاسم" hidden>';
 else h+='<input id="i_'+f.n+'" type="'+(f.type==='tel'?'tel':f.type==='email'?'email':'text')+'" inputmode="'+(f.type==='tel'?'tel':f.type==='email'?'email':'text')+'"'+(f.type==='email'?' dir="ltr"':'')+'>';
 return h+'</div>'}
function read(){ALLF.forEach(f=>{if(f.type==='auto'&&!f.compose)return;if(f.type==='radio'){const e=document.querySelector('input[name="i_'+f.n+'"]:checked');V[f.n]=e?e.value:''}
 else if(f.type==='multi'){V[f.n]=[...document.querySelectorAll('input[name="i_'+f.n+'"]:checked')].map(e=>e.value)}
 else if(f.type==='check'){const e=$('i_'+f.n);V[f.n]=!!(e&&e.checked)}
 else if(f.type==='rep'){const s=$('i_'+f.n);if(!s)return;$('o_'+f.n).hidden=s.value!=='__o';V[f.n]=s.value==='__o'?$('o_'+f.n).value.trim():s.value}
 else if(f.type==='sign'){}else{const e=$('i_'+f.n);if(e)V[f.n]=e.value.trim()}});
 if(F.prep){const s=$('i_prep');$('o_prep').hidden=s.value!=='__o';V._prep=s.value==='__o'?$('o_prep').value.trim():s.value}
 ALLF.forEach(f=>{const w=$('w_'+f.n);if(w)w.hidden=!shown(f)})}
function missing(){read();const m=[];if(MODE==='upload'){if(!UPL.length)m.push('ملف النموذج الموقّع');if(F.prep&&!V._prep)m.push('معد الطلب');if(!F.rep(V))m.push('الاسم');return m}
 if(F.prep&&!V._prep)m.push('معد الطلب');
 ALLF.forEach(f=>{if(!f.req||!shown(f))return;if(f.type==='sign'){if(!SIG[f.n])m.push(f.l);return}const v=V[f.n];if(Array.isArray(v)?!v.length:!v)m.push(f.l)});
 const tel=ALLF.find(f=>f.type==='tel');if(tel&&V[tel.n]&&!/^0[0-9]{8,11}$/.test(V[tel.n].replace(/\s/g,'')))m.push('رقم التواصل غير صحيح');
 if(F.oneOf&&!F.oneOf.some(n=>V[n]))m.push(F.oneOfMsg);
 const em=ALLF.find(f=>f.type==='email');if(em&&V[em.n]&&!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(V[em.n]))m.push('البريد الإلكتروني غير صحيح');return m}
/* الرسم على الورقة: نفس الدالة للمعاينة وللـ PDF */
function drawLines(g,txt,r,k,H,n){const x1=r[0]*k,x2=r[2]*k,yT=(H-r[3])*k,h=(r[3]-r[1])*k,w=x2-x1-6*k,lh=h/n;let fs=Math.min(lh*0.58,13*k);g.fillStyle='#0b2a6b';g.direction=/[\u0600-\u06FF]/.test(String(txt))?'rtl':'ltr';g.textAlign='right';g.textBaseline='middle';
 let L;for(;;){g.font='600 '+fs+'px Cairo, Tahoma, sans-serif';const words=String(txt).split(/\s+/);L=[];let cur='';for(const wd of words){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>w&&cur){L.push(cur);cur=wd}else cur=t}if(cur)L.push(cur);if(L.length<=n||fs<6*k)break;fs*=0.9}
 const per=Math.max(1,Math.ceil(L.length/n));for(let i=0;i<n;i++){const ln=L.slice(i*per,(i+1)*per).join(' ');if(ln)g.fillText(ln,x2-3*k,yT+lh*i+lh*0.5,w)}}
function drawText(g,txt,r,k,H,n){if(!txt)return;if(n)return drawLines(g,txt,r,k,H,n);const x1=r[0]*k,x2=r[2]*k,yT=(H-r[3])*k,yB=(H-r[1])*k,w=x2-x1-6*k,h=yB-yT;
 let fs=Math.min(h*0.62,13*k),lines=[String(txt)];g.fillStyle='#0b2a6b';g.direction=/[\u0600-\u06FF]/.test(String(txt))?'rtl':'ltr';g.textAlign='right';g.textBaseline='middle';
 const fit=()=>{g.font='600 '+fs+'px Cairo, Tahoma, sans-serif'};fit();
 if(h>fs*2.4){/* خانة متعددة الأسطر */const words=String(txt).split(/\s+/);const L=[];let cur='';for(const wd of words){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>w&&cur){L.push(cur);cur=wd}else cur=t}if(cur)L.push(cur);
  while(L.length*fs*1.25>h&&fs>5*k){fs*=0.9;fit()}lines=L}
 else{while(g.measureText(lines[0]).width>w&&fs>5*k){fs*=0.92;fit()}}
 const lh=fs*1.25,top=yT+(h-lines.length*lh)/2+lh/2;lines.forEach((ln,i)=>g.fillText(ln,x2-3*k,top+i*lh,w))}
function drawCheck(g,r,k,H,light){const x=(r[0]+r[2])/2*k,y=(H-(r[1]+r[3])/2)*k,s=(r[2]-r[0])*k;g.strokeStyle=light?'#ffffff':'#0b2a6b';g.lineWidth=Math.max(1.6*k,s*0.16);g.lineCap='round';g.beginPath();g.moveTo(x-s*.38,y);g.lineTo(x-s*.08,y+s*.32);g.lineTo(x+s*.42,y-s*.36);g.stroke()}
function drawSign(g,c,r,k,H){const x1=r[0]*k,yT=(H-r[3])*k,w=(r[2]-r[0])*k,h=(r[3]-r[1])*k;const b=trimSig(c);if(!b)return;const s=Math.min(w/b.w,h/b.h);const dw=b.w*s,dh=b.h*s;g.drawImage(c,b.x,b.y,b.w,b.h,x1+(w-dw)/2,yT+(h-dh)/2,dw,dh)}
function trimSig(c){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2){if(d[(y*c.width+x)*4+3]>20){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}if(x1<0)return null;return {x:Math.max(0,x0-6),y:Math.max(0,y0-6),w:Math.min(c.width,x1+8)-Math.max(0,x0-6),h:Math.min(c.height,y1+8)-Math.max(0,y0-6)}}
function paint(g,k,withBg){const H=F.H;if(withBg&&IMG)g.drawImage(IMG,0,0,F.W*k,F.H*k);
 ALLF.forEach(f=>{if(!shown(f))return;
  if(f.type==='sign'){if(SIG[f.n])drawSign(g,$('c_'+f.n),f.r,k,H);return}
  if(f.type==='radio'||f.type==='multi'){const v=V[f.n];f.opts.forEach(o=>{const rr=optRect(o);if(!rr)return;const on=f.type==='radio'?v===optName(o):(v||[]).includes(optName(o));if(on)drawCheck(g,rr,k,H,f.light)});return}
  if(f.type==='check'){if(V[f.n])drawCheck(g,f.r,k,H);return}
  if(!f.r)return;const v=f.draw?f.draw(V):f.type==='auto'&&!f.compose?(V[f.n]||''):val(f);drawText(g,v,f.r,k,H,f.lines)})}
function preview(){read();const c=$('pv'),k=c.width/F.W;const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);paint(g,k,true);
 const m=missing();$('st').innerHTML=m.length?'⛔ ناقص: '+esc(m.slice(0,4).join('، '))+(m.length>4?' و'+(m.length-4)+' غيرها':''):'✓ النموذج مكتمل وجاهز للإرسال';$('st').className=m.length?'st bad':'st ok';$('send').disabled=!!m.length||busy;save()}
function sigPad(n){const c=$('c_'+n),g=c.getContext('2d');let dn=false,last=null;g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#0b1f6b';
 const pt=e=>{const b=c.getBoundingClientRect();return [(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height]};
 c.addEventListener('pointerdown',e=>{dn=true;last=pt(e);c.setPointerCapture(e.pointerId);e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!dn)return;const p=pt(e);g.beginPath();g.moveTo(last[0],last[1]);g.lineTo(p[0],p[1]);g.stroke();last=p;SIG[n]=true;e.preventDefault()});
 const up=()=>{if(dn){dn=false;preview()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 c.style.touchAction='none'}
function save(){try{const d={};ALLF.forEach(f=>{if(f.type!=='sign')d[f.n]=V[f.n]});d._prep=V._prep;localStorage.setItem(DKEY,JSON.stringify(d))}catch(e){}}
function restore(){let d;try{d=JSON.parse(localStorage.getItem(DKEY)||'null')}catch(e){}if(!d)return;
 ALLF.forEach(f=>{const v=d[f.n];if(v==null||f.def)return;if(f.type==='radio'){const e=document.querySelector('input[name="i_'+f.n+'"][value="'+CSS.escape(v)+'"]');if(e)e.checked=true}
  else if(f.type==='multi'){(v||[]).forEach(x=>{const e=document.querySelector('input[name="i_'+f.n+'"][value="'+CSS.escape(x)+'"]');if(e)e.checked=true})}
  else if(f.type==='check'){const e=$('i_'+f.n);if(e)e.checked=!!v}
  else if(f.type==='rep'){const s=$('i_'+f.n);if(REPS.includes(v))s.value=v;else if(v){s.value='__o';$('o_'+f.n).value=v}}
  else{const e=$('i_'+f.n);if(e)e.value=v}});
 if(F.prep&&d._prep){const s=$('i_prep');if(REPS.includes(d._prep))s.value=d._prep;else{s.value='__o';$('o_prep').value=d._prep}}}
function ldS(u){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
async function pdfBytes(){if(!window.PDFLib)await ldS('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');const {PDFDocument}=PDFLib;
 if(MODE==='upload'){const out=await PDFDocument.create();for(const f of UPL){const buf=await f.arrayBuffer();
   if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){const src=await PDFDocument.load(buf,{ignoreEncryption:true});(await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p))}
   else{const im=await createImageBitmap(f);const k=Math.min(1,2600/Math.max(im.width,im.height));const cc=document.createElement('canvas');cc.width=Math.round(im.width*k);cc.height=Math.round(im.height*k);const g=cc.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cc.width,cc.height);g.drawImage(im,0,0,cc.width,cc.height);
    const jpg=await out.embedJpg(await (await fetch(cc.toDataURL('image/jpeg',.85))).arrayBuffer());const pw=595,ph=pw*cc.height/cc.width;const p=out.addPage([pw,ph]);p.drawImage(jpg,{x:0,y:0,width:pw,height:ph})}}
  out.setSubject('nefal-replica:'+ID+':upload');return await out.save()}
 const tb=await (await fetch('tpl/'+F.tpl+'.pdf?v=3')).arrayBuffer();const doc=await PDFDocument.load(tb);const pg=doc.getPage(0);
 const k=3,c=document.createElement('canvas');c.width=Math.round(F.W*k);c.height=Math.round(F.H*k);paint(c.getContext('2d'),k,false);
 const png=await doc.embedPng(await (await fetch(c.toDataURL('image/png'))).arrayBuffer());pg.drawImage(png,{x:0,y:0,width:F.W,height:F.H});
 doc.setSubject('nefal-replica:'+ID+':v1');doc.setKeywords([JSON.stringify({form:ID,v:1})]);doc.setTitle(F.name(V));return await doc.save()}
function b64f(file){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=no;r.readAsDataURL(file)})}
function b64(u8){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(new Blob([u8],{type:'application/pdf'}))})}
async function api(o){const r=await fetch(DIRU,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)});return r.json()}
const fname=()=>String(F.name(V)||F.title).replace(/[\\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim()+'.pdf';
async function send(){if(busy)return;const m=missing();if(m.length){preview();return}busy=true;const b=$('send'),msg=$('msg');b.disabled=true;b.textContent='⏳ جاري الإرسال…';msg.textContent='';
 try{if(ID==='callreq'&&MODE==='form'){const j=await api({act:'rqno',key:DIRK,series:V.sender==='ماجد'?'majed':'ali',by:V.sender});if(!j||!j.ok||!j.no)throw new Error('تعذّر الحصول على رقم الطلب'+(j&&j.err?' ('+j.err+')':''));V._no=String(j.no);preview()}
  const bytes=await pdfBytes();if(bytes.length>24e6)throw new Error('حجم الملف كبير — قلّل حجم الملفات');
  const att=[];if(F.att){for(const f of ATT){att.push({name:f.name,mime:f.type||'application/octet-stream',b64:await b64f(f)})}
   const lk=(($('a_lnk')||{}).value||'').trim();if(lk){const txt='روابط ملفات مرفقة مع الطلب: '+fname().replace(/\.pdf$/,'')+'\r\n\r\n'+lk+'\r\n';att.push({name:'روابط الملفات المرفقة.txt',mime:'text/plain',b64:await b64f(new Blob([txt],{type:'text/plain;charset=utf-8'}))})}}
  const j=await api(Object.assign({key:DIRK,name:fname(),prep:F.prep?V._prep:'',rep:F.rep(V)||'',type:F.type,pdf:await b64(bytes)},att.length?{att}:{}));
  if(!j||!j.ok)throw new Error((j&&j.err)||'send');
  if(att.length&&j.att!==att.length)throw new Error('وصل النموذج لكن المرفقات لم تكتمل ('+(j.att<0?'خطأ في الحفظ':(j.att||0)+' من '+att.length)+') — أبلغ م. شريف');
  msg.innerHTML='✓ أُرسل الطلب ووصل إلى الإدارة'+(V._no?' — رقم الطلب <b>'+esc(V._no)+'</b>':'')+(ATT.length?' — ومعه '+ATT.length+' مرفق':'')+((($('a_lnk')||{}).value||'').trim()?' + روابط الملفات':'')+'. سيصلك الرد على لوحتك.';b.textContent='✓ تم الإرسال';
  try{localStorage.removeItem(DKEY)}catch(e){}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));a.download=fname();$('dl').href=a.href;$('dl').download=a.download;$('dl').hidden=false}catch(e){}
 }catch(e){msg.textContent='⛔ لم يُرسل: '+(e.message||e)+' — حاول مرة أخرى';b.disabled=false;b.textContent='📤 إرسال الطلب'}finally{busy=false}}
async function savePdf(){const m=missing();if(m.length){preview();return}try{const bytes=await pdfBytes();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));a.download=fname();a.click()}catch(e){$('msg').textContent='⛔ '+(e.message||e)}}
function render(){document.title=F.title+' — نفال';document.documentElement.style.setProperty('--acc',F.acc);
 const prep=F.prep?'<div class="rf"><label for="i_prep">معد الطلب <b class="req">*</b></label><small>من جهّز هذا الطلب؟ تصله النتيجة أولًا للمراجعة ثم تصل إلى المندوب. بيان داخلي لا يُكتب في النموذج.</small><select id="i_prep"><option value="">اختر الاسم</option>'+REPS.map(r=>'<option>'+r+'</option>').join('')+'<option value="__o">أخرى</option></select><input id="o_prep" type="text" placeholder="اكتب الاسم" hidden></div>':'';
 document.body.innerHTML='<header class="hd"><a href="../forms/" class="back">⬅️ كل النماذج</a><h1>'+esc(F.title)+'</h1><p>'+esc(F.intro)+'</p></header>'+
 '<main class="wrap">'+(F.upload?'<div class="mode"><button type="button" id="mForm" class="on">✍️ أملأ النموذج هنا</button><button type="button" id="mUp">📎 أرفع النموذج الورقي موقّعًا</button></div>':'')+
 '<div class="cols"><section class="fill" id="fill">'+(prep?'<div class="sec"><h2>معد الطلب</h2>'+prep+'</div>':'')+F.secs.map(s=>'<div class="sec"><h2>'+esc(s.h)+'</h2>'+s.f.map(fieldHTML).join('')+'</div>').join('')+(F.att?'<div class="sec" id="attsec"><h2>📎 المستندات المرفقة مع الطلب</h2><p class="atth">'+esc(F.attH||'أرفق ما وصلك من العميل: مخططات DWG، ملفات PDF، جداول إكسل، ملفات مضغوطة (ZIP أو RAR)، صور، أو أي ملف آخر')+'. تصل الملفات كما هي مع الطلب في مجلد واحد. الحد الأقصى 30 ملفًا و35 ميجابايت في المجموع. (اختياري)</p><label class="upb">📎 اختر الملفات<input id="a_f" type="file" multiple hidden></label><ul id="a_l" class="ul"></ul><div id="a_s" class="atts"></div><div class="rf"><label for="a_lnk">🔗 رابط ملفات على Google Drive أو غيره (اختياري)</label><small>للملفات الكبيرة التي تتجاوز الحد، أو إن كانت المخططات على درايف. يمكن كتابة أكثر من رابط، كل رابط في سطر.</small><textarea id="a_lnk" rows="3" dir="ltr" placeholder="https://drive.google.com/..."></textarea></div></div>':'')+'</section>'+
 '<section class="upl" id="upl" hidden><div class="sec"><h2>رفع النموذج الورقي</h2><p>صوّر النموذج الورقي بعد تعبئته وتوقيعه، أو ارفعه PDF. تُضم كل الصور في ملف واحد.</p>'+(F.prep?'<div class="rf"><label>معد الطلب <b class="req">*</b></label><select id="u_prep"><option value="">اختر الاسم</option>'+REPS.map(r=>'<option>'+r+'</option>').join('')+'</select></div>':'')+'<div class="rf"><label>الاسم (صاحب الطلب) <b class="req">*</b></label><select id="u_rep"><option value="">اختر الاسم</option>'+REPS.map(r=>'<option>'+r+'</option>').join('')+'</select></div><div class="rf"><label>اسم العميل أو المشروع</label><input id="u_cl" type="text"></div><label class="upb">📎 اختر الملفات<input id="u_f" type="file" multiple accept="application/pdf,image/*" hidden></label><ul id="u_l"></ul></div></section>'+
 '<section class="pvw"><div class="pvh">النموذج كما سيصل <span>(يتحدّث وأنت تكتب)</span></div><canvas id="pv" width="'+Math.round(F.W*2)+'" height="'+Math.round(F.H*2)+'"></canvas></section></div>'+
 '<div class="bar"><div id="st" class="st"></div><button type="button" id="send" class="send">📤 إرسال الطلب</button><button type="button" id="pdf" class="pdfb">💾 حفظ PDF</button><a id="dl" class="pdfb" hidden>💾 نسخة الطلب المرسل</a><div id="msg" class="msg"></div></div></main>'}
function wire(){document.addEventListener('input',preview);document.addEventListener('change',preview);
 ALLF.filter(f=>f.type==='sign').forEach(f=>sigPad(f.n));
 const SIGK='nefal-my-signature';
function sigLoad(n,src,remember){const im=new Image();im.onload=()=>{const cv=$('c_'+n),g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);
 const k=Math.min((cv.width-20)/im.width,(cv.height-20)/im.height);const w=im.width*k,h=im.height*k;g.drawImage(im,(cv.width-w)/2,(cv.height-h)/2,w,h);
 const id=g.getImageData(0,0,cv.width,cv.height),d=id.data;let ink=0;for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]+d[i+2])/3;if(d[i+3]<20||l>205){d[i+3]=0}else{ink++;if(l>150)d[i+3]=Math.round(d[i+3]*(205-l)/55)}}g.putImageData(id,0,0);
 if(ink<30){g.clearRect(0,0,cv.width,cv.height);SIG[n]=false;alert('لم يظهر توقيع واضح في الصورة — صوّر التوقيع بقلم غامق على ورقة بيضاء، أو وقّع بإصبعك داخل المربع');preview();return}
 SIG[n]=true;if(remember){try{localStorage.setItem(SIGK,cv.toDataURL('image/png'))}catch(e){}}sigSaved();preview()};im.onerror=()=>alert('تعذّر فتح الصورة — جرّب صورة JPG أو PNG');im.src=src}
function sigSaved(){let has=false;try{has=!!localStorage.getItem(SIGK)}catch(e){}document.querySelectorAll('[data-sigsv]').forEach(b=>b.hidden=!has)}
document.addEventListener('change',e=>{const inp=e.target.closest('[data-sigup]');if(!inp||!inp.files||!inp.files[0])return;const n=inp.dataset.sigup,f=inp.files[0];inp.value='';
 if(!/^image\//.test(f.type)&&!/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)){alert('ارفع صورة التوقيع (JPG أو PNG)');return}
 const rd=new FileReader();rd.onload=()=>{const keep=confirm('حفظ توقيعك على هذا الجهاز لاستخدامه في الطلبات القادمة بضغطة واحدة؟');sigLoad(n,rd.result,keep)};rd.readAsDataURL(f)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-sigsv]');if(!b)return;let src='';try{src=localStorage.getItem(SIGK)||''}catch(x){}if(src)sigLoad(b.dataset.sigsv,src,false)});
setTimeout(sigSaved,0);
document.addEventListener('click',e=>{const c=e.target.closest('[data-clr]');if(c){const n=c.dataset.clr,cv=$('c_'+n);cv.getContext('2d').clearRect(0,0,cv.width,cv.height);SIG[n]=false;preview()}});
 if(F.att){const mb=n=>(n/1048576).toFixed(1);const tot=()=>ATT.reduce((a,f)=>a+f.size,0);
  const drawA=()=>{$('a_l').innerHTML=ATT.map((f,i)=>'<li>✓ '+esc(f.name)+' <small>('+mb(f.size)+' MB)</small> <button type="button" data-ad="'+i+'">إزالة</button></li>').join('');$('a_s').textContent=ATT.length?('عدد المرفقات: '+ATT.length+' — الحجم: '+mb(tot())+' ميجابايت'):''};
  $('a_f').addEventListener('change',e=>{for(const f of e.target.files){if(ATT.length>=30){alert('الحد الأقصى 30 ملفًا');break}if(tot()+f.size>35*1048576){alert('الملف «'+f.name+'» يتجاوز الحد المسموح (35 ميجابايت في المجموع) — قلّل الحجم أو اضغط الملفات');continue}if(!ATT.some(x=>x.name===f.name&&x.size===f.size))ATT.push(f)}e.target.value='';drawA()});
  $('a_l').addEventListener('click',e=>{const b=e.target.closest('[data-ad]');if(b){ATT.splice(+b.dataset.ad,1);drawA()}})}
 $('send').addEventListener('click',send);$('pdf').addEventListener('click',savePdf);
 if(F.upload){const sw=m=>{MODE=m;$('mForm').classList.toggle('on',m==='form');$('mUp').classList.toggle('on',m==='upload');$('fill').hidden=m!=='form';$('upl').hidden=m!=='upload';if(F.att&&$('attsec'))(m==='upload'?$('upl'):$('fill')).appendChild($('attsec'));document.querySelector('.pvw').hidden=m!=='form';preview()};
  $('mForm').addEventListener('click',()=>sw('form'));$('mUp').addEventListener('click',()=>sw('upload'));
  $('u_f').addEventListener('change',e=>{UPL=UPL.concat([...e.target.files]);e.target.value='';$('u_l').innerHTML=UPL.map((f,i)=>'<li>✓ '+esc(f.name)+' <button type="button" data-ud="'+i+'">إزالة</button></li>').join('');preview()});
  $('u_l').addEventListener('click',e=>{const b=e.target.closest('[data-ud]');if(b){UPL.splice(+b.dataset.ud,1);$('u_l').innerHTML=UPL.map((f,i)=>'<li>✓ '+esc(f.name)+' <button type="button" data-ud="'+i+'">إزالة</button></li>').join('');preview()}});
  ['u_prep','u_rep','u_cl'].forEach(i=>{const e=$(i);if(e)e.addEventListener('change',()=>{if(i==='u_prep')V._prep=e.value;})})}}
/* في وضع الرفع: الاسم ومعد الطلب من خانات الرفع */
const _rd=read;read=function(){_rd();if(MODE==='upload'){V._prep=($('u_prep')||{}).value||'';const r=($('u_rep')||{}).value||'';const cl=($('u_cl')||{}).value||'';
 if(ID==='execution'){V.rep_name=r;V.client=cl}else if(ID==='services'){V.name=r}else if(F.upName){V[F.upName]=r}}};
async function boot(){render();
 ALLF.forEach(f=>{if(f.def&&$('i_'+f.n))$('i_'+f.n).value=f.def()});restore();wire();
 IMG=new Image();IMG.onload=()=>preview();IMG.src='tpl/'+F.tpl+'.jpg?v=3';
 try{await document.fonts.load('600 20px Cairo')}catch(e){}preview()}
boot();
})();
