#!/usr/bin/env python3
"""Import localized game stat facts from PoE2DB's paired 1.0 exports.
Run only when refreshing locale, not during deployment; exact EN comparison
with official export is required before accepting Korean data.
Arguments: English JSON, Korean JSON.
"""
import json,sys,pathlib,re,hashlib,collections
ROOT=pathlib.Path(__file__).resolve().parent.parent
eng,kor=[json.load(open(f)) for f in sys.argv[1:3]]
tree=json.load(open(ROOT/'dist/tree.json'))
def clean(s):return re.sub(r'<[^>]+>','',re.sub(r'\[([^\]|]+)\|([^\]]+)\]',r'\2',str(s))).replace('[','').replace(']','')
records=collections.defaultdict(list)
for src,dst in [('nodes','nodes'),('skillOverrides','overrides')]:
 for i,n in tree[dst].items():
  a,b=eng[src][i],kor[src][i]
  assert a['id']==b['id']
  assert n['name']==clean(a.get('name') or ''),(i,n['name'],a['name'])
  assert n['stats']==[clean(s) for s in a.get('stats',[])],i
  assert len(a.get('stats',[]))==len(b.get('stats',[])),i
  av,bv=a.get('variantEffects',[]),b.get('variantEffects',[])
  assert [x['effect'] for x in av]==[x['effect'] for x in bv],i
  assert n.get('variants',[])==[{'id':x['effect'],'stats':[clean(s) for s in x['stats']]} for x in av],i
  row=[clean(b['name']),[clean(s) for s in b.get('stats',[])]]
  if bv:row.append({str(v['effect']):[clean(s) for s in v['stats']] for v in bv})
  records[json.dumps(row,ensure_ascii=False,separators=(',',':'))].append(('n' if dst=='nodes' else 'o')+i)
loc=ROOT/'locales';loc.mkdir(exist_ok=True)
for f in loc.glob('ko-*.json'):f.unlink()
chunks=[];chunk=[];size=0
for row,ids in records.items():
 value=[ids,*json.loads(row)]
 b=len(json.dumps(value,ensure_ascii=False,separators=(',',':')).encode())
 if size+b>35000 and chunk:chunks.append(chunk);chunk=[];size=0
 chunk.append(value);size+=b
if chunk:chunks.append(chunk)
for j,chunk in enumerate(chunks):
 (loc/f'ko-{j:02}.json').write_text(json.dumps(chunk,ensure_ascii=False,separators=(',',':'))+'\n')
asc={a['id']:a['name'] for c in kor['classes'] for a in c.get('ascendancies',[]) if a.get('name')}
meta={'version':tree['version'],'officialCommit':tree['commit'],'source':'https://poe2db.tw/kr/passive-skill-tree/','pairedSource':'https://poe2db.tw/us/passive-skill-tree/','files':[f'ko-{j:02}.json' for j in range(len(chunks))],'asc':{a['id']:asc[a['id']] for c in tree['classes'] for a in c['asc']},'count':sum(len(ids) for ids in records.values()),'englishSha256':hashlib.sha256(pathlib.Path(sys.argv[1]).read_bytes()).hexdigest(),'koreanSha256':hashlib.sha256(pathlib.Path(sys.argv[2]).read_bytes()).hexdigest()}
(loc/'metadata.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
print('Localized',meta['count'],'records',len(chunks),'chunks',len(records),'unique rows')
