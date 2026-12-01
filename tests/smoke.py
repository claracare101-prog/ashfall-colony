from pathlib import Path
import json, mimetypes, sys, base64
from urllib.parse import urlsplit, unquote
# Run from the requested Patchright venv. Its Firefox evaluation driver is Chromium-only;
# use the already installed Playwright driver for the cached Firefox executable.
from patchright.sync_api import sync_playwright as patchright_sync_playwright
sys.path.insert(0, '/home/hatch/workspace/browser-test/venv/lib/python3.12/site-packages')
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
results = []
def check(name, truth, detail=None):
 assert truth, f'{name}: {detail}'
 results.append({'test':name,'pass':True,'detail':detail})
 print('PASS',name,detail or '',flush=True)
with sync_playwright() as p:
 browser=p.firefox.launch(headless=True, executable_path='/home/hatch/.cache/ms-playwright/firefox-1572/firefox/firefox',timeout=20000)
 page=browser.new_page(viewport={'width':1280,'height':800}, device_scale_factor=1)
 errors=[]; requests=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
 def route_file(route):
  url=urlsplit(route.request.url); requests.append(route.request.url)
  assert url.hostname=='ashfall.local', 'Unexpected network request'
  path=(ROOT/'game'/(unquote(url.path).lstrip('/') or 'index.html')).resolve()
  assert path.is_relative_to(ROOT/'game')
  if not path.is_file(): route.fulfill(status=404,body='Not found'); return
  mime='text/javascript' if path.suffix=='.js' else mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
  route.fulfill(status=200,body=path.read_bytes(),content_type=mime)
 page.route('**/*',route_file)
 page.goto('http://ashfall.local/?seed=1&mute=1',wait_until='load',timeout=20000)
 check('boots',page.evaluate("document.documentElement.dataset.ready === 'true' && !!window.__ashfall"))
 t0=page.evaluate('__ashfall.state.time'); x0=page.evaluate('__ashfall.state.player.x')
 page.keyboard.down('d');page.wait_for_timeout(700);page.keyboard.up('d');page.wait_for_timeout(100)
 x1=page.evaluate('__ashfall.state.player.x');t1=page.evaluate('__ashfall.state.time')
 check('keyboard moves player and timer advances',x1>x0+20 and t1>t0,{'before':x0,'after':x1,'seconds':t1-t0})
 page.keyboard.press('p');page.wait_for_timeout(100)
 check('pause key',page.evaluate('__ashfall.state.paused'))
 paused=page.evaluate('__ashfall.state.time');page.wait_for_timeout(300)
 check('pause freezes simulation',page.evaluate('__ashfall.state.time')==paused)
 page.keyboard.press('p');page.wait_for_timeout(100)
 check('pause resumes',not page.evaluate('__ashfall.state.paused'))
 page.evaluate('__ashfall.reset();__ashfall.advance(0.48,["a"]);')
 before=page.evaluate('__ashfall.state.inventory.wood')
 page.keyboard.down('e');page.wait_for_timeout(950);page.keyboard.up('e');page.wait_for_timeout(100)
 check('keyboard gather adds resource',page.evaluate('__ashfall.state.inventory.wood')>before)
 data=page.evaluate('''() => {
  __ashfall.reset();
  __ashfall.advance(.48,['a']);
  __ashfall.advance(7.1,['e']);
  const wood=__ashfall.state.inventory.wood;
  __ashfall.advance(.02,[],['1']);
  __ashfall.advance(.02,[],['enter']);
  return {wood,built:__ashfall.state.built,structures:__ashfall.state.structures.length,after:__ashfall.state.inventory.wood};
 }''')
 check('build controls place a palisade and spend resources',data['structures']==1 and data['built']==1 and data['after']==data['wood']-6,data)
 data=page.evaluate('''() => {
  __ashfall.advance(1.8,['d']); __ashfall.advance(2.2,['e']);
  const s=__ashfall.state;
  const before=s.inventory.ember;
  __ashfall.advance(.02,[],['2']);__ashfall.advance(.02,[],['enter']);
  return {before,after:s.inventory.ember,structures:s.structures.map(o=>o.kind),fuel:s.structures.find(o=>o.kind==='furnace')?.fuel};
 }''')
 check('gather crystals and build furnace', 'furnace' in data['structures'] and data['after']==data['before']-4,data)
 data=page.evaluate('''() => {
  const s=__ashfall.state;const before=s.player.hunger;const food=s.inventory.food;
  __ashfall.advance(.02,[],['f']);return {before,after:s.player.hunger,food:s.inventory.food,oldFood:food};
 }''')
 check('eating restores hunger',data['after']>data['before'] and data['food']==data['oldFood']-1,data)
 page.evaluate('__ashfall.advance(76 - __ashfall.state.time)')
 check('night spawns wolves',page.evaluate('__ashfall.state.night && __ashfall.state.wolves.length >= 3'))
 data=page.evaluate('''() => {
  const s=__ashfall.state; const before=s.player.warmth;
  __ashfall.advance(1);return {before,after:s.player.warmth,near:s.nearFire};
 }''')
 check('fire restores warmth',data['near'] and data['after']>=data['before'],data)
 page.evaluate('__ashfall.reset();__ashfall.advance(300)')
 check('game over reachable under normal survival rules',page.evaluate('__ashfall.state.over && __ashfall.state.player.health===0'))
 page.wait_for_timeout(100)
 check('game over reports days and score', 'days survived' in page.locator('#status').text_content().lower() and 'score' in page.locator('#status').text_content().lower())
 # Render the game-over screen for review without adding a fifth submitted screenshot.
 image=page.evaluate("document.getElementById('game').toDataURL('image/jpeg',0.85).split(',')[1]")
 Path('/tmp/ashfall-gameover.jpg').write_bytes(base64.b64decode(image))
 page.keyboard.press('Enter');page.wait_for_timeout(200)
 check('restart key resets survival',page.evaluate('!__ashfall.state.over && __ashfall.state.player.health>99 && __ashfall.state.day===1'))
 page.keyboard.press('m');page.wait_for_timeout(100)
 check('audio toggle works from muted mode',page.evaluate('!__ashfall.state.audio.muted') and not errors)
 deterministic=page.evaluate('''() => {
  function run() {
   __ashfall.reset();__ashfall.advance(.5,['a']);__ashfall.advance(4,['e']);
   __ashfall.advance(1.9,['d']);__ashfall.advance(2,['e']);
   const s=__ashfall.state;return JSON.stringify({time:s.time,player:s.player,inventory:s.inventory,resources:s.resources,score:s.score,sparks:s.sparks});
  }
  return run()===run();
 }''')
 check('same seed and inputs reproduce identical state',deterministic)
 check('no browser console or page errors',not errors,errors)
 check('all file requests stayed inside local game',all(urlsplit(u).hostname=='ashfall.local' for u in requests),len(requests))
 Path('/tmp/ashfall-smoke-results.json').write_text(json.dumps(results,indent=2))
 print('ALL',len(results),'CHECKS PASSED',flush=True)
 browser.close()
