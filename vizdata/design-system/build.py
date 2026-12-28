"""Create an editable FigCraft REST-import file from the project's HTML and UI builders.
Run from project root: node design-system/extract-ui.cjs && python3 design-system/build.py
No third-party dependencies. The runtime website is never changed.
"""
import copy,hashlib,json,math,re
from pathlib import Path
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'design-system'
ui=json.loads((OUT/'ui-source.json').read_text()); defaults=ui['defaults']
class E:
 def __init__(self,t='root',a=(),p=None):self.t=t;self.a=dict(a);self.c=[];self.p=p
 def text(self):return ' '.join(' '.join(c.text() if isinstance(c,E) else c for c in self.c).split())
 def cls(self,k):return k in self.a.get('class','').split()
 def all(self):
  yield self
  for c in self.c:
   if isinstance(c,E):yield from c.all()
class P(HTMLParser):
 def __init__(self,s):super().__init__();self.root=E();self.stack=[self.root];self.feed(s)
 def handle_starttag(self,t,a):
  e=E(t,a,self.stack[-1]);self.stack[-1].c.append(e)
  if t not in ('input','img','br','hr','meta','link'):self.stack.append(e)
 def handle_startendtag(self,t,a):self.handle_starttag(t,a);self.handle_endtag(t)
 def handle_endtag(self,t):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i].t==t:self.stack=self.stack[:i];break
 def handle_data(self,d):self.stack[-1].c.append(d)
html=(ROOT/'index.html').read_text()
for k,v in ui['html'].items():html=html.replace(f'<div id="{k}"></div>',f'<div id="{k}">{v}</div>')
tree=P(html).root; css=(ROOT/'css/editor.css').read_text()
tokens={k:v.strip() for k,v in re.findall(r'(--[\w-]+)\s*:\s*([^;{}]+);',css[css.index(':root'):css.index('* {')])}
colors={k:v for k,v in tokens.items() if v.startswith('#')}
seq=0;reg={};metadata={};source={};pages=[]
def uid():
 global seq;seq+=1;return f'vyd:{seq}'
def rgb(h):h=h.lstrip('#');return dict(zip(('r','g','b'),[int(h[i:i+2],16)/255 for i in (0,2,4)]))
def paint(h):
 p={'type':'SOLID','color':rgb(h),'opacity':1}
 for k,v in colors.items():
  if v.lower()==h.lower():p['boundVariables']={'color':{'type':'VARIABLE_ALIAS','id':'var:'+k}};break
 return p
def node(t,name,x,y,w,h,fill=None,**kw):
 n={'id':uid(),'type':t,'name':name,'absoluteBoundingBox':dict(x=x,y=y,width=w,height=h),'size':dict(x=w,y=h),'fills':[paint(fill)] if fill else [],'opacity':1,'visible':True,**kw}
 if t in ('FRAME','COMPONENT','INSTANCE'):n.update(children=[],clipsContent=False,blendMode='PASS_THROUGH')
 return n
def frame(name,x,y,w,h,fill=None,**kw):
 n=node('FRAME',name,x,y,w,h,fill);n.update(kw);return n
def rect(name,x,y,w,h,fill='#ffffff',radius=0,stroke=None):
 n=node('RECTANGLE',name,x,y,w,h,fill,cornerRadius=radius)
 if stroke:n.update(strokes=[paint(stroke)],strokeWeight=1,strokeAlign='INSIDE')
 return n
def text(s,x,y,w,size=13,fill='#2b2b29',weight=400,h=None):
 s=str(s);lh=size*1.45;h=h or math.ceil(max(1,len(s)*size*.49/max(w,1)))*lh
 return node('TEXT',s[:90],x,y,w,h,fill,characters=s,style={'fontFamily':'PT Root UI','fontWeight':weight,'fontSize':size,'textAlignHorizontal':'LEFT','textAlignVertical':'TOP','lineHeightPx':lh,'lineHeightUnit':'PIXELS','textAutoResize':'HEIGHT'})
