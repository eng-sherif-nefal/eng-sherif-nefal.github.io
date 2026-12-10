"""Builds the 10 request forms in requests/ (Arabic + English pages) from requests/specs.js + engine.js.
Run after ANY edit to requests/specs.js, engine.js or engine.css:   python3 _tools/build_requests.py
- Page links stay FIXED (requests/<id>.html?v=R1) — reps keep them; only ASSET below changes to refresh the cached js/css.
- Bump ASSET on every edit of engine.js / engine.css / specs.js."""
import os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSET = '7'      # bump on every edit of the shared files
VER = 'R1'       # shown in the header; links keep ?v=R1
IDS = ['variation', 'invoice', 'invoice-taameed', 'letter', 'claim', 'purchase', 'bill', 'execution', 'services', 'callreq', 'drawings', 'payment']
spec = open(os.path.join(R, 'requests', 'specs.js'), encoding='utf8').read()
def title(i, lang):
    m = re.search(r"F(?:\." + re.escape(i) + r"|\['" + re.escape(i) + r"'\])=\{[\s\S]*?title:T\('([^']*)','([^']*)'\)", spec)
    assert m, i
    return m.group(1) if lang == 'ar' else m.group(2)
TPL = '''<!DOCTYPE html>
<html lang="{lang}" dir="{dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{title} — {brand}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="engine.css?a={a}">
</head>
<body>
<noscript>{nos}</noscript>
<script>window.NFORM_ID='{id}';window.NFORM_VER='{ver}';</script>
<script src="specs.js?a={a}"></script>
<script src="sig.js?a={a}"></script>
<script src="guide.js?a={a}"></script>
<script src="engine.js?a={a}"></script>
</body>
</html>
'''
for i in IDS:
    for lang in ('ar', 'en'):
        fn = os.path.join(R, 'requests', i + ('' if lang == 'ar' else '-en') + '.html')
        open(fn, 'w', encoding='utf8').write(TPL.format(lang=lang, dir='rtl' if lang == 'ar' else 'ltr', title=title(i, lang),
            brand='نفال' if lang == 'ar' else 'Nefal', a=ASSET, id=i, ver=VER,
            nos='شغّل الجافاسكريبت في المتصفح عشان النموذج يشتغل' if lang == 'ar' else 'Enable JavaScript to use this form'))
print('built', len(IDS) * 2, 'pages, asset', ASSET)
