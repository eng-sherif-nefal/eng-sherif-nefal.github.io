/* نماذج طلبات نفال — تعريف الـ8 نماذج (كل نموذج = قسم في بطاقة أ. ماجد)
   أي تعديل هنا يظهر في النموذج نفسه وفي «شرح البنود» وفي صفحة النماذج المجمعة مرة واحدة.
   show = الخانة تظهر بس لما الشرط يتحقق (وتبقى إجبارية لو عليها req)
   reqIf = الخانة ظاهرة دايمًا بس تبقى إجبارية لما الشرط يتحقق */
(function(){
const T=(ar,en)=>({ar,en});
const YN=[['نعم','Yes'],['لا','No']];
const VAT=[['شامل الضريبة','Including VAT'],['بدون الضريبة','Excluding VAT']];
const UNITS=[['عدد','Nos'],['متر طولي','Linear m'],['متر مربع','m²'],['طن تبريد','TR'],['مقطوعية','Lump sum'],['كجم','kg'],['لفة','Roll'],['أخرى','Other']];
/* حقول متكررة */
const CONTRACT_NO=(req)=>({n:'k_no',type:'text',ltr:1,req:req?1:0,l:T('رقم العقد','Contract No.'),hint:T('رقم عقد نفال — مثال: 26106','Nefal contract number — e.g. 26106'),help:T('رقم العقد الذي يتبعه هذا الطلب. وبه نربط الطلب بالعقد في «العقود الجارية» ونضعه في ملف المشروع نفسه لدى ماجد.','The contract this request belongs to. It links the request to the contract in «Running Contracts» and files it with the project at Majed.')});
const CLIENT=()=>({n:'c_name',type:'text',req:1,l:T('اسم العميل','Client name'),hint:T('كما هو مكتوب في العقد أو السجل التجاري','As written in the contract or commercial register'),help:T('اسم العميل كما هو بالضبط في العقد أو السجل — ليُسجَّل الطلب على العميل الصحيح.','The exact client name as in the contract/CR, so the request is filed under the right client.')});
const PROJECT=()=>({n:'p_name',type:'text',req:1,l:T('اسم المشروع','Project name'),help:T('اسم المشروع كما هو مكتوب في العقد أو العرض — دون اختصار أو تفسير.','Project name exactly as in the contract or quotation — no abbreviations.')});
const NOTES=(up)=>({sec:T('ملاحظات','Notes'),f:[{n:'n_note',type:'textarea',l:T('أي معلومة يلزم أن تعرفها الإدارة','Anything management should know'),help:T('اختياري. اكتب أي معلومة ليس لها حقل في النموذج.','Optional. Anything that has no field of its own.')}].concat(up?[{n:'n_files',type:'file',multi:1,l:T('مرفقات أخرى','Other attachments'),hint:T('اختياري — أي مستند آخر يخص الطلب: PDF أو Excel أو Word أو صورة أو مخطط DXF / DWG','Optional — any other document for this request: PDF, Excel, Word, image or DXF / DWG drawing'),help:T('اختياري. أي مستند يخص الطلب وليس له حقل مستقل في النموذج. يُدمج ملف الـPDF والصور كصفحات، وباقي الأنواع تُحفظ داخل ملف الطلب كمرفقات.','Optional. Any document for this request that has no field of its own. PDFs and images are merged as pages; other types are kept inside the request file as attachments.')}]:[])});

const F={};

/* ===== 05) الإضافات والتعديلات ===== */
F.variation={id:'variation',no:'05',icon:'➕',acc:'#8a5700',
 title:T('طلب إضافات وتعديلات','Variation Request'),
 short:T('إضافات وتعديلات','Variation'),
 majed:T('الإضافات والتعديلات','Variations'),
 card:T('زيادة أو نقص بنود في عقد جارٍ — مثل تحويل وحدة 5 طن إلى 4 طن، أو إضافة وحدات أو حذفها','Items added or removed on a running contract — e.g. a 5 TR unit becomes 4 TR, units added or removed'),
 about:T('هذا النموذج لأي تغيير في بنود عقد جارٍ: إضافة بنود، أو حذف بنود، أو تغيير قدرة أو طراز، أو تغيير كميات — بالزيادة أو بالنقص. يُعدّ تسعير التعديل لدينا، وعليك فقط كتابة المطلوب بدقة ورفع موافقة العميل. وإذا أراد العميل تغيير بيانات العقد نفسه (الاسم، السجل، المدة) فاستخدم «نموذج العقود ← تعديل عقد» لا هذا النموذج.',
  'Use this form for any change to the items of a running contract: items added, removed, a capacity/model change, or a quantity change — plus or minus. We price the variation; you only describe exactly what is needed and upload the client\'s request/approval. To change the contract\'s own data (name, CR, duration) use «Contracts Form → Amend Contract» instead.'),
 name:['k_no','p_name','c_name'],
 secs:[
  {sec:T('1) بيانات العقد','1) Contract details'),f:[CONTRACT_NO(1),CLIENT(),PROJECT()]},
  {sec:T('2) نوع التعديل','2) Type of change'),f:[
   {n:'v_kind',type:'check',req:1,l:T('نوع التعديل','Type of change'),hint:T('يمكنك اختيار أكثر من نوع','You can pick more than one'),
    opts:[['إضافة بنود','Add items'],['حذف بنود','Remove items'],['تغيير قدرة أو موديل','Capacity / model change'],['تغيير كميات','Quantity change'],['أخرى','Other']],
    help:T('يحدد ما إذا كان هذا التعديل زيادة على العقد أم نقصًا أم كليهما. ويساعدنا على معرفة ما نسعّره وما نخصمه.','Tells us whether the change adds to the contract, deducts from it, or both.')},
   {n:'v_kind_o',type:'textarea',req:1,show:{f:'v_kind',has:['أخرى']},l:T('اكتب نوع التعديل','Describe the change'),help:T('اشرح التعديل غير الموجود في الخيارات.','Describe the change that is not in the list.')},
   {n:'v_by',type:'radio',req:1,l:T('من طلب التعديل؟','Who requested the change?'),opts:[['العميل','Client'],['الاستشاري','Consultant'],['نفال (فني)','Nefal (technical)'],['أخرى','Other']],
    help:T('إذا كان العميل أو الاستشاري هو من طلب التعديل، فيجب رفع مستند طلبه أو موافقته (أدناه).','If the client or consultant asked for it, their request/approval document is required (below).')},
   {n:'v_by_o',type:'text',req:1,show:{f:'v_by',in:['أخرى']},l:T('من؟','Who?')}
  ]},
  {sec:T('3) البنود المطلوب تعديلها','3) Items to change'),f:[
   {n:'v_items',type:'items',req:1,l:T('البنود','Items'),add:T('➕ إضافة بند','➕ Add item'),
    hint:T('كل بند في صف مستقل. «البند الحالي» = كما هو في العقد. «البند الجديد» = المطلوب.','One item per row. «Current item» = as in the contract. «New item» = what is required.'),
    cols:[
     {n:'act',l:T('الإجراء','Action'),type:'select',req:1,opts:[['إضافة','Add'],['حذف','Remove'],['تغيير','Change']]},
     {n:'old',l:T('البند الحالي (كما في العقد)','Current item (as in contract)'),w2:1,reqIf:{col:'act',in:['حذف','تغيير']}},
     {n:'new',l:T('البند الجديد / المطلوب','New / required item'),w2:1,reqIf:{col:'act',in:['إضافة','تغيير']}},
     {n:'qty',l:T('الكمية','Qty'),type:'num',req:1},
     {n:'unit',l:T('الوحدة','Unit'),type:'select',opts:UNITS},
     {n:'loc',l:T('المكان (دور / شقة / منطقة)','Location (floor / unit / zone)'),w2:1}],
    help:T('جوهر الطلب: كل بند يُضاف أو يُحذف أو يُغيَّر. مثال التغيير: البند الحالي «وحدة 5 طن» ← البند الجديد «وحدة 4 طن»، الكمية 2.','The core of the request. Change example: current «5 TR unit» → new «4 TR unit», qty 2.'),
    cond:T('«البند الحالي» إلزامي إذا كان الإجراء حذفًا أو تغييرًا. «البند الجديد» إلزامي إذا كان الإجراء إضافة أو تغييرًا. والكمية إلزامية في كل صف.','«Current item» is required for Remove/Change. «New item» is required for Add/Change. Qty is required on every row.')}
  ]},
  {sec:T('4) المستندات','4) Documents'),f:[
   {n:'v_doc',type:'file',l:T('مستند طلب أو موافقة العميل / الاستشاري','Client / consultant request or approval'),hint:T('رسالة، إيميل، محضر، أو خطاب موقّع — PDF أو صورة','Message, e-mail, minutes or signed letter — PDF or image'),
    help:T('إثبات أن العميل هو من طلب التعديل أو وافق عليه. وبدونه لا يُسعَّر التعديل.','Proof that the client asked for or approved the change. Without it the variation is not priced.')},
   {n:'v_dwg',type:'file',multi:1,l:T('مخطط أو ملف داعم','Supporting drawing / file'),hint:T('اختياري — مخطط معدّل، صور، جدول','Optional — revised drawing, photos, schedule'),help:T('اختياري. أي ملف يوضّح التعديل.','Optional. Anything that explains the change.')}
  ]},
  {sec:T('5) مدة التنفيذ','5) Time impact'),f:[
   {n:'v_time',type:'radio',req:1,l:T('هل يحتاج التعديل إلى مدة إضافية؟','Does the change need extra time?'),opts:YN,help:T('إذا كان التعديل سيؤخر التسليم، فيجب كتابة المدة لتدخل في العقد.','If the change delays handover, the extra time must be stated so it enters the contract.')},
   {n:'v_days',type:'int',req:1,show:{f:'v_time',in:['نعم']},l:T('المدة الإضافية (يوم)','Extra time (days)')}
  ]},
  NOTES()
 ]};

/* ===== 06) عرض سعر فاتورة ===== */
F.invoice={id:'invoice',no:'06',icon:'🧾',acc:'#0d6b70',
 title:T('طلب عرض سعر فاتورة','Invoice Quotation Request'),
 short:T('عرض سعر فاتورة','Invoice quote'),
 majed:T('عرض سعر فاتورة','Invoice quotations'),
 card:T('وحدات أو أعمال صغيرة تُسعَّر وتصدر في صورة فاتورة — لا عقد','Units or small works priced and issued as an invoice — not a contract'),
 about:T('هذا النموذج لطلبات العميل من وحدات أو أعمال أو أي شيء يُسعَّر ويصدر في صورة «فاتورة» لا عقد — مثل توريد وحدات، أو تركيب، أو صيانة. وإذا كان العمل مشروعًا بمخططات أو جدول كميات فاستخدم «نموذج طلب عرض سعر» المعتاد.',
  'Use this form when the client asks for units, works or anything to be priced and issued as an INVOICE, not a contract — e.g. supplying units, installation or maintenance. For a project with drawings or a BOQ use the regular «Quotation Request Form».'),
 name:['p_name','c_name'],
 secs:[
  {sec:T('1) بيانات العميل','1) Client details'),f:[
   CLIENT(),
   {n:'c_type',type:'radio',req:1,l:T('نوع العميل','Client type'),opts:[['شركة','Company'],['مؤسسة','Establishment'],['فرد','Individual']],help:T('يحدد ما إذا كانت الفاتورة ضريبية باسم منشأة أم باسم فرد.','Decides whether the invoice is a tax invoice to an entity or to a person.')},
   {n:'c_vat',type:'text',ltr:1,num:1,l:T('الرقم الضريبي','VAT number'),hint:T('15 رقم','15 digits'),help:T('اختياري الآن، ويُستكمل قبل إصدار الفاتورة الضريبية للشركة أو المؤسسة.','Optional now; completed before the tax invoice is issued.')},
   {n:'c_mob',type:'tel',req:1,l:T('جوال العميل','Client mobile'),help:T('10 أرقام ويبدأ بـ 05 أو 01.','10 digits starting with 05 or 01.')},
   {n:'c_mail',type:'email',l:T('إيميل العميل','Client e-mail'),help:T('اختياري — لنرسل إليه الفاتورة.','Optional — to send the invoice.')},
   {n:'c_city',type:'text',req:1,l:T('المدينة','City')},
   PROJECT(),
   {n:'c_site',type:'text',l:T('موقع التسليم / التركيب','Delivery / installation site'),hint:T('الحي — الشارع — لوكيشن','District — street — location pin'),help:T('اختياري — اكتبه إن كان متاحًا عند وجود تركيب أو توصيل.','Optional — add it if available for installation or delivery.'),}
  ]},
  {sec:T('2) المطلوب','2) What is required'),f:[
   {n:'i_scope',type:'radio',req:1,l:T('نوع العمل','Scope'),opts:[['توريد فقط','Supply only'],['توريد وتركيب','Supply & install'],['تركيب فقط','Install only'],['صيانة','Maintenance'],['أعمال أخرى','Other works']],help:T('يحدد ما إذا كنا سنسعّر المواد فقط أم المواد والتركيب أم العمالة فقط.','Decides whether we price materials only, materials + installation, or labour only.')},
   {n:'i_items',type:'items',req:1,l:T('البنود','Items'),add:T('➕ إضافة بند','➕ Add item'),
    cols:[{n:'desc',l:T('الوصف','Description'),w2:1,req:1},{n:'brand',l:T('العلامة التجارية (إن كانت محددة)','Brand (if set)')},{n:'qty',l:T('الكمية','Qty'),type:'num',req:1},{n:'unit',l:T('الوحدة','Unit'),type:'select',opts:UNITS},{n:'note',l:T('ملاحظة','Note'),w2:1}],
    help:T('كل ما يريده العميل في صف مستقل: الوصف والكمية. والعلامة التجارية إذا حدّدها العميل.','Each thing the client wants on its own row: description and quantity, plus brand if the client set one.'),
    cond:T('الوصف والكمية إلزاميان في كل صف.','Description and quantity are required on every row.')},
   {n:'i_file',type:'file',multi:1,l:T('ملف أو صور داعمة','Supporting file / photos'),hint:T('اختياري — طلب العميل، صور الموقع، كتالوج','Optional — client request, site photos, catalogue'),help:T('اختياري. أي معلومة توضّح المطلوب.','Optional. Anything that clarifies the request.')}
  ]},
  {sec:T('3) الدفع والتسليم','3) Payment & delivery'),f:[
   {n:'i_pay',type:'radio',req:1,l:T('طريقة الدفع التي يريدها العميل','Payment method the client wants'),opts:[['كاش أو تحويل قبل التوريد','Cash / transfer before supply'],['دفعة مقدمة والباقي عند التسليم','Advance + balance on delivery'],['آجل','Deferred (credit)']],help:T('تحدد شروط الدفع التي ستُكتب في الفاتورة.','Sets the payment terms written on the invoice.')},
   {n:'i_adv',type:'int',req:1,show:{f:'i_pay',in:['دفعة مقدمة والباقي عند التسليم']},l:T('نسبة الدفعة المقدمة %','Advance %')},
   {n:'i_credit',type:'textarea',req:1,show:{f:'i_pay',in:['آجل']},l:T('مدة الآجل وسببه','Credit period and reason'),help:T('الدفع الآجل يحتاج إلى موافقة م. شريف فتحي — اكتب المدة والسبب.','Credit needs Eng. Sherif Fathi\'s approval — state the period and the reason.')},
   {n:'i_date',type:'date',l:T('موعد التسليم الذي يطلبه العميل','Delivery date the client wants'),help:T('اختياري.','Optional.')}
  ]},
  NOTES()
 ]};

/* ===== 07) تعميد عرض سعر فاتورة ===== */
F['invoice-taameed']={id:'invoice-taameed',no:'07',icon:'✅',acc:'#1d4ea3',
 title:T('طلب تعميد عرض سعر فاتورة','Invoice Quotation Assignment'),
 short:T('تعميد عرض سعر فاتورة','Invoice assignment'),
 majed:T('تعميد عرض سعر فاتورة','Invoice quotation assignments'),
 card:T('وافق العميل على عرض الفاتورة — يُعمَّد ويُضاف إلى «العقود الجارية» مثل العقد','The client approved the invoice quote — it is assigned and goes to «Running Contracts» like a contract'),
 about:T('بعد موافقة العميل على عرض سعر الفاتورة، يُعمِّد هذا الطلب الفاتورة ويعاملها معاملة العقد تمامًا وتُضاف إلى «العقود الجارية». ويجب أن تكون الدفعة المقدمة مسدّدة، أو أن تطلب استثناءً بقرار م. شريف فتحي.',
  'Once the client approves the invoice quotation, this request assigns it; from then on it is treated exactly like a contract and goes to «Running Contracts». The advance must be paid, or you request an exception decided by Eng. Sherif Fathi.'),
 name:['q_ref','p_name','c_name'],
 secs:[
  {sec:T('1) العرض','1) The quotation'),f:[
   {n:'q_ref',type:'text',ltr:1,req:1,l:T('رقم عرض سعر الفاتورة + الريفيجن','Invoice quotation No. + revision'),hint:T('مثال: 261150 – R1','e.g. 261150 – R1'),help:T('آخر مراجعة (ريفيجن) وافق عليها العميل.','The last revision the client approved.')},
   CLIENT(),PROJECT(),
   {n:'q_ok',type:'radio',req:1,l:T('موافقة العميل','Client approval'),opts:[['عرض موقّع من العميل','Quotation signed by client'],['رسالة موافقة','Approval message'],['أمر شراء (PO)','Purchase order (PO)']],help:T('يلزم اختيار واحد من الثلاثة، ويُرفع مستنده أدناه.','One of the three is required, and its document is uploaded below.')},
   {n:'q_po',type:'text',ltr:1,req:0,show:{f:'q_ok',in:['أمر شراء (PO)']},l:T('رقم أمر الشراء','PO number')},
   {n:'q_doc',type:'file',req:0,l:T('مستند الموافقة','Approval document'),hint:T('العرض الموقّع أو رسالة الموافقة أو أمر الشراء — PDF أو صورة','Signed quotation, approval message or PO — PDF or image'),help:T('الإثبات الرسمي لموافقة العميل. ويُدمج داخل ملف الـPDF نفسه.','Official proof of approval. It is merged into the same PDF.')}
  ]},
  {sec:T('2) الدفعة المقدمة','2) Advance payment'),f:[
   {n:'p_paid',type:'radio',req:1,l:T('حالة الدفعة','Payment status'),opts:[['مسدّدة بالكامل','Fully paid'],['دفعة مقدمة مسدّدة','Advance paid'],['غير مسدّدة','Not paid']],help:T('تحدد ما إذا كان التعميد سيمضي مباشرة أم يحتاج إلى استثناء.','Decides whether the assignment proceeds now or needs an exception.')},
   {n:'p_amt',type:'amount',req:1,show:{f:'p_paid',in:['مسدّدة بالكامل','دفعة مقدمة مسدّدة']},l:T('المبلغ المسدّد (ريال)','Amount paid (SAR)')},
   {n:'p_rcpt',type:'file',req:0,show:{f:'p_paid',in:['مسدّدة بالكامل','دفعة مقدمة مسدّدة']},l:T('مستند الدفع','Payment document'),hint:T('إيصال تحويل أو شيك أو سند قبض','Transfer receipt, cheque or receipt voucher')},
   {n:'x_req',type:'radio',req:1,show:{f:'p_paid',in:['غير مسدّدة']},l:T('هل تطلب استثناءً — التعميد قبل السداد؟','Request an exception — assign before payment?'),opts:YN,help:T('التعميد قبل السداد بقرار م. شريف فتحي فقط. وإذا كانت الإجابة «لا» يُرفض الطلب حتى تُسدَّد الدفعة.','Assigning before payment is Eng. Sherif Fathi\'s decision only. If «No», the request is rejected until payment.')},
   {n:'x_why',type:'textarea',req:1,show:{f:'x_req',in:['نعم'],and:{f:'p_paid',in:['غير مسدّدة']}},l:T('سبب الاستثناء','Reason for the exception')},
   {n:'x_date',type:'date',req:0,show:{f:'x_req',in:['نعم'],and:{f:'p_paid',in:['غير مسدّدة']}},l:T('تاريخ السداد المتوقع','Expected payment date')}
  ]},
  {sec:T('3) التنفيذ','3) Execution'),f:[
   {n:'w_start',type:'date',req:0,l:T('التاريخ المتوقع لبدء التوريد / التنفيذ','Expected start of supply / works'),help:T('وعليه يُبنى الجدول الزمني والتدفق النقدي (الكاش فلو) في «العقود الجارية».','Used to build the schedule and cash flow in «Running Contracts».')},
   {n:'w_days',type:'int',req:0,l:T('مدة التنفيذ المتوقعة (يوم)','Expected duration (days)')}
  ]},
  NOTES(1)
 ],
 rules:[{if:{f:'p_paid',in:['غير مسدّدة'],and:{f:'x_req',in:['لا']}},reason:T('الدفعة غير مسدّدة ولا يوجد طلب استثناء — ارفع الطلب بعد السداد','Payment not made and no exception requested — submit after payment')}]};

/* ===== 08) الخطابات ===== */
F.letter={id:'letter',no:'08',icon:'✉️',acc:'#5a2b90',
 title:T('طلب خطاب','Letter Request'),
 short:T('خطاب','Letter'),
 majed:T('الخطابات','Letters'),
 card:T('خطابات غير مالية — إنذار، تمديد، توقف أعمال، رد على خطاب…','Non-financial letters — warning, extension, work stoppage, reply…'),
 about:T('هذا النموذج لأي خطاب «غير مالي» تريد نفال إرساله — مثل إنذار لعميل، أو طلب تمديد، أو إشعار بتوقف الأعمال، أو رد على خطاب وارد إلينا. ولأي مطالبة مالية (دفعة، مستخلص، محتجزات) استخدم «طلب مطالبة مالية».',
  'Use this form for any NON-financial letter Nefal should send — e.g. a warning to a client, an extension request, a work-stoppage notice, or a reply to a letter we received. Anything about money (payment, progress claim, retention) goes in «Financial Claim Request».'),
 name:['l_kind','p_name','l_to'],
 secs:[
  {sec:T('1) نوع الخطاب','1) Letter type'),f:[
   {n:'l_kind',type:'radio',req:1,l:T('نوع الخطاب','Letter type'),opts:[['إنذار','Warning'],['طلب تمديد مدة','Time extension request'],['إشعار توقف أعمال','Work stoppage notice'],['طلب تسليم موقع','Site handover request'],['رد على خطاب','Reply to a letter'],['طلب اجتماع','Meeting request'],['تعريف وتأهيل','Introduction / prequalification'],['مخالصة / فسخ عقد (خطاب العميل)','Release / contract termination (client letter)'],['أخرى','Other']],help:T('يحدد شكل الخطاب وصيغته القانونية.','Sets the letter\'s format and legal wording.')},
   {n:'l_kind_o',type:'text',req:1,show:{f:'l_kind',in:['أخرى']},l:T('اكتب نوع الخطاب','Letter type')},
   {n:'l_rel',type:'file',multi:1,req:1,show:{f:'l_kind',in:['مخالصة / فسخ عقد (خطاب العميل)']},l:T('ارفع خطاب المخالصة / فسخ العقد كما وصل من العميل','Upload the release / termination letter as received from the client'),help:T('أمر 383: يُرفع خطاب العميل كما هو، ويعتمده م. شريف بتوقيعه، ثم تعود نسخة موقّعة إلى أ. ماجد.','Order 383: upload the client letter as is; Eng. Sherif approves it with his signature, then a signed copy returns to Majed.')},
   {n:'l_in',type:'file',req:0,show:{f:'l_kind',in:['رد على خطاب']},l:T('الخطاب الوارد إلينا','The letter we received'),help:T('اختياري — أرفقه إن وُجد ليُكتب الرد عليه نقطة بنقطة.','Optional — attach it if available so the reply answers it point by point.')}
  ]},
  {sec:T('2) إلى من؟','2) Addressed to'),f:[
   {n:'l_to',type:'text',req:1,l:T('الجهة المرسل إليها','Recipient (organisation)'),help:T('اسم الشركة أو الجهة كما هو رسميًا.','Official name of the company or body.')},
   {n:'l_att',type:'text',l:T('اسم وصفة المستلم','Recipient name & title'),hint:T('مثال: م. أحمد — مدير المشروع','e.g. Eng. Ahmed — Project Manager'),help:T('اختياري، لكنه يضمن وصول الخطاب إلى الشخص الصحيح.','Optional, but makes the letter reach the right person.')},
   PROJECT(),CONTRACT_NO(0)
  ]},
  {sec:T('3) محتوى الخطاب','3) Content'),f:[
   {n:'l_subj',type:'text',req:1,show:{f:'l_kind',in:['إنذار','طلب تمديد مدة','إشعار توقف أعمال','طلب تسليم موقع','رد على خطاب','طلب اجتماع','تعريف وتأهيل','أخرى']},l:T('موضوع الخطاب','Subject'),hint:T('سطر واحد','One line'),help:T('العنوان الذي سيُكتب في «الموضوع».','The line written as «Subject».')},
   {n:'l_body',type:'textarea',req:1,show:{f:'l_kind',in:['إنذار','طلب تمديد مدة','إشعار توقف أعمال','طلب تسليم موقع','رد على خطاب','طلب اجتماع','تعريف وتأهيل','أخرى']},l:T('ما الذي نريد قوله؟','What should the letter say?'),hint:T('اكتب النقاط والتواريخ والأرقام — ونحن نصوغ الخطاب','Write the points, dates and numbers — we draft the wording'),help:T('الوقائع والطلبات بالترتيب وبالتواريخ. ونحن نصوغها بصيغة رسمية.','The facts and demands in order, with dates. We put them in formal wording.')},
   {n:'l_files',type:'file',multi:1,l:T('مستندات داعمة','Supporting documents'),hint:T('اختياري — صور، محاضر، رسائل','Optional — photos, minutes, messages')},
   {n:'l_lang',type:'radio',req:1,show:{f:'l_kind',in:['إنذار','طلب تمديد مدة','إشعار توقف أعمال','طلب تسليم موقع','رد على خطاب','طلب اجتماع','تعريف وتأهيل','أخرى']},l:T('لغة الخطاب','Language'),opts:[['عربي','Arabic'],['إنجليزي','English'],['عربي وإنجليزي','Arabic & English']]},
   {n:'l_send',type:'radio',req:1,show:{f:'l_kind',in:['إنذار','طلب تمديد مدة','إشعار توقف أعمال','طلب تسليم موقع','رد على خطاب','طلب اجتماع','تعريف وتأهيل','أخرى']},l:T('طريقة التسليم','Delivery method'),opts:[['إيميل','E-mail'],['ورقي مختوم','Stamped hard copy'],['كلاهما','Both']]},
   {n:'l_mail',type:'email',req:0,show:{f:'l_send',in:['إيميل','كلاهما']},l:T('إيميل المستلم','Recipient e-mail')},
   {n:'l_urg',type:'radio',req:0,l:T('درجة الاستعجال','Urgency'),opts:[['عادي','Normal'],['عاجل','Urgent']]}
  ]},
  NOTES()
 ]};

/* ===== 09) المطالبات المالية ===== */
F.claim={id:'claim',no:'09',icon:'💰',acc:'#a11d1d',
 title:T('طلب مطالبة مالية','Financial Claim Request'),
 short:T('مطالبة مالية','Financial claim'),
 majed:T('المطالبات المالية','Financial claims'),
 card:T('تحصيل دفعة، مستخلص، محتجزات، أو أي مطالبة مالية','Collecting a payment, progress claim, retention or any money claim'),
 about:T('هذا النموذج لأي مطالبة مالية من العميل: دفعة حسب العقد، أو مستخلص أعمال منفذة، أو دفعة مقدمة، أو محتجزات، أو قيمة إضافات معتمدة. ونحن نُعدّ خطاب المطالبة / المستخلص والفاتورة.',
  'Use this form for any money claim to the client: a contract payment, a progress claim for executed works, an advance, retention, or the value of approved variations. We prepare the claim letter / progress claim and the invoice.'),
 name:['m_kind','p_name','k_no'],
 secs:[
  {sec:T('1) العقد','1) Contract'),f:[CONTRACT_NO(1),CLIENT(),PROJECT()]},
  {sec:T('2) المطالبة','2) The claim'),f:[
   {n:'m_kind',type:'radio',req:1,l:T('نوع المطالبة','Claim type'),opts:[['دفعة حسب العقد','Contract payment'],['مستخلص أعمال منفذة','Progress claim'],['دفعة مقدمة','Advance payment'],['محتجزات (ضمان)','Retention'],['قيمة إضافات معتمدة','Approved variations'],['أخرى','Other']],help:T('يحدد المستندات الواجب إرفاقها مع المطالبة.','Decides which documents must go with the claim.')},
   {n:'m_kind_o',type:'text',req:1,show:{f:'m_kind',in:['أخرى']},l:T('اكتب نوع المطالبة','Claim type')},
   {n:'m_no',type:'text',ltr:1,req:1,show:{f:'m_kind',in:['دفعة حسب العقد','مستخلص أعمال منفذة']},l:T('رقم الدفعة / المستخلص','Payment / claim No.'),hint:T('مثال: الدفعة الثانية — مستخلص 3','e.g. 2nd payment — claim No. 3')},
   {n:'m_pct',type:'int',req:0,show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('نسبة الإنجاز %','Progress %')},
   {n:'m_from',type:'date',show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('فترة المستخلص — من','Claim period — from')},
   {n:'m_to',type:'date',show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('فترة المستخلص — إلى','Claim period — to')},
   {n:'m_amt',type:'amount',req:1,l:T('المبلغ المطلوب (ريال)','Amount claimed (SAR)'),help:T('المبلغ المطالب به في هذه المطالبة.','The amount claimed in this claim.')},
   {n:'m_vat',type:'radio',req:1,l:T('هذا المبلغ','This amount is'),opts:VAT},
   {n:'m_prev',type:'amount',l:T('المبالغ المحصّلة سابقًا على العقد (ريال)','Already collected on this contract (SAR)'),help:T('اختياري — يساعد في مراجعة الرصيد.','Optional — helps check the balance.')},
   {n:'m_due',type:'date',l:T('تاريخ الاستحقاق','Due date'),help:T('اختياري.','Optional.')}
  ]},
  {sec:T('3) المستندات','3) Documents'),f:[
   {n:'m_boq',type:'file',multi:1,req:0,show:{f:'m_kind',in:['مستخلص أعمال منفذة']},l:T('حصر الكميات المنفذة','Executed quantities'),help:T('وبدونه لا يُعدّ المستخلص.','The progress claim cannot be prepared without it.')},
   {n:'m_hand',type:'file',req:0,show:{f:'m_kind',in:['محتجزات (ضمان)']},l:T('محضر الاستلام','Handover certificate'),help:T('لا يُطالب بالمحتجزات إلا بعد الاستلام.','Retention is claimed only after handover.')},
   {n:'m_var',type:'file',req:0,show:{f:'m_kind',in:['قيمة إضافات معتمدة']},l:T('اعتماد الإضافات','Variation approval')},
   {n:'m_files',type:'file',multi:1,l:T('مستندات أخرى','Other documents'),hint:T('اختياري — صور، محاضر، فواتير سابقة','Optional — photos, minutes, earlier invoices')}
  ]},
  NOTES()
 ]};

/* ===== 10) طلبات اعتماد شراء المواد ===== */
F.purchase={id:'purchase',no:'10',icon:'🛒',acc:'#00796b',
 title:T('طلب اعتماد شراء مواد','Material Purchase Approval Request'),
 short:T('اعتماد شراء مواد','Purchase approval'),
 majed:T('طلبات اعتماد شراء المواد','Material purchase approvals'),
 card:T('مواد يلزم شراؤها لمشروع — تُعتمد قبل الشراء','Materials a project needs — approved before buying'),
 about:T('هذا النموذج عندما يحتاج مشروع إلى شراء مواد، ويجب اعتماد الشراء من قبلنا أولًا. اكتب المواد والكميات وموعد الحاجة إليها في الموقع، وارفع عرض المورد إن وُجد. وإذا كنت قد اشتريت بالفعل فاستخدم «طلب اعتماد فاتورة».',
  'Use this form when a project needs materials bought and the purchase must be approved by us first. List the materials, quantities and when they are needed on site, and upload the supplier quote if any. Already bought something? Use «Invoice Approval Request».'),
 name:['p_name','k_no'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[PROJECT(),CONTRACT_NO(1),
   {n:'pu_why',type:'radio',req:1,l:T('سبب الشراء','Reason for buying'),opts:[['حسب العقد','Per contract'],['إضافات معتمدة','Approved variations'],['بديل لمادة تالفة أو مفقودة','Replacing damaged / lost material'],['أخرى','Other']],help:T('يحدد ما إذا كان هذا الشراء على حساب العقد أم الإضافات أم تكلفة زائدة.','Shows whether the purchase is under the contract, a variation, or an extra cost.')},
   {n:'pu_why_o',type:'text',req:1,show:{f:'pu_why',in:['أخرى','بديل لمادة تالفة أو مفقودة']},l:T('اشرح السبب','Explain'),help:T('في حالة البديل: ما الذي تلف أو فُقد وكيف.','For replacements: what was damaged or lost and how.')}
  ]},
  {sec:T('2) المواد','2) Materials'),f:[
   {n:'pu_items',type:'items',req:1,l:T('المواد المطلوبة','Materials required'),add:T('➕ إضافة مادة','➕ Add material'),
    cols:[{n:'desc',l:T('الوصف','Description'),w2:1,req:1},{n:'spec',l:T('الماركة / المواصفة','Brand / spec')},{n:'qty',l:T('الكمية','Qty'),type:'num',req:1},{n:'unit',l:T('الوحدة','Unit'),type:'select',req:1,opts:UNITS}],
    help:T('كل مادة في صف: الوصف والكمية والوحدة.','One material per row: description, quantity and unit.'),cond:T('الوصف والكمية والوحدة إلزامية في كل صف.','Description, quantity and unit are required on every row.')},
   {n:'pu_list',type:'file',multi:1,l:T('قائمة المواد أو جدول الكميات','Material list or BOQ'),hint:T('اختياري — إذا كانت المواد كثيرة فارفع القائمة: Excel أو PDF أو صورة','Optional — if there are many materials upload the list: Excel, PDF or image'),help:T('اختياري. إذا كانت قائمة المواد طويلة فارفعها ملفًا مع الطلب.','Optional. If the material list is long, upload it as a file with the request.')},
   {n:'pu_cons',type:'radio',req:1,l:T('المادة معتمدة من الاستشاري / العميل؟','Approved by consultant / client?'),opts:[['معتمدة','Approved'],['لا تزال بانتظار الاعتماد','Awaiting approval'],['لا يتطلب اعتمادًا','No approval needed']],help:T('لا نشتري مادة لا تزال بانتظار الاعتماد إلا بقرار.','Material awaiting approval is not bought without a decision.')},
   {n:'pu_appr',type:'file',multi:1,show:{f:'pu_cons',in:['معتمدة']},l:T('اعتماد الاستشاري / العميل للمادة','Consultant / client material approval'),hint:T('اختياري — نموذج اعتماد المواد أو رسالة الموافقة','Optional — material approval form or approval message')}
  ]},
  {sec:T('3) المورد والتسليم','3) Supplier & delivery'),f:[
   {n:'pu_q',type:'radio',req:1,l:T('هل يوجد عرض سعر من مورد؟','Is there a supplier quotation?'),opts:YN},
   {n:'pu_sup',type:'text',req:0,show:{f:'pu_q',in:['نعم']},l:T('اسم المورد','Supplier name')},
   {n:'pu_qf',type:'file',multi:1,req:0,show:{f:'pu_q',in:['نعم']},l:T('عرض سعر المورد','Supplier quotation')},
   {n:'pu_val',type:'amount',show:{f:'pu_q',in:['نعم']},l:T('قيمة العرض (ريال)','Quotation value (SAR)'),help:T('اختياري.','Optional.')},
   {n:'pu_need',type:'date',req:0,l:T('مطلوبة في الموقع يوم','Needed on site by'),help:T('وعليه نرتّب أولوية الشراء.','Sets the purchase priority.')},
   {n:'pu_dlv',type:'text',req:0,l:T('مكان التسليم','Delivery place'),hint:T('الموقع أو المخزن — لوكيشن','Site or store — location pin')}
  ]},
  NOTES(1)
 ]};

/* ===== 11) الفواتير ===== */
F.bill={id:'bill',no:'11',icon:'🧮',acc:'#3b4252',
 title:T('طلب اعتماد فاتورة','Invoice Approval Request'),
 short:T('اعتماد فاتورة','Invoice approval'),
 majed:T('الفواتير','Invoices'),
 card:T('فاتورة تحتاج إلى اعتماد — مثل مشتريات المندوب أو مصروف','An invoice that needs approval — e.g. something a rep bought, or an expense'),
 about:T('هذا النموذج لاعتماد فاتورة: مشتريات لمشروع، أو مصروف (نقل، إيجار معدات)، أو فاتورة مقاول باطن. ارفع صورة الفاتورة واكتب بياناتها. أما الشراء قبل حدوثه فيُطلب عبر «طلب اعتماد شراء مواد».',
  'Use this form to approve an invoice: something bought for a project, an expense (transport, equipment hire) or a subcontractor invoice. Upload the invoice and fill in its data. Purchases BEFORE buying use «Material Purchase Approval Request».'),
 name:['b_sup','b_no','p_name'],
 secs:[
  {sec:T('1) الفاتورة','1) The invoice'),f:[
   {n:'b_kind',type:'radio',req:1,l:T('نوع الفاتورة','Invoice type'),opts:[['مشتريات مواد لمشروع','Materials for a project'],['مصروفات (نقل، إيجار معدات…)','Expenses (transport, hire…)'],['مقاول باطن','Subcontractor'],['أخرى','Other']],help:T('يحدد ما إذا كانت الفاتورة تُحمَّل على مشروع أم على المصروفات العامة.','Decides whether the invoice is charged to a project or to general expenses.')},
   {n:'b_kind_o',type:'text',req:1,show:{f:'b_kind',in:['أخرى']},l:T('اكتب نوع الفاتورة','Invoice type')},
   {n:'p_name',type:'text',reqIf:{f:'b_kind',in:['مشتريات مواد لمشروع','مقاول باطن']},l:T('اسم المشروع','Project name'),help:T('إلزامي إذا كانت الفاتورة مواد لمشروع أو لمقاول باطن — لتُحمَّل على المشروع.','Required for project materials or a subcontractor — so it is charged to the project.')},
   {n:'k_no',type:'text',ltr:1,reqIf:{f:'b_kind',in:['مشتريات مواد لمشروع','مقاول باطن']},l:T('رقم العقد','Contract No.')},
   {n:'b_sup',type:'text',req:1,l:T('اسم المورد / الجهة','Supplier / vendor')},
   {n:'b_no',type:'text',ltr:1,req:1,l:T('رقم الفاتورة','Invoice No.')},
   {n:'b_date',type:'date',req:1,l:T('تاريخ الفاتورة','Invoice date')},
   {n:'b_amt',type:'amount',req:1,l:T('المبلغ (ريال)','Amount (SAR)')},
   {n:'b_vat',type:'radio',req:1,l:T('هذا المبلغ','This amount is'),opts:VAT},
   {n:'b_file',type:'file',multi:1,req:1,l:T('صورة / ملف الفاتورة','Invoice image / file'),help:T('الفاتورة الأصلية — ولا تُعتمد بدونها.','The original invoice — it cannot be approved without it.')}
  ]},
  {sec:T('2) الدفع','2) Payment'),f:[
   {n:'b_pay',type:'radio',req:1,l:T('كيف دُفعت؟','How is it paid?'),opts:[['دفعتها من حسابي الخاص (استرداد)','I paid it (refund)'],['من العهدة','From petty cash'],['تدفعها الشركة إلى المورد','Company pays the supplier']],help:T('يحدد لمن سنعيد المبلغ أو لمن سندفع.','Decides who gets refunded or paid.')},
   {n:'b_prf',type:'file',multi:1,show:{f:'b_pay',in:['دفعتها من حسابي الخاص (استرداد)']},l:T('إثبات الدفع','Proof of payment'),hint:T('اختياري — إيصال الدفع أو صورة التحويل','Optional — payment receipt or transfer image')},
   {n:'b_dueD',type:'date',req:0,show:{f:'b_pay',in:['تدفعها الشركة إلى المورد']},l:T('تاريخ استحقاق الدفع للمورد','Due date to the supplier')},
   {n:'b_pre',type:'radio',req:1,l:T('هل اعتُمد هذا الشراء مسبقًا؟','Was this purchase approved beforehand?'),opts:YN,help:T('الأصل أن يُعتمد الشراء قبل حدوثه.','Normally a purchase is approved before it happens.')},
   {n:'b_preRef',type:'text',show:{f:'b_pre',in:['نعم']},l:T('مرجع الاعتماد','Approval reference'),hint:T('اختياري — رقم أو تاريخ طلب اعتماد الشراء','Optional — number or date of the purchase approval')},
   {n:'b_preF',type:'file',multi:1,show:{f:'b_pre',in:['نعم']},l:T('مستند الاعتماد السابق','Earlier approval document'),hint:T('اختياري — طلب الشراء المعتمد أو رسالة الموافقة','Optional — the approved purchase request or approval message')},
   {n:'b_why',type:'textarea',req:1,show:{f:'b_pre',in:['لا']},l:T('لماذا اشتُريت دون اعتماد؟','Why was it bought without approval?')}
  ]},
  NOTES(1)
 ]};

/* ===== 12) طلبات التنفيذ ===== */
F.execution={id:'execution',no:'12',icon:'🛠️',acc:'#0b5d3b',
 title:T('طلب تنفيذ أعمال','Works Execution Request'),
 short:T('تنفيذ أعمال','Execution'),
 majed:T('طلبات التنفيذ','Execution requests'),
 card:T('طلب نزول فريق التنفيذ للموقع على عقد معمّد','Request to send the site team to work on an assigned contract'),
 about:T('هذا النموذج لطلب بدء أعمال التنفيذ (أو استكمالها) في موقع على عقد معمَّد: ما الأعمال، وفي أي جزء، وهل الموقع جاهز أم لا، ومن مسؤول الموقع لدى العميل.',
  'Use this form to ask the execution team to start (or continue) works on site for an assigned contract: which works, which part, whether the site is ready, and who the client\'s site contact is.'),
 name:['k_no','p_name','c_name'],
 secs:[
  {sec:T('1) العقد والموقع','1) Contract & site'),f:[CONTRACT_NO(1),CLIENT(),PROJECT(),
   {n:'e_site',type:'text',req:1,l:T('موقع المشروع','Site location'),hint:T('المدينة — الحي — لينك اللوكيشن','City — district — location link'),help:T('ليصل الفريق إلى الموقع.','So the team can find the site.')}]},
  {sec:T('2) الأعمال المطلوبة','2) Works required'),f:[
   {n:'e_works',type:'check',req:1,l:T('نوع الأعمال','Type of works'),hint:T('يمكنك اختيار أكثر من نوع','You can pick more than one'),opts:[['تأسيس نحاس','Copper piping (first fix)'],['تركيب وحدات','Unit installation'],['داكت','Duct'],['جريلات وفتحات','Grilles & diffusers'],['كهرباء وتحكم','Electrical & controls'],['تشغيل واختبار','Testing & commissioning'],['صيانة','Maintenance'],['أخرى','Other']],help:T('يحدد نوع الفنيين والمعدات التي ستنزل إلى الموقع.','Decides which technicians and tools go to site.')},
   {n:'e_works_o',type:'text',req:1,show:{f:'e_works',has:['أخرى']},l:T('اكتب الأعمال','Describe the works')},
   {n:'e_part',type:'textarea',req:1,l:T('الجزء المطلوب تنفيذه','Part to execute'),hint:T('الأدوار / الشقق / المنطقة — بالتفصيل','Floors / units / zone — in detail'),help:T('المكان الذي سنعمل فيه هذه المرة بالضبط.','Exactly where we work this time.')},
   {n:'e_start',type:'date',req:1,l:T('التاريخ المطلوب لبدء التنفيذ','Requested start date')}
  ]},
  {sec:T('3) جاهزية الموقع','3) Site readiness'),f:[
   {n:'e_ready',type:'radio',req:1,l:T('هل الموقع جاهز للعمل؟','Is the site ready?'),opts:[['جاهز','Ready'],['جاهز جزئيًا','Partly ready'],['غير جاهز','Not ready']],help:T('لا ننزل فريقًا إلى موقع غير جاهز — وهذا يوفّر أيام عمل ضائعة.','We do not send a team to a site that is not ready — avoids wasted days.')},
   {n:'e_gap',type:'textarea',req:0,show:{f:'e_ready',in:['جاهز جزئيًا','غير جاهز']},l:T('ما النواقص في الموقع؟','What is missing on site?'),hint:T('سقف، لياسة، كهرباء، مداخل…','Ceiling, plaster, power, access…')},
   {n:'e_mat',type:'radio',req:1,l:T('هل المواد في الموقع؟','Materials on site?'),opts:[['موجودة','Available'],['جزء منها','Partly'],['غير موجودة','Not available']],help:T('إذا لم تكن المواد متوفرة نرتّب التوريد قبل نزول الفريق.','If not available we arrange supply before the team.')},
   {n:'e_dwg',type:'radio',req:1,l:T('هل توجد مخططات معتمدة للتنفيذ؟','Approved shop drawings?'),opts:YN},
   {n:'e_dwgf',type:'file',multi:1,req:0,show:{f:'e_dwg',in:['نعم']},l:T('المخططات المعتمدة','Approved drawings'),hint:T('PDF أو DXF','PDF or DXF')},
   {n:'e_photos',type:'file',multi:1,l:T('صور الموقع','Site photos'),hint:T('اختياري','Optional')}
  ]},
  {sec:T('4) مسؤول الموقع عند العميل','4) Client site contact'),f:[
   {n:'e_cn',type:'text',req:0,l:T('الاسم','Name'),help:T('الشخص الذي سيتواصل معه الفريق في الموقع.','Whom the team calls on site.')},
   {n:'e_cm',type:'tel',req:0,l:T('الجوال','Mobile')}
  ]},
  NOTES(1)
 ]};

/* ===== 13) طلب خدمات (إجازة / بدل سكن / سلفة / تذكرة …) — النموذج الجاهز بيتعبّى برة ويترفع هنا ===== */
F.services={id:'services',no:'13',icon:'🧾',acc:'#8a4b00',
 title:T('طلب خدمات','Services Request'),
 short:T('طلب خدمات','Services'),
 majed:T('طلب خدمات','Services requests'),
 card:T('إجازة، بدل سكن، سلفة، تذكرة سفر… — اكتب الاسم ونوع الطلب وارفع النموذج','Leave, housing allowance, advance, travel ticket… — enter the name and type, and upload the filled form'),
 about:T('اكتب اسمك ونوع الطلب، وارفع نموذج طلب الخدمات الجاهز بعد تعبئته. يصل الطلب إلى الإدارة، وعند اعتماده يُحفظ لدى أ. ماجد في قسم «طلب خدمات».',
  'Enter your name and the request type, then upload the ready services form after filling it in. The request goes to management and, once approved, is filed at Majed under «Services requests».'),
 name:['s_emp','s_type'],
 secs:[
  {sec:T('1) الاسم ونوع الطلب','1) Name & request type'),f:[
   {n:'s_emp',type:'text',req:1,l:T('اسم صاحب الطلب (الموظف)','Name of the person the request is for'),help:T('اسم صاحب الطلب (الموظف) كما هو في ملفه — وعليه يُسجَّل الطلب لدى ماجد.','The name of the person the request is for, as in the employee file — the request is filed under it at Majed.')},
   {n:'s_type',type:'radio',req:1,l:T('نوع الطلب','Request type'),opts:[['إجازة','Leave'],['بدل سكن','Housing allowance'],['سلفة','Salary advance'],['تذكرة سفر','Travel ticket'],['أخرى','Other']],help:T('اختر نوعًا واحدًا في كل طلب. وإذا احتجت إلى أكثر من خدمة فأرسل طلبًا لكل خدمة.','Pick one type per request. For more than one service send a request for each.')},
   {n:'s_other',type:'text',req:1,show:{f:'s_type',in:['أخرى']},l:T('اكتب نوع الطلب','Describe the request')}
  ]},
  {sec:T('2) نموذج الطلب','2) The request form'),f:[
   {n:'s_file',type:'file',multi:1,req:1,l:T('ارفع نموذج الطلب بعد التعبئة','Upload the filled request form'),hint:T('PDF أو صورة','PDF or image'),help:T('نموذج طلب الخدمات الجاهز بعد تعبئته — وبدونه يُرفض الطلب.','The ready services form, filled in — the request is rejected without it.')}
  ]},
  NOTES(1)
 ]};

/* ===== 14) طلب اتصال عميل — لماجد بس (مش في صفحة النماذج المجمّعة): بيرفع نموذج طلب الاتصال الجاهز ويوصل لـ م. شريف يحوّله للمندوب ===== */
F.callreq={oneOf:['c_mob','c_mail'],oneOfMsg:T('جوال العميل أو بريده الإلكتروني','Client mobile or e-mail'),id:'callreq',no:'14',icon:'📞',acc:'#1b5e8a',
 title:T('طلب اتصال عميل','Client Call Request'),
 short:T('طلب اتصال عميل','Client call'),
 majed:T('طلبات اتصال العملاء','Client call requests'),
 card:T('عميل اتصل ويطلب عرض سعر — ارفع نموذج طلب الاتصال الجاهز','A client called asking for a quotation — upload the ready call-request form'),
 flow:T('<b>كيف يسير الطلب؟</b> تملأ الطلب وترفع نموذج طلب الاتصال ← يصل إلى م. شريف فتحي ← يحوّله إلى المندوب المسؤول عن العميل.','<b>How the request moves:</b> fill it in and upload the call-request form → it reaches Eng. Sherif Fathi → he passes it to the responsible sales rep.'),
 about:T('هذا النموذج عندما يتصل عميل ويطلب عرض سعر. اكتب رقم طلب الاتصال وبيانات العميل، وارفع نموذج «طلب اتصال عميل» الجاهز بعد تعبئته.',
  'Use this form when a client calls and asks for a quotation. Enter the call number and the client details, and upload the ready «Client Call Request» form after filling it in.'),
 name:['c_callno','c_name'],
 secs:[
  {sec:T('1) الاتصال والعميل','1) Call & client'),f:[
   {n:'c_callno',type:'text',ltr:1,req:1,l:T('رقم اتصال العميل','Client call number'),hint:T('الرقم المكتوب على نموذج طلب الاتصال — مثال: 920','The number written on the call-request form — e.g. 920'),help:T('هذا هو الرقم الذي يكتبه المندوب لاحقًا في نموذج طلب عرض السعر — وبدونه يُرفض الطلب.','The rep later enters this number in the quotation request form — without it the request is rejected.')},
   {n:'c_name',type:'text',req:1,l:T('اسم العميل','Client name')},
   {n:'c_mob',type:'tel',l:T('جوال العميل','Client mobile'),help:T('10 أرقام ويبدأ بـ 05 أو 01. يكفي الجوال أو البريد الإلكتروني.','10 digits starting with 05 or 01. A mobile or an e-mail is enough.')},
   {n:'c_mail',type:'email',l:T('إيميل العميل','Client e-mail'),help:T('يكفي الجوال أو البريد الإلكتروني، ويمكن كتابة الاثنين.','A mobile or an e-mail is enough; you may enter both.')},
   {n:'c_proj',type:'text',l:T('اسم المشروع (إن كان معروفًا)','Project name (if known)')}
  ]},
  {sec:T('2) المندوب','2) Sales rep'),f:[
   {n:'c_for',type:'select',l:T('المندوب المطلوب (إذا حدده العميل)','Requested rep (if the client named one)'),opts:[['تيسير الدباغ','Tayseer Al-Dabbagh'],['شريف جبر','Sherif Gabr'],['معتز حسين آغا','Moataz Hussein Agha'],['عامر شهزاد','Amer Shahzad'],['عمر فتحي','Omar Fathi'],['مؤمن عادل','Moamen Adel'],['حازم كرزون','Hazem Karzoun'],['يوسف الدسوقي','Yousef Eldesouky'],['محمد سامي','Mohamed Sami']],hint:T('اختياري — إذا لم يُحدَّد فإن م. شريف هو من يختار','Optional — if none, Eng. Sherif assigns')}
  ]},
  {sec:T('3) نموذج طلب الاتصال','3) The call-request form'),f:[
   {n:'c_file',type:'file',multi:1,req:1,l:T('ارفع نموذج طلب الاتصال بعد التعبئة','Upload the filled call-request form'),hint:T('PDF أو صورة — يمكنك أن ترفع معه أي مرفقات من العميل','PDF or image — you can add any attachments from the client'),help:T('نموذج طلب اتصال العميل الجاهز بعد تعبئته — وبدونه يُرفض الطلب.','The ready client call-request form, filled in — the request is rejected without it.')}
  ]},
  NOTES(1)
 ]};

/* ===== 15) إرسال مخططات تنفيذية — م. أحمد سعد (الدراسات والتصميم) وفريقه: المخططات بتتحصر والأرباح الفعلية على «العقود الجارية» بتتبني على حصرها ===== */
F.drawings={id:'drawings',no:'15',icon:'📐',acc:'#2d5a3d',
 title:T('إرسال مخططات تنفيذية','Shop Drawings Submission'),
 short:T('مخططات تنفيذية','Shop drawings'),
 majed:T('المخططات التنفيذية','Shop drawings'),
 card:T('ارفع المخططات التنفيذية للمشروع — تُحصر، وعلى أساسها تُحسب أرباح العقد','Upload the project shop drawings — they are quantified and the contract profit is built on them'),
 flow:T('<b>كيف يسير الطلب؟</b> ترفع المخططات ← تصل إلى م. شريف فتحي ← نُعدّ الدراسة والحصر الكامل ← تُحسب أرباح العقد في «العقود الجارية» على أساس حصر المخططات التنفيذية.','<b>How the request moves:</b> upload the drawings → they reach Eng. Sherif Fathi → full study and quantity take-off → the contract profit in «Running Contracts» is calculated on the shop-drawing take-off.'),
 about:T('هذا النموذج لإرسال المخططات التنفيذية الخاصة بمشروع أو عقد. اكتب اسم المشروع ورقم العقد، وارفع الملفات. تُحصر المخططات بالكامل، وعلى أساس هذا الحصر تُحسب أرباح العقد.',
  'Use this form to send the shop drawings of a project or contract. Enter the project name and contract number and upload the files. The drawings are fully quantified and the contract profit is calculated on that take-off.'),
 name:['d_proj','d_rev'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[
   {n:'d_proj',type:'text',req:1,l:T('اسم المشروع','Project name'),help:T('اسم المشروع كما هو في العقد أو عرض السعر.','The project name as written in the contract or quotation.')},
   {n:'d_ref',type:'text',ltr:1,l:T('رقم العقد أو عرض السعر','Contract or quotation number'),hint:T('اختياري — يساعدنا على ربطها بالعقد الجاري','Optional — helps us link it to the running contract')},
   {n:'d_rev',type:'text',ltr:1,l:T('رقم الإصدار أو المراجعة (إن كان معروفًا)','Revision (if known)'),hint:T('مثال: R0 أو R1','e.g. R0 or R1')},
   {n:'d_disc',type:'radio',req:1,l:T('نوع المخططات','Drawings type'),opts:[['تكييف وتهوية','HVAC'],['كهرباء','Electrical'],['سباكة وصرف','Plumbing & drainage'],['مكافحة حريق','Fire fighting'],['أخرى','Other']]},
   {n:'d_disc_o',type:'text',req:1,show:{f:'d_disc',in:['أخرى']},l:T('اكتب نوع المخططات','Describe the drawings type')},
   {n:'d_by',type:'text',l:T('اسم الرسام أو المهندس (إذا كان غير المرسِل)','Drafter or engineer (if not the sender)'),hint:T('اختياري','Optional')}
  ]},
  {sec:T('2) الملفات','2) Files'),f:[
   {n:'d_file',type:'file',multi:1,req:1,l:T('ارفع المخططات التنفيذية','Upload the shop drawings'),hint:T('PDF أو DWG أو DXF أو ZIP أو صور','PDF, DWG, DXF, ZIP or images'),help:T('المخططات التنفيذية للمشروع. تُرفق ملفات DWG وZIP داخل الـPDF، ويجب أن يبقى الحجم الإجمالي أقل من 34 ميجابايت.','The project shop drawings. DWG and ZIP files are embedded as attachments inside the PDF; total size must stay under 34 MB.')}
  ]},
  NOTES(1)
 ]};

