/* «📖 شرح البنود» لنموذج طلب عرض السعر ونموذج العقود — نفس شكل شرح النماذج الجديدة.
   المحتوى مكتوب من كود النموذجين نفسه (الخانات الإجبارية وشروطها) — أي تعديل في النموذج لازم يتعدّل هنا كمان.
   بيتحمّل جوه index.html / en.html / contract.html / contract-en.html، وصفحة النماذج المجمعة بتستخدم نفس المحتوى. */
(function(){
const T=(ar,en)=>({ar,en});
const R='r',C='c',O='o';
const D={
quote:{icon:'📋',no:'01',title:T('نموذج طلب عرض سعر','Quotation Request Form'),majed:T('عروض الأسعار','Quotations'),
 about:T('لأي عميل عايز عرض سعر — بمخططات أو جدول كميات أو قائمة وحدات. الطلب بيتسعّر ويطلع عرض سعر على ورق الشركة. لو العرض قديم والعميل عايز يغيّر فيه، اختار «تعديل على عرض سعر قديم».',
  'For any client who wants a quotation — with drawings, a BOQ or a list of units. The request is priced and issued as a quotation on company paper. If the quotation already exists and the client wants changes, choose «Amend an old quotation».'),
 rules:[T('أي خانة إجبارية * فاضية.','Any required field * is empty.'),
  T('مفيش ملف أساس لتسعير التكييف: لازم واحد على الأقل من (جدول كميات BOQ، مخطط تكييف / ميكانيك، مخطط Single Line، شوب دروينج تكييف، قائمة وحدات بالأعداد والقدرات، سكتش المندوب على المخطط). المخطط المعماري أو الإنشائي لوحده مش كفاية.','No HVAC pricing basis file: at least one of (BOQ, HVAC / mechanical drawing, Single Line, HVAC shop drawing, list of units with quantities and capacities, rep\'s sketch on the drawing). An architectural or structural drawing alone is not enough.'),
  T('اخترت «أخرى» في أي خانة ومكتبتش هي إيه.','You chose «Other» in any field without writing what it is.'),
  T('جوال العميل أو إيميله مكتوب غلط (الجوال 10 أرقام ويبدأ بـ 05 أو 01، والإيميل حروف إنجليزي وفيه @).','Client mobile or e-mail written wrongly (mobile 10 digits starting 05 or 01; e-mail English letters with @).'),
  T('في حال وجود طلب اتصال عميل ولم يتم تدوين رقمه.','There is a client-call request but its number was not written.')],
 secs:[
  {t:T('نوع الطلب','Request type'),f:[
   {l:T('نوع الطلب','Request type'),k:R,h:T('«عرض سعر جديد» = طلب كامل من الأول. «تعديل على عرض سعر قديم» = بيظهر بس قسم التعديل، والباقي بيتاخد من العرض القديم.','«New quotation» = a full request from scratch. «Amend an old quotation» = only the amendment section shows; the rest is taken from the old quotation.')}]},
  {t:T('تعديل على عرض سعر قديم (لو اخترت التعديل)','Amend an old quotation (if chosen)'),f:[
   {l:T('ارفع عرض السعر القديم','Upload the old quotation'),k:R,h:T('PDF أو صورة للعرض القديم — باقي الخانات بتظهر بعد ما ترفعه.','PDF or image of the old quotation — the other fields appear after you upload it.')},
   {l:T('رقم العرض القديم','Old quotation No.'),k:R,h:T('مكتوب على غلاف العرض — مثال: 261013.','Printed on the cover — e.g. 261013.')},
   {l:T('اسم العميل / اسم المشروع / مهندس المبيعات','Client / project / sales engineer'),k:R,h:T('زي ما هم في العرض القديم.','As in the old quotation.')},
   {l:T('نوع التعديل','Type of amendment'),k:R,h:T('تقدر تختار أكتر من نوع: تغيير ماركة، زيادة أو نقص وحدات، إضافة أو حذف بنود، تغيير النطاق، تعديل السعر أو خصم، تعديل الدفعات، تعديل بيانات العميل أو الغلاف، مخطط جديد…','You can pick several: brand change, more/fewer units, items added or removed, scope change, price / discount, payments, client or cover data, new drawing…'),
    c:[T('لو اخترت «مخطط جديد أو محدّث» ← لازم ترفع المخطط الجديد.','If you choose «New or updated drawing» → the new drawing must be uploaded.'),T('لو اخترت «أخرى» ← لازم تكتبها في تفاصيل التعديل.','If you choose «Other» → write it in the amendment details.')]},
   {l:T('السعر المستهدف (ريال)','Target price (SAR)'),k:O,h:T('لو العميل طالب سعر معيّن.','If the client asked for a specific price.')},
   {l:T('تفاصيل التعديل','Amendment details'),k:R,h:T('المطلوب بالظبط: إيه يتغير، وإيه يتشال، وإيه يتزود.','Exactly what changes, what is removed and what is added.')},
   {l:T('ملفات جديدة','New files'),k:O,h:T('مخطط محدّث، جدول كميات، صور… كل ملف بيتضم جوه نفس الـPDF.','Updated drawing, BOQ, photos… each file is merged into the same PDF.')}]},
  {t:T('1) بيانات العميل','1) Client details'),f:[
   {l:T('اسم العميل','Client name'),k:R,h:T('اسم الشركة زي السجل التجاري، أو اسم الشخص للفرد — بيتكتب على غلاف العرض.','Company name as in the CR, or the person\'s name — printed on the quotation cover.')},
   {l:T('نوع العميل','Client type'),k:R,h:T('شركة / مؤسسة / فرد — بيحدد صيغة المخاطبة على الغلاف.','Company / establishment / individual — sets how the cover addresses the client.'),c:[T('«أخرى» ← اكتب النوع.','«Other» → write the type.')]},
   {l:T('اسم المهندس / المسؤول عند العميل','Client engineer / contact'),k:O,h:T('بيتكتب على الغلاف: «السادة» + اسم الشركة، وتحته «سعادة المهندس» + الاسم ده.','Printed on the cover: «Messrs» + company, then «Eng.» + this name.')},
   {l:T('اللقب على الغلاف','Title on the cover'),k:O,h:T('للعميل الفرد: «المكرم» لو العميل كاتبها كده، وإلا «سعادة».','For an individual: «Al-Mukarram» if the client uses it, otherwise «Sa\'adat».')},
   {l:T('جوال العميل','Client mobile'),k:O,c:[T('لو اتكتب لازم 10 أرقام ويبدأ بـ 05 أو 01 — وإلا الطلب بيترفض.','If written: 10 digits starting 05 or 01 — otherwise the request is rejected.')]},
   {l:T('الإيميل','E-mail'),k:O,c:[T('لو اتكتب لازم حروف إنجليزي وفيه @.','If written: English letters with @.')]},
   {l:T('المدينة','City'),k:R,h:T('بتأثر على النقل والعمالة في التسعير.','Affects transport and labour in pricing.'),c:[T('«أخرى» ← اكتب اسم المدينة.','«Other» → write the city.')]},
   {l:T('موقع المشروع','Project location'),k:O},
   {l:T('المالك والاستشاري','Owner & consultant'),k:O,h:T('لو العميل مقاول عام، أو فيه استشاري هيعتمد.','If the client is a main contractor, or a consultant will approve.')}]},
  {t:T('2) بيانات الطلب والمشروع','2) Request & project'),f:[
   {l:T('اسم المشروع','Project name'),k:R,h:T('زي ما هيتكتب على غلاف العرض — مثال: فيلا سكنية — حي الملقا.','As it will appear on the cover — e.g. Residential villa — Al Malqa.')},
   {l:T('نوع المشروع','Project type'),k:R,h:T('فيلا، استراحة، عمارة، مجمع، مكاتب، مسجد، مدرسة، مستودع، قاعة / فندق…','Villa, rest house, building, compound, offices, mosque, school, warehouse, hall / hotel…'),c:[T('«أخرى» ← اكتب النوع.','«Other» → write the type.')]},
   {l:T('مهندس المبيعات','Sales engineer'),k:R,h:T('صفحته بتبقى آخر صفحة في العرض.','His contact page is the last page of the quotation.')},
   {l:T('رقم اتصال العميل','Client call No.'),k:R,h:T('رقم الطلب من نموذج «طلب اتصال عميل». لو مفيش نموذج علّم «بدون».','The number from the «Client Call Request» form. If there is none, tick «None».'),c:[T('في حال وجود طلب اتصال ولم يتم تدوين الرقم سيتم رفض الطلب.','If a call request exists and its number is not written, the request is rejected.')]}]},
  {t:T('3) الأعمال المطلوبة وبياناتها','3) Works required'),f:[
   {l:T('الأعمال المطلوبة','Works required'),k:R,h:T('تكييف / كهرباء / مكافحة حريق / إنذار حريق / أعمال صحية / أخرى. كل عمل بيفتح شريط تحت فيه ملفاته وبنوده.','HVAC / electrical / fire fighting / fire alarm / plumbing / other. Each opens its own band with its files and items.')},
   {l:T('التسعير على أساس (لكل عمل)','Pricing basis (per discipline)'),k:R,h:T('حسب جدول الكميات المرفق، أو حسب المخططات المرفقة، أو الاتنين.','The attached BOQ, the attached drawings, or both.'),c:[T('«حسب جدول الكميات» ← لازم ملف جدول الكميات يترفع.','«Per BOQ» → the BOQ file must be uploaded.'),T('«حسب المخططات» ← لازم مخطط يترفع (معماري أو إنشائي أو تكييف أو شوب دروينج أو Single Line).','«Per drawings» → a drawing must be uploaded (architectural, structural, HVAC, shop drawing or Single Line).')]},
   {l:T('أنواع التكييف المطلوبة','HVAC types'),k:C,h:T('مخفي، جداري، كاسيت، دولابي، سنترال، VRF، باكدج، صحراوي، تشيلر، FCU، مراوح شفط… كل نوع بيفتح ماركاته.','Concealed, wall, cassette, floor, central, VRF, package, desert, chiller, FCU, exhaust fans… each type opens its brands.'),
    c:[T('بتظهر وإجبارية لو اخترت «تكييف».','Shown and required if you choose «HVAC».'),T('لكل نوع: ماركة واحدة على الأقل، وأقصى 4 ماركات.','Per type: at least one brand, at most 4.'),T('لو الماركة ليها اختيارات (إنفرتر / عادي، تبريد / تبريد وتسخين) لازم تختار.','If a brand has options (inverter / on-off, cooling / heat pump) you must choose.')]},
   {l:T('الداكت والجريلات','Duct & grilles'),k:C,h:T('ضمن العرض، خارج العرض، الحساب من على المخطط، حسب جدول الكميات، مفيش داكت.','In scope, out of scope, take-off from the drawing, per BOQ, no duct.'),
    c:[T('بتظهر وإجبارية لو اخترت «تكييف».','Shown and required if you choose «HVAC».'),T('«الحساب من على المخطط» ← لازم شوب دروينج تكييف يترفع.','«Take-off from drawing» → an HVAC shop drawing must be uploaded.'),T('«حسب جدول الكميات» ← لازم جدول الكميات يترفع.','«Per BOQ» → the BOQ must be uploaded.')]},
   {l:T('النحاس','Copper'),k:C,h:T('بسعر المتر، ضمن سعر الوحدة، حصر من المخطط، حسب جدول الكميات، تركيب فقط (العميل يورّد).','Per metre, included in the unit price, take-off from drawing, per BOQ, install only (client supplies).'),
    c:[T('بتظهر وإجبارية لو اخترت «تكييف».','Shown and required if you choose «HVAC».'),T('«ضمن سعر الوحدة» ← لازم تكتب عدد أمتار النحاس لكل وحدة.','«Included in unit price» → write the copper metres per unit.'),T('«حصر من المخطط» ← لازم شوب دروينج تكييف.','«Take-off from drawing» → HVAC shop drawing required.'),T('«حسب جدول الكميات» ← لازم جدول الكميات.','«Per BOQ» → BOQ required.')]},
   {l:T('البنود المطلوبة (كهرباء / حريق / إنذار / صحي)','Items required (electrical / fire / alarm / plumbing)'),k:C,h:T('علّم على كل بند مطلوب في العرض.','Tick every item required in the quotation.'),c:[T('إجباري لكل عمل من دول اخترته.','Required for each of these disciplines you choose.')]},
   {l:T('الماركات المطلوبة (لكل عمل)','Required brands (per discipline)'),k:O,h:T('لو العميل محدد ماركات أو قائمة موردين معتمدة — اكتبها.','If the client set brands or an approved vendor list — write them.')},
   {l:T('الأعمال المطلوبة (لو اخترت «أخرى»)','Works required (if «Other»)'),k:C,h:T('اكتب كل الأعمال التانية المطلوبة في العرض.','Write all the other works required.')},
   {l:T('النطاق','Scope'),k:R,h:T('توريد وتركيب / تركيب فقط / توريد فقط.','Supply & install / install only / supply only.'),c:[T('«أخرى» ← اكتبها.','«Other» → write it.')]},
   {l:T('العميل ذكر سعر مستهدف (تارجت)؟','Did the client give a target price?'),k:R,c:[T('«نعم» ← لازم تكتب المبلغ، والعرض ما يتصدرش غير باعتماد م. شريف بنفسه.','«Yes» → write the amount; the quotation is issued only with Eng. Sherif\'s own approval.')]},
   {l:T('الدفعات','Payments'),k:R,h:T('الاعتيادية: 25% مقدم / 15% تأسيس ونحاس / 35% وحدات داخلية وداكت / 20% وحدات خارجية / 5% عند الجريلات والتشغيل.','Standard: 25% advance / 15% first fix & copper / 35% indoor units & duct / 20% outdoor units / 5% on grilles & commissioning.'),c:[T('«دفعات أخرى» ← لازم تكتبها، وبترجع لـ م. شريف قبل الاعتماد.','«Other payments» → write them; they go back to Eng. Sherif before approval.')]},
   {l:T('نسبة الأرباح','Profit percentage'),k:O,h:T('🔒 مقفولة — النسبة ثابتة ومحددة من الإدارة.','🔒 Locked — the percentage is fixed by management.'),c:[T('لو الإدارة فتحتها: النسبة المستهدفة إجبارية من 15% لغاية 200%.','If management opens it: the target percentage is required, 15% to 200%.')]},
   {l:T('ملاحظات العميل / طلبات خاصة','Client notes / special requests'),k:O}]},
  {t:T('الملفات اللي بتتسلّم مع الطلب','Files delivered with the request'),f:[
   {l:T('طريقة الرفع','How to upload'),k:R,h:T('كل ملف بيترفع من زرار «📎 ارفع» جنبه، والعلامة ✓ ما بتظهرش غير بعد الرفع. كل الملفات بتتضم جوه نفس الـPDF.','Each file is uploaded with the «📎 Upload» button next to it; the ✓ appears only after uploading. All files are merged into the same PDF.'),c:[T('المخططات DXF أو PDF بس — مش DWG ومش صورة.','Drawings DXF or PDF only — not DWG, not a photo.')]},
   {l:T('ملف أساس لتسعير التكييف','HVAC pricing basis'),k:C,h:T('جدول كميات BOQ، أو مخطط تكييف / ميكانيك، أو Single Line، أو شوب دروينج، أو قائمة وحدات (أعداد وقدرات)، أو سكتش المندوب على المخطط (مكان كل وحدة وهتغذي إيه).','BOQ, HVAC / mechanical drawing, Single Line, shop drawing, list of units (quantities & capacities), or the rep\'s sketch on the drawing (each unit\'s place and what it serves).'),c:[T('لو التكييف مطلوب: واحد منهم على الأقل — من غيره الطلب بيترفض.','If HVAC is requested: at least one of them — otherwise the request is rejected.')]},
   {l:T('مخطط معماري / إنشائي','Architectural / structural drawing'),k:O,h:T('بيستخدم لحساب الأحمال وتوزيع الوحدات.','Used for load calculation and unit layout.')},
   {l:T('بيانات حساب الأحمال','Load calculation data'),k:C,h:T('«اعتيادي» = حسبتنا على أسوأ حالة (كل واجهة كأنها غرب). أو «بيانات المبنى» لو عندك البيانات.','«Standard» = our worst-case calculation (every façade treated as west). Or «Building data» if you have it.'),c:[T('بتظهر وإجبارية لو رفعت مخطط معماري أو إنشائي.','Shown and required if an architectural or structural drawing is uploaded.'),T('«بيانات المبنى» ← 6 خانات إجبارية: ارتفاع الدور، عزل الحوائط، عزل السقف، الزجاج، اتجاه الشمال، عدد الأشخاص.','«Building data» → 6 required fields: floor height, wall insulation, roof insulation, glazing, north direction, occupants.')]},
   {l:T('مواصفات / RFQ العميل / عرض وكيل أو مورد / نموذج طلب اتصال عميل / صور الموقع','Specs / client RFQ / agent or supplier offer / client-call form / site photos'),k:O,h:T('أي ملف منهم بيساعد في التسعير — ارفعه لو موجود.','Each helps pricing — upload it if available.')}]}
 ]},
contract:{icon:'📝',no:'02 · 03 · 04',title:T('نموذج العقود','Contracts Form'),majed:T('العقود / طلبات تعديل العقود / تعميد العقود','Contracts / contract amendments / contract assignments'),
 about:T('نموذج واحد فيه 3 طلبات: طلب عقد جديد، طلب تعديل عقد، وطلب تعميد عقد. اختار نوع الطلب الأول وخاناته بتظهر. عرض السعر المعتمد هو مرجع العقد، فاكتب بس اللي مش موجود في العرض.',
  'One form with 3 requests: new contract, contract amendment, and contract assignment. Choose the request type first and its fields appear. The approved quotation is the contract\'s reference, so write only what is not in it.'),
 rules:[T('أي خانة إجبارية * فاضية في نوع الطلب اللي اخترته.','Any required field * is empty in the chosen request type.'),
  T('طلب عقد من الطرف الأول (العميل) من غير ملف عقد العميل.','A client-drafted contract without the client\'s contract file.'),
  T('تعميد عقد: الدفعة المقدمة مش مسدّدة والعميل مش طالب دراسة ← ما يترفعش للتعميد لحد السداد.','Assignment: advance not paid and no study requested → not submitted until payment.')],
 secs:[
  {t:T('مشترك','Common'),f:[
   {l:T('نوع الطلب','Request type'),k:R,h:T('📝 طلب عقد · ✏️ طلب تعديل عقد · ✅ طلب تعميد عقد.','📝 New contract · ✏️ Amend contract · ✅ Assign contract.')},
   {l:T('اسم مسؤول المبيعات','Sales rep name'),k:R,h:T('إجباري في التلات أنواع.','Required in all three types.')},
   {l:T('🗒️ طلبات العميل','🗒️ Client requests'),k:C,h:T('زرار في آخر النموذج في التلات أنواع: لو العميل عايز يضيف أو يعدّل حاجة في العقد (الدفعات، مدة التنفيذ، الضمان، بنود…) دوس الزرار واكتب كل طلب في خانة لوحده — لحد 10 طلبات.','Button at the end of the form in all three types: if the client wants to add or change something in the contract (payments, duration, warranty, items…) press it and write each request in its own box — up to 10.'),c:[T('لو دوست الزرار ← لازم تكتب طلب واحد على الأقل، وأي طلب اخترت نوعه لازم تكتب نصه.','If you press it → write at least one request, and any request whose type you picked needs its text.')]}]},
  {t:T('📝 طلب عقد','📝 New contract'),f:[
   {l:T('اسم العميل','Client name'),k:R,h:T('زي السجل التجاري للشركة أو زي الهوية للفرد.','As in the company CR or the person\'s ID.')},
   {l:T('نوع العميل','Client type'),k:R,h:T('شركة / مؤسسة / فرد.','Company / establishment / individual.')},
   {l:T('السجل التجاري / الرقم الضريبي / الهوية','CR / VAT / ID'),k:O,h:T('بتتكتب في العقد لو موجودة — الهوية للفرد أو للمفوّض بالتوقيع.','Written into the contract if available — ID for an individual or the signatory.')},
   {l:T('المفوّض بالتوقيع','Authorised signatory'),k:R,h:T('اللي هيوقّع العقد، وصفته (مالك / مدير / وكيل) اختيارية.','Who signs the contract; his capacity (owner / manager / agent) is optional.')},
   {l:T('المدينة / الجوال / موقع المشروع','City / mobile / site'),k:R,c:[T('«أخرى» في المدينة ← اكتبها.','«Other» city → write it.')]},
   {l:T('الإيميل / المالك والاستشاري','E-mail / owner & consultant'),k:O},
   {l:T('رقم عرض السعر + الريفيجن','Quotation No. + revision'),k:R,h:T('آخر ريفيجن العميل وافق عليه — مثال: 260815 F – R2.','The last revision the client accepted — e.g. 260815 F – R2.')},
   {l:T('البراند','Brand'),k:R,h:T('«حسب عرض السعر» لو العرض فيه براند واحد.','«As per quotation» if the quotation has one brand.'),c:[T('لو العرض فيه أكتر من اختيار ← لازم تختار رقم الاختيار اللي العميل وافق عليه (اختيار 1، 2…).','If the quotation has several options → choose the option number the client accepted (Option 1, 2…).')]},
   {l:T('موافقة العميل','Client approval'),k:R,h:T('عرض موقّع، أو رسالة موافقة، أو تم الاتفاق تليفونيًا / مقابلة / في المكتب — من غيرها الطلب ما يتقبلش.','Signed quotation, approval message, or agreed by phone / meeting / office — required.')},
   {l:T('مصدر العقد','Contract source'),k:R,h:T('نموذج عقد نفال، أو عقد من الطرف الأول (العميل).','Nefal\'s template, or a contract drafted by the client.'),c:[T('«عقد من الطرف الأول» ← لازم ملف عقد العميل يترفق، ومن غيره ما يتعملش عقد.','«Client\'s contract» → the client\'s contract file must be attached; no contract is made without it.')]},
   {l:T('نوع العقد','Contract kind'),k:R,h:T('«مسودة» لو المالك عايز يشوف العقد قبل ما يوقّع، أو «موقّع ومختوم».','«Draft» if the owner wants to review before signing, or «Signed & stamped».')}]},
  {t:T('✏️ طلب تعديل عقد','✏️ Amend contract'),f:[
   {l:T('رقم العقد','Contract No.'),k:R,h:T('رقم العقد الأصلي اللي هيتعدل — مثال: 26106.','The original contract number — e.g. 26106.')},
   {l:T('اسم العميل / المشروع','Client / project'),k:O},
   {l:T('ملف العقد الأصلي','Original contract file'),k:R,h:T('ارفع ملف العقد، أو علّم إنه متسجل عندنا على السيستم.','Upload the contract file, or tick that it is on our system.')},
   {l:T('سبب التعديل','Reason'),k:R,h:T('تعديل كميات / تعديل بيانات / أخرى — تقدر تختار أكتر من سبب.','Quantities / data / other — you can pick several.'),
    c:[T('«تعديل كميات» ← لازم ترفع ملف الكميات المعدّلة.','«Quantities» → upload the amended quantities file.'),T('«تعديل بيانات» ← اكتب بس البيان الجديد في الخانة اللي هتتغير (اسم، سجل، ضريبي، هوية، مفوّض، مدينة، جوال، إيميل، موقع…).','«Data» → write only the new value in the field that changes (name, CR, VAT, ID, signatory, city, mobile, e-mail, site…).'),T('«أخرى» ← لازم تكتب السبب.','«Other» → write the reason.')]},
   {l:T('مدة تمديد العقد','Contract extension'),k:R,h:T('من غير تمديد لحد 6 شهور.','From none up to 6 months.'),c:[T('بحد أقصى 6 شهور — مفيش اختيار أكتر من كده.','Maximum 6 months — no longer option exists.')]}]},
  {t:T('✅ طلب تعميد عقد','✅ Assign contract'),f:[
   {l:T('ملف العقد','Contract file'),k:R,h:T('PDF أو صورة العقد اللي هيترفع للتعميد — بيتضم جوه نفس الـPDF.','PDF or image of the contract — merged into the same PDF.')},
   {l:T('توقيع العميل على العقد','Client signature'),k:R,h:T('موقّع من العميل، أو لسه (النسخة الموقّعة جاية).','Signed by the client, or not yet (signed copy coming).')},
   {l:T('التاريخ المتوقع لبدء العمل في الموقع','Expected site start date'),k:R,h:T('عليه بيتبني الجدول الزمني والكاش فلو المتوقع.','The schedule and expected cash flow are built on it.')},
   {l:T('الدفعة المقدمة + المبلغ المسدّد','Advance + amount paid'),k:R,h:T('مسدّدة بالكامل ولا لأ، والمبلغ (اكتب 0 لو مفيش).','Fully paid or not, and the amount (write 0 if nothing).'),c:[T('لو الدفعة مسدّدة أو فيه أي مبلغ اتدفع ← لازم مستند الدفع.','If paid or any amount was paid → the payment document is required.')]},
   {l:T('العميل طالب دراسة / مخططات؟','Study / drawings requested?'),k:R,h:T('دراسة أحمال، مخططات تنفيذية، أو تقديم للاستشاري.','Load study, shop drawings, or consultant submission.'),
    c:[T('الدفعة مسدّدة ← التعميد لجميع الأقسام.','Advance paid → assigned to all departments.'),T('الدفعة مش مسدّدة والعميل طالب دراسة ← التعميد للدراسات بس لحد السداد.','Not paid and a study is requested → assigned to studies only until payment.'),T('الدفعة مش مسدّدة ومش طالب دراسة ← الطلب ما يترفعش.','Not paid and no study → not submitted.')]},
   {l:T('طلب استثناء','Exception request'),k:C,h:T('التعميد لجميع الأقسام قبل السداد — بقرار م. شريف فتحي بس، لكل عقد لوحده.','Assignment to all departments before payment — Eng. Sherif Fathi\'s decision only, per contract.'),c:[T('بيظهر لو العقد موقّع والدفعة مش مسدّدة. لو طلبته ← السبب وتاريخ السداد المتوقع إجباريين.','Shown if the contract is signed and unpaid. If requested → reason and expected payment date are required.')]},
   {l:T('ملاحظات','Notes'),k:O,h:T('أي حاجة م. شريف لازم يعرفها ومش مكتوبة في العقد.','Anything Eng. Sherif should know that is not in the contract.')}]}
 ]}
};
const G={req:T('إجباري','Required'),cnd:T('إجباري بشرط','Required if…'),opt:T('اختياري','Optional'),rules:T('الطلب بيترفض لو:','The request is rejected if:'),
 r3:T('الطلب المرفوض ما يطلعش PDF ولا يتبعت لحد ما يكمل.','A rejected request makes no PDF and cannot be sent until complete.'),
 flow:T('<b>بعد الاعتماد:</b> الطلب بيتحفظ عند أ. ماجد (أرشيف نفال) في قسم «%s». المرفوض بيرجع لك بسبب الرفض.','<b>After approval:</b> the request is filed with Mr. Majed (Nefal archive) under «%s». A rejected one comes back with the reason.'),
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
