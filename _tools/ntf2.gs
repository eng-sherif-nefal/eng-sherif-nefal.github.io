
// ===== أمر 422 — الجزء الثاني: رصد الجديد على كل لوحة وإرسال الإشعار (VAPID + aes128gcm) =====
// يعمل مع مشغّل كل 5 دقائق بعد تجهيز الطلبات. أول تشغيل لكل لوحة يسجّل الموجود بلا إرسال.
const NTF_SBOX=(function(){const s=[];let p=1,q=1;do{p=(p^(p<<1)^((p&128)?0x11b:0))&255;q^=q<<1;q^=q<<2;q^=q<<4;q&=255;if(q&128)q^=9;const r=(x,n)=>((x<<n)|(x>>(8-n)))&255;s[p]=(q^r(q,1)^r(q,2)^r(q,3)^r(q,4)^0x63)&255;}while(p!==1);s[0]=0x63;return s;})();
function aesKs_(key){const w=key.slice();let rc=1;for(let i=16;i<176;i+=4){let t=w.slice(i-4,i);if(i%16===0){t=[t[1],t[2],t[3],t[0]].map(x=>NTF_SBOX[x]);t[0]^=rc;rc=(rc<<1)^((rc&128)?0x11b:0);}for(let j=0;j<4;j++)w.push(w[i-16+j]^t[j]);}return w;}
function aesEnc_(w,b){const x2=a=>((a<<1)^((a&128)?0x11b:0))&255;let s=b.map((v,i)=>v^w[i]);for(let r=1;r<=10;r++){s=s.map(v=>NTF_SBOX[v]);const t=[];for(let c=0;c<4;c++)for(let i=0;i<4;i++)t[c*4+i]=s[((c+i)%4)*4+i];s=t;
  if(r<10){const m=[];for(let c=0;c<4;c++){const a=s.slice(c*4,c*4+4);for(let i=0;i<4;i++)m.push(x2(a[i])^x2(a[(i+1)%4])^a[(i+1)%4]^a[(i+2)%4]^a[(i+3)%4]);}s=m;}
  s=s.map((v,i)=>v^w[r*16+i]);}return s;}