/* ===== 16) دفعة أو مستخلص — المندوب يرفع إثبات دفعة العميل أو المستخلص، ونفال تسجّله على المشروع في «العقود الجارية» ===== */
F.payment={id:'payment',no:'16',icon:'💵',acc:'#1f6f43',
 title:T('دفعة أو مستخلص','Payment or Progress Claim'),
 short:T('دفعة أو مستخلص','Payment / claim'),
 majed:T('الدفعات والمستخلصات','Payments & claims'),
 card:T('دفع العميل أو صُرف مستخلص — ارفع الإثبات ليُسجَّل على المشروع','The client paid or a progress claim was paid — upload the proof so it is recorded on the project'),
 flow:T('<b>كيف يسير الطلب؟</b> تكتب المشروع والمبلغ وترفع الإثبات ← يصل إلى م. شريف فتحي ← يُراجَع ويُسجَّل على المشروع في «العقود الجارية» كدفعة أو مستخلص.','<b>How the request moves:</b> enter the project and amount and upload the proof → it reaches Eng. Sherif Fathi → it is checked and recorded on the project in «Running Contracts» as a payment or a progress claim.'),
 about:T('هذا النموذج لتسجيل دفعة من العميل أو صرف مستخلص. اكتب اسم المشروع والمبلغ، وارفع الإثبات: صورة الحوالة، أو لقطة شاشة لرد البنك على واتساب، أو رسالة سعادة المدير العام على واتساب بأن الدفعة سُدّدت. وبعد ذلك تُسجَّل على المشروع في «العقود الجارية».',
  'Use this form when the client pays an instalment or a progress claim is paid. Enter the project name and the amount, and upload the proof: the transfer image, a WhatsApp screenshot of the bank reply, or the General Manager\'s WhatsApp message that the payment was made. It is then recorded on the project in «Running Contracts».'),
 name:['y_kind','p_name','y_amt'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[
   PROJECT(),
   {n:'y_ref',type:'text',ltr:1,l:T('رقم العقد أو عرض السعر','Contract or quotation number'),hint:T('اختياري — مثال: 26106','Optional — e.g. 26106'),help:T('اختياري، لكنه يساعدنا على ربط الدفعة بالعقد الصحيح في «العقود الجارية» دون التباس بين مشروعين بالاسم نفسه.','Optional, but it helps link the payment to the right contract in «Running Contracts» when two projects share a name.')}
  ]},
  {sec:T('2) الدفعة','2) The payment'),f:[
   {n:'y_kind',type:'radio',req:1,l:T('النوع','Type'),opts:[['دفعة من العميل','Client payment'],['مستخلص','Progress claim']],help:T('«دفعة من العميل» = مبلغ دفعه العميل حسب العقد (مقدمة أو دفعة). «مستخلص» = مستخلص أعمال منفذة صُرف. ويُسجَّل على المشروع بهذا النوع.','«Client payment» = money the client paid under the contract (advance or instalment). «Progress claim» = a paid claim for executed works. It is recorded on the project under this type.')},
   {n:'y_amt',type:'amount',req:1,l:T('المبلغ (ريال)','Amount (SAR)'),help:T('المبلغ المدفوع فعليًا بالريال، كما هو مكتوب في الإثبات.','The amount actually paid in SAR, as shown in the proof.')},
   {n:'y_date',type:'date',l:T('تاريخ الدفع','Payment date'),help:T('اختياري — اليوم الذي حُوّل فيه المبلغ أو دُفع.','Optional — the day the money was transferred or paid.')},
   {n:'y_trn',type:'text',ltr:1,l:T('رقم الحوالة أو العملية','Transfer / transaction No.'),hint:T('اختياري','Optional'),help:T('اختياري — الرقم المرجعي للحوالة من البنك؛ ويمنع تسجيل الدفعة نفسها مرتين.','Optional — the bank reference of the transfer; prevents the same payment being recorded twice.')}
  ]},
  {sec:T('3) الإثبات','3) Proof'),f:[
   {n:'y_proof',type:'radio',req:1,l:T('نوع الإثبات','Proof type'),opts:[['صورة الحوالة','Transfer image'],['سكرين شوت رد البنك (واتساب)','Bank reply screenshot (WhatsApp)'],['رسالة سعادة المدير العام (واتساب)','General Manager\'s message (WhatsApp)']],help:T('اختر الإثبات المتوفر لديك: صورة الحوالة، أو لقطة شاشة لرد البنك على واتساب، أو رسالة سعادة المدير العام على واتساب بأن الدفعة سُدّدت.','Pick the proof you have: the transfer image, a WhatsApp screenshot of the bank reply, or the General Manager\'s WhatsApp message that the payment was made.')},
   {n:'y_file',type:'file',multi:1,req:1,l:T('ارفع الإثبات','Upload the proof'),hint:T('صورة أو PDF — يمكنك رفع أكثر من ملف','Image or PDF — you can upload more than one file'),help:T('الإثبات نفسه — وبدونه لا تُسجَّل الدفعة ويُرفض الطلب.','The proof itself — without it the payment is not recorded and the request is rejected.')}
  ]},
  NOTES(1)
 ]};

