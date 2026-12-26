# -*- coding: utf-8 -*-
"""Code-level fixes applied to the DoseCalc page at build time (rev 61+).

Each entry: (description, old, new, expected_count)
Every replacement is verified: the build fails loudly if the text is not found.
"""
PATCHES = [
    (
        "per-dose-range warning (amountOf path): print the band's own unit, not 'mg'",
        "esc(DC.doseStr(a.lo, a.hi, 'mg'))",
        "esc(DC.doseStr(a.lo, a.hi, res.unit || 'mg'))",
        1,
    ),
    (
        "per-dose-range warning (childBlock path): print the band's own unit, not 'mg'",
        "esc(DC.doseStr(aLo.lo, aLo.hi, 'mg'))",
        "esc(DC.doseStr(aLo.lo, aLo.hi, res.unit || 'mg'))",
        1,
    ),
    (
        "case ranking row: 'max N mg/day' must use the regimen's unit",
        "if (x.reg.maxDaily) dose += ' · max ' + DC.fmt(x.reg.maxDaily) + ' mg/day';",
        "if (x.reg.maxDaily) dose += ' · max ' + DC.fmtDose(x.reg.maxDaily, x.reg.unit || 'mg') + '/day';",
        1,
    ),
    (
        "Rx copy text (indication path): 'N mg (…)' must use the computed unit",
        "txt += ind.name + '\\n' + (res.ok ? (DC.fmt(res.doseHi) + ' mg (' + amtText(p, amountOf(p, res.doseHi)) + ') ' + (res.interval || '') + '\\n') : '');",
        "txt += ind.name + '\\n' + (res.ok ? (DC.fmtDose(res.doseHi, res.unit || 'mg') + ' (' + amtText(p, amountOf(p, res.doseHi)) + ') ' + (res.interval || '') + '\\n') : '');",
        1,
    ),
    (
        "Rx copy text (general rule path): 'N mg (…)' must use the computed unit",
        "if (r2.ok) txt += DC.fmt(r2.doseHi) + ' mg (' + amtText(p, amountOf(p, r2.doseHi)) + ') ' + (r2.interval || '') + '\\n';",
        "if (r2.ok) txt += DC.fmtDose(r2.doseHi, r2.unit || 'mg') + ' (' + amtText(p, amountOf(p, r2.doseHi)) + ') ' + (r2.interval || '') + '\\n';",
        1,
    ),
]


def apply(html):
    for desc, old, new, want in PATCHES:
        got = html.count(old)
        if got != want:
            raise SystemExit("PATCH FAILED (%d != %d): %s" % (got, want, desc))
        html = html.replace(old, new)
    return html
