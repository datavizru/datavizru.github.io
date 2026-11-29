"""Normalize the native file after the REST import and take a comparison baseline."""
import json,zipfile,copy,re
from pathlib import Path
D=Path(__file__).resolve().parent;p=D/'dataviz-ui.figcraft'
with zipfile.ZipFile(p) as z:entries={k:z.read(k) for k in z.namelist()}
d=json.loads(entries['document.json']);nodes=d['nodes']
# Some builds of the REST importer put an open vector's stroke paint in fills.
for n in nodes.values():
 if n['type']=='vector' and n.get('name')=='series / monthly sample' and not n.get('strokes'):
  n['strokes']=n.get('fills',[]);n['fills']=[]
# Replace placeholder branding with the actual logo.svg geometry, as editable native layers.
nextid=d['next_id']
for n in list(nodes.values()):
 if n.get('name')!='logo':continue
 n['type']='ellipse';n['fills']=[{'type':'solid','color':{'r':0,'g':0,'b':0,'a':1}}];n.pop('corners',None)
 # Keep logo element as the circle, add triangles as siblings. Coordinates are relative to header.
 parent=nodes[str(n['parent'])];tx,ty=n.get('transform',[1,0,0,1,0,0])[4:6];scale=24/311
 for points in [[(90,175),(134,175),(90,219)],[(221,88),(221,175),(134,175)]]:
  i=nextid;nextid+=1
  v={'id':i,'name':'logo.svg / white triangle','type':'vector','parent':parent['id'],'transform':[1,0,0,1,tx,ty],'width':24,'height':24,'network':{'vertices':[{'x':x*scale,'y':y*scale,'radius':0} for x,y in points],'segments':[{'a':a,'b':b,'ta':[0,0],'tb':[0,0]} for a,b in [(0,1),(1,2),(2,0)]],'regions':[{'winding':'nonZero','loops':[[0,1,2]]}]},'fills':[{'type':'solid','color':{'r':1,'g':1,'b':1,'a':1}}]}
  nodes[str(i)]=v;parent['children'].insert(parent['children'].index(n['id'])+1,i)
d['next_id']=nextid
# Keep chart selector copies consistent with the screen's selected chart type.
labels={'Desktop · Line':'Линейный график','Desktop · Scatter':'Точечная','Desktop · Heatmap':'Тепловая карта'}
def descendants(n):
 yield n
 for i in n.get('children',[]):yield from descendants(nodes[str(i)])
for s in list(nodes.values()):
 if s.get('name') not in labels:continue
 for n in descendants(s):
  if n.get('name','').startswith('#chartType '):
   n['name']='#chartType [chartType] '+labels[s['name']]
   for c in descendants(n):
    if c.get('name')=='value' and c['type']=='text':c['characters']=labels[s['name']]
entries['document.json']=json.dumps(d,ensure_ascii=False,separators=(',',':')).encode()
with zipfile.ZipFile(p,'w',zipfile.ZIP_DEFLATED) as z:
 for k,v in entries.items():z.writestr(k,v)
(D/'baseline.figcraft').write_bytes(p.read_bytes())
# Imported IDs differ from REST IDs; attach stable native IDs to the source map.
s=json.loads((D/'source-map.json').read_text());s['nativeComponents']={n['name']:{'id':n['id'],'source':json.loads(n['description'])} for n in nodes.values() if n['type']=='component' and n.get('description','').startswith('{')}
(D/'source-map.json').write_text(json.dumps(s,ensure_ascii=False,indent=2))
print('Native document normalized:',len(nodes),'layers;',len(s['nativeComponents']),'mapped components')
