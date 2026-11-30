# Germany and EU round — 23 to 29 November 2026

## Scope and result

Owner request: "更新一轮德国和欧盟" (tier 1: Germany federal and all sixteen states, EU). Window: 23–29 November as closed days (23 November was only partly read last round and was re-read in full), 30 November as an ongoing day (partial scans only). Scans ran on 30 November from about 19:15 Berlin; export time `2026-11-30T19:51:11.000Z`.

| Change | Count |
|---|---|
| New explanations | 2 |
| Revised explanations | 8 |
| New intake rows | 299 (DE federal 96, DE states 114, EU 89) |
| New scan rows | 93 (49 complete, 39 partial, 5 blocked) |
| New snapshots | 595 |
| New topic groups | 3; 10 documents added to 6 existing groups |
| New disposition groups | 0 |

New: `de-real-estate-transfer-tax-share-deals-draft-2027`, `bw-corona-emergency-aid-compensation-applications-2026`.

Revised: `de-budget-accompanying-act-2027`, `de-electricity-tax-cut-2027`, `de-sugary-drinks-tax-2027`, `de-standard-rates-freeze-2028`, `eu-pharma-package-council-2026`, `eu-vat-anti-fraud-tools-2030`, `eu-methane-regulation-importer-delay-proposal`, `de-th-civil-servant-pay-2026-2028`.

No application code changed. New regression file `tests/november-30-de-eu.test.ts`. `tests/november-23-de-eu.test.ts` read the country review stamp as that round's export time; it now reads the time from that round's revisions, so a later round can move the stamp on.

## Channels checked

| Channel | Result |
|---|---|
| recht.bund.de | Fetch client still gets 403 (pages and PDFs). A local Chrome render of the Part I and Part II listings and issue pages worked; renders are discovery evidence only, not archived. Part I 346–358 (23–26 Nov), Part II 279–281; nothing dated 27–29 Nov. Promulgated 25 Nov: I 354 (financial equalisation/tobacco tax), 355 (Cyber Resilience Act implementation), 356 (driving instructors). Entry-into-force dates unverified (PDFs blocked). Partial. |
| Bundestag text archive | Complete for 23–29 Nov via the paginated listing; every entry opened. Parlamentsdokumentation partial (DIP not read day by day). |
| Bundesrat | Complete. No plenary in the window. 27 new Drucksachen: 687–706/26 are Bundestag laws with a deadline of 18 Dec (incl. budget law 687, budget accompanying act 688, annual tax act 693), government labour-law bill 707/26 (deadline 7 Jan 2027). 18 Dec agenda draft due 1 Dec. |
| Federal cabinet, monthly index, BMAS, BMG, BMF | No cabinet meeting on 25 Nov (budget debate). Monthly index now has December 2026 (only product liability, already explained). BMAS: no new draft. BMG legislation directory read as a supplementary page of the BMG channel (not separately registered; scan partial). BMF: real estate transfer tax draft (new). |
| Sixteen states | 52 channels. Gazettes complete for 23–29 Nov in BW, HE, RP, SL, BY, NW, NI, HB, HH, SH, BE, BB, MV, plus the Thuringia new-laws list. Blocked: SH Landtag (maintenance page), NRW government press (no connection), MV Landtag 403, Thuringia government press (Link11 captcha) — none bypassed. Bremen Bürgerschaft: the registered page is still 404; its session calendar shows no plenary in the window, recorded as complete on that basis. Partial: Bavarian Landtag (bills screened by type), Hamburg Bürgerschaft (motions not itemised), NRW Landtag (protocols 135–137 not yet online), MV and Brandenburg government press (only the latest entries visible), Saxony-Anhalt press. Saxony-Anhalt: the registered Landtag and press URLs return 404; working replacements were read (PADOKA document list; new press page) and are noted in the scans. Thuringia Landtag documentation page 404; parliament PDFs were downloaded with plain curl after the fetch client was cut off (noted in the ledger). REVOSax has no new-law list and needs a form submission, so new Saxon gazette entries are unverified. |
| EU Official Journal | Rendered daily L and C views 23–29 Nov complete: 216 entries, 62 recorded, 154 excluded with reasons; 28–29 Nov fall back to the 27 Nov issue. 30 Nov partial (86 entries). Every EUR-Lex document URL returned an empty HTTP 202 to the fetch client; no legal-text bytes were archived. |
| OEIL, Commission, ESMA, TAXUD, Council | OEIL complete (57 listed). Commission news partial (pagination order unstable). ESMA, TAXUD complete. Council register and press: 403 / browser-check page, not bypassed. EP texts-adopted pages return empty 202; read via render only. |

