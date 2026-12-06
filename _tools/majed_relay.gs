/**
 * حلقة وصل أرشفة أ. ماجد — Apps Script تحت حساب م. شريف (مابيحفظش أي ملف على الدرايف ولا الجيميل).
 * - بطاقة ماجد بتبعت: {op:'arc'|'unarc', id, ck, rec}
 * - الحلقة بتتأكد إن ck صح (بمقارنة SHA-256 بتاعه بـ majed/arck.json اللي لوحة الأوامر بتكتبه)،
 *   وبتسجّل الأرشفة في majed/arcidx.json على GitHub (rec مشفّر — الحلقة ما بتقدرش تقراه).
 * - كل دقيقة: أي ملف عدّى على أرشفته 5 دقايق بيتشال من files/<id>.bin على الموقع.
 * التوكن: Project Settings ← Script properties ← GH_TOKEN (توكن GitHub fine-grained على المستودع ده بس، Contents: Read and write).
 * بعد اللصق: شغّل setup() مرة واحدة من المحرر عشان يتعمل التشغيل كل دقيقة.
 */
var REPO = 'eng-sherif-nefal/eng-sherif-nefal.github.io';
var HOLD = 5 * 60 * 1000;

function tok_() { return PropertiesService.getScriptProperties().getProperty('GH_TOKEN'); }
function api_(path, method, body) {
  var o = { method: method, muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + tok_(), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } };
  if (body) { o.payload = JSON.stringify(body); o.contentType = 'application/json'; }
  var url = 'https://api.github.com/repos/' + REPO + '/contents/' + encodeURI(path) + (method === 'get' ? '?ref=main&t=' + Date.now() : '');
  return UrlFetchApp.fetch(url, o);
}
function getJson_(path) {
  var r = api_(path, 'get');
  if (r.getResponseCode() === 404) return { sha: null, data: null };
  if (r.getResponseCode() >= 300) throw new Error('GET ' + path + ' ' + r.getResponseCode());
  var j = JSON.parse(r.getContentText());
  return { sha: j.sha, data: JSON.parse(Utilities.newBlob(Utilities.base64Decode(j.content.replace(/\n/g, ''))).getDataAsString('UTF-8')) };
}
function putJson_(path, data, sha, msg) {
  var b = { message: msg, content: Utilities.base64Encode(JSON.stringify(data), Utilities.Charset.UTF_8), branch: 'main' };
  if (sha) b.sha = sha;
  var r = api_(path, 'put', b);
  if (r.getResponseCode() >= 300) throw new Error('PUT ' + path + ' ' + r.getResponseCode());
}
function hex_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet() { return out_({ ok: true, service: 'nefal-majed-relay' }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var q = JSON.parse(e.postData.contents);
    if (!q || !/^[\w\-]{1,80}$/.test(String(q.id || ''))) return out_({ ok: false, err: 'bad' });
    var K = getJson_('majed/arck.json').data || { items: {} };
    var it = K.items && K.items[q.id];
    if (!it || hex_(String(q.ck || '')) !== it.h) return out_({ ok: false, err: 'auth' });
    var A = getJson_('majed/arcidx.json'), d = A.data || { v: 1, items: {} };
    if (q.op === 'arc') {
      if (!d.items[q.id]) {
        d.items[q.id] = { at: new Date().toISOString(), rec: String(q.rec || '').slice(0, 6000), b: (it.b || []).slice(0, 20), del: false };
        putJson_('majed/arcidx.json', d, A.sha, 'أرشفة أ. ماجد');
      }
      return out_({ ok: true, at: d.items[q.id].at });
    }
    if (q.op === 'unarc') {
      var x = d.items[q.id];
      if (x && !x.del && Date.now() - Date.parse(x.at) < HOLD) { delete d.items[q.id]; putJson_('majed/arcidx.json', d, A.sha, 'تراجع عن أرشفة'); return out_({ ok: true }); }
      return out_({ ok: false, err: x && x.del ? 'deleted' : 'late' });
    }
    return out_({ ok: false, err: 'op' });
  } catch (err) {
    return out_({ ok: false, err: String(err && err.message || err) });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}

/** كل دقيقة: شيل ملفات الأرشيف اللي عدّى عليها 5 دقايق من الموقع */
function sweep() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try {
    var A = getJson_('majed/arcidx.json'); if (!A.data) return;
    var d = A.data, changed = false, now = Date.now();
    Object.keys(d.items).forEach(function (id) {
      var x = d.items[id];
      if (x.del || now - Date.parse(x.at) < HOLD) return;
      (x.b || []).forEach(function (b) {
        var p = 'files/' + b + '.bin', g = api_(p, 'get');
        if (g.getResponseCode() === 200) {
          var sha = JSON.parse(g.getContentText()).sha;
          var r = api_(p, 'delete', { message: 'شيل ملف مؤرشف (أ. ماجد)', sha: sha, branch: 'main' });
          if (r.getResponseCode() >= 300 && r.getResponseCode() !== 404) throw new Error('DELETE ' + p + ' ' + r.getResponseCode());
        }
      });
      x.del = true; x.delAt = new Date().toISOString(); changed = true;
    });
    if (changed) putJson_('majed/arcidx.json', d, A.sha, 'شيل الملفات المؤرشفة');
  } finally { lock.releaseLock(); }
}

/** شغّلها مرة واحدة بعد ما تحط GH_TOKEN */
function setup() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('sweep').timeBased().everyMinutes(1).create();
  var r = api_('majed/arck.json', 'get');
  Logger.log('GitHub: ' + r.getResponseCode() + (r.getResponseCode() === 200 || r.getResponseCode() === 404 ? ' — التوكن شغّال' : ' — راجع التوكن'));
}
