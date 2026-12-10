#!/usr/bin/env python3
"""لوحات علي شريف وأحمد سعد (reps/ali, reps/ahmed — BOARD=ahmed): تشفير/تحديث data.json بنفس صيغة باقي اللوحات.
python3 -I _tools/ali_board.py add --pw PASSWORD --k m --t s|r|a|p --title T [--body B] [--due YYYY-MM-DD]
python3 -I _tools/ali_board.py add --pw PASSWORD --k c --no 920 --client C --rep R [--proj P] [--body B]
python3 -I _tools/ali_board.py show --pw PASSWORD
(الرقم السري يتطبّع زي الصفحة: lower + شيل المسافات و- _ . ـ)"""
import sys,json,os,re,base64,argparse,datetime,hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
BOARD=os.environ.get('BOARD','ali')  # ali | ahmed
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','reps',BOARD,'data.json')
def norm(v):
    v=re.sub(r'[\s\-_ـ.]','',v).lower();return re.sub('نيفال|نفال','nefal',v)
def key(pw,salt):
    return PBKDF2HMAC(hashes.SHA256(),32,salt,200000).derive(norm(pw).encode())
def enc(obj,pw):
    salt=os.urandom(16);iv=os.urandom(12)
    ct=AESGCM(key(pw,salt)).encrypt(iv,json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode(),None)
    b=lambda x:base64.b64encode(x).decode()
    return {'v':2,'salt':b(salt),'iv':b(iv),'ct':b(ct)}
def dec(E,pw):
    d=lambda x:base64.b64decode(x)
    return json.loads(AESGCM(key(pw,d(E['salt']))).decrypt(d(E['iv']),d(E['ct']),None))
def load(pw):
    return dec(json.load(open(P)),pw)
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('cmd');a.add_argument('--pw',required=True)
    for n in('k','t','title','body','due','no','client','rep','proj','st'):a.add_argument('--'+n)
    a=a.parse_args()
    J=load(a.pw) if os.path.exists(P) else {'items':[]}
    if a.cmd=='init':J={'items':[]}
    if a.cmd=='add':
        now=datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).isoformat(timespec='seconds')+'Z'
        it={'id':hashlib.sha1((now+str(a.title)+str(a.no)).encode()).hexdigest()[:10],'k':a.k,'d':now}
        for n in('t','title','body','due','no','client','rep','proj','st'):
            if getattr(a,n):it[n]=getattr(a,n)
        J['items'].append(it)
    J['updated']=datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).isoformat(timespec='seconds')+'Z'
    if a.cmd=='show':print(json.dumps(J,ensure_ascii=False,indent=1))
    else:json.dump(enc(J,a.pw),open(P,'w'));print('ok',len(J['items']))
