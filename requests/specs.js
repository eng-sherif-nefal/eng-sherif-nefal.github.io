/* نماذج طلبات نفال — تعريف الـ8 نماذج (كل نموذج = قسم في بطاقة أ. ماجد)
   أي تعديل هنا يظهر في النموذج نفسه وفي «شرح البنود» وفي صفحة النماذج المجمعة مرة واحدة.
   show = الخانة تظهر بس لما الشرط يتحقق (وتبقى إجبارية لو عليها req)
   reqIf = الخانة ظاهرة دايمًا بس تبقى إجبارية لما الشرط يتحقق */
(function(){
const T=(ar,en)=>({ar,en});
const YN=[['نعم','Yes'],['لا','No']];
const VAT=[['شامل الضريبة','Including VAT'],['بدون الضريبة','Excluding VAT']];
const UNITS=[['عدد','Nos'],['متر طولي','Linear m'],['متر مربع','m²'],['طن تبريد','TR'],['مقطوعية','Lump sum'],['كجم','kg'],['لفة','Roll'],['أخرى','Other']];
/* خانات متكررة */
const CONTRACT_NO=(req)=>({n:'k_no',type:'text',ltr:1,req:req?1:0,l:T('رقم العقد','Contract No.'),hint:T('رقم عقد نفال — مثال: 26106','Nefal contract number — e.g. 26106'),help:T('رقم العقد اللي الطلب ده تبعه. بيه بنربط الطلب بالعقد في «العقود الجارية» وبنحطه في نفس ملف المشروع عند ماجد.','The contract this request belongs to. It links the request to the contract in «Running Contracts» and files it with the project at Majed.')});
const CLIENT=()=>({n:'c_name',type:'text',req:1,l:T('اسم العميل','Client name'),hint:T('زي ما هو مكتوب في العقد أو السجل التجاري','As written in the contract or commercial register'),help:T('اسم العميل بالظبط زي العقد أو السجل — عشان الطلب يتسجّل على العميل الصح.','The exact client name as in the contract/CR, so the request is filed under the right client.')});
const PROJECT=()=>({n:'p_name',type:'text',req:1,l:T('اسم المشروع','Project name'),help:T('اسم المشروع زي ما هو مكتوب في العقد أو العرض — من غير اختصار أو تفسير.','Project name exactly as in the contract or quotation — no abbreviations.')});
const NOTES=()=>({sec:T('ملاحظات','Notes'),f:[{n:'n_note',type:'textarea',l:T('أي حاجة لازم الإدارة تعرفها','Anything management should know'),help:T('اختياري. اكتب أي معلومة مش ليها خانة في النموذج.','Optional. Anything that has no field of its own.')}]});

const F={};

/* ===== 05) الإضافات والتعديلات ===== */
F.variation={id:'variation',no:'05',icon:'➕',acc:'#8a5700',
 title:T('طلب إضافات وتعديلات','Variation Request'),
 short:T('إضافات وتعديلات','Variation'),
 majed:T('الإضافات والتعديلات','Variations'),
 card:T('زيادة أو نقص بنود على عقد شغّال — زي وحدة 5 طن تبقى 4 طن، أو وحدات تتضاف أو تتشال','Items added or removed on a running contract — e.g. a 5 TR unit becomes 4 TR, units added or removed'),
 about:T('النموذج ده لأي تغيير في بنود عقد شغّال: إضافة بنود، حذف بنود، تغيير قدرة أو موديل، أو تغيير كميات — بالزيادة أو بالنقص. التسعير بتاع التعديل بيتعمل عندنا، إنت بس اكتب المطلوب بالظبط وارفع موافقة العميل. لو العميل عايز يغيّر بيانات العقد نفسه (اسم، سجل، مدة) استخدم «نموذج العقود ← تعديل عقد» مش النموذج ده.',
  'Use this form for any change to the items of a running contract: items added, removed, a capacity/model change, or a quantity change — plus or minus. We price the variation; you only describe exactly what is needed and upload the client\'s request/approval. To change the contract\'s own data (name, CR, duration) use «Contracts Form → Amend Contract» instead.'),
 name:['k_no','p_name','c_name'],
 secs:[
  {sec:T('1) بيانات العقد','1) Contract details'),f:[CONTRACT_NO(1),CLIENT(),PROJECT()]},
  {sec:T('2) نوع التعديل','2) Type of change'),f:[
   {n:'v_kind',type:'check',req:1,l:T('نوع التعديل','Type of change'),hint:T('تقدر تختار أكتر من نوع','You can pick more than one'),
    opts:[['إضافة بنود','Add items'],['حذف بنود','Remove items'],['تغيير قدرة أو موديل','Capacity / model change'],['تغيير كميات','Quantity change'],['أخرى','Other']],
    help:T('بيحدد التعديل ده زيادة على العقد ولا نقص ولا الاتنين. بيساعدنا نعرف نسعّر إيه ونخصم إيه.','Tells us whether the change adds to the contract, deducts from it, or both.')},
   {n:'v_kind_o',type:'textarea',req:1,show:{f:'v_kind',has:['أخرى']},l:T('اكتب نوع التعديل','Describe the change'),help:T('اشرح التعديل اللي مش موجود في الاختيارات.','Describe the change that is not in the list.')},
   {n:'v_by',type:'radio',req:1,l:T('مين طالب التعديل؟','Who requested the change?'),opts:[['العميل','Client'],['الاستشاري','Consultant'],['نفال (فني)','Nefal (technical)'],['أخرى','Other']],
    help:T('لو العميل أو الاستشاري هو اللي طالب، لازم ترفع مستند طلبه أو موافقته (تحت).','If the client or consultant asked for it, their request/approval document is required (below).')},
   {n:'v_by_o',type:'text',req:1,show:{f:'v_by',in:['أخرى']},l:T('مين؟','Who?')}
  ]},
  {sec:T('3) البنود المطلوب تعديلها','3) Items to change'),f:[
   {n:'v_items',type:'items',req:1,l:T('البنود','Items'),add:T('➕ إضافة بند','➕ Add item'),
    hint:T('كل بند في صف لوحده. «البند الحالي» = زي ما هو في العقد. «البند الجديد» = المطلوب.','One item per row. «Current item» = as in the contract. «New item» = what is required.'),
    cols:[
     {n:'act',l:T('الإجراء','Action'),type:'select',req:1,opts:[['إضافة','Add'],['حذف','Remove'],['تغيير','Change']]},
     {n:'old',l:T('البند الحالي (زي العقد)','Current item (as in contract)'),w2:1,reqIf:{col:'act',in:['حذف','تغيير']}},
     {n:'new',l:T('البند الجديد / المطلوب','New / required item'),w2:1,reqIf:{col:'act',in:['إضافة','تغيير']}},
     {n:'qty',l:T('الكمية','Qty'),type:'num',req:1},
     {n:'unit',l:T('الوحدة','Unit'),type:'select',opts:UNITS},
     {n:'loc',l:T('المكان (دور / شقة / منطقة)','Location (floor / unit / zone)'),w2:1}],
    help:T('قلب الطلب: كل بند بيتضاف أو بيتشال أو بيتغيّر. مثال تغيير: البند الحالي «وحدة 5 طن» ← البند الجديد «وحدة 4 طن»، الكمية 2.','The core of the request. Change example: current «5 TR unit» → new «4 TR unit», qty 2.'),
    cond:T('«البند الحالي» إجباري لو الإجراء حذف أو تغيير. «البند الجديد» إجباري لو الإجراء إضافة أو تغيير. الكمية إجبارية في كل صف.','«Current item» is required for Remove/Change. «New item» is required for Add/Change. Qty is required on every row.')}
  ]},
  {sec:T('4) المستندات','4) Documents'),f:[
   {n:'v_doc',type:'file',reqIf:{f:'v_by',in:['العميل','الاستشاري']},l:T('مستند طلب أو موافقة العميل / الاستشاري','Client / consultant request or approval'),hint:T('رسالة، إيميل، محضر، أو خطاب موقّع — PDF أو صورة','Message, e-mail, minutes or signed letter — PDF or image'),
    help:T('الإثبات إن العميل هو اللي طالب التعديل أو موافق عليه. من غيره التعديل ما يتسعّرش.','Proof that the client asked for or approved the change. Without it the variation is not priced.')},
   {n:'v_dwg',type:'file',multi:1,l:T('مخطط أو ملف داعم','Supporting drawing / file'),hint:T('اختياري — مخطط معدّل، صور، جدول','Optional — revised drawing, photos, schedule'),help:T('اختياري. أي ملف يوضّح التعديل.','Optional. Anything that explains the change.')}
  ]},
  {sec:T('5) مدة التنفيذ','5) Time impact'),f:[
   {n:'v_time',type:'radio',req:1,l:T('التعديل محتاج مدة إضافية؟','Does the change need extra time?'),opts:YN,help:T('لو التعديل هيأخر التسليم، لازم المدة تتكتب عشان تدخل في العقد.','If the change delays handover, the extra time must be stated so it enters the contract.')},
   {n:'v_days',type:'int',req:1,show:{f:'v_time',in:['نعم']},l:T('المدة الإضافية (يوم)','Extra time (days)')}
  ]},
  NOTES()
 ]};

/* ===== 06) عرض سعر فاتورة ===== */
F.invoice={id:'invoice',no:'06',icon:'🧾',acc:'#0d6b70',
 title:T('طلب عرض سعر فاتورة','Invoice Quotation Request'),
 short:T('عرض سعر فاتورة','Invoice quote'),
 majed:T('عرض سعر فاتورة','Invoice quotations'),
 card:T('وحدات أو أعمال صغيرة بتتسعّر وتطلع على شكل فاتورة — مش عقد','Units or small works priced and issued as an invoice — not a contract'),
 about:T('النموذج ده لما العميل يطلب وحدات أو أعمال أو أي حاجة تتسعّر وتطلع على شكل «فاتورة» مش عقد — زي توريد وحدات، تركيب، أو صيانة. لو الشغل مشروع بمخططات أو جدول كميات استخدم «نموذج طلب عرض سعر» العادي.',
  'Use this form when the client asks for units, works or anything to be priced and issued as an INVOICE, not a contract — e.g. supplying units, installation or maintenance. For a project with drawings or a BOQ use the regular «Quotation Request Form».'),
 name:['p_name','c_name'],
 secs:[
  {sec:T('1) بيانات العميل','1) Client details'),f:[
   CLIENT(),
   {n:'c_type',type:'radio',req:1,l:T('نوع العميل','Client type'),opts:[['شركة','Company'],['مؤسسة','Establishment'],['فرد','Individual']],help:T('بيحدد هل الفاتورة ضريبية باسم منشأة ولا باسم فرد.','Decides whether the invoice is a tax invoice to an entity or to a person.')},
   {n:'c_vat',type:'text',ltr:1,num:1,reqIf:{f:'c_type',in:['شركة','مؤسسة']},l:T('الرقم الضريبي','VAT number'),hint:T('15 رقم','15 digits'),help:T('لازم يتكتب على الفاتورة الضريبية لأي شركة أو مؤسسة.','Must appear on the tax invoice of any company or establishment.')},
   {n:'c_mob',type:'tel',req:1,l:T('جوال العميل','Client mobile'),help:T('10 أرقام ويبدأ بـ 05 أو 01.','10 digits starting with 05 or 01.')},
   {n:'c_mail',type:'email',l:T('إيميل العميل','Client e-mail'),help:T('اختياري — عشان نبعت له الفاتورة.','Optional — to send the invoice.')},
   {n:'c_city',type:'text',req:1,l:T('المدينة','City')},
   PROJECT(),
   {n:'c_site',type:'text',l:T('موقع التسليم / التركيب','Delivery / installation site'),hint:T('الحي — الشارع — لوكيشن','District — street — location pin'),help:T('اختياري، بس لازم لو فيه تركيب أو توصيل.','Optional, but needed for installation or delivery.'),reqIf:{f:'i_scope',in:['توريد وتركيب','تركيب بس','صيانة']}}
  ]},
  {sec:T('2) المطلوب','2) What is required'),f:[
   {n:'i_scope',type:'radio',req:1,l:T('نوع الشغل','Scope'),opts:[['توريد بس','Supply only'],['توريد وتركيب','Supply & install'],['تركيب بس','Install only'],['صيانة','Maintenance'],['أعمال أخرى','Other works']],help:T('بيحدد هنسعّر مواد بس ولا مواد وتركيب ولا عمالة بس.','Decides whether we price materials only, materials + installation, or labour only.')},
   {n:'i_items',type:'items',req:1,l:T('البنود','Items'),add:T('➕ إضافة بند','➕ Add item'),
    cols:[{n:'desc',l:T('الوصف','Description'),w2:1,req:1},{n:'brand',l:T('الماركة (لو محددة)','Brand (if set)')},{n:'qty',l:T('الكمية','Qty'),type:'num',req:1},{n:'unit',l:T('الوحدة','Unit'),type:'select',opts:UNITS},{n:'note',l:T('ملاحظة','Note'),w2:1}],
    help:T('كل حاجة العميل عايزها في صف لوحده: الوصف والكمية. الماركة لو العميل محددها.','Each thing the client wants on its own row: description and quantity, plus brand if the client set one.'),
    cond:T('الوصف والكمية إجباريين في كل صف.','Description and quantity are required on every row.')},
   {n:'i_file',type:'file',multi:1,l:T('ملف أو صور داعمة','Supporting file / photos'),hint:T('اختياري — طلب العميل، صور الموقع، كتالوج','Optional — client request, site photos, catalogue'),help:T('اختياري. أي حاجة توضّح المطلوب.','Optional. Anything that clarifies the request.')}
  ]},
  {sec:T('3) الدفع والتسليم','3) Payment & delivery'),f:[
   {n:'i_pay',type:'radio',req:1,l:T('طريقة الدفع اللي العميل عايزها','Payment method the client wants'),opts:[['كاش أو تحويل قبل التوريد','Cash / transfer before supply'],['دفعة مقدمة والباقي عند التسليم','Advance + balance on delivery'],['آجل','Deferred (credit)']],help:T('بتحدد شروط الدفع اللي هتتكتب في الفاتورة.','Sets the payment terms written on the invoice.')},
   {n:'i_adv',type:'int',req:1,show:{f:'i_pay',in:['دفعة مقدمة والباقي عند التسليم']},l:T('نسبة الدفعة المقدمة %','Advance %')},
   {n:'i_credit',type:'textarea',req:1,show:{f:'i_pay',in:['آجل']},l:T('مدة الآجل وسببه','Credit period and reason'),help:T('الآجل محتاج موافقة م. شريف فتحي — اكتب المدة والسبب.','Credit needs Eng. Sherif Fathi\'s approval — state the period and the reason.')},
   {n:'i_date',type:'date',l:T('موعد التسليم اللي العميل طالبه','Delivery date the client wants'),help:T('اختياري.','Optional.')}
  ]},
  NOTES()
 ]};

/* ===== 07) تعميد عرض سعر فاتورة ===== */
F['invoice-taameed']={id:'invoice-taameed',no:'07',icon:'✅',acc:'#1d4ea3',
 title:T('طلب تعميد عرض سعر فاتورة','Invoice Quotation Assignment'),
 short:T('تعميد عرض سعر فاتورة','Invoice assignment'),
 majed:T('تعميد عرض سعر فاتورة','Invoice quotation assignments'),
 card:T('العميل وافق على عرض الفاتورة — يتعمّد ويدخل «العقود الجارية» زي العقد','The client approved the invoice quote — it is assigned and goes to «Running Contracts» like a contract'),
 about:T('بعد ما العميل يوافق على عرض سعر الفاتورة، الطلب ده بيعمّده وبيتعامل معاه زي العقد بالظبط ويدخل «العقود الجارية». الدفعة المقدمة لازم تكون مسدّدة، أو تطلب استثناء بقرار م. شريف فتحي.',
  'Once the client approves the invoice quotation, this request assigns it; from then on it is treated exactly like a contract and goes to «Running Contracts». The advance must be paid, or you request an exception decided by Eng. Sherif Fathi.'),
 name:['q_ref','p_name','c_name'],
 secs:[
  {sec:T('1) العرض','1) The quotation'),f:[
   {n:'q_ref',type:'text',ltr:1,req:1,l:T('رقم عرض سعر الفاتورة + الريفيجن','Invoice quotation No. + revision'),hint:T('مثال: 261150 – R1','e.g. 261150 – R1'),help:T('آخر ريفيجن العميل وافق عليه.','The last revision the client approved.')},
   CLIENT(),PROJECT(),
   {n:'q_ok',type:'radio',req:1,l:T('موافقة العميل','Client approval'),opts:[['عرض موقّع من العميل','Quotation signed by client'],['رسالة موافقة','Approval message'],['أمر شراء (PO)','Purchase order (PO)']],help:T('لازم واحدة من التلاتة، ومستندها يترفع تحت.','One of the three is required, and its document is uploaded below.')},
   {n:'q_po',type:'text',ltr:1,req:1,show:{f:'q_ok',in:['أمر شراء (PO)']},l:T('رقم أمر الشراء','PO number')},
   {n:'q_doc',type:'file',req:1,l:T('مستند الموافقة','Approval document'),hint:T('العرض الموقّع أو رسالة الموافقة أو أمر الشراء — PDF أو صورة','Signed quotation, approval message or PO — PDF or image'),help:T('الإثبات الرسمي إن العميل وافق. بيتضم جوه نفس الـPDF.','Official proof of approval. It is merged into the same PDF.')}
  ]},
  {sec:T('2) الدفعة المقدمة','2) Advance payment'),f:[
   {n:'p_paid',type:'radio',req:1,l:T('حالة الدفعة','Payment status'),opts:[['مسدّدة بالكامل','Fully paid'],['دفعة مقدمة مسدّدة','Advance paid'],['مش مسدّدة','Not paid']],help:T('بتحدد التعميد يمشي على طول ولا محتاج استثناء.','Decides whether the assignment proceeds now or needs an exception.')},
   {n:'p_amt',type:'amount',req:1,show:{f:'p_paid',in:['مسدّدة بالكامل','دفعة مقدمة مسدّدة']},l:T('المبلغ المسدّد (ريال)','Amount paid (SAR)')},
   {n:'p_rcpt',type:'file',req:1,show:{f:'p_paid',in:['مسدّدة بالكامل','دفعة مقدمة مسدّدة']},l:T('مستند الدفع','Payment document'),hint:T('إيصال تحويل أو شيك أو سند قبض','Transfer receipt, cheque or receipt voucher')},
   {n:'x_req',type:'radio',req:1,show:{f:'p_paid',in:['مش مسدّدة']},l:T('تطلب استثناء — التعميد قبل السداد؟','Request an exception — assign before payment?'),opts:YN,help:T('التعميد قبل السداد بقرار م. شريف فتحي بس. لو «لا» الطلب بيترفض لحد ما الدفعة تتسدّد.','Assigning before payment is Eng. Sherif Fathi\'s decision only. If «No», the request is rejected until payment.')},
   {n:'x_why',type:'textarea',req:1,show:{f:'x_req',in:['نعم'],and:{f:'p_paid',in:['مش مسدّدة']}},l:T('سبب الاستثناء','Reason for the exception')},
   {n:'x_date',type:'date',req:1,show:{f:'x_req',in:['نعم'],and:{f:'p_paid',in:['مش مسدّدة']}},l:T('تاريخ السداد المتوقع','Expected payment date')}
  ]},
  {sec:T('3) التنفيذ','3) Execution'),f:[
   {n:'w_start',type:'date',req:1,l:T('التاريخ المتوقع لبدء التوريد / التنفيذ','Expected start of supply / works'),help:T('عليه بيتبني الجدول الزمني والكاش فلو في «العقود الجارية».','Used to build the schedule and cash flow in «Running Contracts».')},
   {n:'w_days',type:'int',req:1,l:T('مدة التنفيذ المتوقعة (يوم)','Expected duration (days)')}
  ]},
  NOTES()
 ],
 rules:[{if:{f:'p_paid',in:['مش مسدّدة'],and:{f:'x_req',in:['لا']}},reason:T('الدفعة مش مسدّدة ومفيش طلب استثناء — ارفع الطلب بعد السداد','Payment not made and no exception requested — submit after payment')}]};

/* ===== 08) الخطابات ===== */
F.letter={id:'letter',no:'08',icon:'✉️',acc:'#5a2b90',
 title:T('طلب خطاب','Letter Request'),
 short:T('خطاب','Letter'),
 majed:T('الخطابات','Letters'),
 card:T('خطابات غير مالية — إنذار، تمديد، توقف أعمال، رد على خطاب…','Non-financial letters — warning, extension, work stoppage, reply…'),
 about:T('النموذج ده لأي خطاب «مش مالي» عايز نفال تبعته — زي إنذار لعميل، طلب تمديد، إشعار توقف أعمال، أو رد على خطاب جالنا. أي مطالبة بفلوس (دفعة، مستخلص، محتجزات) استخدم «طلب مطالبة مالية».',
  'Use this form for any NON-financial letter Nefal should send — e.g. a warning to a client, an extension request, a work-stoppage notice, or a reply to a letter we received. Anything about money (payment, progress claim, retention) goes in «Financial Claim Request».'),
 name:['l_kind','p_name','l_to'],
 secs:[
  {sec:T('1) نوع الخطاب','1) Letter type'),f:[
   {n:'l_kind',type:'radio',req:1,l:T('نوع الخطاب','Letter type'),opts:[['إنذار','Warning'],['طلب تمديد مدة','Time extension request'],['إشعار توقف أعمال','Work stoppage notice'],['طلب تسليم موقع','Site handover request'],['رد على خطاب','Reply to a letter'],['طلب اجتماع','Meeting request'],['تعريف وتأهيل','Introduction / prequalification'],['أخرى','Other']],help:T('بيحدد شكل الخطاب وصيغته القانونية.','Sets the letter\'s format and legal wording.')},
   {n:'l_kind_o',type:'text',req:1,show:{f:'l_kind',in:['أخرى']},l:T('اكتب نوع الخطاب','Letter type')},
   {n:'l_in',type:'file',req:1,show:{f:'l_kind',in:['رد على خطاب']},l:T('الخطاب اللي جالنا','The letter we received'),help:T('لازم عشان الرد يتكتب عليه نقطة بنقطة.','Needed so the reply answers it point by point.')}
  ]},
  {sec:T('2) لمين؟','2) Addressed to'),f:[
   {n:'l_to',type:'text',req:1,l:T('الجهة المرسل إليها','Recipient (organisation)'),help:T('اسم الشركة أو الجهة زي ما هو رسمي.','Official name of the company or body.')},
   {n:'l_att',type:'text',l:T('اسم وصفة المستلم','Recipient name & title'),hint:T('مثال: م. أحمد — مدير المشروع','e.g. Eng. Ahmed — Project Manager'),help:T('اختياري، بس بيخلّي الخطاب يوصل للشخص الصح.','Optional, but makes the letter reach the right person.')},
   PROJECT(),CONTRACT_NO(0)
  ]},
  {sec:T('3) محتوى الخطاب','3) Content'),f:[
   {n:'l_subj',type:'text',req:1,l:T('موضوع الخطاب','Subject'),hint:T('سطر واحد','One line'),help:T('العنوان اللي هيتكتب في «الموضوع».','The line written as «Subject».')},
   {n:'l_body',type:'textarea',req:1,l:T('عايزين نقول إيه؟','What should the letter say?'),hint:T('اكتب النقاط والتواريخ والأرقام — إحنا بنصيغ الخطاب','Write the points, dates and numbers — we draft the wording'),help:T('الوقائع والطلبات بالترتيب، بالتواريخ. إحنا بنصيغها بشكل رسمي.','The facts and demands in order, with dates. We put them in formal wording.')},
   {n:'l_files',type:'file',multi:1,l:T('مستندات داعمة','Supporting documents'),hint:T('اختياري — صور، محاضر، رسائل','Optional — photos, minutes, messages')},
   {n:'l_lang',type:'radio',req:1,l:T('لغة الخطاب','Language'),opts:[['عربي','Arabic'],['إنجليزي','English'],['عربي وإنجليزي','Arabic & English']]},
   {n:'l_send',type:'radio',req:1,l:T('طريقة التسليم','Delivery method'),opts:[['إيميل','E-mail'],['ورقي مختوم','Stamped hard copy'],['الاتنين','Both']]},
   {n:'l_mail',type:'email',req:1,show:{f:'l_send',in:['إيميل','الاتنين']},l:T('إيميل المستلم','Recipient e-mail')},
   {n:'l_urg',type:'radio',req:1,l:T('درجة الاستعجال','Urgency'),opts:[['عادي','Normal'],['عاجل','Urgent']]}
  ]},
  NOTES()
 ]};

/* ===== 09) المطالبات المالية ===== */
F.claim={id:'claim',no:'09',icon:'💰',acc:'#a11d1d',
 title:T('طلب مطالبة مالية','Financial Claim Request'),
 short:T('مطالبة مالية','Financial claim'),
 majed:T('المطالبات المالية','Financial claims'),
 card:T('تحصيل دفعة، مستخلص، محتجزات، أو أي مطالبة بفلوس','Collecting a payment, progress claim, retention or any money claim'),
 about:T('النموذج ده لأي مطالبة بفلوس من العميل: دفعة حسب العقد، مستخلص أعمال منفذة، دفعة مقدمة، محتجزات، أو قيمة إضافات معتمدة. إحنا بنجهّز خطاب المطالبة / المستخلص والفاتورة.',
  'Use this form for any money claim to the client: a contract payment, a progress claim for executed works, an advance, retention, or the value of approved variations. We prepare the claim letter / progress claim and the invoice.'),
 name:['m_kind','p_name','k_no'],
 secs:[
  {sec:T('1) العقد','1) Contract'),f:[CONTRACT_NO(1),CLIENT(),PROJECT()]},
  {sec:T('2) المطالبة','2) The claim'),f:[
   {n:'m_kind',type:'radio',req:1,l:T('نوع المطالبة','Claim type'),opts:[['دفعة حسب العقد','Contract payment'],['مستخلص أعمال منفذة','Progress claim'],['دفعة مقدمة','Advance payment'],['محتجزات (ضمان)','Retention'],['قيمة إضافات معتمدة','Approved variations'],['أخرى','Other']],help:T('بيحدد المستندات اللي لازم تترفق مع المطالبة.','Decides which documents must go with the claim.')},
   {n:'m_kind_o',type:'text',req:1,show:{f:'m_kind',in:['أخرى']},l:T('اكتب نوع المطالبة','Claim type')},
   {n:'m_no',type:'text',ltr:1,req:1,show:{f:'m_kind',in:['دفعة حسب العقد','مستخلص أعمال منفذة']},l:T('رقم الدفعة / المستخلص','Payment / claim No.'),hint:T('مثال: الدفعة الثانية — مستخلص 3','e.g. 2nd payment — claim No. 3')},
   {n:'m_pct',type:'int',req:1,show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('نسبة الإنجاز %','Progress %')},
   {n:'m_from',type:'date',show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('فترة المستخلص — من','Claim period — from')},
   {n:'m_to',type:'date',show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('فترة المستخلص — إلى','Claim period — to')},
   {n:'m_amt',type:'amount',req:1,l:T('المبلغ المطلوب (ريال)','Amount claimed (SAR)'),help:T('المبلغ اللي هنطالب بيه في المطالبة دي.','The amount claimed in this claim.')},
   {n:'m_vat',type:'radio',req:1,l:T('المبلغ ده','This amount is'),opts:VAT},
   {n:'m_prev',type:'amount',l:T('اللي اتحصّل قبل كده على العقد (ريال)','Already collected on this contract (SAR)'),help:T('اختياري — بيساعد في مراجعة الرصيد.','Optional — helps check the balance.')},
   {n:'m_due',type:'date',l:T('تاريخ الاستحقاق','Due date'),help:T('اختياري.','Optional.')}
  ]},
  {sec:T('3) المستندات','3) Documents'),f:[
   {n:'m_boq',type:'file',multi:1,req:1,show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('حصر الكميات المنفذة','Executed quantities'),help:T('من غيره المستخلص ما يتعملش.','The progress claim cannot be prepared without it.')},
   {n:'m_hand',type:'file',req:1,show:{f:'m_kind',in:['محتجزات (ضمان)']},l:T('محضر الاستلام','Handover certificate'),help:T('المحتجزات ما تتطلبش غير بعد الاستلام.','Retention is claimed only after handover.')},
   {n:'m_var',type:'file',req:1,show:{f:'m_kind',in:['قيمة إضافات معتمدة']},l:T('اعتماد الإضافات','Variation approval')},
   {n:'m_files',type:'file',multi:1,l:T('مستندات تانية','Other documents'),hint:T('اختياري — صور، محاضر، فواتير سابقة','Optional — photos, minutes, earlier invoices')}
  ]},
  NOTES()
 ]};

/* ===== 10) طلبات اعتماد شراء المواد ===== */
F.purchase={id:'purchase',no:'10',icon:'🛒',acc:'#00796b',
 title:T('طلب اعتماد شراء مواد','Material Purchase Approval Request'),
 short:T('اعتماد شراء مواد','Purchase approval'),
 majed:T('طلبات اعتماد شراء المواد','Material purchase approvals'),
 card:T('مواد محتاج تتشري لمشروع — تتعتمد قبل الشراء','Materials a project needs — approved before buying'),
 about:T('النموذج ده لما مشروع يحتاج مواد تتشري، والشراء لازم يتعتمد من عندنا الأول. اكتب المواد والكميات والمطلوبة في الموقع إمتى، وارفع عرض المورد لو موجود. اشتريت حاجة خلاص؟ استخدم «طلب اعتماد فاتورة».',
  'Use this form when a project needs materials bought and the purchase must be approved by us first. List the materials, quantities and when they are needed on site, and upload the supplier quote if any. Already bought something? Use «Invoice Approval Request».'),
 name:['p_name','k_no'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[PROJECT(),CONTRACT_NO(1),
   {n:'pu_why',type:'radio',req:1,l:T('سبب الشراء','Reason for buying'),opts:[['حسب العقد','Per contract'],['إضافات معتمدة','Approved variations'],['بديل لمادة تالفة أو مفقودة','Replacing damaged / lost material'],['أخرى','Other']],help:T('بيحدد الشراء ده على حساب العقد ولا الإضافات ولا تكلفة زيادة.','Shows whether the purchase is under the contract, a variation, or an extra cost.')},
   {n:'pu_why_o',type:'text',req:1,show:{f:'pu_why',in:['أخرى','بديل لمادة تالفة أو مفقودة']},l:T('اشرح السبب','Explain'),help:T('في حالة البديل: إيه اللي اتلف أو اتفقد وإزاي.','For replacements: what was damaged or lost and how.')}
  ]},
  {sec:T('2) المواد','2) Materials'),f:[
   {n:'pu_items',type:'items',req:1,l:T('المواد المطلوبة','Materials required'),add:T('➕ إضافة مادة','➕ Add material'),
    cols:[{n:'desc',l:T('الوصف','Description'),w2:1,req:1},{n:'spec',l:T('الماركة / المواصفة','Brand / spec')},{n:'qty',l:T('الكمية','Qty'),type:'num',req:1},{n:'unit',l:T('الوحدة','Unit'),type:'select',req:1,opts:UNITS}],
    help:T('كل مادة في صف: الوصف والكمية والوحدة.','One material per row: description, quantity and unit.'),cond:T('الوصف والكمية والوحدة إجباريين في كل صف.','Description, quantity and unit are required on every row.')},
   {n:'pu_cons',type:'radio',req:1,l:T('المادة معتمدة من الاستشاري / العميل؟','Approved by consultant / client?'),opts:[['معتمدة','Approved'],['لسه مستنية اعتماد','Awaiting approval'],['مش مطلوب اعتماد','No approval needed']],help:T('ما نشتريش مادة لسه مستنية اعتماد إلا بقرار.','Material awaiting approval is not bought without a decision.')}
  ]},
  {sec:T('3) المورد والتسليم','3) Supplier & delivery'),f:[
   {n:'pu_q',type:'radio',req:1,l:T('فيه عرض سعر من مورد؟','Is there a supplier quotation?'),opts:YN},
   {n:'pu_sup',type:'text',req:1,show:{f:'pu_q',in:['نعم']},l:T('اسم المورد','Supplier name')},
   {n:'pu_qf',type:'file',multi:1,req:1,show:{f:'pu_q',in:['نعم']},l:T('عرض سعر المورد','Supplier quotation')},
   {n:'pu_val',type:'amount',show:{f:'pu_q',in:['نعم']},l:T('قيمة العرض (ريال)','Quotation value (SAR)'),help:T('اختياري.','Optional.')},
   {n:'pu_need',type:'date',req:1,l:T('مطلوبة في الموقع يوم','Needed on site by'),help:T('عليه بنرتّب أولوية الشراء.','Sets the purchase priority.')},
   {n:'pu_dlv',type:'text',req:1,l:T('مكان التسليم','Delivery place'),hint:T('الموقع أو المخزن — لوكيشن','Site or store — location pin')}
  ]},
  NOTES()
 ]};

/* ===== 11) الفواتير ===== */
F.bill={id:'bill',no:'11',icon:'🧮',acc:'#3b4252',
 title:T('طلب اعتماد فاتورة','Invoice Approval Request'),
 short:T('اعتماد فاتورة','Invoice approval'),
 majed:T('الفواتير','Invoices'),
 card:T('فاتورة محتاجة تتعتمد — زي حاجة المندوب اشتراها أو مصروف','An invoice that needs approval — e.g. something a rep bought, or an expense'),
 about:T('النموذج ده لاعتماد فاتورة: حاجة اشتريتها لمشروع، مصروف (نقل، إيجار معدات)، أو فاتورة مقاول باطن. ارفع صورة الفاتورة واكتب بياناتها. الشراء قبل ما يحصل بيتطلب بـ«طلب اعتماد شراء مواد».',
  'Use this form to approve an invoice: something bought for a project, an expense (transport, equipment hire) or a subcontractor invoice. Upload the invoice and fill in its data. Purchases BEFORE buying use «Material Purchase Approval Request».'),
 name:['b_sup','b_no','p_name'],
 secs:[
  {sec:T('1) الفاتورة','1) The invoice'),f:[
   {n:'b_kind',type:'radio',req:1,l:T('نوع الفاتورة','Invoice type'),opts:[['مشتريات مواد لمشروع','Materials for a project'],['مصروفات (نقل، إيجار معدات…)','Expenses (transport, hire…)'],['مقاول باطن','Subcontractor'],['أخرى','Other']],help:T('بيحدد الفاتورة تتحمّل على مشروع ولا مصروفات عامة.','Decides whether the invoice is charged to a project or to general expenses.')},
   {n:'b_kind_o',type:'text',req:1,show:{f:'b_kind',in:['أخرى']},l:T('اكتب نوع الفاتورة','Invoice type')},
   {n:'p_name',type:'text',reqIf:{f:'b_kind',in:['مشتريات مواد لمشروع','مقاول باطن']},l:T('اسم المشروع','Project name'),help:T('إجباري لو الفاتورة مواد لمشروع أو مقاول باطن — عشان تتحمّل على المشروع.','Required for project materials or a subcontractor — so it is charged to the project.')},
   {n:'k_no',type:'text',ltr:1,reqIf:{f:'b_kind',in:['مشتريات مواد لمشروع','مقاول باطن']},l:T('رقم العقد','Contract No.')},
   {n:'b_sup',type:'text',req:1,l:T('اسم المورد / الجهة','Supplier / vendor')},
   {n:'b_no',type:'text',ltr:1,req:1,l:T('رقم الفاتورة','Invoice No.')},
   {n:'b_date',type:'date',req:1,l:T('تاريخ الفاتورة','Invoice date')},
   {n:'b_amt',type:'amount',req:1,l:T('المبلغ (ريال)','Amount (SAR)')},
   {n:'b_vat',type:'radio',req:1,l:T('المبلغ ده','This amount is'),opts:VAT},
   {n:'b_file',type:'file',multi:1,req:1,l:T('صورة / ملف الفاتورة','Invoice image / file'),help:T('الفاتورة الأصلية — من غيرها ما تتعتمدش.','The original invoice — it cannot be approved without it.')}
  ]},
  {sec:T('2) الدفع','2) Payment'),f:[
   {n:'b_pay',type:'radio',req:1,l:T('اتدفعت إزاي؟','How is it paid?'),opts:[['دفعتها من عندي (استرداد)','I paid it (refund)'],['من العهدة','From petty cash'],['تتدفع من الشركة للمورد','Company pays the supplier']],help:T('بيحدد هنرجّع الفلوس لمين أو هندفع لمين.','Decides who gets refunded or paid.')},
   {n:'b_dueD',type:'date',req:1,show:{f:'b_pay',in:['تتدفع من الشركة للمورد']},l:T('تاريخ استحقاق الدفع للمورد','Due date to the supplier')},
   {n:'b_pre',type:'radio',req:1,l:T('الشراء ده اتعتمد قبل كده؟','Was this purchase approved beforehand?'),opts:YN,help:T('الطبيعي إن الشراء يتعتمد قبل ما يحصل.','Normally a purchase is approved before it happens.')},
   {n:'b_preRef',type:'text',show:{f:'b_pre',in:['نعم']},l:T('مرجع الاعتماد','Approval reference'),hint:T('اختياري — رقم أو تاريخ طلب اعتماد الشراء','Optional — number or date of the purchase approval')},
   {n:'b_why',type:'textarea',req:1,show:{f:'b_pre',in:['لا']},l:T('ليه اتشرت من غير اعتماد؟','Why was it bought without approval?')}
  ]},
  NOTES()
 ]};

/* ===== 12) طلبات التنفيذ ===== */
F.execution={id:'execution',no:'12',icon:'🛠️',acc:'#0b5d3b',
 title:T('طلب تنفيذ أعمال','Works Execution Request'),
 short:T('تنفيذ أعمال','Execution'),
 majed:T('طلبات التنفيذ','Execution requests'),
 card:T('طلب نزول فريق التنفيذ للموقع على عقد معمّد','Request to send the site team to work on an assigned contract'),
 about:T('النموذج ده عشان تطلب من التنفيذ يبدأ (أو يكمّل) شغل في موقع على عقد معمّد: إيه الأعمال، في أنهي جزء، والموقع جاهز ولا لأ، ومين مسؤول الموقع عند العميل.',
  'Use this form to ask the execution team to start (or continue) works on site for an assigned contract: which works, which part, whether the site is ready, and who the client\'s site contact is.'),
 name:['k_no','p_name','c_name'],
 secs:[
  {sec:T('1) العقد والموقع','1) Contract & site'),f:[CONTRACT_NO(1),CLIENT(),PROJECT(),
   {n:'e_site',type:'text',req:1,l:T('موقع المشروع','Site location'),hint:T('المدينة — الحي — لينك اللوكيشن','City — district — location link'),help:T('عشان الفريق يوصل الموقع.','So the team can find the site.')}]},
  {sec:T('2) الأعمال المطلوبة','2) Works required'),f:[
   {n:'e_works',type:'check',req:1,l:T('نوع الأعمال','Type of works'),hint:T('تقدر تختار أكتر من نوع','You can pick more than one'),opts:[['تأسيس نحاس','Copper piping (first fix)'],['تركيب وحدات','Unit installation'],['داكت','Duct'],['جريلات وفتحات','Grilles & diffusers'],['كهرباء وتحكم','Electrical & controls'],['تشغيل واختبار','Testing & commissioning'],['صيانة','Maintenance'],['أخرى','Other']],help:T('بيحدد نوع الفنيين والعدة اللي هتنزل.','Decides which technicians and tools go to site.')},
   {n:'e_works_o',type:'text',req:1,show:{f:'e_works',has:['أخرى']},l:T('اكتب الأعمال','Describe the works')},
   {n:'e_part',type:'textarea',req:1,l:T('الجزء المطلوب تنفيذه','Part to execute'),hint:T('الأدوار / الشقق / المنطقة — بالتفصيل','Floors / units / zone — in detail'),help:T('بالظبط فين هنشتغل المرة دي.','Exactly where we work this time.')},
   {n:'e_start',type:'date',req:1,l:T('التاريخ المطلوب لبدء التنفيذ','Requested start date')}
  ]},
  {sec:T('3) جاهزية الموقع','3) Site readiness'),f:[
   {n:'e_ready',type:'radio',req:1,l:T('الموقع جاهز للشغل؟','Is the site ready?'),opts:[['جاهز','Ready'],['جاهز جزئيًا','Partly ready'],['مش جاهز','Not ready']],help:T('ما ننزلش فريق لموقع مش جاهز — بتوفّر يوميات ضايعة.','We do not send a team to a site that is not ready — avoids wasted days.')},
   {n:'e_gap',type:'textarea',req:1,show:{f:'e_ready',in:['جاهز جزئيًا','مش جاهز']},l:T('إيه الناقص في الموقع؟','What is missing on site?'),hint:T('سقف، لياسة، كهرباء، مداخل…','Ceiling, plaster, power, access…')},
   {n:'e_mat',type:'radio',req:1,l:T('المواد في الموقع؟','Materials on site?'),opts:[['موجودة','Available'],['جزء منها','Partly'],['مش موجودة','Not available']],help:T('لو المواد مش موجودة بنرتّب التوريد قبل الفريق.','If not available we arrange supply before the team.')},
   {n:'e_dwg',type:'radio',req:1,l:T('فيه مخططات معتمدة للتنفيذ؟','Approved shop drawings?'),opts:YN},
   {n:'e_dwgf',type:'file',multi:1,req:1,show:{f:'e_dwg',in:['نعم']},l:T('المخططات المعتمدة','Approved drawings'),hint:T('PDF أو DXF','PDF or DXF')},
   {n:'e_photos',type:'file',multi:1,l:T('صور الموقع','Site photos'),hint:T('اختياري','Optional')}
  ]},
  {sec:T('4) مسؤول الموقع عند العميل','4) Client site contact'),f:[
   {n:'e_cn',type:'text',req:1,l:T('الاسم','Name'),help:T('اللي الفريق هيكلّمه في الموقع.','Whom the team calls on site.')},
   {n:'e_cm',type:'tel',req:1,l:T('الجوال','Mobile')}
  ]},
  NOTES()
 ]};

/* ===== 13) طلب خدمات (إجازة / بدل سكن / سلفة / تذكرة …) — النموذج الجاهز بيتعبّى برة ويترفع هنا ===== */
F.services={id:'services',no:'13',icon:'🧾',acc:'#8a4b00',
 title:T('طلب خدمات','Services Request'),
 short:T('طلب خدمات','Services'),
 majed:T('طلب خدمات','Services requests'),
 card:T('إجازة، بدل سكن، سلفة، تذكرة سفر… — اكتب الاسم ونوع الطلب وارفع النموذج','Leave, housing allowance, advance, travel ticket… — enter the name and type, and upload the filled form'),
 about:T('اكتب اسمك ونوع الطلب، وارفع نموذج طلب الخدمات الجاهز بعد ما تعبّيه. الطلب بيوصل للإدارة، ولما يتعتمد بيتحفظ عند أ. ماجد في قسم «طلب خدمات».',
  'Enter your name and the request type, then upload the ready services form after filling it in. The request goes to management and, once approved, is filed at Majed under «Services requests».'),
 name:['s_emp','s_type'],
 secs:[
  {sec:T('1) الاسم ونوع الطلب','1) Name & request type'),f:[
   {n:'s_emp',type:'text',req:1,l:T('اسم صاحب الطلب (الموظف)','Name of the person the request is for'),help:T('اسم صاحب الطلب (الموظف) زي ما هو في ملفه — عليه بيتسجل الطلب عند ماجد.','The name of the person the request is for, as in the employee file — the request is filed under it at Majed.')},
   {n:'s_type',type:'radio',req:1,l:T('نوع الطلب','Request type'),opts:[['إجازة','Leave'],['بدل سكن','Housing allowance'],['سلفة','Salary advance'],['تذكرة سفر','Travel ticket'],['أخرى','Other']],help:T('اختار نوع واحد في كل طلب. لو محتاج أكتر من خدمة ابعت طلب لكل واحدة.','Pick one type per request. For more than one service send a request for each.')},
   {n:'s_other',type:'text',req:1,show:{f:'s_type',in:['أخرى']},l:T('اكتب نوع الطلب','Describe the request')}
  ]},
  {sec:T('2) نموذج الطلب','2) The request form'),f:[
   {n:'s_file',type:'file',multi:1,req:1,l:T('ارفع نموذج الطلب بعد التعبئة','Upload the filled request form'),hint:T('PDF أو صورة','PDF or image'),help:T('نموذج طلب الخدمات الجاهز بعد ما تعبّيه — من غيره الطلب بيترفض.','The ready services form, filled in — the request is rejected without it.')}
  ]},
  NOTES()
 ]};

/* ===== 14) طلب اتصال عميل — لماجد بس (مش في صفحة النماذج المجمّعة): بيرفع نموذج طلب الاتصال الجاهز ويوصل لـ م. شريف يحوّله للمندوب ===== */
F.callreq={id:'callreq',no:'14',icon:'📞',acc:'#1b5e8a',
 title:T('طلب اتصال عميل','Client Call Request'),
 short:T('طلب اتصال عميل','Client call'),
 majed:T('طلبات اتصال العملاء','Client call requests'),
 card:T('عميل اتصل وعايز عرض سعر — ارفع نموذج طلب الاتصال الجاهز','A client called asking for a quotation — upload the ready call-request form'),
 flow:T('<b>الطلب بيمشي إزاي؟</b> تملا الطلب وترفع نموذج طلب الاتصال ← يوصل لـ م. شريف فتحي ← بيحوّله للمندوب المسؤول عن العميل.','<b>How the request moves:</b> fill it in and upload the call-request form → it reaches Eng. Sherif Fathi → he passes it to the responsible sales rep.'),
 about:T('النموذج ده لما عميل يتصل ويطلب عرض سعر. اكتب رقم طلب الاتصال وبيانات العميل، وارفع نموذج «طلب اتصال عميل» الجاهز بعد ما تعبّيه.',
  'Use this form when a client calls and asks for a quotation. Enter the call number and the client details, and upload the ready «Client Call Request» form after filling it in.'),
 name:['c_callno','c_name'],
 secs:[
  {sec:T('1) الاتصال والعميل','1) Call & client'),f:[
   {n:'c_callno',type:'text',ltr:1,req:1,l:T('رقم اتصال العميل','Client call number'),hint:T('الرقم المكتوب على نموذج طلب الاتصال — مثال: 920','The number written on the call-request form — e.g. 920'),help:T('الرقم ده هو اللي المندوب بيكتبه بعد كده في نموذج طلب عرض السعر — من غيره الطلب بيترفض.','The rep later enters this number in the quotation request form — without it the request is rejected.')},
   {n:'c_name',type:'text',req:1,l:T('اسم العميل','Client name')},
   {n:'c_mob',type:'tel',req:1,l:T('جوال العميل','Client mobile'),help:T('10 أرقام ويبدأ بـ 05 أو 01.','10 digits starting with 05 or 01.')},
   {n:'c_proj',type:'text',l:T('اسم المشروع (لو معروف)','Project name (if known)')}
  ]},
  {sec:T('2) المندوب','2) Sales rep'),f:[
   {n:'c_for',type:'select',l:T('المندوب المطلوب (لو العميل حدد)','Requested rep (if the client named one)'),opts:[['تيسير الدباغ','Tayseer Al-Dabbagh'],['شريف جبر','Sherif Gabr'],['معتز حسين آغا','Moataz Hussein Agha'],['عامر شهزاد','Amer Shahzad'],['عمر فتحي','Omar Fathi'],['مؤمن عادل','Moamen Adel'],['حازم كرزون','Hazem Karzoun'],['يوسف الدسوقي','Yousef Eldesouky'],['محمد سامي','Mohamed Sami']],hint:T('اختياري — لو مش محدد م. شريف هو اللي يختار','Optional — if none, Eng. Sherif assigns')}
  ]},
  {sec:T('3) نموذج طلب الاتصال','3) The call-request form'),f:[
   {n:'c_file',type:'file',multi:1,req:1,l:T('ارفع نموذج طلب الاتصال بعد التعبئة','Upload the filled call-request form'),hint:T('PDF أو صورة — تقدر ترفع معاه أي مرفقات من العميل','PDF or image — you can add any attachments from the client'),help:T('نموذج طلب اتصال العميل الجاهز بعد ما تعبّيه — من غيره الطلب بيترفض.','The ready client call-request form, filled in — the request is rejected without it.')}
  ]},
  NOTES()
 ]};

/* ===== 15) إرسال مخططات تنفيذية — م. أحمد سعد (الدراسات والتصميم) وفريقه: المخططات بتتحصر والأرباح الفعلية على «العقود الجارية» بتتبني على حصرها ===== */
F.drawings={id:'drawings',no:'15',icon:'📐',acc:'#2d5a3d',
 title:T('إرسال مخططات تنفيذية','Shop Drawings Submission'),
 short:T('مخططات تنفيذية','Shop drawings'),
 majed:T('المخططات التنفيذية','Shop drawings'),
 card:T('ارفع المخططات التنفيذية للمشروع — بتتحصر وعليها بتتحسب أرباح العقد','Upload the project shop drawings — they are quantified and the contract profit is built on them'),
 flow:T('<b>الطلب بيمشي إزاي؟</b> ترفع المخططات ← توصل لـ م. شريف فتحي ← بنعمل الدراسة والحصر الكامل ← أرباح العقد في «العقود الجارية» بتتحسب على حصر المخططات التنفيذية.','<b>How the request moves:</b> upload the drawings → they reach Eng. Sherif Fathi → full study and quantity take-off → the contract profit in «Running Contracts» is calculated on the shop-drawing take-off.'),
 about:T('النموذج ده لإرسال المخططات التنفيذية بتاعة مشروع أو عقد. اكتب اسم المشروع ورقم العقد، وارفع الملفات. المخططات بتتحصر بالكامل، وعلى الحصر ده بتتحسب أرباح العقد.',
  'Use this form to send the shop drawings of a project or contract. Enter the project name and contract number and upload the files. The drawings are fully quantified and the contract profit is calculated on that take-off.'),
 name:['d_proj','d_rev'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[
   {n:'d_proj',type:'text',req:1,l:T('اسم المشروع','Project name'),help:T('اسم المشروع زي ما هو في العقد أو عرض السعر.','The project name as written in the contract or quotation.')},
   {n:'d_ref',type:'text',ltr:1,l:T('رقم العقد أو عرض السعر','Contract or quotation number'),hint:T('اختياري — يساعدنا نربطها بالعقد الجاري','Optional — helps us link it to the running contract')},
   {n:'d_rev',type:'text',ltr:1,l:T('رقم الإصدار أو المراجعة (لو معروف)','Revision (if known)'),hint:T('مثال: R0 أو R1','e.g. R0 or R1')},
   {n:'d_disc',type:'radio',req:1,l:T('نوع المخططات','Drawings type'),opts:[['تكييف وتهوية','HVAC'],['كهرباء','Electrical'],['سباكة وصرف','Plumbing & drainage'],['مكافحة حريق','Fire fighting'],['أخرى','Other']]},
   {n:'d_disc_o',type:'text',req:1,show:{f:'d_disc',in:['أخرى']},l:T('اكتب نوع المخططات','Describe the drawings type')},
   {n:'d_by',type:'text',l:T('اسم الرسام أو المهندس (لو غير المرسِل)','Drafter or engineer (if not the sender)'),hint:T('اختياري','Optional')}
  ]},
  {sec:T('2) الملفات','2) Files'),f:[
   {n:'d_file',type:'file',multi:1,req:1,l:T('ارفع المخططات التنفيذية','Upload the shop drawings'),hint:T('PDF أو DWG أو DXF أو ZIP أو صور','PDF, DWG, DXF, ZIP or images'),help:T('المخططات التنفيذية للمشروع. ملفات DWG وZIP بتتحط مرفقة جوه الـPDF، والحجم الكلي لازم يفضل أقل من 34 ميجا.','The project shop drawings. DWG and ZIP files are embedded as attachments inside the PDF; total size must stay under 34 MB.')}
  ]},
  NOTES()
 ]};

