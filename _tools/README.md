# en.html builder
English copy of the quotation request form. After ANY edit to index.html run:

    python3 _tools/build.py

It copies index.html to en.html, flips it to English (dir=ltr), and adds the translation layer (i18n.js + dict.json).
Any new Arabic text in index.html must get its English line added to dict.json (key = Arabic text exactly as shown).

# Brand sync (order 267)
Brand choices for concealed / wall / cassette / floor / central split / package / desert / exhaust fans are mirrored from the
newest "Nefal_Price_List_V*.xlsx" in Google Drive (folder "Price References"): every brand sheet with prices appears, sheets removed
from the file disappear, and the operation (inverter / on-off) and cooling/heating options come from the sheet sections.

    python3 -I _tools/brands_sync.py /path/Nefal_Price_List_Vxx.xlsx      # updates index.html + en.html, prints added/removed

_tools/brands_state.json keeps the Drive file id + modifiedTime last synced. Display names and order: _tools/brands_config.json.
After a sync, also apply the same .brx blocks to the Claude artifact copy (YX53yACGSSgsi7cHygDPwD).

# Contracts Form (contract.html) — English copy
contract.html = نموذج العقود (طلب عقد / تعديل عقد / تعميد عقد). After ANY edit to contract.html run:

    python3 _tools/build_contract.py

It builds contract-en.html with the same i18n.js layer. Translations: shared dict.json + _tools/contract_dict.json (contract-specific, wins on clashes).
Bump the R number in contract.html header (and the ?v= links in forms/index.html) on every edit.
«إرسال مباشر» in the Contracts Form shows only when config.json "on" contains "c_direct" (switch in orders.html, off by default).

# Request forms (requests/) — the 8 forms behind Majed's sections 05–12
variation · invoice · invoice-taameed · letter · claim · purchase · bill · execution (+ -en.html each), all listed on forms/.
Fields, conditions and the «📖 شرح البنود» text all live in requests/specs.js (guide.js builds the explanation from it).
After ANY edit of specs.js / engine.js / engine.css / guide.js: bump ASSET in _tools/build_requests.py, then

    python3 _tools/build_requests.py

Links stay fixed: requests/<id>.html?v=R1. Switches in orders.html: rq_<id> (in "off" = form closed + hidden on forms/),
r_direct (in "on" = «إرسال مباشر» shown; off by default). Rejected requests make no PDF and cannot be sent (order 278).

# «📖 شرح البنود» in the quotation & contracts forms
requests/guide-old.js holds the field guide of index.html/en.html and contract.html/contract-en.html (loaded at the end of each page; forms/ uses it too).
It is hand-written from the forms' own validation code: when a required field or a condition changes in index.html or contract.html, update guide-old.js too and bump its ?a= in both pages.

# Form 20 — «طلب مخطط» (requests/sld.html, orders 423 + 426)
Single line drawing request (HVAC / electrical / fire). Defined in requests/specs.js (F.sld). Engine additions used by it:
field type `info` (HTML box, not a value), file field `ext:[...]` + `extMsg` (at least one uploaded file must have one of the extensions),
condition `nhas` (true when a check field does NOT hold any of the values). Direct send type = `rq-sld`.
Button «📏 طلب سنجل لاين» sits in `.sndtop` on the 9 sales boards (reps/<name>/index.html).
Order 426: the form is now «طلب مخطط» with a first choice `sl_kind` (سنجل لاين / دبل لاين / 3D), one type per request.
An option may carry a switch key as its third element (`['دبل لاين','Double line','sld_dbl']`): when that key is in config.json "off",
the engine removes the option (and auto-selects the only one left); orders.html lists every such key as its own switch under the form.
Sent file name: «طلب مخطط - <النوع> - <المشروع> - <المندوب>.pdf».

Update 23-12-2026 16:15 (order 426): a closed option is no longer removed from the form — it stays visible, disabled, tagged «غير متاح حاليًا». Each of the three types has its own switch: `sld_sgl`, `sld_dbl`, `sld_3d`.

Update 23-12-2026 16:25 (order 426): when all options of a required field are switched off (sld_sgl + sld_dbl + sld_3d) the form shows the closed message, same as rq_sld; the «طلب مخطط» button on the 9 rep boards turns grey «مغلق حاليًا» and does not open in both cases.

# Order 437 (24-12-2026) — an upload box wherever a rep may need to send a document
- requests/specs.js: `NOTES(1)` adds the general box `n_files` («مرفقات أخرى») to the notes section; used by every form that had no general box
  (invoice-taameed, purchase, bill, drawings, payment, drawmod, vtaameed, pricecmp, sld + the -en / -v1 pages of execution, services, callreq).
  New specific boxes: purchase `pu_list`, `pu_appr`; bill `b_prf`, `b_preF`; drawmod `d_marks`; pricecmp `pc_prev_f`. All optional.
- requests/replica.js: `att:true` (+ `attH` hint) on execution, services, supplies, maint, support — same attachments section as callreq
  (files travel beside the PDF through the script's `att`, the request lands as a folder). The section follows the mode (fill / upload).
- contract.html + contract-en.html (R12): every file input accepts PDF, images, Excel, Word, DXF, DWG, ZIP; new multi-file boxes `u_cdoc`
  (client documents), `u_ok` (client approval document, shown for signed quotation / approval message), `u_mdoc` (amendment), `u_more` (all three types).
  They are listed in the sheet (table «المرفقات»), merged/attached in the PDF, kept in the archive (IndexedDB) and cleared with «مسح».
- contract-en.html is NOT rebuilt with build_contract.py any more: the live copy carries hand-made additions (Object.assign(D,…), order 372 script).
  Apply contract.html edits to it by hand and add the English lines in an `Object.assign(D,{…})` right after `var D={…};`.
- `nfAtt(doc)` (index.html, en.html, contract.html, contract-en.html, requests/engine.js): replaces pdf-lib's `attach`. pdf-lib 1.17.1 writes the
  Arabic file name raw into the Filespec `/F` string, which corrupts the objects after it — with two or more attachments one of them was lost.
  nfAtt writes an ASCII `/F`, the real name in `/UF`, and a sorted EmbeddedFiles name tree. Call it once on the document that receives attachments.

# Order 437-أ (24-12-2026) — amends 263
Quotation form drawing rows (UPDRW): a DWG is accepted only alongside a DXF or PDF in the same row, never alone (`upBase`); removing the last DXF/PDF removes the DWGs of that row. Other rows still refuse DWG. index.html and en.html are patched by hand (same reason as contract-en.html).

Update 25-12-2026 (order 426 amendment): a hand sketch is mandatory per chosen discipline in form 20 — fields `ac_sk`, `el_sk`, `ff_sk` (file, required, shown with their discipline). Without it the form does not send.