## Source-located review

### Policy-question gate

- **Budget accompanying act (BT-Drs. 21/9408, pp. 1–3, 40–45, 51–52; Plenarprotokoll 21/113 TOP II; BR-Drs. 688/26 p. 1).** 24 Nov referral back; 25 Nov new committee recommendation 21/9408; 27 Nov adopted in 2nd/3rd reading (CDU/CSU, SPD for; AfD, Greens, Left against; Green amendment 21/9415 rejected). Not promulgated; Bundesrat second passage, deadline 18 Dec. Whether it is a consent or objection law was not verified; the card says so. The new recommendation differs from 21/9241 mainly by Arts. 15–17 (electricity tax, EnWG pass-through); the sugar tax rates (§ 3), § 26 start and § 134 SGB XII were re-read in 21/9408 and are unchanged; other articles were not compared line by line (stated in limits).
- **Electricity tax (21/9408 Art. 15–18).** New § 16 StromStG: EUR 1/MWh for electricity withdrawn 1 Jan–31 Dec 2027 only; reduced rate 11.42 EUR/MWh and § 9c relief not applicable in 2027; § 9b relief 0.50 EUR/MWh. EnWG § 118(55): pass-through, separate rates on cross-year bills, price-change letters reduced by law, pro-rata consumption on 1 Jan 2027. Entry into force 1 Jan 2027. 2028 continuation is only a stated government aim. The earlier card ("no draft yet") was replaced by an appended Bundestag event; the 18 Nov coalition event stays.
- **Budget law 2027.** Recorded as intake (roll-call: final result 576 votes, 316 yes, 260 no; the chair read out 577/317 before the final count — the final result is used). Not explained; grouped as its own matter, separate from the accompanying act.
- **EU pharma package.** OEIL 2023/0131(COD) and 2023/0132(COD): second-reading approval and signature on 25 Nov, awaiting OJ publication. Card moved to adopted with no effective date (not published). Application dates come from the EP background note, read via render only.
- **VAT reverse charge / QRM (2026/0292(CNS)).** EP approved the proposal unchanged on 25 Nov (consultation). Council unanimity pending. The expiry date of the current Arts. 199a/199b is stated inconsistently (Commission news 30 Jun 2026, OEIL summary 31 Dec 2026); kept as an open difference. The separate INI report 2025/2261 is recorded as intake only.
- **Methane (2026/0325(COD)).** EP first reading 26 Nov (341–224–31); Council letter of 20 Nov to approve; formal Council adoption and publication pending; card stays pending.
- **Thuringia pay act (GVBl. 2026 Nr. 11, p. 261 ff.).** Promulgated 27 Nov; Art. 15: general commencement 1 Dec 2026 with retroactive and staged dates; next step 1 Mar 2027 (+2.0 %). Salary tables not checked item by item.
- **Real estate transfer tax draft (BMF, 23 Nov).** Ministry draft, not a cabinet bill; comments due 30 Nov; cabinet planned 16 Dec (cover letter). New § 1(4b)–(4e), § 6a extended to all acquisitions with 90 % minimum holding; application to acquisitions after 30 Jun 2027.
- **BW Corona emergency aid compensation.** Application window 1 Dec 2026 – 1 Jun 2027 (statutory, not extendable) per the state release of 25 Nov; the act itself and the 1 Dec website notice were not read.