/* شرح الخانات الصغيرة (اللي مالهاش شرح جوه تعريفها) — كل خانة في كل نموذج ليها شرح */
const HELP={
 variation:{
  v_by_o:T('اكتب من طلب التعديل إذا لم يكن العميل ولا الاستشاري ولا نفال — مثل المقاول العام أو المالك.','Who asked for the change if not the client, consultant or Nefal — e.g. the main contractor or the owner.'),
  v_days:T('عدد الأيام التي سيضيفها التعديل إلى مدة التنفيذ — وتُكتب في ملحق العقد.','Days the change adds to the execution period — written into the contract addendum.')},
 invoice:{
  c_city:T('المدينة التي سيتم فيها التوريد أو العمل — وتؤثر في تكلفة النقل والعمالة.','City of supply or works — it affects transport and labour cost.'),
  i_adv:T('النسبة التي سيدفعها العميل مقدمًا من قيمة الفاتورة، ويُدفع الباقي عند التسليم.','The share of the invoice the client pays in advance; the balance is paid on delivery.')},
 'invoice-taameed':{
  q_po:T('رقم أمر الشراء كما هو مكتوب على أمر الشراء (PO) — ويُكتب على الفاتورة والتعميد.','The PO number as printed on the purchase order — written on the invoice and the assignment.'),
  p_amt:T('المبلغ المسدّد فعليًا بالريال، كما هو في مستند الدفع.','The amount actually paid in SAR, as shown on the payment document.'),
  p_rcpt:T('إثبات الدفع: إيصال تحويل أو صورة شيك أو سند قبض — وبدونه لا تُحتسب الدفعة.','Proof of payment: transfer receipt, cheque copy or receipt voucher — without it the payment is not counted.'),
  x_why:T('لماذا نحتاج إلى البدء قبل أن يدفع العميل؟ يقرر م. شريف فتحي بناءً على هذا السبب.','Why must we start before the client pays? Eng. Sherif Fathi decides based on this reason.'),
  x_date:T('اليوم الذي يُتوقع أن يدفع فيه العميل — وعليه تُتابَع عملية التحصيل.','The day the client is expected to pay — collection is followed up against it.'),
  w_days:T('عدد الأيام من بداية التوريد حتى التسليم — ويدخل في جدول «العقود الجارية».','Days from start of supply to handover — used in the «Running Contracts» schedule.')},
 letter:{
  l_kind_o:T('اكتب نوع الخطاب إذا لم يكن موجودًا في الخيارات — مثل «طلب استلام ابتدائي».','The letter type if it is not in the list — e.g. «request for initial handover».'),
  l_files:T('أي مستند يدعم الخطاب: صور الموقع، محاضر، رسائل واتساب أو إيميلات قديمة.','Anything supporting the letter: site photos, minutes, WhatsApp messages or earlier e-mails.'),
  l_lang:T('لغة الخطاب حسب الجهة — الجهات الأجنبية أو الاستشاري غالبًا باللغة الإنجليزية.','Letter language depending on the recipient — foreign firms or consultants usually need English.'),
  l_send:T('طريقة إيصال الخطاب: بريد إلكتروني، أو نسخة ورقية مختومة تُسلَّم باليد، أو كلاهما.','How the letter is delivered: e-mail, a stamped hard copy handed over, or both.'),
  l_mail:T('البريد الإلكتروني الذي سيُرسل إليه الخطاب — بحروف إنجليزية ويحتوي على @.','The e-mail the letter is sent to — English letters and contains @.'),
  l_urg:T('«عاجل» = يصدر الخطاب في اليوم نفسه. «عادي» = حسب دوره.','«Urgent» = issued the same day. «Normal» = in turn.')},
 claim:{
  m_kind_o:T('اكتب نوع المطالبة إذا لم يكن موجودًا في الخيارات.','The claim type if it is not in the list.'),
  m_no:T('ترتيب الدفعة أو رقم المستخلص — لتجنّب تكرار المطالبات.','The payment order or claim number — so claims are never duplicated.'),
  m_pct:T('نسبة الأعمال المنفذة من العقد حتى الآن — وعليها يُحسب المستخلص.','The share of the contract executed so far — the progress claim is calculated on it.'),
  m_from:T('أول يوم في الفترة التي يغطيها المستخلص.','First day of the period the progress claim covers.'),
  m_to:T('آخر يوم في الفترة التي يغطيها المستخلص.','Last day of the period the progress claim covers.'),
  m_vat:T('هل المبلغ المكتوب أعلاه شامل ضريبة القيمة المضافة أم غير شامل — لتصدر الفاتورة صحيحة.','Whether the amount above includes VAT or not — so the invoice is issued correctly.'),
  m_var:T('المستند الذي اعتمد فيه العميل الإضافات (أمر تغيير أو ملحق موقّع) — وبدونه لا يُطالب بقيمتها.','The document in which the client approved the variations (signed change order or addendum) — they cannot be claimed without it.'),
  m_files:T('أي مستند آخر يدعم المطالبة: صور، محاضر، فواتير سابقة، كشف حساب.','Any other supporting document: photos, minutes, earlier invoices, statement of account.')},
 purchase:{
  pu_q:T('إذا وُجد عرض سعر من مورد فارفعه — يساعد على سرعة الاعتماد ومقارنة السعر.','If there is a supplier quotation, upload it — it speeds approval and lets us compare prices.'),
  pu_sup:T('اسم المورد الذي ورد منه عرض السعر.','Name of the supplier who gave the quotation.'),
  pu_qf:T('عرض السعر نفسه (PDF أو صورة) — ويُدمج داخل الـPDF.','The quotation itself (PDF or image) — merged into the PDF.'),
  pu_dlv:T('مكان تسليم المواد بالضبط — الموقع أو المستودع، مع الموقع الجغرافي (اللوكيشن).','Exactly where the materials are delivered — site or store, with the location pin.')},
 bill:{
  b_kind_o:T('اكتب نوع الفاتورة إذا لم يكن موجودًا في الخيارات.','The invoice type if it is not in the list.'),
  k_no:T('رقم العقد الذي ستُحمَّل عليه الفاتورة — إلزامي إذا كانت مواد لمشروع أو لمقاول باطن.','The contract the invoice is charged to — required for project materials or a subcontractor.'),
  b_sup:T('اسم المورد أو الجهة كما هو مكتوب على الفاتورة.','Supplier or vendor name as printed on the invoice.'),
  b_no:T('رقم الفاتورة كما هو مكتوب عليها — ويمنع اعتماد الفاتورة نفسها مرتين.','The invoice number as printed — prevents the same invoice being approved twice.'),
  b_date:T('تاريخ الفاتورة المكتوب عليها.','The date printed on the invoice.'),
  b_amt:T('إجمالي الفاتورة بالريال.','Invoice total in SAR.'),
  b_vat:T('هل المبلغ المكتوب أعلاه شامل الضريبة أم غير شامل؟','Whether the amount above includes VAT or not.'),
  b_dueD:T('آخر موعد يجب أن يتسلّم فيه المورد مستحقاته — وعليه يُرتَّب الدفع.','Last day the supplier must be paid — payment is scheduled on it.'),
  b_preRef:T('رقم أو تاريخ «طلب اعتماد شراء المواد» الذي اعتُمد قبل الشراء — ويربط الفاتورة بالاعتماد.','Number or date of the approved «Material Purchase Approval» — links the invoice to the approval.'),
  b_why:T('اشرح سبب الشراء دون اعتماد مسبق — مثلًا حالة طارئة في الموقع.','Explain why the purchase happened without prior approval — e.g. an urgent site need.')},
 execution:{
  e_works_o:T('اكتب الأعمال المطلوبة غير الموجودة في الخيارات.','The works required that are not in the list.'),
  e_start:T('اليوم الذي تريد أن يبدأ فيه الفريق — وتؤكد الإدارة الموعد حسب جدول الفرق.','The day you want the team to start — management confirms it against the teams\' schedule.'),
  e_gap:T('اكتب النواقص في الموقع التي قد توقف العمل — لتُعالج قبل نزول الفريق.','What is missing on site that could stop the work — so it is solved before the team goes.'),
  e_dwg:T('يعمل الفريق على مخطط معتمد — وإذا لم يوجد، يكون التنفيذ على مسؤولية العميل أو ينتظر المخطط.','The team works from approved drawings — without them, execution is at the client\'s risk or waits for the drawings.'),
  e_dwgf:T('المخططات المعتمدة للتنفيذ (PDF أو DXF) — تُدمج داخل الطلب وتُرسل إلى الفريق.','The approved shop drawings (PDF or DXF) — attached to the request and passed to the team.'),
  e_photos:T('صور الموقع الحالية — توضّح الجاهزية قبل نزول الفريق.','Current site photos — they show readiness before the team goes.'),
  e_cm:T('جوال مسؤول الموقع — 10 أرقام ويبدأ بـ 05 أو 01.','Site contact mobile — 10 digits starting with 05 or 01.')}
};
Object.keys(HELP).forEach(id=>F[id].secs.forEach(sc=>sc.f.forEach(f=>{if(!f.help&&HELP[id][f.n])f.help=HELP[id][f.n]})));

