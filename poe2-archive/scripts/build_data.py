#!/usr/bin/env python3
"""Reproducible GGG official passive export; no third-party scraping or guessed stats."""
import json, os, pathlib, hashlib, subprocess, concurrent.futures, shutil
from PIL import Image
ROOT=pathlib.Path(__file__).resolve().parent.parent
SHA='1a72b08b75823aae3110523a81f164a99511e7e7'
VERSION='1.0.1'
BASE='https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/'+SHA+'/'
CACHE=pathlib.Path(os.environ.get('POE_SOURCE_CACHE',str(ROOT/'.source-cache')))
CACHE.mkdir(parents=True,exist_ok=True)
DIST=ROOT/'dist';ASSETS=DIST/'assets';ASSETS.mkdir(parents=True,exist_ok=True)
names=['warrior','witch','ranger','duelist','shadow','sorceress','huntress','mercenary','monk','druid']
files=['data.json']+['assets/'+name for name in ['skills.json','skills.webp','skills-disabled.json','skills-disabled.webp','frame.json','frame.webp']]+['assets/background-'+n+ext for n in names for ext in ['.json','.webp']]
def fetch(name):
 p=CACHE/name;p.parent.mkdir(parents=True,exist_ok=True)
 if not p.exists():
  temp=p.with_suffix(p.suffix+'.part')
  subprocess.run(['curl','-fLsS','--retry','2','--max-time','60',BASE+name,'-o',str(temp)],check=True)
  temp.replace(p)
 return p
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as e:list(e.map(fetch,files))
assert hashlib.sha256((CACHE/'data.json').read_bytes()).hexdigest()=='568b170cc9eccdefd9a83aef051d8e047eafca1badd6016e0e77e22a839e4e9b','Unexpected official source bytes'
raw=json.load(open(CACHE/'data.json')); rawnodes=raw['nodes']; overrides=raw['skillOverrides']; indexes={}; nodes={};class_rows=[]
def clean(text):
 # Preserve exact source terminology, only display markup.
 import re
 return re.sub(r'<[^>]+>','',re.sub(r'\[([^\]|]+)\|([^\]]+)\]',r'\2',str(text))).replace('[','').replace(']','')
def rec(n):
 d={'name':clean(n.get('name') or ''),'stats':[clean(s) for s in n.get('stats',[])],'icon':n.get('icon','')}
 if n.get('grantedSkill'):d['skill']=n['grantedSkill']
 if n.get('isGenericAttribute'):d['attribute']=True
 if n.get('variantEffects'):d['variants']=[{'id':int(x['effect']),'stats':[clean(s) for s in x['stats']]} for x in n['variantEffects']]
 if n.get('recipe'):d['recipe']=n['recipe']
 return d
roots={i:n for i,n in rawnodes.items() if n.get('classStartIndex')}
ascroots={n['ascendancyId']:int(i) for i,n in rawnodes.items() if n.get('isAscendancyStart') and n.get('name')}
ko={'Warrior':'워리어','Witch':'위치','Ranger':'레인저','Duelist':'듀얼리스트','Shadow':'쉐도우','Sorceress':'소서리스','Huntress':'헌트리스','Mercenary':'머서너리','Monk':'몽크','Druid':'드루이드'}
allowedasc=set()
for idx,c in enumerate(raw['classes']):
 if not c.get('ascendancies'):continue
 start=next(int(i) for i,n in roots.items() if idx in n['classStartIndex'])
 asc=[]
 for ai,a in enumerate(c['ascendancies']):
  if not a.get('name'):continue
  aid=a['id'];baseid=aid if aid in ascroots else aid.rstrip('b')
  if baseid not in ascroots:continue
  allowedasc.add(baseid)
  aov=a.get('overridePairs') or {}
  asc.append({'id':aid,'tree':baseid,'name':a['name'],'start':ascroots[baseid],'overrides':aov,'art':None})
 class_rows.append({'id':c['name'],'ko':ko[c['name']],'start':start,'base':[c['base_str'],c['base_dex'],c['base_int']],'overrides':c.get('overridePairs') or {},'asc':asc,'art':'class-'+c['name'].lower()+'.webp'})
for i,n in rawnodes.items():
 if i=='root' or not n.get('id') or not n.get('name'):continue
 a=n.get('ascendancyId')
 if a and a not in allowedasc:continue
 d=rec(n);d['passiveId']=n['id'];d['x']=round(n['x'],2);d['y']=round(n['y'],2);d['group']=n['group']
 if a:d['asc']=a
 kind='start' if n.get('classStartIndex') else 'ascStart' if n.get('isAscendancyStart') else 'mastery' if n.get('isMastery') else 'quest' if n.get('isFree') and not a else 'blighted' if n.get('isBlighted') else 'choice' if n.get('isMultipleChoiceOption') else 'keystone' if n.get('isKeystone') else 'socket' if n.get('isJewelSocket') else 'notable' if n.get('isNotable') else 'normal'
 d['kind']=kind
 if n.get('isFree') or kind=='choice':d['free']=True
 if n.get('unlockConstraint'):d['unlock']=n['unlockConstraint']
 if n.get('multipleChoiceParent'):d['parent']=n['multipleChoiceParent']
 if n.get('isMultipleChoice'):d['choiceParent']=True
 if n.get('grantedPassivePoints'):d['grant']=n['grantedPassivePoints']
 if n.get('weaponPassivePointsGranted') or n.get('passivePointsGranted'):d['weaponOnly']=True
 nodes[i]=d