def add(p,*c):p['children'].extend(c);return p
def size(n,w=None,h=None):
 b=n['absoluteBoundingBox']
 if w is not None:b['width']=w;n['size']['x']=w
 if h is not None:b['height']=h;n['size']['y']=h
 return n
def clone(n,dx,dy,newids=True):
 n=copy.deepcopy(n)
 def walk(v):
  if newids:v['id']=uid()
  b=v.get('absoluteBoundingBox')
  if b:b['x']+=dx;b['y']+=dy
  for c in v.get('children',[]):walk(c)
 walk(n);return n
def component(n,key,src):
 n.update(type='COMPONENT',description=json.dumps(src,ensure_ascii=False));reg[key]=n;metadata[n['id']]={'key':key,'name':key,'description':n['description']};source[key]={'componentId':n['id'],**src};return n
def inst(key,x,y,w=None):
 main=reg[key];b=main['absoluteBoundingBox'];n=clone(main,x-b['x'],y-b['y']);n.update(type='INSTANCE',componentId=main['id']);n.pop('description',None)
 if w is not None:
  size(n,w=w)
  if n.get('children'):size(n['children'][0],w=w)
 return n
def page(name):
 p=dict(id=uid(),type='CANVAS',name=name,children=[],backgroundColor=rgb('#f6f6f5'));pages.append(p);return p
p=page('01 · Tokens and controls');add(p,text('Визуализируй свои данные · UI',0,-100,1400,32,weight=700),text('Исходные стили и компоненты. Имена слоёв сохраняют ID и state path.',0,-45,1400,16))
y=0
for k,v in tokens.items():
 if k in colors:add(p,rect(k,0,y,48,32,v,6,'#d5d8dc'),text(k+'  '+v,64,y+5,390,13));y+=44
 else:add(p,text(k+' = '+v,0,y,460,13));y+=30
primitives=[]
for kind,states in [('Button',['default','hover','focus']),('Primary',['default','hover','focus']),('Text',['default','focus']),('Number',['default','focus']),('Select',['default','disabled','focus']),('Textarea',['default','focus']),('Toggle',['default','on','hover']),('Switch',['default','on']),('Color',['default']),('Hex',['default'])]:
 for state in states:
  key=f'UI/{kind}/{state}';i=len(primitives);x=520+i%3*300;y=i//3*100;w,h=(34,20) if kind=='Switch' else (30,24) if kind in ('Color','Toggle') else (74,32) if kind=='Number' else (256,48) if kind=='Textarea' else (256,32)
  n=frame(key,x,y,w,h);bg='#ffffff';fg='#2b2b29';border='#9298a0' if state=='hover' else '#d5d8dc'
  if state in ('on','focus'):bg='#eef1fe';fg=border='#4c6ef5'
  if state=='disabled':bg='#f0f1f3';fg='#646970'
  if kind=='Primary':bg='#3b5bdb' if state=='hover' else '#4c6ef5';fg='#ffffff';border=bg
  if kind=='Switch':add(n,rect('track',x,y,w,h,'#4c6ef5' if state=='on' else '#d5d8dc',10),node('ELLIPSE','thumb',x+(16 if state=='on' else 2),y+2,16,16,'#ffffff'))
  else:
   add(n,rect('surface',x,y,w,h,bg,6,border))
   if kind=='Color':add(n,rect('swatch',x+3,y+3,24,18,'#ef4e23',4))
   else:add(n,text({'Button':'Кнопка','Primary':'Сохранить','Text':'Значение','Select':'Выберите значение','Number':'512','Textarea':'Текст комментария','Toggle':'Ж','Hex':'#EF4E23'}[kind],x+8,y+5,w-16,13,fg,h=20))
   if kind=='Select':add(n,text('⌄',x+w-22,y+4,16,14,'#9298a0',h=20))
  component(n,key,{'file':'css/editor.css','kind':kind,'state':state});primitives.append(n);add(p,n,text(key,x,y+max(36,h)+6,280,11,'#646970'))
