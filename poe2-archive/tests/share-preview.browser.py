"""Optional browser regression: npm run build, pip install playwright, playwright install chromium, then python tests/share-preview.browser.py. CHROMIUM_PATH can point to an installed Chromium."""
from playwright.sync_api import sync_playwright
import json, base64, pathlib, threading, http.server, functools, os
root=pathlib.Path(__file__).resolve().parents[1]/'dist'
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
host=f'http://127.0.0.1:{server.server_port}/'
key='wraeclast-passive-1.0.1-v1'
presets=json.loads((root/'presets.json').read_text())['generated']
recipe=next(x for x in presets if x['cls']=='Warrior')
a,bb=[s['plan'] for s in recipe['stages'][:2]]
witch=next(x for x in presets if x['cls']=='Witch')
c,d=[s['plan'] for s in witch['stages'][:2]]
def url(plan):
 return host+'#plan='+base64.urlsafe_b64encode(json.dumps(plan,separators=(',',':')).encode()).decode().rstrip('=')
init={'drafts':{'Warrior':a,'Witch':c},'active':'Warrior','vault':[{'id':'original','name':'Original','plan':a}],'quick':True}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for mobile in [False,True]:
  ctx=b.new_context(viewport={'width':390 if mobile else 1440,'height':844 if mobile else 900},is_mobile=mobile,has_touch=mobile)
  pg=ctx.new_page()
  pg.on('pageerror',lambda err: print('PAGE ERROR',err,flush=True))
  pg.on('dialog',lambda dialog: dialog.accept())
  def ready(): pg.wait_for_selector('[data-class="Warrior"]',timeout=60000)
  def read(): return pg.evaluate('k=>JSON.parse(localStorage.getItem(k))',key)
  def action(sel): 
   el=pg.locator(sel).first
   (el.tap if mobile else el.click)()
  def expect_preview():
   pg.locator('#preview-banner').wait_for(state='visible')
   assert '공유 빌드' in pg.locator('#preview-banner').inner_text()
  pg.goto(host);ready()
  pg.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[key,init]);pg.reload();ready()
  pg.goto(url(bb));expect_preview()
  assert read()==init, 'hash navigation overwrote'
  pg.reload();ready();expect_preview();assert read()==init,'direct reload overwrote'
  action('#preview-banner [data-save-preview]');x=read()
  assert x['drafts']==init['drafts'] and x['active']=='Warrior' and x['vault'][0]['plan']==bb
  action('#preview-banner [data-exit-preview]')
  assert pg.locator('#preview-banner').is_hidden() and '#' not in pg.url
  assert read()['drafts']==init['drafts'] and read()['active']=='Warrior'
  pg.goto(url(d));expect_preview();assert read()['drafts']==init['drafts'] and read()['active']=='Warrior'
  action('#preview-banner [data-exit-preview]');assert pg.locator('[data-class="Warrior"]').get_attribute('aria-pressed')=='true'
  pg.goto(url(d));expect_preview();action('#preview-banner [data-apply-preview]')
  assert read()['drafts']=={'Warrior':a,'Witch':d} and read()['active']=='Witch'
  action('#undo');assert read()['drafts']['Witch']==c and read()['drafts']['Warrior']==a
  # Shared-to-recommendation preview must also protect both drafts.
  action('[data-class="Warrior"]');pg.goto(url(d));expect_preview()
  action('[data-preview-stage="early"]');assert read()['drafts']==init['drafts']
  action('#preview-banner [data-exit-preview]');assert pg.locator('[data-class="Warrior"]').get_attribute('aria-pressed')=='true'
  # Invalid incoming link doesn't clobber the existing draft.
  pg.goto(host+'#plan=notvalid');pg.reload();ready();assert read()['drafts']==init['drafts']
  # Normal recommendation still works.
  action('[data-preview-stage="mid"]');assert pg.locator('#preview-banner').is_visible() and read()['drafts']==init['drafts']
  action('#preview-banner [data-apply-preview]');assert read()['drafts']['Warrior']==bb
  action('#undo');assert read()['drafts']['Warrior']==a
  print('PASS', 'mobile' if mobile else 'desktop',flush=True)
  ctx.close()
 b.close()
server.shutdown()
