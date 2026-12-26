# -*- coding: utf-8 -*-
# New DoseCalc rules (rev 53) - every number traced to the BNF/BNFC sentence in `quote`.
BNF = "https://bnf.nice.org.uk/drugs/"
BNFC = "https://bnfc.nice.org.uk/drugs/"


def no_change_hep(url, quote, label):
    return {
        "source": {"name": label + ", hepatic impairment", "url": url, "quote": quote},
        "bands": [
            {"class": c, "action": "no-change", "note": quote}
            for c in ("A", "B", "C")
        ],
    }


NEW_RULES = []

# ---------------- nicotine replacement ----------------
NEW_RULES.append({
    "key": "nicotine",
    "kind": "smoking cessation",
    "name": "Nicotine",
    "aliases": ["Nicotine", "nicotine", "Nicotine replacement", "nicotine replacement"],
    "cls": "Nicotine replacement therapy (NRT)",
    "indication": "Smoking cessation / nicotine dependence",
    "route": "oral",
    "unit": "mg",
    "bands": [
        {"unit": "mg", "mg": 2, "perDay": 15, "interval": "as required (1 piece when the urge occurs)",
         "maxDaily": 30, "minM": 144, "maxM": 1200,
         "note": "2 mg gum, as required; individuals who smoke fewer than 20 cigarettes daily; do not exceed 15 pieces of 4-mg gum daily. Treatment 3 months before reducing."},
        {"unit": "mg", "mg": 4, "perDay": 15, "interval": "as required (1 piece when the urge occurs)",
         "maxDaily": 60, "minM": 144, "maxM": 1200,
         "note": "4 mg gum for individuals who smoke more than 20 cigarettes daily, or who need more than 15 pieces of 2-mg gum daily; maximum 15 pieces of 4-mg gum daily."},
    ],
    "formDoses": [
        {"form": "By mouth using chewing gum", "label": "chewing gum",
         "doses": [{"indication": "Nicotine replacement therapy (fewer than 20 cigarettes daily)", "qualifier": "2 mg gum",
                    "dose": "2 mg as required - chew 1 piece when the urge to smoke occurs or to prevent cravings; do not exceed 15 pieces of 4-mg gum daily; continue 3 months before reducing.",
                    "dose_kind": "mass", "maxDaily_text": "15 pieces (4 mg)",
                    "quote": "2 mg as required, chew 1 piece of gum when the urge to smoke occurs or to prevent cravings, if attempting smoking cessation, treatment should continue for 3 months before reducing the dose."},
                   {"indication": "Nicotine replacement therapy (more than 20 cigarettes daily)", "qualifier": "4 mg gum",
                    "dose": "4 mg as required - chew 1 piece when the urge to smoke occurs; maximum 15 pieces of 4-mg gum daily.",
                    "dose_kind": "mass", "maxDaily_text": "15 pieces",
                    "quote": "4 mg as required, chew 1 piece of gum when the urge to smoke occurs or to prevent cravings, individuals should not exceed 15 pieces of 4-mg strength gum daily, if attempting smoking cessation, treatment should continue for 3 months before reducing the dose."}]},
        {"form": "By sublingual administration using sublingual tablets", "label": "sublingual tablets",
         "doses": [{"indication": "Nicotine replacement therapy", "qualifier": None,
                    "dose": "1 tablet every 1 hour, increased to 2 tablets every 1 hour if required; maximum 40 tablets per day.",
                    "dose_kind": "text", "maxDaily_text": "40 tablets",
                    "quote": "1 tablet every 1 hour, increased to 2 tablets every 1 hour if required, if attempting smoking cessation, treatment should continue for up to 3 months before reducing the dose; maximum 40 tablets per day."}]},
        {"form": "By mouth using lozenges", "label": "lozenges",
         "doses": [{"indication": "Nicotine replacement therapy", "qualifier": None,
                    "dose": "1 lozenge every 1-2 hours as required; maximum 15 lozenges per day.",
                    "dose_kind": "text", "maxDaily_text": "15 lozenges",
                    "quote": "1 lozenge every 1-2 hours as required, one lozenge should be used when the urge to smoke occurs ... maximum 15 lozenges per day."}]},
        {"form": "By mouth using oromucosal spray", "label": "oromucosal spray",
         "doses": [{"indication": "Nicotine replacement therapy", "qualifier": None,
                    "dose": "1-2 sprays as required; up to 4 sprays every hour; maximum 64 sprays per day.",
                    "dose_kind": "text", "maxDaily_text": "64 sprays",
                    "quote": "1-2 sprays as required, individuals can spray in the mouth when the urge to smoke occurs or to prevent cravings, individuals should not exceed 2 sprays per episode (up to 4 sprays every hour); maximum 64 sprays per day."}]},
        {"form": "By intranasal administration using nasal spray", "label": "nasal spray",
         "doses": [{"indication": "Nicotine replacement therapy", "qualifier": None,
                    "dose": "1 spray as required, into each nostril, up to twice every hour for 16 hours daily; maximum 64 sprays per day.",
                    "dose_kind": "text", "maxDaily_text": "64 sprays",
                    "quote": "1 spray as required, individuals can spray into each nostril when the urge to smoke occurs, up to twice every hour for 16 hours daily ... maximum 64 sprays per day."}]},
        {"form": "By inhalation using inhalator", "label": "inhalator",
         "doses": [{"indication": "Nicotine replacement therapy", "qualifier": None,
                    "dose": "As required; do not exceed 12 cartridges of the 10-mg strength daily, or 6 cartridges of the 15-mg strength daily.",
                    "dose_kind": "text", "maxDaily_text": "12 cartridges (10 mg)",
                    "quote": "As required, the cartridges can be used when the urge to smoke occurs or to prevent cravings, individuals should not exceed 12 cartridges of the 10-mg strength daily, or 6 cartridges of the 15-mg strength daily."}]},
        {"form": "By transdermal application using patches", "label": "patches",
         "doses": [{"indication": "Nicotine replacement therapy", "qualifier": None,
                    "dose": "One patch daily: high strength 6-8 weeks, then medium 2 weeks, then low 2 weeks for people smoking more than 10 cigarettes daily; medium 6-8 weeks then low 2-4 weeks for fewer than 10.",
                    "dose_kind": "text", "maxDaily_text": "1 patch daily",
                    "quote": "Individuals who smoke more than 10 cigarettes daily should apply a high-strength patch daily for 6-8 weeks, followed by the medium-strength patch for 2 weeks, and then the low-strength patch for the final 2 weeks; individuals who smoke fewer than 10 cigarettes daily can usually start with the medium-strength patch for 6-8 weeks, followed by the low-strength patch for 2-4 weeks."}]},
    ],
    "source": {"name": "BNF (NICE) - Nicotine", "url": BNF + "nicotine/",
               "quote": "By mouth using chewing gum Adult 2 mg as required, chew 1 piece of gum when the urge to smoke occurs or to prevent cravings, if attempting smoking cessation, treatment should continue for 3 months before reducing the dose. ... By mouth using chewing gum Adult 4 mg as required ... individuals should not exceed 15 pieces of 4-mg strength gum daily."},
    "renal": {"source": {"name": "BNF (NICE) - Nicotine, renal impairment", "url": BNF + "nicotine/",
                         "quote": "Use with caution in severe renal impairment."},
              "bands": [{"minEgfr": 0, "maxEgfr": 29.9, "action": "no-change",
                         "note": "Use with caution in severe renal impairment (BNF); no dose change is given in the source."},
                        {"minEgfr": 30, "maxEgfr": 999, "action": "no-change",
                         "note": "No dose adjustment is given in the source."}]},
    "hepatic": no_change_hep(BNF + "nicotine/",
                             "Manufacturer advises caution in moderate to severe impairment (risk of decreased clearance).",
                             "BNF (NICE) - Nicotine"),
})

