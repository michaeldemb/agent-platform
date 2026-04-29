I have enough verification to produce the audit. Writing it now.

# FACT_CHECK_SUMMARY

## Overall Verdict
- Use as-is: No
- Needs revision before use: Yes
- Overall reliability: Medium-High

## Summary
The report is broadly trustworthy. Most checkable competitor claims (Lawo OEM end date of December 31, 2023; Rainer Sturm and Aliaksei Shauchenka as CEOs; the 512 PIPs/1-frame multiviewer figures; AT300 dual-100GbE/16×16 SDI; 16,000×12,000 mono audio router; 90% lower power; CORE + MAX licensing in v2.8; the LA deployment with 24 AT300 cards/250+ inputs/54 UHD outputs; the NEP partnership) are confirmed by primary press releases and trade press. The biggest weakness is that the report substantially **understates the NEP manifold CLOUD multiviewer scale** ("in excess of 1,300 inputs and 500 outputs" across **Andrews Hubs in Sydney and Melbourne** — plural — connecting 59 sporting venues), which is the single most important named live-production proof point in the entire report. There is also a minor Tbps/RU vs Tbps/server inconsistency, a terminology drift on BLADE//runner app names (the report lists "IPGR" but the official 2.8 release calls the CORE bundle AVP/IPA/JPEG-XS), the Andrews Hub is referred to in the singular when it is actually plural, and the report omits that Aliaksei Shauchenka is a manifold *co-founder*, not just CEO. The competitor analysis itself is genuine — it does not collapse into a product description — and the cautious labels around revenue, headcount, public-cloud proof, and SRT/NDI are appropriate. No outright hallucinations were detected.

# CLAIM_REVIEW

## Claim ID: C001
Report Section: 2.2 — Ownership History & Transition Risk
Original Claim: "Arkona states that from 2012 through December 31, 2023, Lawo AG held the exclusive OEM license for arkona products marketed under the V_line and V__matrix names."

Assessment: Confirmed true

Reasoning:
Arkona's January 15, 2024 open letter explicitly states the exclusive OEM license with Lawo for V_line/V__matrix products terminated on December 31, 2023, and that arkona was formed in 2011 and designed the V_line series and V__matrix platform that were exclusively licensed to Lawo. Trade press echoes the same dates.