window.NFORMS=F;

/* ===== 17) طلب تعديل مخطط — أمر 384 (قرار 19-12-2026 16:50): المندوب يطلب تعديل مخطط، والتعديل لـ م. أحمد سعد أو رسامي الدراسات بقرار م. شريف ===== */
F.drawmod={id:'drawmod',no:'17',icon:'✏️',acc:'#5b3c8a',
 title:T('طلب تعديل مخطط','Drawing Modification Request'),
 short:T('تعديل مخطط','Drawing change'),
 majed:T('طلبات تعديل المخططات','Drawing modification requests'),
 card:T('اطلب تعديلًا على مخطط تكييف أو مخطط تنفيذي لمشروع','Ask for a change to an HVAC or shop drawing of a project'),
 flow:T('<b>كيف يسير الطلب؟</b> ترفع المخطط وتكتب التعديلات بندًا بندًا ← يصل إلى م. شريف فتحي ← يحوّله إلى م. أحمد سعد أو إلى رسامي قسم الدراسات ← يراجع مراجع المخططات كل بند ← يعود إليك المخطط المعدّل.','<b>How the request moves:</b> upload the drawing and list the changes item by item → it reaches Eng. Sherif Fathi → he gives it to Eng. Ahmed Saad or the studies draftsmen → the drawings reviewer checks every item → the modified drawing comes back to you.'),
 about:T('هذا النموذج لطلب تعديل مخطط موجود (مخطط تكييف أو مخطط تنفيذي). ارفع المخطط الحالي، واكتب كل تعديل مطلوب في سطر مستقل وبوضوح (المكان والمطلوب)، حتى يُراجع كل بند بعد التنفيذ.',
  'Use this form to ask for a change to an existing drawing (HVAC or shop drawing). Upload the current drawing and write each change on its own line, clearly (where and what), so every item is checked after it is done.'),
 name:['p_name','k_no'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[
   PROJECT(),
   {n:'k_no',type:'text',ltr:1,l:T('رقم العقد أو عرض السعر','Contract or quotation number'),hint:T('اختياري — مثال: 26106','Optional — e.g. 26106')},
   {n:'d_type',type:'radio',req:1,l:T('نوع المخطط','Drawing type'),opts:[['مخطط تكييف','HVAC drawing'],['مخطط تنفيذي','Shop drawing'],['أخرى','Other']]}
  ]},
  {sec:T('2) التعديلات المطلوبة','2) Required changes'),f:[
   {n:'d_changes',type:'textarea',req:1,l:T('التعديلات المطلوبة — كل تعديل في سطر','Required changes — one per line'),help:T('مثال: «الدور الأول — غرفة النوم الرئيسية: نقل الوحدة إلى الجدار الشمالي». كل سطر يُراجع بعد التنفيذ.','e.g. «First floor — master bedroom: move the unit to the north wall». Each line is checked after it is done.')},
   {n:'d_marks',type:'file',multi:1,l:T('ملف التعديلات','Changes file'),hint:T('اختياري — مخطط مؤشَّر عليه التعديلات، أو ملاحظات العميل / الاستشاري','Optional — a drawing marked with the changes, or client / consultant comments'),help:T('اختياري. إذا كانت التعديلات مؤشَّرة على مخطط أو مكتوبة في ملف من العميل أو الاستشاري فارفعه هنا.','Optional. If the changes are marked on a drawing or written in a file from the client or consultant, upload it here.')},
   {n:'d_urgent',type:'radio',l:T('درجة الاستعجال','Urgency'),opts:[['عادي','Normal'],['عاجل','Urgent']]}
  ]},
  {sec:T('3) الملفات','3) Files'),f:[
   {n:'d_file',type:'file',multi:1,req:1,l:T('ارفع المخطط الحالي','Upload the current drawing'),hint:T('DWG أو DXF أو PDF أو صور (يُفضّل DWG)','DWG, DXF, PDF or images (DWG preferred)'),help:T('المخطط الذي سيُعدَّل. ملفات DWG تُرفق داخل الـPDF، ويجب أن يبقى الحجم الإجمالي أقل من 34 ميجابايت.','The drawing to be modified. DWG files are embedded inside the PDF; total size must stay under 34 MB.')}
  ]},
  NOTES(1)
 ]};