explicit={'width':'size.width','height':'size.height','markColor':'style.markColor','bgColor':'style.backgroundColor','showLegend':'style.showLegend','strokeWidth':'style.strokeWidth','pointSize':'style.pointSize','areaOpacity':'style.areaOpacity','workspaceBgColor':'workspaceBg.color','workspaceBgOpacity':'workspaceBg.opacity','lollipopStemWidth':'style.lollipopStemWidth','lollipopHeadDiameter':'style.lollipopHeadDiameter','title':'texts.title','subtitle':'texts.subtitle','legendTitle':'texts.legendTitle','footCopy':'texts.footerCopyright','footSrc':'texts.footerSources','comment':'texts.comment','chartType':'chartType','dataset':'dataset'}
explicit.update({'legendTitleShow':'style.legend.titleShow', 'bubbleLegendTitleShow':'style.bubble.legendTitleShow', 'bubbleLegendTitle':'style.bubble.legendTitle'})
def value(e):
 path=e.a.get('data-path') or explicit.get(e.a.get('id',''));v=defaults
 try:
  for k in path.split('.'):v=v[k]
 except (KeyError,TypeError,AttributeError):v=e.a.get('value')
 return v,path
def controls(e):return [z for z in e.all() if z.t in ('input','select','textarea','button') and z.a.get('type')!='file']
def control(e,x,y,w):
 v,path=value(e);id=e.a.get('id');typ=e.a.get('type','text');opts=[z for z in e.all() if z.t=='option']
 if e.t=='button':kind='Toggle' if e.cls('tgl') else 'Primary' if e.cls('primary') else 'Button';label=e.text() or e.a.get('title','↺')
 elif e.t=='select':kind='Select';label=next((z.text() for z in opts if z.a.get('value')==str(v)),opts[0].text() if opts else {'dataset':'Продажи по месяцам','fieldX':'Месяц','fieldY':'Продажи','fieldSeries':'— без ряда —','allTextsFont':'PT Sans','scheme':'viridis'}.get(id,'PT Sans' if 'font' in (path or '').lower() else '—'))
 elif e.t=='textarea':kind='Textarea';label=v or e.a.get('placeholder','')
 else:kind={'checkbox':'Switch','number':'Number','color':'Color'}.get(typ,'Text');label=str(v) if v is not None else e.a.get('placeholder','')
 state='on' if kind=='Switch' and v else 'disabled' if 'disabled' in e.a else 'default';n=inst(f'UI/{kind}/{state}',x,y,w if kind not in ('Switch','Color','Toggle') else None)
 n['name']=(f'#{id} ' if id else '')+(f'[{path}] ' if path else '')+(str(label)[:70] or kind)
 if kind not in ('Switch','Color'):
  n['children'][1].update(characters=str(label),name='value');size(n['children'][1],w=max(12,w-20))
  if kind=='Select':n['children'][-1]=text('⌄',x+w-22,y+4,16,14,'#9298a0',h=20)
 if kind=='Color' and isinstance(v,str) and re.fullmatch('#[0-9a-fA-F]{6}',v):n['children'][1]['fills']=[paint(v)]
 source[n['id']]={'htmlId':id,'statePath':path,'tag':e.t,'type':typ,'options':[{'value':z.a.get('value'),'label':z.text()} for z in opts]};return n