function gcm_(key,iv,pt){const w=aesKs_(key),H=nB2i_(aesEnc_(w,new Array(16).fill(0))),R=NB('0xe1000000000000000000000000000000'),TOP=NB('0x80000000000000000000000000000000');
  const mul=(x,y)=>{let z=N0,v=y,bit=TOP;while(bit>N0){if((x&bit)!==N0)z=z^v;v=(v%N2===N1)?((v/N2)^R):(v/N2);bit=bit/N2;}return z;};
  const ctr=n=>iv.concat([(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255]);const ct=[];
  for(let i=0,n=2;i<pt.length;i+=16,n++){const k=aesEnc_(w,ctr(n));pt.slice(i,i+16).forEach((v,j)=>ct.push(v^k[j]));}
  let y=N0;for(let i=0;i<ct.length;i+=16){const b=ct.slice(i,i+16);while(b.length<16)b.push(0);y=mul(y^nB2i_(b),H);}
  y=mul(y^NB(ct.length*8),H);const t=aesEnc_(w,ctr(1));return ct.concat(nI2b_(y,16).map((v,i)=>v^t[i]));}
function ntfEncrypt_(sub,text){const ua=nUn64_(sub.k),au=nUn64_(sub.a),ub=[nB2i_(ua.slice(1,33)),nB2i_(ua.slice(33))],d=nKey_(),as=nPt_(nMul_(d,NG)),sh=nI2b_(nMul_(d,ub)[0],32),salt=nRnd_(16);
  const ikm=nHmac_(nHmac_(au,sh),nUtf_('WebPush: info').concat([0],ua,as,[1])),prk=nHmac_(salt,ikm);
  const cek=nHmac_(prk,nUtf_('Content-Encoding: aes128gcm').concat([0,1])).slice(0,16),iv=nHmac_(prk,nUtf_('Content-Encoding: nonce').concat([0,1])).slice(0,12);
  return salt.concat([0,0,16,0],[65],as,gcm_(cek,iv,nUtf_(text).concat([2])));}
function ntfJwt_(aud){const V=ntfVapid_(),e=o=>nB64_(nUtf_(JSON.stringify(o)));const m=e({typ:'JWT',alg:'ES256'})+'.'+e({aud:aud,exp:Math.floor(Date.now()/1000)+43200,sub:'https://eng-sherif-nefal.github.io'});
  const z=nB2i_(nSha_(nUtf_(m))),d=nB2i_(nUn64_(V.d));let r=N0,s=N0;while(r===N0||s===N0){const k=nKey_();r=nMod_(nMul_(k,NG)[0],NN);s=nMod_(nInv_(k,NN)*(z+r*d),NN);}
  return 'vapid t='+m+'.'+nB64_(nI2b_(r,32).concat(nI2b_(s,32)))+', k='+V.pub;}
function ntfReq_(sub,msg,J){const o=sub.ep.match(/^https:\/\/[^\/]+/)[0];if(!J[o])J[o]=ntfJwt_(o);
  return {url:sub.ep,method:'post',contentType:'application/octet-stream',headers:{'Content-Encoding':'aes128gcm',TTL:'86400',Urgency:'high',Authorization:J[o]},payload:nS_(ntfEncrypt_(sub,JSON.stringify(msg))),muteHttpExceptions:true};}
// jobs = [{sub,msg}] — يرجّع عدد ما قبلته خدمة الإشعارات، ويحذف الأجهزة التي ألغت الاشتراك
function ntfSend_(jobs){if(!jobs.length)return 0;const J={},dead={};let ok=0;
  for(let i=0;i<jobs.length;i+=20){const part=jobs.slice(i,i+20);let res=[];try{res=UrlFetchApp.fetchAll(part.map(j=>ntfReq_(j.sub,j.msg,J)));}catch(e){console.log('ntf send '+e);continue;}
    res.forEach((r,n)=>{const c=r.getResponseCode();if(c>=200&&c<300)ok++;else{console.log('ntf '+c+' '+part[n].sub.b+' '+r.getContentText().slice(0,120));if(c===404||c===410)dead[part[n].sub.b+'|'+part[n].sub.ep]=1;}});}
  if(Object.keys(dead).length){const L=LockService.getScriptLock();if(L.tryLock(15000)){try{const f=ntfFile_('ntf-subs.json'),S=JSON.parse(f.getBlob().getDataAsString('UTF-8')||'{}');S.list=(S.list||[]).filter(x=>!dead[x.b+'|'+x.ep]);f.setContent(JSON.stringify(S));}finally{L.releaseLock();}}}
  return ok;}
function ntfUrl_(b){return b==='majed'?'/majed/':b==='gm'?'/people/gm/':(b==='fin'||b==='exec'||b==='store')?'/people/'+b+'/':'/reps/'+b+'/';}
function ntfTest_(b,ep){const s=(ntfRead_('ntf-subs.json').list||[]).find(x=>x.b===b&&x.ep===ep);if(!s)return {ok:false,err:'sub'};
  const n=ntfSend_([{sub:s,msg:{t:'🔔 إشعار تجريبي من نفال',m:'وصلك الإشعار بنجاح. تأكد من سماع الصوت.',u:ntfUrl_(b),g:'test-'+Date.now()}}]);return {ok:true,sent:n>0};}
const NTF_ST={queue:['⚪ الطلب في الطابور','وصل طلبك وهو الآن في الطابور'],work:['🔵 بدأ العمل على طلبك','جاري العمل على الطلب'],wait:['🟠 في انتظار قرار المهندس شريف','الطلب في انتظار القرار'],ok:['🟢 تم اعتماد طلبك','تم اعتماد الطلب'],rej:['🔴 تم رفض طلبك','افتح اللوحة لمعرفة السبب']};
function ntfName_(p){return String(p||'').replace(/\.[a-z0-9]{2,5}$/i,'').replace(/^\d{4}-\d{2}-\d{2}[ _T-]*\d{0,2}[:.-]?\d{0,2}\s*-\s*/,'').trim().slice(0,150);}
// يحوّل طلبًا إلى {id, st, at, t, m}
function ntfReqEv_(x){const nm=ntfName_(x.p),S=NTF_ST[x.st];if(!S)return null;let st=x.st,t=S[0],m=(x.t||'طلب')+': '+nm;
  if(x.k==='k'&&x.st==='ok'){t='📞 وصلك طلب اتصال';m=nm;}
  if(x.prepView){st+=x.st==='ok'||x.st==='rej'?'-p':'';t=t.replace('طلبك','الطلب');if(st==='ok-p')m+=' — راجعه ليصل إلى مسؤول المبيعات';}
  if(x.st==='rej')m+=' — افتح اللوحة لمعرفة السبب';
  if(x.hold)st+='-h';
  return {id:x.id,st:st,at:x.at,t:t,m:m,ks:x.k+'|'+x.st+'|'+bNorm_(nm)};}
function ntfItems_(cfg,b,M){const o=[],nw=(x,t,m)=>o.push({id:x.id,st:'new',at:x.at,t:t,m:m});
  if(b==='majed'){mjView_(cfg).forEach(x=>{if(x.arc)return;nw(x,x.k==='k'?'📞 تم توجيه طلب اتصال':'🗂️ ملف معتمد جديد للأرشفة',(RQ_NAMES[x.k]||'ملف')+': '+ntfName_(x.p));});
    mjWait394_().forEach(x=>{const e=ntfReqEv_(x);if(e)o.push(e);});return o;}
  if(cfg.reps.list[b]){rqMine_(cfg,b,true).forEach(x=>{const e=ntfReqEv_(x);if(e)o.push(e);});
    if(M){const D=bFilter_(M,cfg,b),oks=o.filter(e=>/^ok/.test(e.st)).map(e=>e.m);
      [['quotes','عرض سعر'],['contracts','عقد'],['running','عقد جارٍ']].forEach(([sec,nm])=>(D[sec]||[]).forEach(x=>{if(x.pending)return;const no=String(x.no||x.key||'').match(/\d{5,6}/);const y={id:x._pk,at:''};
        if(sec!=='running'&&no&&oks.some(t=>t.indexOf(no[0])>=0)){o.push({id:x._pk,st:'new',at:'',mute:true});return;}
        nw(y,sec==='running'?'📁 عقد انتقل إلى العقود الجارية':'📄 '+nm+' جديد على لوحتك',[x.no||'',x.project||x.name||''].filter(Boolean).join(' — '));}));}}
  if(b==='ahmed')ahList_().forEach(x=>nw(x,'✍️ طلب تنفيذ أعمال بانتظار توقيعك',ntfName_(x.name)));
  const w=b==='gabr'?'xgabr':b;
  if(PB[w]){const v=pbView_(w,true);v.inbox.forEach(x=>nw(x,'📥 وصلك جديد على لوحتك',ntfName_(x.name)));if(w!=='xgabr')v.mine.forEach(x=>{const e=ntfReqEv_(x);if(e)o.push(e);});}
  return o;}
function ntfBoards_(cfg){return Object.keys(cfg.reps.list).concat(['majed','gm','ahmed','ali','fin','exec','store']);}
// يقارن الموجود بآخر مرة: يرجّع الأحداث الجديدة ويحدّث الذاكرة P (نقي بلا Drive ليُختبر)
function ntfDiff_(P,items,now){const first=!P.i;P.i=P.i||{};P.d=P.d||{};const ev=[];
  items.forEach(e=>{const old=P.i[e.id];if(old&&old[0]===e.st){old[1]=now;return;}
    P.i[e.id]=[e.st,now];if(first||e.mute)return;
    if(!old&&e.at&&now-new Date(e.at).getTime()>3*864e5)return;
    if(old&&/^queue/.test(e.st))return;
    const base=s=>s.replace(/-h$/,'');
    if(old&&/-h$/.test(old[0])&&base(old[0])===e.st){ev.push({id:e.id,st:'file',t:'📄 وصل الملف إلى لوحتك',m:e.m});return;}
    const dk=e.ks||(e.id+'|'+e.st);if(P.d[dk]&&now-P.d[dk]<36e5)return;P.d[dk]=now;ev.push(e);});
  Object.keys(P.i).forEach(k=>{if(now-P.i[k][1]>45*864e5)delete P.i[k];});Object.keys(P.d).forEach(k=>{if(now-P.d[k]>864e5)delete P.d[k];});
  return ev;}
function ntfRule_(){let r={};try{r=rqStatusRaw422_().ntf||{};}catch(e){}return r;}
function rqStatusRaw422_(){let best=null;const it=DriveApp.getFolderById(BOARD_DATA_FOLDER).getFiles();while(it.hasNext()){const f=it.next();if(!f.isTrashed()&&f.getName().indexOf('req-status')===0&&(!best||f.getDateCreated()>best.getDateCreated()))best=f;}return best?JSON.parse(best.getBlob().getDataAsString('UTF-8')):{};}
function ntfRuleOk_(R){if(R.on===false)return false;const d=new Date(),h=Number(Utilities.formatDate(d,'Asia/Riyadh','H')),w=Number(Utilities.formatDate(d,'Asia/Riyadh','u'))%7,day=(w+1)%7;   // السبت=0
  const a=(v,x)=>v==null?x:Number(v);return h>=a(R.h1,0)&&h<=a(R.h2,23)&&day>=a(R.d1,0)&&day<=a(R.d2,6);}
function ntfRun_(){const cfg=bCfg_();if(!cfg||!cfg.reps)return;const S=(ntfRead_('ntf-subs.json').list||[]);if(!S.length)return;
  const R=ntfRule_(),live=ntfRuleOk_(R),off=R.off||[],f=ntfFile_('ntf-state.json'),st=JSON.parse(f.getBlob().getDataAsString('UTF-8')||'{}'),now=Date.now(),jobs=[];let M=null;try{M=bData_();}catch(e){}
  ntfBoards_(cfg).forEach(b=>{const subs=S.filter(x=>x.b===b);if(!subs.length)return;let items;try{items=ntfItems_(cfg,b,M);}catch(e){console.log('ntf items '+b+' '+e);return;}
    st[b]=st[b]||{};const ev=ntfDiff_(st[b],items,now);if(!live||off.indexOf(b)>=0||!ev.length)return;
    let ms=ev.map(e=>({t:e.t,m:e.m,u:ntfUrl_(b),g:e.id+'|'+e.st}));
    if(ms.length>4)ms=ms.slice(0,3).concat([{t:'📥 و'+(ms.length-3)+' إشعارات أخرى',m:'افتح لوحتك لمتابعة الجديد كله.',u:ntfUrl_(b),g:'more-'+now}]);
    ms.forEach(m=>subs.forEach(s=>jobs.push({sub:s,msg:m})));});
  f.setContent(JSON.stringify(st));   // قبل الإرسال حتى لا يتكرر إشعار
  if(jobs.length)console.log('ntf jobs='+jobs.length+' ok='+ntfSend_(jobs));}
function testNtf2(){const t=Date.now();const r=UrlFetchApp.fetch('https://eng-sherif-nefal.github.io/config.json',{muteHttpExceptions:true}).getResponseCode();Logger.log('fetch='+r);
  const cfg=bCfg_();let M=null;try{M=bData_();}catch(e){}ntfBoards_(cfg).forEach(b=>{try{const a=ntfItems_(cfg,b,M);Logger.log(b+' '+a.length+' '+JSON.stringify(a.slice(0,2).map(x=>[x.st,x.t,x.m])));}catch(e){Logger.log(b+' ERR '+e);}});Logger.log('rule '+JSON.stringify(ntfRule_())+' live='+ntfRuleOk_(ntfRule_())+' ms='+(Date.now()-t));}
