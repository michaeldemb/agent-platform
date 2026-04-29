# TAG Video Systems Competitive Analysis

## Arkona / Manifold

**Competitive Workflow:** Live Production  
**Document version:** 1.1  
**Date:** April 29, 2026  
**Classification:** For internal use only

**Source note:** Competitor-side claims below are sourced to public links inline. Where public sources conflict or remain unreconciled, this report defaults to the more conservative interpretation and flags the issue for follow-up. TAG-side capability statements are based on TAG reference data supplied for this report in April 2026 plus the corporate site [TAG Video Systems](https://tagvs.com) (accessed April 29, 2026), and are not independently verified by public third-party sources.

---

## SECTION 1: EXECUTIVE COMPETITIVE SUMMARY

### 1.1 — The Competitive Threat

Arkona / Manifold is a tightly coupled two-company live-production stack rather than a single product line. Both are private German GmbHs at a shared Griesheim address: arkona technologies supplies the BLADE//runner / AT300 IP infrastructure under CEO Rainer Sturm, and manifold technologies supplies the manifold CLOUD processing layer under CEO and co-founder Aliaksei Shauchenka. manifold MULTIVIEWER is publicly documented at up to 512 PIPs per head, with no more than 1 frame/field input-to-output delay and ST 2110-20 mosaic output. The strongest named live-production reference is NEP, where public material describes manifold CLOUD and BLADE//runner across NEP’s global IP OB fleet and the Andrews Hubs in Sydney and Melbourne as a multiviewer deployment “one of the world’s largest,” with in excess of 1,300 inputs and 500 outputs across 59 connected venues. ([arkona official site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold official site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025)

The live-production portfolio TAG will run into is:

| Product | Architecture type | Primary live-production use case |
|---|---|---|
| **manifold CLOUD / manifold MULTIVIEWER** | Software-defined platform that runs on COTS FPGA programmable acceleration cards; private-cloud/shared-compute architecture rather than general-purpose software-only deployment | Ultra-low-latency multiviewing, UDX conversion, graphics insertion, dense FPGA-accelerated live production processing ([manifold official site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023) |
| **EASY-IP** | Integrated arkona + manifold package built around BLADE//runner AT300 plus manifold CLOUD | Pre-integrated routing, processing, multiviewing, sync, audio, and JPEG-XS for IP studios and OB/remote production migrations ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026; [IBC 2024 announcement](https://arkonatech.com/newsdetails_4_76/) 2024) |
| **BLADE//runner / AT300** | FPGA-based software-defined infrastructure platform with APP-based functions | IP gatewaying, routing, frame sync, audio processing, JPEG-XS, timing, control/orchestration, and the AT300 hardware footprint that underpins EASY-IP and now supports manifold multiviewer deployment directly on installed blades ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [AT300 support announcement](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026) |

Their joint EASY-IP package targets broadcasters moving from SDI to ST 2110 with a pre-integrated routing-plus-processing-plus-multiviewing path. Public density and power claims are aggressive and well publicized: manifold’s current official site documents up to **400 Gbps per card** and up to **four cards per server**, yielding up to **1.6 Tbps per RU**. A March 30, 2026 NAB 2026 press release also cited **4.8 Tbps** in a 1RU server, but that figure is not reconciled by the underlying per-card/per-server math and should be treated as an unreconciled vendor claim until clarified. manifold also publicly claims roughly 90% lower power than comparable CPU systems; treat that as a vendor claim rather than an independently benchmarked result. The legacy Lawo OEM exclusivity for V_line / V__matrix ended December 31, 2023, leaving real support-boundary and migration questions for Lawo-era customers. Public-cloud (AWS/Azure/GCP) deployment proof for the manifold live stack remains unconfirmed in current public materials. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026; [manifold official site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026; [arkona open letter](https://arkonatech.com/openletter/) January 15, 2024)

**Key threat narrative TAG sales will hear:** “Why buy a separate live multiviewer plus routing plus conversion layer when Arkona / Manifold gives you a purpose-built, FPGA-accelerated live-production fabric with huge density, low power, integrated control, and published sub-frame performance claims?” ([manifold official site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026)

### 1.2 — TAG's Strategic Position

Against Arkona / Manifold in **Live Production**, TAG’s architectural edge is not “we also do routing.” It is that TAG gives production teams **multiviewing plus live confidence monitoring plus alarming plus operational analytics on one software platform that is independent of a specific PAC/FPGA hardware stack, independent of AT300, and independent of a vendor-specific production-fabric decision**. That matters when a customer wants fast deployment across multiple rooms, remote-production hubs, mixed compressed/uncompressed feeds, or future expansion into broader monitoring without swapping platforms. (TAG reference data supplied for this report, April 2026; [TAG Video Systems](https://tagvs.com), accessed April 29, 2026)

**30-second elevator pitch for a live-production buyer:**  
If the requirement is a live multiviewer that also becomes your confidence-monitoring and operational-visibility layer, TAG is the safer long-term platform. You get software-based live multiviewing on COTS or cloud, support across compressed and uncompressed workflows, and a control/analytics layer that is already proven at major live events and large-scale remote production footprints. Arkona / Manifold is credible when the customer wants an AT300-centered live-production core with very high published FPGA density; TAG wins when the customer wants live multiviewing without locking the entire architecture to a specific acceleration card ecosystem, and when the buyer also needs monitoring depth, alarms, and expansion headroom beyond the mosaic. (TAG reference data supplied for this report, April 2026; [TAG Video Systems](https://tagvs.com), accessed April 29, 2026; [manifold official site](https://manifoldtech.tv/) current page, accessed April 29, 2026)

**Core differentiator in one sentence:**  
**TAG delivers live-production multiviewing as part of a broader software-only monitoring and analytics platform, while Arkona / Manifold delivers a purpose-built FPGA-accelerated live-production fabric whose strengths are real but whose deployment model is materially narrower.**

---

## SECTION 2: COMPETITOR OVERVIEW

### 2.1 — Company Profile

| Item | Arkona | Manifold | Notes |
|---|---|---|---|
| **Company name / HQ** | arkona technologies GmbH, Im Leuschnerpark 4, 64347 Griesheim, Germany ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026) | manifold technologies GmbH, Im Leuschnerpark 4, 64347 Griesheim, Germany ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | The shared address reinforces how closely the two firms go to market. |
| **Employee count** | LinkedIn lists arkona in the **11-50 employees** band and founded in 2011. ([arkona LinkedIn](https://de.linkedin.com/company/arkonatech) current page, accessed April 29, 2026) | Not confirmed in published documentation reviewed. Public materials show a small executive footprint and recent commercial hiring, but no official size band was found on the company website. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [Nick Tucker hire](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/) February 9, 2026) | Combined team size appears to be low dozens at most, but that is an inference, not a published figure. |
| **Estimated revenue range** | Not publicly disclosed. Conservative inference only: arkona appears to be a small private infrastructure vendor, likely below large-vendor scale, based on its private GmbH status, 11-50 employee LinkedIn band, and channel-led expansion model. ([arkona LinkedIn](https://de.linkedin.com/company/arkonatech) current page, accessed April 29, 2026; [arkona site](https://arkonatech.com/) current page, accessed April 29, 2026) | Not publicly disclosed. Conservative inference only: manifold appears to be even smaller than arkona, with revenue likely dependent on a small number of high-value infrastructure deals and partner-led deployments. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [manifold Europe hire](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/) February 9, 2026) | **Practical takeaway:** use “small private specialist vendor” rather than a hard dollar figure in field conversations unless TAG obtains better commercial intelligence. |
| **Ownership structure** | Private German GmbH; no public parent or funding event found in reviewed sources. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026) | Private German GmbH; no public parent or funding event found in reviewed sources. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | No PE/public-company structure identified. |
| **Core business lines beyond multiviewing** | IP routing, gatewaying, frame sync, timing, audio routing/mixing/DSP, JPEG-XS, color conversion, video mixing/keying, orchestration, telemetry. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025) | Multiviewing, UDX conversion, graphics insertion, HDR/SDR color conversion, private-cloud/shared-compute orchestration. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [AT300 multiviewer/HDR-SDR update](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026) | Arkona is the broader infrastructure stack; manifold is the live-production processing/multiviewing overlay. |
| **Key products across full portfolio** | BLADE//runner, AT300, BLADE//master, BLADE//planner, EASY-IP, and the BLADE//runner CORE/MAX app portfolio; the October 2025 v2.8 release names CORE as AVP, IPA, and JPEG-XS, while earlier brochures also reference JXS/JXS16 and AMIX terminology. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025; [BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) | manifold CLOUD, manifold MULTIVIEWER, manifold UDX, graphics insertion, HDR/SDR conversion, 400GbE-enabled deployment option. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026) |  |
| **Recent acquisition relevant to monitoring/multiviewing** | None found in public sources reviewed. | None found in public sources reviewed. | The big transition is OEM-to-direct go to market, not M&A. |

### 2.2 — Ownership History & Transition Risk

**Lineage**

1. Arkona states that from **2012 through December 31, 2023**, Lawo AG held the exclusive OEM license for arkona products marketed under the **V_line** and **V__matrix** names. ([arkona open letter](https://arkonatech.com/openletter/) January 15, 2024)
2. Arkona’s 2022-2023 announcements show the company shifting from a “pure OEM & development company” to direct sales, support, and partner-led market coverage under the arkona brand. ([Benelux expansion](https://arkonatech.com/newsdetails_4_18/) November 8, 2022; [US sales partner](https://arkonatech.com/newsdetails_4_22/) January 10, 2023)
3. **manifold CLOUD** was launched publicly in April 2023 as a joint arkona/manifold live-production cloud infrastructure ecosystem. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023)
4. By 2024-2026, the combined go-to-market story had hardened into **EASY-IP** and shared boothing/partner announcements, with manifold also extending directly onto the AT300 installed base. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026; [AT300 multiviewer support](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026)

**Strategic implications**

- This is **not** an acquisition-integration story. It is a **two-company dependency story plus a legacy OEM unwind**. That is a different kind of risk. Customers need clarity on which company owns which roadmap layer, how support is escalated, and what happens if a multiviewing issue crosses arkona infrastructure and manifold application boundaries. ([arkona open letter](https://arkonatech.com/openletter/) January 15, 2024; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)
- The Lawo OEM history matters because it means some incumbent customers may have deployed arkona technology without thinking of it as “arkona.” Arkona’s own 2025 language says the company had powered major OEM solutions “behind the scenes” before operating under its own name with direct control of roadmap and user experience. ([BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025; [year-end 2025 review](https://arkonatech.com/newsdetails_4_102/) 2025 retrospective page, accessed April 29, 2026)
- Internal overlap is not between two acquired multiviewer products inside one conglomerate; it is between **legacy Lawo-branded OEM installs**, **current arkona-branded infrastructure**, and **manifold’s newer multiviewer/application layer**. That raises migration, API-compatibility, and support-boundary questions. Arkona’s open letter explicitly says AT300 fits existing V__matrix frames and uses compatible rear plates/API paths for some legacy users. ([arkona open letter](https://arkonatech.com/openletter/) January 15, 2024)

**Risk narrative TAG can use**

Ask the customer to make Arkona / Manifold answer five things in writing:

- Which company owns the multiviewer roadmap versus the core infrastructure roadmap?
- How is support handled when an issue spans AT300 hardware, BLADE//runner infrastructure, and manifold MULTIVIEWER software?
- What is the long-term plan for Lawo-era V__matrix/V_line customers who need expansion or migration?
- Which APIs, control integrations, and layout assets are portable across legacy Lawo installs, direct arkona installs, and new manifold-on-AT300 deployments?
- What contractual protection does the buyer get if one of the two companies changes product focus?

### 2.3 — Product Profiles

#### Product: manifold CLOUD / manifold MULTIVIEWER / manifold UDX

| Field | Details |
|---|---|
| **Architecture** | Service-oriented software-defined media-processing platform running on COTS FPGA programmable acceleration cards; not a pure CPU software-only stack. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| **Form factor** | No proprietary chassis publicly documented. manifold’s current site documents up to **400 Gbps per card** and up to **four cards per server**, yielding up to **1.6 Tbps per RU**. A March 30, 2026 press release also cited **4.8 Tbps** in a 1RU server, but that higher figure is unreconciled with the published per-card/per-server math and should be treated as an unverified vendor claim pending clarification. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026) |
| **Deployment model** | Private-cloud/shared-compute clusters on COTS FPGA servers; public-cloud hyperscaler deployment not confirmed in published materials reviewed. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| **Installed base** | Not publicly quantified. Named reference: NEP, with manifold CLOUD and BLADE//runner deployed across NEP’s global IP OB fleet and the Andrews Hubs in Sydney and Melbourne, connecting 59 sporting venues. Public material describes the multiviewer deployment as “one of the world’s largest,” with in excess of 1,300 inputs and 500 outputs; 2026 material also cites unnamed large enterprise/esports deployments. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025; [ISE 2026 case study](https://arkonatech.com/newsdetails_4_104/) January 7, 2026) |
| **Key technical specs** | manifold MULTIVIEWER is documented at up to **512 PIPs per head**, including UHD sources, with **no more than 1 frame/field delay** from input to output; output is a **3G or UHD mosaic as ST 2110-20**. manifold UDX converts HD/Full HD/UHD ST 2110-20 sources. Current official material cites sub-frame latency, self-healing clusters, auto-provisioning, and multi-vendor PAC support. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| **Launch / latest major public update** | Public launch at NAB 2023; major public updates in March-April 2026 included 400GbE support, NEP Platform deployment, direct AT300 multiviewer support, and 3D-LUT HDR/SDR conversion. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026; [NEP Platform integration](https://xpressocommunications.com/client-news/manifold-partners-with-nep-group-for-fpga-accelerated-software-defined-production-at-scale/) April 7, 2026; [AT300 multiviewer/HDR-SDR update](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026) |
| **Target use case / segment** | Tier-1 live sports, entertainment, news, remote production hubs, and other dense IP live workflows that value deterministic low latency plus private-cloud orchestration. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026) |
| **Pricing model** | Not publicly disclosed. Commercial structure appears quote-based, infrastructure-led, and tied to chosen FPGA hardware plus software functionality. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| **Key executive sponsor / product lead** | Aliaksei Shauchenka, CEO and co-founder of manifold technologies GmbH. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [Nick Tucker hire release](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/) February 9, 2026) |

#### Product: EASY-IP

| Field | Details |
|---|---|
| **Architecture** | Pre-certified integrated package combining arkona’s BLADE//runner / AT300 with manifold CLOUD. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026) |
| **Form factor** | Built around AT300 cards with dual 100GE interfaces and 16x16 UHD-capable SDI I/O; scales using 100GE/400GE switching and distributed compute. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026) |
| **Deployment model** | On-prem/private-cloud IP production infrastructure; presented as a ready-to-deploy broadcast package rather than SaaS. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026) |
| **Installed base** | Not publicly quantified; named public reference crossover includes NEP, where public material describes BLADE//runner and manifold CLOUD across NEP’s global IP OB fleet and the Andrews Hubs in Sydney and Melbourne, and 2025-2026 partner announcements positioned EASY-IP heavily in Japan and Asia-Pacific. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025; [BroadcastAsia 2025](https://arkonatech.com/newsdetails_4_90/) May 6, 2025; [NEJ partnership](https://arkonatech.com/newsdetails_4_94/) November 4, 2025) |
| **Key technical specs** | Routing, processing, multiviewing, automatic A/V alignment, frame sync, audio SRC, 16,000 x 12,000 mono audio routing, JPEG-XS add-ons, HDR/SDR conversion, video mixing/DSK, and manifold proxy generation from UHD to 1080p ST 2110 sources. Official material also cites delays up to 52 seconds for 1080p60 video and 42 seconds for 16-channel audio. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026; [IBC 2024 announcement](https://arkonatech.com/newsdetails_4_76/) 2024) |
| **Launch / latest major public update** | Introduced publicly around IBC 2024; EASY-IP later received **TVBEurope Best of Show** recognition at NAB 2025, then expanded through 2025-2026 with new hard-panel control support, new licensing model, and fresh channel representation. ([IBC 2024 announcement](https://arkonatech.com/newsdetails_4_76/) 2024; [HD Pro Guide — EASY-IP TVBEurope Best of Show NAB 2025](https://www.hdproguide.com/easy-ip-from-arkona-technologies-wins-futures-best-of-show-award-at-nab-2025-presented-by-tvbeurope/) undated 2025 article accessed April 29, 2026; [NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025; [NEJ partnership](https://arkonatech.com/newsdetails_4_94/) November 4, 2025) |
| **Target use case / segment** | Broadcasters moving from SDI to ST 2110 who want a bundled, routing-plus-processing-plus-multiviewing path instead of stitching vendors together. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026) |
| **Pricing model** | Not public. Structure appears solution/bundle sale plus licensing, not usage-based SaaS. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026; [BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025) |
| **Key executive sponsor / product lead** | Public-facing commercial ownership appears to sit with arkona leadership including Rainer Sturm, Erling Hedkvist, and Wiggo Evensen; no public product-manager title was found. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [NEJ partnership](https://arkonatech.com/newsdetails_4_94/) November 4, 2025) |

#### Product: BLADE//runner / AT300

| Field | Details |
|---|---|
| **Architecture** | FPGA-based software-defined platform with loadable apps. Per the October 2025 v2.8 release, licensing is split into a CORE tier covering AVP, IPA, and JPEG-XS, and a MAX tier covering DSPs, effect delays, color correction, format conversion, video mixing/keying, and loudness metering. Earlier brochures also reference JXS/JXS16, AMIX, VCC, VMK, and timing apps. ([BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025; [BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) |
| **Form factor** | 1RU frame (2 cards), 2RU frame (5 cards), 3RU frame (8 cards), plus 2RU low-noise option (2 cards). Rear plates support up to 16x16 12G-SDI/MADI plus timing I/O. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) |
| **Deployment model** | Primarily on-prem live production infrastructure; optional out-of-band management, API control, and cluster-style control/orchestration. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [BLADE//master intro](https://arkonatech.com/newsdetails_4_68/) March 22, 2024) |
| **Installed base** | Not publicly quantified. Arkona said in 2022 it already had a “huge installed base” in Benelux and later named NEP as a flagship deployment. ([Benelux expansion](https://arkonatech.com/newsdetails_4_18/) November 8, 2022; [NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025) |
| **Key technical specs** | Dual 100GbE per AT300; ST 2110, ST 2022-6, ST 2022-7, ST2042 (VC2); 6k x 6k mono audio routing in earlier-brochure IPGR/JXS terminology; JXS16 supports up to 16 UHD JPEG-XS codecs per AT300; IPA supports >16,000 inputs and 12,000 outputs with 2-sample total delay; REST/WebSocket API, NMOS IS-04/05, Ember+, Grafana-ready telemetry, hot-swappable cards/rear plates. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026) |
| **Launch / latest major public update** | Public market push began in 2022-2023; latest major public software version is **2.8** (October 20, 2025), followed by **BLADE//planner** and further NAB 2026 usability additions. ([US sales partner announcement](https://arkonatech.com/newsdetails_4_22/) January 10, 2023; [BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025; [BLADE//planner NAB 2026](https://xpressocommunications.com/client-news/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/) March 24, 2026) |
| **Target use case / segment** | Tier-1 and upper-mid-tier live broadcast infrastructure, OB trucks, IP studios, and hybrid SDI/IP plants that want routing/processing on a unified blade architecture. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) |
| **Pricing model** | License-based with a simplified **CORE + MAX** structure introduced in v2.8; exact pricing not public. ([BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025) |
| **Key executive sponsor / product lead** | Rainer Sturm, CEO; commercial ownership also visibly supported by Erling Hedkvist and Wiggo Evensen in public launches and partner announcements. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025; [NEJ partnership](https://arkonatech.com/newsdetails_4_94/) November 4, 2025) |

### 2.4 — Monitoring Capabilities At-a-Glance

| Capability | Competitor Status | Notes |
|---|---|---|
| Live production monitoring | **Partial** | Arkona documents **V//telemetry** dashboards, clustering, and alerting, and manifold clearly serves live production, but public material centers on multiviewing, routing, processing, and telemetry rather than TAG-class monitoring/probing breadth. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| Contribution monitoring | **Not offered** | No dedicated contribution-monitoring product was identified in reviewed public materials as of April 29, 2026. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| Playout monitoring | **Not offered** | No dedicated playout-monitoring product was identified in reviewed public materials as of April 29, 2026. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| Distribution monitoring | **Not offered** | No dedicated distribution-monitoring product was identified in reviewed public materials as of April 29, 2026. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| OTT / streaming monitoring | **Not offered** | No dedicated OTT observability product was identified in reviewed public materials as of April 29, 2026; current public positioning is live-production infrastructure. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| File-based QC | **Not offered** | No public file-based QC product was identified in reviewed materials as of April 29, 2026. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| Multiviewing | **Active** | This is the core competitive area: manifold MULTIVIEWER, EASY-IP, and AT300 integration. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [AT300 multiviewer support](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026) |
| Compliance recording or monitoring | **Not offered** | No public compliance-logging or broadcast-compliance platform was identified in reviewed materials as of April 29, 2026. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |

### 2.5 — Key Personnel

| Name | Title | Relevant background / strategic significance |
|---|---|---|
| **Rainer Sturm** | CEO, arkona technologies GmbH | Named as arkona CEO on official pages and in 2026 announcements. Relevant because arkona’s public messaging in 2025-2026 increasingly pushes beyond OEM history into direct platform leadership. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [ISE 2026 deployment story](https://arkonatech.com/newsdetails_4_104/) January 7, 2026) |
| **Aliaksei Shauchenka** | CEO and co-founder, manifold technologies GmbH | Named as manifold CEO on the official site and quoted throughout 2026 launch news. He is the public face of manifold’s density, FPGA, and orchestration strategy, and the co-founder attribution reinforces that manifold is founder-led rather than a hire-led overlay. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [Nick Tucker hire](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/) February 9, 2026) |
| **Erling Hedkvist** | Sales & Business Development / Business Development Manager for arkona and arkona/manifold announcements | Repeatedly quoted in product-launch and regional-expansion announcements. Important because he is likely to surface in competitive sales engagements and partner-led opportunities. ([NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025; [BroadcastAsia 2025](https://arkonatech.com/newsdetails_4_90/) May 6, 2025) |
| **Wiggo Evensen** | Sales & Partner Manager / Worldwide Partner Manager, arkona | Leads partner/channel expansion. Strategically important because Arkona / Manifold appears to scale commercially through regional partners rather than a large direct field organization. ([China expansion](https://arkonatech.com/newsdetails_4_52/) August 18, 2023; [NEJ partnership](https://arkonatech.com/newsdetails_4_94/) November 4, 2025) |
| **Nick Tucker** | Sales Manager Europe, manifold | Joined in February 2026 from Pixel Power and Evertz. Signals manifold is investing in commercial reach and understands how to recruit from established broadcast competitors. ([manifold Europe hire](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/) February 9, 2026) |
| **Joe LoGrasso** | Identified in arkona’s January 2023 US sales-partner announcement as leading US sales/marketing for arkona | The January 2023 release establishes his role in arkona’s US direct push, but current 2026 status was not re-verified in the public materials reviewed. ([US sales partner announcement](https://arkonatech.com/newsdetails_4_22/) January 10, 2023) |

### 2.6 — Technology Signals

| Standard / Integration | Status (Yes / Partial / No / Unknown) | Notes |
|---|---|---|
| ST 2110 | **Yes** | Publicly documented across BLADE//runner, EASY-IP, and manifold output/input workflows. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| ST 2022-6/7 | **Yes / Partial** | Clearly documented on arkona’s BLADE//runner apps; manifold’s own public pages emphasize ST 2110 more than ST 2022. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) |
| NDI | **Unknown** | Not confirmed in reviewed public materials as of April 29, 2026. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| JPEG XS | **Yes** | JXS and JXS16 are documented core arkona apps; EASY-IP also positions JPEG-XS as an add-on feature. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026) |
| SRT | **Unknown** | Not confirmed in reviewed public materials as of April 29, 2026. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| OTT HLS/MPEG DASH | **Unknown** | Not confirmed in reviewed public materials; current official positioning remains live-production infrastructure rather than OTT observability. ([arkona site](https://arkonatech.com/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| NMOS IS-04/IS-05 | **Yes** | Explicitly documented for BLADE//runner. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) |
| Cloud platform (AWS/Azure/GCP) | **Partial** | Public material stresses “private cloud” and COTS FPGA acceleration, but named AWS/Azure/GCP deployment proof was not confirmed in reviewed materials. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| SCTE 35/104 | **Unknown** | Not confirmed in reviewed public materials as of April 29, 2026. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| ETSI TR 101290 | **Unknown** | Not confirmed in reviewed public materials as of April 29, 2026. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) |
| Notable integrations | **Yes** | NEP Platform/TFC; hardkey router panels and SWP-08; MakeProX and Behringer control via HUI MIDI; REST/WebSocket API; Ember+; Grafana/vTelemetry. ([NEP Platform integration](https://xpressocommunications.com/client-news/manifold-partners-with-nep-group-for-fpga-accelerated-software-defined-production-at-scale/) April 7, 2026; [NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025; [BLADE//master intro](https://arkonatech.com/newsdetails_4_68/) March 22, 2024; [applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026) |

### 2.7 — Recent Activity (Last year)

- **⚠️ April 8, 2026** — manifold announced **direct AT300 multiviewer support** plus **3D-LUT HDR/SDR conversion** for NAB 2026, explicitly extending manifold MULTIVIEWER onto arkona’s installed AT300 base. — [Source](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/)
- **⚠️ April 7, 2026** — manifold announced participation in **NEP Platform**, making manifold CLOUD deployable inside NEP’s orchestration layer for mobile units, flypacks, and facilities. — [Source](https://xpressocommunications.com/client-news/manifold-partners-with-nep-group-for-fpga-accelerated-software-defined-production-at-scale/)
- **⚠️ March 30, 2026** — manifold announced **400GbE COTS FPGA support** for NAB 2026; the press release cited **4.8 Tbps** in a 1RU server, while manifold’s current site documents up to **1.6 Tbps per RU**, so the higher number requires clarification. — [PR source](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/), [official site](https://manifoldtech.tv/)
- **⚠️ March 24, 2026** — arkona announced **BLADE//planner** and further NAB 2026 usability/control enhancements to BLADE//runner. — [Source](https://xpressocommunications.com/client-news/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/)
- **⚠️ February 9, 2026** — manifold hired **Nick Tucker** as Sales Manager for Europe after prior roles at Pixel Power and Evertz. — [Source](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/)
- **⚠️ January 7, 2026** — arkona publicized a large **Los Angeles deployment** built with 24 AT300 cards, a manifold multiviewer, more than 250 inputs across 54 UHD monitor outputs, and 64 simultaneous UDX services; arkona said the architecture was being replicated in London. Customer name was withheld. — [Source](https://arkonatech.com/newsdetails_4_104/)
- **⚠️ November 25, 2025** — arkona signed **netorium** as reseller/support partner for Germany and Austria, with representation of both arkona and manifold product lines at Hamburg Open 2026. — [Source](https://xpressocommunications.com/client-news/arkona-expands-german-market-reach-with-netorium/)
- **⚠️ November 4, 2025** — arkona signed **Network Electronics Japan (NEJ)** as a reseller/support partner and positioned **EASY-IP** plus BLADE//runner 2.8 at InterBEE 2025. — [Source](https://arkonatech.com/newsdetails_4_94/)
- **⚠️ October 20, 2025** — arkona released **BLADE//runner 2.8** and changed to the **CORE + MAX** licensing model. — [Source](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/)
- **⚠️ September 1, 2025** — intoPIX and arkona announced a **JPEG-XS density milestone**, positioning it as next-generation IP workflow scale-up for broadcast deployments. — [Source](https://www.businesswire.com/news/home/20250901770624/en/intoPIX-and-arkona-technologies-Double-JPEG-XS-Density-for-Next-Generation-IP-Broadcast-Workflows)
- **May 22, 2025** — Cloudbass announced IP OB trucks supporting a **hybrid remote workflow with arkona and manifold**. — [Source](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/)
- **May 6, 2025** — arkona and manifold jointly promoted **EASY-IP** at BroadcastAsia 2025, emphasizing a pre-integrated path to ST 2110 live production. — [Source](https://arkonatech.com/newsdetails_4_90/)
- **undated (NAB 2025)** — **EASY-IP** received **TVBEurope Best of Show** recognition at NAB 2025. — [Source](https://www.hdproguide.com/easy-ip-from-arkona-technologies-wins-futures-best-of-show-award-at-nab-2025-presented-by-tvbeurope/)

---

## SECTION 3: COMPETITIVE COMPARISON — WHERE TAG WINS AND WHY

**Workflow scope note:** This section expands only the areas a live-production buyer actually cares about: transport choices for live environments, multiviewer behavior, deployment model, control/automation, and vendor fit. Deep OTT, compliance, and TS/QC categories are intentionally collapsed.

**TAG capability disclosure:** All TAG capability statements in this section are based on TAG reference data supplied for this report in April 2026 and are not independently verified by public sources.

### 3.1 — IP Transport, Formats & Codecs

| Feature | TAG capability summary | Competitor capability summary | Assessment | Differentiation narrative |
|---|---|---|---|---|
| **ST 2110 core live workflows** | TAG supports ST 2110 as part of its unified monitoring/multiviewing platform. | Arkona / Manifold is deeply centered on ST 2110 across BLADE//runner, EASY-IP, and manifold mosaics. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **Parity** | This will not win or lose the deal by itself. Both vendors can sit in a modern ST 2110 plant. The real decision moves to latency, operational control, and whether the customer wants a monitoring platform or a production-fabric bundle. |
| **Legacy SDI coexistence inside the live stack** | TAG can monitor mixed environments, but its differentiation is software-only monitoring/multiviewing rather than embedded SDI I/O on a blade. | Arkona documents integrated 16x16 UHD-capable SDI I/O, rear-plate options, and legacy-system coexistence as part of AT300/EASY-IP. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026; [BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) | **Competitor stronger** | For customers still carrying meaningful SDI islands inside the production core, Arkona / Manifold has a tighter one-vendor bridge. TAG should not deny that. TAG should instead steer toward whether the buyer wants the multiviewer/monitoring layer locked to the same hardware decision. |
| **ST 2022-6/7 support** | TAG supports ST 2022. | Arkona’s BLADE//runner documentation explicitly covers ST 2022-6 and ST 2022-7 support. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) | **Parity** | No durable strategic separation here. |
| **JPEG-XS in live production** | TAG supports JPEG-XS including TR-07. | Arkona’s JPEG-XS story is prominent, with JXS/JXS16 called out in earlier brochures and JPEG-XS included in the current v2.8 CORE-tier language and EASY-IP packaging. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025; [NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025) | **Parity** | Arkona / Manifold has a very coherent story when JPEG-XS is part of the same AT300-centered live fabric. TAG’s counter is that it keeps JPEG-XS inside a broader monitoring platform instead of making it part of an infrastructure lock-in decision. |
| **Broad mixed-format live inputs beyond the core IP fabric** | TAG’s published protocol set spans ST 2110, ST 2022, JPEG-XS, SRT, NDI, NMOS, Zixi, CDI, WebRTC, HLS, DASH, CMAF, RTMP, DVB, ATSC, MPEG-TS, and MXL. | Current Arkona / Manifold public pages emphasize ST 2110, ST 2022, SDI, and JPEG-XS. Broad live-production support for NDI, CDI, WebRTC, or a monitoring-style compressed/OTT mix was not confirmed in current product documentation reviewed. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **TAG stronger** | This matters when the customer’s control room is not purely ST 2110. TAG is better positioned for hybrid reality: contribution feeds, compressed confidence feeds, remote sources, and expansion beyond the core live router. Arkona / Manifold is strongest when the plant is already converging toward its preferred FPGA/IP architecture. |

### 3.2 — Monitoring Depth & Alarm Intelligence

| Feature | TAG capability summary | Competitor capability summary | Assessment | Differentiation narrative |
|---|---|---|---|---|
| **Operational monitoring depth beyond the mosaic** | TAG brings 500+ alarm conditions, adaptive Full/Light/X-Light modes, unified monitoring/probing/analytics, QC Station, Content Matching, Lens, and broader operational analytics. | Arkona does document **V//telemetry** dashboards, clustering, and alerting, and Arkona / Manifold’s public material emphasizes multiviewing, routing, processing, orchestration, and telemetry. What public material does **not** show is a live-ops monitoring/alarm platform comparable in breadth to TAG. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **TAG stronger** | This is not the headline in a pure multiviewer bake-off, but it becomes decisive when the buyer asks what happens after the wall is up. TAG gives the customer an actual confidence and operational-visibility layer, not only a high-performance mosaic engine. |

### 3.3 — Multiviewer Capabilities

| Feature | TAG capability summary | Competitor capability summary | Assessment | Differentiation narrative |
|---|---|---|---|---|
| **Published low-latency live-operation claim** | TAG is proven in major live-event environments, but no public figure from the source pack here should be treated as a like-for-like latency benchmark. | Manifold explicitly claims sub-frame performance and “no more than 1 frame/field delay” for manifold MULTIVIEWER. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **Verify in POC** | Arkona / Manifold has the cleaner public latency claim. TAG should not hand-wave that away. Instead, force the test to be end-to-end in the customer’s exact design, with real UHD layouts, tallies, audio, conversions, redundancy, and operator workflows enabled. |
| **Redundancy / failover behavior** | TAG supports redundant live-production deployment options, but the exact failover design still needs to be mapped to the buyer’s topology. | Arkona / Manifold public material references self-healing clusters and ST 2022-7 support in the broader platform, but exact multiviewer failover behavior, switchover impact, and N+1 design details were not fully documented in the reviewed public sources. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure) | **Verify in POC** | This is a live-production acceptance-test item. Require both vendors to show how layouts, audio, tallies, and outputs behave during node, card, and network failures. |
| **Layout orchestration and fast operational change** | TAG’s MCS and Operator Console position TAG as a software-based operations layer, not just a static wall. | Manifold layouts are created in the web UI, and arkona’s 2026 roadmap added BLADE//planner plus more intuitive control/configuration paths. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [BLADE//planner NAB 2026](https://xpressocommunications.com/client-news/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/) March 24, 2026) | **Parity** | Both stories are credible. TAG’s edge is that layout control sits inside a broader monitoring context. Arkona / Manifold’s edge is that layout behavior is tied tightly into the same production-fabric stack. |
| **Tally / UMD / production-ecosystem fit** | TAG explicitly cites integrations with Evertz, TSL, and Plura in the supplied baseline. | Arkona documents hardkey router panels, SWP-08, Ember+, NEP TFC, and general control-system openness, but public documentation reviewed did not clearly confirm TSL-style tally/UMD depth on the multiviewer itself. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025; [BLADE//master intro](https://arkonatech.com/newsdetails_4_68/) March 22, 2024; [BLADE//planner NAB 2026](https://xpressocommunications.com/client-news/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/) March 24, 2026) | **TAG stronger** | For control-room buyers, documented ecosystem fit matters more than generic “open” claims. TAG can press this point hard: show the exact control and tally integrations you already ship, and ask Arkona / Manifold to do the same in writing. |
| **UHD density / PiP scale** | TAG is scalable software, but the source pack here does not provide a public UHD PiP claim comparable to manifold’s headline numbers. | manifold publishes up to **512 PIPs per head**. Its current official site documents up to **1.6 Tbps per RU** on four 400GbE cards per server; a March 30, 2026 PR also cited **4.8 Tbps** in 1RU, but that higher number is unreconciled and should be validated before it is used in planning. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026) | **Competitor stronger** | On published density claims, Arkona / Manifold is the stronger story today even using the lower official-site number. TAG’s rebuttal is not “we have bigger numbers.” It is “measure usable density after the real production design is loaded, then decide whether you need that peak density badly enough to accept the hardware dependency.” |
| **Mixed compressed + uncompressed on one operator layer** | TAG’s protocol breadth is a documented strength, and that matters when control rooms mix baseband/IP islands, contribution feeds, and remote confidence feeds. | Arkona / Manifold is strongest in ST 2110/SDI/JPEG-XS-centered live infrastructures; broader mixed-format multiviewer flexibility is less clearly documented in current public material. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **TAG stronger** | This is one of TAG’s most important live-production counters. Many facilities are not clean-sheet ST 2110 plants. TAG lets the customer keep one multiviewer/monitoring layer while the rest of the environment stays messy. |
| **Penalty-box / operational exception visibility** | TAG’s identity is exception-driven monitoring plus multiviewing. | Public Arkona / Manifold material focuses on density, routing, conversion, and layout capability rather than alarm-led multiviewer exception workflows. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **TAG stronger** | This is where TAG’s monitoring DNA matters. Customers do not only need more windows; they need to know which windows deserve attention right now. |
| **Audio monitoring in the live wall** | TAG supports audio monitoring and bars as part of its multiviewing baseline. | Arkona has an unusually strong audio-routing and processing stack, but public material reviewed is stronger on audio engine depth than on detailed multiviewer audio-UX specifics such as solo/phase behavior. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025) | **Verify in POC** | Do not assume parity just because arkona’s audio core is strong. Make them demonstrate the actual operator workflow on the wall. |

### 3.4 — Cloud Deployment & Infrastructure

| Feature | TAG capability summary | Competitor capability summary | Assessment | Differentiation narrative |
|---|---|---|---|---|
| **Hardware dependency model** | TAG runs on COTS hardware and major clouds without requiring a specific PAC/FPGA stack. | Manifold depends on COTS FPGA accelerators and/or arkona AT300 hardware for its core performance story. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [AT300 support update](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026) | **TAG stronger** | This is one of the most durable differences in the report. Arkona / Manifold can add software features over time, but it cannot remove the fact that its live-production value proposition is inseparable from specialized acceleration hardware. |
| **Public-cloud / hyperscaler portability** | TAG explicitly positions across major cloud providers as well as on-prem COTS. | Arkona / Manifold publicly emphasizes private cloud and on-prem FPGA clusters; named AWS/Azure/GCP deployment proof for the live multiviewer stack was not confirmed in current public docs reviewed. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **TAG stronger** | Cloud matters less for every truck, but it matters a lot for hubbed remote production and future-proofing. TAG’s answer is simpler: the platform goes where the customer needs it. |
| **Private-cloud / shared-compute architecture** | TAG is software-first and cloud/on-prem agnostic. | Manifold’s strongest architectural message is shared COTS compute with automatic provisioning, self-healing clusters, and ephemeral deployment. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [NEP Platform integration](https://xpressocommunications.com/client-news/manifold-partners-with-nep-group-for-fpga-accelerated-software-defined-production-at-scale/) April 7, 2026) | **Parity** | Both vendors can tell a modern software story, but they mean different things. TAG means deployment freedom. Arkona / Manifold means orchestrated private-cloud behavior with FPGA acceleration inside the cluster. |
| **Published density / power efficiency** | TAG’s live-production story is about software flexibility and platform breadth more than PAC density claims. | manifold’s official site documents up to **1.6 Tbps per RU**, and its March 30, 2026 PR paired that with a vendor claim of roughly **90% lower power** than comparable CPU systems. The same PR also cited **4.8 Tbps** in 1RU, but that number is unreconciled and should not be treated as validated. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026) | **Competitor stronger** | On headline rack density and power, Arkona / Manifold has the better published argument even without relying on the unreconciled higher number. TAG should answer with total workflow flexibility, not by arguing against physics. |
| **Incremental expansion and procurement risk** | TAG scales on generic compute and does not require the customer to standardize on a PAC vendor or the AT300 ecosystem. | Arkona / Manifold is vendor-agnostic inside the FPGA universe, but still depends on a specialist acceleration supply chain and on that operational skill set. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026) | **TAG stronger** | This matters commercially. Customers must ask whether the absolute density gain is worth the extra dependency on specialist hardware, integration, and operations. |
| **Infrastructure-as-Code / automation fit** | TAG supports automation and analytics integrations; TAG’s platform is built to integrate into wider ops stacks. | Arkona’s BLADE//runner marketing positions the platform around Infrastructure-as-Code principles and documents REST/WebSocket APIs plus NMOS IS-04/05 and Ember+. The exact “world’s first” phrasing appears in arkona collateral and should be treated as a vendor claim, not a validated industry first. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026) | **Parity** | Arkona / Manifold has a legitimate automation story. TAG should not concede that “modern API-driven engineering” belongs to the competitor. The debate is not automation versus no automation; it is what operational layer those APIs are serving. |

### 3.5 — Analytics, API & Ecosystem Integration

| Feature | TAG capability summary | Competitor capability summary | Assessment | Differentiation narrative |
|---|---|---|---|---|
| **Open API / automation** | TAG integrates with Elasticsearch, Kibana, Grafana, Kafka, DataMiner, Darwin, and other systems. | Arkona exposes native API, REST/WebSocket, NMOS IS-04/05, and Ember+; manifold adds orchestration-friendly deployment and NEP Platform participation. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [NEP Platform integration](https://xpressocommunications.com/client-news/manifold-partners-with-nep-group-for-fpga-accelerated-software-defined-production-at-scale/) April 7, 2026) | **Parity** | Both vendors can speak to automation-oriented engineering teams. TAG should pivot from “we have APIs too” to “our APIs expose a monitoring and analytics layer, not only infrastructure control.” |
| **Control-system fit for production rooms** | TAG cites relevant ecosystem integrations including Evertz, TSL, and Plura. | Arkona has a strong story around BLADE//master, hard panels, SWP-08, HUI-MIDI control-surface integration, and NEP TFC. ([BLADE//master intro](https://arkonatech.com/newsdetails_4_68/) March 22, 2024; [NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025; [NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025) | **Parity** | This is a real contest, not a TAG walkover. Arkona / Manifold is strong where the buyer wants the multiviewer inside the same production-control fabric. TAG is stronger where the buyer wants a monitoring layer with its own ecosystem value. |
| **Operational analytics / telemetry depth** | TAG’s native hooks to Elasticsearch, Kibana, Grafana, Kafka, and its monitoring-centric data model give it a stronger operational intelligence story. | Arkona offers **V//telemetry** dashboards, clustering, endpoint alerting, Grafana templates, and PCAP-oriented tooling, but public material does not show comparable depth in alarming/analytics breadth across workflows. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026) | **TAG stronger** | This is one of TAG’s cleanest differentiators. Arkona / Manifold tells you how to stand up the production fabric. TAG tells you how to operate it, monitor it, and mine it for insight. |
| **Identity / access / enterprise controls** | TAG’s baseline includes ISO 27001, SAML, and user-group controls. | Equivalent public documentation was not confirmed in the reviewed Arkona / Manifold materials. | **TAG stronger** | For large broadcasters and networked production organizations, operational security and user governance are not “IT details.” They affect how fast the platform gets approved and how widely it can be deployed. |

### 3.6 — Vendor Stability & Investment

| Feature | TAG capability summary | Competitor capability summary | Assessment | Differentiation narrative |
|---|---|---|---|---|
| **100% focus on monitoring / multiviewing / analytics** | TAG is fully focused on monitoring, multiviewing, and media analytics. | Arkona / Manifold is focused on live production infrastructure more broadly: routing, audio, timing, conversion, switching, multiviewing, and growing enterprise/ProAV adjacencies. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [ISE 2026 story](https://arkonatech.com/newsdetails_4_104/) January 7, 2026) | **TAG stronger** | This is a durable difference. Arkona / Manifold is excellent at building a live-production core. TAG is singularly focused on being the monitoring and multiviewing layer. That focus is why TAG is the safer answer when the buyer cares about operational visibility, not only transport fabric. |
| **Live-production specificity** | TAG has major live-event references and live-production relevance, but it is not exclusively a production-core vendor. | Arkona / Manifold is purpose-built for live production and says so repeatedly. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026) | **Competitor stronger** | Be honest here. Buyers who want the vendor closest to the production core will find Arkona / Manifold’s specialization appealing. TAG wins by reframing to the operator layer and platform flexibility, not by pretending the competitor is unfocused. |
| **Roadmap clarity and product-boundary simplicity** | TAG reports having shared a January 2026 strategic roadmap with customers. | Arkona / Manifold’s public roadmap is visible mainly through show-cycle announcements, and buyers must also understand the split between arkona infrastructure, manifold application layer, and legacy Lawo/OEM lineage. ([arkona open letter](https://arkonatech.com/openletter/) January 15, 2024; [BLADE//planner NAB 2026](https://xpressocommunications.com/client-news/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/) March 24, 2026) | **TAG stronger** | The issue is not whether Arkona / Manifold is innovative. It clearly is. The issue is whether a customer can cleanly map that innovation to long-term support and roadmap ownership without ambiguity. |
| **Named reference visibility** | TAG cites broad live-event and customer scale in the supplied baseline. | Public Arkona / Manifold references are credible but unevenly documented: the deepest named live-production proof is NEP, while additional public references such as Cloudbass and arkona’s retrospective mention of Channel Seven are lighter on deployment detail. Some 2026 case studies also remain anonymized. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025; [Cloudbass workflow announcement](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/) May 22, 2025; [year-end 2025 review](https://arkonatech.com/newsdetails_4_102/) 2025 retrospective page accessed April 29, 2026; [ISE 2026 story](https://arkonatech.com/newsdetails_4_104/) January 7, 2026) | **TAG stronger** | NEP is real and important, and Arkona / Manifold is no longer a one-reference story. The issue for TAG is that public reference depth still gets much thinner after NEP, so sales should force the competitor to provide same-scale regional references with comparable operational detail. |

---

## SECTION 4: DIFFERENTIATION MESSAGING FRAMEWORK

### 4.1 — Key Messaging Pillars

#### Pillar 1: Live Multiviewing Without PAC Lock-In

TAG’s live-production message should start with the architecture choice the buyer is really making: not just which multiviewer is fastest, but whether the multiviewer should force a decision on the rest of the production stack. Arkona / Manifold’s strength is real, but it rides on AT300 and COTS FPGA acceleration. TAG gives the customer live multiviewing on a software-only platform that can move across COTS and cloud without tying the operator layer to one acceleration model. (TAG reference data supplied for this report, April 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)

- Proof point: TAG is positioned as 100% software on COTS and major clouds. (TAG reference data supplied for this report, April 2026)
- Proof point: manifold’s flagship value proposition is explicitly tied to FPGA PACs, AT300 support, and density on that hardware. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [AT300 multiviewer support](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026)
- Proof point: manifold’s density story is strong, but the **4.8 Tbps** PR figure is not reconciled with its own **1.6 Tbps per RU** site documentation and should be validated in engineering terms before it drives architecture decisions. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026)

**Competitive contrast:** Arkona / Manifold offers an impressive FPGA-accelerated live-production stack; TAG offers live multiviewing without requiring the customer to standardize the monitoring layer on that stack.

#### Pillar 2: One Operator Layer, Not Just a Fast Wall

Production teams do not buy mosaics to admire them. They buy them to make decisions. TAG’s advantage is that the same platform that renders the wall also drives confidence monitoring, alarms, and analytics. That is a different value proposition from Arkona / Manifold, whose public material is much stronger on production fabric, routing, and density than on deep live-ops monitoring depth. (TAG reference data supplied for this report, April 2026; [applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026)

- Proof point: TAG’s baseline includes 500+ alarm conditions and adaptive monitoring modes. (TAG reference data supplied for this report, April 2026)
- Proof point: Arkona does document **V//telemetry** dashboards, clustering, and alerting, but its public telemetry story is still infrastructure-first rather than monitoring-first. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026)
- Proof point: TAG’s data integrations span Elasticsearch, Kibana, Grafana, Kafka, and broader monitoring ecosystems. (TAG reference data supplied for this report, April 2026)

**Competitive contrast:** Arkona / Manifold can give the customer a very fast wall; TAG gives the customer a wall that is part of an operational monitoring system.

#### Pillar 3: Flexibility When the Workflow Is Not Clean-Sheet ST 2110

A lot of live production buyers are not designing perfect greenfield IP cores. They are living with SDI remnants, remote feeds, compressed inputs, and temporary production paths. TAG’s live-production advantage is that it tolerates messy realities better because the monitoring layer is not trying to be the production core. Arkona / Manifold is strongest when the customer wants to converge toward its preferred AT300/IP architecture. (TAG reference data supplied for this report, April 2026; [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026)

- Proof point: TAG’s published protocol list is much broader than the current Arkona / Manifold live-production documentation. (TAG reference data supplied for this report, April 2026)
- Proof point: Arkona’s current public material is strongest in ST 2110, SDI coexistence, JPEG-XS, and FPGA/private-cloud orchestration. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)

**Competitive contrast:** Arkona / Manifold is optimized for the buyer standardizing around its live-production fabric; TAG is optimized for the buyer who still needs one monitoring/multiviewing layer across a mixed environment.

#### Pillar 4: Proven at Live Scale, Without Becoming a Chassis Strategy

For a live-production buyer, “proven at scale” means big events, multiple rooms, and operational resilience under pressure. TAG should use its internal live-event proof points to show that software multiviewing is not a science project. The contrast is simple: Arkona / Manifold does have a major named flagship in NEP, but public proof is still concentrated in a small number of named accounts and remains tightly coupled to its hardware/fabric story. (TAG reference data supplied for this report, April 2026; [NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025)

- Proof point: TAG’s supplied reference set includes DAZN, NBC, World Cup, Olympics, FOX Sports, and other large-scale operators. (TAG reference data supplied for this report, April 2026)
- Proof point: Arkona / Manifold’s strongest named public live-production proof is NEP; additional public references such as Cloudbass and arkona’s retrospective mention of Channel Seven are useful, but materially lighter on deployment detail. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025; [Cloudbass workflow announcement](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/) May 22, 2025; [year-end 2025 review](https://arkonatech.com/newsdetails_4_102/) 2025 retrospective page accessed April 29, 2026)

**Competitive contrast:** Arkona / Manifold can point to an impressive flagship deployment; TAG can point to a broader operational record for software-based monitoring and multiviewing at major live scale.

#### Pillar 5: Monitoring Focus Versus Broader Infrastructure Agenda

Arkona / Manifold is selling a broader live-production fabric. That is a strength if the customer wants one vendor closer to routing, audio, and processing. It is also the reason TAG can win the operator layer conversation: TAG’s R&D is aimed at monitoring, multiviewing, and analytics, not at splitting effort across core routing, mixers, timing, and adjacent enterprise/ProAV pushes. (TAG reference data supplied for this report, April 2026; [ISE 2026 story](https://arkonatech.com/newsdetails_4_104/) January 7, 2026)

- Proof point: Arkona’s public roadmap in 2025-2026 covered audio mixing, routing panels, JPEG-XS density, BLADE//planner, and broad infrastructure usability. ([NAB 2025 update](https://arkonatech.com/newsdetails_4_88/) April 2, 2025; [BLADE//planner NAB 2026](https://xpressocommunications.com/client-news/arkona-unveils-blade-planner-and-major-usability-enhancements-at-nab-2026/) March 24, 2026)
- Proof point: manifold is also pushing enterprise, ProAV, and esports adjacency in recent public communications. ([manifold Europe hire](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/) February 9, 2026; [ISE 2026 story](https://arkonatech.com/newsdetails_4_104/) January 7, 2026)

**Competitive contrast:** Arkona / Manifold is building a broader infrastructure company; TAG is building the monitoring and multiviewing company.

### 4.2 — Objection Handling

> **Objection:** “Arkona / Manifold is purpose-built for Tier-1 live production. TAG is broader.”
>
> **Response:** That is exactly why TAG should be evaluated differently. If the buyer wants only a production-fabric component, Arkona / Manifold is credible. If the buyer wants the live multiviewer to also be the confidence-monitoring and analytics layer, TAG is the better architectural fit.

> **Objection:** “Their latency is explicitly sub-frame.”
>
> **Response:** Their published claim is strong. Treat it seriously and test it. Then measure the complete system with the customer’s real layouts, UHD density, audio, tally, conversions, redundancy, and control workflows. Published latency is not the same thing as deployed operator responsiveness.

> **Objection:** “Their density is much higher.”
>
> **Response:** On published density figures, that is a fair point. The right follow-up is whether the customer needs that peak density badly enough to accept the PAC/FPGA dependency and narrower deployment model. Many live-production buyers do not.

> **Objection:** “EASY-IP gives us routing, processing, and multiviewing in one bundle.”
>
> **Response:** Bundling reduces integration work if the customer wants to standardize on the Arkona / Manifold stack. It also raises lock-in. TAG’s argument is that the monitoring and multiviewing layer should stay portable, especially when the rest of the production environment will keep changing.

> **Objection:** “We already know this technology from Lawo-era V__matrix environments.”
>
> **Response:** That history is real. It is also the right moment to ask exactly how legacy Lawo-branded systems map to current arkona/manifold roadmaps, support boundaries, and migration paths. TAG sidesteps that lineage question entirely.

> **Objection:** “NEP uses them, so they are the safe choice for large sports.”
>
> **Response:** NEP is a meaningful proof point. It is also a very specific proof point: a buyer should confirm that its own operating model, control stack, and hardware strategy actually match NEP’s. A global flagship reference is not a substitute for architectural fit.

> **Objection:** “Their API and orchestration story is more modern.”
>
> **Response:** Arkona / Manifold does have a modern API story. TAG should not argue otherwise. TAG should argue that its APIs expose a monitoring and analytics platform, not only an infrastructure-control platform, which is a different operational value.

> **Objection:** “V//telemetry already gives us alarms.”
>
> **Response:** Acknowledge it. Arkona does document V//telemetry dashboards and alerting. Then reframe: the question is not whether they have telemetry, but whether that telemetry equals TAG’s breadth across live confidence monitoring, alarm correlation, analytics, and expansion into other workflows.

> **Objection:** “Their power and rack footprint is lower.”
>
> **Response:** That may prove true for the PAC-based design. The customer still needs total-system validation: redundancy, external gateways, control integration, support model, and long-term hardware sourcing all matter. Density is not total cost of ownership.

---

## SECTION 5: STRENGTHS, WEAKNESSES, OPPORTUNITIES & THREATS (SWOT)

### 5.1 — Competitor Strengths

- **Purpose-built live-production architecture** — This is relevant to almost every live-production buyer. Arkona / Manifold is not pretending to be a general monitoring vendor; it is deliberately built for dense live-production cores. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026)
- **Strong published latency story** — Relevant to latency-sensitive control-room workflows. manifold publicly claims sub-frame performance and a one-frame/field multiviewer ceiling. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)
- **Impressive published density** — Highly relevant to very large UHD or high-head-count rooms. manifold’s current official site documents up to **1.6 Tbps per RU**, and even the unreconciled higher PR claim reinforces how aggressively the company markets density. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026)
- **Integrated routing/audio/processing/multiviewing story** — Relevant when the customer wants a consolidated IP-core stack rather than best-of-breed layers. ([EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026)
- **Good API and control-system posture** — Relevant to engineering-led buyers and sophisticated system integrators. Arkona’s API/NMOS/Ember+ story is legitimate. ([BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure)
- **Credible flagship reference with NEP plus secondary public wins** — Relevant to top-tier sports and remote-production evaluations. NEP is the deepest named reference, and public materials also point to Cloudbass plus arkona’s retrospective mention of Channel Seven, even if those are less detailed. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/) February 14, 2025; [Cloudbass workflow announcement](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/) May 22, 2025; [year-end 2025 review](https://arkonatech.com/newsdetails_4_102/) 2025 retrospective page accessed April 29, 2026)

### 5.2 — Competitor Weaknesses

- **Not a monitoring-first company** — TAG exploits this by moving the conversation from “how many windows?” to “how do you operate and troubleshoot the production once the windows are there?” ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026)
- **Two-company dependency** — TAG should force Arkona / Manifold to explain support ownership, roadmap ownership, and escalation boundaries in writing. ([arkona open letter](https://arkonatech.com/openletter/) January 15, 2024; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)
- **PAC/FPGA dependency is structural, not cosmetic** — TAG exploits this by emphasizing deployment freedom and procurement simplicity. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)
- **Public-cloud/hyperscaler proof is weaker than its private-cloud story** — TAG should test whether the buyer really wants private-cloud orchestration or broader portability. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/) April 16, 2023)
- **Live-ops monitoring depth is under-documented relative to TAG** — Arkona documents V//telemetry, but the public record still does not show TAG-class breadth in alarms, exception workflows, and monitoring analytics across workflows. TAG should press there rather than on raw multiviewer density alone. ([applications page](https://bladerunner.arkonatech.com/applications/) current page, accessed April 29, 2026; [manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026)
- **Throughput marketing needs engineering reconciliation** — The current public record contains a conservative **1.6 Tbps per RU** site figure and a higher unreconciled **4.8 Tbps** PR claim. TAG should force that into an engineering datasheet discussion. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [400GbE announcement](https://xpressocommunications.com/client-news/manifold-to-showcase-400gbe-cots-fpga-support-at-nab-2026/) March 30, 2026)
- **Public documentation is thinner on exact multiviewer operator features than on core architecture** — Across the current manifold site, the December 2024 BLADE//runner brochure, and the April 2026 AT300 multiviewer update, public detail remains thinner on tally/UMD specifics, audio-UX specifics, and operator exception handling than on density and architecture. TAG should demand concrete proof in writing and in POC. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [BLADE//runner brochure PDF](https://cdn.asp.events/CLIENT_Media_Bu_282F8449_9953_6F53_6E524AED3459B222/sites/MediaProduction2020/media/libraries/exhibitor-pdfs/brochures/32639-BladeRunner-Brochure.pdf) December 2024 brochure; [AT300 multiviewer/HDR-SDR update](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/) April 8, 2026)

### 5.3 — Opportunities for TAG

- **Reframe the buying decision around the operator layer** — Action: lead with “confidence monitoring + multiviewing,” not “unified monitoring platform” language.
- **Attack hardware lock-in directly** — Action: ask the customer whether it wants to lock the multiviewer choice to an AT300/PAC strategy for the next refresh cycle.
- **Win mixed-format environments** — Action: inventory every non-pure-ST-2110 signal source in the customer plant and show where TAG absorbs complexity more cleanly.
- **Exploit the monitoring gap** — Action: make the POC include alarms, penalty-box logic, analytics hooks, and operator exception workflows, not just wall rendering.
- **Probe OEM-lineage uncertainty** — Action: ask about legacy Lawo/V__matrix migration, API continuity, and support boundaries; do not let the buyer assume those are simple.
- **Use TAG’s live-event proof aggressively** — Action: speak in the language of control rooms, major events, room count, and operator confidence, not generic software-platform language.

### 5.4 — Threats to TAG

- **Arkona / Manifold can win pure multiviewer-density bake-offs** — Mitigation: require end-to-end operational POC criteria, not only theoretical density.
- **The competitor’s production-core specialization is attractive to engineering-led buyers** — Mitigation: acknowledge that strength, then pivot hard to monitoring depth and deployment freedom.
- **EASY-IP bundling can narrow the evaluation surface** — Mitigation: force separate scrutiny of multiviewer, monitoring, and long-term flexibility rather than accepting the bundle as self-evident value.
- **NEP is a meaningful named reference at real scale** — Mitigation: acknowledge the reference honestly, then ask for more named regional references and comparable room/output scales beyond the 1,300+/500+ Andrews Hubs flagship.
- **Arkona’s API/IaC story reduces the “old hardware vendor” attack angle** — Mitigation: stop using a lazy “they are hardware” argument. The sharper argument is “their software value still depends on specialist acceleration hardware.”

---

## SECTION 6: COST & VALUE CONSIDERATIONS

### 6.1 — Cost-per-Channel Analysis Framework

For **Live Production**, do **not** evaluate Arkona / Manifold versus TAG on linear cost-per-channel math. The right live-production units are:

- **Cost per multiviewer head / output**
- **Cost per room or control area**
- **Cost per OB truck / flypack / remote-production pod**
- **Cost per usable UHD layout at the buyer’s real density and redundancy level**

What is publicly known:

- Arkona changed BLADE//runner to a **CORE + MAX** licensing model in October 2025, which suggests software licensing complexity had been meaningful enough to simplify publicly. Exact prices are not public. ([BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/) October 20, 2025)
- manifold and EASY-IP pricing is not public; the commercial model appears quote-based and infrastructure-led, not self-service SaaS. ([manifold site](https://manifoldtech.tv/) current page, accessed April 29, 2026; [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/) current page, accessed April 29, 2026)

What still needs validation:

- Number and type of FPGA cards required for the customer’s exact head/output/UHD design
- Engineering documentation that reconciles manifold’s current **1.6 Tbps per RU** site figure with the higher **4.8 Tbps** PR language
- Real density after enabling redundancy, audio, conversions, tallies, and operator features
- Cost of AT300 hardware versus generic server/COTS alternatives
- Whether extra gateways or external control components are required for the buyer’s environment
- Any TCO claim also needs to account for PTP/MSC infrastructure and stage-box requirements referenced in arkona’s Los Angeles deployment story, not just the multiviewer/server line items. ([ISE 2026 deployment story](https://arkonatech.com/newsdetails_4_104/) January 7, 2026)
- Support entitlements when the solution spans both arkona and manifold

How TAG should frame TCO:

- In this workflow, TAG’s **adaptive monitoring modes** are secondary to the main argument, but still useful for secondary confidence feeds, remote monitoring layers, and expansion beyond primary live heads. (TAG reference data supplied for this report, April 2026)
- TAG’s larger TCO argument is **freedom from specialist acceleration lock-in**, plus the ability to keep multiviewing, confidence monitoring, alarms, and analytics in one software platform rather than adding separate operational tools later. (TAG reference data supplied for this report, April 2026)

### 6.2 — Broader Value Picture

- **Operational intelligence value** — TAG replaces “wall only” thinking with alarmed, searchable, analytics-friendly operations. That has real value in control rooms that need faster root cause analysis, not just a prettier mosaic. (TAG reference data supplied for this report, April 2026)
- **Retraining and change-management costs** — Arkona / Manifold may reduce integration effort for customers standardizing on its production core, but it can also force operations teams into a more specialized PAC-centric environment. TAG is easier to position where monitoring teams want software portability over infrastructure specialization.
- **Future platform flexibility** — TAG is the safer answer for customers that expect live-production monitoring to spread across on-prem, remote-production hubs, and cloud-adjacent environments over time. (TAG reference data supplied for this report, April 2026)
- **Platform longevity and vendor focus** — TAG’s monitoring focus is a strategic value in itself; Arkona / Manifold’s value is tied more tightly to the continued success of its broader infrastructure agenda.
- **Hardware consolidation** — Arkona / Manifold can replace multiple live-production infrastructure boxes inside the core fabric. TAG’s consolidation story is different: it replaces stand-alone monitoring, multiviewing, and operational analytics layers with one software platform.

---

## SECTION 7: STRATEGIC QUESTIONS THE CUSTOMER SHOULD ASK THE COMPETITOR

1. Can you provide a measured end-to-end multiviewer latency figure for **our exact** layout, UHD density, audio, tally, redundancy, and conversion configuration?
2. Which tally/UMD protocols are supported on the multiviewer today, and which are merely roadmap items or custom integrations?
3. What is the exact support boundary between arkona and manifold when a fault spans AT300 infrastructure and manifold MULTIVIEWER behavior?
4. If we buy EASY-IP, which functions are licensed by arkona, which by manifold, and how are renewals or upgrades handled contractually?
5. Which named reference customers can you provide in our region with a comparable number of inputs, outputs, UHD heads, and live-event criticality?
6. What is the migration path for existing Lawo V__matrix / V_line customers, and what feature/API differences remain between legacy and current deployments?
7. What happens if we want to deploy the same operational model outside your preferred PAC/AT300 environment or into a named public cloud?
8. What is the realistic usable density after enabling redundancy, audio, conversions, graphics, and operator workflows, and can you reconcile your current **1.6 Tbps per RU** site documentation with the higher **4.8 Tbps** NAB 2026 claim?
9. Which operator-facing multiviewer and alerting functions are shipping today for penalty-box behavior, exception display, audio monitoring UX, and rapid layout recall?
10. What is your public or customer-shareable roadmap for 2026-2027, and which parts belong to arkona versus manifold?
11. How do you guarantee hardware availability and lifecycle continuity across AT300 and third-party PAC options?
12. What commercial protection do we get if one of the two companies changes strategy or deprioritizes this product relationship?

---

## SECTION 8: COMPETITIVE INTELLIGENCE TRACKER

### 8.1 — What to Monitor

- Arkona official site and news pages: [arkonatech.com](https://arkonatech.com/)
- manifold official site: [manifoldtech.tv](https://manifoldtech.tv/)
- Xpress Communications client-news pages for arkona/manifold press releases: [xpressocommunications.com](https://xpressocommunications.com/)
- LinkedIn company pages and executive posting cadence: [arkona LinkedIn](https://de.linkedin.com/company/arkonatech)
- Trade publications that reliably echo launch detail: TV Tech, SVG Europe/Sports Video Group, IBC365, Production360, NewscastStudio
- NEP announcements around NEP Platform and TFC
- Channel/reseller announcements in Germany, Japan, APAC, and Latin America
- Job postings or leadership changes that suggest growth in product, field engineering, or cloud/orchestration depth

### 8.2 — Key Metrics to Track

- Number of new named live-production customer wins per quarter
- Number of new named regional channel partners per year
- Frequency of major BLADE//runner or manifold release announcements
- Movement from private-cloud rhetoric to named AWS/Azure/GCP deployment proof
- Additional control-surface or tally/UMD integrations publicly documented
- Expansion of manifold beyond AT300 into other installed bases
- More named references comparable to NEP in sports/remote production
- Evidence of commercial-model change after CORE + MAX licensing
- Hiring velocity in sales engineering, support, and product leadership
- Public emphasis shift: live broadcast versus enterprise/ProAV/esports

### 8.3 — Competitive Intelligence Questions

- How deep is the shipping multiviewer tally/UMD feature set today?
- How many deployed customers are using manifold directly on AT300 after the April 2026 announcement?
- Is public-cloud deployment truly on the roadmap, or is “cloud” effectively private cloud plus FPGA clusters?
- How much of manifold’s growth is coming from broadcast versus enterprise/esports?
- How much of arkona’s installed base is still tied to Lawo OEM heritage rather than direct arkona/manifold wins?
- What percentage of deals are bundle-led EASY-IP versus point-product manifold multiviewer opportunities?
- Does Arkona / Manifold intend to build deeper monitoring/probing capability, or stay focused on live-production infrastructure?

### 8.4 — Current Status Snapshot

| Attribute | Current status |
|---|---|
| **Launch date** | manifold CLOUD publicly launched April 16, 2023; EASY-IP public rollout in 2024; latest major public enhancements landed March-April 2026. ([NAB 2023 launch](https://arkonatech.com/newsdetails_4_44/); [IBC 2024 EASY-IP announcement](https://arkonatech.com/newsdetails_4_76/); [April 2026 updates](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/)) |
| **Publicly disclosed customer wins** | NEP is the anchor named live-production reference: public material describes manifold CLOUD and BLADE//runner across NEP’s global IP OB fleet and the Andrews Hubs in Sydney and Melbourne, with in excess of 1,300 inputs and 500 outputs across 59 connected venues. Additional public references include Cloudbass and arkona’s retrospective mention of Channel Seven, though with materially less detail than NEP. 2026 enterprise/media case studies also remain partly unnamed publicly. ([NEP deployment](https://arkonatech.com/newsdetails_4_84/); [Cloudbass workflow announcement](https://www.sportsvideo.org/2025/05/22/cloudbass-ip-ob-trucks-to-support-a-hybrid-remote-workflow-with-arkona-and-manifold/); [year-end 2025 review](https://arkonatech.com/newsdetails_4_102/); [ISE 2026 case study](https://arkonatech.com/newsdetails_4_104/)) |
| **Pricing model** | Not public; arkona licensing simplified to CORE + MAX in v2.8; manifold/EASY-IP appears quote-based. ([BLADE//runner 2.8](https://www.xpressocommunications.com/client-news/arkona-releases-blade-runner-2-8-software-update/); [manifold site](https://manifoldtech.tv/)) |
| **Deployment model** | On-prem/private-cloud COTS FPGA clusters and AT300 blade infrastructure; public hyperscaler-native proof not confirmed in reviewed materials. ([manifold site](https://manifoldtech.tv/); [EASY-IP page](https://bladerunner.arkonatech.com/easy-ip/)) |
| **Integration status across portfolio** | Tight and increasing: EASY-IP bundle, AT300 support for manifold multiviewer, NEP Platform deployment, shared boothing/partner story. ([AT300 multiviewer support](https://xpressocommunications.com/client-news/manifold-introduces-at300-multiviewer-support-at-nab-2026/); [NEP Platform integration](https://xpressocommunications.com/client-news/manifold-partners-with-nep-group-for-fpga-accelerated-software-defined-production-at-scale/)) |
| **Managed services availability** | Not confirmed in published documentation reviewed. |
| **Key executive contacts** | Rainer Sturm (CEO, arkona), Aliaksei Shauchenka (CEO and co-founder, manifold), Erling Hedkvist (sales/business development), Wiggo Evensen (sales/partner manager), Nick Tucker (Sales Manager Europe). ([arkona site](https://arkonatech.com/); [manifold site](https://manifoldtech.tv/); [manifold Europe hire](https://xpressocommunications.com/client-news/manifold-expands-sales-presence-in-europe/)) |

---

## SECTION 9: NOTES & OPEN QUESTIONS

- **Revenue visibility is poor.** Public materials reviewed do not provide a defensible revenue figure for either company. Any hard revenue number used in the field should be treated as speculative until TAG obtains better commercial intelligence.
- **Density claims remain unresolved across sources.** manifold’s current public site documents **1.6 Tbps per RU**, while a March 30, 2026 PR cited **4.8 Tbps** in 1RU. TAG should not use the higher figure without engineering clarification.
- **manifold employee count is still not publicly confirmed** in the material reviewed. Arkona’s LinkedIn size band is visible; manifold’s is not.
- **SRT and broader compressed/live protocol support for manifold remain under-documented** in current official product pages. This needs explicit confirmation before TAG discusses it competitively.
- **Multiviewer operator specifics need POC validation.** Public sources are strong on density and architecture, weaker on operator-facing details such as tally/UMD depth, audio monitoring UX, and exception handling.
- **Reference depth beyond NEP is real but uneven.** Public references such as Cloudbass and arkona’s retrospective mention of Channel Seven help, but the LA/London 2026 deployment story remains unnamed and many recent deployment details are still thin.
- **Reasonable inference, clearly labeled:** Arkona / Manifold is a serious threat when the buyer wants a tightly integrated, AT300-centered live-production core. It is less threatening when the deal is really about monitoring depth, mixed-format live ops, and deployment freedom.
- **Next update-cycle research task:** confirm whether current manifold documentation now explicitly lists tally/UMD protocol support, named public-cloud deployment support, and any additional reference customers disclosed after NAB 2026.

---

## APPENDIX: ADDITIONAL TAG ADVANTAGES BEYOND THIS WORKFLOW

- **500+ alarm conditions** — Deep alarming breadth that matters much more in playout, distribution, and hybrid NOC workflows — **Relevant if the customer also needs:** Playout, Distribution, Hybrid
- **Adaptive Full / Light / X-Light monitoring** — Large-scale compute/TCO optimization for background monitoring and dense channel counts — **Relevant if the customer also needs:** Playout, Distribution, OTT, Hybrid
- **OTT protocol breadth** — HLS, DASH, CMAF, RTMP, DRM-adjacent workflow coverage and CDN/QoE relevance — **Relevant if the customer also needs:** OTT, Hybrid
- **Compliance and QC workflows** — QC Station, Content Matching, and broader operational analytics matter far more outside pure live multiviewer evaluations — **Relevant if the customer also needs:** Playout, Distribution, OTT, Hybrid
- **DVB / ATSC / MPEG-TS / MXL monitoring** — Strong expansion path if the production customer also owns distribution or transport monitoring needs — **Relevant if the customer also needs:** Contribution, Distribution, Hybrid

---

**For internal use only**