/* ===== 18) تعميد إضافات / تعديلات / زيادة أسعار — أمر 385 (21-12-2026): بعد توقيع العميل أو المالك يُعمَّد لجميع الأقسام ===== */
const PAYSEC=()=>({sec:T('3) الدفعة','3) Payment'),f:[
   {n:'p_paid',type:'radio',req:1,l:T('حالة الدفعة','Payment status'),opts:[['مسدّدة بالكامل','Fully paid'],['دفعة مسدّدة','Part paid'],['غير مسدّدة','Not paid']],help:T('مثل تعميد العقد: يمضي التعميد إذا سُدّد جزء من القيمة، وإلا يلزم طلب استثناء بقرار م. شريف فتحي.','Like a contract assignment: it proceeds if part is paid; otherwise an exception decided by Eng. Sherif Fathi is needed.')},
   {n:'p_amt',type:'amount',req:1,show:{f:'p_paid',in:['مسدّدة بالكامل','دفعة مسدّدة']},l:T('المبلغ المسدّد (ريال)','Amount paid (SAR)')},
   {n:'p_rcpt',type:'file',req:0,show:{f:'p_paid',in:['مسدّدة بالكامل','دفعة مسدّدة']},l:T('مستند الدفع','Payment document'),hint:T('إيصال تحويل أو شيك أو سند قبض','Transfer receipt, cheque or receipt voucher')},
   {n:'x_req',type:'radio',req:1,show:{f:'p_paid',in:['غير مسدّدة']},l:T('هل تطلب استثناءً — التعميد قبل السداد؟','Request an exception — assign before payment?'),opts:YN,help:T('التعميد قبل السداد بقرار م. شريف فتحي فقط. وإذا كانت الإجابة «لا» يُرفض الطلب حتى السداد.','Assigning before payment is Eng. Sherif Fathi\'s decision only. If «No», the request is rejected until payment.')},
   {n:'x_why',type:'textarea',req:1,show:{f:'x_req',in:['نعم'],and:{f:'p_paid',in:['غير مسدّدة']}},l:T('سبب الاستثناء','Reason for the exception')},
   {n:'x_date',type:'date',req:0,show:{f:'x_req',in:['نعم'],and:{f:'p_paid',in:['غير مسدّدة']}},l:T('تاريخ السداد المتوقع','Expected payment date')}
  ]});
F.vtaameed={id:'vtaameed',no:'18',icon:'✅',acc:'#7a4a00',
 title:T('تعميد إضافات / تعديلات / زيادة أسعار','Variation / Price-increase Assignment'),
 short:T('تعميد إضافات وتعديلات','Variation assignment'),
 majed:T('تعميد الإضافات والتعديلات وزيادة الأسعار','Variation & price-increase assignments'),
 card:T('وقّع العميل طلب الإضافات أو التعديلات، أو وافق المالك على زيادة الأسعار — ارفعه ليُعمَّد لجميع الأقسام','The client signed the variation, or the owner approved the price increase — upload it to be assigned to all departments'),
 flow:T('<b>كيف يسير الطلب؟</b> ترفع النسخة الموقّعة أو موافقة المالك ← تُطابق مع ما أصدرناه ← تصل إلى م. شريف فتحي ← بعد التعميد تُسجَّل على العقد في «العقود الجارية» وتصل نسخة إلى جميع الأقسام وإلى أ. ماجد وإليك وإلى معد الطلب.','<b>How it moves:</b> upload the signed copy or the owner\'s approval → it is matched with what we issued → it reaches Eng. Sherif Fathi → once assigned it is recorded on the contract in «Running Contracts» and copies go to all departments, Majed, you and the preparer.'),
 about:T('بعد أن نصدر طلب الإضافات أو التعديلات ويوقّعه العميل، أو بعد أن يوافق المالك على خطاب زيادة الأسعار (رسميًا أو برسالة واتساب)، ارفعه هنا ليُعمَّد. وشرط التعميد مثل العقد: دفعة مسدّدة، أو طلب استثناء.',
  'After we issue the variation and the client signs it, or after the owner approves the price-increase letter (officially or by WhatsApp), upload it here to be assigned. The condition is the same as a contract: a payment made, or an exception requested.'),
 name:['vt_kind','k_no','p_name'],
 secs:[
  {sec:T('1) العقد','1) Contract'),f:[CONTRACT_NO(1),CLIENT(),PROJECT()]},
  {sec:T('2) المطلوب تعميده','2) What is assigned'),f:[
   {n:'vt_kind',type:'radio',req:1,l:T('النوع','Type'),opts:[['إضافات','Additions'],['تعديلات','Modifications'],['إضافات وتعديلات','Additions & modifications'],['زيادة أسعار','Price increase']]},
   {n:'vt_ref',type:'text',ltr:1,req:1,l:T('رقم الطلب أو الخطاب الصادر منا','Our issued reference'),hint:T('مثال: 26106-VO1 أو رقم خطاب زيادة الأسعار','e.g. 26106-VO1 or the price-increase letter No.'),help:T('الرقم الذي أصدرناه للعميل — به نطابق النسخة الموقّعة مع ما أصدرناه.','The number we issued — used to match the signed copy with what we issued.')},
   {n:'vt_val',type:'amount',l:T('القيمة (ريال)','Value (SAR)'),hint:T('اختياري','Optional')},
   {n:'vt_ok',type:'radio',req:1,l:T('شكل الموافقة','Form of approval'),opts:[['نسخة موقّعة من العميل','Copy signed by client'],['موافقة المالك برسالة واتساب','Owner approval by WhatsApp'],['خطاب أو إيميل موافقة','Approval letter / e-mail']]},
   {n:'vt_file',type:'file',multi:1,req:1,l:T('ارفع النسخة الموقّعة أو الموافقة','Upload the signed copy or approval'),hint:T('PDF أو صورة أو لقطة شاشة','PDF, image or screenshot'),help:T('بدونها لا يُعمَّد الطلب.','Without it nothing is assigned.')}
  ]},
  PAYSEC(),
  NOTES(1)
 ],
 rules:[{if:{f:'p_paid',in:['غير مسدّدة'],and:{f:'x_req',in:['لا']}},reason:T('الدفعة غير مسدّدة ولا يوجد طلب استثناء — ارفع الطلب بعد السداد','Payment not made and no exception requested — submit after payment')}]};