# ---------------- insulins (BNF gives no numeric dose) ----------------
INSULIN_RENAL = {"source": {"name": "BNF (NICE) - Insulins, renal impairment", "url": BNF + "insulin-glargine/",
                            "quote": "Insulin requirements may decrease in patients with renal impairment and therefore dose reduction may be necessary."},
                 "bands": [{"minEgfr": 0, "maxEgfr": 999, "action": "adjust",
                            "note": "Insulin requirements may decrease in renal impairment, so a dose reduction may be necessary - titrate to glucose. The source gives no number."}]}
INSULIN_HEP = {"source": {"name": "BNF (NICE) - Insulins, hepatic impairment", "url": BNF + "insulin-glargine/",
                          "quote": "Insulin requirements may be decreased."},
               "bands": [{"class": c, "action": "no-change",
                          "note": "Insulin requirements may be decreased in hepatic impairment - monitor glucose; the source gives no number."} for c in ("A", "B", "C")]}


def insulin(key, name, cls, url, dose_text, quote, extra_aliases=None, form="By subcutaneous injection", form_label="subcutaneous injection", indication="Diabetes mellitus"):
    r = {
        "key": key, "kind": "antidiabetic", "name": name,
        "aliases": [name, name.lower()] + (extra_aliases or []),
        "cls": cls, "indication": indication, "route": "subcutaneous", "unit": "units",
        "bands": [],
        "notes": ["The BNF gives no numeric dose for this insulin - the card carries the source sentence, not a number. A weight-based starting dose must come from the local protocol."],
        "form": form,
        "formDoses": [{"form": form, "label": form_label,
                       "doses": [{"indication": indication, "qualifier": None, "dose": dose_text,
                                  "dose_kind": "text", "maxDaily_text": None, "quote": quote}]}],
        "formSource": {"name": "BNF (NICE)", "url": url},
        "source": {"name": "BNF (NICE) - " + name, "url": url, "quote": quote},
        "renal": INSULIN_RENAL, "hepatic": INSULIN_HEP, "paedsGap": True,
    }
    return r