### Reader comprehension check

Electricity tax: one hypothetical household (3,000 kWh) with the calculation, separating the tax from the rest of the bill. Budget act: four labelled hypotheticals (household electricity, child supplement family, spirits bottle, AsylbLG recipient). Thuringia: hypothetical salary path including the 100-euro minimum and the 4.8 % special payment, labelled untaxed and partial. Transfer tax: one simplified share-deal example, labelled as dependent on the final text. BW compensation: refund versus open-claim example. English was drafted by a translation pass, spot-checked for amounts, dates and stages, then bound; each language was read alone and compared.

## Grouping

Added to existing groups: BT-Drs. 21/9408, the adoption article and BR-Drs. 688/26 to `de-budget-accompanying-act-2027`; BR-Drs. 707/26 to `de-labour-law-package-2027`; GVBl. TH 2026 Nr. 11 to `de-th-civil-servant-pay-2026-2028`; both EP second-reading records to `eu-pharma-package-council-positions`; the EP methane vote to `eu-methane-importer-delay-2026`; the EP VAT opinion to `eu-vat-anti-fraud-extension-2030`. New groups: `de-real-estate-transfer-tax-share-deals-2027`, `bw-corona-emergency-aid-compensation-2026`, `de-federal-budget-2027` (budget law records; kept apart from the accompanying act). The electricity tax, sugar tax and standard-rate explanations stay outside the budget-act group as before (separate areas or explanations). The Critical Medicines Act EP position stays ungrouped (different procedure from the pharma package). No dispositions were added this round; routine OJ items remain awaiting a reader decision.

## Open leads

- Bundesrat 18 Dec: budget law (687/26), budget accompanying act incl. electricity tax (688/26), annual tax act 2026 (693/26) and 689–706/26.
- Federal Law Gazette: still 403 for fetching; entry-into-force of I 354–356; consumer-credit law number still not found.
- Cabinet 2 Dec: fuel-price cap ordinance ("zeitnah"); pension reform cabinet date open; transfer tax draft cabinet 16 Dec.
- EU: OJ publication of the pharma acts; Council adoption of the VAT extension (before the current expiry) and of the methane amendment; Critical Medicines Act Council step; OJ items flagged but not explained this round: provisional safeguard on hybrid cars (EU) 2026/2614 (applies 1 Dec; legal text not fetchable — existing explanation `eu-hybrid-vehicles-safeguard-2026` still describes the investigation), road-charging Directive (EU) 2026/2610, PSR Council position C/2026/6165, METSAF extension C/2026/6284, creosote REACH restriction 2026/2593, physiotherapist training framework 2026/2055.
- States: Brandenburg debureaucratisation act (GVBl. I Nr. 33, 30 Nov) and family-travel guideline (ABl. Nr. 47, dated 2 Dec — left for next round); SH hospital act (GVOBl 119, in force 1 Dec), nursing-assistant act (114), PFAS ordinance; Saxony-Anhalt building-survey bill (Drs. 9/139); Bavarian civil-service act cancer clause; Hamburg second-home tax and HVV fares (content unverified); Berlin § 201a and Brandenburg building-fee ordinances still unpublished; SH GVOBl 109, 110, 112 missing; SH anti-discrimination and school acts not promulgated; Kita act mediation date not found.
- Registry: the two Saxony-Anhalt URLs (Landtag documents, government press) now 404; replacement pages found. Changing the registry is left to the owner.

## Tool note

`data:coverage` exits 2 for DE and EU (reports saved). DE federal: only the Federal Law Gazette (render-only, partial) and Bundestag Parlamentsdokumentation lack 23–29 Nov. EU: EUR-Lex recent, Commission (partial) and Council register (blocked). Source checks that failed this round but had an earlier successful snapshot keep that snapshot and check row; the failures are in the fetch ledger (Bundestag agenda PDF 404, ST Landtag 404, TH documentation 404, MV Landtag 403, recht.bund.de 403, Bremen Bürgerschaft 404, NRW press connection failure).