# Build a de-duplicated undirected graph from official endpoints, keeping arc centre if exported.
edges={}
for i,n in rawnodes.items():
 if i not in nodes:continue
 for t in n.get('out',[])+n.get('in',[]):
  if t in nodes and i!=t:
   key=tuple(sorted((int(i),int(t))))
   edges.setdefault(key,[*key])
 for c in n.get('connections',[]):
  if c['to'] in nodes and c['to']!=i and 'orbitX' in c and 'orbitY' in c:
   key=tuple(sorted((int(i),int(c['to']))))
   edges[key]=[*key,round(c['orbitX'],2),round(c['orbitY'],2)]
# Only need class/asc-specific overrides plus three generic travel attributes.
ov_ids={str(v) for c in class_rows for v in c['overrides'].values()}|{str(v) for c in class_rows for a in c['asc'] for v in a['overrides'].values()}
ov={i:rec(overrides[i]) for i in ov_ids if i in overrides}
assert len(ov)==len(ov_ids),(len(ov),len(ov_ids))
# Korean game localization, captured from the paired public English/Korean game
# exports after exact 1.0.1 English name/stat comparison against GGG.
locale=json.loads((ROOT/'locales/metadata.json').read_text())
assert locale['version']==VERSION and locale['officialCommit']==SHA
localized={}
for f in locale['files']:
 for ids,name,stats,*variants in json.loads((ROOT/'locales'/f).read_text()):
  for i in ids:
   assert i not in localized,i
   localized[i]=(name,stats,variants[0] if variants else {})
assert len(localized)==locale['count']==len(nodes)+len(ov)
for prefix,rows in [('n',nodes),('o',ov)]:
 for i,n in rows.items():
  name,stats,variants=localized[prefix+i]
  assert len(stats)==len(n['stats']),i
  n['koName']=name;n['koStats']=stats
  for v in n.get('variants',[]):
   v['koStats']=variants[str(v['id'])]
   assert len(v['koStats'])==len(v['stats']),i
for c in class_rows:
 for a in c['asc']:a['ko']=locale['asc'][a['id']]
# Crop official class art (class0), no generated character substitutes.
# Ascendancy art sheets use indices from the original classes array even for unimplemented choices.
for c in class_rows:
 original=next(x for x in raw['classes'] if x['name']==c['id']);name=c['id'].lower(); info=json.load(open(CACHE/('assets/background-'+name+'.json')))['frames']
 im=Image.open(CACHE/('assets/background-'+name+'.webp')).convert('RGBA')
 def crop(index,out,size):
  matches=[v['frame'] for k,v in info.items() if k.endswith(':Class'+str(index))]
  if not matches:return False
  f=matches[0];a=im.crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h']));a.thumbnail((size,size));a.save(ASSETS/out,'WEBP',quality=82,method=4);return True
 assert crop(0,c['art'],152)
 for a in c['asc']:
  idx=next(i for i,x in enumerate(original['ascendancies']) if x['id']==a['id'])+1
  out='asc-'+a['id'].lower()+'.webp'
  if crop(idx,out,220):a['art']=out
# Real official icons/frame atlases, browser maintains exact sprite references.
for f in ['skills.webp','skills-disabled.webp','frame.webp']:shutil.copy(CACHE/('assets/'+f),ASSETS/f)
def frames(f):
 return {k:[v['frame'][x] for x in ['x','y','w','h']] for k,v in json.load(open(CACHE/('assets/'+f)))['frames'].items()}
def bounds(nodes):
 x=[n['x'] for n in nodes];y=[n['y'] for n in nodes];return [min(x),min(y),max(x),max(y)]
main=[n for n in nodes.values() if not n.get('asc') and n['kind'] not in ('quest','blighted')]
tree={'version':VERSION,'commit':SHA,'locale':{'language':'ko','source':locale['source'],'count':locale['count']},'source':'https://github.com/grindinggear/poe2-skilltree-export/tree/'+SHA,'classes':class_rows,'nodes':nodes,'edges':list(edges.values()),'overrides':ov,'bounds':bounds(main),'icons':frames('skills.json'),'disabledIcons':frames('skills-disabled.json'),'frames':frames('frame.json')}
assert len({n['passiveId'] for n in nodes.values()})==len(nodes)
assert len(class_rows)==10 and sum(len(c['asc']) for c in class_rows)==27
assert all(str(c['start']) in nodes for c in class_rows)
assert all(str(a['start']) in nodes for c in class_rows for a in c['asc'])
(DIST/'tree.json').write_text(json.dumps(tree,ensure_ascii=False,separators=(',',':')))
for p in ROOT.glob('src/*'):
 if p.is_file():shutil.copy(p,DIST/p.name)
print('POE2 version',VERSION,'classes',len(class_rows),'ascendancies',sum(len(c['asc']) for c in class_rows),'nodes',len(nodes),'links',len(edges),'data bytes',(DIST/'tree.json').stat().st_size)
print('SHA256 official export',hashlib.sha256((CACHE/'data.json').read_bytes()).hexdigest())
