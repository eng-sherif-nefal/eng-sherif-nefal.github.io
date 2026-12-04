"""Contracts Form brand lists (order 306): the AC-brand and fan-brand choices shown in contract.html when
«العرض فيه أكتر من اختيار» is picked are taken from the brand lists in index.html (which brands_sync.py keeps
in step with the Nefal price list, order 267). Run after any brand change:  python3 _tools/contract_brands.py
It rewrites the blocks between <!--BR_AC--> / <!--BR_FAN--> in contract.html and rebuilds contract-en.html."""
import re,os,subprocess,sys,html as H_
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
idx=open(os.path.join(R,'index.html'),encoding='utf8').read()
ac=[];fan=[]
for n,v in re.findall(r'<input type="checkbox" name="br_([a-z0-9]+)" value="([^"]+)"',idx):
    v=H_.unescape(v)
    if v=='أخرى':continue
    L=fan if n=='fan' else ac
    if v not in L:L.append(v)
assert ac and fan,'brand lists not found in index.html'
def rad(name,vals):return ''.join('<label><input type="radio" name="%s" value="%s">%s</label>'%(name,H_.escape(v),H_.escape(v)) for v in vals)
blk={'AC':'<div class="ch">'+rad('q_bac',ac+['أخرى'])+'</div>',
     'FAN':'<div class="ch">'+rad('q_bfan',['مفيش مراوح في العرض']+fan+['أخرى'])+'</div>'}
p=os.path.join(R,'contract.html');s=open(p,encoding='utf8').read();o=s
for k,b in blk.items():
    s,n=re.subn(r'<!--BR_%s-->.*?<!--/BR_%s-->'%(k,k),lambda m:'<!--BR_%s-->%s<!--/BR_%s-->'%(k,b,k),s,flags=re.S);assert n==1,k
if s!=o:open(p,'w',encoding='utf8').write(s)
subprocess.run([sys.executable,os.path.join(H,'build_contract.py')],check=True)
print('AC:',len(ac),'FAN:',len(fan),'changed' if s!=o else 'same')