SKIP={'script','style','option','svg','path','figure','img'}
def layout(e,x,y,w,p):
 if e.t in SKIP or e.a.get('type')=='file' or e.cls('hidden') or 'hidden' in e.a:return 0
 if e.t in ('input','select','textarea','button'):
  n=control(e,x,y,w);add(p,n);return n['absoluteBoundingBox']['height']+7
 if e.t=='label' and e.cls('btn'):
  b=E('button',[('class','btn')]);b.c=[e.text()];add(p,control(b,x,y,w));return 39
 if e.t in ('p','label','h1','h2','h3','li','code','a','span') and not controls(e):
  s=e.text()
  if not s:return 0
  sz=12 if e.cls('panel-sub') or e.cls('panel-note') else 11 if e.cls('title') else 13
  t=text(s,x,y,w,sz,'#30343b' if e.cls('title') else '#5e6570',700 if e.cls('title') or e.cls('panel-sub') else 400);add(p,t);return t['absoluteBoundingBox']['height']+8
 if e.cls('switch'):
  c=controls(e)
  if c:add(p,control(c[0],x,y,34));return 27
  return 0
 cc=[c for c in e.c if isinstance(c,E) and c.t not in SKIP and c.a.get('type')!='file' and not c.cls('hidden')]
 if any(e.cls(k) for k in ('row','btn-grid','btn-grid-3','tpl-actions','text-char-btns')):
  widths=[]
  for c in cc:widths.append(34 if c.cls('switch') else 52 if c.t=='input' and c.cls('op') else 74 if c.t=='input' and c.a.get('type')=='number' else 30 if c.cls('tgl') or c.t=='input' and c.a.get('type')=='color' else None)
  free=max(20,(w-sum(a or 0 for a in widths)-8*(len(cc)-1))/max(1,widths.count(None)));dx=0;hs=[]
  for c,cw in zip(cc,widths):cw=cw or free;hs.append(layout(c,x+dx,y,cw,p));dx+=cw+8
  return max(hs or [0])+3
 yy=y
 for c in cc:yy+=layout(c,x,yy,w,p)
 return yy-y+(8 if e.cls('field') else 0)
sections=[e for e in tree.all() if e.cls('section')]; pp=page('02 · All panel sections');keys=[];colbottom=[0]*5
for i,e in enumerate(sections):
 col=i%5;x=col*340;y=colbottom[col];key='Panel/'+e.a.get('id',str(i));n=frame(key,x,y,288,100,'#fbfbfa');h=layout(e,x+16,y+12,256,n)+24;size(n,h=h);add(n,rect('divider',x,y+h-1,288,1,'#e1e3e6'));component(n,key,{'file':'index.html','selector':'#'+e.a.get('id',''),'dynamicFile':'js/editor.js'});add(pp,n);keys.append(key);colbottom[col]=y+h+48
