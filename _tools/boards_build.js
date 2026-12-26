// بناء بيانات لوحات المتابعة (أمر 366) — نفال للتكييف
// المدخلات: صفحة «عروض نفال 2026» (HTML) + ملفات JSONL من قواعد بيانات:
//   «متابعة اعتماد عروض الأسعار» (reviews) و«متابعة اعتماد العقود» (reviews) و«العقود الجارية» (contracts)
// المخرج: ملف JSON واحد {v:3, updated, quotes, contracts, running} — بنفس شكل بيانات اللوحات.
// الملفات: أي رابط Google Drive بيتحوّل لـ "g:<معرّف>" والسكربت nefal-form هو اللي بيفتحه للوحة صاحبة الحق بس.
// أمر 375 (20-12-2026): كل بند فيه prep = «معد الطلب» (من كارت المراجعة/العقد/العقد الجاري أو Q في «عروض نفال 2026»)، والسكربت بيوصّله للمعد للمراجعة قبل المندوب.
// الاستخدام: node boards_build.js <q2026.html> <quotes-reviews.jsonl> <contracts-reviews.jsonl> <running.jsonl> <out.json>
// لا يحتوي على أي رقم سري أو بيانات — المنطق فقط.
'use strict';
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('jsdom');

const [, , PAGE, REV, CON, RUN, OUT] = process.argv;
if (!OUT) { console.error('usage: node boards_build.js page.html rev.jsonl con.jsonl run.jsonl out.json'); process.exit(2); }

const loadJsonl = f => fs.readFileSync(f, 'utf8').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  const i = l.indexOf('{'); const o = JSON.parse(l.slice(i)); return { id: o.id, data: o.data || {} };
});
const did = u => { const s = String(u || ''); let m = /\/d\/([A-Za-z0-9_-]{20,})/.exec(s) || /[?&]id=([A-Za-z0-9_-]{20,})/.exec(s); if (m) return m[1]; if (/^[A-Za-z0-9_-]{25,}$/.test(s)) return s; return null; };
const G = u => { const i = did(u); return i ? 'g:' + i : null; };
const file = (g, l, u) => { const x = G(u); return x ? { g, l: String(l || g), u: x } : null; };
const uniqFiles = a => { const seen = new Set(); return a.filter(Boolean).filter(f => { if (seen.has(f.u)) return false; seen.add(f.u); return true; }); };
const arr = v => Array.isArray(v) ? v.filter(x => x != null && x !== '').map(x => typeof x === 'string' ? x : (x.t || x.text || x.note || JSON.stringify(x))) : (v ? [String(v)] : []);
const iso = s => { s = String(s || ''); let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s); if (m) return m[0]; m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s); if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; return ''; };
const riy = t => { if (!t) return ''; const d = new Date(t); if (isNaN(d)) return iso(t); return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh' }).format(d); };
const num = v => { const n = typeof v === 'number' ? v : parseFloat(String(v || '').replace(/,/g, '')); return isFinite(n) ? n : null; };

async function readPage(path) {
  const html = fs.readFileSync(path, 'utf8');
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: new VirtualConsole(), url: 'https://claude.ai/' });
  await new Promise(r => setTimeout(r, 4000)); // تعديلات الصفحة المؤجلة (setTimeout) بتتطبق
  const w = dom.window, o = {};
  for (const k of ['Q', 'KEYS', 'UNT', 'ATT', 'LPA']) { try { o[k] = JSON.parse(JSON.stringify(w.eval(k))); } catch (e) { o[k] = null; } }
  w.close();
  if (!Array.isArray(o.Q) || !o.Q.length) throw new Error('صفحة «عروض نفال 2026»: مفيش بيانات Q');
  return o;
}

const SCOPE = [['u', 'الوحدات'], ['i', 'التركيب'], ['c', 'النحاس'], ['d', 'الداكت والعزل والمخارج'], ['f', 'المراوح وأعمال أخرى']];

