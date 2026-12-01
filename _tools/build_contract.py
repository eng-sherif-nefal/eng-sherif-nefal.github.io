"""Builds contract-en.html (English copy of the Contracts Form) from contract.html.
Run after ANY edit to contract.html:  python3 _tools/build_contract.py
New Arabic text in contract.html needs its English line in _tools/contract_dict.json (or the shared dict.json)."""
import json,re,os
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
s=open(os.path.join(R,'contract.html'),encoding='utf8').read()
D=json.load(open(os.path.join(H,'dict.json'),encoding='utf8'))
D.update(json.load(open(os.path.join(H,'contract_dict.json'),encoding='utf8')))
ver=re.search(r'<small[^>]*>(R\d+)</small>',s).group(1)
D={k.replace('R4',ver):v.replace('R4',ver) for k,v in D.items()}
js=open(os.path.join(H,'i18n.js'),encoding='utf8').read().replace('__DICT__',json.dumps(D,ensure_ascii=False)).replace("'Quotation Request Form — Nefal'","'Contracts Form — Nefal'")
e=re.sub(r'<html[^>]*>','<html lang="en" dir="ltr">',s,count=1)
m=re.search(r'<a class="lng264" href="contract-en.html\?v=(R\d+)">English</a>',e);assert m,'switch link missing'
e=e.replace(m.group(0),'<a class="lng264" href="contract.html?v='+m.group(1)+'">العربية</a>')  # links stay fixed (?v= unchanged)
i=e.find('<script>\n{\nconst frm=');assert i>0
e=e[:i]+'<script>'+js+'</script>\n'+e[i:]
for fn in ('text','fnameOut'):
    assert e.count('function '+fn+'(){')==1
    e=e.replace('function '+fn+'(){','function '+fn+'(){return window.__trT('+fn+'0())}function '+fn+'0(){',1)
open(os.path.join(R,'contract-en.html'),'w',encoding='utf8').write(e)
print('built contract-en.html',ver,len(e))
