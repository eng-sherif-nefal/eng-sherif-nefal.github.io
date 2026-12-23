
// ===== أمر 422 (23-12-2026): إشعارات الجوال بصوت لأصحاب اللوحات — الجزء الأول: تسجيل الأجهزة =====
// كل شخص يضغط «🔔 تفعيل الإشعارات» على لوحته، فيتسجل جهازه هنا بعد التحقق من رقمه السري. المفتاح الخاص يتولد هنا ولا يخرج من السكربت.
const NTF_HOST=/^https:\/\/(fcm\.googleapis\.com|[a-z0-9.-]+\.push\.apple\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)\//i;
const NTF_MAXDEV=6;
const NB=x=>BigInt(x);
const N0=NB(0),N1=NB(1),N2=NB(2),N3=NB(3),N8=NB(8),N256=NB(256);
const NP=NB('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'),NN=NB('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
  NCB=NB('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'),
  NG=[NB('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'),NB('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
function nMod_(a,m){const r=a%m;return r<N0?r+m:r;}
function nInv_(a,m){let r0=m,r1=nMod_(a,m),t0=N0,t1=N1;while(r1!==N0){const q=r0/r1;[r0,r1]=[r1,r0-q*r1];[t0,t1]=[t1,t0-q*t1];}return nMod_(t0,m);}
function nDbl_(p){const [X,Y,Z]=p;if(Z===N0||Y===N0)return [N1,N1,N0];const d=Z*Z%NP,g=Y*Y%NP,b=X*g%NP,a=nMod_(N3*(X-d)*(X+d),NP);const x=nMod_(a*a-N8*b,NP);const z=nMod_((Y+Z)*(Y+Z)-g-d,NP);return [x,nMod_(a*(NB(4)*b-x)-N8*g*g,NP),z];}
function nAdd_(p,q){if(p[2]===N0)return q;if(q[2]===N0)return p;const a=p[2]*p[2]%NP,b=q[2]*q[2]%NP,u1=p[0]*b%NP,u2=q[0]*a%NP,s1=p[1]*q[2]%NP*b%NP,s2=q[1]*p[2]%NP*a%NP;
  if(u1===u2)return s1===s2?nDbl_(p):[N1,N1,N0];const h=nMod_(u2-u1,NP),r=nMod_(s2-s1,NP),h2=h*h%NP,h3=h*h2%NP,v=u1*h2%NP,x=nMod_(r*r-h3-N2*v,NP);return [x,nMod_(r*(v-x)-s1*h3,NP),h*p[2]%NP*q[2]%NP];}
function nMul_(k,P){let R=[N1,N1,N0],Q=[P[0],P[1],N1];while(k>N0){if(k%N2===N1)R=nAdd_(R,Q);Q=nDbl_(Q);k=k/N2;}const zi=nInv_(R[2],NP),z2=zi*zi%NP;return [R[0]*z2%NP,R[1]*z2%NP*zi%NP];}
function nOnCurve_(P){return P[0]<NP&&P[1]<NP&&nMod_(P[1]*P[1]-(P[0]*P[0]%NP*P[0]-N3*P[0]+NCB),NP)===N0;}
function nI2b_(n,len){const o=[];for(let i=0;i<len;i++){o.unshift(Number(n%N256));n=n/N256;}return o;}
function nB2i_(b){let n=N0;for(const x of b)n=n*N256+NB(x&255);return n;}
function nU_(b){return b.map(x=>x&255);}
function nS_(b){return b.map(x=>{x=x&255;return x>127?x-256:x;});}
function nUtf_(s){return nU_(Utilities.newBlob(s).getBytes());}
function nB64_(b){return Utilities.base64EncodeWebSafe(nS_(b)).replace(/=+$/,'');}
function nUn64_(s){s=String(s||'').replace(/=+$/,'');while(s.length%4)s+='=';return nU_(Utilities.base64DecodeWebSafe(s));}
function nSha_(b){return nU_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,nS_(b)));}
function nHmac_(key,msg){return nU_(Utilities.computeHmacSha256Signature(nS_(msg),nS_(key)));}
function nRnd_(n){let o=[];while(o.length<n){let s='';for(let i=0;i<4;i++)s+=Utilities.getUuid();o=o.concat(nSha_(nUtf_(s)));}return o.slice(0,n);}
function nKey_(){let k=N0;while(k<=N0||k>=NN)k=nB2i_(nRnd_(32));return k;}
function nPt_(P){return [4].concat(nI2b_(P[0],32),nI2b_(P[1],32));}
function ntfVapid_(){const P=bProps_();let s=P.getProperty('NTF_VAPID');if(!s){const L=LockService.getScriptLock();L.waitLock(10000);try{s=P.getProperty('NTF_VAPID');if(!s){const d=nKey_();s=JSON.stringify({d:nB64_(nI2b_(d,32)),pub:nB64_(nPt_(nMul_(d,NG)))});P.setProperty('NTF_VAPID',s);}}finally{L.releaseLock();}}return JSON.parse(s);}
function ntfFile_(n){const fo=DriveApp.getFolderById(BOARD_DATA_FOLDER);const it=fo.getFilesByName(n);return it.hasNext()?it.next():fo.createFile(n,'{}','application/json');}
function ntfRead_(n){return JSON.parse(ntfFile_(n).getBlob().getDataAsString('UTF-8')||'{}');}
// التحقق من صاحب اللوحة بنفس رقم لوحته ونفس قفل المحاولات
function ntfAuth_(d){const cfg=bCfg_();if(!cfg)return {err:'not-setup'};const b=String(d.b||'');
  if(b==='majed')return Object.assign(mjAuth_(d),{b:b});
  if(b==='gm'||(cfg.reps&&cfg.reps.list&&cfg.reps.list[b])){if(!bBoardOn_(cfg,b))return {err:'off'};if(bTries_(b)>=5)return {err:'locked'};
    const pw=bBoardPw_(cfg,b);if(!pw||bPw_(d.p)!==bPw_(pw)){bFail_(b);return {err:'pw',left:Math.max(0,5-bTries_(b))};}bReset_(b);return {cfg:cfg,b:b};}
  if(PB[b]&&b!=='xgabr'){const A=pbAuth_({who:b,p:d.p});return A.err?A:{cfg:cfg,b:b};}
  return {err:'board'};}
function ntfApi_(d){const A=ntfAuth_(d);if(A.err)return {ok:false,err:A.err,left:A.left};
  if(d.act==='ntf-key')return {ok:true,key:ntfVapid_().pub};
  const ep=String(d.ep||'');if(!NTF_HOST.test(ep)||ep.length>1200)return {ok:false,err:'ep'};
  if(d.act==='ntf-test')return ntfTest_(A.b,ep);
  if(d.act!=='ntf-on'&&d.act!=='ntf-off')return {ok:false,err:'act'};
  if(d.act==='ntf-on'){try{const k=nUn64_(d.k);if(k.length!==65||k[0]!==4||!nOnCurve_([nB2i_(k.slice(1,33)),nB2i_(k.slice(33))])||nUn64_(d.a).length!==16)return {ok:false,err:'keys'};}catch(e){return {ok:false,err:'keys'};}}
  const L=LockService.getScriptLock();L.waitLock(20000);
  try{const f=ntfFile_('ntf-subs.json');const S=JSON.parse(f.getBlob().getDataAsString('UTF-8')||'{}');let a=(S.list||[]).filter(x=>!(x.b===A.b&&x.ep===ep));
    if(d.act==='ntf-on'){a.push({b:A.b,ep:ep,k:String(d.k),a:String(d.a),dev:String(d.dev||'').slice(0,40),at:new Date().toISOString()});
      const mine=a.filter(x=>x.b===A.b);if(mine.length>NTF_MAXDEV){const old=mine[0];a=a.filter(x=>x!==old);}}
    S.list=a;f.setContent(JSON.stringify(S));}finally{L.releaseLock();}
  return {ok:true};}
function ntfTest_(b,ep){return {ok:true,sent:false};}   // الإرسال الفعلي في الجزء الثاني
function testNtf1(){const t=Date.now();Logger.log('pub '+ntfVapid_().pub.length+' ms='+(Date.now()-t));const S=ntfRead_('ntf-subs.json');const n={};(S.list||[]).forEach(x=>{const k=x.b+' '+x.dev;n[k]=(n[k]||0)+1;});Logger.log('devices '+JSON.stringify(n));}
