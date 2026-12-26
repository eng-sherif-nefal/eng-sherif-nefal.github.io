
// ===== لوحات المتابعة من السكربت (أمر 366، 20-12-2026 — اختيار م. شريف رقم 1) =====
// الجولة السحابية بتحط بيانات كل اللوحات في ملف خاص في فولدر «بيانات اللوحات — خاص»،
// واللوحة بتطلب بياناتها من هنا بالرقم السري بتاعها، والسكربت بيرجّع لها نصيبها بس حسب أوامر «أوامر لوحات المتابعة».
// الإعدادات (الأرقام السرية + أوامر الإظهار) في Script Properties الخاصة بحساب م. شريف، ورقمه هو محفوظ كبصمة (hash) بس.
const BOARD_DATA_FOLDER = '1c3II6lHQ-E0LdCYGWj81dCNMNjaag5kf';
const B_KEYS = [
 ['tab_quotes','q','tab_quotes'],['tab_pending','q','tab_pending'],['q_fin','q','fin'],['q_review','q','review'],['q_f_quote','q','f_quote'],['q_f_analysis','q','f_analysis'],
 ['tab_contracts','c','tab_contracts'],['c_fin','c','fin'],['c_alerts','c','alerts'],['c_penalties','c','penalties'],['c_review','c','review'],['c_f_contract','c','f_contract'],['c_f_quote','c','f_quote'],['c_f_analysis','c','f_analysis'],
 ['tab_running','r','tab_running'],['r_pays','r','pays'],['r_penalties','r','penalties'],['r_phones','r','phones'],['r_f_contract','r','f_contract'],['r_f_quote','r','f_quote'],['r_f_analysis','r','f_analysis']
];
const B_OLD = ['tab_quotes','tab_pending','tab_contracts','tab_running','fin','alerts','penalties','review','pays','phones','f_quote','f_contract','f_analysis'];
const B_DEF_GM = (function(){const o={};B_OLD.forEach(k=>o[k]=true);return o;})();
const B_DEF_REPS = (function(){const o=Object.assign({},B_DEF_GM);o.fin=false;o.alerts=false;o.review=false;o.f_analysis=false;return o;})();
function bNorm_(s){return String(s||'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');}
function bPw_(v){return String(v==null?'':v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s\-_ـ.]/g,'').toLowerCase().replace(/نيفال|نفال/g,'nefal');}
function bFileKind_(f){const t=(f.g||'')+' '+(f.l||'');if(/تحليل/.test(t))return 'f_analysis';if(/العقد|التعميد|معمّد|عقد /.test(f.g||'')||/^العقد/.test(f.l||''))return 'f_contract';return 'f_quote';}
function bDef_(v){return v===true||v===false;}
function bPick_(list,d){for(const v of list)if(bDef_(v))return v;return d;}
function bEffective_(cfg,who){
  const out={};
  if(who==='gm'){const sh=(cfg.gm&&cfg.gm.show)||{};B_KEYS.forEach(([k,,o])=>out[k]=bPick_([sh[k],sh[o]],B_DEF_GM[o]));return out;}
  const g=(cfg.reps&&cfg.reps.general)||{},ov=who==='general'?{}:((cfg.reps.list[who]||{}).ov||{});
  B_KEYS.forEach(([k,,o])=>out[k]=bPick_([ov[k],ov[o],g[k],g[o]],B_DEF_REPS[o]));
  return out;
}
function bMine_(x,rep){const s=bNorm_(x.sales||x.rep||'');return (rep.match||[]).some(m=>m&&s.indexOf(bNorm_(m))>=0);}
// أمر 375 (20-12-2026): «معد الطلب» — البند يروح لمعد الطلب الأول للمراجعة، وبعد ما يضغط «تمت المراجعة» يوصل للمندوب.
// لو المعد هو نفسه المندوب، أو اسمه «أخرى» مش من أصحاب اللوحات، البند يوصل للمندوب على طول (ونسخة ماجد في أرشيفه زي كل المعتمد).
function bNameIs_(name,rep){const s=bNorm_(name||'');return !!s&&(rep.match||[]).some(m=>m&&s.indexOf(bNorm_(m))>=0);}
function bOnBoard_(cfg,name){return Object.keys(cfg.reps.list).some(k=>bNameIs_(name,cfg.reps.list[k]));}
function bPrepOk_(){try{return JSON.parse(bProps_().getProperty('PREPOK')||'{}');}catch(e){return {};}}
function bPk_(sec,x){return sec+':'+String(x.key||x.no||x.project||'');}
function bFilter_(M,cfg,who){
  const S=bEffective_(cfg,who),rep=who==='gm'?null:cfg.reps.list[who];
  const OKP=bPrepOk_();
  const pick=(a,sec)=>(a||[]).map(x=>{const y=JSON.parse(JSON.stringify(x));y._pk=bPk_(sec,x);return y;}).filter(x=>{
    if(!rep)return true;
    const asRep=bMine_(x,rep),asPrep=bNameIs_(x.prep,rep);
    if(asPrep&&!asRep){x.prepView=true;x.prepOk=!!OKP[x._pk];return true;}
    if(!asRep)return false;
    if(!x.prep||asPrep||!bOnBoard_(cfg,x.prep))return true;
    return !!OKP[x._pk];
  });
  const fixFiles=(x,sec)=>{x.files=(x.files||[]).filter(f=>f.g==='المطالبات المالية'||S[sec+'_'+bFileKind_(f)]!==false);return x;};
  const out={updated:M.updated,viewer:who==='gm'?{title:'لوحة متابعة نفال للتكييف',pill:'نسخة سعادة المدير العام حفظه الله'}:{title:'لوحة متابعة — '+rep.name,pill:'نسخة مسؤول المبيعات'},show:Object.assign({},S,{pays:S.r_pays})};
  const q=pick(M.quotes,'q').filter(x=>x.pending?S.tab_pending:S.tab_quotes);
  q.forEach(x=>{fixFiles(x,'q');if(!S.q_fin){delete x.fin;delete x.profitPct;(x.refs||[]).forEach(r=>{delete r.note});}if(!S.q_review){delete x.done;}});
  if(S.tab_quotes||S.tab_pending)out.quotes=q;
  if(S.tab_contracts){out.contracts=pick(M.contracts,'c').map(x=>{fixFiles(x,'c');if(!S.c_fin)delete x.profitPct;if(!S.c_alerts)x.profitAlerts=[];if(!S.c_penalties)x.penalties=[];if(!S.c_review){x.issues=[];x.mismatches=[];x.legal=[];x.done=[];x.note='';}return x;});}
  if(S.tab_running){out.running=pick(M.running,'r').map(x=>{fixFiles(x,'r');if(!S.r_pays){x.pays=[];x.hidePays=true;}if(!S.r_penalties)x.penalty='';if(!S.r_phones){x.clientMob='';}return x;});}
  return out;
}
function bProps_(){return PropertiesService.getScriptProperties();}
function bCfg_(){const s=bProps_().getProperty('BCFG');return s?JSON.parse(s):null;}
function bHash_(salt,pw){return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,salt+'|'+bPw_(pw),Utilities.Charset.UTF_8).map(b=>('0'+(b&255).toString(16)).slice(-2)).join('');}
function bAdminOk_(pw){const h=bProps_().getProperty('BADMIN');if(!h||!pw)return false;const p=h.split(':');return bHash_(p[0],pw)===p[1];}
function bSetAdmin_(pw){const salt=Utilities.getUuid();bProps_().setProperty('BADMIN',salt+':'+bHash_(salt,pw));}
// قفل بعد 5 محاولات غلط لمدة 15 دقيقة لكل لوحة
function bTries_(id){return Number(CacheService.getScriptCache().get('bt_'+id)||0);}
function bFail_(id){const c=CacheService.getScriptCache();c.put('bt_'+id,String(bTries_(id)+1),900);}
function bReset_(id){CacheService.getScriptCache().remove('bt_'+id);}
function bLatestFile_(){
  const it=DriveApp.getFolderById(BOARD_DATA_FOLDER).getFiles();let best=null;
  while(it.hasNext()){const f=it.next();if(f.isTrashed()||f.getName().indexOf('boards-data')!==0)continue;if(!best||f.getDateCreated()>best.getDateCreated())best=f;}
  return best;
}
function bData_(){
  const f=bLatestFile_();if(!f)throw new Error('no-data');
  const c=CacheService.getScriptCache(),key='bd_'+f.getId(),parts=c.get(key+'_n');
  if(parts){const ks=[];for(let i=0;i<Number(parts);i++)ks.push(key+'_'+i);const got=c.getAll(ks);if(ks.every(k=>got[k]!=null))return JSON.parse(ks.map(k=>got[k]).join(''));}
  const s=f.getBlob().getDataAsString('UTF-8'),M=JSON.parse(s);
  try{const n=Math.ceil(s.length/90000),o={};for(let i=0;i<n;i++)o[key+'_'+i]=s.slice(i*90000,(i+1)*90000);o[key+'_n']=String(n);c.putAll(o,600);}catch(e){}
  return M;
}
function bBoardPw_(cfg,b){if(b==='gm')return cfg.gm&&cfg.gm.pw;if(b==='majed')return cfg.majed&&cfg.majed.pw;const r=cfg.reps&&cfg.reps.list&&cfg.reps.list[b];return r&&r.pw;}
function bBoardOn_(cfg,b){if(b==='gm')return !(cfg.gm&&cfg.gm.on===false);if(b==='majed')return !!(cfg.majed&&cfg.majed.on!==false);const r=cfg.reps.list[b];return !!r&&r.on!==false;}
function boardApi_(d){
  const act=String(d.act||'');
  if(act==='status'){const cfg=bCfg_();return {ok:true,setup:!!bProps_().getProperty('BADMIN'),cfg:!!cfg,open:bProps_().getProperty('SETUP_OPEN')==='1'};}
  if(act==='board'||act==='file'){
    const cfg=bCfg_();if(!cfg)return {ok:false,err:'not-setup'};
    const b=String(d.b||'');if(b!=='gm'&&!(cfg.reps&&cfg.reps.list&&cfg.reps.list[b]))return {ok:false,err:'board'};
    if(!bBoardOn_(cfg,b))return {ok:false,err:'off'};
    if(bTries_(b)>=5)return {ok:false,err:'locked'};
    const pw=bBoardPw_(cfg,b);if(!pw||bPw_(d.p)!==bPw_(pw)){bFail_(b);return {ok:false,err:'pw',left:Math.max(0,5-bTries_(b))};}
    bReset_(b);
    let M;try{M=bData_();}catch(e){return {ok:false,err:'no-data'};}
    const D=bFilter_(M,cfg,b);
    if(act==='board')return {ok:true,data:D};
    const id=String(d.id||'');const all=[].concat(D.quotes||[],D.contracts||[],D.running||[]);
    if(!id||!all.some(x=>(x.files||[]).some(f=>f.u==='g:'+id)))return {ok:false,err:'file'};
    const f=DriveApp.getFileById(id);if(f.getSize()>40*1024*1024)return {ok:false,err:'big',url:f.getUrl()};
    const bl=f.getBlob();return {ok:true,name:f.getName(),mime:bl.getContentType(),b64:Utilities.base64Encode(bl.getBytes())};
  }
  if(act==='prep-ok'){
    const cfg=bCfg_();if(!cfg)return {ok:false,err:'not-setup'};
    const b=String(d.b||'');if(!(cfg.reps&&cfg.reps.list&&cfg.reps.list[b]))return {ok:false,err:'board'};
    if(!bBoardOn_(cfg,b))return {ok:false,err:'off'};
    if(bTries_(b)>=5)return {ok:false,err:'locked'};
    const pw=bBoardPw_(cfg,b);if(!pw||bPw_(d.p)!==bPw_(pw)){bFail_(b);return {ok:false,err:'pw',left:Math.max(0,5-bTries_(b))};}
    bReset_(b);
    let M;try{M=bData_();}catch(e){return {ok:false,err:'no-data'};}
    const D=bFilter_(M,cfg,b),k=String(d.k||'');
    const it=[].concat(D.quotes||[],D.contracts||[],D.running||[]).find(x=>x._pk===k&&x.prepView);
    if(!it)return {ok:false,err:'item'};
    const L=LockService.getScriptLock();L.waitLock(10000);
    try{const OK=bPrepOk_();if(!OK[k]){OK[k]={at:new Date().toISOString(),by:b};bProps_().setProperty('PREPOK',JSON.stringify(OK));}}finally{L.releaseLock();}
    return {ok:true};
  }
  if(act==='admin-setup'){
    const P=bProps_();if(P.getProperty('BADMIN'))return {ok:false,err:'already'};if(P.getProperty('SETUP_OPEN')!=='1')return {ok:false,err:'closed'};
    if(!d.admin||bPw_(d.admin).length<4||!d.cfg||!d.cfg.reps)return {ok:false,err:'bad'};
    bSetAdmin_(d.admin);P.setProperty('BCFG',JSON.stringify(d.cfg));P.deleteProperty('SETUP_OPEN');return {ok:true};
  }
  if(act==='admin-load'||act==='admin-save'){
    if(bTries_('admin')>=5)return {ok:false,err:'locked'};
    if(!bAdminOk_(d.admin)){bFail_('admin');return {ok:false,err:'pw',left:Math.max(0,5-bTries_('admin'))};}
    bReset_('admin');
    if(act==='admin-save'){
      if(!d.cfg||!d.cfg.reps||!d.cfg.gm)return {ok:false,err:'bad'};
      bProps_().setProperty('BCFG',JSON.stringify(d.cfg));if(d.newAdmin){if(bPw_(d.newAdmin).length<4)return {ok:false,err:'bad-admin'};bSetAdmin_(d.newAdmin);}
    }
    const cfg=bCfg_(),f=bLatestFile_();let counts={},updated='';
    try{const M=bData_();updated=M.updated;['gm'].concat(Object.keys(cfg.reps.list)).forEach(b=>{const x=bFilter_(M,cfg,b);counts[b]=[(x.quotes||[]).length,(x.contracts||[]).length,(x.running||[]).length];});}catch(e){}
    return {ok:true,cfg:cfg,updated:updated,file:f?f.getName():'',counts:counts};
  }
  return {ok:false,err:'act'};
}
// تنضيف: يسيب آخر 3 ملفات بيانات بس (بيشتغل مع مشغّل الطابور كل 5 دقايق)
function cleanupBoardData_(){
  const it=DriveApp.getFolderById(BOARD_DATA_FOLDER).getFiles(),a=[];
  while(it.hasNext()){const f=it.next();if(!f.isTrashed()&&f.getName().indexOf('boards-data')===0)a.push(f);}
  a.sort((x,y)=>y.getDateCreated()-x.getDateCreated());a.slice(3).forEach(f=>f.setTrashed(true));
}
// يتشغّل يدوي من المحرر قبل التفعيل مباشرة: يفتح التفعيل مرة واحدة لمدة لحد ما م. شريف يدوس «تفعيل التحديث التلقائي»
function openBoardsSetup(){if(bProps_().getProperty('BADMIN')){Logger.log('already set up');return;}bProps_().setProperty('SETUP_OPEN','1');Logger.log('setup open');}
// اختبار من المحرر: آخر ملف بيانات وعدده
function testBoardsData(){const M=bData_();Logger.log(bLatestFile_().getName()+' quotes='+M.quotes.length+' contracts='+M.contracts.length+' running='+M.running.length);}