function quotesFromPage(P) {
  const out = [];
  for (const q of P.Q) {
    const key = (P.KEYS || [])[q.idx] || String(q.key || '').replace(/^p-/, '');
    const short = String(q.short || '');
    const project = (short.split(' - ')[0] || q.proj || '').trim() || String(q.proj || '').split(' — ')[0];
    const U = (P.UNT || {})[key] || {};
    const fin = q.fin && typeof q.fin === 'object' ? { dc: num(q.fin.dc), ind: num(q.fin.ind), pre: num(q.fin.pre), pf: num(q.fin.pf), src: q.fin.src || '' } : undefined;
    const refs = (Array.isArray(q.refs) ? q.refs : []).map(r => ({ q: r.q || '', val: num(r.val), cur: !!r.cur, note: r.note || '', dw: r.dw || '' }));
    const files = [file('عرض السعر', 'عرض السعر ' + (q.ref || ''), q.link)];
    if (q.link2) files.push(file('عرض السعر', q.link2t || ('عرض السعر ' + (q.ref || '') + ' (نسخة 2)'), q.link2));
    for (const r of (Array.isArray(q.refs) ? q.refs : [])) {
      if (r.ql && !r.cur) files.push(file('عروض سابقة', 'عرض السعر ' + (r.q || ''), r.ql));
      if (r.pal) files.push(file('تحليل السعر', r.pa || ('تحليل السعر ' + (r.q || '')), r.pal));
    }
    if ((P.LPA || {})[key]) files.push(file('تحليل السعر', 'تحليل السعر ' + (q.ref || '') + ' (مقفول)', P.LPA[key]));
    for (const a of ((P.ATT || {})[key] || [])) files.push(file(a.g || 'مرفقات', a.l, a.o || a.u));
    const d = iso(q.date);
    let pct = null; if (fin && fin.dc && fin.pf != null) pct = +(fin.pf / fin.dc * 100).toFixed(2);
    out.push({
      key, project, no: q.ref || '', kind: q.typeTxt || '', date: q.date || '', d,
      client: q.comp || '', co: q.co || '', attn: q.attn || '', sales: q.sales && q.sales !== '—' ? q.sales : '', type: q.typeTxt || '', full: q.proj || '',
      scope: q.i ? SCOPE.filter(([k]) => q.i[k]).map(([k, l]) => [l, q.i[k][0], q.i[k][1] || '']) : [],
      units: (U.u || []).map(x => x.map(String)), fans: (U.f || []).map(x => x.map(String)),
      ex: num(q.ex), inc: num(q.inc), fin, profitPct: pct,
      spec: Array.isArray(q.spec) ? q.spec.map(r => [String(r[0] || ''), String(r[1] || '')]) : [],
      refs, files: uniqFiles(files), status: 'صادر', prep: String(q.prep || '')
    });
  }
  return out;
}

function pendingQuotes(rev, issuedNos) {
  // أمر 394 (21-12-2026): الطلب بانتظار قرار م. شريف يظهر للمندوب والمعد بسطر الحالة وأسباب الانتظار فقط
  // (repWhy: أسباب مكتوبة بالفصحى للمندوب بلا تكلفة ولا ربح ولا أسعار داخلية — تكتبها جولة الأمر 394). لا قيمة ولا بنود ولا ملفات ولا ملاحظات داخلية.
  const out = [];
  for (const { id, data: x } of rev) {
    if (!['pending', 'heavy', 'hold'].includes(x.status)) continue;
    const no = [x.serial, x.rev].filter(Boolean).join(' ').trim();
    if (!no && !x.project) continue;
    if (issuedNos.has(no)) continue;
    out.push({
      key: 'rev-' + id, pending: true, project: x.project || ('طلب ' + no), no, kind: x.kind || '', d: riy(x.createdAt), date: '',
      client: x.client || '', sales: x.sales || '', why: arr(x.repWhy), files: [],
      status: 'بانتظار قرار م. شريف فتحي',
      scope: [], units: [], fans: [], spec: [], refs: [], prep: String(x.prep || '')
    });
  }
  return out;
}

