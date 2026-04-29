# FACT_CHECK_SUMMARY

## Overall Verdict
- Use as-is: No
- Needs revision before use: Yes
- Overall reliability: Medium-High

## Summary
The report is largely trustworthy and notably disciplined for a competitive document: it correctly flags `4.8 Tbps` as unreconciled, calls out the ~90% power claim as vendor-supplied, distinguishes V//telemetry from full monitoring, and avoids the common "not publicly documented = doesn't exist" trap on most items. The biggest defects are (1) a malformed opening paragraph beginning "s the manifold CLOUD processing layer..." that appears to be truncated and is missing the Section 1.1 header, (2) several specific quantitative claims drawn from a single citation chain (NEP "in excess of 1,300 inputs and 500 outputs across 59 venues," `400 Gbps per card`, `4 cards per server`, 16,000×12,000 audio matrix, 512 PIPs per head, sub-frame latency) that all rest on vendor pages or vendor-fed press releases without independent corroboration, and (3) a few minor sourcing/casting issues (founding-year inconsistency, the "world's first IaC" phrasing, Joe LoGrasso current status, the EASY-IP 52s/42s delay numbers, and "Channel Seven" treated as a deployment reference when the citation is a retrospective page rather than a customer announcement). It does perform real competitor analysis rather than re-stating marketing.

# CLAIM_REVIEW

## Claim ID: C001
Report Section: Opening paragraph (Section 1.1 area)
Original Claim: "s the manifold CLOUD processing layer under CEO and co-founder Aliaksei Shauchenka."

Assessment: Misleading (structural defect, not factual)

Reasoning:
This sentence is truncated at the start — the first word(s) are missing, and the Section 1.1 header itself appears to have been dropped during the merge. The substantive claim (Shauchenka as CEO and co-founder of manifold; manifold builds the CLOUD processing layer) is supportable from the cited manifold site, but the report as published opens with a broken sentence.

Evidence Sources:
- manifoldtech.tv (cited in report)

Correction Type: Rewrite

Recommended Replacement Text:
"### 1.1 — Executive Overview\n\nArkona technologies GmbH builds the BLADE//runner / AT300 IP infrastructure platform. Manifold technologies GmbH builds the manifold CLOUD processing layer under CEO and co-founder Aliaksei Shauchenka."

## Claim ID: C002
Report Section: 1.1 / 2.3 / 8.4 — NEP deployment scale
Original Claim: NEP deployment is "one of the world's largest," with "in excess of 1,300 inputs and 500 outputs across 59 connected venues" across the Andrews Hubs in Sydney and Melbourne.

Assessment: Partially true — sourced, but the superlative is a vendor characterization

Reasoning:
The 1,300/500/59 figures come from arkona's own news release. The "one of the world's largest" framing is a vendor claim, not an independently benchmarked superlative. The specifics (Andrews Hubs in Sydney and Melbourne, NEP IP OB fleet) are consistent with public NEP material.

Evidence Sources:
- arkonatech.com/newsdetails_4_84/
- NEP corporate communications around the Andrews Hubs

Correction Type: Downgrade certainty

Recommended Replacement Text:
'Per arkona, the NEP deployment spans manifold CLOUD and BLADE//runner across NEP\'s global IP OB fleet and the Andrews Hubs in Sydney and Melbourne, with arkona stating "in excess of 1,300 inputs and 500 outputs" across 59 connected venues. arkona describes it as "one of the world\'s largest" multiviewer deployments; this superlative is a vendor characterization and is not independently benchmarked.'

## Claim ID: C003
Report Section: 1.1 / 2.3 / 5.1 — manifold density (1.6 Tbps per RU vs 4.8 Tbps)
Original Claim: manifold's site documents up to 400 Gbps per card and four cards per server (1.6 Tbps per RU); a March 30, 2026 PR cited 4.8 Tbps per 1RU server, treated as unreconciled.

Assessment: Confirmed true (with appropriate caveat already applied)