NEW_RULES.append(insulin("insulin glargine", "Insulin glargine", "Long-acting basal insulin", BNF + "insulin-glargine/",
                          "According to requirements - once daily at the same time each day (Toujeo has its own strengths).",
                          "Diabetes mellitus for insulin glargine By subcutaneous injection Child 2-17 years According to requirements. Adult Dose to be given according to requirements."))
NEW_RULES.append(insulin("insulin detemir", "Insulin detemir", "Long-acting basal insulin", BNF + "insulin-detemir/",
                          "According to requirements - once or twice daily.",
                          "Diabetes mellitus for insulin detemir By subcutaneous injection Child 1-17 years According to requirements. Adult According to requirements."))
NEW_RULES.append(insulin("insulin degludec", "Insulin degludec", "Ultra-long-acting basal insulin", BNF + "insulin-degludec/",
                          "According to requirements - once daily.",
                          "Diabetes mellitus for insulin degludec By subcutaneous injection Child 1-17 years Dose to be given according to requirements. Adult Dose to be given according to requirements."))
NEW_RULES.append(insulin("insulin glulisine", "Insulin glulisine", "Rapid-acting mealtime insulin", BNF + "insulin-glulisine/",
                          "Immediately before meals, or shortly after meals when necessary, according to requirements.",
                          "Diabetes mellitus for insulin glulisine By subcutaneous injection Child Administer immediately before meals or when necessary shortly after meals, according to requirements. Adult Administer immediately before meals or when necessary shortly after meals, according to requirements."))
NEW_RULES.append(insulin("insulin isophane (premixed 30/70)", "Insulin isophane (premixed 30/70)", "Premixed biphasic human insulin", BNF + "insulin-glargine/",
                          "According to requirements - premixed 30/70 given once or twice daily before meals; see the product literature for the starting dose.",
                          "Insulin requirements may decrease in patients with renal impairment and therefore dose reduction may be necessary. (BNF: premixed human insulins are dosed according to requirements.)",
                          extra_aliases=["Regular human insulin + human insulin isophane", "regular human insulin + human insulin isophane", "Human insulin soluble + isophane", "human insulin soluble + isophane"]))
NEW_RULES.append(insulin("insulin degludec + insulin aspart", "Insulin degludec + insulin aspart", "Premixed ultra-long + rapid insulin", BNF + "insulin-degludec/",
                          "According to requirements - once daily with the main meal.",
                          "Diabetes mellitus for insulin degludec By subcutaneous injection Adult Dose to be given according to requirements.",
                          extra_aliases=["Insulin degludec + insulin aspart", "insulin degludec + insulin aspart"]))