/* ===== 19) طلب مقارنة أسعار — أمر 385 (21-12-2026): عقد انتهى — هل ما زالت أسعار وحداته كما هي؟ ===== */
F.pricecmp={id:'pricecmp',no:'19',icon:'⚖️',acc:'#6b1f4a',
 title:T('طلب مقارنة أسعار عقد منتهٍ','Expired-contract Price Comparison'),
 short:T('مقارنة أسعار','Price comparison'),
 majed:T('مقارنة الأسعار','Price comparisons'),
 card:T('عقد انتهى — نقارن أسعار وحداته بالأسعار الحالية ونصدر خطاب زيادة الأسعار للعميل','A contract has ended — we compare its unit prices with today\'s and issue the price-increase letter'),
 flow:T('<b>كيف يسير الطلب؟</b> ترفع العقد وشيت المقارنة ← نراجع أسعار العقد وأسعار اليوم ← يحدد م. شريف فتحي نسبة الزيادة ← يصلك خطاب زيادة الأسعار الموجَّه إلى العميل مع جدول الأسعار الجديدة. وبعد موافقة المالك ارفعها في نموذج 18 «تعميد إضافات وتعديلات» ← «زيادة أسعار».','<b>How it moves:</b> upload the contract and the comparison sheet → we check contract and current prices → Eng. Sherif Fathi sets the increase → you receive the price-increase letter to the client with the new price table. After the owner approves, upload it in form 18 → «Price increase».'),
 about:T('ارفع ملف العقد نفسه (إلزامي) وشيت إكسل فيه سعر كل وحدة في العقد وسعرها الحالي (إلزامي). نتحقق من كل سعر مقابل العقد وقائمة الأسعار الحالية، ثم يصدر خطاب زيادة الأسعار. ويمكنك أيضًا طلب تخفيض على خطاب زيادة سابق إذا طلب العميل ذلك.',
  'Upload the contract itself (required) and an Excel sheet with each unit\'s contract price and current price (required). We check every price against the contract and today\'s list, then the price-increase letter is issued. You can also ask for a reduction on an earlier increase letter if the client asks.'),
 name:['pc_kind','k_no','p_name'],
 secs:[
  {sec:T('1) العقد','1) Contract'),f:[CONTRACT_NO(1),CLIENT(),PROJECT(),
   {n:'pc_end',type:'date',l:T('تاريخ انتهاء العقد','Contract end date'),hint:T('اختياري','Optional')}]},
  {sec:T('2) نوع الطلب','2) Request type'),f:[
   {n:'pc_kind',type:'radio',req:1,l:T('النوع','Type'),opts:[['مقارنة أسعار جديدة','New price comparison'],['طلب تخفيض على زيادة سابقة','Reduction on an earlier increase']]},
   {n:'pc_prev',type:'text',ltr:1,req:1,show:{f:'pc_kind',in:['طلب تخفيض على زيادة سابقة']},l:T('رقم خطاب الزيادة السابق','Earlier increase letter No.')},
   {n:'pc_red',type:'textarea',req:1,show:{f:'pc_kind',in:['طلب تخفيض على زيادة سابقة']},l:T('التخفيض الذي يطلبه العميل وسببه','Reduction the client asks for, and why')},
   {n:'pc_prev_f',type:'file',multi:1,show:{f:'pc_kind',in:['طلب تخفيض على زيادة سابقة']},l:T('خطاب الزيادة السابق','Earlier increase letter'),hint:T('اختياري — الخطاب الصادر منا بالزيادة، أو رد العميل عليه','Optional — our earlier increase letter, or the client reply to it')}
  ]},
  {sec:T('3) الملفات','3) Files'),f:[
   {n:'pc_contract',type:'file',multi:1,req:1,l:T('ملف العقد','The contract'),hint:T('PDF أو صور — إلزامي','PDF or images — required'),help:T('لنتأكد أن أسعار العقد المكتوبة في الشيت صحيحة. بدونه لا يُقبل الطلب.','So we can check the contract prices in the sheet. Without it the request is not accepted.')},
   {n:'pc_xls',type:'file',req:1,l:T('شيت المقارنة (Excel)','Comparison sheet (Excel)'),hint:T('كل وحدة: سعرها في العقد وسعرها الحالي','Each unit: contract price and current price'),help:T('إلزامي. الأعمدة: الوحدة، القدرة، الكمية، سعر العقد، السعر الحالي.','Required. Columns: unit, capacity, qty, contract price, current price.')}
  ]},
  NOTES(1)
 ]};

/* ===== 20) طلب مخطط (سنجل لاين / دبل لاين / 3D) — أمر 423 ثم أمر 426 (23-12-2026): تكييف / كهرباء / حريق على المخطط المعماري.
   نوع المخطط: خيار له مفتاح (العنصر الثالث) يُقفل من صفحة الأوامر — دبل لاين (sld_dbl) و 3D (sld_3d) مقفلان حاليًا.
   القاعدة: كل ما يوقف الرسم عند غيابه إجباري، وكل اختياري تحته الافتراض الذي نعتمده، فلا نرجع إلى مسؤول المبيعات. ===== */
const SLD_AC={f:'sl_disc',has:['تكييف']},SLD_EL={f:'sl_disc',has:['كهرباء']},SLD_FF={f:'sl_disc',has:['حريق']};
const SLD_GUIDE=T(
 '<b>المخطط المعماري يُرفع بصيغة DWG أو DXF</b> (وليس PDF ولا صورة)، لكل الأدوار مع السطح. ملف DWG أصغر حجمًا في الرفع، وكلاهما مقبول.'+
 '<details><summary>📘 كيف أجهّز الملف في أوتوكاد قبل الرفع؟ (اضغط للشرح)</summary><ol>'+
 '<li><b>اربط الملفات الخارجية (Xref).</b> اكتب <span class="cmd">XREF</span> ثم Enter. إذا ظهرت ملفات في القائمة: حدّدها كلها، ثم زر الفأرة الأيمن، ثم <span class="cmd">Bind</span>، واختر <span class="cmd">Bind</span> ثم OK. إذا كانت القائمة فارغة فانتقل إلى الخطوة التالية.<span class="fig">Command: XREF\n[select all references] > right-click > Bind... > Bind > OK</span><div class="warn">بدون هذه الخطوة يصل المخطط ناقصًا (حوائط أو أدوار غير ظاهرة) ويُرفض الطلب.</div></li>'+
 '<li><b>شغّل كل الطبقات.</b> اكتب <span class="cmd">LAYON</span> ثم Enter، ثم اكتب <span class="cmd">LAYTHW</span> ثم Enter.<span class="fig">Command: LAYON\nCommand: LAYTHW</span></li>'+
 '<li><b>افحص الملف ونظّفه.</b> اكتب <span class="cmd">AUDIT</span> ثم Enter، وعند السؤال اكتب <span class="cmd">Y</span>. ثم اكتب <span class="cmd">PURGE</span> واضغط <span class="cmd">Purge All</span>. لا تحذف تهشير الحوائط، فهو الذي يبيّن الحائط البلوك من الخرسانة.<span class="fig">Command: AUDIT\nFix any errors detected? [Yes/No] &lt;N&gt;: Y\nCommand: PURGE > Purge All</span></li>'+
 '<li><b>اعرف وحدة الرسم.</b> اكتب <span class="cmd">UNITS</span> ثم Enter، واقرأ الخانة <span class="cmd">Insertion scale</span> (Millimeters أو Centimeters أو Meters)، واخترها في خانة «وحدة الرسم» في هذا النموذج.<span class="fig">Command: UNITS\nInsertion scale: Millimeters / Centimeters / Meters</span></li>'+
 '<li><b>احفظ نسخة للرفع.</b> اكتب <span class="cmd">SAVEAS</span> ثم Enter، ومن قائمة <span class="cmd">Files of type</span> اختر <span class="cmd">AutoCAD 2013 Drawing (*.dwg)</span> أو <span class="cmd">AutoCAD 2013 DXF (*.dxf)</span>، ثم Save.<span class="fig">Command: SAVEAS\nFiles of type: AutoCAD 2013 Drawing (*.dwg)   or   AutoCAD 2013 DXF (*.dxf)</span></li>'+
 '<li><b>راجع النسخة المحفوظة.</b> أغلق الملف وافتح النسخة التي حفظتها، وتأكد أن كل الأدوار والحوائط وأسماء الفراغات ظاهرة. بعدها ارفعها هنا.</li>'+
 '<li><b>الحجم.</b> ملف DXF أكبر عدة مرات من DWG. إذا زاد حجم الملفات على 30 ميجابايت فارفع DWG، أو اضغط الملفات في ملف ZIP واحد وارفعه.</li>'+
 '</ol></details>',
 '<b>Upload the architectural drawing as DWG or DXF</b> (not PDF, not an image), all floors with the roof. DWG is smaller to upload; both are accepted.'+
 '<details><summary>📘 How do I prepare the file in AutoCAD before uploading? (tap to open)</summary><ol>'+
 '<li><b>Bind external references (Xref).</b> Type <span class="cmd">XREF</span> and press Enter. If files are listed: select them all, right-click, <span class="cmd">Bind</span>, choose <span class="cmd">Bind</span>, OK. If the list is empty go to the next step.<span class="fig">Command: XREF\n[select all references] > right-click > Bind... > Bind > OK</span><div class="warn">Without this step the drawing arrives incomplete (walls or floors missing) and the request is rejected.</div></li>'+
 '<li><b>Turn all layers on.</b> Type <span class="cmd">LAYON</span>, Enter, then <span class="cmd">LAYTHW</span>, Enter.<span class="fig">Command: LAYON\nCommand: LAYTHW</span></li>'+
 '<li><b>Check and clean the file.</b> Type <span class="cmd">AUDIT</span>, Enter, answer <span class="cmd">Y</span>. Then type <span class="cmd">PURGE</span> and press <span class="cmd">Purge All</span>. Do not delete the wall hatching: it tells block walls from concrete.<span class="fig">Command: AUDIT\nFix any errors detected? [Yes/No] &lt;N&gt;: Y\nCommand: PURGE > Purge All</span></li>'+
 '<li><b>Find the drawing unit.</b> Type <span class="cmd">UNITS</span>, Enter, read <span class="cmd">Insertion scale</span> (Millimeters, Centimeters or Meters) and choose it in «Drawing unit» in this form.<span class="fig">Command: UNITS\nInsertion scale: Millimeters / Centimeters / Meters</span></li>'+
 '<li><b>Save a copy for upload.</b> Type <span class="cmd">SAVEAS</span>, Enter, and in <span class="cmd">Files of type</span> choose <span class="cmd">AutoCAD 2013 Drawing (*.dwg)</span> or <span class="cmd">AutoCAD 2013 DXF (*.dxf)</span>, then Save.<span class="fig">Command: SAVEAS\nFiles of type: AutoCAD 2013 Drawing (*.dwg)   or   AutoCAD 2013 DXF (*.dxf)</span></li>'+
 '<li><b>Check the saved copy.</b> Close the file, open the copy you saved and make sure all floors, walls and room names show. Then upload it here.</li>'+
 '<li><b>Size.</b> A DXF is several times larger than the DWG. If the files exceed 30 MB, upload the DWG, or compress the files into one ZIP and upload it.</li>'+
 '</ol></details>');