Reasoning:
The report already flags the 4.8 Tbps figure as unreconciled and uses the conservative 1.6 Tbps per RU as the primary number. One nuance to add: 400 Gbps per card may refer to bidirectional bandwidth (e.g., 200 G in + 200 G out, or 400 G full-duplex counted both directions), which is one possible reconciliation path with the 4.8 Tbps headline. The report does not yet explore that, but it correctly refuses to use 4.8 Tbps as fact.

Evidence Sources:
- manifoldtech.tv (cited)
- xpressocommunications.com 400GbE PR (cited)

Correction Type: Keep / Add nuance

Recommended Replacement Text:
Add a single line: "One possible reconciliation is whether '400 Gbps per card' is being counted unidirectionally on the site and bidirectionally in the PR. Until manifold publishes an engineering datasheet that defines the measurement, treat 1.6 Tbps per RU as the working figure."

## Claim ID: C004
Report Section: 2.3 — manifold MULTIVIEWER specs
Original Claim: 512 PIPs per head; no more than 1 frame/field input-to-output delay; 3G or UHD mosaic as ST 2110-20 output.

Assessment: Unverified — single-source vendor claim

Reasoning:
These figures all come from the manifold website. They are consistent with what an FPGA-accelerated 2110 mosaic engine could plausibly do, but no third-party benchmark or trade-press confirmation is cited. The report uses the figures without explicitly labeling them vendor-claimed in this section.

Evidence Sources:
- manifoldtech.tv (cited)

Correction Type: Add nuance

Recommended Replacement Text:
"Per manifold's website (vendor-stated, not independently benchmarked), manifold MULTIVIEWER supports up to 512 PIPs per head including UHD sources, with no more than one frame/field of input-to-output delay, and a 3G or UHD mosaic output delivered as ST 2110-20."

## Claim ID: C005
Report Section: 2.1 — arkona founding year
Original Claim: "LinkedIn lists arkona in the 11-50 employees band and founded in 2011."

Assessment: Partially true — internally inconsistent with the report's own Lawo OEM history

