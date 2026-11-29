"""Read-only diff of an edited .figcraft against baseline.figcraft. Does not write site code."""
import argparse,json,zipfile,hashlib
from pathlib import Path
D=Path(__file__).resolve().parent
p=argparse.ArgumentParser();p.add_argument('file',nargs='?',default=str(D/'dataviz-ui.figcraft'));p.add_argument('--baseline',default=str(D/'baseline.figcraft'));a=p.parse_args()
def read(path):
 with zipfile.ZipFile(path) as z:return json.loads(z.read('document.json'))
b=read(a.baseline);e=read(a.file);bn=b['nodes'];en=e['nodes'];changes=[]
def ancestry(n,ns):
 parts=[n.get('name','')];seen=set()
 while n.get('parent') and str(n['parent']) not in seen:
  k=str(n['parent']);seen.add(k);n=ns.get(k,{})
  if n:parts.append(n.get('name',''))
 return ' / '.join(reversed(parts))
ignore={'id','parent','children','selected','expanded'}
for k,n in en.items():
 if k not in bn:changes.append(dict(action='added',id=k,path=ancestry(n,en)));continue
 old=bn[k];diff={f:{'before':old.get(f),'after':n.get(f)} for f in set(old)|set(n) if f not in ignore and old.get(f)!=n.get(f)}
 if diff:changes.append(dict(action='changed',id=k,path=ancestry(n,en),properties=diff))
for k,n in bn.items():
 if k not in en:changes.append(dict(action='removed',id=k,path=ancestry(n,bn)))
report={'changes':changes,'variablesChanged':b.get('variables')!=e.get('variables'),'sourceDrift':[]}
s=json.loads((D/'source-map.json').read_text())
for f,h in s['sourceHashes'].items():
 if hashlib.sha256((D.parent/f).read_bytes()).hexdigest()!=h:report['sourceDrift'].append(f)
print(json.dumps(report,ensure_ascii=False,indent=2))
