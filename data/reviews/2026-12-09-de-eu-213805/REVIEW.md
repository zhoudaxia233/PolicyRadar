# Germany and EU round — 30 November to 8 December 2026

## Scope and result

Owner request: "更新一波德国和欧盟" (tier 1: Germany federal and all sixteen states, EU). Window: 30 November–8 December as closed days (30 November was only partly read last round and was re-read), 9 December as an ongoing day (partial scans only). Scans ran on 9 December from about 21:45 Berlin; export time `2026-12-09T21:38:05.000Z`.

| Change | Count |
|---|---|
| New explanations | 5 |
| Revised explanations | 7 |
| New intake rows | 255 (DE federal 31, DE states 142, EU 82) |
| New scan rows | 105 (44 complete, 58 partial, 3 blocked) |
| New snapshots | 655 |
| New topic groups | 16; documents added to 7 existing groups |
| New disposition groups | 1 (`de-technical-20261209`, three promulgations) |

New: `de-fuel-price-cap-2027`, `de-building-type-e-basic-standard-2027`, `de-administrative-procedure-deemed-approval-2027`, `by-parking-fee-caps-lifted-2027`, `eu-vat-oss-energy-supplies-2027`.

Revised: `de-co2-price-corridor-2027`, `de-grid-support-proposal-2027`, `de-cyber-defence-act-2026`, `eu-pharma-package-council-2026`, `eu-vat-anti-fraud-tools-2030`, `de-strategic-gas-reserve-2027`, `he-skilled-immigration-central-office-2026`.

No application code changed. New regression file `tests/december-09-de-eu.test.ts`. Area exception added: `by-parking-fee-caps-lifted-2027` → `tax` (a fee belongs to `tax` whatever it is levied on; its label 交通 would default to `transport`).

## Channels checked

| Channel | Result |
|---|---|
| recht.bund.de | Fetch client still gets 403. Local render of Part I and Part II listings: Part I 359–369 (2–8 Dec), Part II 282–294; nothing on 30 Nov, 1 Dec, 4–6 Dec. Titles only; PDFs blocked. Commencement dates were taken from the Bundesrat procedure pages (`beratungsvorgaenge`), which give the BGBl number and date, not from the gazette text. Partial. |
| Bundestag | Week 49 had no plenary. Text archive partial (the week-50 preview cannot be dated per article); first reading of the gas reserve bill on 9 Dec recorded. DIP still not read day by day: partial. |
| Bundesrat | No plenary in the window (next 18 Dec, 1071st). 7 new documents in the window, all excluded. Some requests failed with connection errors (status 0) and were retried; every cited page has a successful snapshot. |
| Federal cabinet, BMAS, BMG, BMF, monthly index | One cabinet meeting in the window (2 Dec, 67th): fuel price cap, building type E, health-insurance relief, third relief cabinet recorded. 68th cabinet on 9 Dec: Administrative Procedure Act (deemed approval). BMAS: social-benefit simplification ministry draft (1 Dec). BMG: no press release since 17 Nov. Monthly index: January 2027 page not yet out. |
| Sixteen states | Gazettes read in full for BW, BY, BE, BB, HB, HH, HE, SL, SH, MV and TH (new-laws list checked against provisional plenary minutes). Partial: BB (ministerial gazettes not checked), NI and NW (issues read by number without an index; NI ministerial gazette not checked), RP (two ministerial gazette numbers not visible), SN (REVOSax search is a token POST form, not submitted), ST (Landtag document page 404, PADOKA used; government press only shows 5 items during the change of government). Blocked: NRW government press (no connection), TH government press (Link11 captcha) — not bypassed. Bremen Bürgerschaft decisions page 404; the 8 Dec city council decisions could not be read. |
| EU Official Journal | Rendered L and C day views 30 Nov–8 Dec complete (5–6 Dec fall back to the 4 Dec issue). Non-corrigendum L items and the relevant C notices recorded; the rest excluded by category. 9 Dec partial. EUR-Lex still returns an empty HTTP 202 to the fetch client; the adopted texts that explanations rely on were fetched from the Publications Office Cellar (SPARQL lookup by CELEX, then `DOC_1`). |
| Commission, TAXUD, ESMA, OEIL, Council | Commission news partial (ordering unstable across pages). TAXUD complete. ESMA complete (0 recorded). OEIL complete (no plenary in the window). Council register 403, not bypassed. |