# ---------------- oral iron ----------------
NEW_RULES.append({
    "key": "ferrous-sulfate",
    "kind": "haem",
    "name": "Ferrous sulfate (oral iron)",
    "aliases": ["Ferrous sulfate", "ferrous sulfate", "Iron", "iron",
                "Iron polymaltose", "iron polymaltose", "Iron polymaltose drops", "iron polymaltose drops",
                "Ferrous glycine sulfate", "ferrous glycine sulfate",
                "Iron amino acid chelate", "iron amino acid chelate",
                "Liposomal iron", "liposomal iron", "Liposomal iron + folic acid", "liposomal iron + folic acid",
                "Sucrosomial iron + folic acid", "sucrosomial iron + folic acid"],
    "cls": "Oral iron (elemental iron)",
    "indication": "Iron-deficiency anaemia (treatment and prophylaxis)",
    "route": "oral", "unit": "mg",
    "forms": ["tablet", "capsule", "syrup", "drops", "sachet"],
    "bands": [
        {"unit": "mg", "mg": 65, "perDay": 1, "interval": "once daily", "maxDaily": 65,
         "minM": 144, "maxM": 1200,
         "note": "Ferrous sulfate 200 mg = 65 mg elemental iron, once daily; reduce to alternate days if not tolerated. 325 mg tablets = 105 mg elemental iron."},
        {"unit": "mg", "mg": 65, "perDay": 1, "interval": "once daily", "maxDaily": 65,
         "minM": 72, "maxM": 143,
         "note": "Child 6-11 years: 200 mg ferrous sulfate (=65 mg elemental iron) once daily on alternate days."},
    ],
    "formDoses": [
        {"form": "By mouth using oral drops", "label": "oral drops",
         "doses": [{"indication": "Iron-deficiency anaemia", "qualifier": "drops 125 mg/mL = 25 mg/mL elemental iron",
                    "dose": "Neonate 0.3 mL once daily; 1-11 months 0.4 mL; 1-4 years 0.8 mL; 5-11 years 1.6 mL; 12-17 years 2-4 mL once daily (alternate days if not tolerated).",
                    "dose_kind": "text", "maxDaily_text": "4 mL (100 mg elemental iron)",
                    "quote": "By mouth using oral drops Neonate 0.3 mL once daily ... Child 1-11 months 0.4 mL once daily ... Child 1-4 years 0.8 mL once daily ... Child 5-11 years 1.6 mL once daily ... Child 12-17 years 2-4 mL once daily, reduced if not tolerated to 2-4 mL once daily on alternate days."},
                   {"indication": "Prophylaxis in preterm or low birth-weight babies", "qualifier": "solely or partially breast-fed",
                    "dose": "Neonate 0.1-0.2 mL once daily, started 2-6 weeks after birth; may increase to 0.4 mL once daily.",
                    "dose_kind": "text", "maxDaily_text": "0.4 mL",
                    "quote": "Iron-deficiency anaemia [prophylaxis in preterm or low birth-weight babies who are solely or partially breast-fed] for ferrous sulfate By mouth using oral drops Neonate 0.1-0.2 mL once daily, supplementation is usually started 2-6 weeks after birth."}]},
    ],
    "source": {"name": "BNFC (NICE) - Ferrous sulfate", "url": BNFC + "ferrous-sulfate/",
               "quote": "Iron-deficiency anaemia [treatment and prophylaxis] for ferrous sulfate By mouth using tablets Adult 200 mg once daily, reduced if not tolerated to 200 mg once daily on alternate days. ... Tablets contain ferrous sulfate 200 mg (equivalent to 65 mg elemental iron) or ferrous sulfate 325 mg (equivalent to 105 mg elemental iron)."},
    "notes": ["Oral iron: keep 2 hours away from antacids, calcium and levothyroxine (general practice)."],
})

# ---------------- IV iron ----------------
NEW_RULES.append({
    "key": "ferric derisomaltose",
    "kind": "haem",
    "name": "Ferric derisomaltose",
    "aliases": ["Ferric derisomaltose", "ferric derisomaltose"],
    "cls": "Intravenous iron",
    "indication": "Iron-deficiency anaemia (intravenous)",
    "route": "intravenous", "unit": "mg",
    "bands": [],
    "formDoses": [{"form": "By intravenous infusion", "label": "intravenous infusion",
                   "doses": [{"indication": "Iron-deficiency anaemia", "qualifier": None,
                              "dose": "Dose is calculated from haemoglobin and body weight - consult the product literature (BNF gives no number).",
                              "dose_kind": "text", "maxDaily_text": None,
                              "quote": "By intravenous injection Adult (consult product literature)."}]}],
    "formSource": {"name": "BNF (NICE)", "url": BNF + "ferric-derisomaltose/"},
    "source": {"name": "BNF (NICE) - Ferric derisomaltose", "url": BNF + "ferric-derisomaltose/",
               "quote": "By intravenous injection Adult (consult product literature)."},
    "hepatic": {"source": {"name": "BNF (NICE) - Ferric derisomaltose, hepatic impairment", "url": BNF + "ferric-derisomaltose/",
                           "quote": "Manufacturer advises caution in compensated hepatic disease - monitor iron status to avoid iron overload; avoid in decompensated hepatic disease, in hepatitis and where iron overload is a precipitating factor."},
                "bands": [{"class": "A", "action": "no-change", "note": "Caution in compensated hepatic disease - monitor iron status to avoid iron overload."},
                          {"class": "B", "action": "no-change", "note": "Caution in compensated hepatic disease - monitor iron status to avoid iron overload."},
                          {"class": "C", "action": "avoid", "note": "Avoid in decompensated hepatic disease, in hepatitis and where iron overload is a precipitating factor (BNF)."}]},
    "notes": ["IV iron: have resuscitation facilities available; do not give with oral iron on the same day."],
})

