/* «📖 شرح البنود» لنموذج طلب عرض السعر ونموذج العقود — نفس شكل شرح النماذج الجديدة.
   المحتوى مكتوب من كود النموذجين نفسه (الخانات الإجبارية وشروطها) — أي تعديل في النموذج لازم يتعدّل هنا كمان.
   بيتحمّل جوه index.html / en.html / contract.html / contract-en.html، وصفحة النماذج المجمعة بتستخدم نفس المحتوى. */
(function(){
const T=(ar,en)=>({ar,en});
const R='r',C='c',O='o';
const D={
quote:{icon:'📋',no:'01',title:T('نموذج طلب عرض سعر','Quotation Request Form'),majed:T('عروض الأسعار','Quotations'),
 about:T('لأي عميل يطلب عرض سعر — بمخططات أو جدول كميات أو قائمة وحدات. يُسعَّر الطلب ويصدر عرض سعر على ورق الشركة. وإذا كان العرض قديمًا وأراد العميل تغيير شيء فيه، فاختر «تعديل على عرض سعر قديم».',
  'For any client who wants a quotation — with drawings, a BOQ or a list of units. The request is priced and issued as a quotation on company paper. If the quotation already exists and the client wants changes, choose «Amend an old quotation».'),
 rules:[T('أي حقل إلزامي * فارغ.','Any required field * is empty.'),
  T('لا يوجد ملف أساس لتسعير التكييف: يلزم ملف واحد على الأقل من (جدول كميات BOQ، مخطط تكييف / ميكانيك، مخطط Single Line، شوب دروينج تكييف، قائمة وحدات بالأعداد والقدرات، سكتش المندوب على المخطط). ولا يكفي المخطط المعماري أو الإنشائي وحده.','No HVAC pricing basis file: at least one of (BOQ, HVAC / mechanical drawing, Single Line, HVAC shop drawing, list of units with quantities and capacities, rep\'s sketch on the drawing). An architectural or structural drawing alone is not enough.'),
  T('اخترت «أخرى» في أي حقل ولم تكتب المقصود بها.','You chose «Other» in any field without writing what it is.'),
  T('جوال العميل أو بريده الإلكتروني مكتوب بشكل خاطئ (الجوال 10 أرقام ويبدأ بـ 05 أو 01، والبريد الإلكتروني بحروف إنجليزية ويحتوي على @).','Client mobile or e-mail written wrongly (mobile 10 digits starting 05 or 01; e-mail English letters with @).'),
  T('في حال وجود طلب اتصال عميل وعدم تدوين رقمه.','There is a client-call request but its number was not written.')],
 secs:[
  {t:T('نوع الطلب','Request type'),f:[
   {l:T('نوع الطلب','Request type'),k:R,h:T('«عرض سعر جديد» = طلب كامل من البداية. «تعديل على عرض سعر قديم» = يظهر قسم التعديل فقط، وتؤخذ بقية البيانات من العرض القديم.','«New quotation» = a full request from scratch. «Amend an old quotation» = only the amendment section shows; the rest is taken from the old quotation.')}]},
  {t:T('تعديل على عرض سعر قديم (إذا اخترت التعديل)','Amend an old quotation (if chosen)'),f:[
   {l:T('ارفع عرض السعر القديم','Upload the old quotation'),k:R,h:T('PDF أو صورة للعرض القديم — تظهر بقية الحقول بعد رفعه.','PDF or image of the old quotation — the other fields appear after you upload it.')},
   {l:T('رقم العرض القديم','Old quotation No.'),k:R,h:T('مكتوب على غلاف العرض — مثال: 261013.','Printed on the cover — e.g. 261013.')},
   {l:T('اسم العميل / اسم المشروع / مهندس المبيعات','Client / project / sales engineer'),k:R,h:T('كما هي في العرض القديم.','As in the old quotation.')},
   {l:T('نوع التعديل','Type of amendment'),k:R,h:T('يمكنك اختيار أكثر من نوع: تغيير علامة تجارية، زيادة أو نقص وحدات، إضافة أو حذف بنود، تغيير النطاق، تعديل السعر أو خصم، تعديل الدفعات، تعديل بيانات العميل أو الغلاف، مخطط جديد…','You can pick several: brand change, more/fewer units, items added or removed, scope change, price / discount, payments, client or cover data, new drawing…'),
    c:[T('إذا اخترت «مخطط جديد أو محدّث» ← يجب رفع المخطط الجديد.','If you choose «New or updated drawing» → the new drawing must be uploaded.'),T('إذا اخترت «أخرى» ← يجب كتابتها في تفاصيل التعديل.','If you choose «Other» → write it in the amendment details.')]},
   {l:T('السعر المستهدف (ريال)','Target price (SAR)'),k:O,h:T('إذا طلب العميل سعرًا محددًا.','If the client asked for a specific price.')},
   {l:T('تفاصيل التعديل','Amendment details'),k:R,h:T('المطلوب بدقة: ما الذي يتغير، وما الذي يُحذف، وما الذي يُضاف.','Exactly what changes, what is removed and what is added.')},
   {l:T('ملفات جديدة','New files'),k:O,h:T('مخطط محدّث، جدول كميات، صور… يُدمج كل ملف داخل ملف الـPDF نفسه.','Updated drawing, BOQ, photos… each file is merged into the same PDF.')}]},
  {t:T('1) بيانات العميل','1) Client details'),f:[
   {l:T('اسم العميل','Client name'),k:R,h:T('اسم الشركة كما في السجل التجاري، أو اسم الشخص للفرد — يُكتب على غلاف العرض.','Company name as in the CR, or the person\'s name — printed on the quotation cover.')},
   {l:T('نوع العميل','Client type'),k:R,h:T('شركة / مؤسسة / فرد — يحدد صيغة المخاطبة على الغلاف.','Company / establishment / individual — sets how the cover addresses the client.'),c:[T('«أخرى» ← اكتب النوع.','«Other» → write the type.')]},
   {l:T('اسم المهندس / المسؤول عند العميل','Client engineer / contact'),k:O,h:T('يُكتب على الغلاف: «السادة» + اسم الشركة، وتحته «سعادة المهندس» + هذا الاسم.','Printed on the cover: «Messrs» + company, then «Eng.» + this name.')},
   {l:T('اللقب على الغلاف','Title on the cover'),k:O,h:T('للعميل الفرد: «المكرم» إذا كتبها العميل كذلك، وإلا «سعادة».','For an individual: «Al-Mukarram» if the client uses it, otherwise «Sa\'adat».')},
   {l:T('جوال العميل','Client mobile'),k:O,c:[T('إذا كُتب فيجب أن يتكون من 10 أرقام ويبدأ بـ 05 أو 01 — وإلا يُرفض الطلب.','If written: 10 digits starting 05 or 01 — otherwise the request is rejected.')]},
   {l:T('الإيميل','E-mail'),k:O,c:[T('إذا كُتب فيجب أن يكون بحروف إنجليزية ويحتوي على @.','If written: English letters with @.')]},
   {l:T('المدينة','City'),k:R,h:T('تؤثر في تكلفة النقل والعمالة عند التسعير.','Affects transport and labour in pricing.'),c:[T('«أخرى» ← اكتب اسم المدينة.','«Other» → write the city.')]},
   {l:T('موقع المشروع','Project location'),k:O},
   {l:T('المالك والاستشاري','Owner & consultant'),k:O,h:T('إذا كان العميل مقاولًا عامًا، أو يوجد استشاري سيعتمد.','If the client is a main contractor, or a consultant will approve.')}]},
  {t:T('2) بيانات الطلب والمشروع','2) Request & project'),f:[
   {l:T('اسم المشروع','Project name'),k:R,h:T('كما سيُكتب على غلاف العرض — مثال: فيلا سكنية — حي الملقا.','As it will appear on the cover — e.g. Residential villa — Al Malqa.')},
   {l:T('نوع المشروع','Project type'),k:R,h:T('فيلا، استراحة، عمارة، مجمع، مكاتب، مسجد، مدرسة، مستودع، قاعة / فندق…','Villa, rest house, building, compound, offices, mosque, school, warehouse, hall / hotel…'),c:[T('«أخرى» ← اكتب النوع.','«Other» → write the type.')]},
   {l:T('مهندس المبيعات','Sales engineer'),k:R,h:T('تكون صفحته آخر صفحة في العرض.','His contact page is the last page of the quotation.')},
   {l:T('رقم اتصال العميل','Client call No.'),k:R,h:T('رقم الطلب من نموذج «طلب اتصال عميل». وإذا لم يوجد نموذج فاختر «بدون».','The number from the «Client Call Request» form. If there is none, tick «None».'),c:[T('في حال وجود طلب اتصال وعدم تدوين رقمه سيُرفض الطلب.','If a call request exists and its number is not written, the request is rejected.')]}]},
  {t:T('3) الأعمال المطلوبة وبياناتها','3) Works required'),f:[
   {l:T('الأعمال المطلوبة','Works required'),k:R,h:T('تكييف / كهرباء / مكافحة حريق / إنذار حريق / أعمال صحية / أخرى. كل عمل يفتح شريطًا أدناه يتضمن ملفاته وبنوده.','HVAC / electrical / fire fighting / fire alarm / plumbing / other. Each opens its own band with its files and items.')},
   {l:T('التسعير على أساس (لكل عمل)','Pricing basis (per discipline)'),k:R,h:T('حسب جدول الكميات المرفق، أو حسب المخططات المرفقة، أو كلاهما.','The attached BOQ, the attached drawings, or both.'),c:[T('«حسب جدول الكميات» ← يجب رفع ملف جدول الكميات.','«Per BOQ» → the BOQ file must be uploaded.'),T('«حسب المخططات» ← يجب رفع مخطط (معماري أو إنشائي أو تكييف أو شوب دروينج أو Single Line).','«Per drawings» → a drawing must be uploaded (architectural, structural, HVAC, shop drawing or Single Line).')]},
   {l:T('أنواع التكييف المطلوبة','HVAC types'),k:C,h:T('مخفي، جداري، كاسيت، دولابي، سنترال، VRF، باكدج، صحراوي، تشيلر، FCU، مراوح شفط… كل نوع يعرض علاماته التجارية.','Concealed, wall, cassette, floor, central, VRF, package, desert, chiller, FCU, exhaust fans… each type opens its brands.'),
    c:[T('تظهر وتصبح إلزامية إذا اخترت «تكييف».','Shown and required if you choose «HVAC».'),T('لكل نوع: علامة تجارية واحدة على الأقل، وبحد أقصى 4 علامات.','Per type: at least one brand, at most 4.'),T('إذا كانت للعلامة التجارية خيارات (إنفرتر / عادي، تبريد / تبريد وتسخين) فيجب الاختيار.','If a brand has options (inverter / on-off, cooling / heat pump) you must choose.')]},
   {l:T('الداكت والجريلات','Duct & grilles'),k:C,h:T('ضمن العرض، خارج العرض، الحساب من المخطط، حسب جدول الكميات، بدون داكت.','In scope, out of scope, take-off from the drawing, per BOQ, no duct.'),
    c:[T('تظهر وتصبح إلزامية إذا اخترت «تكييف».','Shown and required if you choose «HVAC».'),T('«الحساب من المخطط» ← يجب رفع شوب دروينج تكييف.','«Take-off from drawing» → an HVAC shop drawing must be uploaded.'),T('«حسب جدول الكميات» ← يجب رفع جدول الكميات.','«Per BOQ» → the BOQ must be uploaded.')]},
   {l:T('النحاس','Copper'),k:C,h:T('بسعر المتر، ضمن سعر الوحدة، حصر من المخطط، حسب جدول الكميات، تركيب فقط (العميل يورّد).','Per metre, included in the unit price, take-off from drawing, per BOQ, install only (client supplies).'),
    c:[T('تظهر وتصبح إلزامية إذا اخترت «تكييف».','Shown and required if you choose «HVAC».'),T('«ضمن سعر الوحدة» ← يجب كتابة عدد أمتار النحاس لكل وحدة.','«Included in unit price» → write the copper metres per unit.'),T('«حصر من المخطط» ← يلزم شوب دروينج تكييف.','«Take-off from drawing» → HVAC shop drawing required.'),T('«حسب جدول الكميات» ← يلزم جدول الكميات.','«Per BOQ» → BOQ required.')]},
   {l:T('البنود المطلوبة (كهرباء / حريق / إنذار / صحي)','Items required (electrical / fire / alarm / plumbing)'),k:C,h:T('ضع علامة على كل بند مطلوب في العرض.','Tick every item required in the quotation.'),c:[T('إلزامي لكل عمل اخترته من هذه الأعمال.','Required for each of these disciplines you choose.')]},
   {l:T('الماركات المطلوبة (لكل عمل)','Required brands (per discipline)'),k:O,h:T('إذا حدّد العميل علامات تجارية أو قائمة موردين معتمدين — فاكتبها.','If the client set brands or an approved vendor list — write them.')},
   {l:T('الأعمال المطلوبة (إذا اخترت «أخرى»)','Works required (if «Other»)'),k:C,h:T('اكتب جميع الأعمال الأخرى المطلوبة في العرض.','Write all the other works required.')},
   {l:T('النطاق','Scope'),k:R,h:T('توريد وتركيب / تركيب فقط / توريد فقط.','Supply & install / install only / supply only.'),c:[T('«أخرى» ← اكتبها.','«Other» → write it.')]},
   {l:T('العميل ذكر سعر مستهدف (تارجت)؟','Did the client give a target price?'),k:R,c:[T('«نعم» ← يجب كتابة المبلغ، ولا يُصدر العرض إلا باعتماد م. شريف شخصيًا.','«Yes» → write the amount; the quotation is issued only with Eng. Sherif\'s own approval.')]},
   {l:T('الدفعات','Payments'),k:R,h:T('الاعتيادية: 25% مقدم / 15% تأسيس ونحاس / 35% وحدات داخلية وداكت / 20% وحدات خارجية / 5% عند الجريلات والتشغيل.','Standard: 25% advance / 15% first fix & copper / 35% indoor units & duct / 20% outdoor units / 5% on grilles & commissioning.'),c:[T('«دفعات أخرى» ← يجب كتابتها، وتُعاد إلى م. شريف قبل الاعتماد.','«Other payments» → write them; they go back to Eng. Sherif before approval.')]},
   {l:T('نسبة الأرباح','Profit percentage'),k:O,h:T('🔒 مُغلقة — النسبة ثابتة ومحددة من الإدارة.','🔒 Locked — the percentage is fixed by management.'),c:[T('إذا فتحتها الإدارة: تصبح النسبة المستهدفة إلزامية من 15% إلى 200%.','If management opens it: the target percentage is required, 15% to 200%.')]},
   {l:T('ملاحظات العميل / طلبات خاصة','Client notes / special requests'),k:O}]},
  {t:T('الملفات التي تُسلَّم مع الطلب','Files delivered with the request'),f:[
   {l:T('طريقة الرفع','How to upload'),k:R,h:T('يُرفع كل ملف من زر «📎 ارفع» المجاور له، ولا تظهر العلامة ✓ إلا بعد الرفع. وتُدمج جميع الملفات داخل ملف الـPDF نفسه.','Each file is uploaded with the «📎 Upload» button next to it; the ✓ appears only after uploading. All files are merged into the same PDF.'),c:[T('المخططات بصيغة DXF أو PDF، ولا تُقبل الصور. ويُقبل ملف DWG بجانب DXF أو PDF، لا بدلًا منه.','Drawings as DXF or PDF, no photos. A DWG is accepted alongside a DXF or PDF, not instead of it.')]},
   {l:T('ملف أساس لتسعير التكييف','HVAC pricing basis'),k:C,h:T('جدول كميات BOQ، أو مخطط تكييف / ميكانيك، أو Single Line، أو شوب دروينج، أو قائمة وحدات (أعداد وقدرات)، أو سكتش المندوب على المخطط (مكان كل وحدة وما الذي ستغذيه).','BOQ, HVAC / mechanical drawing, Single Line, shop drawing, list of units (quantities & capacities), or the rep\'s sketch on the drawing (each unit\'s place and what it serves).'),c:[T('إذا كان التكييف مطلوبًا: يلزم واحد منها على الأقل — وبدونه يُرفض الطلب.','If HVAC is requested: at least one of them — otherwise the request is rejected.')]},
   {l:T('مخطط معماري / إنشائي','Architectural / structural drawing'),k:O,h:T('يُستخدم لحساب الأحمال وتوزيع الوحدات.','Used for load calculation and unit layout.')},
   {l:T('بيانات حساب الأحمال','Load calculation data'),k:C,h:T('«اعتيادي» = حسابنا على أسوأ حالة (كل واجهة تُعامل كأنها غربية). أو «بيانات المبنى» إذا توفرت لديك البيانات.','«Standard» = our worst-case calculation (every façade treated as west). Or «Building data» if you have it.'),c:[T('تظهر وتصبح إلزامية إذا رفعت مخططًا معماريًا أو إنشائيًا.','Shown and required if an architectural or structural drawing is uploaded.'),T('«بيانات المبنى» ← 6 حقول إلزامية: ارتفاع الدور، عزل الجدران، عزل السقف، الزجاج، اتجاه الشمال، عدد الأشخاص.','«Building data» → 6 required fields: floor height, wall insulation, roof insulation, glazing, north direction, occupants.')]},
   {l:T('مواصفات / RFQ العميل / عرض وكيل أو مورد / نموذج طلب اتصال عميل / صور الموقع','Specs / client RFQ / agent or supplier offer / client-call form / site photos'),k:O,h:T('كل ملف منها يساعد في التسعير — ارفعه إن وُجد.','Each helps pricing — upload it if available.')}]}
 ]},
contract:{icon:'📝',no:'02 · 03 · 04',title:T('نموذج العقود','Contracts Form'),majed:T('العقود / طلبات تعديل العقود / تعميد العقود','Contracts / contract amendments / contract assignments'),
 about:T('نموذج واحد يضم 3 طلبات: طلب عقد جديد، وطلب تعديل عقد، وطلب تعميد عقد. اختر نوع الطلب أولًا لتظهر حقوله. عرض السعر المعتمد هو مرجع العقد، فاكتب فقط ما ليس موجودًا في العرض.',
  'One form with 3 requests: new contract, contract amendment, and contract assignment. Choose the request type first and its fields appear. The approved quotation is the contract\'s reference, so write only what is not in it.'),
 rules:[T('أي حقل إلزامي * فارغ في نوع الطلب الذي اخترته.','Any required field * is empty in the chosen request type.'),
  T('طلب عقد من الطرف الأول (العميل) بدون ملف عقد العميل.','A client-drafted contract without the client\'s contract file.'),
  T('تعميد عقد: الدفعة المقدمة غير مسدّدة والعميل لا يطلب دراسة ← لا يُرفع للتعميد حتى السداد.','Assignment: advance not paid and no study requested → not submitted until payment.')],
 secs:[
  {t:T('مشترك','Common'),f:[
   {l:T('نوع الطلب','Request type'),k:R,h:T('📝 طلب عقد · ✏️ طلب تعديل عقد · ✅ طلب تعميد عقد.','📝 New contract · ✏️ Amend contract · ✅ Assign contract.')},
   {l:T('اسم مسؤول المبيعات','Sales rep name'),k:R,h:T('إلزامي في الأنواع الثلاثة.','Required in all three types.')},
   {l:T('📎 مرفقات أخرى','📎 Other attachments'),k:O,h:T('خانة رفع في الأنواع الثلاثة لأي مستند آخر يخص الطلب: PDF أو Excel أو Word أو صور أو مخططات DXF / DWG — ويمكن رفع أكثر من ملف.','An upload box in all three types for any other document: PDF, Excel, Word, images or DXF / DWG drawings — several files allowed.')},
   {l:T('🗒️ طلبات العميل','🗒️ Client requests'),k:C,h:T('زر في آخر النموذج في الأنواع الثلاثة: إذا أراد العميل إضافة شيء إلى العقد أو تعديله (الدفعات، مدة التنفيذ، الضمان، البنود…) فاضغط الزر واكتب كل طلب في حقل مستقل — حتى 10 طلبات.','Button at the end of the form in all three types: if the client wants to add or change something in the contract (payments, duration, warranty, items…) press it and write each request in its own box — up to 10.'),c:[T('إذا ضغطت الزر ← يجب كتابة طلب واحد على الأقل، وأي طلب اخترت نوعه يجب كتابة نصه.','If you press it → write at least one request, and any request whose type you picked needs its text.')]}]},
  {t:T('📝 طلب عقد','📝 New contract'),f:[
   {l:T('اسم العميل','Client name'),k:R,h:T('مثل السجل التجاري للشركة أو الهوية للفرد.','As in the company CR or the person\'s ID.')},
   {l:T('نوع العميل','Client type'),k:R,h:T('شركة / مؤسسة / فرد.','Company / establishment / individual.')},
   {l:T('السجل التجاري / الرقم الضريبي / الهوية','CR / VAT / ID'),k:O,h:T('تُكتب في العقد إن وُجدت — الهوية للفرد أو للمفوّض بالتوقيع.','Written into the contract if available — ID for an individual or the signatory.')},
   {l:T('مستندات العميل','Client documents'),k:O,h:T('خانة رفع: السجل التجاري، الشهادة الضريبية، الهوية أو الإقامة، التفويض بالتوقيع.','Upload box: commercial register, VAT certificate, ID or Iqama, signing authorisation.')},
   {l:T('المفوّض بالتوقيع','Authorised signatory'),k:R,h:T('من سيوقّع العقد، وصفته (مالك / مدير / وكيل) اختيارية.','Who signs the contract; his capacity (owner / manager / agent) is optional.')},
   {l:T('المدينة / الجوال / موقع المشروع','City / mobile / site'),k:R,c:[T('«أخرى» في المدينة ← اكتبها.','«Other» city → write it.')]},
   {l:T('الإيميل / المالك والاستشاري','E-mail / owner & consultant'),k:O},
   {l:T('رقم عرض السعر + الريفيجن','Quotation No. + revision'),k:R,h:T('آخر مراجعة (ريفيجن) وافق عليها العميل — مثال: 260815 F – R2.','The last revision the client accepted — e.g. 260815 F – R2.')},
   {l:T('البراند','Brand'),k:R,h:T('«حسب عرض السعر» إذا كان العرض يتضمن علامة تجارية واحدة.','«As per quotation» if the quotation has one brand.'),c:[T('إذا تضمّن العرض أكثر من اختيار ← يجب اختيار رقم الاختيار الذي وافق عليه العميل (اختيار 1، 2…).','If the quotation has several options → choose the option number the client accepted (Option 1, 2…).')]},
   {l:T('موافقة العميل','Client approval'),k:R,h:T('عرض موقّع، أو رسالة موافقة، أو تم الاتفاق تليفونيًا / مقابلة / في المكتب — وبدونها لا يُقبل الطلب.','Signed quotation, approval message, or agreed by phone / meeting / office — required.')},
   {l:T('مستند موافقة العميل','Client approval document'),k:O,h:T('خانة رفع تظهر عند اختيار «عرض موقّع» أو «رسالة موافقة»: ارفع العرض الموقّع أو صورة الرسالة.','Upload box shown for «Signed quotation» or «Approval message»: upload the signed quotation or an image of the message.')},
   {l:T('مصدر العقد','Contract source'),k:R,h:T('نموذج عقد نفال، أو عقد من الطرف الأول (العميل).','Nefal\'s template, or a contract drafted by the client.'),c:[T('«عقد من الطرف الأول» ← يجب إرفاق ملف عقد العميل، ولا يُعدّ العقد بدونه.','«Client\'s contract» → the client\'s contract file must be attached; no contract is made without it.')]},
   {l:T('نوع العقد','Contract kind'),k:R,h:T('«مسودة» إذا أراد المالك الاطلاع على العقد قبل التوقيع، أو «موقّع ومختوم».','«Draft» if the owner wants to review before signing, or «Signed & stamped».')}]},
  {t:T('✏️ طلب تعديل عقد','✏️ Amend contract'),f:[
   {l:T('رقم العقد','Contract No.'),k:R,h:T('رقم العقد الأصلي المطلوب تعديله — مثال: 26106.','The original contract number — e.g. 26106.')},
   {l:T('اسم العميل / المشروع','Client / project'),k:O},
   {l:T('ملف العقد الأصلي','Original contract file'),k:R,h:T('ارفع ملف العقد، أو حدّد أنه مسجّل لدينا في النظام.','Upload the contract file, or tick that it is on our system.')},
   {l:T('سبب التعديل','Reason'),k:R,h:T('تعديل كميات / تعديل بيانات / أخرى — يمكنك اختيار أكثر من سبب.','Quantities / data / other — you can pick several.'),
    c:[T('«تعديل كميات» ← يجب رفع ملف الكميات المعدّلة.','«Quantities» → upload the amended quantities file.'),T('«تعديل بيانات» ← اكتب فقط البيان الجديد في الحقل الذي سيتغير (الاسم، السجل، الرقم الضريبي، الهوية، المفوّض، المدينة، الجوال، البريد الإلكتروني، الموقع…).','«Data» → write only the new value in the field that changes (name, CR, VAT, ID, signatory, city, mobile, e-mail, site…).'),T('«أخرى» ← يجب كتابة السبب.','«Other» → write the reason.')]},
   {l:T('مستندات داعمة للتعديل','Supporting documents for the amendment'),k:O,h:T('خانة رفع: خطاب أو رسالة العميل، سجل تجاري جديد، مخطط معدّل، جدول كميات.','Upload box: client letter or message, new commercial register, revised drawing, BOQ.')},
   {l:T('مدة تمديد العقد','Contract extension'),k:R,h:T('من دون تمديد حتى 6 أشهر.','From none up to 6 months.'),c:[T('بحد أقصى 6 أشهر — ولا يوجد خيار أكثر من ذلك.','Maximum 6 months — no longer option exists.')]}]},
  {t:T('✅ طلب تعميد عقد','✅ Assign contract'),f:[
   {l:T('ملف العقد','Contract file'),k:R,h:T('ملف العقد الذي سيُرفع للتعميد (PDF أو Word أو صورة) — يُحفظ داخل ملف الـPDF نفسه.','The contract file to be assigned (PDF, Word or image) — kept inside the same PDF.')},
   {l:T('توقيع العميل على العقد','Client signature'),k:R,h:T('موقّع من العميل، أو لم يُوقَّع بعد (النسخة الموقّعة في الطريق).','Signed by the client, or not yet (signed copy coming).')},
   {l:T('التاريخ المتوقع لبدء العمل في الموقع','Expected site start date'),k:R,h:T('وعليه يُبنى الجدول الزمني والتدفق النقدي (الكاش فلو) المتوقع.','The schedule and expected cash flow are built on it.')},
   {l:T('الدفعة المقدمة + المبلغ المسدّد','Advance + amount paid'),k:R,h:T('هل هي مسدّدة بالكامل أم لا، والمبلغ (اكتب 0 إذا لم يُدفع شيء).','Fully paid or not, and the amount (write 0 if nothing).'),c:[T('إذا كانت الدفعة مسدّدة أو دُفع أي مبلغ ← يجب إرفاق مستند الدفع.','If paid or any amount was paid → the payment document is required.')]},
   {l:T('العميل طالب دراسة / مخططات؟','Study / drawings requested?'),k:R,h:T('دراسة أحمال، مخططات تنفيذية، أو تقديم للاستشاري.','Load study, shop drawings, or consultant submission.'),
    c:[T('الدفعة مسدّدة ← التعميد لجميع الأقسام.','Advance paid → assigned to all departments.'),T('الدفعة غير مسدّدة والعميل يطلب دراسة ← يكون التعميد للدراسات فقط حتى السداد.','Not paid and a study is requested → assigned to studies only until payment.'),T('الدفعة غير مسدّدة ولا يطلب العميل دراسة ← لا يُرفع الطلب.','Not paid and no study → not submitted.')]},
   {l:T('طلب استثناء','Exception request'),k:C,h:T('التعميد لجميع الأقسام قبل السداد — بقرار م. شريف فتحي فقط، ولكل عقد على حدة.','Assignment to all departments before payment — Eng. Sherif Fathi\'s decision only, per contract.'),c:[T('يظهر إذا كان العقد موقّعًا والدفعة غير مسدّدة. وإذا طلبته ← يصبح السبب وتاريخ السداد المتوقع إلزاميين.','Shown if the contract is signed and unpaid. If requested → reason and expected payment date are required.')]},
   {l:T('ملاحظات','Notes'),k:O,h:T('أي معلومة يلزم أن يعرفها م. شريف وليست مكتوبة في العقد.','Anything Eng. Sherif should know that is not in the contract.')}]}
 ]}
};
const G={req:T('إجباري','Required'),cnd:T('إجباري بشرط','Required if…'),opt:T('اختياري','Optional'),rules:T('يُرفض الطلب إذا:','The request is rejected if:'),
 r3:T('لا يُنشأ PDF للطلب المرفوض ولا يُرسل حتى يكتمل.','A rejected request makes no PDF and cannot be sent until complete.'),
 flow:T('<b>بعد الاعتماد:</b> يُحفظ الطلب لدى أ. ماجد (أرشيف نفال) في قسم «%s». ويُعاد المرفوض إليك مع سبب الرفض.','<b>After approval:</b> the request is filed with Mr. Majed (Nefal archive) under «%s». A rejected one comes back with the reason.'),
 btn:T('📖 شرح البنود','📖 Explain the fields'),close:T('إغلاق','Close'),cond:T('⚠️ شرط: ','⚠️ Condition: ')};
function html(id,L){const F=D[id],t=o=>o[L]||o.ar,esc=x=>String(x).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const tag=k=>'<span class="tg '+k+'">'+t(k==='r'?G.req:k==='c'?G.cnd:G.opt)+'</span>';
 return '<div class="hp-ab"><b>'+F.icon+' '+esc(t(F.title))+'</b><br>'+esc(t(F.about))+'</div><p class="flow">'+t(G.flow).replace('%s',esc(t(F.majed)))+'</p>'+
 '<div class="hp-legend">'+tag('r')+tag('c')+tag('o')+'</div><div class="hp-rules"><h3>'+t(G.rules)+'</h3><ul>'+F.rules.map(r=>'<li>'+esc(t(r))+'</li>').join('')+'<li>'+esc(t(G.r3))+'</li></ul></div>'+
 F.secs.map(s=>'<div class="hp-s"><h3>'+esc(t(s.t))+'</h3>'+s.f.map(f=>'<div class="hp-f"><b>'+esc(t(f.l))+' '+tag(f.k)+'</b>'+(f.h?'<p>'+esc(t(f.h))+'</p>':'')+(f.c||[]).map(c=>'<div class="hp-c">'+esc(t(c))+'</div>').join('')+'</div>').join('')+'</div>').join('')}
window.NOLD_GUIDE=html;window.NOLD=D;
/* زرار جوه النموذج نفسه */
const page=/contract(-en)?\.html/.test(location.pathname)?'contract':(/\/(en\.html|index\.html)?$/.test(location.pathname)&&document.getElementById('frm')?'quote':'');
if(!page)return;
const L=document.documentElement.lang==='en'?'en':'ar',t=o=>o[L]||o.ar;
const css='#ngoB{display:inline-flex;align-items:center;gap:6px;margin:8px 6px 0;min-height:48px;padding:6px 18px;border-radius:14px;background:#f2b705;color:#15202e;font:800 1rem Cairo,Tahoma,sans-serif;border:0;cursor:pointer}'+
 '#ngo{position:fixed;inset:0;z-index:99;background:rgba(10,20,40,.6);display:none}#ngo.on{display:block}'+
 '#ngo .in{position:absolute;inset:4vh 0 0;background:#fff;color:#15202e;border-radius:18px 18px 0 0;display:flex;flex-direction:column;max-width:780px;margin:0 auto;font:600 18px/1.65 Cairo,Tahoma,sans-serif;text-align:start}'+
 '#ngo .top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 16px;background:#f2b705;border-radius:18px 18px 0 0;font:800 1.2rem Cairo,sans-serif}'+
 '#ngo .top button{min-height:50px;min-width:100px;border:0;border-radius:12px;background:#15202e;color:#fff;font:800 1rem Cairo,sans-serif;cursor:pointer}'+
 '#ngo .body{overflow:auto;padding:12px 14px 50px}#ngo .hp-ab{background:#fff8e1;border:1px solid #f0dfa6;border-radius:12px;padding:10px 14px;margin:0 0 12px}'+
 '#ngo .flow{background:#eef6ff;border:1px solid #c9dbf5;border-radius:12px;padding:10px 14px;margin:0 0 12px;font-size:.92rem}'+
 '#ngo .hp-legend{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}#ngo .hp-s{border:2px solid #d5dde9;border-radius:14px;margin:0 0 12px;overflow:hidden}'+
 '#ngo .hp-s h3{margin:0;padding:10px 14px;background:#0f2f57;color:#fff;font:800 1.05rem Cairo,sans-serif}#ngo .hp-f{padding:10px 14px;border-top:1px solid #d5dde9}'+
 '#ngo .hp-f b{display:block;font-size:1.02rem}#ngo .hp-f p{margin:4px 0 0;font-size:.93rem;font-weight:600}'+
 '#ngo .hp-c{margin-top:6px;background:#fff3e0;border:1px solid #f0c27a;border-radius:10px;padding:6px 10px;font-size:.88rem;color:#7a4300}'+
 '#ngo .tg{display:inline-block;font-size:.78rem;font-weight:800;border-radius:99px;padding:1px 10px;margin-inline-start:6px;vertical-align:middle}#ngo .tg.r{background:#fde8e8;color:#b42318}#ngo .tg.o{background:#eef0f4;color:#3d4a5c}#ngo .tg.c{background:#fff3e0;color:#9a5200}'+
 '#ngo .hp-rules{border:2px solid #c62828;border-radius:14px;padding:10px 14px;margin:0 0 12px;background:#fdecea}#ngo .hp-rules h3{margin:0 0 6px;color:#b71c1c;font:800 1.05rem Cairo,sans-serif}#ngo .hp-rules li{margin:4px 0}';
function boot(){if(document.getElementById('ngoB'))return;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const b=document.createElement('button');b.type='button';b.id='ngoB';b.textContent=t(G.btn);
 const anchor=document.querySelector('header .lng264')||document.querySelector('header h1');if(anchor)anchor.insertAdjacentElement('afterend',b);else document.body.prepend(b);
 const ov=document.createElement('div');ov.id='ngo';ov.setAttribute('dir',L==='en'?'ltr':'rtl');ov.innerHTML='<div class="in"><div class="top"><span>'+t(G.btn)+' — '+t(D[page].title)+'</span><button type="button" id="ngoX">'+t(G.close)+'</button></div><div class="body" id="ngoBody"></div></div>';document.body.appendChild(ov);
 b.addEventListener('click',()=>{document.getElementById('ngoBody').innerHTML=html(page,L);ov.classList.add('on');document.getElementById('ngoBody').scrollTop=0});
 document.getElementById('ngoX').addEventListener('click',()=>ov.classList.remove('on'));ov.addEventListener('click',e=>{if(e.target===ov)ov.classList.remove('on')})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