## Source-located review

### Policy-question gate

- **CO2 price corridor 2027 (BR procedure 0624/26; BGBl. 2026 I Nr. 359, 2 Dec).** Third amendment of the Fuel Emissions Trading Act promulgated; in force 3 Dec. The 2027 corridor of EUR 55–65 per tonne is current law now, not a proposal. History kept.
- **Grid fee subsidy 2027–2029 (BR procedure 0654/26; BGBl. I Nr. 362, 2 Dec).** In force 3 Dec. EUR 5.525 billion a year towards transmission grid costs.
- **Cybersecurity strengthening act (BR procedure 0656/26; BGBl. I Nr. 364; BT-Drs. 21/8236 committee text).** In force 3 Dec. The card includes the Bundestag's changes to § 41a(3), § 41a(5) and § 104.
- **EU pharma package (Regulation (EU) 2026/2648, Directive (EU) 2026/2649; OJ L 3 Dec; Cellar texts).** Entry into force 23 Dec 2026. General application 24 Dec 2028; Arts. 120–132 of the regulation apply from 24 Jun 2027 (the card's next date); Art. 69 from 24 Jun 2029; directive transposition by 24 Dec 2028. Status `phased`.
- **VAT reverse charge / QRM (Council Directive (EU) 2026/2653; OJ L 1 Dec; Cellar text).** Council adoption 30 Nov, in force 21 Dec. The adopted end date is **31 December 2030**. The proposal said 30 June 2030; last round's open difference on the current expiry is settled by the text: the current provisions expire on 31 Dec 2026.
- **Gas reserve (BT-Drs. 21/9575; Bundestag text archive kw50).** First reading 9 Dec, referred to the energy committee. Still pending; Bundesrat opinion deadline 24 Dec unchanged.
- **Hesse skilled-immigration fast lane (Hesse press release 1 Dec).** Statewide from 1 Dec; card moved to adopted, next date cleared.
- **Fuel price cap (Federal Government release on the 2 Dec cabinet).** Cabinet wording for a coalition amendment motion plus an ordinance; not law. The bill the motion will be attached to was not identified (stated in limits).
- **Building type E (Federal Government release; cabinet bill).** Civil Code building-contract change; pending in Bundestag and Bundesrat. The 10–15 % saving is the government's estimate.
- **Deemed approval (Federal Government release, 9 Dec cabinet).** Federal Administrative Procedure Act only; the states must amend their own acts. Pending.
- **Bavarian parking fees (Bavarian cabinet report 8 Dec).** Competence ordinance amended; caps lifted from 1 Jan 2027; actual prices depend on each municipality's fee by-law.
- **VAT OSS for energy (TAXUD article; ViDA package of 11 Mar 2025).** From 1 Jan 2027 suppliers of electricity, gas, heat and cooling to consumers in other member states can use OSS; treated as distance sales until 30 Jun 2028, extended OSS from 1 Jul 2028 (next date).

### Reader comprehension check

Fuel cap: a labelled hypothetical diesel cap of EUR 1.89/l showing that the cap is a ceiling, not a price, with motorway stations higher. Parking: a hypothetical city at EUR 1.30 per half hour and EUR 30.70 resident permit, showing that nothing changes until a by-law is amended. Deemed approval: a company's complete application with no reply after 1 and 3 months. VAT OSS: a Dutch charging-point operator also active in Germany and Belgium filing both countries' VAT through the Dutch OSS at each country's rate. Building type E: the saving applies only if both parties agree; otherwise defects are judged under the current rules. English was drafted in one translation pass and spot-checked for amounts, dates and stages, then bound; ISO dates in English prose were rewritten as local dates after `tests/eu.test.ts` flagged them.

## Grouping

Added to existing groups: BGBl. I Nr. 359 to `de-fuel-emissions-2026`; I Nr. 362 and BR result to `de-grid-subsidy-2027-2029`; I Nr. 364 to `de-cyber-defence-act-2026`; I Nr. 354 to `de-fiscal-equalisation-2026`; Regulation 2026/2648 and Directive 2026/2649 to `eu-pharma-package-council-positions`; Directive 2026/2653 to `eu-vat-anti-fraud-extension-2030`; the Bundestag first reading to `de-strategic-gas-reserve-2027`.

New groups pairing the 1070th Bundesrat result with its promulgation: Cyber Resilience Act implementation (I 355), driving instructors (I 356), victims' psychosocial support (I 360), notarial online procedures (I 361), sustainable aviation fuel (I 368), Ukraine claims commission convention (II 279). Brandenburg Landtag decisions paired with their gazette entries: E-Government Act, electronic monitoring treaty, Judges Act. Lower Saxony chamber-of-crafts merger (cabinet and gazette). One group per new explanation (fuel cap, building type E, deemed approval, Bavarian parking, VAT OSS) and one for the Hesse fast lane records.

Separations kept: the fuel price cap stays apart from fuel emissions trading; VAT OSS for energy stays apart from the reverse-charge extension.

Disposition: the Bundesrat results for notarial online procedures (622/26), SAF (626/26) and the Ukraine convention (627/26) were reviewed as technical in `de-technical-20261116-20`. A grouped matter can only be dismissed as a whole, so their promulgations (I 361, I 368, II 279) get the same reason in `de-technical-20261209`.

## Open leads

- **ITKV (BGBl. I Nr. 365, 3 Dec).** The IT-components ordinance may be the step `de-ewa-online-registration-2026` waits for. Only the title was read (render), so the explanation was not changed.
- Federal Law Gazette still 403. Commencement of I 355, 356, 360, 361, 368 and the other titles not verified.
- Bundestag 10–11 Dec: housing benefit restructuring, energy efficiency act, 12th competition law amendment, heat planning, long-term care insurance restructuring, organ donation opt-out, Building Code upgrade. Check results against the stenographic record next round.
- Bundesrat 18 Dec: budget law, budget accompanying act, annual tax act, gas reserve opinion (652/26).
- Federal health-insurance relief bill (cabinet 2 Dec) recorded as intake only; candidate for an explanation once the text is read.
- EU: provisional safeguard on hybrid cars (still describes the investigation); methane delay and Critical Medicines Act Council steps not seen in the OJ; EPRIS start date and MOAH / red yeast rice application dates not read in the text.
- States: BW school phone ban (consultation draft, 2027/28); Hesse 2027 budget and teacher-training act (adopted 9 Dec, promulgation pending); Thuringia four laws passed 2–3 Dec, promulgation pending; Saxony-Anhalt Child Promotion Act plenary vote; Hamburg second-home tax current rate not verified; Bremen fireworks ban zones.
- Elapsed next dates left as recorded (lifecycle shows the passed deadline; no new source found this round): `he-kita-prize-2027`, `bw-drought-feed-aid-2026`, `de-wine-crisis-distillation-2026`, `he-cadastral-survey-fees-2026`.

## Tool note

`data:coverage` exits 2 for DE and EU (reports saved). DE federal: Federal Law Gazette (render-only), Bundestag Parlamentsdokumentation and text archive are partial for 2–8 Dec. EU: EUR-Lex recent (202), Commission (partial), Council register (blocked). Fetch failures are in the ledger: recht.bund.de 403, NRW gazette numbers past the last issue 404, Lower Saxony issue 115 404, ST and SH Landtag pages 404, Bremen Bürgerschaft 404, Thuringia parldok 502, NRW press no connection, Council 403, EUR-Lex 202.