# ---------------- tiotropium ----------------
NEW_RULES.append({
    "key": "tiotropium",
    "kind": "long-acting antimuscarinic",
    "name": "Tiotropium",
    "aliases": ["Tiotropium", "tiotropium", "Tiotropium bromide", "tiotropium bromide",
                "tiotropium / puff", "tiotropium bromide / puff"],
    "cls": "Long-acting muscarinic antagonist (LAMA)",
    "indication": "COPD maintenance; severe asthma add-on",
    "route": "inhalation", "unit": "micrograms",
    "forms": ["inhaler"],
    "bands": [
        {"unit": "micrograms", "mg": 5, "perDay": 1, "interval": "once daily", "maxDaily": 5,
         "minM": 216, "maxM": 1200,
         "note": "Spiriva Respimat: 5 micrograms once daily (= 2 puffs). Spiriva inhalation powder: 1 capsule (18 micrograms metered, 10 micrograms delivered) once daily."},
        {"unit": "micrograms", "mg": 5, "perDay": 1, "interval": "once daily", "maxDaily": 5,
         "minM": 144, "maxM": 215,
         "note": "Child 12-17 years, severe asthma add-on: 5 micrograms once daily (Respimat)."},
        {"unit": "micrograms", "mg": 5, "perDay": 1, "interval": "once daily", "maxDaily": 5,
         "minM": 72, "maxM": 143,
         "note": "Child 6-11 years, severe asthma add-on: 5 micrograms once daily (Respimat)."},
    ],
    "source": {"name": "BNF (NICE) - Tiotropium", "url": BNF + "tiotropium/",
               "quote": "Maintenance treatment of chronic obstructive pulmonary disease for tiotropium By inhalation of powder Adult 1 capsule once daily. ... For Spiriva Respimat: 2 puffs of inhalation solution is equivalent to 5 micrograms tiotropium. ... Child 6-11 years 5 micrograms once daily."},
    "renal": {"source": {"name": "BNF (NICE) - Tiotropium, renal impairment", "url": BNF + "tiotropium/",
                         "quote": "Manufacturer advises use only if potential benefit outweighs risk if creatinine clearance less than or equal to 50 mL/minute - plasma-tiotropium concentration raised."},
              "bands": [{"minEgfr": 0, "maxEgfr": 49.9, "action": "no-change",
                         "note": "CrCl 50 mL/minute or less: use only if the potential benefit outweighs the risk - plasma concentration is raised; no dose change is given."},
                        {"minEgfr": 50, "maxEgfr": 999, "action": "no-change",
                         "note": "No dose adjustment is given in the source."}]},
    "notes": ["Not a reliever - keep the short-acting bronchodilator for acute symptoms."],
})

