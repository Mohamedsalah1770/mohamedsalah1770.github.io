# -*- coding: utf-8 -*-
"""renal/hepatic band builders for the BNF patch."""
import re


def clean_note(txt):
    t = txt.strip()
    t = re.sub(r'^(For|With) [A-Za-z0-9®+\-/\. ]{2,40}?(?= (Manufacturer|Avoid|Use|Caution|Dose|See|No|In|Reduce|Max|Consider|Expert|Rashes|Accumulation|Risk))', '', t)
    t = t.replace(' M ', ' ').replace('—', '-')
    t = re.sub(r'\s{2,}', ' ', t)
    return t.strip()


def threshold(text):
    t = text
    pats = [r'(?:less than|below|under|≤|<)\s*(\d{1,3})\s*mL/min',
            r'(\d{1,3})\s*mL/min(?:ute)?s?\s*(?:or|and)\s*(?:less|below)',
            r'creatinine clearance\s*(?:of\s*)?(\d{1,3})\s*mL/min',
            r'eGFR\s*(?:less than|below|<|≤)\s*(\d{1,3})',
            r'(\d{1,3})\s*mL/minute/1\.73']
    best = None
    for p in pats:
        for m in re.finditer(p, t, re.I):
            v = int(m.group(1))
            if best is None or v < best:
                best = v
    return best


AR_NO = ('مفيش تعديل', 'لا يوجد تعديل', 'بدون تعديل', 'من غير تعديل', 'مش محتاج تعديل', 'لا يحتاج تعديل', 'مفيش داعي لتعديل')
AR_AVOID = ('يُمنع', 'ممنوع', 'يجب تجنب', 'يتجنب', 'تجنّب', 'يُتجنب', 'بلاش الدوا')


def ar_no_adjust(txt):
    if not any(k in txt for k in AR_NO):
        return False
    # "no adjustment" plus a severity-specific number is a real adjustment for that band
    return not re.search(r'الشديد[^.]{0,60}\d', txt)


def ar_avoid(txt):
    return any(k in txt for k in AR_AVOID)


def renal_bands(txt, label):
    txt = clean_note(txt)
    t = txt.lower()
    T = threshold(txt)
    avoid = bool(re.search(r'\bavoid\b', t)) or ar_avoid(txt)
    if ar_no_adjust(txt):
        return [{'minEgfr': 0, 'maxEgfr': 999, 'action': 'no-change', 'note': txt}]
    adj = bool(re.search(r'reduc|decrease|adjust|max\.|maximum|limit', t)) and bool(re.search(r'\d', txt))
    if T is None:
        act = 'avoid' if avoid and not adj else ('adjust' if adj else 'no-change')
        # no threshold: an "avoid" that is not quantified cannot be applied to every eGFR
        if act == 'avoid':
            act = 'no-change'
            note = txt + ' The source gives no eGFR threshold, so no band is applied.'
        elif act == 'adjust':
            note = txt + ' The source gives no number.'
        else:
            note = txt
        return [{'minEgfr': 0, 'maxEgfr': 999, 'action': act, 'note': note}]
    lo_act = 'avoid' if avoid else ('adjust' if adj else 'no-change')
    lo_note = txt if lo_act == 'no-change' else txt + ' The source gives no number.'
    return [
        {'minEgfr': 0, 'maxEgfr': T, 'action': lo_act, 'note': lo_note},
        {'minEgfr': T, 'maxEgfr': 999, 'action': 'no-change',
         'note': 'Above ' + str(T) + ' mL/minute the source gives no dose change (see the band below for the threshold text).'},
    ]


def hepatic_bands(txt):
    txt = clean_note(txt)
    t = txt.lower()
    avoid = bool(re.search(r'\bavoid\b', t)) or ar_avoid(txt)
    if ar_no_adjust(txt):
        return [{'class': c, 'action': 'no-change', 'note': txt} for c in ('A', 'B', 'C')]
    adj = bool(re.search(r'reduc|decrease|adjust|max\.|maximum', t)) and bool(re.search(r'\d', txt))
    note = txt if not adj else txt + ' The source gives no number.'
    if not avoid:
        act = 'adjust' if adj else 'no-change'
        return [{'class': c, 'action': act, 'note': note} for c in ('A', 'B', 'C')]
    if re.search(r'moderate to severe|moderate-to-severe|moderate and severe', t):
        return [{'class': 'A', 'action': 'no-change', 'note': note},
                {'class': 'B', 'action': 'avoid', 'note': note},
                {'class': 'C', 'action': 'avoid', 'note': note}]
    if re.search(r'severe', t):
        return [{'class': 'A', 'action': 'no-change', 'note': note},
                {'class': 'B', 'action': 'no-change', 'note': note},
                {'class': 'C', 'action': 'avoid', 'note': note}]
    return [{'class': c, 'action': 'avoid', 'note': note} for c in ('A', 'B', 'C')]