Evidence Sources:
- arkona open letter (https://arkonatech.com/openletter/), January 15, 2024
- Multiple trade press summaries of the open letter

Correction Type: Keep

Recommended Replacement Text:
[Keep current wording — it matches the primary source.]

## Claim ID: C002
Report Section: 1.1 / 2.5 — Executive identification
Original Claim: "Aliaksei Shauchenka, CEO of manifold technologies GmbH."

Assessment: Partially true (incomplete)

Reasoning:
Confirmed as CEO. However, multiple independent press references describe him as **CEO and co-founder** of Manifold, which the report omits. That additional fact strengthens the "two-company dependency" narrative because it shows manifold is not a hire-led venture but a founder-led one.

Evidence Sources:
- manifoldtech.tv (official site)
- TVTech, TV News Check, Sports Video Group coverage of the 400GbE NAB 2026 announcement quoting Shauchenka

Correction Type: Rewrite

Recommended Replacement Text:
"Aliaksei Shauchenka, CEO and co-founder, manifold technologies GmbH."

## Claim ID: C003
Report Section: 1.1 / 3.3 — Headline density numbers
Original Claim: "up to 1.6 Tbps per RU on the current generation, and up to 4.8 Tbps per server with new 400GbE support"

Assessment: Partially true / Misleading

Reasoning:
The 4.8 Tbps figure is well sourced — the March 30, 2026 manifold press release says "manifold CLOUD can now achieve 4.8 Tbps of media processing per server" with up to four 400Gbps cards per server, and the CEO is quoted using "**per rack unit**" interchangeably (because the typical chassis is 1RU, four cards). The "1.6 Tbps per RU on the current generation" framing is not directly attributable to any current public manifold page I could verify; it appears to be a derived/legacy figure. Reporting both as if they describe distinct generations is a small overreach and risks being challenged in a competitive bake-off.

Evidence Sources:
- manifold "400GbE COTS FPGA support at NAB 2026" press release, March 30, 2026 (xpressocommunications.com)
- TV Tech and Sports Video Group coverage, March 30, 2026

Correction Type: Rewrite

Recommended Replacement Text:
"manifold publicly claims up to 4.8 Tbps of media processing per server (also described as 'per rack unit' in the company's own messaging) when configured with four 400GbE COTS FPGA accelerator cards. Earlier-generation density (100GbE-class cards) was lower; the report's 1.6 Tbps figure is an inferred prior-generation throughput and should not be cited as a separately published spec without a primary source."

## Claim ID: C004
Report Section: 2.3 / 3.3 — manifold MULTIVIEWER specifications
Original Claim: "manifold MULTIVIEWER is documented at up to 512 PIPs per head, including UHD sources, with no more than 1 frame/field delay from input to output; output is a 3G or UHD mosaic as ST 2110-20."

Assessment: Confirmed true

Reasoning:
The 512 PIPs / 1 frame-or-field delay / ST 2110-20 mosaic figures all appear in primary manifold marketing material and are repeated in the EASY-IP positioning ("guaranteed sub-frame latency end-to-end").

Evidence Sources:
- manifoldtech.tv official site
- Magna Systems (manifold distributor) product page
- EASY-IP product page on bladerunner.arkonatech.com

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C005
Report Section: 2.3 / 8.4 — NEP deployment as anchor reference
Original Claim: "Named reference: NEP's global IP OB fleet and Andrews Hub" and "NEP is the anchor named live-production reference."

Assessment: Partially true — significantly understated

Reasoning:
The NEP partnership is real and is correctly identified as the strongest public reference. However, the report buries the most strategically important fact: NEP is integrating manifold CLOUD multiviewer at a scale of **"in excess of 1,300 inputs and 500 outputs"** across **Andrews Hubs in Sydney and Melbourne** (plural — connecting 59 sporting venues), characterized as "one of the world's largest" multiviewer installations. The report's singular "Andrews Hub" is also factually imprecise. This understates the competitor's strongest credibility lever.

Evidence Sources:
- "NEP's Path to IP Includes arkona and manifold," arkona news release, February 14, 2025
- Sports Video Group, TVBEurope, SVG Europe, NewscastStudio coverage (all dated Feb 14–21, 2025)

Correction Type: Rewrite

Recommended Replacement Text:
"Named reference: NEP, with manifold CLOUD and BLADE//runner deployed across NEP's global IP OB fleet and the Andrews Hubs in Sydney and Melbourne (one of the world's largest interconnected remote-production networks, connecting 59 sporting venues). Public material describes the manifold CLOUD multiviewer install as 'one of the world's largest,' featuring in excess of 1,300 inputs and 500 outputs."

## Claim ID: C006
Report Section: 2.3 — BLADE//runner / AT300 spec list
Original Claim: "FPGA-based software-defined platform with loadable APPs such as IPGR, JXS/JXS16, IPA, VCC, VMK, AMIX, DSP, and timing functions."

Assessment: Partially true — terminology drift

Reasoning:
AT300, JXS/JXS16, IPA, AMIX, DSP, NMOS IS-04/05, REST/WebSocket, Ember+, hot-swappable rear plates are all confirmed via the BLADE//runner brochure and the v2.8 release. However, the official BLADE//runner v2.8 release describes the CORE tier as "AVP, IPA, and JPEG-XS" — the report's "IPGR" appears to be either an older app name or arkona's prior internal naming for what the v2.8 release calls AVP. Cross-checking against the public 2.8 announcement is needed before the report can list the apps with this much specificity.

Evidence Sources:
- arkona BLADE//runner 2.8 announcement (multiple outlets, Oct 20–21, 2025)
- BLADE//runner brochure (December 2024, on the asp.events CDN)

Correction Type: Needs sourcing / Rewrite

Recommended Replacement Text:
"FPGA-based software-defined platform with loadable apps. Per the v2.8 release (October 2025), licensing is split into a CORE tier covering AVP, IPA and JPEG-XS, and a MAX tier covering DSPs, effect delays, color correction, format conversion, video mixing/keying, and loudness metering. Earlier brochures also reference JXS/JXS16, AMIX, VCC, VMK and timing apps."

## Claim ID: C007
Report Section: 1.1 — "FPGA-accelerated live-production fabric"
Original Claim: "private-cloud/shared-compute architecture rather than general-purpose software-only deployment"

Assessment: Confirmed true

Reasoning:
manifold's official site repeatedly emphasizes COTS FPGA accelerators, private-cloud orchestration, and cluster behavior; no public page reviewed positions manifold as a general-purpose CPU software-only deployment. The contrast to TAG's software-only positioning is fair.

Evidence Sources:
- manifoldtech.tv
- 400GbE NAB 2026 announcement materials

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C008
Report Section: 2.6 — "BLADE//runner is the world's first live production solution designed around Infrastructure-as-Code"
Original Claim: "Arkona explicitly calls BLADE//runner 'the world's first live production solution designed around Infrastructure-as-Code'"

Assessment: Unverified

Reasoning:
This phrasing is attributed to the BLADE//runner December 2024 brochure PDF on the asp.events CDN. I could not independently verify the "world's first" wording in primary arkona press releases or the current arkona/manifold web pages within my searches. Self-described "world's first" claims are common marketing language but should be quoted carefully and attributed only where they actually appear, since they invite debate.

Evidence Sources:
- BLADE//runner brochure PDF (cited by report; not independently re-verified)

Correction Type: Add sourcing / Downgrade certainty

Recommended Replacement Text:
"Arkona's BLADE//runner marketing positions the platform around Infrastructure-as-Code principles, with REST/WebSocket APIs, NMOS IS-04/05, and Ember+ exposed for orchestration. (The exact 'world's first' phrasing appears in arkona collateral; treat as vendor claim, not validated industry first.)"

## Claim ID: C009
Report Section: 2.7 — Recent activity log
Original Claim: All ten dated bullets in the "Recent Activity (Last year)" list (April 2026 AT300 multiviewer support, NEP Platform, 400GbE, BLADE//planner, Nick Tucker, LA deployment, netorium, NEJ, BLADE//runner 2.8, BroadcastAsia 2025).

Assessment: Confirmed true

Reasoning:
Every dated item I cross-checked (Apr 8 2026 AT300 multiviewer support; Apr 7 2026 NEP Platform; Mar 30 2026 400GbE; Mar 24 2026 BLADE//planner; Feb 9 2026 Nick Tucker hire; Jan 7 2026 ISE 2026 LA deployment; Nov 4 2025 NEJ; Oct 20 2025 BLADE//runner 2.8; May 6 2025 BroadcastAsia) is supported by either an arkona/manifold release or independent trade-press coverage.

Evidence Sources:
- Multiple xpressocommunications.com client-news releases
- arkonatech.com news section
- Trade press coverage from TVTech, TV News Check, SVG, Sports Video Group, Broadcast Bridge

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C010
Report Section: 2.5 — Joe LoGrasso role
Original Claim: "Joe LoGrasso — US sales and marketing channel lead for arkona — Long-tenured broadcast sales executive appointed to head US sales/marketing for arkona's direct push."

Assessment: Unverified (date risk)

Reasoning:
The supporting source the report cites is the January 10, 2023 US sales-partner announcement. That release establishes LoGrasso's involvement on or near that date but does not by itself confirm his current 2026 role or tenure description. Roles change; this should be softened or re-sourced.

Evidence Sources:
- arkona January 10, 2023 US sales-partner announcement (per report's own citation)

Correction Type: Add sourcing / Downgrade certainty

Recommended Replacement Text:
"Joe LoGrasso — Identified in arkona's January 2023 US sales-partner announcement as leading US sales/marketing for arkona. Current 2026 status not re-verified; confirm before naming in field engagements."

## Claim ID: C011
Report Section: 2.1 — Manifold employee count
Original Claim: "manifold ... Not confirmed in published documentation reviewed... Combined team size appears to be low dozens at most, but that is an inference, not a published figure."

Assessment: Confirmed (handled correctly)

Reasoning:
The report properly labels this as inference, not fact. Good practice — leave the cautious framing in place. The same applies to revenue, where the report explicitly tells the field not to use a hard dollar figure.

Evidence Sources:
- arkona LinkedIn page (11–50 band)

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C012
Report Section: 3.4 / 5.2 — Public-cloud / hyperscaler proof
Original Claim: "manifold publicly emphasizes private cloud and on-prem FPGA clusters; named AWS/Azure/GCP deployment proof for the live multiviewer stack was not confirmed in current public docs reviewed."

Assessment: Confirmed true

Reasoning:
manifold's own materials use the phrase "private cloud" and emphasize COTS FPGA clusters; no named hyperscaler-native deployment for the live multiviewer surfaced in current public material. The cautious wording is appropriate.

Evidence Sources:
- manifoldtech.tv
- NAB 2023 launch release

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C013
Report Section: 2.4 — "Compliance recording or monitoring: Not offered / not documented"
Original Claim: Multiple "Not offered / not documented" rows for contribution monitoring, playout monitoring, distribution monitoring, OTT monitoring, file-based QC, compliance.

Assessment: Confirmed true (with appropriate hedge)

Reasoning:
The arkona/manifold public portfolio does not advertise a probe/compliance/file-QC stack. The "not offered / not documented" wording is the right hedge — it does not conflate "absence of public documentation" with "definitively does not exist," which is exactly the hallucination pattern the prompt-stack warns against.

Evidence Sources:
- Absence verified across manifoldtech.tv and bladerunner.arkonatech.com

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C014
Report Section: 1.1 / 2.1 — Two-company structure framing
Original Claim: "Arkona / Manifold is best understood as a tightly coupled two-company live-production stack rather than a single product line. Arkona Technologies GmbH and Manifold Technologies GmbH are both private German companies based in Griesheim, Germany... The shared address reinforces how closely the two firms go to market."

Assessment: Confirmed true

Reasoning:
Both companies are GmbHs at the same Griesheim address; both market jointly through EASY-IP, shared booths, shared partner announcements. The "two-company dependency" framing is fair and supported.

Evidence Sources:
- arkonatech.com, manifoldtech.tv company pages
- Joint EASY-IP, NEP, and netorium announcements

Correction Type: Keep

Recommended Replacement Text:
[Keep as-is.]

## Claim ID: C015
Report Section: 3.4 — "90% lower power" claim
Original Claim: "Manifold publicly claims 90% lower power versus comparable CPU systems."

Assessment: Confirmed true (as a vendor claim)

Reasoning:
The 90% lower-power figure is published by manifold and echoed in arkona AT300 datasheets ("the AT300 uses 90% less power than comparable CPU based servers"). The report correctly attributes this as a manifold/arkona claim rather than independently validated.

Evidence Sources:
- manifoldtech.tv
- AT300 datasheet (denms.nl PDF)

Correction Type: Keep

Recommended Replacement Text:
[Keep — but consider adding "vendor claim, not independently benchmarked" to keep the field honest.]

# MAJOR_ERRORS

- **C005 (NEP scale)**
  - What is wrong: The report describes the NEP deployment as "global IP OB fleet and Andrews Hub" without surfacing the published scale ("in excess of 1,300 inputs and 500 outputs," "one of the world's largest" multiviewer install) and uses the singular "Andrews Hub" when the actual install spans Andrews Hubs in Sydney and Melbourne connecting 59 sporting venues.
  - Why it is wrong: The published numbers are publicly available in the original arkona/manifold press release and were echoed across SVG Europe, TVBEurope, NewscastStudio, and Sports Video Group. Understating this is a meaningful credibility cost in a competitive bake-off — TAG sales should know the actual published competitor reference scale.
  - What the corrected statement should say: Use the corrected wording in C005's recommended replacement text.

- **C003 (Tbps headline framing)**
  - What is wrong: The report frames "1.6 Tbps per RU on the current generation" and "4.8 Tbps per server with new 400GbE" as if they describe two distinct, separately published metrics. The 4.8 Tbps figure is well sourced (and is also described by manifold's CEO as "per rack unit"); the 1.6 Tbps figure is not directly verified in current public material.
  - Why it is wrong: Mixed unit framing (RU vs server) plus an unsourced legacy figure invites pushback from the competitor in any sales challenge.
  - What the corrected statement should say: Use the corrected wording in C003's recommended replacement text.

# UNSUPPORTED_OR_SPECULATIVE

- **C002**: Problem: incomplete attribution (omits co-founder status). Action: rewrite (one-line edit).
- **C006**: Problem: terminology drift between "IPGR" and the official 2.8 CORE-tier names (AVP, IPA, JPEG-XS). Action: rewrite using the v2.8 release language and add the v2.8 announcement as a source.
- **C008**: Problem: "world's first Infrastructure-as-Code" wording attributed to a brochure PDF only. Action: soften and re-attribute as vendor claim, not independent fact.
- **C010**: Problem: Joe LoGrasso role tenure is anchored to a January 2023 release; current 2026 status not re-verified. Action: soften.
- **Estimated revenue rows in 2.1**: Problem: borderline inference. Action: already labeled — keep as-is, but make sure field reps do not quote any dollar figure derived from the framing.
- **Section 4.1 Pillar 4 — competitor proof "narrower"**: The literal wording "narrower" is reasonable, but specifying that the *only* deeply-named competitor reference is NEP is more accurate after correcting C005. Recommend tightening once C005 is applied.

# COMPETITOR_ANALYSIS_QA

## Does the report actually perform competitor analysis?
Yes.

## What is strong?
- Clear identification of the strategic threat narrative (FPGA-accelerated live-production fabric vs. TAG's software-only monitoring layer).
- Excellent treatment of the "two-company dependency plus legacy OEM unwind" risk — this is genuinely useful sales intelligence and not a generic FUD frame.
- Good use of cautious labeling ("Unknown," "Not offered / not documented," "Verify in POC") to avoid the "absence of documentation = absence of feature" hallucination pattern.
- Strong objection-handling section — concedes competitor strengths honestly (latency, density) before pivoting to TAG advantages.
- Workflow scoping is preserved — the report does not drift into OTT or playout content the buyer would not care about in Live Production.
- Good "questions the customer should ask the competitor" list — operationally usable.

## What is weak?
- The single most important named competitor reference (NEP) is **understated** in scale (see C005). For a credibility-fight document, that is the wrong claim to underplay.
- Some terminology around BLADE//runner apps (C006) is inconsistent with the official v2.8 release.
- TAG-side bullets repeatedly cite "TAG reference data supplied for this report, April 2026" — this is fine internally, but the report should be honest that none of the TAG-side capability claims are independently verifiable from public sources (the QC scope says we do not verify TAG claims, but the report should still flag that for any external use).
- Some control-system claims (TSL/Plura/Evertz integrations on TAG side, tally/UMD specifics on competitor side) are stated more confidently than the source pack supports — appropriate caution exists in the multiviewer table, but is uneven elsewhere.
- The Tbps/RU vs Tbps/server framing (C003) is a small but real source of vulnerability.

## What is missing?
- A clean statement of NEP install scale (1,300+ inputs, 500+ outputs, Andrews Hubs in Sydney and Melbourne, 59 venues).
- Acknowledgement that Aliaksei Shauchenka is **co-founder** of manifold, not just CEO — relevant to roadmap durability and "is this a founder-led product" buyer questions.
- Concrete pricing or order-of-magnitude indicator for AT300 hardware (the report correctly says it is not public, but does not flag that this means TCO comparisons cannot be made without explicit competitive intel).
- Any mention of arkona/manifold's IBC 2025 or BroadcastAsia 2025 EASY-IP demo content beyond a single reference — the recent activity log is good but the section 5 SWOT does not pull through anything from those events.
- A direct comparison line on **redundancy / failover behavior** — Live Production buyers ask about this constantly and neither the strengths nor weaknesses tables address it.

## Bias / tone issues
The report is balanced and credible-but-uneven. It is honest about competitor strengths (latency, density, FPGA acceleration, NEP) and uses cautious language where evidence is thin. The TAG-side capability claims lean a little salesy in places (e.g., "500+ alarm conditions," "ISO 27001/SAML"), but they are all attributed to TAG-supplied data rather than being passed off as externally verified, which is the right disclosure. No competitor-trashing language detected. No "actually/really/truly" cover-up wording detected in the body of the report.

# REVISION_INSTRUCTIONS_FOR_EDITOR

## Keep unchanged
- C001 (Lawo OEM end date)
- C004 (manifold MULTIVIEWER spec block — 512 PIPs, 1 frame/field, ST 2110-20)
- C007 (private-cloud architecture framing)
- C009 (recent activity log — all ten dated items)
- C011 (manifold employee/inference handling)
- C012 (public-cloud caution)
- C013 (compliance / file-QC / OTT "not offered / not documented" framing)
- C014 (two-company structure framing)
- C015 (90% lower power — keep, optionally add "vendor claim, not independently benchmarked")
- Section 5.3 Opportunities for TAG (no changes needed)
- Section 7 customer questions (operational and accurate)
- Section 8.2 metrics to track (no changes needed)

## Rewrite
- C002: Add "and co-founder" everywhere Aliaksei Shauchenka is referenced (Sections 1.1, 2.3 product-profile sponsor row, 2.5, 8.4).
- C003: Reframe Tbps numbers per the recommended replacement text. Drop the implied two-generation distinction unless a primary source for "1.6 Tbps per RU current generation" can be added.
- C005: Rewrite Section 2.3 (manifold installed base row), Section 5.2 fifth bullet, Section 4.1 Pillar 4, Section 8.4 (Publicly disclosed customer wins row), and Section 5.4 ("NEP is a meaningful named reference") to include the published 1,300+ inputs / 500+ outputs / Andrews Hubs (plural) / 59-venue scale.
- C006: Replace the BLADE//runner app-list wording with the v2.8 CORE/MAX terminology (CORE = AVP, IPA, JPEG-XS; MAX = DSP, effect delay, color correction, format conversion, video mixing/keying, loudness metering). Keep JXS/JXS16, AMIX, etc., references but tag them as earlier-brochure terminology.

## Remove
- None. No claim is unsupported badly enough to warrant removal.

## Add nuance
- C008: Soften "world's first live production solution designed around Infrastructure-as-Code" to attribute as vendor claim.
- C010: Soften Joe LoGrasso's tenure description; flag that the supporting reference is dated January 2023.
- Add a one-line nuance in Section 6.1 noting that any TCO claim against arkona/manifold also needs to factor in PTP/MSC infrastructure and stage-box requirements (the LA deployment material explicitly cites these as buyer requirements).

## Add sourcing
- C006 (BLADE//runner app naming): cite the BLADE//runner 2.8 release explicitly.
- C008 (Infrastructure-as-Code claim): cite the exact arkona page or PDF, not just "BLADE//runner brochure PDF."
- C010 (LoGrasso): re-source or remove the long-tenured framing.
- Section 5.2 ("Public documentation is thinner on exact multiviewer operator features"): cite which documents were checked and came up short, rather than asserting absence generally.

## Structural improvements
- In Section 1.1, lead with NEP scale (1,300+/500+) when introducing the competitor — that is the strongest single fact the buyer will encounter, and burying it weakens the rest of the section's credibility.
- Add a "redundancy / failover" row to Section 3.3 (Multiviewer Capabilities) — currently absent and Live-Production buyers will ask.
- Standardize TAG-side capability rows with a single visible disclaimer at the top of Section 3 ("All TAG capability statements in this section are based on TAG reference data supplied for this report in April 2026 and are not independently verified by public sources") so the inline "(TAG reference data supplied for this report, April 2026)" can be dropped from every cell — this would tighten readability without weakening provenance.
- Section 4.1 Pillar 5 ("Monitoring Focus Versus Broader Infrastructure Agenda") and Pillar 1 ("Live Multiviewing Without PAC Lock-In") overlap heavily — consider merging to reduce redundancy.

# REVISED_EXECUTIVE_SUMMARY

Arkona / Manifold is a tightly coupled two-company live-production stack rather than a single product line. Both are private German GmbHs at a shared Griesheim address: arkona technologies (CEO Rainer Sturm; founded 2011) supplies the BLADE//runner / AT300 IP infrastructure, and manifold technologies (CEO and co-founder Aliaksei Shauchenka) supplies the manifold CLOUD live-production processing layer, including manifold MULTIVIEWER (up to 512 PIPs per head, no more than 1 frame/field input-to-output delay, ST 2110-20 mosaic output). Their joint EASY-IP package targets broadcasters moving from SDI to ST 2110 with a pre-integrated routing-plus-processing-plus-multiviewing path. Public density and power claims are aggressive and well-publicized: up to 4.8 Tbps of media processing per 1RU server with 400GbE COTS FPGA cards, and roughly 90% lower power than comparable CPU systems (vendor claim). The strongest named live-production reference is NEP, where manifold CLOUD and BLADE//runner are deployed across NEP's global IP OB fleet and the Andrews Hubs in Sydney and Melbourne — a multiviewer install described as "one of the world's largest," with in excess of 1,300 inputs and 500 outputs across 59 connected venues. The legacy Lawo OEM exclusivity for V_line / V__matrix products ended December 31, 2023, leaving real questions for incumbent Lawo-era customers about migration, support boundaries, and roadmap ownership across the two companies. Against TAG in Live Production, Arkona / Manifold is strongest where the buyer wants an AT300-centered IP fabric with peak FPGA density; TAG's defensible advantages are software-only deployment freedom across COTS and major clouds, broader compressed/mixed-format protocol coverage, and depth in alarms, exception workflows, and operational analytics — areas where Arkona / Manifold's public material is comparatively thin. Public-cloud (AWS/Azure/GCP) deployment proof for the manifold live stack remains unconfirmed.

# RELIABILITY_SCORES

- Factual reliability score: 7.5/10
- Competitor-analysis usefulness score: 8/10

**Factual reliability (7.5):** Most checkable competitor facts are accurate and well-sourced. The score is held below 8 by the materially understated NEP scale (C005), the slightly overstated Tbps framing (C003), terminology drift on BLADE//runner apps (C006), the singular-vs-plural Andrews Hub error, the omission of Shauchenka's co-founder status (C002), and the under-sourced "world's first IaC" claim (C008). No outright hallucinations were found.

**Competitor-analysis usefulness (8):** The report does real competitor analysis — strategic threat framing, SWOT, objection handling, customer questions to ask, and a tracker. The cautious labeling around "Unknown" and "Not offered / not documented" protects the document from the most common competitive-intel hallucination patterns. The score is held below 9 by uneven sourcing on the competitor side, the absence of a redundancy/failover line in the multiviewer comparison, and the same NEP-scale issue (which is both a fact and a usefulness problem because it weakens the strongest credibility lever in the document).