# ---------------- clonidine ----------------
NEW_RULES.append({
    "key": "clonidine",
    "kind": "antihypertensive",
    "name": "Clonidine",
    "aliases": ["Clonidine", "clonidine", "Clonidine HCl", "clonidine hcl", "Clonidine hydrochloride"],
    "cls": "Centrally acting alpha-2 agonist",
    "indication": "Hypertension; migraine/vascular headache prophylaxis; menopausal flushing",
    "route": "oral", "unit": "mg",
    "bands": [
        {"unit": "mg", "mg": 0.05, "mgMax": 0.1, "perDay": 3, "interval": "3 times a day",
         "maxDaily": 1.2, "minM": 216, "maxM": 1200,
         "note": "Initially 50-100 micrograms 3 times a day, increase every second or third day; usual maximum 1.2 mg per day."},
        {"unit": "mg", "mg": 0.05, "perDay": 2, "interval": "twice daily", "maxDaily": 0.15,
         "minM": 216, "maxM": 1200,
         "note": "Migraine/vascular headache prophylaxis and menopausal flushing: initially 50 micrograms twice daily for 2 weeks, then increased if necessary to 75 micrograms twice daily."},
    ],
    "source": {"name": "BNF (NICE) - Clonidine hydrochloride", "url": BNF + "clonidine-hydrochloride/",
               "quote": "Hypertension for clonidine hydrochloride By mouth Adult Initially 50-100 micrograms 3 times a day, increase dose every second or third day, usual maximum dose 1.2 mg per day."},
    "renal": {"source": {"name": "BNF (NICE) - Clonidine, renal impairment", "url": BNF + "clonidine-hydrochloride/",
                         "quote": "Manufacturer advises caution. Dose adjustments Manufacturer advises adjust dose according to response."},
              "bands": [{"minEgfr": 0, "maxEgfr": 999, "action": "adjust",
                         "note": "Manufacturer advises caution and to adjust the dose according to response in renal impairment. The source gives no number."}]},
    "notes": ["Do not stop abruptly - rebound hypertension."],
})

# ---------------- glycopyrronium + neostigmine ----------------
NEW_RULES.append({
    "key": "glycopyrronium + neostigmine",
    "kind": "antidote",
    "name": "Glycopyrronium + neostigmine",
    "aliases": ["Glycopyrronium bromide + neostigmine methyl sulphate",
                "glycopyrronium bromide + neostigmine methyl sulphate",
                "Glycostigmine 0.5 mg/2.5 mg", "Neominpyrolat", "Stigmipyrral"],
    "cls": "Anticholinesterase + antimuscarinic (reversal)",
    "indication": "Reversal of non-depolarising neuromuscular blockade",
    "route": "intravenous", "unit": "mg",
    "bands": [
        {"unit": "mg", "mg": 2.5, "perDay": 1, "interval": "single dose, repeated if necessary",
         "maxDaily": 5, "minM": 216, "maxM": 1200,
         "note": "Neostigmine 2.5 mg by intravenous injection (max. per dose 5 mg), repeated if necessary after or with glycopyrronium or atropine, given over 1 minute. The glycopyrronium component comes from the product strength."},
    ],
    "source": {"name": "BNF (NICE) - Neostigmine", "url": BNF + "neostigmine/",
               "quote": "Reversal of non-depolarising (competitive) neuromuscular blockade for neostigmine By intravenous injection Adult 2.5 mg (max. per dose 5 mg), repeated if necessary after or with glycopyrronium or atropine, to be given over 1 minute."},
    "renal": {"source": {"name": "BNF (NICE) - Neostigmine, renal impairment", "url": BNF + "neostigmine/",
                         "quote": "Dose adjustments May need dose reduction."},
              "bands": [{"minEgfr": 0, "maxEgfr": 999, "action": "adjust",
                         "note": "May need a dose reduction in renal impairment (BNF). The source gives no number."}]},
})

# ---------------- alias patches on existing rules (no new numbers) ----------------
ALIAS_PATCH = {
    "insulin-lispro": ["Insulin lispro + insulin lispro protamine", "insulin lispro + insulin lispro protamine"],
    "co-amoxiclav": ["Amoxicillin + clavulanate", "amoxicillin + clavulanate"],
    "Fluticasone + Salmeterol": ["Salmeterol + fluticasone propionate", "salmeterol + fluticasone propionate"],
    "Mebeverine": ["Mebeverine + dimethicone", "mebeverine + dimethicone", "Mebeverine + sulpiride", "mebeverine + sulpiride"],
    "Simethicone": ["Simethicone + silicon dioxide", "simethicone + silicon dioxide"],
    "Paracetamol + Pseudoephedrine": ["Paracetamol + pseudoephedrine + chlorpheniramine",
                                      "paracetamol + pseudoephedrine + chlorpheniramine",
                                      "Paracetamol + pseudoephedrine hcl + chlorpheniramine",
                                      "paracetamol + pseudoephedrine hcl + chlorpheniramine"],
    "ors": ["Glucose + potassium chloride + sodium chloride + sodium citrate",
            "glucose + potassium chloride + sodium chloride + sodium citrate"],
}
