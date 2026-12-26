# -*- coding: utf-8 -*-
"""Merge rev-53 additions into rules.json."""
import json, re, sys

D = json.load(open('/workspace/dc/data.json', encoding='utf-8'))
RULES = D['rules']
PATCH = json.load(open('/tmp/patch.json', encoding='utf-8'))
for f in ('/tmp/patch2.json', '/tmp/patch3.json'):
    for k, v in json.load(open(f, encoding='utf-8')).items():
        PATCH.setdefault(k, v)
sys.path.insert(0, '/workspace/dc')
from new_rules import NEW_RULES, ALIAS_PATCH
from bands import renal_bands, hepatic_bands

bykey = {r['key']: r for r in RULES}
lower = {r['key'].lower(): r for r in RULES}

ALIAS_PATCH['Tiotropium'] = ['Tiotropium / puff', 'tiotropium / puff', 'tiotropium bromide / puff']
ALIAS_PATCH['clonidine'] = ['Clonidine HCl', 'clonidine hcl', 'Clonidine hydrochloride']

# 1) alias patches
alias_added = 0
for k, extra in ALIAS_PATCH.items():
    r = bykey.get(k) or lower.get(k.lower())
    if not r:
        print('MISSING rule for alias patch:', k)
        continue
    al = r.setdefault('aliases', [])
    have = {a.lower() for a in al}
    for a in extra:
        if a.lower() not in have:
            al.append(a)
            have.add(a.lower())
            alias_added += 1

# 2) new rules
existing = {k.lower() for k in bykey}
added = 0
for r in NEW_RULES:
    if r['key'].lower() in existing:
        print('SKIP duplicate new rule:', r['key'])
        continue
    RULES.append(r)
    added += 1


def infer_action(text):
    t = text.lower()
    if re.search(r'\bavoid\b', t):
        return 'avoid'
    if re.search(r'no dose adjust|no adjustment|dose adjustment is not|not required|no change|no information', t):
        return 'no-change'
    if re.search(r'\d', text) and any(w in t for w in ('reduce', 'reduc', 'maximum', 'max.', 'adjust', 'decrease', 'less than', 'limit')):
        return 'adjust'
    return 'no-change'


# 3) renal / hepatic from the BNF patch
ren_added = hep_added = 0
for r in RULES:
    src = (r.get('source') or {})
    url = src.get('url') or ''
    p = PATCH.get(url)
    if not p:
        continue
    if '+' in r['key'] and 'co-amoxiclav' not in url:
        continue
    name = src.get('name') or r['key']
    if not (r.get('renal') or {}).get('bands') and p.get('renal'):
        txt = p['renal'].strip()
        r['renal'] = {'source': {'name': name + ', renal impairment', 'url': url, 'quote': txt},
                      'bands': renal_bands(txt, name)}
        ren_added += 1
    if not (r.get('hepatic') or {}).get('bands') and p.get('hepatic'):
        txt = p['hepatic'].strip()
        r['hepatic'] = {'source': {'name': name + ', hepatic impairment', 'url': url, 'quote': txt},
                        'bands': hepatic_bands(txt)}
        hep_added += 1

# 3a) unit fixes found by the pharmacy error-review (2026-12-27), applied on top of rev 59
UNIT_FIX = [
    # (rule key, band index, field, old, new)
    ('amlodipine', 0, 'maxDaily', 10, 10000),          # note says maximum 10 mg = 10000 micrograms
    ('nitrofurantoin', 0, 'maxSingle', 50, 50000),     # note says max. per dose 50 mg
    ('Bromhexine HCl + Guaifenesin + Terbutaline sulphate + Menthol', 0, 'maxSingle', 2.5, 2500),  # 2.5 mg
    ('Xylometazoline', 1, 'maxDaily', 3, 9),           # 2-3 drops 2-3 times a day = max 9 drops
    ('Diclofenac sodium', 1, 'mgMax', 150, 75),
    ('Diclofenac sodium', 1, 'perDay', 3, 2),
    ('Diclofenac potassium', 2, 'mgMax', 150, 75),
    ('Diclofenac potassium', 2, 'perDay', 3, 2),
    ('Diclofenac sodium PR', 0, 'mgMax', 150, 75),
    ('Diclofenac sodium PR', 0, 'perDay', 3, 2),
    ('Diclofenac diethylamine', 0, 'mgMax', 150, 75),
    ('Diclofenac diethylamine', 0, 'perDay', 3, 2),
    ('Methocarbamol + Diclofenac potassium', 1, 'mgMax', 150, 75),
    ('Methocarbamol + Diclofenac potassium', 1, 'perDay', 3, 2),
]
unit_fixed = []
for k, i, f, old, new in UNIT_FIX:
    for r in RULES:
        if r['key'].lower() != k.lower():
            continue
        b = (r.get('bands') or [])[i]
        if b.get(f) == old:
            b[f] = new
            unit_fixed.append((k, i, f, old, new))
        else:
            print('UNIT FIX SKIPPED (value differs):', k, i, f, b.get(f), 'expected', old)