F.sld={id:'sld',no:'20',icon:'📏',acc:'#0f3d6e',
 title:T('طلب مخطط','Drawing Request'),
 short:T('طلب مخطط','Drawing request'),
 majed:T('طلبات المخططات','Drawing requests'),
 card:T('اطلب مخططًا (سنجل لاين، دبل لاين أو 3D) للتكييف أو الكهرباء أو الحريق على المخطط المعماري للمشروع','Ask for a drawing (single line, double line or 3D) for HVAC, electrical or fire on the project architectural drawing'),
 flow:T('<b>كيف يسير الطلب؟</b> تختار نوع المخطط والتخصص وترفع المخطط المعماري وتملأ بياناته ← يصل إلى م. شريف فتحي ← يقرر بدء الرسم ← يُعدّه مهندس هذا النوع في إدارة الدراسات والمخططات على مخططك ← يعود إليك المخطط. الحقول الاختيارية التي تتركها فارغة نعتمد فيها الافتراض المكتوب تحت كل حقل، ونكتبه على المخطط.',
  '<b>How the request moves:</b> choose the drawing type and the discipline, upload the architectural drawing and fill its data → it reaches Eng. Sherif Fathi → he decides to start → the engineer for that type in the Studies and Drawings department prepares it on your drawing → it comes back to you. For optional fields left empty we use the default written under each field, and state it on the drawing.'),
 about:T('هذا النموذج لطلب مخطط: تختار نوعًا واحدًا في الطلب (سنجل لاين، دبل لاين أو 3D)، ثم التخصص (تكييف أو كهرباء أو حريق، أو أكثر من تخصص في الطلب نفسه). الحقول التي عليها نجمة حمراء إلزامية لأن الرسم لا يمكن بدونها. بقية الحقول اختيارية، وتحت كل منها ما سنعتمده إذا تُركت فارغة.',
  'Use this form to ask for a drawing: choose one type per request (single line, double line or 3D), then the discipline (HVAC, electrical or fire, or more than one in the same request). Fields with a red star are required because the drawing cannot be made without them. The rest are optional, and under each is what we will assume if it is left empty.'),
 name:['sl_kind','p_name'],
 secs:[
  {sec:T('1) المشروع','1) Project'),f:[
   PROJECT(),CLIENT(),
   {n:'sl_city',type:'text',req:1,l:T('المدينة','City'),help:T('لتحديد ظروف التصميم المناخية للمشروع.','Sets the climatic design conditions of the project.')},
   {n:'sl_bld',type:'select',req:1,l:T('نوع المبنى','Building type'),opts:[['فيلا سكنية','Residential villa'],['عمارة سكنية','Residential building'],['مكاتب','Offices'],['محلات أو مول','Shops or mall'],['فندق','Hotel'],['مدرسة','School'],['مسجد','Mosque'],['مستشفى أو مركز طبي','Hospital or clinic'],['مستودع','Warehouse'],['مصنع','Factory'],['أخرى','Other']]},
   {n:'sl_bld_o',type:'text',req:1,show:{f:'sl_bld',in:['أخرى']},l:T('اكتب نوع المبنى','Write the building type')},
   {n:'k_no',type:'text',ltr:1,l:T('رقم عرض السعر أو العقد','Quotation or contract number'),hint:T('اختياري — إن وُجد','Optional — if any')},
   {n:'sl_scope',type:'radio',req:1,l:T('النطاق المطلوب رسمه','Scope to be drawn'),opts:[['كل المبنى','Whole building'],['أدوار أو مناطق محددة','Specific floors or areas']]},
   {n:'sl_scope_t',type:'textarea',req:1,show:{f:'sl_scope',in:['أدوار أو مناطق محددة']},l:T('حدّد الأدوار أو المناطق المطلوبة','List the floors or areas required')}
  ]},
  {sec:T('2) نوع المخطط والتخصص','2) Drawing type and discipline'),f:[
   {n:'sl_kind',type:'radio',req:1,l:T('نوع المخطط','Drawing type'),opts:[['سنجل لاين','Single line','sld_sgl'],['دبل لاين','Double line','sld_dbl'],['3D','3D','sld_3d']],hint:T('نوع واحد في كل طلب','One type per request'),help:T('كل نوع يستلمه مهندسه المختص في إدارة الدراسات والمخططات. النوع المكتوب بجانبه «غير متاح حاليًا» يظهر للعلم فقط ولا يمكن اختياره إلى أن تفتحه الإدارة.','Each type goes to its own engineer in the Studies and Drawings department. A type marked «Not available yet» is shown for information only and cannot be selected until management opens it.')},
   {n:'sl_disc',type:'check',req:1,l:T('اختر تخصصًا أو أكثر','Choose one or more'),opts:[['تكييف','HVAC'],['كهرباء','Electrical'],['حريق','Fire']],help:T('كل تخصص تختاره يفتح قسمه في الأسفل بمتطلباته فقط.','Each discipline you tick opens its own section below.')}
  ]},
  {sec:T('3) المخطط المعماري والملفات','3) Architectural drawing and files'),f:[
   {n:'sl_guide',type:'info',l:T('طريقة تجهيز الملف ورفعه','How to prepare and upload the file'),html:SLD_GUIDE},
   {n:'sl_arch',type:'file',multi:1,req:1,ext:['dwg','dxf','zip'],extMsg:T('يجب أن يكون بين الملفات ملف DWG أو DXF (أو ZIP يحتويه)','One of the files must be a DWG or DXF (or a ZIP holding it)'),
    l:T('المخطط المعماري — DWG أو DXF','Architectural drawing — DWG or DXF'),hint:T('كل الأدوار مع السطح — ملف واحد أو أكثر، أو ملف ZIP','All floors with the roof — one file or more, or a ZIP'),
    help:T('الأساس الذي يُرسم عليه المخطط المطلوب. ملف PDF أو صورة لا يكفي. يبقى الحجم الإجمالي للطلب أقل من 34 ميجابايت.','The base the requested drawing is made on. A PDF or an image is not enough. The whole request must stay under 34 MB.')},
   {n:'sl_unit',type:'radio',req:1,l:T('وحدة الرسم','Drawing unit'),opts:[['مليمتر','Millimetres'],['سنتيمتر','Centimetres'],['متر','Metres'],['لا أعلم','I do not know']],hint:T('من أمر UNITS في أوتوكاد — وإذا اخترت «لا أعلم» نستنتجها من مقاسات الأبواب','From the UNITS command in AutoCAD — with «I do not know» we work it out from the door sizes')},
   {n:'sl_names',type:'radio',req:1,l:T('أسماء الفراغات (غرفة، مجلس، حمام…)','Room names (bedroom, majlis, bathroom…)'),opts:[['مكتوبة على المخطط','Written on the drawing'],['غير مكتوبة — سأرفع مخططًا مؤشَّرًا عليه الأسماء','Not written — I will upload a marked-up plan']],help:T('بدون أسماء الفراغات لا نعرف استخدام كل فراغ، فلا يمكن حساب حمله ولا تحديد ما يلزمه.','Without room names we cannot tell the use of each space, so its load and needs cannot be set.')},
   {n:'sl_names_f',type:'file',multi:1,req:1,show:{f:'sl_names',in:['غير مكتوبة — سأرفع مخططًا مؤشَّرًا عليه الأسماء']},l:T('المخطط المؤشَّر عليه أسماء الفراغات','Plan marked with the room names'),hint:T('PDF أو صورة واضحة','PDF or a clear image')},
   {n:'sl_h',type:'text',ltr:1,req:1,l:T('ارتفاع الدور من البلاطة إلى البلاطة (بالمتر)','Floor height, slab to slab (metres)'),hint:T('مثال: 3.6 — وإذا اختلفت الأدوار فاكتب ارتفاع كل دور','e.g. 3.6 — if floors differ, write each floor height')},
   {n:'sl_chk',type:'check',req:1,l:T('إقرار قبل الإرسال','Confirmation before sending'),opts:[['راجعتُ الملف بعد حفظه: كل الأدوار موجودة والملفات الخارجية (Xref) مربوطة','I checked the saved file: all floors are there and external references (Xref) are bound']]},
   {n:'sl_fc_h',type:'text',ltr:1,l:T('ارتفاع السقف المعلق عن الأرضية (بالمتر)','False ceiling height above floor (metres)'),hint:T('اختياري — إذا تُرك فارغًا نحسبه من ارتفاع الدور ومقاسات نفال القياسية','Optional — if empty we derive it from the floor height and Nefal standard dimensions')},
   {n:'sl_rcp',type:'file',multi:1,l:T('مخطط الأسقف المعلقة (الديكور)','Reflected ceiling (decor) plan'),hint:T('اختياري — إذا لم يُرفع نعتمد مقاسات نفال القياسية للأسقف','Optional — if not uploaded we use Nefal standard ceiling dimensions')},
   {n:'sl_furn',type:'file',multi:1,l:T('مخطط توزيع الأثاث','Furniture layout'),hint:T('اختياري — إذا لم يُرفع نوزّع حسب قواعد الرسم المعتمدة لدينا','Optional — if not uploaded we lay out by our approved drawing rules')},
   {n:'sl_sec',type:'file',multi:1,l:T('قطاع معماري','Architectural section'),hint:T('اختياري — إذا لم يُرفع نعتمد ارتفاع الدور المكتوب أعلاه','Optional — if not uploaded we use the floor height written above')},
   {n:'sl_old',type:'file',multi:1,l:T('تصميم سابق أو جدول كميات أو مواصفات أو ملاحظات استشاري','Earlier design, BOQ, specifications or consultant comments'),hint:T('اختياري — إذا لم يُرفع نرسم حسب بيانات هذا النموذج فقط','Optional — if not uploaded we draw from the data in this form only')}
  ]},
  {sec:T('4) التكييف','4) HVAC'),f:[
   {n:'ac_sk',type:'file',multi:1,req:1,show:SLD_AC,l:T('سكتش التكييف — فكرتك على المخطط','HVAC sketch — your idea on the plan'),hint:T('إجباري: بدون السكتش لا نستطيع رسم المخطط، ولن يُرسل الطلب. يكفي رسم باليد على نسخة مطبوعة من المخطط المعماري أو على صورته، ثم تصويره بالجوال أو رفعه PDF. ارسم كل دور في ورقة، واكتب اسم الدور عليها. وضّح عليه: مكان كل وحدة داخلية، مكان الوحدات الخارجية، مكان مخارج هواء التغذية (Supply)، مكان الراجع (Return)، ومسار الداكت إن كان لك فيه رأي.','Mandatory: without the sketch we cannot draw, and the request will not send. A hand sketch on a printed copy or a picture of the architectural plan is enough; photograph it or upload it as PDF. One sheet per floor, with the floor name written on it. Show on it: each indoor unit, the outdoor units, the supply outlets, the return, and the duct route if you have a preference.'),help:T('السكتش يوضح فكرتك لنا وللعميل: نرسم المخطط على الأماكن التي حددتها، وتعرضه أنت على العميل لإقناعه. لا يُشترط أن يكون دقيقًا أو بمقياس رسم؛ المهم أن تظهر الأماكن.','The sketch shows your idea to us and to the client: we draw on the positions you marked, and you use it to convince the client. It need not be accurate or to scale; the positions are what matter.')},
   {n:'ac_type',type:'check',req:1,show:SLD_AC,l:T('أنواع الوحدات المطلوبة','Unit types required'),opts:[['كونسيلد دكت','Concealed ducted'],['سبليت جداري','Wall split'],['كاسيت','Cassette'],['VRF','VRF'],['باكدج','Package'],['تشيلد ووتر (FCU / AHU)','Chilled water (FCU / AHU)'],['أخرى','Other']]},
   {n:'ac_type_o',type:'text',req:1,show:{f:'ac_type',has:['أخرى'],and:SLD_AC},l:T('اكتب نوع الوحدة','Write the unit type')},
   {n:'ac_map',type:'radio',req:1,show:SLD_AC,l:T('توزيع الأنواع على الفراغات','Which type goes where'),opts:[['نوع واحد لكل الفراغات','One type for all spaces'],['نوع لكل فراغ — سأكتبه هنا','A type per space — I will write it here']]},
   {n:'ac_map_t',type:'textarea',req:1,show:{f:'ac_map',in:['نوع لكل فراغ — سأكتبه هنا'],and:SLD_AC},l:T('نوع الوحدة لكل فراغ','Unit type per space'),hint:T('اكتب: الدور — الفراغ — النوع، كل فراغ في سطر. أو اكتب «مؤشَّر على المخطط المرفق» وارفعه في الخانة التالية','Write: floor — space — type, one per line. Or write «marked on the attached plan» and upload it below')},
   {n:'ac_map_f',type:'file',multi:1,show:{f:'ac_map',in:['نوع لكل فراغ — سأكتبه هنا'],and:SLD_AC},l:T('مخطط مؤشَّر عليه نوع كل وحدة','Plan marked with each unit type'),hint:T('اختياري','Optional')},
   {n:'ac_brand',type:'text',req:1,show:SLD_AC,l:T('الماركة','Brand'),hint:T('مثال: LG — وإذا لم تُحدَّد بعد فاكتب «غير محددة» فنرسم بمقاسات الوحدات القياسية','e.g. LG — if not decided yet write «not decided» and we draw with standard unit sizes'),help:T('الوحدة تُرسم بمقاسها الحقيقي من كتالوج ماركتها، ليثبت المخطط أنها تُركَّب في مكانها.','Units are drawn at their real catalogue size, so the plan proves they fit.')},
   {n:'ac_vent',type:'radio',req:1,show:SLD_AC,l:T('هل التهوية (شفط الحمامات والمطابخ) ضمن المطلوب؟','Is ventilation (bathroom and kitchen exhaust) included?'),opts:YN},
   {n:'ac_out',type:'select',show:SLD_AC,l:T('نوع مخارج الهواء','Air outlet type'),opts:[['زيرو بار (Zero Bar)','Zero bar'],['سلوت ديفيوزر','Slot diffuser'],['لينير بار جريل','Linear bar grille'],['ديفيوزر مربع 60×60','Square diffuser 60×60'],['أخرى','Other']],hint:T('اختياري — إذا تُرك فارغًا نعتمد زيرو بار','Optional — if empty we use zero bar')},
   {n:'ac_load',type:'radio',show:SLD_AC,l:T('طريقة تحديد القدرات','How capacities are set'),opts:[['حاسبة نفال','Nefal calculator'],['ASHRAE RTS','ASHRAE RTS'],['القدرات محددة من العميل — سأرفعها','Capacities set by the client — I will upload them']],hint:T('اختياري — إذا تُرك فارغًا نحسب الأحمال بحاسبة نفال','Optional — if empty we calculate loads with the Nefal calculator')},
   {n:'ac_cap',type:'file',multi:1,req:1,show:{f:'ac_load',in:['القدرات محددة من العميل — سأرفعها'],and:SLD_AC},l:T('جدول القدرات المحددة من العميل','Capacity schedule set by the client')},
   {n:'ac_odu',type:'text',show:SLD_AC,l:T('مكان الوحدات الخارجية','Outdoor units location'),hint:T('اختياري — إذا تُرك فارغًا نضعها على السطح','Optional — if empty we place them on the roof')}
  ]},
  {sec:T('5) الكهرباء','5) Electrical'),f:[
   {n:'el_sk',type:'file',multi:1,req:1,show:SLD_EL,l:T('سكتش الكهرباء — فكرتك على المخطط','Electrical sketch — your idea on the plan'),hint:T('إجباري: بدون السكتش لا نستطيع رسم المخطط، ولن يُرسل الطلب. يكفي رسم باليد على نسخة مطبوعة من المخطط المعماري أو على صورته، ثم تصويره بالجوال أو رفعه PDF. ارسم كل دور في ورقة، واكتب اسم الدور عليها. وضّح عليه: مكان العداد واللوحة الرئيسية، مكان اللوحات الفرعية في كل دور، مكان المولد إن وُجد، وأماكن الأحمال الخاصة (مصاعد، مضخات، معدات).','Mandatory: without the sketch we cannot draw, and the request will not send. A hand sketch on a printed copy or a picture of the architectural plan is enough; photograph it or upload it as PDF. One sheet per floor, with the floor name written on it. Show on it: the meter and main panel, the sub-panels on each floor, the generator if any, and the special loads (lifts, pumps, equipment).'),help:T('السكتش يوضح فكرتك لنا وللعميل: نرسم المخطط على الأماكن التي حددتها. لا يُشترط أن يكون دقيقًا أو بمقياس رسم؛ المهم أن تظهر الأماكن.','The sketch shows your idea to us and to the client: we draw on the positions you marked. It need not be accurate or to scale; the positions are what matter.')},
   {n:'el_scope',type:'check',req:1,show:SLD_EL,l:T('النطاق المطلوب','Scope required'),opts:[['القوى (الأفياش واللوحات)','Power (sockets and panels)'],['الإنارة','Lighting'],['تغذية التكييف','HVAC power supply'],['التيار الخفيف (إنذار، كاميرات، شبكات)','Low current (alarm, CCTV, data)']]},
   {n:'el_meter',type:'radio',req:1,show:SLD_EL,l:T('العدادات','Meters'),opts:[['عداد واحد للمبنى','One meter for the building'],['عداد لكل وحدة أو شقة','A meter per unit or flat'],['لا أعلم','I do not know']],hint:T('إذا اخترت «لا أعلم» نعتمد عدادًا واحدًا للمبنى','With «I do not know» we assume one meter for the building')},
   {n:'el_meter_n',type:'int',req:1,show:{f:'el_meter',in:['عداد لكل وحدة أو شقة'],and:SLD_EL},l:T('عدد الوحدات أو العدادات','Number of units or meters')},
   {n:'el_sp',type:'radio',req:1,show:SLD_EL,l:T('هل توجد أحمال خاصة؟ (مصاعد، مضخات، معدات مطبخ، سخانات مركزية…)','Any special loads? (lifts, pumps, kitchen equipment, central heaters…)'),opts:YN},
   {n:'el_sp_t',type:'textarea',req:1,show:{f:'el_sp',in:['نعم'],and:SLD_EL},l:T('قائمة الأحمال الخاصة','List of special loads'),hint:T('كل حمل في سطر: الاسم والعدد والقدرة بالكيلوواط إن عُرفت','One per line: name, quantity and kW if known')},
   {n:'el_sp_f',type:'file',multi:1,show:{f:'el_sp',in:['نعم'],and:SLD_EL},l:T('ملف الأحمال الخاصة أو كتالوجاتها','Special loads file or catalogues'),hint:T('اختياري','Optional')},
   {n:'el_gen',type:'radio',req:1,show:SLD_EL,l:T('مولّد احتياطي أو UPS','Standby generator or UPS'),opts:[['لا يوجد','None'],['مولّد','Generator'],['UPS','UPS'],['مولّد و UPS','Generator and UPS']]},
   {n:'el_ac',type:'textarea',req:1,show:{f:'sl_disc',nhas:['تكييف'],and:{f:'el_scope',has:['تغذية التكييف'],and:SLD_EL}},l:T('وحدات التكييف وقدراتها','HVAC units and their capacities'),hint:T('لأنك لم تطلب مخطط تكييف في هذا الطلب: اكتب النوع والقدرة والعدد لكل دور','Because an HVAC drawing is not part of this request: write type, capacity and quantity per floor')},
   {n:'el_room',type:'text',show:SLD_EL,l:T('مكان غرفة الكهرباء والعداد','Electrical room and meter location'),hint:T('اختياري — إذا تُرك فارغًا نقترح المكان ونعلّمه على المخطط','Optional — if empty we propose the location and mark it on the drawing')},
   {n:'el_volt',type:'select',show:SLD_EL,l:T('جهد التغذية','Supply voltage'),opts:[['400/230 فولت','400/230 V'],['220/127 فولت','220/127 V']],hint:T('اختياري — إذا تُرك فارغًا نعتمد جهد شركة الكهرباء المعتمد في منطقة المشروع','Optional — if empty we use the utility voltage approved for the project area')},
   {n:'el_light',type:'file',multi:1,show:SLD_EL,l:T('مخطط الإنارة من الديكور','Lighting plan from the decor'),hint:T('اختياري — إذا لم يُرفع نوزّع الإنارة توزيعًا قياسيًا حسب نوع الفراغ','Optional — if not uploaded we lay out lighting to standard by space type')}
  ]},
  {sec:T('6) الحريق','6) Fire'),f:[
   {n:'ff_sk',type:'file',multi:1,req:1,show:SLD_FF,l:T('سكتش الحريق — فكرتك على المخطط','Fire sketch — your idea on the plan'),hint:T('إجباري: بدون السكتش لا نستطيع رسم المخطط، ولن يُرسل الطلب. يكفي رسم باليد على نسخة مطبوعة من المخطط المعماري أو على صورته، ثم تصويره بالجوال أو رفعه PDF. ارسم كل دور في ورقة، واكتب اسم الدور عليها. وضّح عليه: مكان غرفة المضخات والخزان، مكان الصاعد (Riser)، أماكن صناديق الحريق، وصلة الدفاع المدني، ومكان لوحة الإنذار.','Mandatory: without the sketch we cannot draw, and the request will not send. A hand sketch on a printed copy or a picture of the architectural plan is enough; photograph it or upload it as PDF. One sheet per floor, with the floor name written on it. Show on it: the pump room and tank, the riser, the fire hose cabinets, the fire department connection, and the alarm panel.'),help:T('السكتش يوضح فكرتك لنا وللعميل: نرسم المخطط على الأماكن التي حددتها. لا يُشترط أن يكون دقيقًا أو بمقياس رسم؛ المهم أن تظهر الأماكن.','The sketch shows your idea to us and to the client: we draw on the positions you marked. It need not be accurate or to scale; the positions are what matter.')},
   {n:'ff_scope',type:'check',req:1,show:SLD_FF,l:T('النطاق المطلوب','Scope required'),opts:[['رشاشات','Sprinklers'],['صناديق حريق','Fire hose cabinets'],['طفايات','Extinguishers'],['إنذار حريق','Fire alarm'],['مضخات حريق','Fire pumps']]},
   {n:'ff_ceil',type:'radio',req:1,show:SLD_FF,l:T('هل يوجد سقف معلق؟','Is there a false ceiling?'),opts:[['نعم، في كل المبنى','Yes, throughout'],['في بعض الفراغات','In some spaces'],['لا يوجد','None']],help:T('يحدد نوع الرشاش (متدلٍّ تحت السقف المعلق أو قائم تحت البلاطة).','Sets the sprinkler type (pendent below the ceiling or upright under the slab).')},
   {n:'ff_water',type:'radio',req:1,show:SLD_FF,l:T('مصدر مياه الحريق','Fire water source'),opts:[['خزان ومضخات حريق جديدة','New tank and fire pumps'],['شبكة حريق قائمة نرتبط بها','Existing fire network to connect to'],['لا أعلم','I do not know']],hint:T('إذا اخترت «لا أعلم» نقترح خزانًا ومضخات ونعلّم مكانها على المخطط','With «I do not know» we propose a tank and pumps and mark their place on the drawing')},
   {n:'ff_tie',type:'text',req:1,show:{f:'ff_water',in:['شبكة حريق قائمة نرتبط بها'],and:SLD_FF},l:T('مكان نقطة الربط بالشبكة القائمة','Location of the tie-in point')},
   {n:'ff_store',type:'textarea',req:1,show:{f:'sl_bld',in:['مستودع','مصنع'],and:SLD_FF},l:T('نوع المخزون وارتفاع التخزين','Stored goods and storage height'),help:T('يحدد درجة الخطورة وكثافة الرشاشات في المستودعات والمصانع.','Sets the hazard class and sprinkler density in warehouses and factories.')},
   {n:'ff_cd',type:'file',multi:1,show:SLD_FF,l:T('متطلبات الدفاع المدني أو تقرير السلامة','Civil Defense requirements or safety report'),hint:T('اختياري — إذا لم يُرفع نعتمد متطلبات كود البناء السعودي','Optional — if not uploaded we follow the Saudi Building Code requirements')}
  ]},
  NOTES(1)
 ]};

