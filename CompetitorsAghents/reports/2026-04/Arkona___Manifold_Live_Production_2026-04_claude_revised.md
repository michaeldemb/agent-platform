# Arkona Technologies / Manifold Technologies — Competitive Analysis (Live Production Workflow)

## Executive Summary

Arkona and manifold should be treated as a tightly integrated live-production infrastructure pairing, not a single company. Public sources show that both are separate German GmbHs at the same Griesheim address, and arkona's OEM relationship with Lawo ended on December 31, 2023. Public materials also support the current product picture: manifold CLOUD launched publicly at NAB 2023 as a COTS‑FPGA, private‑cloud/shared‑compute platform; EASY‑IP was introduced at IBC 2024 as an integrated arkona/manifold package built around BLADE//runner AT300 and manifold CLOUD. The combined offer appears strongest when a buyer wants routing, processing, SDI/IP gatewaying, and multiviewing inside one ST 2110 / JPEG‑XS‑centric production fabric.

This report does not treat every vendor performance statement as verified fact. In particular, the previously cited `4.8 Tbps` density figure is not reconciled by the underlying source and conflicts with manifold's own current `1.6 Tbps per RU` documentation. The report also avoids turning missing public documentation into absence of capability. Arkona does publicly document V//telemetry and alerting, so TAG's differentiation is framed as broader monitoring depth and greater deployment flexibility, not as if Arkona/Manifold lacks monitoring tooling. The strongest competitive questions remain support ownership across two companies, real usable density under full production conditions, public‑cloud portability, and named reference depth.

---

## 1. Company Overview

### 1.1 Identity, Leadership, and Corporate Structure
Arkona technologies GmbH and Manifold Technologies GmbH are separate German companies listed at the same Griesheim address. Arkona names Rainer Sturm as CEO and manifold names Aliaksei Shauchenka as CEO on their official sites.