print('unit fixes applied:', len(unit_fixed))

# 3b) targeted hepatic fixes for the 8 psych rules flagged on 2026-12-27 (note text decides the action)
HEP_FIX = {
    'trazodone':   ('no-change', None),   # BNF: caution, particularly severe - no dose change given
    'sertraline':  ('no-change', 'avoid'),# caution; avoid in severe (C)
    'cariprazine': ('no-change', 'avoid'),# avoid in severe (C)
    'vortioxetine':('no-change', None),   # caution in severe, no information
    'eszopiclone': ('adjust', 'avoid'),   # A/B max dose 2 mg; avoid in severe (C)
}
hep_fixed = 0
for r in RULES:
    if r['key'].lower() not in HEP_FIX: continue
    ab, c = HEP_FIX[r['key'].lower()]
    for b in ((r.get('hepatic') or {}).get('bands') or []):
        new_act = c if (b.get('class') == 'C' and c) else ab
        if b.get('action') != new_act:
            b['action'] = new_act
            hep_fixed += 1
print('hepatic actions corrected:', hep_fixed)

# 3c) 2026-12-27 review of pre-existing bands whose action was 'adjust' on caution-only text
BAND_FIX = [
    # (rule key, field, note substring, new action)
    ('oxcarbazepine', 'hepatic', 'Caution in severe impairment (no information available)', 'no-change'),
    ('chlorpromazine', 'hepatic', 'caution in severe hepatic failure', 'no-change'),
    ('chlorpromazine', 'renal', 'Caution in severe renal failure', 'no-change'),
    ('flupentixol', 'hepatic', 'advises caution', 'no-change'),
    ('flupentixol', 'renal', 'Caution in renal failure', 'no-change'),
    ('pimozide', 'hepatic', 'Manufacturer advises caution', 'no-change'),
    ('pimozide', 'renal', 'Caution in renal failure', 'no-change'),
    ('milnacipran', 'renal', 'Moderate: use with caution', 'no-change'),
    ('fenofibrate', 'renal', 'Use with caution in mild to moderate', 'no-change'),
    ('agomelatine', 'hepatic', 'avoid in hepatic impairment', 'avoid'),
]
band_fixed = []
for k, f, needle, act in BAND_FIX:
    for r in RULES:
        if r['key'].lower() != k:
            continue
        for b in ((r.get(f) or {}).get('bands') or []):
            if needle.lower() in (b.get('note') or '').lower() and b.get('action') != act:
                band_fixed.append((r['key'], f, b.get('class') or '-', b.get('action'), act))
                b['action'] = act
print('pre-existing bands corrected:', len(band_fixed))

# 3d) normalise the legacy action value 'none' to 'no-change' so the card states it plainly
none_fixed = 0
for r in RULES:
    for f in ('renal', 'hepatic'):
        for b in ((r.get(f) or {}).get('bands') or []):
            if b.get('action') == 'none':
                b['action'] = 'no-change'
                none_fixed += 1
print('legacy none -> no-change:', none_fixed)

# 4) fix pre-existing Arabic notes that say "no adjustment" but carry action=adjust
AR_NO = ('مفيش تعديل', 'لا يوجد تعديل', 'بدون تعديل', 'من غير تعديل', 'مش محتاج تعديل', 'لا يحتاج تعديل')
fixed = 0
for r in RULES:
    for f in ('renal', 'hepatic'):
        for b in ((r.get(f) or {}).get('bands') or []):
            n = b.get('note') or ''
            if b.get('action') == 'adjust' and any(k in n for k in AR_NO) and not re.search(r'الشديد[^.]{0,60}\d', n):
                b['action'] = 'no-change'
                fixed += 1
print('arabic no-adjust actions corrected:', fixed)

out = {'build': 'v2.08', 'rev': 62, 'rules': RULES}
json.dump(out, open('/workspace/dc/rules-out.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(json.dumps({'aliases_added': alias_added, 'new_rules': added, 'renal_added': ren_added,
                  'hepatic_added': hep_added, 'total_rules': len(RULES)}, indent=1))
