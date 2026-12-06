"""Create explicit, credential-free review and source packages from this checkout."""
from pathlib import Path
import zipfile
import json

root=Path(__file__).resolve().parents[1]
out=root/'release'
out.mkdir(exist_ok=True)
html=(root/'MadeGlobal_Demo.html').read_text().replace('const REVIEW_BUILD=false;','const REVIEW_BUILD=true;')
assert 'const REVIEW_BUILD=true;' in html
(out/'Kanshan_Chuhai_Demo.html').write_text(html)
# Self-contained review build for GitHub Pages.
pages=root/'docs'
pages.mkdir(exist_ok=True)
(pages/'index.html').write_text(html)
(pages/'.nojekyll').touch()
with zipfile.ZipFile(out/'Kanshan_Chuhai_Demo.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.write(out/'Kanshan_Chuhai_Demo.html','Kanshan_Chuhai_Demo.html')
    for p in sorted((root/'submission').glob('*.md')): z.write(p,p.name)
    z.write(root/'demo/case.json','case.json')
    z.write(root/'THIRD_PARTY_NOTICES.md','THIRD_PARTY_NOTICES.md')
# Whitelist source paths; never include .env, hosting metadata, personal state or git.
paths=[root/p for p in ['package.json','.gitignore','README.md','QA.md','THIRD_PARTY_NOTICES.md','IMAGE_API_SETUP.md','build.py','.env.example','app-core.js','vision-worker.js','features-submission.js','dist/index.html','dist/style.css','scripts/dev-server.mjs','scripts/package-submission.py']]
paths+=list(root.glob('features-v*.js'))
for directory,pattern in [('worker','*.js'),('tests','*.mjs'),('demo','*.json'),('submission','*.md'),('dist/assets','*.png')]:
    paths+=list((root/directory).glob(pattern))
with zipfile.ZipFile(out/'Kanshan_Chuhai_Source.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted(set(paths)): z.write(p,'Kanshan_Chuhai_Source/'+str(p.relative_to(root)))
manifest={'product':'看山出海','release':'submission-2026-12-07','reviewURL':'https://iivansjcc.github.io/kanshan-chuhai/','recording':json.loads((root/'demo/case.json').read_text())['id'],'imageGenerationIncluded':False,'files':[{'name':p.name,'bytes':p.stat().st_size} for p in sorted(out.glob('*')) if p.suffix in ['.html','.zip']]}
(out/'release-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print(json.dumps(manifest,ensure_ascii=False))
