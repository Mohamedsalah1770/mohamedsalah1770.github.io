# DoseCalc build scripts

Live app: /general-practice/apps/dose-calc/ · published rev at hand-off: **rev 62 / build v2.08**

## Run order

```
python3 merge.py     # 1. rules-out.json  (rev is bumped inside merge.py)
python3 build.py     # 2. index-final.html + data-final.json
                     # 3. publish index-final.html + rules-out.json to a new /v/<hash>/ folder
npm install jsdom    # once
node verify2.js      # 4. MUST pass before publishing: {cards:14682, jsErrorCards:0}
```

## What each file does

| file | reads | writes | job |
|---|---|---|---|
| `merge.py` | `data.json`, `new_rules.py`, `bands.py`, `/tmp/patch*.json` | `rules-out.json` | applies new rules, alias patches, renal/hepatic bands from BNF text, the band-action fixes, and bumps `rev` |
| `new_rules.py` | — | — | the 10 added rules (nicotine, insulins, oral/IV iron, tiotropium, clonidine, glyco+neostigmine) + alias patches onto existing rules. Every number carries `source.quote` |
| `bands.py` | — | — | turns BNF renal/hepatic prose into bands: eGFR threshold splitting, Child-Pugh A/B/C, Arabic "مفيش تعديل" handling, action inference |
| `patch_code.py` | — | — | page-level string patches (unit-correct messages). **Fails the build if an anchor is missing** — never patch blind |
| `build.py` | `v-index.html`, `rules-out.json`, `patch_code.py` | `index-final.html`, `data-final.json` | replaces `__DOSE_DATA__`, sets badge/build to v2.08, applies `patch_code` |
| `verify2.js` | `index-final.html` | — | renders **every product × 6 patient states** (adult, child 5 kg, infant 6 m, renal eGFR 20, hepatic C, preterm) in jsdom and counts cards containing `JS error` |

## Data files NOT in the repo (regenerate, don't store)

- `data.json` — `__DOSE_DATA__` extracted from the live page. Re-extract with:
  `re.search(r'window\.__DOSE_DATA__\s*=\s*(\{[\s\S]*?\});\s*\n', html)`
- `v-index.html` — the live page used as the base for a new build.
- `/tmp/patch*.json` — BNF/BNFC renal+hepatic text pulled with `tools web_fetch` (url → {renal, hepatic}).
  Re-fetch the pages listed in `merge.py`'s patch URLs when rebuilding from scratch.

## Why verify2 looks for the text "JS error"

The page wraps rendering in `try { renderInner(); } catch` and prints `JS error: …` **into the card**.
A card that throws therefore looks "rendered" — checking for exceptions misses it. `verify2.js` counts
those cards. It caught 123 of them on the broken rev 61 build and 0 on the fixed one.

## Known open items

- Renal/hepatic lines render only on cards using the computed-dose path; "Dose by form" / "Dose by indication"
  cards never print them (code gap, data is present for all 194 renal / 182 hepatic rules).
- NSAID renal bands (diclofenac, meloxicam, etoricoxib, ketoprofen) stay `adjust`: "avoid where possible"
  has no eGFR threshold in the source. `melatonin` renal is unresolved (caution + avoid-in-severe, no threshold).
- 131 products (77 molecules) still have no rule — mostly molecules absent from BNF (levodropropizine,
  ivy/thyme extracts, dimetindene, pipazethate, otilonium, rebamipide, trimebutine, ethamsylate).
- 6 of 9 xylometazoline products show "No nasal regimen recorded" (product route/form vs rule mismatch).