/* ===== 16) دفعة أو مستخلص — المندوب يرفع إثبات دفعة العميل أو المستخلص، ونفال تسجّله على المشروع في «العقود الجارية» ===== */
F.payment={id:'payment',no:'16',icon:'💵',acc:'#1f6f43',
 title:T('دفعة أو مستخلص','Payment or Progress Claim'),
 short:T('دفعة أو مستخلص','Payment / claim'),
 majed:T('الدفعات والمستخلصات','Payments & claims'),
 card:T('العميل دفع أو اتصرف مستخلص — ارفع الإثبات عشان يتسجّل على المشروع','The client paid or a progress claim was paid — upload the proof so it is recorded on the project'),
 flow:T('<b>الطلب بيمشي إزاي؟</b> تكتب المشروع والمبلغ وترفع الإثبات ← يوصل لـ م. شريف فتحي ← بيتراجع ويتسجّل على المشروع في «العقود الجارية» كدفعة أو مستخلص.','<b>How the request moves:</b> enter the project and amount and upload the proof → it reaches Eng. Sherif Fathi → it is checked and recorded on the project in «Running Contracts» as a payment or a progress claim.'),
 about:T('النموذج ده لما العميل يدفع دفعة أو يتصرف مستخلص. اكتب اسم المشروع والمبلغ، وارفع الإثبات: صورة الحوالة، أو سكرين شوت رد البنك على الواتساب، أو رسالة سعادة المدير العام على الواتساب إن الدفعة اتدفعت. بعدها بتتسجّل على المشروع في «العقود الجارية».',
  'Use this form when the client pays an instalment or a progress claim is paid. Enter the project name and the amount, and upload the proof: the transfer image, a WhatsApp screenshot of the bank reply, or the General Manager\'s WhatsApp message that the payment was made. It is then recorded on the project in «Running Contracts».'),
 name:['y_kind','p_name','y_amt'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[
   PROJECT(),
   {n:'y_ref',type:'text',ltr:1,l:T('رقم العقد أو عرض السعر','Contract or quotation number'),hint:T('اختياري — مثال: 26106','Optional — e.g. 26106'),help:T('اختياري، بس بيساعدنا نربط الدفعة بالعقد الصح في «العقود الجارية» من غير لخبطة بين مشروعين بنفس الاسم.','Optional, but it helps link the payment to the right contract in «Running Contracts» when two projects share a name.')}
  ]},
  {sec:T('2) الدفعة','2) The payment'),f:[
   {n:'y_kind',type:'radio',req:1,l:T('النوع','Type'),opts:[['دفعة من العميل','Client payment'],['مستخلص','Progress claim']],help:T('«دفعة من العميل» = فلوس دفعها العميل حسب العقد (مقدمة أو دفعة). «مستخلص» = مستخلص أعمال منفذة اتصرف. بيتسجّل على المشروع بالنوع ده.','«Client payment» = money the client paid under the contract (advance or instalment). «Progress claim» = a paid claim for executed works. It is recorded on the project under this type.')},
   {n:'y_amt',type:'amount',req:1,l:T('المبلغ (ريال)','Amount (SAR)'),help:T('المبلغ اللي اتدفع فعلًا بالريال، زي ما هو مكتوب في الإثبات.','The amount actually paid in SAR, as shown in the proof.')},
   {n:'y_date',type:'date',l:T('تاريخ الدفع','Payment date'),help:T('اختياري — اليوم اللي الفلوس اتحوّلت أو اتدفعت فيه.','Optional — the day the money was transferred or paid.')},
   {n:'y_trn',type:'text',ltr:1,l:T('رقم الحوالة أو العملية','Transfer / transaction No.'),hint:T('اختياري','Optional'),help:T('اختياري — الرقم المرجعي للحوالة من البنك؛ بيمنع إن نفس الدفعة تتسجّل مرتين.','Optional — the bank reference of the transfer; prevents the same payment being recorded twice.')}
  ]},
  {sec:T('3) الإثبات','3) Proof'),f:[
   {n:'y_proof',type:'radio',req:1,l:T('نوع الإثبات','Proof type'),opts:[['صورة الحوالة','Transfer image'],['سكرين شوت رد البنك (واتساب)','Bank reply screenshot (WhatsApp)'],['رسالة سعادة المدير العام (واتساب)','General Manager\'s message (WhatsApp)']],help:T('اختار الإثبات اللي معاك: صورة الحوالة، أو سكرين شوت رد البنك على الواتساب، أو رسالة سعادة المدير العام على الواتساب إن الدفعة اتدفعت.','Pick the proof you have: the transfer image, a WhatsApp screenshot of the bank reply, or the General Manager\'s WhatsApp message that the payment was made.')},
   {n:'y_file',type:'file',multi:1,req:1,l:T('ارفع الإثبات','Upload the proof'),hint:T('صورة أو PDF — تقدر ترفع أكتر من ملف','Image or PDF — you can upload more than one file'),help:T('الإثبات نفسه — من غيره الدفعة ما تتسجّلش والطلب بيترفض.','The proof itself — without it the payment is not recorded and the request is rejected.')}
  ]},
  NOTES()
 ]};