function contractsFrom(con) {
  const out = [];
  for (const { id, data: x } of con) {
    if (x.status !== 'approved') continue;
    const files = [file('العقد', 'العقد ' + (x.contractNo || '') + ' — موقّع', x.signedUrl), file('العقد', 'العقد ' + (x.contractNo || ''), x.contractUrl),
      file('عرض السعر', 'عرض السعر ' + (x.quoteRef || ''), x.quoteUrl), file('تحليل السعر', 'تحليل سعر العقد ' + (x.contractNo || ''), x.analysisUrl)];
    for (const f of (Array.isArray(x.files) ? x.files : [])) files.push(file(f.group || f.g || 'ملفات', f.label || f.l || 'ملف', f.url || f.u));
    out.push({
      key: 'con-' + id, project: x.project || '', no: x.contractNo || '', quoteRef: x.quoteRef || '', client: x.client || '', sales: x.sales || '',
      source: x.source || x.kind || '', exported: x.exportedDate || (x.closedAt ? riy(x.closedAt) : ''), added: riy(x.closedAt || x.decidedAt || x.createdAt),
      value: num(x.value), profitPct: num(x.profitPct), duration: x.duration || '', advance: x.advance || '',
      profitAlerts: arr(x.profitAlerts), penalties: arr(x.penalties).concat(x.penalty && typeof x.penalty === 'string' ? [x.penalty] : []),
      issues: arr(x.issues), mismatches: arr(x.diffs), legal: arr(x.legal), done: arr(x.done), note: typeof x.note === 'string' ? x.note : '',
      status: x.clientSigned ? 'معتمد من العميل – بانتظار الدفعة المقدمة' : 'بانتظار توقيع العميل',
      files: uniqFiles(files), prep: String(x.prep || '')
    });
  }
  return out;
}

