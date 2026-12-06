"""Build a self-contained browser demo without external dependencies."""
from pathlib import Path
import base64
import json

root = Path(__file__).resolve().parent
dist = root / 'dist'
javascript = 'const REVIEW_BUILD=false;\n' + (root / 'app-core.js').read_text() + '\n' + (root / 'features-v2.js').read_text() + '\n' + (root / 'features-v3.js').read_text() + '\n' + (root / 'features-v5.js').read_text() + '\nconst RECORDED_CASE=' + json.dumps(json.loads((root / 'demo/case.json').read_text()),ensure_ascii=False) + ';\n' + (root / 'features-v6.js').read_text() + '\nconst VISION_WORKER_SOURCE=' + json.dumps((root / 'vision-worker.js').read_text()) + ';\n' + (root / 'features-v7.js').read_text() + '\n' + (root / 'features-v8.js').read_text() + '\n' + (root / 'features-submission.js').read_text() + '\nawait initDB();\n'
(dist / 'app.js').write_text(javascript)
html = (dist / 'index.html').read_text()
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>' + (dist / 'style.css').read_text() + '</style>')
for name in ['bottle.png', 'workspace.png', 'city.png']:
    data = base64.b64encode((dist / 'assets' / name).read_bytes()).decode()
    javascript = javascript.replace('assets/' + name, 'data:image/png;base64,' + data)
html = html.replace('<script type="module" src="app.js"></script>', '<script type="module">' + javascript + '</script>')
out = root / 'MadeGlobal_Demo.html'
out.write_text(html)
print(f'Built {out.name}: {out.stat().st_size} bytes')

# Worker embeds the same self-contained document. Secrets are runtime-only.
import json
server = dist / 'server'
server.mkdir(exist_ok=True)
api = ((root / 'worker/image-api.js').read_text() + '\n' + (root / 'worker/api.js').read_text().replace("import {createImageAPI} from './image-api.js';", '')).replace('export function ', 'function ').replace('export default createAPI();', 'const handleAPI=createAPI();')
(server / 'index.js').write_text(api + '\nconst PAGE=' + json.dumps(html, ensure_ascii=False) + ';\nexport default {async fetch(request,env){const result=await handleAPI(request,env);if(result)return result;const u=new URL(request.url);if(!["/","/index.html","/demo","/demo/"].includes(u.pathname))return new Response("Not found",{status:404});return new Response(PAGE,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-cache","X-Content-Type-Options":"nosniff"}})}};')