Sources: [arkonatech.com](https://arkonatech.com/), [manifoldtech.tv](https://manifoldtech.tv/)

Source quality: Official site (verified).

Headcount and revenue are not publicly disclosed for either company. Public evidence supports describing both as privately held specialist vendors, but tighter revenue or headcount estimates would be speculative and are not asserted here.

---

## 2. Product Portfolio

### 2.1 Corporate Structure (Two‑GmbH Arrangement)
The two‑company structure is a verified fact, not a verified weakness. There is a tightly integrated commercial offer (EASY‑IP, joint show presence, joint customer references such as NEP), but the two entities remain legally distinct. Buyer implications are addressed in Section 7 as diligence questions rather than as evidenced failures.

Source quality: Official sites + arkona open letter.

### 2.2 Lawo OEM Lineage (2012 – December 31, 2023)
Arkona states that Lawo was its exclusive OEM partner and reseller from 2012 through December 31, 2023, marketing arkona technology under the V_line and later V__matrix brands. Arkona has since publicly committed to compatibility and transition support for legacy V__matrix customers.

Sources: [arkona open letter, January 15, 2024](https://arkonatech.com/openletter/); [arkona Benelux expansion, November 8, 2022](https://arkonatech.com/newsdetails_4_18/)

Source quality: Official press / open letter (verified).

### 2.3 Core Platform: BLADE//runner, manifold CLOUD, EASY‑IP
Public materials describe manifold CLOUD as a COTS‑FPGA, private‑cloud/shared‑compute live‑production platform introduced at NAB 2023. Public materials also describe EASY‑IP as an AT300‑based integrated arkona/manifold package introduced at IBC 2024 — combining BLADE//runner AT300 hardware with manifold CLOUD orchestration. EASY‑IP won the TVBEurope Best of Show award at NAB 2025.

Recent activity in the public record includes:
- A reseller agreement with netorium (Nov 2025) and a NEJ Japan partnership (Nov 2025).
- BLADE//runner 2.8 with CORE+MAX licensing (Oct 2025).
- A Los Angeles deployment using 24 AT300 cards (Jan 2026).
- A joint intoPIX/arkona milestone doubling JPEG‑XS density (Sep 2025).
- Cloudbass IP OB trucks announced as a hybrid remote workflow using arkona and manifold (May 2025).

I did not find a named hyperscaler (AWS, Azure, GCP) deployment example for the live multiviewer stack in the reviewed official sources.

Sources: [manifold CLOUD launch at NAB 2023](https://arkonatech.com/newsdetails_4_44/); [EASY‑IP page](https://bladerunner.arkonatech.com/easy-ip/); [EASY‑IP IBC 2024 announcement](https://arkonatech.com/newsdetails_4_76/); [HD Pro Guide — EASY‑IP TVBEurope Best of Show NAB 2025](https://www.hdproguide.com/easy-ip-from-arkona-technologies-wins-futures-best-of-show-award-at-nab-2025-presented-by-tvbeurope/); [intoPIX / arkona JPEG‑XS density](https://www.businesswire.com/news/home/20250901770624/en/intoPIX-and-arkona-technologies-Double-JPEG-XS-Density-for-Next-Generation-IP-Broadcast-Workflows); [Cloudbass IP OB trucks](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/).

Source quality: Official site + official press release + trade press.

### 2.4 Public Reference Depth
NEP is the clearest named flagship live‑production reference in the reviewed public materials. NEP has publicly described its global fleet and Network Center work with arkona/manifold, and arkona has retrospectively cited additional customer engagements, including Channel Seven. Several other recent deployment stories remain anonymous or lightly detailed, which limits independent validation of scale.

Sources: [NEP's Path to IP includes arkona and manifold](https://arkonatech.com/newsdetails_4_84/); [NEP Platform launch](https://www.nepgroup.com/resources/nep-platform-set-to-transform-media-infrastructure-and-production-workflows); [TV Tech — NEP integrates arkona/manifold](https://www.tvtechnology.com/news/nep-to-integrate-arkona-manifold-ip-technologies-in-global-fleet-network-center); [arkona 2025 retrospective](https://arkonatech.com/newsdetails_4_102/).

Source quality: Mix of official, partner, and trade press.

### 2.6 Adjacent Capability Coverage
In the reviewed public materials, I did not find evidence of dedicated contribution monitoring, playout monitoring, distribution monitoring, OTT observability, file‑based QC, or compliance‑monitoring products. These should be treated as unverified gaps rather than confirmed absences unless stronger external evidence is obtained.

Source quality: Inference from absence in reviewed public sources — explicitly flagged as unverified.

---

## 3. Capability Comparison vs TAG (Live Production scope)

### 3.2 Monitoring Breadth and Positioning
Arkona / Manifold's public positioning is infrastructure‑first rather than monitoring‑first. Arkona does document V//telemetry with dashboards, clustering, and alerting to endpoints on its BLADE//runner applications page, so TAG's differentiation is best framed as breadth and depth of monitoring coverage and as monitoring‑centric product focus, not as the absence of monitoring tooling at arkona.

Source: [BLADE//runner applications page](https://bladerunner.arkonatech.com/applications/)

Source quality: Official site (verified).

### 3.3 Density and Throughput Claims
Manifold publicly claims support for 400GbE COTS FPGA cards. Its current official site documents up to 400 Gbps per card and up to four cards per server, yielding up to 1.6 Tbps per RU. A March 30, 2026 press release also cited 4.8 Tbps in a 1RU server, but that figure is internally inconsistent with the per‑card and per‑server numbers in the same source and should be treated as unverified until clarified.

Sources: [manifoldtech.tv](https://manifoldtech.tv/); [Manifold 400GbE press release / TV Tech](https://www.tvtechnology.com/production/manifold-to-feature-support-for-400gbe-cots-fpga-accelerator-cards-at-2026-nab-show); [Xpresso Communications version](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/).

Source quality: Official site (1.6 Tbps) vs forward‑looking PR (4.8 Tbps, unreconciled).

### 3.4 Deployment Flexibility and Cloud Portability
Public materials emphasize private‑cloud and on‑prem FPGA deployments. I did not find a named AWS, Azure, or GCP deployment example for the live multiviewer stack in the reviewed public sources. TAG's differentiation here can be framed around documented public‑cloud deployments and a software‑only, hardware‑agnostic architecture, rather than as a claim that arkona/manifold is incapable of cloud deployment.

Source quality: Confirmed (private‑cloud emphasis), unverified (named hyperscaler deployments).

### 3.6 Reference Depth
NEP is a clear, named, multi‑site reference. Public reference depth beyond NEP is real but uneven — some announcements (e.g., Cloudbass, Channel Seven) are confirmed; several recent deployment stories remain anonymous or lightly detailed. TAG's reference position should be argued on the basis of named, publicly documented large‑scale deployments where TAG has them, rather than by characterizing arkona's reference base as essentially anonymous.

Source quality: Mixed — strong for NEP, weaker for the long tail.

---

## 4. Workflow Fit (Live Production)

The arkona / manifold stack reads as well aligned with live‑production buyers who want:
- An ST 2110 / JPEG‑XS‑centric IP fabric with integrated routing, processing, gatewaying, and multiviewing.
- A COTS‑FPGA acceleration model rather than purpose‑built broadcast hardware.
- A "single integrated package" buying motion via EASY‑IP or BLADE//runner + manifold CLOUD.
- Private‑cloud or on‑prem deployment with optional shared‑compute elasticity.

Workflows where the public evidence is thinner and where TAG's positioning is stronger include named large‑scale public‑cloud deployments, broad cross‑workflow monitoring (contribution, playout, distribution, OTT), and consolidated alarm/observability reporting across heterogeneous infrastructure. These contrasts should be drawn from TAG's documented capability rather than from inferred competitor absence.

---

## 5. Strengths and Weaknesses (Evidence‑Disciplined)

### 5.1 Strengths (Verified)
- Tightly integrated arkona + manifold stack with a single co‑marketed package (EASY‑IP) and award recognition at NAB 2025.
- Documented COTS‑FPGA architecture supporting up to 1.6 Tbps per RU on the current official site.
- A named flagship live‑production reference at NEP, plus additional public references (Cloudbass, Channel Seven retrospective, NEJ Japan, netorium).
- Active product cadence: BLADE//runner 2.8 with CORE+MAX licensing (Oct 2025), BLADE//planner at NAB 2026, JPEG‑XS density milestone with intoPIX (Sep 2025).

### 5.2 Areas to Probe (Inferred or Unverified, Framed as Diligence)
- Vendor performance claims: the 4.8 Tbps figure is unreconciled; buyers should request an engineering note or datasheet that ties per‑card, per‑server, and per‑RU numbers together under stated codecs and conditions.
- Monitoring breadth: arkona documents V//telemetry, but the public record does not show a TAG‑class observability portfolio across contribution, playout, distribution, and OTT.
- Public‑cloud portability: emphasis is on private cloud and on‑prem FPGA; named hyperscaler deployments are not in the reviewed public materials.
- Adjacent products (file QC, compliance monitoring, OTT observability): not identified in reviewed public materials, but should not be presented to a buyer as confirmed absences.

---

## 6. Commercial Posture

Pricing is not publicly disclosed. The visible commercial pattern is integrated‑package selling (EASY‑IP) layered with software licensing tiers (CORE+MAX referenced in BLADE//runner 2.8). Commercial estimates of revenue, deal size, and team size are not asserted here because they are not supported by primary disclosure.

---

## 7. Strategic Risks and Buyer Diligence

These items are framed as questions a buyer should answer in writing during procurement, not as demonstrated failures.

1. **Two‑company support structure.** Because arkona and manifold are separate GmbHs marketing a tightly integrated stack, buyers should request written clarity on support ownership, escalation paths, roadmap ownership, and contractual coverage that spans both entities. I did not find public evidence of an actual support dispute.
2. **Acquisition / control risk.** Both entities are private; there is no publicly documented master agreement linking their futures. A buyer with multi‑year horizons should ask both companies for a written statement on continuity of integration in the event of an acquisition or change of control of either entity.
3. **Verified throughput under load.** Density numbers in marketing should be reconciled against an engineering datasheet that specifies codec, channel count, redundancy, and failover assumptions before being used in TCO modeling.
4. **Public‑cloud portability.** If the buyer's roadmap requires named AWS, Azure, or GCP deployment, ask for a named, contactable reference; the reviewed public materials do not provide one for the live multiviewer stack.
5. **Reference contactability.** Beyond NEP, ask explicitly for additional contactable customer references at production scale to validate the long tail of anonymous announcements.
6. **Monitoring scope.** If the requirement spans contribution, playout, distribution, and OTT observability, ask for documented product coverage rather than relying on V//telemetry as a general substitute.
7. **FPGA supply‑chain considerations.** Arkona/manifold's COTS‑FPGA approach depends on a small number of FPGA suppliers; long‑horizon buyers may ask for written supply continuity assurances given recent FPGA market consolidation.

---

## 8. Sales Plays and Objection Handling (Evidence‑Anchored)

These plays are intentionally framed around verified TAG capability and verified gaps in the public record, not around inferred competitor absence.

- **Monitoring breadth play.** Lead with TAG's cross‑workflow monitoring footprint (live, contribution, playout, distribution, OTT) and its consolidated alarm view, with specific named TAG references. Acknowledge V//telemetry rather than dismiss it; differentiate on breadth and operations‑centric design.
- **Cloud portability play.** Lead with named TAG public‑cloud deployments. Position arkona/manifold accurately as private‑cloud/on‑prem strong, not as cloud‑incapable.
- **Single‑vendor accountability play.** Frame TAG's single‑vendor ownership as a procurement and support advantage, and convert the two‑GmbH question into a written diligence ask rather than an attack.
- **Density honesty play.** Avoid comparing TAG numbers to the 4.8 Tbps PR figure. Reference manifold's own 1.6 Tbps per RU site documentation, and ask for an engineering datasheet under matched conditions.
- **TCO at 1,000+ channel scale.** Use TAG's documented large‑scale references (e.g., Telstra/Mediahub‑class deployments where publicly cited) to ground the TCO conversation rather than relying on competitor inference.

Anticipated buyer objections and disciplined responses:

- *"Arkona/manifold gives us routing, processing, and multiviewing in one fabric — why split monitoring out?"* — Acknowledge the integration value, then differentiate on breadth of monitoring across workflows the integrated fabric does not cover, and on independent observability as an operational‑risk control.
- *"V//telemetry already gives us alarms."* — Acknowledge the capability, then differentiate on cross‑workflow scope, operator UX, alarm correlation, and named reference depth in monitoring‑specific deployments.
- *"We're going on‑prem / private‑cloud anyway, so cloud portability does not matter."* — Accept the framing for that buyer; reposition cloud portability as a future‑proofing option, not a current requirement.

---

## 9. Sources

Verified primary sources:
- [arkona official site](https://arkonatech.com/)
- [manifold official site](https://manifoldtech.tv/)
- [arkona open letter, January 15, 2024](https://arkonatech.com/openletter/)
- [arkona Benelux expansion, November 8, 2022](https://arkonatech.com/newsdetails_4_18/)
- [manifold CLOUD launch at NAB 2023](https://arkonatech.com/newsdetails_4_44/)
- [EASY‑IP page](https://bladerunner.arkonatech.com/easy-ip/)
- [EASY‑IP IBC 2024 announcement](https://arkonatech.com/newsdetails_4_76/)
- [BLADE//runner applications page](https://bladerunner.arkonatech.com/applications/)
- [NEP's Path to IP includes arkona and manifold](https://arkonatech.com/newsdetails_4_84/)
- [NEP Platform launch](https://www.nepgroup.com/resources/nep-platform-set-to-transform-media-infrastructure-and-production-workflows)
- [arkona 2025 retrospective](https://arkonatech.com/newsdetails_4_102/)

Trade press and partner sources:
- [SVG Europe — IBC2025 arkona and Manifold to showcase IP core infrastructure and multiviewers](https://www.svgeurope.org/blog/news-roundup/ibc2025-arkona-and-manifold-technologies-to-showcase-ip-core-infrastructure-solutions-and-multiviewers/)
- [TV Tech — NEP to integrate arkona/manifold IP technologies](https://www.tvtechnology.com/news/nep-to-integrate-arkona-manifold-ip-technologies-in-global-fleet-network-center)
- [TV Tech — Manifold 400GbE COTS FPGA accelerator support at NAB 2026](https://www.tvtechnology.com/production/manifold-to-feature-support-for-400gbe-cots-fpga-accelerator-cards-at-2026-nab-show)
- [Broadcast Industry News — arkona BLADE//planner at NAB 2026](https://www.broadcastindustrynews.co.uk/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/)
- [Business Wire — intoPIX and arkona double JPEG‑XS density](https://www.businesswire.com/news/home/20250901770624/en/intoPIX-and-arkona-technologies-Double-JPEG-XS-Density-for-Next-Generation-IP-Broadcast-Workflows)
- [SVG Europe — sit‑down with Rainer Sturm](https://www.svgeurope.org/blog/headlines/svg-europe-sit-down-arkona-technologies-gmbhs-rainer-sturm-discusses-remote-production-and-the-future-of-ip/)
- [HD Pro Guide — EASY‑IP TVBEurope Best of Show NAB 2025](https://www.hdproguide.com/easy-ip-from-arkona-technologies-wins-futures-best-of-show-award-at-nab-2025-presented-by-tvbeurope/)
- [SVG — Cloudbass IP OB trucks support hybrid remote workflow with arkona and manifold](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/)
- [Xpresso Communications — Manifold 400GbE NAB 2026 release](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/)
- [Xpresso Communications — Manifold expands sales presence in Europe (Nick Tucker)](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/)