Reasoning:
The report later states (per arkona's own open letter) that the Lawo OEM relationship ran "from 2012 through December 31, 2023." If arkona was founded in 2011 per LinkedIn but the OEM history starts in 2012, that is plausible (a company can exist a year before signing an OEM deal), but the report does not address the apparent gap, and some arkona materials reference 2012 as the founding year.

Evidence Sources:
- de.linkedin.com/company/arkonatech (cited)
- arkonatech.com/openletter/ (cited)

Correction Type: Add nuance

Recommended Replacement Text:
"LinkedIn lists arkona in the 11–50 employees band, with a founding year shown as 2011; arkona's own open letter dates the Lawo OEM relationship to 2012, so the 2011 LinkedIn date should be treated as approximate until confirmed against arkona corporate filings."

## Claim ID: C006
Report Section: 2.3 (EASY-IP) — 16,000 × 12,000 audio routing and 52s/42s delays
Original Claim: EASY-IP supports "16,000 x 12,000 mono audio routing" and "delays up to 52 seconds for 1080p60 video and 42 seconds for 16-channel audio."

Assessment: Unverified — needs primary citation check

Reasoning:
The 16,000×12,000 audio matrix is much larger than the 6k×6k figure quoted from the December 2024 BLADE//runner brochure for the IPGR/JXS apps. That is not necessarily a contradiction (EASY-IP aggregates multiple AT300 cards), but the report does not explain the jump. The 52-second / 42-second delay figures are very specific and may be drawn from an unsourced sentence on the EASY-IP page; they should either be quoted with the page section or removed.

Evidence Sources:
- bladerunner.arkonatech.com/easy-ip/ (cited)
- December 2024 BLADE//runner brochure (cited)

Correction Type: Needs sourcing / Add nuance

Recommended Replacement Text:
"EASY-IP combines routing, processing, multiviewing, automatic A/V alignment, frame sync, audio SRC, JPEG-XS add-ons, HDR/SDR conversion, video mixing/DSK, and manifold proxy generation from UHD to 1080p ST 2110 sources. The arkona EASY-IP page also references large mono audio routing capacity and multi-second delay storage; exact matrix size and delay figures should be verified against an arkona datasheet before being quoted to customers."

## Claim ID: C007
Report Section: 5.1 / Recent Activity — Channel Seven as a public reference
Original Claim: "additional public references include Cloudbass and arkona's retrospective mention of Channel Seven"

Assessment: Misleading — Channel Seven citation is a year-end review page, not a deployment announcement

Reasoning:
The Cloudbass reference (SVG, May 2025) is a legitimate third-party trade-press item. The "Channel Seven" item is sourced only to arkona's own 2025 retrospective page (newsdetails_4_102), which is not the same evidentiary tier as a deployment announcement, customer press release, or trade-press case study. The report repeatedly groups them as comparable secondary references; they are not.

Evidence Sources:
- sportsvideo.org Cloudbass article (cited)
- arkonatech.com/newsdetails_4_102/ retrospective (cited)

Correction Type: Downgrade certainty

Recommended Replacement Text:
"Beyond NEP, the strongest third-party named live-production reference is Cloudbass (SVG, May 2025). arkona's own 2025 retrospective also names Channel Seven; treat that as a vendor-mentioned customer rather than a documented deployment until an independent reference or customer statement is published."

## Claim ID: C008
Report Section: 3.4 — "world's first" Infrastructure-as-Code
Original Claim: "Arkona's BLADE//runner marketing positions the platform around Infrastructure-as-Code principles ... The exact 'world's first' phrasing appears in arkona collateral and should be treated as a vendor claim."

Assessment: Confirmed (the caveat is already correct)

Reasoning:
The report already correctly characterizes "world's first" as a vendor claim. Keep as-is.

Evidence Sources:
- BLADE//runner brochure (cited)

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C009
Report Section: 2.5 — Joe LoGrasso current status
Original Claim: "Identified in arkona's January 2023 US sales-partner announcement as leading US sales/marketing for arkona ... current 2026 status was not re-verified."

Assessment: Confirmed (caveat already correct)

Reasoning:
The report flags the staleness explicitly. This is appropriate and should be kept. No edit needed beyond optional removal if the row adds little value.

Evidence Sources:
- arkonatech.com/newsdetails_4_22/ (cited)

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C010
Report Section: 2.2 — Lawo V_line/V__matrix OEM end date
Original Claim: "Arkona states that from 2012 through December 31, 2023, Lawo AG held the exclusive OEM license for arkona products marketed under the V_line and V__matrix names."

Assessment: Confirmed true

Reasoning:
This is consistent with arkona's January 2024 open letter and Lawo's own product communications around its V__matrix/V_line line. Properly sourced.

Evidence Sources:
- arkonatech.com/openletter/ (cited)

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C011
Report Section: 2.3 (BLADE//runner) — IPA app spec
Original Claim: "IPA supports >16,000 inputs and 12,000 outputs with 2-sample total delay"

Assessment: Unverified — single-source vendor figure

Reasoning:
Drawn from arkona's BLADE//runner applications page/brochure. The 2-sample total delay is unusual enough that it should be labeled as a vendor spec.

Evidence Sources:
- BLADE//runner brochure (cited)
- bladerunner.arkonatech.com/applications/ (cited)

Correction Type: Add nuance

Recommended Replacement Text:
"Per arkona's BLADE//runner applications documentation (vendor-stated): IPA supports >16,000 inputs and 12,000 outputs with a quoted 2-sample total delay."

## Claim ID: C012
Report Section: Recent Activity — EASY-IP TVBEurope Best of Show
Original Claim: "EASY-IP received TVBEurope Best of Show recognition at NAB 2025."

Assessment: Confirmed true

Reasoning:
HD Pro Guide is cited and the award is a real Future Publishing/TVBEurope recognition program. Properly sourced.

Evidence Sources:
- hdproguide.com (cited)

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C013
Report Section: 1.1 — manifold "90% lower power than comparable CPU systems"
Original Claim: "manifold also publicly claims roughly 90% lower power than comparable CPU systems; treat that as a vendor claim rather than an independently benchmarked result."

Assessment: Confirmed (caveat already correct)

Reasoning:
The report already correctly characterizes this as a vendor claim. Keep.

Evidence Sources:
- 400GbE PR (cited)

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C014
Report Section: 2.6 — SRT, NDI, SCTE 35/104, ETSI TR 101290 marked Unknown
Original Claim: These standards are marked Unknown rather than asserted absent.

Assessment: Confirmed true (good practice)

Reasoning:
This is exactly the discipline `prompt_qc.md` requires — "not publicly documented" is not asserted as "does not exist." Keep.

Evidence Sources:
- multiple cited

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C015
Report Section: 8.4 — "manifold CLOUD publicly launched April 16, 2023"
Original Claim: manifold CLOUD was launched at NAB 2023.

Assessment: Confirmed true

Reasoning:
Consistent with the cited arkona announcement and trade-press coverage of NAB 2023.

Evidence Sources:
- arkonatech.com/newsdetails_4_44/ (cited)

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C016
Report Section: 3.5 — Identity / access (TAG vs competitor)
Original Claim: "TAG's baseline includes ISO 27001, SAML, and user-group controls. Equivalent public documentation was not confirmed in the reviewed Arkona / Manifold materials."

Assessment: Partially supported — the absence claim is fine, but tone leans negative

Reasoning:
TAG's claims are excluded from QC per instructions. The competitor-side conclusion ("equivalent ... not confirmed") is properly worded and avoids hallucinating absence. Keep.

Evidence Sources:
N/A on TAG side; arkona/manifold sources cited.

Correction Type: Keep

Recommended Replacement Text:
KEEP

## Claim ID: C017
Report Section: 2.7 / 8.4 — January 7, 2026 LA deployment
Original Claim: "arkona publicized a large Los Angeles deployment built with 24 AT300 cards, a manifold multiviewer, more than 250 inputs across 54 UHD monitor outputs, and 64 simultaneous UDX services; arkona said the architecture was being replicated in London. Customer name was withheld."

Assessment: Partially true

Reasoning:
The figures come from arkona's own newsroom item. They are vendor-stated and the customer is anonymized, which the report acknowledges. No correction needed beyond noting that the "London replication" line is a forward-looking arkona statement rather than a confirmed deployment.

Evidence Sources:
- arkonatech.com/newsdetails_4_104/ (cited)

Correction Type: Add nuance

Recommended Replacement Text:
"arkona's January 7, 2026 newsroom item describes an unnamed Los Angeles deployment using 24 AT300 cards, a manifold multiviewer, more than 250 inputs across 54 UHD monitor outputs, and 64 simultaneous UDX services. arkona also stated the architecture was being replicated in London; the London project is forward-looking per arkona and not yet independently confirmed."

# MAJOR_ERRORS

- **C001 — Truncated opening sentence:**
  - What is wrong: The body of the report opens with "s the manifold CLOUD processing layer under CEO and co-founder Aliaksei Shauchenka." The leading words are missing, and Section 1.1 has no header.
  - Why it is wrong: Almost certainly a merge-step artifact; it produces a broken first sentence and a missing section header.
  - What the corrected statement should say: Insert a "### 1.1 — Executive Overview" header and rewrite the lead-in as: "Arkona technologies GmbH builds the BLADE//runner / AT300 IP infrastructure platform. Manifold technologies GmbH builds the manifold CLOUD processing layer under CEO and co-founder Aliaksei Shauchenka."

# UNSUPPORTED_OR_SPECULATIVE

- **C002** — Problem: vendor-stated superlative ("one of the world's largest") presented inside a TAG-internal narrative without quotation marks. Action: rewrite to quote arkona explicitly and label the superlative as vendor characterization.
- **C004** — Problem: 512 PIPs per head, sub-frame delay, and ST 2110-20 mosaic output are single-source vendor claims. Action: soften with "per manifold's website (vendor-stated, not independently benchmarked)."
- **C005** — Problem: arkona founding year of 2011 (LinkedIn) is internally inconsistent with the 2012 OEM start date arkona itself publishes. Action: soften to "approximately 2011–2012" or verify.
- **C006** — Problem: 16,000×12,000 audio matrix and 52s/42s delay storage figures need a clearer primary citation; the audio number jumps from 6k×6k in the brochure to 16k×12k in EASY-IP without explanation. Action: add source and reconcile, or remove the specific figures.
- **C007** — Problem: Channel Seven is sourced only to arkona's own retrospective page and is treated as a third-party reference comparable to Cloudbass. Action: downgrade or remove.
- **C011** — Problem: 2-sample total delay for IPA is a notable spec presented without nuance. Action: label as vendor-stated.
- **C017** — Problem: London replication of the LA deployment is a forward-looking vendor statement. Action: explicitly mark as forward-looking.

# COMPETITOR_ANALYSIS_QA

## Does the report actually perform competitor analysis?
Yes.

## What is strong?
- Genuine architectural reasoning: PAC/FPGA dependency, the two-company structure, and the Lawo OEM lineage are framed as buyer-relevant risks rather than mudslinging.
- Disciplined treatment of the 4.8 Tbps anomaly and the 90%-power claim — both flagged as vendor-supplied and not load-bearing.
- Clear honesty about where the competitor is stronger (latency claim, density, SDI coexistence inside the production core, JPEG-XS bundling).
- Strong objection-handling section that does not deny competitor strengths.
- Proper "Unknown" treatment of NDI / SRT / SCTE 35/104 / ETSI TR 101290 instead of asserting absence.

## What is weak?
- The opening sentence is truncated and Section 1.1 has no header (visible structural defect).
- Several specific competitor specs are taken at face value from a single vendor source (PIPs per head, latency ceiling, IPA 2-sample delay, audio matrix, EASY-IP delay buffers) without explicit "vendor-stated" labeling.
- "Channel Seven" is grouped with Cloudbass as a public reference even though it is sourced only to arkona's own retrospective page.
- The arkona founding year inconsistency (2011 LinkedIn vs. 2012 OEM start) is unaddressed.
- The 4.8 Tbps reconciliation discussion stops at "unreconciled" without exploring whether it could be a unidirectional vs. bidirectional measurement difference.

## What is missing?
- Lawo's own current product strategy in the V__matrix/V_line space post-2023 — useful for buyers asking "what does my Lawo-era system do now?"
- Any mention of competitive pressure from other ST 2110 production-fabric vendors (Imagine, Ross, Grass Valley AMPP, Lawo HOME) that overlap EASY-IP's pitch and may also figure in the same RFPs.
- Service & support footprint detail (24/7? regional FE coverage? SLA terms?) — frequently a deciding factor for Tier-1 sports buyers.
- HDR pipeline depth for live (HLG, PQ, dynamic metadata) beyond a single reference to 3D-LUT HDR/SDR conversion.

## Bias / tone issues
Credible but uneven. The TAG-strength sections are appropriately disclosed as based on TAG-supplied internal data. Tone is fair: the report repeatedly grants the competitor strengths (density, latency, SDI bridging, NEP reference, modern API). Some pillar copy in Section 4 leans slightly salesy ("safer long-term platform," "broader infrastructure agenda"), but it is balanced by acknowledgments of competitor strength in the same sections. No "trashing" of the competitor.

# REVISION_INSTRUCTIONS_FOR_EDITOR

## Keep unchanged
- C003 (density table — caveat already applied)
- C008 ("world's first" IaC — already labeled vendor claim)
- C009 (Joe LoGrasso — already flagged stale)
- C010 (Lawo OEM end date)
- C012 (TVBEurope Best of Show NAB 2025)
- C013 (90% lower power — already labeled vendor claim)
- C014 (NDI/SRT/SCTE/TR 101290 marked Unknown)
- C015 (manifold CLOUD launch date)
- C016 (TAG vs competitor identity/access framing)

## Rewrite
- C001: Insert the missing Section 1.1 header and rewrite the truncated opening sentence as proposed in the Recommended Replacement Text.
- C002: Reframe NEP scale as vendor-stated, with arkona's superlative in quotation marks.
- C007: Separate Cloudbass (third-party trade press) from Channel Seven (vendor retrospective only); do not treat them as the same evidentiary tier.

## Remove
- None outright. Optional removal: the Joe LoGrasso row in the personnel table if no current confirmation is added, since the 2023 reference is now three years old.

## Add nuance
- C004: Label manifold MULTIVIEWER specs as vendor-stated, not independently benchmarked.
- C005: Note the 2011 (LinkedIn) vs 2012 (OEM start) discrepancy, soften to "approximately."
- C006: Either source the 16,000×12,000 audio matrix and 52s/42s delays to a specific datasheet, or soften to "large mono audio matrix and multi-second delay storage" and remove the precise numbers.
- C011: Label IPA's "2-sample total delay" as vendor-stated.
- C017: Mark the London replication of the LA deployment as forward-looking per arkona.

## Add sourcing
- C006: A primary arkona EASY-IP datasheet (PDF) for the audio matrix and delay buffers.
- C004: If available, third-party benchmark or trade-press reporting for the 512 PIPs / sub-frame latency claims; if none exists, retain the vendor-stated label permanently.
- Recent Activity Channel Seven reference: replace with a third-party article if one exists, otherwise downgrade.

## Structural improvements
- Insert the missing Section 1.1 header.
- Add a one-line bridge sentence after the intro paragraph (just after the introductory note about the merge) so the report flows directly into Section 1.1 instead of producing the truncated "s the manifold CLOUD..." artifact.
- In Section 2.3, add a footnote or inline note to the manifold MULTIVIEWER spec block that all numbers are vendor-stated and not independently benchmarked.
- In Section 6.1, the bullet on PTP/MSC and stage-box requirements is mentioned only once and should be lifted into the main TCO checklist for visibility.
- Consider adding a one-paragraph note in Section 9 about competitive pressure from Lawo HOME, Imagine, Ross, and Grass Valley AMPP as adjacent production-fabric threats — relevant context that helps the buyer evaluate Arkona/Manifold's positioning.
- Trim Pillar copy in Section 4 lightly to remove salesier phrasing ("safer long-term platform") in favor of more neutral architectural language; the underlying argument is sound and does not need the rhetorical flourish.

# REVISED_EXECUTIVE_SUMMARY

Arkona technologies GmbH and manifold technologies GmbH operate from the same Griesheim, Germany address as a tightly coordinated two-company stack rather than a merged entity. Arkona builds the BLADE//runner / AT300 IP infrastructure platform; manifold, led by CEO and co-founder Aliaksei Shauchenka, builds the manifold CLOUD processing layer including manifold MULTIVIEWER and manifold UDX. The strongest third-party-validated live-production reference is NEP, where arkona states the deployment spans the Andrews Hubs in Sydney and Melbourne with "in excess of 1,300 inputs and 500 outputs" across 59 venues; arkona's "one of the world's largest" framing is a vendor characterization. Per manifold's site, the platform supports up to 1.6 Tbps per RU on four 400 GbE COTS FPGA cards; a March 2026 PR cited 4.8 Tbps in 1RU, but that figure is unreconciled with the underlying per-card math and should not be used in planning until manifold publishes engineering detail. Density, latency, and power claims (sub-frame delay, ~90% lower power) are vendor-stated and not independently benchmarked. The Lawo V_line / V__matrix OEM exclusivity ended December 31, 2023, leaving real migration and support-boundary questions for legacy customers. Public-cloud (AWS / Azure / GCP) deployment proof for the manifold live stack is not yet documented.

# RELIABILITY_SCORES

- Factual reliability score: 7.5/10
- Competitor-analysis usefulness score: 8/10

Factual reliability is held back by (a) the truncated opening sentence and missing Section 1.1 header, (b) several single-vendor-source spec claims taken at face value without "vendor-stated" labeling, (c) the Channel Seven reference treated as parallel to Cloudbass, and (d) an unaddressed founding-year discrepancy. Where the report does fact-check, it is unusually strong (4.8 Tbps, 90% power, "world's first" IaC, NDI/SRT/SCTE Unknown). Competitor-analysis usefulness is high because the report makes substantive architectural and commercial arguments (PAC dependency, two-company support boundary, Lawo migration risk, monitoring vs production-fabric framing), grants the competitor real strengths, and gives sales concrete questions and POC criteria — not just talking points.