# Shared application chrome and representative editable chart vectors.
cp=page('03 · App and chart components')
header=frame('App/Header',0,0,1440,52,'#ffffff');add(header,rect('logo',18,14,24,24,'#ef4e23',6),text('Визуализируй свои данные',52,16,600,14,weight=600),rect('language',1300,10,120,32,'#fbfbfa',8,'#d5d8dc'),text('ENG    RUS',1314,18,100,11),rect('border',0,51,1440,1,'#d5d8dc'));component(header,'App/Header',{'file':'index.html','selector':'.header'});add(cp,header)
footer=frame('App/Footer',0,100,1440,30,'#ffffff');add(footer,node('ELLIPSE','status',16,112,6,6,'#37b24d'),text('Готово',30,106,200,11.5,'#646970'),text('datavizru.github.io · MIT',600,106,300,11.5,'#646970'),text('движок: Vega-Lite 5',1270,106,160,11.5,'#646970'));component(footer,'App/Footer',{'file':'index.html','selector':'.footer'});add(cp,footer)
zoom=frame('App/Zoom',0,170,160,36,'#ffffff',cornerRadius=8);add(zoom,text('−',8,177,24,16),text('100%',42,180,46,12),text('+',94,177,24,16),text('⟲',132,177,24,16));component(zoom,'App/Zoom',{'file':'css/editor.css','selector':'.zoom-controls'});add(cp,zoom)
charttypes=[(e.a.get('value'),e.text()) for e in tree.all() if e.t=='option' and e.p.a.get('id')=='chartType'];vals=[120,148,96,172,210,188,165,201,225,192,243,289];names=['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек']
for i,(kind,label) in enumerate(charttypes):
 x=i%4*580;y=280+i//4*620;n=frame('Chart/'+kind,x,y,512,512,'#ffffff');add(n,text('Визуализируй свои данные',x+24,y+14,464,25,'#000000',700),text('Подзаголовок диаграммы',x+24,y+60,464,18,'#000000'))
 px,py,pw,ph=x+56,y+118,426,310
 for j in range(4):add(n,rect('grid',px,py+j*ph/3,pw,1,'#e5e5e5'),text(str(300-j*100),x+23,py+j*ph/3-7,30,10,'#646970'))
 add(n,rect('axis X',px,py+ph,pw,1,'#2b2b29'))
 for j in range(6):add(n,text(names[j*2],px+j*pw/6,py+ph+8,60,10,'#646970'))
 if kind=='heatmap':
  for r in range(4):
   for c in range(12):add(n,rect(f'cell {r},{c}',px+c*pw/12,py+r*ph/4,pw/12-2,ph/4-2,['#440154','#3b528b','#21918c','#5ec962','#fde725'][(r+c)%5]))
 elif kind=='point':
  for j in range(20):add(n,node('ELLIPSE',f'point {j}',px+j*47%410,py+j*73%290,8,8,'#ef4e23'))
 elif kind in ('line','lineStepBefore','lineStepAfter','area'):
  pts=[(56+j*pw/11,118+ph-v/300*ph) for j,v in enumerate(vals)];d=f'M {pts[0][0]} {pts[0][1]}'
  for xx,yy in pts[1:]:d+=(f' H {xx} V {yy}' if kind=='lineStepAfter' else f' V {yy} H {xx}' if kind=='lineStepBefore' else f' L {xx} {yy}')
  add(n,node('VECTOR','series / monthly sample',x,y,512,512,None,strokes=[paint('#ef4e23')],strokeWeight=2,strokeGeometry=[{'path':d,'windingRule':'NONZERO'}]))
  if kind=='area':add(n,node('VECTOR','area fill',x,y,512,512,'#ef4e23',opacity=.45,fillGeometry=[{'path':d+f' L {56+pw} {118+ph} L 56 {118+ph} Z','windingRule':'NONZERO'}]))
 else:
  hor=kind.startswith('barh') or kind=='lollipopH';stack='Stack' in kind
  for j,v in enumerate(vals[:6] if hor else vals):
   length=v/300*(pw if hor else ph);bw=(ph/6 if hor else pw/12)*.4;xx=px if hor else px+j*pw/12+8;yy=py+j*ph/6 if hor else py+ph-length;ww=length if hor else bw;hh=bw if hor else length
   if kind.startswith('lollipop'):add(n,rect('stem',xx,yy,ww if hor else 2,2 if hor else hh,'#ef4e23'),node('ELLIPSE','head',xx+ww-5 if hor else xx-4,yy-4,10,10,'#ef4e23'))
   else:
    for seg in range(3 if stack else 1):
     sw=ww/3 if stack and hor else ww;sh=hh/3 if stack and not hor else hh;add(n,rect(f'mark {j} series {seg}',xx+seg*sw if stack and hor else xx,yy+seg*sh if stack and not hor else yy,sw,sh,['#ef4e23','#4c6ef5','#37b24d'][seg]))
 add(n,text('Месяц',x+220,y+462,100,13,'#000000'),text('Источник: тестовые данные',x+24,y+484,460,12,'#646970'));component(n,'Chart/'+kind,{'file':'js/editor.js','chartType':kind,'note':'Representative editable vectors; exact Vega chart rendering remains in the website.'});add(cp,n)
sp=page('04 · Key screens');left=[k for k in keys if k.startswith('Panel/leftSec-')];right=[k for k in keys if k not in left]
def column(s,kk,x,y,h):
 f=frame('Scrollable panel',x,y,288,h,'#fbfbfa',clipsContent=True);yy=y+6
 for key in kk:n=inst(key,x,yy);add(f,n);yy+=n['absoluteBoundingBox']['height']
 add(s,f)
specs=[('Desktop · Bar','bar',right),('Desktop · Line','line',['Panel/rightSec-shapes','Panel/rightSec-end-markers','Panel/rightSec-value-labels']),('Desktop · Scatter','point',['Panel/pointProjectionsSection','Panel/rightSec-value-labels','Panel/rightSec-shapes']),('Desktop · Heatmap','heatmap',['Panel/rightSec-heatmap','Panel/rightSec-colors','Panel/rightSec-display']),('Typography and axes','bar',['Panel/rightSec-text-styles','Panel/rightSec-axis-x']),('Export and project','bar',['Panel/rightSec-template','Panel/rightSec-display'])]
for i,(name,kind,rkeys) in enumerate(specs):
 x=i%2*1600;y=i//2*1080;s=frame(name,x,y,1440,900,'#e8e8e6',clipsContent=True);add(s,inst('App/Header',x,y),inst('App/Footer',x,y+870),inst('App/Zoom',x+970,y+66),inst('Chart/'+kind,x+464,y+200));column(s,left if i!=5 else ['Panel/leftSec-export','Panel/leftSec-project','Panel/leftSec-data'],x,y+52,818);column(s,rkeys,x+1152,y+52,818);add(sp,s)
