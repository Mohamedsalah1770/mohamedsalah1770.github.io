import json,re,sys
sys.path.insert(0,'/workspace/dc')
from patch_code import apply as patch_code
rev=int(json.load(open('rules-out.json'))['rev'])
h=open('v-index.html',encoding='utf-8').read()
m=re.search(r'window\.__DOSE_DATA__\s*=\s*(\{[\s\S]*?\});\s*\n',h)
data=json.loads(m.group(1))
new=json.load(open('rules-out.json',encoding='utf-8'))
data['rules']=new['rules']; data['build']='v2.08'
blob=json.dumps(data,ensure_ascii=False,separators=(',',':'))
out=h[:m.start(1)]+blob+h[m.end(1):]
out=out.replace('<span class="vchip">v2.07</span>','<span class="vchip">v2.08</span>')
out=out.replace("var BUILT = 'v2.07';","var BUILT = 'v2.08';")
out=out.replace("<b>DoseCalc v2.07</b> · built <bdi>2026-12-26</bdi>","<b>DoseCalc v2.08</b> · built <bdi>2026-12-27</bdi>")
out=patch_code(out)
open('index-final.html','w',encoding='utf-8').write(out)
m2=re.search(r'window\.__DOSE_DATA__\s*=\s*(\{[\s\S]*?\});\s*\n',out)
json.dump(json.loads(m2.group(1)),open('data-final.json','w',encoding='utf-8'),ensure_ascii=False)
print('built rev',rev,'| v2.07 left:',out.count('v2.07'),'| size',len(out))