function runningFrom(run) {
  const out = [];
  for (const { id, data: x } of run) {
    if (x.archived) continue; // أمر 408: كارت مشروع الفرع بعد وصول عقده
    const value = num(x.val) || 0;
    // 26-12-2026 (م. شريف): الأعمال الإضافية المحتسبة على العقد = المعمّدة لجميع الأقسام أو ما قرّر احتسابه (count:true) — بدون ضريبة
    const extra = (Array.isArray(x.extras) ? x.extras : []).filter(e => e && typeof e === 'object' && (e.count === true || /معمّد|معمد/.test(e.st || ''))).reduce((a, e) => a + (num(e.a) || 0), 0);
    const works = (Array.isArray(x.works) ? x.works : []).map(w => ({ t: w.t || '', w: num(w.w) || 0, p: num(w.p) || 0 }));
    const wsum = works.reduce((a, w) => a + w.w, 0);
    const prog = x.prog && num(x.prog.p) != null ? x.prog : null; // أمر 408: مشروع بلا مراحل — نسبة من الكميات أو تقدير الفرع
    const done = wsum ? Math.round(works.reduce((a, w) => a + w.w * w.p / 100, 0) / wsum * 100) : prog ? Math.round(num(prog.p)) : 0;
    const reps = Array.isArray(x.reports) ? x.reports : [];
    const repLine = r => [iso(r.d) || r.d, r.by, (r.stages || []).map(t => `${t.t}: ${t.to}%`).join('، '), (r.items || []).map(t => [t.t, t.q, t.u, t.loc].filter(v => v != null && v !== '').join(' ')).join('، '), r.note].filter(Boolean).join(' — ');
    const files = [file('العقد', 'العقد ' + (x.no || ''), x.contractUrl), file('العقد', 'العقد ' + (x.no || '') + ' (2)', x.contractUrl2), file('التعميد', 'غلاف التعميد', x.coverUrl),
      file('تحليل السعر', 'تحليل السعر — عقد ' + (x.no || ''), x.analysis && (x.analysis.url || x.analysis)), file('تحليل السعر', 'تحليل سعر المشتريات — عقد ' + (x.no || ''), x.purch && (x.purch.url || x.purch)),
      file('العقد', x.revNote || 'نسخة معدّلة', x.revUrl)];
    for (const e of (Array.isArray(x.extras) ? x.extras : [])) files.push(file('الأعمال الإضافية', e.no || 'أمر تعديلات', e.url));
    // 26-12-2026 (م. شريف): المطالبة المالية (خطاب، بلا cum) تظهر في قسمها برقمها المرجعي ومبلغها وحالة سدادها؛ «المستخلصات» للمستخلصات بنسبة الإنجاز (لها cum) وحدها.
    const isoAny = v => iso(v) || ((/^(\d{2})-(\d{2})-(\d{4})$/.exec(String(v || '')) || []).slice(1).reverse().join('-'));
    const allClaims = Array.isArray(x.claims) ? x.claims.filter(c => c && typeof c === 'object') : [];
    const certs = allClaims.filter(c => c.cum != null);
    const fclaims = [];
    for (const p of (Array.isArray(x.pays) ? x.pays : [])) { const q = p && p.claimReq; if (!q) continue; const a = num(q.aVat) || num(q.a) || 0;
      fclaims.push({ ref: String(q.no || ''), d: isoAny(q.d), t: 'مطالبة مالية — ' + (p.t || ''), a, st: String(q.st || ''), paid: a > 0 && (num(p.got) || 0) >= a - 0.5, paidOn: isoAny(p.d), u: q.url || q.file }); }
    for (const c of allClaims.filter(c => c.cum == null)) { const st = String(c.st || '');
      fclaims.push({ ref: String(c.ref || c.no || ''), d: isoAny(c.d), t: String(c.t || ''), a: num(c.a) || 0, st, paid: !!c.paidOn || (/مسدد|مسدّد|مدفوع/.test(st) && !/جزئ/.test(st)), paidOn: isoAny(c.paidOn), u: c.file || c.url }); }
    fclaims.sort((m, n) => String(m.d).localeCompare(String(n.d)));
    for (const c of fclaims) { files.push(file('المطالبات المالية', 'مطالبة مالية ' + c.ref, c.u)); delete c.u; }
    for (const c of certs) files.push(file('المستخلصات', 'مستخلص ' + (c.no || ''), c.url));
    out.push({
      key: 'run-' + id, project: x.name || '', no: x.no || '', client: x.client || '', clientMob: x.clientMob || '', rep: x.rep || '', repMob: x.repMob || '',
      quote: x.quote || '', brand: x.brand || '', dest: x.dest === 'all' ? 'جميع الأقسام' : (x.dest || ''), added: x.taameedOn || riy(x.addedAt),
      signed: !!x.signed, summary: x.summary || '', units: (Array.isArray(x.units) ? x.units : []).map(u => u.map(String)), unitsNote: x.unitsNote || '',
      value, extra, contractDate: x.contractDate || '', start: x.start || '', end: x.end || '', endBy: x.endBy || '', period: x.period || '', penalty: x.penalty || '',
      advPaid: !!x.advPaid, pays: (Array.isArray(x.pays) ? x.pays : []).map(p => ({ t: p.t || '', p: num(p.p), got: num(p.got) || 0, on: p.on || '', d: p.d || '', doc: p.doc || '' })),
      works, done, doneNote: !wsum && prog ? (prog.src || 'تقدير الفرع') : '', branch: x.branch || '', noContract: !!x.noContract, pid: x.pid || '',
      req: (Array.isArray(x.req) ? x.req : []).map(r => ({ t: r.t || '', q: num(r.q), u: r.u || '' })), reports: reps.slice(-10).reverse().map(repLine), lastRep: reps.length ? (iso(reps[reps.length - 1].d) || '') : '',
      hand: Array.isArray(x.hand) ? x.hand.map(h => ({ t: h.t || '', st: h.st || '' })) : [],
      claims: certs.map(c => ['مستخلص ' + (c.no || ''), c.to ? 'حتى ' + c.to : '', c.st].filter(Boolean).join(' — ')), fclaims,
      extras: (Array.isArray(x.extras) ? x.extras : []).map(c => typeof c === 'string' ? c : (c.t || [c.no, c.st].filter(Boolean).join(' — ') || JSON.stringify(c))),
      files: uniqFiles(files), prep: String(x.prep || '')
    });
  }
  return out;
}

(async () => {
  const P = await readPage(PAGE);
  const issued = quotesFromPage(P);
  const issuedNos = new Set(issued.map(q => q.no));
  const pend = pendingQuotes(loadJsonl(REV), issuedNos);
  const contracts = contractsFrom(loadJsonl(CON));
  const running = runningFrom(loadJsonl(RUN));
  const out = { v: 3, updated: new Date().toISOString(), quotes: pend.concat(issued), contracts, running };
  fs.writeFileSync(OUT, JSON.stringify(out));
  const nf = a => a.reduce((s, x) => s + x.files.length, 0);
  console.log(JSON.stringify({ ok: true, issued: issued.length, pending: pend.length, contracts: contracts.length, running: running.length,
    files: nf(out.quotes) + nf(contracts) + nf(running), bytes: fs.statSync(OUT).size }));
})().catch(e => { console.error('FAILED: ' + (e && e.message || e)); process.exit(1); });