mp=page('05 · Mobile');mobile=next(e for e in tree.all() if e.cls('mobile-intro'));mk=[];yy=0
for e in mobile.c:
 if not isinstance(e,E) or e.t=='figure':continue
 key='Mobile/'+e.a.get('class',e.t);n=frame(key,550,yy,342,100,'#fff3ee' if e.cls('mobile-notice') else None,cornerRadius=14 if e.cls('mobile-notice') else 0);sz=34 if e.t=='h2' else 17 if e.cls('mobile-description') else 12 if e.cls('mobile-eyebrow') or e.cls('mobile-credit') else 15;t=text(e.text(),574,yy+16,294,sz,'#b43917' if e.cls('mobile-eyebrow') else '#2b2b29',700 if e.t=='h2' else 400);add(n,t);h=t['absoluteBoundingBox']['height']+32;size(n,h=h);component(n,key,{'file':'index.html','selector':'.'+e.a.get('class',e.t)});add(mp,n);mk.append(key);yy+=h+24
s=frame('Mobile · 390px / introduction',0,0,390,yy+140,'#ffffff',clipsContent=True);add(s,text('Визуализируй свои данные',20,22,220,13,weight=700),text('ENG   RUS',286,22,100,11));yy=100
for key in mk:add(s,inst(key,24,yy));yy+=reg[key]['absoluteBoundingBox']['height']+16
size(s,h=yy+30);add(mp,s)
variables={};mode='mode:default';collection='collection:ui'
for k,v in tokens.items():
 typ='STRING';value=v
 if k in colors:typ='COLOR';value={**rgb(v),'a':1}
 elif re.fullmatch(r'[\d.]+px',v):typ='FLOAT';value=float(v[:-2])
 vid='var:'+k;variables[vid]=dict(id=vid,name=k[2:],key=vid,variableCollectionId=collection,resolvedType=typ,valuesByMode={mode:value},scopes=['ALL_SCOPES'],hiddenFromPublishing=False,description='css/editor.css :root '+k)
meta={'variables':variables,'variableCollections':{collection:dict(id=collection,name='Editor UI',key=collection,defaultModeId=mode,modes=[dict(modeId=mode,name='Default')],variableIds=list(variables),hiddenFromPublishing=False)}}
def fix(n,parent=None):
 b=n.get('absoluteBoundingBox')
 if b:
  pb=(parent or {}).get('absoluteBoundingBox',dict(x=0,y=0));n['relativeTransform']=[[1,0,b['x']-pb['x']],[0,1,b['y']-pb['y']]]
 for c in n.get('children',[]):fix(c,n)
for p in pages:fix(p)
doc=dict(name='Visualize Your Data · UI design system',document=dict(id='0:0',type='DOCUMENT',name='Document',children=pages),components=metadata,styles={},schemaVersion=0,meta=meta)
(OUT/'dataviz-ui.figma.json').write_text(json.dumps(doc,ensure_ascii=False,separators=(',',':')))
hashes={f:hashlib.sha256((ROOT/f).read_bytes()).hexdigest() for f in ('index.html','css/editor.css','js/editor.js')}
(OUT/'source-map.json').write_text(json.dumps(dict(version=1,sourceHashes=hashes,tokens=tokens,nodes=source),ensure_ascii=False,indent=2))
(OUT/'baseline.json').write_text(json.dumps(doc,ensure_ascii=False,separators=(',',':')))
print(json.dumps(dict(pages=len(pages),components=len(reg),sections=len(sections),controls=sum('tag' in x for x in source.values()),nodes=seq,sizeBytes=(OUT/'dataviz-ui.figma.json').stat().st_size)))