/* ===== 21) إضافة مرفقات لطلب اتصال قائم — علي شريف وماجد (أمر 443، 24-12-2026): نفس الطلب ونفس الرقم، بدون طلب جديد ===== */
F.calladd={id:'calladd',no:'21',icon:'📎',acc:'#1b5e8a',type:'rq-callreq',
 title:T('إضافة مرفقات لطلب اتصال قائم','Add Attachments to an Existing Call Request'),
 short:T('إضافة مرفقات لطلب اتصال','Attachments for call request'),
 majed:T('طلبات اتصال العملاء','Client call requests'),
 card:T('أرسل العميل مخططات أو ملفات بعد أن رفعت طلب الاتصال — أضفها إلى الطلب نفسه','The client sent drawings or files after you raised the call request — add them to the same request'),
 flow:T('<b>كيف تسير الإضافة؟</b> تكتب رقم طلب الاتصال وترفع الملفات ← تُضم إلى الطلب نفسه بالرقم نفسه ← إذا لم يُوجَّه الطلب بعد تظهر مع الطلب عند م. شريف فتحي، وإذا وُجّه تصل إلى المندوب المسؤول مباشرة.','<b>How it moves:</b> enter the call number and upload the files → they are added to the same request under the same number → if the request has not been assigned yet they appear with it at Eng. Sherif Fathi, and if it has been assigned they go straight to the responsible rep.'),
 about:T('استعمل هذا النموذج عندما يرسل العميل مخططات أو ملفات بعد أن رفعت طلب الاتصال. لا ترفع طلب اتصال جديدًا: اكتب رقم الطلب القائم وارفع الملفات، فتُضم إلى الطلب نفسه دون رقم جديد.',
  'Use this form when the client sends drawings or files after you raised the call request. Do not raise a new call request: enter the existing number and upload the files; they are added to the same request with no new number.'),
 name:['a_no','a_client'],
 secs:[
  {sec:T('1) الطلب القائم','1) The existing request'),f:[
   {n:'a_no',type:'text',ltr:1,req:1,l:T('رقم طلب الاتصال','Call request number'),hint:T('رقم الطلب الذي سبق أن أرسلته — مثال: 1034','The number of the request you already sent — e.g. 1034'),help:T('رقم طلب الاتصال القائم كما هو على الطلب. به تُضم الملفات إلى الطلب الصحيح، وبدونه لا يمكن ضمها.','The existing call request number as written on it. The files are added to the right request by it; without it they cannot be added.')},
   {n:'a_client',type:'text',req:1,l:T('اسم العميل أو المشروع','Client or project name'),hint:T('كما كتبته في طلب الاتصال','As you wrote it in the call request'),help:T('اسم العميل أو المشروع كما كتبته في طلب الاتصال نفسه، للتأكد من أن الرقم يخص هذا الطلب.','The client or project name as written in the call request itself, to confirm the number belongs to it.')}
  ]},
  {sec:T('2) المرفقات المضافة','2) The added attachments'),f:[
   {n:'a_files',type:'file',multi:1,req:1,l:T('ارفع الملفات المضافة','Upload the added files'),hint:T('مخططات DXF أو DWG أو PDF، أو Excel أو Word أو صور — يمكنك رفع أكثر من ملف','DXF, DWG or PDF drawings, Excel, Word or images — you can upload more than one file'),help:T('الملفات التي وصلت من العميل بعد رفع الطلب: مخططات، جدول كميات، مواصفات، صور.','The files received from the client after the request was raised: drawings, BOQ, specifications, photos.')},
   {n:'a_what',type:'textarea',l:T('ما الذي أضفته؟','What did you add?'),help:T('اختياري. سطر يوضح ما في الملفات، مثل: «مخططات معمارية للدورين» أو «جدول كميات محدّث».','Optional. One line saying what the files are, e.g. «architectural drawings for both floors» or «updated BOQ».')}
  ]}
 ]};

/* ===== 22) سحب طلب اتصال لم يُعتمد بعد — علي شريف وماجد (أمر 444، 24-12-2026) ===== */
F.callcancel={id:'callcancel',no:'22',icon:'↩️',acc:'#9a3412',type:'rq-callreq',
 title:T('سحب طلب اتصال لم يُعتمد بعد','Withdraw a Call Request Not Yet Approved'),
 short:T('سحب طلب اتصال','Withdraw call request'),
 majed:T('طلبات اتصال العملاء','Client call requests'),
 card:T('أرسلت طلب اتصال وفيه خطأ؟ اسحبه قبل أن يُعتمد ثم أرسله صحيحًا','Sent a call request with a mistake? Withdraw it before it is approved, then send it corrected'),
 flow:T('<b>كيف يسير السحب؟</b> تكتب رقم طلب الاتصال وسبب السحب ← إذا لم يُعتمد الطلب بعد يُسحب ولا يُوجَّه إلى أحد ← إذا كان قد اعتُمد ووُجِّه إلى مندوب لا يُسحب، ويصلك رد بذلك.','<b>How it moves:</b> enter the call number and the reason → if the request has not been approved yet it is withdrawn and assigned to no one → if it has already been approved and assigned to a rep it is not withdrawn, and you get a reply saying so.'),
 about:T('استعمل هذا النموذج إذا أرسلت طلب اتصال ثم وجدت فيه خطأ (اسم العميل، رقم الهاتف، المشروع). السحب ممكن ما دام الطلب لم يُعتمد. بعد السحب أرسل طلب اتصال جديدًا صحيحًا، ويأخذ رقمًا جديدًا. تسحب طلباتك أنت فقط.',
  'Use this form if you sent a call request and then found a mistake in it (client name, phone, project). Withdrawal is possible as long as the request has not been approved. After withdrawing, send a new correct call request; it gets a new number. You can withdraw only your own requests.'),
 name:['w_no','w_client'],
 secs:[
  {sec:T('1) الطلب المطلوب سحبه','1) The request to withdraw'),f:[
   {n:'w_no',type:'text',ltr:1,req:1,l:T('رقم طلب الاتصال','Call request number'),hint:T('رقم الطلب الذي أرسلته — مثال: 1034','The number of the request you sent — e.g. 1034'),help:T('رقم طلب الاتصال كما هو على الطلب. به يُسحب الطلب الصحيح.','The call request number as written on it. The right request is withdrawn by it.')},
   {n:'w_client',type:'text',req:1,l:T('اسم العميل أو المشروع','Client or project name'),hint:T('كما كتبته في طلب الاتصال','As you wrote it in the call request'),help:T('كما كتبته في الطلب نفسه، حتى لو كان الخطأ فيه. يُستعمل للتأكد من أن الرقم يخص هذا الطلب.','As written in the request itself, even if the mistake is in it. Used to confirm the number belongs to this request.')}
  ]},
  {sec:T('2) سبب السحب','2) Reason'),f:[
   {n:'w_why',type:'textarea',req:1,l:T('سبب السحب','Reason for withdrawal'),hint:T('مثال: اسم العميل مكتوب خطأ','e.g. the client name is written wrong'),help:T('سطر واحد يكفي: ما الخطأ في الطلب.','One line is enough: what is wrong in the request.')}
  ]}
 ]};

/* ===== 23) طلب اعتماد تسويقي — من لوحة أ. علي شريف (أمر 477، 28-12-2026). ليس في صفحة النماذج العامة ===== */
F.mktreq={id:'mktreq',no:'11',icon:'📣',acc:'#7a1f6b',type:'rq-bill',fixRep:'علي شريف',fixRole:T('مسؤول التسويق','Marketing Officer'),money2:1,
 title:T('طلب اعتماد تسويقي','Marketing Approval Request'),
 short:T('طلب اعتماد تسويقي','Marketing approval'),
 majed:T('الفواتير','Invoices'),
 card:T('فاتورة مشتريات دعائية أو تصوير درون أو أي طلب تسويقي يحتاج إلى اعتماد','Promotional invoice, drone filming or any marketing request that needs approval'),
 flow:T('<b>كيف يسير الطلب؟</b> تملأ الطلب وترفع المستند ← يصل إلى م. شريف فتحي ← عند الاعتماد تصلك نسخة معتمدة (وتصل نسخة إلى أ. ماجد للأرشفة) وترسلها أنت إلى الجهة المختصة ← عند الرفض يعود إليك وحدك مع السبب.','<b>How it moves:</b> fill in and upload → it reaches Eng. Sherif Fathi → if approved you get the signed copy (Mr. Majed gets one for the archive) and you send it to the right party → if rejected it comes back to you only, with the reason.'),
 about:T('هذا النموذج لكل طلب تسويقي يحتاج إلى اعتماد: فاتورة مشتريات دعائية، أو تنفيذ تصوير درون، أو سداد قيمة تصوير درون، أو غير ذلك.','For any marketing request that needs approval: promotional purchase invoice, drone filming, drone filming payment, or other.'),
 name:['mk_kind','mk_payee'],
 secs:[
  {sec:T('1) الطلب','1) The request'),f:[
   {n:'mk_kind',type:'radio',req:1,l:T('نوع الطلب','Request type'),opts:[['فاتورة مشتريات دعائية','Promotional purchase invoice'],['تنفيذ تصوير درون','Drone filming'],['سداد قيمة تصوير درون','Drone filming payment'],['أخرى','Other']]},
   {n:'mk_kind_o',type:'text',req:1,show:{f:'mk_kind',in:['أخرى']},l:T('اكتب نوع الطلب','Request type')},
   {n:'mk_desc',type:'textarea',req:1,l:T('البيان: المطلوب وسببه','Description: what is needed and why')},
   {n:'mk_proj',type:'text',l:T('اسم المشروع (إن وجد)','Project name (if any)')}
  ]},
  {sec:T('2) المبلغ والسداد','2) Amount and payment'),f:[
   {n:'mk_amt',type:'amount',req:1,l:T('المبلغ (ريال)','Amount (SAR)')},
   {n:'mk_vat',type:'radio',req:1,l:T('الضريبة','VAT'),opts:VAT},
   {n:'mk_payee',type:'text',req:1,l:T('المستفيد (المورد أو المصور)','Payee (supplier or videographer)')},
   {n:'mk_pay',type:'radio',req:1,l:T('طريقة السداد','Payment method'),opts:[['تحويل للمورد','Transfer to supplier'],['نقدًا من العهدة','Cash from petty cash'],['استرداد مبلغ دفعته','Refund of what I paid']]},
   {n:'mk_date',type:'date',l:T('التاريخ المطلوب','Needed by')}
  ]},
  {sec:T('3) المرفقات','3) Attachments'),f:[
   {n:'mk_files',type:'file',multi:1,req:1,l:T('الفاتورة أو عرض السعر','Invoice or quotation'),hint:T('PDF أو صورة أو Excel أو Word — يمكنك رفع أكثر من ملف','PDF, image, Excel or Word — more than one file allowed')},
   {n:'n_note',type:'textarea',l:T('ملاحظات (اختياري)','Notes (optional)')}
  ]}
 ]};

window.NFORM_ORDER=['variation','invoice','invoice-taameed','letter','claim','payment','purchase','bill','execution','drawmod','sld','vtaameed','pricecmp','services'];
})();