/* شرح الخانات الصغيرة (اللي مالهاش شرح جوه تعريفها) — كل خانة في كل نموذج ليها شرح */
const HELP={
 variation:{
  v_by_o:T('اكتب مين اللي طلب التعديل لو مش العميل ولا الاستشاري ولا نفال — مثلًا المقاول العام أو المالك.','Who asked for the change if not the client, consultant or Nefal — e.g. the main contractor or the owner.'),
  v_days:T('عدد الأيام اللي التعديل هيزوّدها على مدة التنفيذ — بتتكتب في ملحق العقد.','Days the change adds to the execution period — written into the contract addendum.')},
 invoice:{
  c_city:T('المدينة اللي هيتم فيها التوريد أو الشغل — بتأثر على تكلفة النقل والعمالة.','City of supply or works — it affects transport and labour cost.'),
  i_adv:T('النسبة اللي العميل هيدفعها مقدم من قيمة الفاتورة، والباقي بيتدفع عند التسليم.','The share of the invoice the client pays in advance; the balance is paid on delivery.')},
 'invoice-taameed':{
  q_po:T('رقم أمر الشراء زي ما هو مكتوب على الـPO — بيتكتب على الفاتورة والتعميد.','The PO number as printed on the purchase order — written on the invoice and the assignment.'),
  p_amt:T('المبلغ اللي اتسدّد فعلًا بالريال، زي ما هو في مستند الدفع.','The amount actually paid in SAR, as shown on the payment document.'),
  p_rcpt:T('إثبات الدفع: إيصال تحويل أو صورة شيك أو سند قبض — من غيره الدفعة ما تتحسبش.','Proof of payment: transfer receipt, cheque copy or receipt voucher — without it the payment is not counted.'),
  x_why:T('ليه محتاجين نبدأ قبل ما العميل يدفع؟ م. شريف فتحي بيقرر على السبب ده.','Why must we start before the client pays? Eng. Sherif Fathi decides based on this reason.'),
  x_date:T('اليوم اللي العميل متوقع يدفع فيه — بيتابَع عليه التحصيل.','The day the client is expected to pay — collection is followed up against it.'),
  w_days:T('عدد الأيام من بداية التوريد لحد التسليم — بيدخل في جدول «العقود الجارية».','Days from start of supply to handover — used in the «Running Contracts» schedule.')},
 letter:{
  l_kind_o:T('اكتب نوع الخطاب لو مش موجود في الاختيارات — مثلًا «طلب استلام ابتدائي».','The letter type if it is not in the list — e.g. «request for initial handover».'),
  l_files:T('أي مستند يدعم الخطاب: صور الموقع، محاضر، رسائل واتساب أو إيميلات قديمة.','Anything supporting the letter: site photos, minutes, WhatsApp messages or earlier e-mails.'),
  l_lang:T('لغة الخطاب حسب الجهة — الجهات الأجنبية أو الاستشاري غالبًا إنجليزي.','Letter language depending on the recipient — foreign firms or consultants usually need English.'),
  l_send:T('إزاي الخطاب هيوصل: إيميل، أو نسخة ورقية مختومة بتتسلّم باليد، أو الاتنين.','How the letter is delivered: e-mail, a stamped hard copy handed over, or both.'),
  l_mail:T('الإيميل اللي الخطاب هيتبعت عليه — حروف إنجليزي وفيه @.','The e-mail the letter is sent to — English letters and contains @.'),
  l_urg:T('«عاجل» = الخطاب بيطلع نفس اليوم. «عادي» = في دوره.','«Urgent» = issued the same day. «Normal» = in turn.')},
 claim:{
  m_kind_o:T('اكتب نوع المطالبة لو مش موجود في الاختيارات.','The claim type if it is not in the list.'),
  m_no:T('ترتيب الدفعة أو رقم المستخلص — عشان ما يحصلش تكرار في المطالبات.','The payment order or claim number — so claims are never duplicated.'),
  m_pct:T('نسبة الشغل اللي اتنفذ من العقد لحد دلوقتي — عليها بيتحسب المستخلص.','The share of the contract executed so far — the progress claim is calculated on it.'),
  m_from:T('أول يوم في الفترة اللي المستخلص بيغطيها.','First day of the period the progress claim covers.'),
  m_to:T('آخر يوم في الفترة اللي المستخلص بيغطيها.','Last day of the period the progress claim covers.'),
  m_vat:T('المبلغ المكتوب فوق شامل ضريبة القيمة المضافة ولا من غيرها — عشان الفاتورة تطلع صح.','Whether the amount above includes VAT or not — so the invoice is issued correctly.'),
  m_var:T('المستند اللي العميل اعتمد فيه الإضافات (أمر تغيير أو ملحق موقّع) — من غيره قيمتها ما تتطلبش.','The document in which the client approved the variations (signed change order or addendum) — they cannot be claimed without it.'),
  m_files:T('أي مستند تاني يدعم المطالبة: صور، محاضر، فواتير قديمة، كشف حساب.','Any other supporting document: photos, minutes, earlier invoices, statement of account.')},
 purchase:{
  pu_q:T('لو فيه عرض سعر من مورد ارفعه — بيساعد في الاعتماد بسرعة ومقارنة السعر.','If there is a supplier quotation, upload it — it speeds approval and lets us compare prices.'),
  pu_sup:T('اسم المورد اللي عرض السعر جاي منه.','Name of the supplier who gave the quotation.'),
  pu_qf:T('عرض السعر نفسه (PDF أو صورة) — بيتضم جوه الـPDF.','The quotation itself (PDF or image) — merged into the PDF.'),
  pu_dlv:T('المواد هتتسلّم فين بالظبط — الموقع أو المخزن، مع اللوكيشن.','Exactly where the materials are delivered — site or store, with the location pin.')},
 bill:{
  b_kind_o:T('اكتب نوع الفاتورة لو مش موجود في الاختيارات.','The invoice type if it is not in the list.'),
  k_no:T('رقم العقد اللي الفاتورة هتتحمّل عليه — إجباري لو مواد لمشروع أو مقاول باطن.','The contract the invoice is charged to — required for project materials or a subcontractor.'),
  b_sup:T('اسم المورد أو الجهة زي ما هو مكتوب على الفاتورة.','Supplier or vendor name as printed on the invoice.'),
  b_no:T('رقم الفاتورة زي ما هو مكتوب عليها — بيمنع إن نفس الفاتورة تتعتمد مرتين.','The invoice number as printed — prevents the same invoice being approved twice.'),
  b_date:T('تاريخ الفاتورة المكتوب عليها.','The date printed on the invoice.'),
  b_amt:T('إجمالي الفاتورة بالريال.','Invoice total in SAR.'),
  b_vat:T('المبلغ المكتوب فوق شامل الضريبة ولا من غيرها.','Whether the amount above includes VAT or not.'),
  b_dueD:T('آخر يوم لازم المورد ياخد فلوسه فيه — عليه بيترتّب الدفع.','Last day the supplier must be paid — payment is scheduled on it.'),
  b_preRef:T('رقم أو تاريخ «طلب اعتماد شراء المواد» اللي اتعتمد قبل الشراء — بيربط الفاتورة بالاعتماد.','Number or date of the approved «Material Purchase Approval» — links the invoice to the approval.'),
  b_why:T('اشرح ليه الشراء حصل من غير اعتماد مسبق — مثلًا حاجة طارئة في الموقع.','Explain why the purchase happened without prior approval — e.g. an urgent site need.')},
 execution:{
  e_works_o:T('اكتب الأعمال المطلوبة اللي مش موجودة في الاختيارات.','The works required that are not in the list.'),
  e_start:T('اليوم اللي عايز الفريق يبدأ فيه — الإدارة بتأكد الموعد حسب جدول الفرق.','The day you want the team to start — management confirms it against the teams\' schedule.'),
  e_gap:T('اكتب الناقص في الموقع اللي ممكن يوقّف الشغل — عشان يتحل قبل نزول الفريق.','What is missing on site that could stop the work — so it is solved before the team goes.'),
  e_dwg:T('الفريق بيشتغل على مخطط معتمد — لو مفيش، التنفيذ بيبقى على مسؤولية العميل أو بيستنى المخطط.','The team works from approved drawings — without them, execution is at the client\'s risk or waits for the drawings.'),
  e_dwgf:T('المخططات المعتمدة للتنفيذ (PDF أو DXF) — بتتضم جوه الطلب وتروح للفريق.','The approved shop drawings (PDF or DXF) — attached to the request and passed to the team.'),
  e_photos:T('صور الموقع دلوقتي — بتوضّح الجاهزية قبل نزول الفريق.','Current site photos — they show readiness before the team goes.'),
  e_cm:T('جوال مسؤول الموقع — 10 أرقام ويبدأ بـ 05 أو 01.','Site contact mobile — 10 digits starting with 05 or 01.')}
};
Object.keys(HELP).forEach(id=>F[id].secs.forEach(sc=>sc.f.forEach(f=>{if(!f.help&&HELP[id][f.n])f.help=HELP[id][f.n]})));

window.NFORMS=F;
window.NFORM_ORDER=['variation','invoice','invoice-taameed','letter','claim','payment','purchase','bill','execution','services'];
})();
