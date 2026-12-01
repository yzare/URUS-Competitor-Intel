/* ==============================================================
   URUS Global Competitor Landscape - Dashboard Data (Revision 14)
   ==============================================================
   GENERATED FILE - DO NOT EDIT DIRECTLY.
   Source of truth is data.json in this repo. Edit that file, then run:
     node build.js
   to regenerate this file and the publishable artifact.
   Field docs: SCHEMA.md   Revision history: CHANGELOG.md
   Updated: December 1, 2026
   ============================================================== */

window.COMPETITOR_DATA = {
  "meta": {
    "title": "URUS Global Competitor Landscape",
    "subtitle": "Executive dashboard, all 11 URUS operating companies",
    "revision": "14",
    "date": "December 1, 2026",
    "scope": "66 priority competitors, 11 URUS brands, 5 threat vectors, 5 out-of-scope categories",
    "source_doc": "URUS_Global_Competitor_Landscape.docx"
  },
  "urus_brands": [
    {
      "id": "vas",
      "name": "VAS",
      "focus": "Dairy herd management software (DairyComp 305, PULSE)"
    },
    {
      "id": "alta",
      "name": "Alta Genetics",
      "focus": "Dairy AI genetics, Alta COW WATCH monitoring"
    },
    {
      "id": "genex",
      "name": "GENEX",
      "focus": "US cooperative dairy AI genetics"
    },
    {
      "id": "genetics_aus",
      "name": "Genetics Australia",
      "focus": "60/40 JV with URUS (URUS majority); ANZ dairy and beef AI, Total Livestock Genetics subsidiary"
    },
    {
      "id": "jetstream",
      "name": "Jetstream Genetics",
      "focus": "Proprietary AI sire lineup, Madison WI"
    },
    {
      "id": "peak",
      "name": "PEAK",
      "focus": "Sexed-semen IVF, elite-donor multiplication"
    },
    {
      "id": "trans_ova",
      "name": "Trans Ova Genetics",
      "focus": "Commercial IVF, embryo transfer, cloning"
    },
    {
      "id": "leachman",
      "name": "Leachman Cattle of Colorado",
      "focus": "Beef seedstock ($Profit, $Ranch, $Feedlot indexes); URUS majority stake since Aug 2023"
    },
    {
      "id": "sccl",
      "name": "SCCL",
      "focus": "Bovine colostrum products for dairy calves (Saskatoon Colostrum Company Limited, Canada)"
    },
    {
      "id": "agriwebb",
      "name": "AgriWebb",
      "focus": "Livestock farm-management software (beef + dairy); acquired by URUS, definitive agreement announced May 20, 2026. The previously reported \"close expected Q3 2026\" window has now lapsed (Q3 2026 ended Sept 30, 2026) without a publicly confirmed completion announcement found (urus.com and agriwebb.com press pages were blocked by network egress this cycle) - status genuinely unclear, recommend a direct check of both companies' own news pages next cycle. Rev 13 (Nov 1, 2026): a Grosvenor (Food AgTech investor) notice dated July 8, 2026 still describes AgriWebb as \"to be acquired by URUS\" - confirming the deal was still pending as late as July 2026. A secondary aggregator (not the ACCC's own register, which remains unreachable from this environment) reports an ACCC determination naming \"Alta Genetics Australia\" (a URUS subsidiary) as the proposing 100% acquirer and granting a notification waiver - unverified against a primary source, flagged for confirmation. No October or November 2026 coverage of the deal found anywhere; still no confirmed completion announcement as of Nov 1, 2026, four months past the Q3 2026 target. No new URUS acquisitions found since Oct 1, 2026. Rev 14 (Dec 1, 2026): No confirmed completion announcement found this cycle either — broad search of AgriWebb/URUS press coverage, trade press, and ACCC register listings found no October or November 2026 reporting of the deal closing; the most recent substantive coverage remains a June 2026 AgriWebb CEO interview. urus.org, agriwebb.com, and grosvenor.com were again unreachable directly from this environment (DNS/network-egress block — inconclusive, not evidence either way). The secondary-source claim naming \"Alta Genetics Australia\" as the ACCC-notified acquirer could not be corroborated this cycle — no ACCC acquisitions-register entry for AgriWebb or Alta Genetics Australia surfaced in search; still [unverified]. Status remains genuinely unclear, now 5 months past the Q3 2026 target. No new URUS acquisitions (beyond AgriWebb and Vytelle) found since Nov 1, 2026."
    },
    {
      "id": "vytelle",
      "name": "Vytelle",
      "focus": "Hormone-free IVF + feed-intake phenotyping (GrowSafe SENSE), now expanded with integrated methane monitoring (Vytelle SENSE Methane Powered by Integrity, international rollout from June 2026); acquired by URUS (integration in progress)"
    }
  ],
  "threats": [
    {
      "id": "llm_copilot",
      "name": "LLM & Copilot Interface Layer",
      "severity": "critical",
      "summary": "New entrants are claiming the natural-language interface layer on top of existing HMS data before incumbents ship equivalents. If the default AI query layer on DairyComp is owned by someone else, the VAS moat erodes.",
      "examples": [
        "Nexa Daisy (free on DairyComp)",
        "Connecterra Copilot",
        "Forster CalfGPT",
        "Ever.Ag Everett",
        "Land O'Lakes Oz (agronomy AI, dairy-adjacent)"
      ],
      "urus_exposure": "VAS (primary), Alta COW WATCH (secondary)"
    },
    {
      "id": "hw_sw_bundling",
      "name": "Hardware + Software Bundling",
      "severity": "high",
      "summary": "OEMs and animal-health giants are consolidating hardware, sensors, vision, and software under single brands. This locks URUS out of farms where the hardware decision happens first.",
      "examples": [
        "GEA + CattleEye",
        "DeLaval + Herd Navigator + 3D-camera BCS",
        "Datamars + Connecterra + HerdInsights",
        "Ever.Ag + Cainthus + Dairy.com",
        "Merck + Allflex + Vence"
      ],
      "urus_exposure": "VAS, Alta COW WATCH, GENEX"
    },
    {
      "id": "scale_capital",
      "name": "Scale-Stage Capital in Sensor + AI",
      "severity": "high",
      "summary": "Late-stage capital is flowing to sensor-plus-behavior-AI platforms at scale that enable hardware subsidization and rapid geographic expansion. Halter's $220M Series E from Peter Thiel's Founders Fund is the clearest signal.",
      "examples": [
        "Halter ($220M Series E, $2B valuation, March 2026)",
        "Breedr (~$38.7M total)",
        "smaXtec (KKR + Highland Europe majority, ~EUR 190M, Jan 2025)"
      ],
      "urus_exposure": "Alta COW WATCH, Leachman, Genetics Australia"
    },
    {
      "id": "emerging_markets",
      "name": "Emerging-Market Structural Plays",
      "severity": "high",
      "summary": "Telco and IoT platforms backed by national champions are capturing the world's largest dairy markets (India, South Asia) before URUS has a localized product. These plays are subsidized by adjacent revenue (telecom ARPU) and are structurally difficult to out-price.",
      "examples": [
        "JioGauSamriddhi (Reliance Jio, 5G IoT, India)",
        "Stellapps (India, ~$66M cumulative, Amul / Mother Dairy)",
        "MILC Group (ONE platform, processor co-ops)"
      ],
      "urus_exposure": "Alta COW WATCH India strategy, GENEX international"
    },
    {
      "id": "ivf_seedstock",
      "name": "IVF, Embryo, and Beef-Seedstock Insurgents",
      "severity": "high",
      "summary": "Commercial IVF is at risk of commoditization on unit price (Nbryo cutting Grade 1 embryo from $180 to $150) while channel-rich incumbents distribute through cooperative networks URUS does not control. Beef seedstock and feedlot software are capturing the producer relationship upstream of bull purchase.",
      "examples": [
        "Nbryo (~A$18M seed + grants, Australia)",
        "Simplot SimVitro (via Select Sires)",
        "ABS Global IVF (Genus plc)",
        "Red Angus Association, Gardiner Angus, ORIgen Beef",
        "Breedr, Performance Livestock Analytics"
      ],
      "urus_exposure": "Trans Ova, PEAK, Jetstream, Leachman"
    }
  ],
  "competitors": [
    {
      "id": "nexa",
      "name": "Nexa Labs (Daisy + Implantable Biomonitor)",
      "hq": "United States (Caltech, YC S25)",
      "category": "software",
      "threat": "critical",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "YC S25 (Aug 2025); Daisy public beta Nov 5, 2025. Daisy free for DairyComp users. The implantable biomonitor hardware itself (not just Daisy software) is being distributed via a no-cost pilot program - free install, no upfront cost, 1-3 month no-commitment trial, installed by Nexa's partner vets/technicians [company claim, unverified] - extending the free-distribution wedge to the hardware layer, not just Daisy-on-DairyComp.",
      "scale": {
        "revenue": "Not disclosed; pre-revenue or nominal",
        "customers": "Waitlist representing ~200,000 head of cattle (trade press, 2026); beta deployments on Western US herds",
        "growth": "Early traction phase; product launched Nov 2025"
      },
      "what": "Implantable subcutaneous ear microchip (temp, HR, SpO2, activity, GPS) and Daisy, a free AI copilot on top of DairyComp.",
      "ai": "Natural-language query and macro generation on DairyComp data. Nexa describes its foundation-model roadmap as training on the 'world's largest cattle health dataset' [company claim, not independently verified] assembled from implants plus Daisy usage data.",
      "moat": {
        "type": "Free-distribution wedge (both hardware pilot and Daisy software) building toward data lock-in + LLM interface control",
        "switching_cost": "Low today (drop-in tool); potentially high if Daisy becomes default query interface and prompt corpus trains Nexa's foundation model",
        "vulnerability": "VAS ships native DairyComp copilot within 6 months; DairyComp TOS restricts third-party macro generation or prompt retention"
      },
      "why": "One of the most strategically significant new competitors to VAS. Daisy is free and sits directly on top of DairyComp. Every Daisy interaction is potentially training data for Nexa's own foundation-model. If Daisy becomes the default query interface for DairyComp, Nexa owns the LLM layer of VAS's moat.",
      "confidence": "partial",
      "confidence_note": "Daisy product launch verified (Nov 2025); foundation-model thesis and data-scale claims are forward-looking and company-stated.",
      "urls": [
        {
          "label": "nexa.farm",
          "url": "https://nexa.farm/"
        },
        {
          "label": "YC launch",
          "url": "https://www.ycombinator.com/launches/OAs-nexa-labs-implantable-microchips-for-cattle-monitoring"
        },
        {
          "label": "Daisy coverage",
          "url": "https://www.dairyglobal.net/industry-and-markets/smart-farming/daisy-nexa-labs-free-tool-that-turns-dairycomp-data-into-insights/"
        }
      ]
    },
    {
      "id": "ever_ag",
      "name": "Ever.Ag (Dairy.com parent + My Dairy Dashboard + Cainthus)",
      "hq": "United States (Frisco, TX)",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "Banneker Partners / PE-backed. Multi-acquisition rollup. Note: Dairy.com acquired Ever.Ag in June 2021; combined entity operates as Ever.Ag. Divested its Risk Management business to Stone Point Capital (announced ~Aug 20, 2026, closed Aug 24, 2026) to concentrate on software, AI, and tech-enabled services.",
      "scale": {
        "revenue": "Not disclosed (private, PE-backed)",
        "customers": "Thousands of dairies plus milk processors / co-ops across North America",
        "growth": "Growth via acquisition (Cainthus, EFC, Mr. Milkman, Dalex); Everett agentic-AI engine unveiled April 27, 2026; divested Risk Management business to Stone Point Capital (closed Aug 24, 2026), narrowing corporate focus to software/AI/tech-enabled services. New CEO: Rhonda Bassett-Spiers appointed effective ~Sept 10, 2026, succeeding Scott Sexton (moves to a Strategic Advisor role); Paul Crist named Chief Revenue Officer and Troy Meyers named Chief Customer Officer around the same time. Her mandate explicitly includes \"increasing the use of data, analytics, artificial intelligence and other emerging technologies\" across Ever.Ag's products, doubling down on the Everett agentic-AI push right after the Risk Management divestiture."
      },
      "what": "Unified dairy operations + supply chain + AI vision stack (Cainthus). Everett, unveiled Apr 27, 2026, has since rolled out in two more waves: livestock/animal protein (Jun 3, 2026 - Feed Allocation System, S&OP for Animal Protein, Feb-2026-launched Feedlot IQ platform) and agribusiness (Jul 20, 2026 - FieldAlytics monitoring 220M+ acres, Merchant Ag for ag retailers/co-ops).",
      "ai": "Computer vision (Cainthus), supply-chain and milk-marketing AI, data unification from milk truck to cow.",
      "moat": {
        "type": "Vertical stack across farm-to-processor + PE roll-up economics",
        "switching_cost": "High at processor/co-op layer (milk-marketing integration); medium at dairy HMS layer",
        "vulnerability": "Dairy-level customers prefer best-of-breed over bundle; Cainthus vision commoditizes against CattleEye/Nedap SmartSight"
      },
      "why": "Competes with VAS on the data-platform layer. Can bundle cow-level to commodity-level AI in a way no other vendor can. Key risk: Ever.Ag bundles commodity + Cainthus + My Dairy Dashboard into mega-dairies and displaces DairyComp on new builds. Everett's expansion into livestock/feedlot (Feedlot IQ) and grain/agribusiness (FieldAlytics, Merchant Ag) broadens overlap beyond VAS's dairy base into GENEX/Trans Ova/Leachman beef-genetics customers and AgriWebb's farm-management base.",
      "confidence": "verified",
      "confidence_note": "PE ownership and acquisition history are well-documented; revenue undisclosed but scale is visible through processor footprint. Everett multi-wave rollout confirmed via Ever.Ag's own press releases. UPDATED Rev 11 (Sep 1, 2026): Ever.Ag sold its Risk Management business to Stone Point Capital (announced ~Aug 20, 2026, closed Aug 24, 2026), per Businesswire/Feedstuffs/Cheese Reporter/citybiz - explicitly to let Ever.Ag \"concentrate on software, AI and tech-enabled services,\" reinforcing rather than changing the competitive read in `why`. UPDATED Rev 12 (Oct 1, 2026): new CEO/C-suite appointments sourced via Ever.Ag's own press release (ever.ag/company-news), mirrored at Yahoo Finance, AgNavigator, and citybiz.co (direct fetch blocked by network egress this cycle; relied on search-engine summaries).",
      "urls": [
        {
          "label": "ever.ag",
          "url": "https://www.ever.ag/"
        },
        {
          "label": "Ever.Ag unveils Everett (Apr 27, 2026)",
          "url": "https://ever.ag/company-news/press-release-news/ever-ag-unveils-everett"
        },
        {
          "label": "Everett expands to livestock/animal protein (Jun 3, 2026)",
          "url": "https://www.prnewswire.com/news-releases/everag-expands-everett-its-ag-decision-engine-to-livestock-and-animal-protein-operations-302789391.html"
        },
        {
          "label": "Everett expands to agribusiness (Jul 20, 2026)",
          "url": "https://www.prnewswire.com/news-releases/everag-advances-everett-its-ag-decision-engine-to-agribusiness-302829234.html"
        }
      ]
    },
    {
      "id": "connecterra",
      "name": "Connecterra (IDA + Copilot, owned by Datamars)",
      "hq": "Netherlands (Amsterdam)",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "C",
        "alta": "P",
        "genex": "P"
      },
      "funding": "Datamars acquired majority stake Feb 2023. ABS Global partnership for US distribution.",
      "scale": {
        "revenue": "Not disclosed (private, Datamars subsidiary)",
        "customers": "Active in EU + US dairy, ABS Global channel",
        "growth": "ABS Global partnership (in place since 2022) driving US distribution; Connecterra itself now very small (~8 employees, 2026)"
      },
      "what": "IDA digital farmer's assistant + Connecterra Copilot (LLM-based weekly farm summaries). Proprietary collar sensors.",
      "ai": "Deep-learning behavior models (lameness 2 days earlier than human eye, heat, nutrition). Copilot layers LLM over IDA.",
      "moat": {
        "type": "Early LLM-shipped product + ABS Global distribution partnership",
        "switching_cost": "Medium (IDA + collar data embedded in operator workflow)",
        "vulnerability": "VAS ships equivalent copilot; ABS changes platform partner; Datamars under-invests"
      },
      "why": "Connecterra Copilot is a shipped LLM product, not a roadmap item. Partnership with ABS Global (Alta's #1 global rival) gives ABS an AI platform URUS does not own. VAS needs an equivalent before Daisy + Copilot + Oz capture the category.",
      "confidence": "verified",
      "confidence_note": "Acquisition by Datamars and ABS partnership publicly confirmed.",
      "urls": [
        {
          "label": "connecterra.ai",
          "url": "https://www.connecterra.ai/features-pages/copilot"
        },
        {
          "label": "Datamars + Connecterra announcement",
          "url": "https://datamars.com/eng/2023/02/21/datamars-and-connecterra-join-forces-to-accelerate-artificial-intelligence-for-sustainable-dairy-farming/"
        }
      ]
    },
    {
      "id": "bovisync",
      "name": "BoviSync",
      "hq": "United States (Ixonia, WI)",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "P"
      },
      "funding": "Private; cloud-native SaaS.",
      "scale": {
        "revenue": "Not publicly disclosed",
        "customers": "Popular with multi-site corporate dairies and consultants",
        "growth": "Winning new-build US dairies that want SaaS over desktop"
      },
      "what": "Cloud-native herd management software, real-time multi-site cohort analysis, farm-owned data model.",
      "ai": "Advanced analytics and benchmarking across sites; open data architecture.",
      "moat": {
        "type": "Cloud-native architecture + multi-site benchmarking",
        "switching_cost": "Medium (cloud data portable; workflow lock-in)",
        "vulnerability": "DairyComp Cloud modernizes; Ever.Ag bundles equivalent into My Dairy Dashboard"
      },
      "why": "Direct US cloud-first competitor to DairyComp. Popular with multi-site corporate dairies and consultants. Winning new builds that want SaaS rather than desktop.",
      "confidence": "partial",
      "confidence_note": "Product footprint visible in trade press; private company with limited public financials.",
      "urls": [
        {
          "label": "bovisync.com",
          "url": "https://bovisync.com/"
        }
      ]
    },
    {
      "id": "lic",
      "name": "LIC (MINDA)",
      "hq": "New Zealand (Hamilton)",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "P",
        "genetics_aus": "P",
        "alta": "S"
      },
      "funding": "NZ farmer cooperative; NZX-listed; ~90% NZ penetration.",
      "scale": {
        "revenue": "FY2025-26 full year (ended ~31 May 2026, published mid-July 2026): total revenue NZ$314.8M (+6.7% YoY); NPAT NZ$21.3M (-30.4% YoY); underlying earnings NZ$21.8M (flat, within prior NZ$20-24M guidance); dividend 12.26 cps (NZ$17.5M total); total assets NZ$408.5M; debt-free",
        "customers": "~3 of 4 NZ inseminated dairy cows sired by LIC bull",
        "growth": "NPAT decline driven by NZ$6.5M (net of tax) of implementation costs from a multi-year enterprise-system replacement; wearable-integration-connected animals up 93.8% YoY; genomic profiling up 19% (reference population 2M+ genotypes); sexed-semen usage up 52%; new Newstead diagnostics lab announced May 2026; Indonesia genetics distributor secured Apr 2026"
      },
      "what": "MINDA cloud herd management, Protrack automation, Space pasture management. Effectively the national dairy OS of New Zealand.",
      "ai": "Pasture-based predictive forecasting; exploring automated data capture and genomic evaluation AI.",
      "moat": {
        "type": "National cooperative lock-in + regulatory proximity (MBIE-funded CRISPR consortium)",
        "switching_cost": "Very high in NZ (default dairy OS); medium in AU",
        "vulnerability": "Regulatory framework on CRISPR shifts; ANZ farmer cooperatives open to non-LIC vendors"
      },
      "why": "Blocker to URUS (VAS and Genetics Australia) growth in Oceania. Co-leads the NZ$10M CRISPR climate-smart dairy project with CRV Ambreed and AgResearch, a 3 to 5 year threat to Alta, GENEX, and Genetics Australia on climate-resilience traits.",
      "confidence": "verified",
      "confidence_note": "Publicly traded cooperative with audited financials; CRISPR program publicly disclosed via MBIE. UPDATED Rev 12 (Oct 1, 2026): LIC held its Annual Meeting (AGM) Sept 23, 2026 (hybrid, Invercargill), presenting the FY2025-26 results already reflected above (confirming they are correctly sourced), electing a new North Island board representative plus five Shareholder Reference Group reps, and outlining investment plans for the next five years (specifics not confirmed beyond headline framing - NZX announcement and LIC's own site blocked by network egress this cycle, relied on ruralnewsgroup.co.nz/tipranks.com summaries).",
      "urls": [
        {
          "label": "lic.co.nz",
          "url": "https://www.lic.co.nz/"
        },
        {
          "label": "LIC FY24-25 annual report",
          "url": "https://d1r5hvvxe7dolz.cloudfront.net/media/documents/2507_01_LIC_AnnualReport_2025_WEB.pdf"
        }
      ]
    },
    {
      "id": "cattlytics",
      "name": "Cattlytics (Folio3 / Uncommon Farms)",
      "hq": "United States / Pakistan",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "P",
        "leachman": "S",
        "agriwebb": "S"
      },
      "funding": "Folio3-backed; distributed via Uncommon Farms for beef.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Small-to-mid dairy and livestock, mobile-first",
        "growth": "Folio3 investment to expand iOS + Android footprint"
      },
      "what": "Mobile-first dairy and livestock management app (iOS, Android, web). AI chatbot (dated Jan 2026 launch), facial-recognition cattle counting, breed classification, offline sync.",
      "ai": "AI chatbot (\"AI Cattle Assistant\", launched Jan 22, 2026) for conversational natural-language querying of herd records (treatment histories, breeding records, performance data) plus proactive task reminders (vaccinations, pregnancy checks, booster schedules); AI-powered cattle counting with animal facial recognition. Demoed at NCBA CattleCon 2026 (Nashville, Feb 3-5, 2026).",
      "moat": {
        "type": "Mobile UX + low-friction onboarding",
        "switching_cost": "Low (mobile-first, easy entry and exit)",
        "vulnerability": "DairyComp/PULSE mobile modernization; Breedr and Herdwatch compete head-to-head"
      },
      "why": "Mobile-first challenger competing directly with DairyComp, PocketCowCard, BoviSync, and the mobile layer of PULSE. Low friction and chatbot UX will appeal to SME dairies and next-generation operators.",
      "confidence": "partial",
      "confidence_note": "Product exists and is marketed; customer volumes and revenue private. UPDATED Rev 13 (Nov 1, 2026): AI Cattle Assistant launch now dated/sourced (Jan 22, 2026, AgTechTomorrow syndication of a Folio3 press release) rather than generic; company claim of cutting record searches \"from over 30 minutes to under 5\" is [company claim, unverified].",
      "urls": [
        {
          "label": "cattlytics.com",
          "url": "https://www.cattlytics.com/"
        },
        {
          "label": "AI Cattle Assistant launch (Jan 22, 2026)",
          "url": "https://www.agritechtomorrow.com/news/2026/01/22/cattlytics-introduces-ai-cattle-assistant-to-turn-herd-records-into-actionable-answers-for-ranchers/17264"
        }
      ]
    },
    {
      "id": "uniform",
      "name": "UNIFORM-Agri",
      "hq": "Netherlands (Assen)",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "P"
      },
      "funding": "Part of the DeLaval group since 2013; 18,000+ users across 60+ countries.",
      "scale": {
        "revenue": "Not publicly disclosed",
        "customers": "18,000+ users across 60+ countries",
        "growth": "Steady European expansion; Nedap and smaXtec integration partnerships. New: strategic partnership with Dale Farm's Dairy Herd Management (DHM) service in Northern Ireland, announced May 20, 2026, integrating UNIFORM-Agri's software with Dale Farm's DHM so participating dairy farmers get real-time herd insights (milk production, fertility, health, feeding) in one dashboard; also ran a UK workshop series (Jan-Mar 2026, Scotland and Cornwall) with 820 attendees."
      },
      "what": "Multi-species herd management software, integrations with Nedap, smaXtec, Zoetis CLARIFIDE Plus, Fullwood JOZ FULLSENSE, most robotic milkers.",
      "ai": "Decision-support analytics; AI features largely arrive via integrated sensor partners.",
      "moat": {
        "type": "Integration-first neutral platform",
        "switching_cost": "Medium (partner integrations; operator retraining)",
        "vulnerability": "Lacks native AI; loses to bundled offerings from OEMs"
      },
      "why": "Integration-first strategy mirrors VAS PULSE. Key price-point competitor in Europe and Asia. The Dale Farm (Northern Ireland dairy co-op) DHM partnership is a concrete new cooperative-channel distribution win in a market (UK/Ireland) where VAS/PULSE and Herdwatch also compete.",
      "confidence": "partial",
      "confidence_note": "User count is company-stated; revenue not disclosed. UPDATED Rev 12 (Oct 1, 2026): reconciled the long-standing user-count discrepancy - UNIFORM-Agri's own current site consistently states \"18,000+ users\" across 60+ countries (matching this entry), while the \"1,700\" figure refers to a different, smaller product (\"UNIFORM Consultant\", the advisor/consultant-facing portal, which per the company's Mar 2026 release notes has \"almost 1,700 registered users\" and a cloud database of 12M+ animals) - not a contradiction, just two different populations. Could not trace a primary-source origin for the \"15,000\" figure seen on some third-party listing sites in the time available; still flagged as unverified/likely-stale rather than corrected. UPDATED Rev 14 (Dec 1, 2026): added the May 20, 2026 Dale Farm DHM partnership (Northern Ireland) - a pre-window fact missing from prior revisions, sourced from UNIFORM-Agri's own news/media page via search-index synthesis; direct fetch of uniform-agri.com was blocked by network egress this cycle, so treat the exact announcement text as WebSearch-snippet-only pending primary-source confirmation. No post-Nov-1-2026 developments found.",
      "urls": [
        {
          "label": "uniform-agri.com",
          "url": "https://www.uniform-agri.com/"
        },
        {
          "label": "UNIFORM-Agri + Dale Farm partnership (May 20, 2026)",
          "url": "https://www.uniform-agri.com/en/media/uniform-agri-dale-farm-partnership/"
        }
      ]
    },
    {
      "id": "drms",
      "name": "DRMS / PCDART",
      "hq": "United States (Raleigh, NC)",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "P"
      },
      "funding": "DHIA cooperative-aligned. 30+ year install base.",
      "scale": {
        "revenue": "Not publicly disclosed",
        "customers": "Thousands of DHIA-aligned US farms",
        "growth": "Flat to declining; thin AI roadmap"
      },
      "what": "PCDART desktop herd management, Dart cloud, PocketDairy mobile, WebReports, plus HerdHQ - a newer cloud platform DRMS has been building out; per trade press (AgProud, ~late May 2026), DRMS expanded HerdHQ with RapidReports (browser/device custom report builder with filtering and visual alerts on Test Day/DartSync data) and BovineBio (customizable cow-level view integrating with CowCompass).",
      "ai": "Minimal native AI; strength in DHIA test-day integration and genomic-data overlay.",
      "moat": {
        "type": "DHIA cooperative distribution + long install base",
        "switching_cost": "Medium-high (legacy event-log history)",
        "vulnerability": "AI-forward competitors (Nexa, BoviSync, Ever.Ag) bypass DHIA channel"
      },
      "why": "Primary US competitor to DairyComp in cooperative / DHIA-aligned farms. Thin AI roadmap is both a weakness and an opportunity, though DRMS is building out a more modern HerdHQ cloud layer (RapidReports, BovineBio) that narrows the gap somewhat.",
      "confidence": "verified",
      "confidence_note": "Well-established player; limited public financials but market position observable. HerdHQ/RapidReports/BovineBio expansion sourced from trade press (AgProud) only, not independently confirmed on a primary company page.",
      "urls": [
        {
          "label": "drms.org",
          "url": "https://drms.org/"
        }
      ]
    },
    {
      "id": "milkmoovement",
      "name": "MilkMoovement",
      "hq": "Canada / US",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "P"
      },
      "funding": "$20M Series A (VMG Catalyst lead) closed July 2022; prior $3.2M seed (Dynamo Ventures).",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Co-ops and processors, North America; company states (via its own 2026 blog content) that it works with cooperatives/processors handling over 20% of U.S. milk production [company claim, unverified].",
        "growth": "Recent core platform launch; expanding tanker-logistics footprint"
      },
      "what": "Real-time dairy supply chain analytics and settlement, milk scheduling, tanker routing, component testing, payroll automation.",
      "ai": "Predictive routing for tanker logistics, anomaly detection, component-based settlement.",
      "moat": {
        "type": "Logistics + settlement workflow specialization",
        "switching_cost": "High at processor/co-op layer (settlement integration)",
        "vulnerability": "Ever.Ag bundles equivalent; co-op consolidation"
      },
      "why": "Adjacent to PULSE rather than head-to-head, but material threat at co-op and processor layer where VAS competes with Ever.Ag.",
      "confidence": "partial",
      "confidence_note": "Product verified; commercial footprint emerging.",
      "urls": [
        {
          "label": "milkmoovement.com",
          "url": "https://milkmoovement.com/"
        }
      ]
    },
    {
      "id": "stellapps",
      "name": "Stellapps (SmartMoo)",
      "hq": "India (Bangalore, IIT-M)",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "P",
        "alta": "P"
      },
      "funding": "~$66.3M cumulative funding as of 2026 (Tracxn); Nutreco investor.",
      "scale": {
        "revenue": "Estimated ~$15-25M ARR; not formally disclosed",
        "customers": "170+ customers, 42,000+ villages, 14M+ liters/day [company data, 2026]",
        "growth": "Amul, Nandini, Hatsun, Heritage cooperative expansions driving volume"
      },
      "what": "SmartMoo IoT platform. 170+ customers, 42,000+ villages, 14M+ liters/day. Serves Amul, Nandini, Hatsun, Heritage.",
      "ai": "ML for milk yield prediction, supply-chain optimization, fraud detection at collection centers, wearable behavior analytics.",
      "moat": {
        "type": "Cooperative-channel lock-in in world's largest milk market",
        "switching_cost": "High (deep Amul / Mother Dairy integration)",
        "vulnerability": "JioGauSamriddhi subsidizes hardware via telecom ARPU; Nestle/Danone direct-to-co-op plays"
      },
      "why": "Default platform in the world's largest milk-producing nation. Significant barrier to URUS expansion in South Asia.",
      "confidence": "verified",
      "confidence_note": "Funding total per Tracxn 2026; customer stats are company-stated but widely reported.",
      "urls": [
        {
          "label": "stellapps.com",
          "url": "https://www.stellapps.com/"
        },
        {
          "label": "Tracxn profile",
          "url": "https://tracxn.com/d/companies/stellapps/__ZFmdzjFi1h0bSFESFaLsWrarJT8PdfSk4h4pQF4T0MM"
        }
      ]
    },
    {
      "id": "breedr",
      "name": "Breedr",
      "hq": "United Kingdom (London, founded 2018) / operational base reported as United States (Austin, TX) since founder/CEO Ian Wheal's 2022 relocation",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "S",
        "leachman": "P",
        "agriwebb": "P"
      },
      "funding": "$27M Series B closed Aug 26, 2026, led by Partech (via its impact fund) with growth-stage fund Latitude and Series A lead Outsiders Fund participating - brings total funding to $46.6M. Partech's Arnaud Minvielle and Latitude's Remus Brett join the board.",
      "scale": {
        "revenue": "~$5.4M (Latka 2024 estimate); company claims revenue up 230x since 2020 [company claim, unverified]",
        "customers": "Livestock operations across UK, Ireland, and expanding markets; 2M+ cattle now on platform and ~$500M of livestock transacted YTD 2026 [company claim, unverified]; Axios (Aug 26, 2026) separately cites \"over 2,000 global ranchers\" on the platform.",
        "growth": "Moving from livestock management into embedded farmer finance (Breedr Cashflow); named (June 23, 2026) to the UK Agri-Tech Centre's 2026 Global Growth Accelerator Australasia programme alongside Biotangents, with on-farm pilot trials in New Zealand beginning July 2026 via partners Agnition Ventures and AgriTech New Zealand. New Aug 26, 2026 Series B capital earmarked for engineering, rancher acquisition, and new genomic data tracking features."
      },
      "what": "Mobile-first livestock management for cattle, sheep, goats, pigs, horses. Integrated livestock trading marketplace. Embedded farmer finance.",
      "ai": "Daily weight-gain prediction, peak-profit timing per animal, input-cost attribution, AI-backed breeding list recommendations.",
      "moat": {
        "type": "Mobile UX + embedded trading + farmer finance",
        "switching_cost": "Medium (record history + credit relationship)",
        "vulnerability": "Banks offer equivalent credit without tying to platform; Herdwatch wins UK/Ireland SME segment"
      },
      "why": "Moving from livestock management into farmer financial services. Direct competitor to DairyComp's mobile story, to Leachman's bull-and-heifer marketing channel, and a flanking threat to PEAK and Jetstream because seedstock buyers increasingly transact inside Breedr rather than through breed-association catalogues. Its new New Zealand pilot (from July 2026) is a first toehold in a market adjacent to AgriWebb, Leachman, and Genetics Australia territory. The Aug 26, 2026 Series B explicitly earmarks capital for genomic data tracking - a direct incremental encroachment on the genetics/seedstock data layer URUS brands compete on.",
      "confidence": "verified",
      "confidence_note": "Funding publicly reported by AgFunderNews, PitchBook; investors per Crunchbase. UPDATED Rev 10 (Aug 28, 2026): $27M Series B (Aug 26, 2026) corroborated by Breedr's own blog and Axios plus AgFunderNews/Drovers/Feedstuffs/EU-Startups/TechFundingNews. UPDATED Rev 12 (Oct 1, 2026): stronger (though still secondary-sourced) corroboration found for the Austin, TX operational base - multiple independent sources (PitchBook, Crunchbase- and Craft.co-derived address data) converge on \"1515 South Capital of Texas Highway, Suite 306, Austin, TX 78746\" and Breedr's own site has a \"/blog-us/\" section authored by Ian Wheal, consistent with a US operational base since his 2022 relocation. Still not a direct primary-source page read (breedr.co, Crunchbase, PitchBook all blocked by network egress this cycle) - `hq` updated to reflect a dual UK-founding/US-operational framing; recommend a direct-site confirmation next cycle.",
      "urls": [
        {
          "label": "breedr.co",
          "url": "https://www.breedr.co/"
        },
        {
          "label": "$16M Series A",
          "url": "https://agfundernews.com/breedr-bags-16m-as-it-moves-from-livestock-management-into-finance"
        },
        {
          "label": "GGA Australasia selection (June 2026)",
          "url": "https://www.indexbox.io/blog/uk-agri-tech-centre-selects-breedr-and-biotangents-for-2026-global-growth-accelerator-australasia-programme/"
        },
        {
          "label": "$27M Series B (Aug 26, 2026)",
          "url": "https://www.breedr.co/blog-us/breedr-raises-27-million-to-digitize-the-global-beef-supply-chain"
        }
      ]
    },
    {
      "id": "performance",
      "name": "Performance Livestock Analytics (independent; Builders VC-backed)",
      "hq": "United States (Ames, IA)",
      "category": "software",
      "threat": "high",
      "brands": {
        "vas": "S",
        "leachman": "P",
        "agriwebb": "S"
      },
      "funding": "Spun out of Zoetis in July 2023; now an independent agtech, backed by Builders VC (~$7.55M).",
      "scale": {
        "revenue": "Not disclosed (private, independent agtech)",
        "customers": "US feedlots and cow-calf operations",
        "growth": "Independent growth path since the 2023 Zoetis spin-out"
      },
      "what": "Performance Beef (feedlot), Performance Ranch (cow-calf). Closeout reports, invoicing, feed intake and cost tracking.",
      "ai": "Feed intake trend analytics, cost-per-pound-of-gain, pen-level performance benchmarking.",
      "moat": {
        "type": "Feedlot and cow-calf closeout-reporting specialization",
        "switching_cost": "Medium-high (feedlot closeout workflow integrated)",
        "vulnerability": "AgriWebb expands beef feedlot module; breed-association platforms (Red Angus Pro, AngusLink) extend cow-calf reach"
      },
      "why": "Spun out of Zoetis in July 2023 and now an independent agtech (Builders VC-backed). Directly competes with Leachman's closeout-reporting value proposition and is a likely platform to displace spreadsheets among the beef producers Leachman markets to.",
      "confidence": "verified",
      "confidence_note": "Independence from Zoetis (July 2023) and Builders VC backing confirmed via agtech trade press.",
      "urls": [
        {
          "label": "performancelivestockanalytics.com",
          "url": "https://www.performancelivestockanalytics.com/"
        }
      ]
    },
    {
      "id": "milc",
      "name": "MILC Group",
      "hq": "United States",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "P"
      },
      "funding": "Backing not publicly confirmed. The often-cited Nestle / Land O'Lakes link appears to be a conflation with a different company (Vyla, an unrelated dairy-data startup explicitly backed by Nestle/Land O'Lakes/Merck/Lely) rather than a fact about MILC Group itself - no primary source confirms any institutional backing for MILC Group.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Processor co-op relationships",
        "growth": "Product scope and commercial footprint opaque"
      },
      "what": "ONE dairy ERP (herd, feed, parlor) aggregating data across hardware vendors; Mira AI assistant for ONE users.",
      "ai": "Unified analytics layer across disparate hardware vendors.",
      "moat": {
        "type": "Processor co-op relationships + device-agnostic positioning",
        "switching_cost": "Low-medium (aggregation layer, not workflow)",
        "vulnerability": "Parent strategy uncertain; Cargill/Nestle/Danone direct HMS investment could bypass"
      },
      "why": "A platform play analogous to VAS PULSE but with deep processor co-op relationships. Signal to watch: if Cargill, Nestle, or Danone invest directly in an HMS platform, MILC is the vehicle.",
      "confidence": "thin",
      "confidence_note": "Parent relationships referenced in trade press but not independently confirmed from primary filings; commercial scope unclear. UPDATED Rev 9 (Aug 14, 2026): research into the oft-cited Nestle/Land O'Lakes backing rumor found no primary-source confirmation of any institutional/strategic backing for MILC Group itself. A likely source of the conflation was identified: Vyla, a separate dairy-data company (unrelated to MILC Group; makers of the 'Ascend' app), is explicitly described in trade press as 'catalyzed by Nestle, Land O'Lakes, Merck, and Lely.' Recommend treating the Nestle/Land O'Lakes rumor as likely misattributed to MILC Group rather than as an unconfirmed-but-plausible fact about it; MILC Group's actual ownership/backing remains unconfirmed and undisclosed.",
      "urls": []
    },
    {
      "id": "herdwatch",
      "name": "Herdwatch",
      "hq": "Ireland (Clare)",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "S",
        "leachman": "S",
        "agriwebb": "P"
      },
      "funding": "Renatus Capital Partners-backed since 2022; ~$15M annual revenue; new CEO Stephen Crowley appointed Feb 2026 (previously CFO from Sept 2025; ex-Flipdish); founder Fabien Peyaud moved to executive director role.",
      "scale": {
        "revenue": "Not publicly disclosed",
        "customers": "Largest UK/Ireland SME farm app footprint",
        "growth": "Aggressive roll-up: acquired VetDrive (Jan 2026), Flockwatch, ComTag and Lilac Technology; launched Herdi AI farm assistant; Herdi AI farm assistant launched Sept 11, 2025 (TechCentral.ie/Agriland.ie); won Silver, Digital Technology Innovation of the Year, at the LAMMA 2026 Innovation Awards (per Enterprise Ireland coverage)."
      },
      "what": "Mobile-first farm app (dairy, beef, sheep). Treatment tracking, breeding records, compliance forms.",
      "ai": "Smart reporting, OCR-based entry, AI-driven breeding list recommendations.",
      "moat": {
        "type": "SME farm brand + compliance workflow lock-in",
        "switching_cost": "Low-medium (mobile-first, portable records)",
        "vulnerability": "Breedr layers finance; Cattlytics offers chatbot; AgriWebb dairy expansion"
      },
      "why": "Strong among SME farms (100 to 300 cows). Brand-building up-market toward larger commercial dairies.",
      "confidence": "partial",
      "confidence_note": "User-base positioning is company-stated; revenue private. UPDATED Rev 13 (Nov 1, 2026): Herdi launch date and LAMMA 2026 Silver award added (trade-press sourced, not independently primary-fetched). A trade-press figure of \"22,000+ dairy, beef and sheep farms\" using Herdwatch/Herdi surfaced but could not be independently verified against the company's own site this cycle - treat as [trade-press-sourced, unverified] pending confirmation.",
      "urls": [
        {
          "label": "herdwatch.com",
          "url": "https://www.herdwatch.com/"
        }
      ]
    },
    {
      "id": "simherd",
      "name": "SimHerd A/S",
      "hq": "Denmark (Aarhus University spinout, Viborg)",
      "category": "software",
      "threat": "medium",
      "brands": {
        "vas": "S",
        "alta": "S",
        "genex": "S",
        "genetics_aus": "S"
      },
      "funding": "Private; Aarhus University spinout founded 2010.",
      "scale": {
        "revenue": "Not publicly disclosed",
        "customers": "Vets, breeding advisors, and consultants across Denmark, Finland, Sweden, Netherlands, and other European markets",
        "growth": "Established advisory-tool footprint; expanding European veterinary and cooperative-advisor adoption"
      },
      "what": "Herd-level simulation model that runs a digital twin of every cow in a specific dairy herd over a 10-year horizon in weekly steps, replicated 100 times for statistical validity. Scope covers breeding, reproduction, feeding, health, production, and barn-facility decisions. Expanding into SimGoat and SimSheep, EIP (EU European Innovation Partnership)-co-funded decision-support tools for goat/sheep producers, developed with the Dutch Sheep and Goat Breeders Association (Nederlandse Schapen- en Geitenfokkers Organisatie) and the Goat Improvement Company; first farmer testing beginning in 2026.",
      "ai": "Stochastic simulation + economic scenario modeling; not ML-driven today but the closest commercial analog to a full dairy-cow digital twin.",
      "moat": {
        "type": "Academic research heritage + Nordic veterinary and advisor channel + validated multi-decade simulation model",
        "switching_cost": "Medium (advisor workflow + validated scenario outputs)",
        "vulnerability": "AI-forward decision tools (Connecterra Copilot, Nexa Daisy, VAS copilot) converge on the same use case with better UX; SimHerd must modernize or narrow to deep simulation"
      },
      "why": "Most defensible commercial 'digital twin' in dairy today. Does not sell semen or hardware, so not head-to-head with Alta/GENEX, but shapes bull and management choices at the advisor layer, which is URUS's sales channel. As the digital-twin category solidifies 2025 to 2028, SimHerd is the reference implementation European competitors will point to and a credible M&A target for URUS to own the decision-layer narrative.",
      "confidence": "verified",
      "confidence_note": "University heritage, product scope, and European advisor adoption documented via Aarhus University and SimHerd corporate site. UPDATED Rev 12 (Oct 1, 2026): SimGoat/SimSheep expansion confirmed via SimHerd's own site (simherd.com/en/simherd-expands-to-goats-and-sheep/) - a primary source, though direct fetch was blocked this cycle (relied on search-index synthesis); exact announcement date not pinned down beyond \"2026.\"",
      "urls": [
        {
          "label": "simherd.com",
          "url": "https://simherd.com/en/"
        },
        {
          "label": "Aarhus University spinout page",
          "url": "https://international.au.dk/collaboration/technology-transfer/spin-outs/simherd"
        }
      ]
    },
    {
      "id": "lely",
      "name": "Lely (Horizon / A5 Next)",
      "hq": "Netherlands (Maassluis)",
      "category": "milking",
      "threat": "high",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "Private (Van der Lely family); dominant global robotic milking leader for 30+ years.",
      "scale": {
        "revenue": "EUR 1,014M FY2025 (+18% YoY; first year above EUR 1B)",
        "customers": "50,000+ Astronaut robots installed across 40+ countries; ~2,500 global employees",
        "growth": "FY2025 driven by strong milk prices and robust demand; Lely flags 2026 as a more challenging year"
      },
      "what": "Lely Horizon farm OS, Astronaut A5 Next robotic milking, Vector feeding robot, Discovery manure, Lely Hub data gateway.",
      "ai": "AI teat detection, predictive fertility, feed efficiency, cow flow.",
      "moat": {
        "type": "Hardware lock-in (physical robots) + closed ecosystem + 30-year install base",
        "switching_cost": "Very high (robot lifecycle 10-15 years; barn retrofit cost)",
        "vulnerability": "Horizon API opens under regulatory / customer pressure; new-build dairies choose open stacks; BouMatic Gemini UP, DeLaval VMS V310"
      },
      "why": "Horizon is becoming a true integrated farm OS. Closed hardware-first ecosystem locks customers into Lely stack.",
      "confidence": "verified",
      "confidence_note": "Public financial reporting via Lely corporate site; installed-robot count publicly stated.",
      "urls": [
        {
          "label": "lely.com",
          "url": "https://www.lely.com/"
        },
        {
          "label": "Lely 2024 financials",
          "url": "https://www.lely.com/about-lely/news/lely-reports-financials-over-2024/"
        }
      ]
    },
    {
      "id": "delaval",
      "name": "DeLaval (DelPro + VMS)",
      "hq": "Sweden",
      "category": "milking",
      "threat": "high",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "Tetra Laval subsidiary (private). #2 global milking equipment.",
      "scale": {
        "revenue": "€1.3B 2024 (-5% YoY)",
        "customers": "Global dairy footprint; large rotary and VMS install base",
        "growth": "Order intake recovered H2 2024 driven by European automated milking and US large rotaries"
      },
      "what": "DelPro FarmManager, VMS V300/V310 robotic, Herd Navigator inline milk analyzer, 3D-camera BCS. Two new analytics/dealer-tooling additions since Sep 1, 2026: \"Milk Solids Analysis\" added to the BioSensors portfolio for the VMS V300 series (Sept 11, 2026, automatically measuring fat/protein/lactose during milking), and \"DeLaval Plus\" (Sept 22, 2026), a new US digital platform/dealer portal giving farmers and dealers Milking Efficiency, cow Adaptability assessment, Alerts Monitoring, Milking Hygiene Analysis, Vacuum Analysis, and VMS Analysis insights.",
      "ai": "Biomodel suite, Mastitis Detection Index, BCS via 3D mapping, automatic ration calc, VMS InControl Plus AI teat handling.",
      "moat": {
        "type": "Hardware lock-in + Tetra Laval parent balance sheet",
        "switching_cost": "Very high (installed parlors and rotaries)",
        "vulnerability": "Lely dominates new-build robotic; GEA CattleEye closes AI gap"
      },
      "why": "#2 global vendor. Strong in parlor and robotic. DelPro + Herd Navigator + 3D BCS is a credible AI stack but has not announced an LLM / copilot layer.",
      "confidence": "verified",
      "confidence_note": "Tetra Laval annual report discloses DeLaval revenue and segment performance. UPDATED Rev 12 (Oct 1, 2026): Milk Solids Analysis and DeLaval Plus sourced via morningagclips.com and dairybusiness.com; these are analytics/dealer-tooling additions, not an LLM/copilot layer, so the `why` field's note that DeLaval \"has not announced an LLM/copilot layer\" still holds.",
      "urls": [
        {
          "label": "delaval.com",
          "url": "https://www.delaval.com/"
        },
        {
          "label": "Tetra Laval 2024-25 report",
          "url": "https://corporate.delaval.com/wp-content/uploads/2025/05/Tetra_Laval_report_2024_2025_Final.pdf"
        }
      ]
    },
    {
      "id": "gea",
      "name": "GEA (DairyNet + CattleEye)",
      "hq": "Germany",
      "category": "milking",
      "threat": "high",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "Public (GEA Group AG; XETRA: G1A). Acquired CattleEye March 2024.",
      "scale": {
        "revenue": "EUR 5.495B FY2025 (+1.4%; organic +3.7%); GEA entered the DAX index Sept 2025; Q2 2026 revenue +10.0% YoY to EUR 1.442B (organic +11.0%); H1 2026 revenue EUR 2,715.6M (+5.7%, organic +8.2%); Q3 2026 revenue +7.0% YoY to EUR 1,461.2M (organic +6.2%)",
        "customers": "Global; Farm Technologies one of two growth drivers",
        "growth": "H1 2026 report (Aug 10, 2026): Farm Technologies segment organic order intake +11.4%, organic sales +15.4% (new-machine sales +22.6%), segment EBITDA before restructuring +EUR 3M to EUR 30M (margin -0.2pp to 14.2%); full-year Farm Technologies revenue guidance now 8-10% organic (down from the >20% pace seen in H1, per management, due to tougher H2 comparables) - group-level FY2026 guidance itself unchanged from the Jul 30-31 raise. Group Q2 2026 order intake +14.2% to EUR 1,495M, EBITDA margin 17.4%; H1 2026 order intake EUR 2,949.0M (+8.3%). Separately, GEA announced (ad-hoc, Aug 5, 2026) a new share buyback program of up to EUR 500M (first EUR 250M tranche starting immediately, shares to be cancelled). UPDATED Rev 14 (Nov 9, 2026 release, within this review window): Q3 2026 group order intake +20.3% YoY to EUR 1,650.7M (organic +19.5%); Q3 group EBITDA margin before restructuring hit a record 17.9%; Q3 free cash flow EUR 135M (Q3 2025: EUR 52M); nine-month 2026 order intake +12.3% to EUR 4,599.7M (organic +13.7%); book-to-bill ratio 1.13; order backlog EUR 3,722.2M (+20.0%). Release attributed strength to Dairy Processing, Beverage and Pharma customer industries (Farm Technologies not separately called out this quarter). FY2026 group guidance reaffirmed unchanged (organic revenue growth 6.0-8.0%, EBITDA margin before restructuring 17.0-17.4%, ROCE 36.0-40.0%). Farm Technologies segment-level Q3 order intake/revenue/margin were NOT found in available secondary coverage - this is a recurring disclosure gap also noted at Rev 8; the full GEA Q3 2026 statement (segment tables) was not directly accessible (gea.com blocked by network egress in this research pass)."
      },
      "what": "GEA DairyNet herd management, DairyRobot R9500, DairyRotor T8900, DairyProQ automated parlor, CattleEye computer vision. NEW at EuroTier 2026 (Nov 10-13, Hanover, Hall 13 Booth C25) [company claim via trade press, not independently reviewed]: DairyRobot R9500 'Edition 100' (100 Years Edition) debuting GEA's new group-wide 'Kinetic Edge' design language for the first time in Farm Technologies, with a larger 18.5-inch Full HD control screen; DairyRobot R9600, a new semi-subway batch-milking concept for automated group milking at fixed times with reduced construction/retrofit requirements; DairyProX, bringing automated/semi-automated milking processes into conventional (non-robotic) milking parlors; and a new Digital Flow Meter sensor for milk-yield measurement.",
      "ai": "CattleEye: single-camera lameness + BCS, 200,000+ cattle, 23 countries. AI lab with 20+ hires (Belfast, opened ~March 2026, focused on CattleEye and related products per trade press). CDCB research on genetic basis of lameness. NEW: 'DairyNet Intelligence' - GEA's first AI functions built into the DairyNet herd-management system, drawing on CattleEye data, unveiled at EuroTier 2026; per GEA's own release these are currently in a testing phase, with rollout planned to selected farms in late 2026 or early 2027 [company claim, unverified].",
      "moat": {
        "type": "Public parent balance sheet + vision AI ownership + AI lab hiring",
        "switching_cost": "High at hardware layer; medium if CattleEye distributed stand-alone",
        "vulnerability": "CattleEye unbundled from GEA hardware opens it to VAS-friendly deployment; Nedap SmartSight is head-to-head vision"
      },
      "why": "Fastest-growing AI story in legacy OEMs. CattleEye gives GEA hardware-independent vision data. Threat: if CattleEye gets distributed outside GEA-owned farms.",
      "confidence": "verified",
      "confidence_note": "GEA is publicly listed; all financials and CattleEye acquisition publicly disclosed. UPDATED Rev 8 (Aug 12, 2026): the H1 2026 report (Aug 10, 2026) resolved the prior cycle's pending item - Farm Technologies segment-level figures are now available; CattleEye itself is still not broken out at the sub-segment level. UPDATED Rev 14 (Dec 1, 2026 review): added Q3 2026 group results (Nov 9, 2026 release) and EuroTier 2026 (Nov 10-13) product/AI announcements. Group-level Q3 figures are well-sourced via multiple secondary outlets, but gea.com itself could not be directly fetched in this pass (blocked by network egress), so treat as WebSearch-snippet-sourced pending direct verification. Farm Technologies Q3-specific segment breakout was NOT found this cycle - worth re-checking once the full Q3 statement is accessible. EuroTier 2026 product/AI items are GEA's own trade-press announcements relayed via search snippets, i.e. company claims, not independently reviewed or benchmarked.",
      "urls": [
        {
          "label": "gea.com",
          "url": "https://www.gea.com/"
        },
        {
          "label": "CattleEye acquisition March 2024",
          "url": "https://www.gea.com/en/news/corporate/2024/gea-adds-proven-ai-solution-to-portfolio/"
        },
        {
          "label": "GEA H1 2026 results (Aug 10, 2026)",
          "url": "https://www.webdisclosure.com/press-release/gea-group-aktiengesellschaft-etr-g1a-gea-second-quarter-figures-double-digit-growth-in-order-intake-and-revenue-with-significantly-higher-profitability-u9xLe8cyWPI"
        },
        {
          "label": "GEA Q3 2026 results (Nov 9, 2026) - secondary coverage",
          "url": "https://www.vinetur.com/en/20261109110754/gea-reports-a-203-jump-in-third-quarter-orders-on-stronger-customer-spending.html"
        },
        {
          "label": "GEA EuroTier 2026 DairyRobot R9500 Edition 100 (trade press)",
          "url": "https://www.gea.com/en/news/trade-press/2026/eurotier-dairyrobot-r9500-e100/"
        }
      ]
    },
    {
      "id": "afimilk",
      "name": "Afimilk (AfiFarm + Afi2Go)",
      "hq": "Israel (Kibbutz Afikim)",
      "category": "milking",
      "threat": "high",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "Private; owned by Kibbutz Afikim + Fortissimo Capital Fund.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Large commercial herds in Russia, China, LATAM, US mega-dairies",
        "growth": "Continued expansion in large-herd commercial segment"
      },
      "what": "AfiFarm 5.5.x (adds Group Heat Stress detection via AfiCollar in 5.5.1, and heat-event logging via Afi2Go Prime in 5.5.3; supersedes the previously-listed 5.3) [version per Afimilk's own release-note pages; exact date within the window not pinned down - likely an uncaptured earlier update], Afi2Go Pro, AfiTag II pedometers, AfiCollar, AfiLab inline milk, AfiAct II, parlor automation. Also launched a \"Feed Efficiency Service\" (Mar 2026) helping farmers reduce feed costs and cut methane emissions. NEW (noted at EuroTier 2026, Nov 10-13, Hanover): the DLG Innovation Commission's EuroTier 2026 awards listing credits Afimilk with an \"AfiFarm Spark Milking Autopilot\" entry, and separately lists Afimilk's AfiCollar feed-efficiency service among health/reproduction innovations. Afimilk's own site independently describes \"AfiFarm Spark\" as an AI-layered herd-management dashboard (health/milk/reproduction data, adjustable alert sensitivity) tied into AfiCollar. The specific \"Milking Autopilot\" naming/functionality was only seen via a secondary aggregator summarizing the DLG list, not fetched from a DLG or Afimilk primary source directly, so treat the exact product scope as [company claim, unverified / thin sourcing].",
      "ai": "Automated mastitis, NEB, digestive, anestrus detection. Per-cow insemination windows. AfiFarm Spark adds an AI-driven dashboard layer over existing herd data (per Afimilk's own product pages) [company claim, unverified].",
      "moat": {
        "type": "Vertically integrated hardware + software stack + large-herd expertise",
        "switching_cost": "Very high (installed hardware across parlor and monitoring)",
        "vulnerability": "Chinese domestic vendors; GEA/DeLaval undercut in large-herd new builds"
      },
      "why": "Arguably the most vertically integrated hardware-plus-software stack outside DeLaval/Lely. Strong in large commercial herds (Russia, China, LATAM, US mega-dairies).",
      "confidence": "partial",
      "confidence_note": "Private company; product footprint well documented in trade press but financials not public. UPDATED Rev 13 (Nov 1, 2026): corrected the AfiFarm version number from the stale \"5.3\" to the current 5.5.x line per Afimilk's own release notes; exact update date unconfirmed, likely predates this window. UPDATED Rev 14 (Dec 1, 2026 review): added the EuroTier 2026 (Nov 10-13) DLG Innovation Commission listing referencing \"AfiFarm Spark Milking Autopilot\" and the AfiCollar feed-efficiency service; sourced only via a secondary aggregator summarizing the DLG award list plus Afimilk's own (unfetched, egress-blocked) product pages describing Spark generally - this is WebSearch-snippet-only, not a directly verified primary source, and the precise \"Milking Autopilot\" feature/date remains thin.",
      "urls": [
        {
          "label": "afimilk.com",
          "url": "https://www.afimilk.com/"
        },
        {
          "label": "afimilk.com - AfiFarm Spark",
          "url": "https://www.afimilk.com/solution/afifarm-spark/"
        }
      ]
    },
    {
      "id": "boumatic",
      "name": "BouMatic (SmartDairy + Gemini UP)",
      "hq": "United States / Belgium",
      "category": "milking",
      "threat": "medium",
      "brands": {
        "vas": "P",
        "alta": "S"
      },
      "funding": "Private.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Mid-market US + EU dairies",
        "growth": "Gemini UP robotic milker emerging in mid-market"
      },
      "what": "SmartDairy herd management, Gemini UP robotic milker, MilkGenius InLine Milk Analyzer, liquid feed dispensers.",
      "ai": "Predictive mastitis and metabolic detection, milk-quality-triggered automated supplement feeding.",
      "moat": {
        "type": "Mid-market OEM position + inline milk quality",
        "switching_cost": "High at hardware layer",
        "vulnerability": "Lely / DeLaval pricing pressure; SomaDetect / Labby commoditize inline milk AI"
      },
      "why": "Gemini UP + MilkGenius rivals Lely A5 Next and DeLaval VMS in the mid-market.",
      "confidence": "partial",
      "confidence_note": "Private company; product line well-known.",
      "urls": [
        {
          "label": "boumatic.com",
          "url": "https://www.boumatic.com/"
        }
      ]
    },
    {
      "id": "halter",
      "name": "Halter",
      "hq": "New Zealand (Auckland)",
      "category": "wearables",
      "threat": "critical",
      "brands": {
        "alta": "P",
        "leachman": "P",
        "vas": "S",
        "genetics_aus": "S"
      },
      "funding": "Series E $220M USD (NZ$377M) at $2B USD valuation, announced March 24, 2026, led by Founders Fund (Peter Thiel). Series D June 2025 was $165M at $1.65B. Valuation doubled in 9 months.",
      "scale": {
        "revenue": "Not disclosed at group level; est. $80-120M ARR post Series E given collar base + SaaS bundle. Halter Limited (NZ subsidiary only, not global group revenue) reported NZ$98.1M revenue for the nine months to Dec 31, 2025 (vs. NZ$71M for the full prior fiscal year to Mar 31, 2025), NZ after-tax profit NZ$2.57M, as it transitions to a Dec fiscal year-end to align with its US parent.",
        "customers": "3,500+ farmers/ranchers across NZ, Australia and the US (unchanged); 1.5 million collars on cattle globally as of Aug 2026 (up from ~1M+ prior), incl. 500,000+ new collar sign-ups in Q2 2026 alone following the April 2026 direct-to-satellite launch; ~1,000 American ranches; operating in more than half of US states",
        "growth": "Doubled valuation in under a year; launched 'Beef Pro' (June 30, 2026), a data/planning/decision layer for US beef producers built on top of virtual fencing; UK + Ireland + South America expansion continuing per Series E plans; largest-ever hiring push (200+ roles) at Auckland HQ; direct-to-satellite virtual fencing (Starlink/T-Mobile) live since May 2026. Global headcount up to 535 as of Aug 2026 (from 255 a year earlier; 391 in NZ)."
      },
      "what": "Solar GPS smart collar with virtual fencing, pasture rotation, behavior monitoring, remote cattle movement, now expanding via 'Beef Pro' into active on-ranch performance management (grazing data, satellite forage signals, automated record-keeping) for US beef producers. Direct-to-satellite (Starlink/T-Mobile) connectivity live since May 2026, removing the cell-tower requirement.",
      "ai": "Cowgorithm trained on ~7 billion hours of cattle behavior [company claim, consistent with collar base over time]. 6,000+ data points per minute per collar.",
      "moat": {
        "type": "Data scale (7B behavior hours) + hardware subsidization via Series E + Founders Fund relationship",
        "switching_cost": "Very high (solar collars 3-5 year lifecycle; virtual-fence paddock records)",
        "vulnerability": "GrazeMate drones undercut unit economics on herding; regulatory rollback on virtual fence; Merck/Vence closes AI gap; hardware reliability - Farmers Weekly (NZ) reported (Jul-Aug 2026) that Halter is replacing early-generation collars nationwide after battery/hardware failures disrupted farms during winter 2026, compensating affected farmers under its SaaS model and standing up a dedicated hardware-reliability/failure-analysis engineering team (confirmed by Halter NZ country director Josh Townsend)"
      },
      "why": "No longer emerging. With $220M fresh capital and ~7B hours of training data, Halter is positioned to push from pasture into US confinement dairy, layer LLM and health-analytics products on top, and subsidize hardware to buy distribution. Convergence with Nexa (LLM) and GEA CattleEye (vision) is one of the most important competitive stories to watch over the next 18 months.",
      "confidence": "verified",
      "confidence_note": "Funding publicly announced; collar base and US state count publicly reported; 7B hours is company-stated but consistent with math. UPDATED Rev 8 (Aug 12, 2026): collar count, NZ subsidiary revenue, and headcount figures from an Aug 11, 2026 NZ financial-disclosure filing, reported by NZ Herald, RNZ, and BusinessDesk (trade/business press, not just company self-reporting). UPDATED Rev 13 (Nov 1, 2026): added the Jul-Aug 2026 collar hardware-reliability/replacement issue (two independent Farmers Weekly NZ articles) to `moat.vulnerability` - an uncaptured fact from just before this dataset's prior verification window, not a November event.",
      "urls": [
        {
          "label": "halter.co.nz",
          "url": "https://halter.co.nz/"
        },
        {
          "label": "Halter Series E announcement",
          "url": "https://www.halterhq.com/en-us/news/halter-raises-220m-in-series-e-to-accelerate-global-expansion-of-virtual-fencing"
        },
        {
          "label": "Fortune coverage (Thiel $220M)",
          "url": "https://fortune.com/2026/04/13/halter-ceo-craig-piggott-peter-thiel-ai-cowgorithm/"
        },
        {
          "label": "Halter launches Beef Pro (Jun 30, 2026)",
          "url": "https://www.globenewswire.com/news-release/2026/06/30/3319740/0/en/halter-launches-major-upgrade-to-help-american-beef-producers-graze-smarter-and-boost-animal-performance.html"
        },
        {
          "label": "NZ Herald: Halter NZ business revenue/customer numbers (Aug 11, 2026)",
          "url": "https://www.nzherald.co.nz/business/halters-new-zealand-business-sees-revenue-jump-reveals-new-customer-numbers/"
        }
      ]
    },
    {
      "id": "sensehub",
      "name": "Allflex / SenseHub (Merck)",
      "hq": "Israel / US (Merck Animal Health)",
      "category": "wearables",
      "threat": "critical",
      "brands": {
        "alta": "P",
        "vas": "C",
        "genex": "S",
        "leachman": "P"
      },
      "funding": "Merck Animal Health segment of Merck & Co (NYSE: MRK).",
      "scale": {
        "revenue": "Merck Animal Health FY2024 $5.9B (+4%); Q1 2026 Animal Health sales $1.791B (+6% ex-FX; livestock +8%, companion animal +4%); Q2 2026 (Aug 4, 2026) Animal Health sales $1.8B (+8% reported), Livestock sales +6-8% to ~$1.04B, Companion Animal $734M (+5%); SenseHub portion still not broken out; Q3 2026 (reported Oct 29, 2026): Animal Health sales $1.7B (+4% reported, +3% ex-FX) - a clear deceleration from Q1 2026 (+13%/+6% ex-FX) and Q2 2026 (+8%/+6% ex-FX); Livestock sub-segment $1,048M (+2% YoY), company attributes growth to higher poultry demand rather than dairy/cattle; Companion Animal $628M (+6%). SenseHub/Allflex portion still not broken out separately. No Merck Q4/full-year 2026 guidance update found since the Oct 29 Q3 release; Q4/FY results are not due until early 2027.",
        "customers": "2M+ cows monitored in the US, milestone reached August 19, 2025",
        "growth": "Animal Health cited as a key growth driver alongside oncology in Q1 2026 Merck earnings; Vence virtual fencing adjacency"
      },
      "what": "SenseHub Dairy: unified brand for SCR Heatime + Allflex DataFlow + eSense ear tags + neck collars. 2M+ US cows monitored. Sept 29, 2026: Merck Animal Health expanded SenseHub Dairy Youngstock (calf monitoring) to also support bucket-fed preweaned calves on the same hardware, and launched \"SenseHub Insights,\" a new herd-level management dashboard for trend monitoring/decision-making. Nov 17, 2026: Merck Animal Health introduced \"Allflex Link,\" a next-generation stick reader succeeding the AWR300, which pairs standard RFID/EID tag reading with an integrated NFC reader so the same device can read EID tags and pair with SenseHub monitoring hardware without buying a separate reader; priced the same as the AWR300 and compatible with the Allflex Connect app.",
      "ai": "Heat detection, fresh cow report, distress alerts, rumination, calf monitoring. Youngstock monitoring now extends to bucket-fed calves alongside bottle-fed; SenseHub Insights adds herd-level analytics on top of individual-animal alerts.",
      "moat": {
        "type": "Merck Animal Health distribution + vet channel + global ID/traceability standard",
        "switching_cost": "Very high (ear tag physical replacement + DataFlow integration)",
        "vulnerability": "Alta COW WATCH wins on genomic integration; CowManager distributes via cooperative channels Merck doesn't own"
      },
      "why": "Single largest competitor to Alta COW WATCH in North America. Owned by Merck. Deep distribution via Merck Animal Health vets.",
      "confidence": "verified",
      "confidence_note": "Merck public filings; customer scale publicly reported. UPDATED Rev 13 (Nov 1, 2026): Q3 2026 Merck results (Oct 29, 2026) show Animal Health growth decelerating to +4% reported (+3% ex-FX) and Livestock to +2% YoY, management attributing growth to poultry demand, not dairy/cattle. SenseHub/Allflex/Vence still not broken out. UPDATED Rev 14 (Dec 1, 2026): added the Nov 17, 2026 Allflex Link stick-reader launch (RFID/EID + NFC, pairs with SenseHub) to `what`, sourced via trade press and corroborated by Allflex's own product flyer. No Merck Q4/full-year 2026 guidance update found since the Oct 29 Q3 release.",
      "urls": [
        {
          "label": "allflex.global",
          "url": "https://www.allflex.global/"
        },
        {
          "label": "Merck Q2 2026 results (Aug 4, 2026)",
          "url": "https://www.merck.com/news/merck-announces-second-quarter-2026-financial-results/"
        },
        {
          "label": "Merck Q3 2026 results (Oct 29, 2026)",
          "url": "https://www.merck.com/news/merck-announces-third-quarter-2026-financial-results/"
        },
        {
          "label": "Feedstuffs: Merck's new stick reader connects cattle ID and monitoring data (Nov 17, 2026)",
          "url": "https://www.feedstuffs.com/beef/merck-s-new-stick-reader-connects-cattle-id-and-monitoring-data"
        },
        {
          "label": "Allflex Link Stick Reader product sheet",
          "url": "https://www.allflex.global/wp-content/uploads/2025/01/Allflex-Link-Stick-Reader-MSD.pdf"
        }
      ]
    },
    {
      "id": "nedap",
      "name": "Nedap (CowControl + SmartSight)",
      "hq": "Netherlands (Groenlo)",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P",
        "vas": "C"
      },
      "funding": "Public (Euronext: NEDAP).",
      "scale": {
        "revenue": "~EUR 279M FY2025 (revenue +11% YoY); H1 2026 revenue EUR 152.0M (+13% YoY); 9-month 2026 (trading update Oct 15, 2026) revenue EUR 228.1M (+11% YoY); Q3 2026 standalone revenue EUR 76.0M (+7% YoY), a deceleration from H1's +13%; recurring revenue EUR 95.7M over nine months (+17%, now 42% of cumulative turnover). Nedap guided H2 2026 turnover to exceed H2 2025. [WebSearch-snippet-only] Secondary coverage of the same Oct 15, 2026 trading update describes the Livestock segment specifically as having declined year-over-year in Q3 2026 against a strong Q3 2025 comparison, attributed to delivery/order timing and the continued shift to subscription-based (recurring-revenue) offerings rather than one-time hardware sales - this segment-level nuance should be confirmed against Nedap's own Q3 trading-update PDF next cycle.",
        "customers": "Integrates with Lely Horizon and most HMS including VAS",
        "growth": "FY2025 revenue +11%, operating margin +180bps; key markets +18%; H1 2026 operating margin improved to 12.1% (H1 2025: 10.3%); Livestock/SmartTag explicitly cited as a major growth contributor earlier in 2026; new automated SmartTag production facility opened to expand capacity; Q3 2026 Livestock momentum reportedly cooled per the note above."
      },
      "what": "SmartTag Ear / Neck / Leg, Nedap Now cloud, SmartSight AI video for locomotion. Lely Horizon integration.",
      "ai": "SmartSight AI computer-vision lameness detection (US + Ireland). Behavior modeling.",
      "moat": {
        "type": "Integration breadth + European premium brand + SmartSight vision differentiation",
        "switching_cost": "Medium-high (integrated across HMS stack)",
        "vulnerability": "GEA CattleEye cuts price on vision; MILC or JioGauSamriddhi regionally underprice"
      },
      "why": "Premium European competitor. SmartSight brings vision AI head-to-head against GEA CattleEye. Integrates with almost every HMS including VAS.",
      "confidence": "verified",
      "confidence_note": "Publicly listed; audited annual report discloses Livestock segment share. UPDATED Rev 13 (Nov 1, 2026): Q3/9-month 2026 trading-update figures added (Oct 15, 2026 release; primary nedap.com release not independently re-fetched this cycle). UPDATED Rev 14 (Dec 1, 2026): added a Livestock-segment-specific Q3 2026 decline noted by secondary financial-news sites reproducing the same release - WebSearch-snippet-only, not independently confirmed against Nedap's own PDF, so flagged rather than treated as fully verified. Also surfaced an unverified lead (an undated headline) suggesting a Nedap CEO succession/departure was announced sometime in 2026; could not confirm timing or details before this cycle's search budget was exhausted - flagged for follow-up verification next revision, not yet reflected in any field.",
      "urls": [
        {
          "label": "nedap-livestockmanagement.com",
          "url": "https://nedap-livestockmanagement.com/"
        },
        {
          "label": "Nedap 2024 annual figures",
          "url": "https://nedap.com/wp-content/uploads/2025/03/Press-release-Annual-figures-2024.pdf"
        },
        {
          "label": "Secondary coverage of Oct 15, 2026 Q3 trading update (Livestock segment decline)",
          "url": "https://www.ideal-investisseur.fr/en/stock-news/nedap-recurring-revenues-up-17-growth-down-to-7-in-third-quarter/27183.html"
        }
      ]
    },
    {
      "id": "cowmanager",
      "name": "CowManager (SensOor + Youngstock)",
      "hq": "Netherlands (Harmelen)",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P",
        "vas": "C",
        "genex": "S"
      },
      "funding": "Private. Distributed via Select Sires / CentralStar.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "US Select Sires / CentralStar / Premier Select Sires cooperative footprint",
        "growth": "Youngstock Module (EuroTier 2024 Silver) extends into pre-weaning calves. Nov 2026: CowManager expanded its US team with 4 strategic hires, including a dedicated \"Sortgate\" specialist to coordinate rollout/implementation of CowManager's \"Sort my Cow\" automated sorting gates - a product line not previously captured in this dataset, suggesting CowManager is diversifying from sensing into on-farm automation (gate control), adjacent to its core ear-tag monitoring business."
      },
      "what": "CowManager SensOor ear tags. Youngstock Module for calves fusing temperature + accelerometry. New Milk Sensor (unveiled June 3, 2026) measures conductivity, milk production, milk flow, vacuum, and milk temperature at the quarter level for mastitis early-warning and parlor-performance monitoring; wireless, compatible with multiple parlor brands, company states initial rollout later in 2026 and wider availability in 2027 [company timeline, unverified independently]. Also markets \"Sort my Cow,\" an automated sorting-gate product (US rollout being staffed up as of Nov 2026).",
      "ai": "AI-powered Youngstock Monitor, ear-temperature + movement fused ML for disease detection, heat, rumination. New Milk Sensor adds quarter-level mastitis early-warning analytics and parlor-performance monitoring.",
      "moat": {
        "type": "Cooperative channel (Select Sires) + pre-weaning module",
        "switching_cost": "Medium-high (ear tag physical and workflow)",
        "vulnerability": "Select Sires channel dependence; Merck SenseHub deeper animal-health integration"
      },
      "why": "Strong US Select Sires / CentralStar / Premier Select Sires cooperative distribution. Direct competitor to Alta COW WATCH on the cooperative channel. Youngstock Module extends into pre-weaning calves where VAS has minimal native monitoring. New US hiring push (incl. a role dedicated to an automated sorting-gate product) signals expansion beyond pure sensing into on-farm automation.",
      "confidence": "verified",
      "confidence_note": "Distribution partnerships and product-line confirmed by multiple trade sources. UPDATED Rev 14 (Dec 1, 2026): added the Nov 2026 US hiring expansion and the previously-uncaptured \"Sort my Cow\" automated sorting-gate product, sourced via trade press (WebSearch-snippet; primary cowmanager.com page not independently fetched this cycle). Milk Sensor rollout timeline (2026 soft launch / 2027 wide availability) remains company-stated, unconfirmed independently.",
      "urls": [
        {
          "label": "cowmanager.com",
          "url": "https://www.cowmanager.com/"
        },
        {
          "label": "Feedstuffs: CowManager expands U.S. team with 4 strategic hires (Nov 2026)",
          "url": "https://www.feedstuffs.com/agribusiness-news/cowmanager-expands-u-s-team-with-4-strategic-hires"
        }
      ]
    },
    {
      "id": "smaxtec",
      "name": "smaXtec",
      "hq": "Austria (Graz)",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P"
      },
      "funding": "KKR + Highland Europe acquired a majority stake (~EUR 190M) in January 2025; new CEO Charlie Sheppy.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "EU + US premium segment",
        "growth": "HPAI study (MSU + Journal of Dairy Science 2025) driving US adoption"
      },
      "what": "Intraruminal bolus, TruTemp inner body temperature, pH bolus, smaXtec Cloud, TruAdvice mobile app. Won a EuroTier 2026 Innovation Award Gold Medal and the DLG Animal Welfare Award 2026 (jointly with barn-automation company Lock GmbH) for \"SmartCalving\": combines smaXtec's bolus-based early calving detection with Lock's automated barn-environment control, so barn conditions (ventilation/climate) adjust automatically as calving approaches - smaXtec's first move from pure sensing into actuation/barn-automation integration. EuroTier 2026 (Hannover) ran Nov 10-13, 2026; German trade press corroborates both awards were presented at/around the show, confirming the prior \"announced ahead of, not yet exhibited\" status has now resolved to an actual EuroTier presence. No post-show reporting found yet on commercial shipping date, pricing, or sales uptake for SmartCalving.",
      "ai": "TruAdvice generates probability-scored disease indications (mastitis, metritis, ketosis). 15-hour calving alert. MSU study in Journal of Dairy Science shows bolus detects HPAI fever up to 7 days pre-symptomatic.",
      "moat": {
        "type": "Only bolus-at-scale + unique disease-prediction accuracy + published research",
        "switching_cost": "High (bolus physically inserted; 4-year life)",
        "vulnerability": "Competitors replicate bolus form factor; regulatory changes on bolus insertion"
      },
      "why": "Only bolus-based player at scale. Unique disease-prediction accuracy. HPAI early-detection capability is a material differentiator given US H5N1 outbreak in dairy.",
      "confidence": "verified",
      "confidence_note": "Peer-reviewed HPAI study (Michigan State University, Journal of Dairy Science) supports the 7-day claim. UPDATED Rev 12 (Oct 1, 2026): SmartCalving/Lock GmbH partnership sourced via trade press (DLG awards coverage). UPDATED Rev 14 (Dec 1, 2026): confirmed via German ag trade press that EuroTier 2026 took place Nov 10-13, 2026 and that the two SmartCalving awards were presented there/around the show as planned, resolving the prior entry's \"not yet exhibited\" caveat; no independent report of post-show commercial shipping, pricing, or sales found yet (WebSearch-snippet-only, primary smaxtec.com/EuroTier program not independently fetched this cycle).",
      "urls": [
        {
          "label": "smaxtec.com",
          "url": "https://smaxtec.com/"
        },
        {
          "label": "HPAI early detection study",
          "url": "https://smaxtec.com/us/study-confirms-dairy-producers-detect-bird-flu-with-smaxtec-one-week-ahead/"
        },
        {
          "label": "topagrar: EuroTier awards coverage (SmartCalving)",
          "url": "https://www.topagrar.com/rind/news/sensorik-trifft-technik-mehr-sicherheit-bei-der-kalbung-20030499.html"
        }
      ]
    },
    {
      "id": "moonsyst",
      "name": "Moonsyst (Smart Rumen Monitoring)",
      "hq": "Hungary (Moonsyst Zrt, Bicske - R&D/origin, founded 2014) + Ireland (Moonsyst International Ltd / Agri IoT Ltd, Cork - commercial arm since Nov 2020 / Feb 2022)",
      "category": "wearables",
      "threat": "low",
      "brands": {
        "alta": "S"
      },
      "funding": "Private, Hungary. CE marked; approved by Veterinary University of Hungary. Irish commercial arm backed in part by Enterprise Ireland and the AgTechUCD Innovation Centre (per Farmers Journal/UCD coverage of a Feb 2024 AgTechUCD accelerator win). Feb 2026 (Irish Examiner, paywalled): Moonsyst reported additional investment and senior-management-team expansion; amount/investors not disclosed in the available excerpt - lead surfaced, not independently confirmed.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "European early commercial + export",
        "growth": "6+ year bolus battery life; Mooncloud digital-twin platform marketed globally"
      },
      "what": "Rumen bolus tracking rumen temperature, pH, activity, drinking cycles, and calving. Mooncloud software aggregates data across the herd with explicit 'digital twin' framing.",
      "ai": "Body-temperature forecasting up to 4 days pre-symptomatic; rumen pH anomaly detection; heat detection models.",
      "moat": {
        "type": "Bolus form factor + EU veterinary approval + lower price point than smaXtec",
        "switching_cost": "High (bolus physically inserted, multi-year life)",
        "vulnerability": "smaXtec scale and published HPAI research; regulatory friction on bolus insertion outside EU"
      },
      "why": "Direct analog to smaXtec at smaller scale; validates that bolus-plus-digital-twin is replicable. Not a primary threat at URUS scale today, but belongs on the dashboard because price undercutting of a smaXtec-style product narrows premium-monitoring margins Alta COW WATCH competes with.",
      "confidence": "partial",
      "confidence_note": "Product and CE approval documented; commercial scale modest. UPDATED Rev 12 (Oct 1, 2026): two-entity structure (Hungary R&D + Ireland commercial arm) corroborated across Crunchbase, a dated (2022-03-24) Oireachtas parliamentary submission signed by Desmond Savage as \"Co-Founder and Chairman, Moonsyst International Ltd,\" and Southern Star - core facts corroborated across multiple independent sources though exact restructuring dates rely on search-index snippets (direct fetch blocked this cycle).",
      "urls": [
        {
          "label": "moonsyst.com",
          "url": "https://moonsyst.com/home"
        }
      ]
    },
    {
      "id": "jiogau",
      "name": "JioGauSamriddhi (Reliance Jio)",
      "hq": "India (Mumbai)",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P",
        "vas": "S"
      },
      "funding": "Reliance (Mukesh Ambani) telecom distribution + 5G network.",
      "scale": {
        "revenue": "Not broken out from Jio Platforms (Reliance Industries subsidiary)",
        "customers": "Amul, Mother Dairy, and smaller cooperatives [deployment scale not disclosed]",
        "growth": "Subsidized by Jio telecom ARPU; structurally difficult to out-price"
      },
      "what": "5G IoT neck tags. Gateway aggregates real-time data from up to 500 NeckTags within 200m. Deployed at Amul, Mother Dairy, and smaller cooperatives.",
      "ai": "Rumination + activity ML for heat detection and optimal AI window; health anomaly detection; automated pregnancy-cycle tracking.",
      "moat": {
        "type": "Telecom ARPU subsidization + cooperative distribution + Reliance balance sheet",
        "switching_cost": "Medium (hardware replacement) but low price resets switching calculus",
        "vulnerability": "Reliance deprioritizes agri-IoT; regulatory shifts on 5G IoT subsidies"
      },
      "why": "Among the most material structural threats to any URUS India strategy. In India, the entity controlling connectivity increasingly controls the herd-data layer; Reliance's willingness to subsidize hardware against telecom ARPU makes this structurally difficult to out-price.",
      "confidence": "partial",
      "confidence_note": "Product and deployment existence confirmed via LinkedIn and Jio corporate posts; scale metrics not disclosed in public filings.",
      "urls": [
        {
          "label": "jiogausamriddhi.com",
          "url": "https://jiogausamriddhi.com/"
        }
      ]
    },
    {
      "id": "cattleeye",
      "name": "CattleEye (owned by GEA)",
      "hq": "Northern Ireland (Belfast)",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P",
        "vas": "C"
      },
      "funding": "Acquired by GEA March 2024. GEA opened a new AI/software R&D lab in Belfast (announced Mar 10, 2026), adding 20 software-engineering/UX jobs to scale CattleEye and GEA's broader DairyNet digital portfolio, backed by GBP 339,294 in Invest NI support; roles to be filled by Jan 2027.",
      "scale": {
        "revenue": "Rolled into GEA Farm Technologies segment",
        "customers": "140+ farms; 200,000+ cattle; 23 countries [2024 reported, likely larger now]",
        "growth": "Feeding CDCB lameness genetic indexes; GEA distribution expanding US; GEA's Farm Technologies segment (which houses CattleEye/DairyNet) reported 26% organic sales growth and a record 16.7% Q1 2026 margin, with management citing digital offerings as a driver (parent-company segment-level disclosure, not broken out for CattleEye specifically)."
      },
      "what": "Single 2D overhead camera + AI cloud. Mobility / lameness / BCS scoring.",
      "ai": "Computer-vision locomotion scoring at scale. Feeds CDCB lameness genetic indexes.",
      "moat": {
        "type": "Hardware-light (single camera) + CDCB research data pipeline",
        "switching_cost": "Medium (camera install; cloud subscription)",
        "vulnerability": "If distributed outside GEA-owned farms, competes with Nedap SmartSight and any new vision entrant"
      },
      "why": "Hardware-light makes it attractive vs collar vendors. Threat if distributed via GEA sales to VAS's hardware-agnostic software customers.",
      "confidence": "partial",
      "confidence_note": "200K cows / 23 countries figure has circulated since early 2024; likely understates current scale post-GEA acquisition. UPDATED Rev 13 (Nov 1, 2026): added the Mar 2026 Belfast AI-lab investment (GEA trade press, corroborated by Irish News/Business Eye/BuiltIn/dairynews.today) and Q1 2026 Farm Technologies segment growth. As of that March 2026 coverage, the public 140+ farms / 200,000+ cattle / 23 countries figures are still being repeated unchanged since 2024 despite the new investment - likely understates true current scale but no newer public number has been found.",
      "urls": [
        {
          "label": "cattleeye.com",
          "url": "https://cattleeye.com/"
        },
        {
          "label": "GEA Belfast AI software lab (Mar 10, 2026)",
          "url": "https://www.gea.com/en/news/trade-press/2026/dairy-farming-software-lab-belfast"
        }
      ]
    },
    {
      "id": "cainthus",
      "name": "Cainthus (owned by Ever.Ag)",
      "hq": "Ireland (Dublin)",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P",
        "vas": "S"
      },
      "funding": "Owned by Ever.Ag since June 2022.",
      "scale": {
        "revenue": "Not broken out from Ever.Ag",
        "customers": "Deeply commercial in large US dairies through Ever.Ag channel",
        "growth": "Feeds Ever.Ag My Dairy Dashboard"
      },
      "what": "AI-enabled barn cameras, behavior / nutrition / welfare tracking, Maternity Warden calving alert.",
      "ai": "Computer vision for passive feed-bunk, cow-traffic, welfare monitoring. Feeds Ever.Ag's My Dairy Dashboard. Ever.Ag separately launched \"Everett,\" an agentic AI decision engine, for dairy (Apr 2026) and extended it to livestock/animal protein including a \"Feedlot IQ\" module (Jun 2026) [company positioning claims unverified independently]. No public source confirms whether Cainthus vision data specifically feeds Everett - an unconfirmed lead, not a fact.",
      "moat": {
        "type": "Ever.Ag platform bundle + feed-bunk monitoring specificity",
        "switching_cost": "Medium (camera install + Ever.Ag workflow)",
        "vulnerability": "CattleEye commoditizes vision; standalone vision buyers pick best-in-class"
      },
      "why": "Through Ever.Ag's commodity + operations + vision stack, Cainthus is deeply commercial in large US dairies. Significant indirect competitor to VAS. UPDATED Rev 13 (Nov 1, 2026): Ever.Ag divested its Risk Management business to Stone Point Capital-managed funds (closed Aug 2026), explicitly to refocus on software/AI/tech-enabled ag-supply-chain services - plausibly raising parent-level strategic priority on vision/AI assets like Cainthus.",
      "confidence": "partial",
      "confidence_note": "Acquisition confirmed; standalone commercial metrics not disclosed. UPDATED Rev 13 (Nov 1, 2026): no Cainthus-brand-specific news found Oct-Nov 2026; updates above are at the Ever.Ag parent-company level only.",
      "urls": [
        {
          "label": "Ever.Ag Cainthus acquisition",
          "url": "https://www.prnewswire.com/news-releases/everag-accelerates-growth-broadens-on-farm-dairy-solutions-with-acquisition-of-cainthus-301572176.html"
        }
      ]
    },
    {
      "id": "somadetect",
      "name": "SomaDetect",
      "hq": "Canada (New Brunswick)",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "alta": "P",
        "vas": "S"
      },
      "funding": "Dairy Farmers of America and Merck Animal Health Ventures investors.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "DFA-member pilots + early commercial",
        "growth": "Inline optical milk sensor category is early-stage commercial Selected (Jun 2026) for THRIVE Canada Accelerator V (SVG Ventures/Farm Credit Canada-backed late-seed-to-Series-A program); as of ~Apr 2026 reported at ~12 employees across 3 continents (North America, Africa, Europe)."
      },
      "what": "Inline optical milk sensor (fat, protein, SCC, progesterone, antibiotics), marketed under named product lines: SomaSENTINEL (TM) (SCC-based herd ranking/mastitis risk shortlist), SomaRECON (TM) (post-AI milk monitoring for early fetal-loss/reproduction risk), and SomaELEVATE (TM) (nutrition module, Energy Corrected Milk scoring).",
      "ai": "Deep learning interprets light-scatter signatures of milk at every milking.",
      "moat": {
        "type": "Inline milk AI + DFA investor relationship",
        "switching_cost": "Medium (sensor install in milking line)",
        "vulnerability": "Labby MilKey commoditizes; DeLaval Herd Navigator bundles equivalent"
      },
      "why": "Differentiated on inline milk AI, a gap VAS does not own. M&A target for URUS milk-AI positioning.",
      "confidence": "partial",
      "confidence_note": "Product and investor relationships public; commercial scale undisclosed. UPDATED Rev 12 (Oct 1, 2026): the open CEO-transition lead (Bethany Deshpande -> David Blyth) remains UNRESOLVED by any primary source - circumstantial evidence is slightly stronger this cycle (a ZoomInfo contact record shows a \"David Blyth\" with a company email, independent of a prior unreliable \"three co-CEOs\" aggregator framing), but no company statement, LinkedIn render, or press release confirms a CEO change. Keep as an open flag, do not treat as fact. UPDATED Rev 13 (Nov 1, 2026): the CEO-transition lead (Deshpande -> Blyth) remains UNRESOLVED; this cycle's search surfaced mild counter-evidence instead (North Forge and WEKH.ca profiles still describe Bethany Deshpande as Founder/CEO; no source ties a \"David Blyth\" to SomaDetect specifically). Not a primary-source confirmation either way - keep as an open flag.",
      "urls": [
        {
          "label": "somadetect.com",
          "url": "https://somadetect.com/"
        }
      ]
    },
    {
      "id": "labby",
      "name": "Labby (MilKey)",
      "hq": "United States (Boston, MIT spinout)",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "alta": "S",
        "vas": "S"
      },
      "funding": "Reported total raised ranges $480K-$1.55M across third-party trackers (Crunchbase/Tracxn/CBInsights-style aggregators are inconsistent; none independently confirmed) - treat the prior \"$1.3M total\" figure as approximate, not precise. Backers reported include Techstars, MIT Media Lab E14 fund, others. Founded 2017.",
      "scale": {
        "revenue": "Pre-commercial / early-stage",
        "customers": "Pilot-stage deployments",
        "growth": "Climate-tech cohort traction; MIT / Techstars profile"
      },
      "what": "MIT spinout building compact optical spectrometer (MilKey) for cow-side milk testing in under 10 seconds. Handheld and inline variants.",
      "ai": "Mobile spectroscopy + AI for milk composition (fat, protein, SCC) and mastitis detection.",
      "moat": {
        "type": "MIT Media Lab R&D lineage + cow-side form factor",
        "switching_cost": "Low (handheld variant easy to try and drop)",
        "vulnerability": "DeLaval Herd Navigator and SomaDetect own inline; Labby struggles to scale without strategic partner"
      },
      "why": "Referenced in URUS recommendations (Section 9.2, 9.5) as a potential acquisition or partnership target for inline milk AI. Adding as a full entry because URUS M&A evaluation is active. CEO/co-founder is Julia Somerdin (MIT-affiliated, 20+ yrs deep-tech/IoT background), co-founded with Anshuman Das (former MIT Media Lab postdoc). Named national runner-up (winning $25,000) in the 2025 American Farm Bureau Federation \"Ag Innovation Challenge.\" Also reported to have been awarded an NSF SBIR Phase II grant (per Luminate.org, ~2025, amount/date not independently confirmed).",
      "confidence": "partial",
      "confidence_note": "MIT / Techstars profile and product verified; commercial traction modest. UPDATED Rev 12 (Oct 1, 2026): leadership and award facts sourced via Luminate.org, AFBF/Oklahoma Farm Report coverage, and TheOrg/Crunchbase person profiles (direct fetch blocked this cycle, relying on search-index summaries) - recommend primary-source confirmation next cycle. Reconfirmed (not new): the \"~$10M funding round\" claim traced to an unrelated Syrian company also named \"Labby\" remains correctly excluded from this entry.",
      "urls": [
        {
          "label": "labbyinc.com",
          "url": "https://www.labbyinc.com/"
        },
        {
          "label": "MIT News coverage",
          "url": "https://news.mit.edu/2022/labby-dairy-farmers-cows-0603"
        }
      ]
    },
    {
      "id": "onecup",
      "name": "OneCup AI (BETSY)",
      "hq": "Canada (Alberta)",
      "category": "wearables",
      "threat": "low",
      "brands": {
        "alta": "P",
        "vas": "S",
        "leachman": "S"
      },
      "funding": "Private; BIF-endorsed for research phenotyping.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Research + early-adopter ranches",
        "growth": "BIF research-phenotyping endorsement driving beef-sector interest"
      },
      "what": "BETSY: Bovine Expert Tracking and Surveillance. AI-powered Calving Cam; phenotyping system.",
      "ai": "Computer-vision animal ID, health, growth, activity, nutrition tracking without wearables.",
      "moat": {
        "type": "Wearable-free vision + beef-sector research credibility",
        "switching_cost": "Low-medium (camera hardware and subscription)",
        "vulnerability": "CattleEye scale; Cainthus bundled via Ever.Ag"
      },
      "why": "Cross-over dairy/beef relevance historically. RESOLVED (Rev 9, Aug 14, 2026): OneCup AI has fully exited the livestock/beef space. The rebrand to OneKind AI (companion-animal dog/cat pharma clinical-trials AI, ORIGIN platform, EMA/FDA-CVM regulated endpoints) is now confirmed via a named third-party source (BetaKit's 'formerly OneCup' statement) plus the GitHub org rename. No cattle/BETSY product activity was found anywhere. RESOLVED (Rev 11, Sep 1, 2026): a first-party OneKind AI statement was located confirming the company's own origin-story account of the pivot, closing out the six-cycle research thread. Retained in this dataset for historical continuity only (in case a spin-out or successor livestock product emerges) - current competitive threat to URUS from this entity is effectively nil.",
      "confidence": "verified",
      "confidence_note": "UPDATED Rev 7 (Aug 1, 2026): onecup.ai now serves OneKind AI content (companion-animal clinical-trials platform, Government of Canada AI Compute Access Fund cohort, verified via canada.ca press release confirming OneKind AI is a real, funded, active company). Strong circumstantial match to OneCup AI's origin (same city, matching \"feedlots and ranches\" origin-story language) but direct page loads of onecup.ai/onekind.ai/LinkedIn were blocked this session (proxy/bot-blocking), so the link is inferred from search-index snippets, not a company-confirmed rebrand statement. Confidence raised from thin to partial on the strength of this evidence; recommend a direct-fetch confirmation next cycle (onecup.ai, onekind.ai/about, LinkedIn) once network access allows, to confirm whether BETSY/livestock work is fully sunset, sold, or spun out separately. UPDATED Rev 8 (Aug 12, 2026): direct fetch of onecup.ai/onekind.ai/LinkedIn was blocked by network policy again this cycle. However, OneCup AI's own GitHub organization (github.com/OneCupAI) now displays as 'OneKind.ai' with bio 'Building sovereign, auditable AI-originated clinical endpoints for animal health' and contact email hanif@onecup.ai - first-party technical evidence (not just search-index inference) supporting the rebrand thesis, though still no explicit company press release/statement found. Search-index snippets also show onecup.ai's own pages (not just onekind.ai) now titled under the OneKind AI brand, suggesting an in-place rebrand of the same domain rather than a redirect to an unrelated company - though a few other indexed onecup.ai pages and the founder's LinkedIn title still show OneCup branding, so the transition may be partial/uneven. Recommend checking LinkedIn directly next cycle once network access allows. RESOLVED Rev 9 (Aug 14, 2026): the rebrand is now considered definitively confirmed. BetaKit's 'Most Ambitious 2026' list (Canadian tech media, 2026) states explicitly: 'OneKind AI (formerly OneCup) uses AI to streamline animal health and medicine development' - the first named, dated, third-party statement of the rebrand found across four research cycles, corroborating the GitHub org rename and the Rev 7 Government of Canada AI Compute Access Fund confirmation. Search-indexed snippets of onecup.ai/about, onecup.ai/founders, and the onecup.ai root all now carry the 'OneKind AI' page title, consistent with an in-place rebrand of the same domain and entity rather than an unrelated redirect. No evidence of any active livestock/BETSY product remains anywhere. Confidence raised partial -> verified on the strength of this named third-party confirmation, though direct page renders of onecup.ai/onekind.ai/LinkedIn are still blocked by network egress policy in this environment (evidence is via search-index snippets and secondary tech media, not a live page render or explicit company press release) - a verbatim first-party statement from the company itself has still not been located. UPDATED Rev 10 (Aug 28, 2026): GitHub org re-checked, unchanged from Rev 8/9. Direct fetch of onecup.ai/onekind.ai/LinkedIn still blocked, but this cycle confirmed the block is a general sandbox/environment network restriction (identical failures hit unrelated domains like Wikipedia and BusinessWire), not a signal about these specific sites. New genuine (non-proxy) finding: store.onecup.ai and portal.onecup.ai - OneCup's former BETSY storefront/customer portal - now fail DNS resolution entirely (vs. a proxy block on the root domain), consistent with that legacy infrastructure having been decommissioned and BETSY fully sunset. A search-summary claim that OneCup AI \"was sold to Telus\" was investigated and ruled out as a conflation with a board member's separate day job at Telus - no primary source supports it, not added to this entry. No explicit first-party rebrand statement or press release found yet; BetaKit's Rev 9 \"formerly OneCup\" line remains the strongest named third-party confirmation. No change to confidence (verified) or threat (low). UPDATED Rev 11 (Sep 1, 2026): direct page renders of onecup.ai/onekind.ai/LinkedIn remained blocked, but a first-party statement was located this cycle - a search-indexed snippet of onekind.ai/about states the company \"started in production animals - building computer vision in feedlots and ranches - and that discipline now underpins their work in companion animal clinical trials.\" This is the explicit first-party confirmation prior cycles noted was still missing. onecup.ai's own /about-us/press page is now indexed under the OneKind AI title, and www.onecup.ai's DNS CNAMEs to a Firebase host literally named \"onecup-redirect,\" first-party technical evidence of a deliberate, company-controlled redirect. store.onecup.ai and portal.onecup.ai (legacy BETSY storefront/portal) remain unresolvable. github.com/OneCupAI still displays as OneKind.ai. This flag is now considered fully and finally resolved after six research cycles; no longer carried forward as an open watch item for its own sake (retained only for historical continuity per the `why` field). One minor loose thread with no bearing on the conclusion: a dedicated OneKind AI LinkedIn company page could not be located via search, so the OneCup AI LinkedIn page's live current content is still unconfirmed - not worth another dedicated cycle. UPDATED Rev 13 (Nov 1, 2026): fresh check performed per standing watch item. github.com/OneCupAI direct-fetched successfully this cycle (prior cycles relied on search-index snippets only) - confirms unchanged \"OneKind.ai\" org name/bio/website. BetaKit's Most Ambitious 2026 listing now has its own dedicated onekind-ai page, still reading \"formerly OneCup.\" No 2026-dated BETSY/livestock/OneCup-branded activity found anywhere. onecup.ai/onekind.ai/LinkedIn direct fetch still blocked by environment network policy. Status reconfirmed stable; no change to confidence (verified) or threat (low).",
      "urls": [
        {
          "label": "onecup.ai (rebranded in place to OneKind AI, confirmed Rev 9)",
          "url": "https://onecup.ai/"
        },
        {
          "label": "OneKind AI (ORIGIN platform, companion-animal clinical trials)",
          "url": "https://onekind.ai/"
        },
        {
          "label": "OneCup AI LinkedIn (unresolved as of last direct check, Jul 2026)",
          "url": "https://ca.linkedin.com/company/onecup-ai"
        },
        {
          "label": "OneCup AI GitHub org (now displays as \"OneKind.ai\")",
          "url": "https://github.com/OneCupAI"
        },
        {
          "label": "BetaKit Most Ambitious 2026 (explicit \"OneKind AI (formerly OneCup)\" confirmation)",
          "url": "https://mostambitious.betakit.com/"
        }
      ]
    },
    {
      "id": "vence",
      "name": "Vence (owned by Merck)",
      "hq": "United States",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "alta": "S",
        "leachman": "S"
      },
      "funding": "Merck Animal Health acquired September 2022.",
      "scale": {
        "revenue": "Rolled into Merck Animal Health ($5.9B 2024)",
        "customers": "US + Australia pasture-based beef",
        "growth": "Pairs with Allflex/SenseHub for full Merck livestock stack"
      },
      "what": "Virtual fencing collars + cloud platform for beef and dairy.",
      "ai": "Autonomous grazing optimization and pasture rotation.",
      "moat": {
        "type": "Merck distribution + Allflex/SenseHub adjacency",
        "switching_cost": "High (collar hardware + cloud integration)",
        "vulnerability": "Halter scale and Series E capital; Nofence and Gallagher eShepherd compete on value tier"
      },
      "why": "Gives Merck/Allflex/SenseHub a virtual-fence play alongside monitoring. Direct adjacency risk for Alta COW WATCH and, increasingly, Leachman as pasture-based beef operations adopt virtual fencing.",
      "confidence": "verified",
      "confidence_note": "Merck public filings confirm acquisition and strategic intent.",
      "urls": [
        {
          "label": "Merck Animal Health to Acquire Vence",
          "url": "https://www.merck.com/news/merck-animal-health-to-acquire-vence/"
        }
      ]
    },
    {
      "id": "nofence",
      "name": "Nofence",
      "hq": "Norway (Batnfjordsora)",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "alta": "S",
        "leachman": "S",
        "genetics_aus": "S"
      },
      "funding": "Private, Norwegian. Founded 2011. Closed a ~EUR 30M (~US$35M+) Series B round (closed ~Jul 2025, announced Sep 2025) led by/including Nysno, Speedinvest, European Circular Bioeconomy Fund (ECBF), Climate Innovation Capital, and Capagro, earmarked for US/European expansion.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "200,000+ collars sold globally as of early 2026 (up from 150,000+ in Jan 2025); 10,000+ customers (up from 8,000+); expanded to Sweden (6th market); passed 100 employees across six countries. Average customer has <10 collars; largest herds 150 sheep or 50 dairy cows.",
        "growth": "Launched collar-to-collar Bluetooth Low Energy connectivity Sept 2025 for remote-area expansion; launched HerdNet (local Bluetooth network letting collars run a full grazing season without a battery change); heat-detection (breeding-window) feature in development; Jeffrey Glasson appointed Chief Product and Technology Officer to lead scale-up Launched the N3 cattle collar (~Sept 2, 2026), positioned as the foundation of a \"precision livestock management platform\" (containment + herd health + land management in one system); company claims (tag as unverified if quoted verbatim) include triple-layer connectivity (cellular + satellite + HerdNet collar-to-collar mesh) for no-cell-coverage areas, 5x more durable than its predecessor, a 10-year warranty, and a \"99.7% containment rate\" track record [company claim, unverified]."
      },
      "what": "World's first commercial virtual fencing collar system for cattle, sheep, and goats. GPS + mobile-network communication; audio warnings escalating to light electrical pulse.",
      "ai": "Behavior-aware virtual-fence boundary management; animal learning curve modeling.",
      "moat": {
        "type": "First-mover in virtual fencing + EU regulatory head start + small-herd niche",
        "switching_cost": "High (collar hardware + app integration)",
        "vulnerability": "Halter Series E out-capitalizes; Gallagher eShepherd wins extensive pasture; Merck/Vence bundles with animal health"
      },
      "why": "Referenced in URUS recommendations as part of virtual-fencing convergence with drones and LLM. Adding as full entry because pasture-based beef (Leachman) and ANZ dairy (Genetics Australia) customers increasingly evaluate virtual fencing. Smaller-herd positioning fills a segment Halter does not actively target.",
      "confidence": "verified",
      "confidence_note": "Collar counts and customer numbers reported by Wikipedia and agtech trade press. UPDATED Rev 13 (Nov 1, 2026): added the ~EUR30M Series B (closed ~Jul 2025, announced Sep 2025) to `funding`, previously missing from this entry - confirmed via the lead investor's own press release (ecbf.vc) and corroborated by multiple trade outlets. A reported placement on a \"2026 THRIVE Top 50 AgTech\" list could not be confirmed against a primary SVG Ventures/THRIVE source - flagged as an unconfirmed lead.",
      "urls": [
        {
          "label": "nofence.com",
          "url": "https://www.nofence.com/"
        },
        {
          "label": "Agtech Navigator 2025 update",
          "url": "https://www.agtechnavigator.com/Article/2025/09/03/nofence-upgrades-virtual-fencing-tech-to-collar-rural-area-connectivity/"
        }
      ]
    },
    {
      "id": "eshepherd",
      "name": "Gallagher eShepherd (ex-Agersens / CSIRO)",
      "hq": "New Zealand (Gallagher Group HQ, Hamilton)",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "alta": "S",
        "leachman": "S",
        "genetics_aus": "P"
      },
      "funding": "Gallagher Group (private, NZ). Acquired the eShepherd product from Agersens (CSIRO spinout) 2021.",
      "scale": {
        "revenue": "Rolled into Gallagher Group (private family-owned, ~NZ$400M+ global revenue)",
        "customers": "Adopted across QLD, WA, SA; VIC (Dec 2024); NSW legalized virtual fencing Dec 2025 (not 2024 as previously stated here) and remains in trial phase as of Sept 2026, not yet full commercial rollout; commercially available in Victoria as of July 2026 (5th Australian state/territory to approve); ~46% of all Australian eShepherd inquiries currently coming from NSW producers ahead of expected NSW approval",
        "growth": "Regulatory approvals expanding across Australian states; Victoria commercial launch (Jul 2026) positioned around one-time-purchase ('ownership, not subscription') pricing versus subscription-based rivals; national Animal Welfare Taskforce virtual-fencing best-practice guide in progress; Oct 14, 2026: Gallagher launched \"Moving Fence(TM)\" for eShepherd - a patent-pending feature that continuously advances the virtual fenceline at a farmer-set pace (vs. static break-fencing), delivered via over-the-air update to existing customers' neckbands/app starting Oct 2026, no new hardware required, positioned for wet-weather grazing management. Leadership: Rob Clayton (previously a senior agribusiness executive at Nutrien Ag Solutions, North America and Australia) appointed CEO of Gallagher Animal Management, announced Jun 2, 2026, started Jun 8, 2026, leading a global team of 550+; succeeds Dr. Lisbeth Jacobs, who led the division ~4 years (her departure was announced Aug 2025, stepping down Sept 2025)."
      },
      "what": "Purpose-built virtual fencing for extensive grazing systems and tough terrain. GPS-enabled, solar-powered neckbands; web-app boundary management.",
      "ai": "Behavior-driven virtual-fence learning; animal welfare conformance monitoring.",
      "moat": {
        "type": "Gallagher brand trust in AU/NZ extensive beef + CSIRO research heritage + one-time-purchase pricing model (vs. subscription rivals)",
        "switching_cost": "High (neckband hardware and workflow)",
        "vulnerability": "Halter international expansion; Nofence at lower price point in smaller herds"
      },
      "why": "Direct Genetics Australia concern: eShepherd is the default extensive-beef virtual-fencing story in ANZ, bundled inside a Gallagher dealer network URUS does not control. Adjacent to Leachman on pasture-based US beef operations.",
      "confidence": "verified",
      "confidence_note": "Gallagher acquisition, regulatory approvals, and deployment regions publicly documented. UPDATED Rev 12 (Oct 1, 2026): corrected an internal inconsistency - NSW virtual-fencing legalization took effect Dec 2025, not 2024; NSW is still at trial stage. UPDATED Rev 13 (Nov 1, 2026): Moving Fence(TM) launch confirmed via Gallagher press release (Oct 14, 2026; direct page render blocked by environment network policy). UPDATED (Dec 1, 2026 check): a material leadership fact missing from prior cycles was found - Rob Clayton became CEO of Gallagher Animal Management Jun 8, 2026, succeeding Dr. Lisbeth Jacobs. Sourced via Gallagher's own newsroom (direct fetch blocked this cycle) and corroborated by two independent NZ trade outlets (both dated Jun 2026) - treated as well-sourced though not a direct page render. This predates the Nov 1-Dec 1, 2026 tracking window but was not previously captured in this entry. Could not confirm the \"eShepherd Pasture\" beta or any further NSW regulatory movement this cycle before the session's web-search budget was exhausted; no Nov/Dec 2026-dated news found otherwise.",
      "urls": [
        {
          "label": "eShepherd Gallagher",
          "url": "https://am.gallagher.com/en-AU/Solutions/eShepherd"
        },
        {
          "label": "Two states approve virtual fencing Dec 2024",
          "url": "https://www.beefcentral.com/news/two-states-approve-virtual-fencing-for-commercial-use/"
        },
        {
          "label": "Gallagher appoints Rob Clayton (Animal Management CEO, Jun 2026)",
          "url": "https://am.gallagher.com/Knowledge-Hub/Articles/News/Gallagher-appoints-Rob-Clayton"
        }
      ]
    },
    {
      "id": "datamars",
      "name": "Datamars Livestock (Connecterra + HerdInsights + Z Tags)",
      "hq": "Switzerland / global",
      "category": "wearables",
      "threat": "high",
      "brands": {
        "alta": "P",
        "vas": "C"
      },
      "funding": "Private; quiet consolidator.",
      "scale": {
        "revenue": "Not disclosed; multi-hundred-million global revenue (estimated)",
        "customers": "Global RFID/NLIS; HerdInsights (Ireland); Connecterra sensor business",
        "growth": "Consolidating identification + monitoring + AI stack. Leadership transition: John Adent appointed CEO effective Jan 15, 2026 (prior roles: CEO of Animal Health International and CEO of Neogen), succeeding Daniele Della Libera, who moved to the role of Executive Chair."
      },
      "what": "RFID/NLIS tags, TracID, Z Tags, Temple Tag, TruTest weighing, HerdInsights, Connecterra IDA, and Pulse NeedleFree Systems (needle-free injection devices, acquired Oct 2024).",
      "ai": "Consolidating an AI + identification + monitoring stack.",
      "moat": {
        "type": "ID + monitoring + AI vertical integration + quiet M&A capacity",
        "switching_cost": "High (tags are physical infrastructure)",
        "vulnerability": "Integration execution risk; ABS Global pivots to different AI partner"
      },
      "why": "If Datamars merges Connecterra + HerdInsights + TracID into one platform, becomes a top-3 global competitor behind GEA-CattleEye and Nedap SmartSight.",
      "confidence": "partial",
      "confidence_note": "Acquisition strategy visible in press; consolidation thesis is analyst judgment. UPDATED (Dec 1, 2026 check): two material facts missing from prior entries were found. (1) Leadership change: John Adent became CEO Jan 15, 2026, with outgoing CEO Daniele Della Libera moving to Executive Chair - sourced to datamars.com's own announcement via search-index summary (direct fetch blocked this cycle). (2) M&A: Datamars acquired Pulse NeedleFree Systems (needle-free livestock injection devices, Lenexa, Kansas) in Oct 2024, folded into the Datamars Livestock portfolio. Both facts predate the Nov 2026 tracking window but reinforce the existing \"quiet consolidator\"/M&A thesis and were not previously reflected in this entry. No Nov-Dec 2026-dated acquisition or financial news found this cycle.",
      "urls": [
        {
          "label": "datamars.com",
          "url": "https://www.datamars.com/"
        },
        {
          "label": "Datamars new CEO appointment (Jan 2026)",
          "url": "https://datamars.com/news/datamars-strides-towards-strong-2026-with-new-ceo-appointment"
        },
        {
          "label": "Datamars acquires Pulse NeedleFree Systems (Oct 2024)",
          "url": "https://datamars.com/news/datamars-acquires-pulse-needlefree-systems-enhancing-access-for-farmers-and-producers-across-globe-8a38f"
        }
      ]
    },
    {
      "id": "forster",
      "name": "Forster Technik (CalfGPT)",
      "hq": "Germany (Engen)",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "vas": "S"
      },
      "funding": "Private. EuroTier 2024 gold medal for CalfGPT.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Global calf-feeder installed base",
        "growth": "CalfGPT voice AI distinguishes from traditional calf-feeder OEMs"
      },
      "what": "Automated calf feeders and milk-bar systems. CalfGPT voice AI for calf feeder operations.",
      "ai": "Voice-activated AI assistant lets operators query and log calf records by voice at the feeder.",
      "moat": {
        "type": "Hardware install base + LLM voice interface in a category without AI-forward competitors",
        "switching_cost": "High (physical calf feeders)",
        "vulnerability": "VAS or competitor integrates voice AI; calf-feeder category shifts to commodity hardware + cloud"
      },
      "why": "LLM-native product in a category where VAS integrates but does not own the operator experience. Demonstrates voice-AI is becoming table stakes even in feeder hardware.",
      "confidence": "verified",
      "confidence_note": "EuroTier 2024 gold medal publicly documented.",
      "urls": [
        {
          "label": "foerster-technik.com",
          "url": "https://www.foerster-technik.com/"
        }
      ]
    },
    {
      "id": "grazemate",
      "name": "Brumby (formerly GrazeMate; YC W26 drones)",
      "hq": "US / NZ (YC W26)",
      "category": "wearables",
      "threat": "medium",
      "brands": {
        "genetics_aus": "S",
        "alta": "S",
        "leachman": "S"
      },
      "funding": "Y Combinator W26 (Winter 2026). $1.2M pre-seed led by YC, Antler, NextGen Ventures.",
      "scale": {
        "revenue": "Pre-revenue",
        "customers": "Early pilot ranches; per company/press coverage, 'already mustering thousands of cattle weekly' with pilot farms covering 700,000 hectares queued for deployment across Queensland/NSW [company claim, unverified]",
        "growth": "YC demo day March 2026 momentum; named one of YC W26 Demo Day's most sought-after companies by polled VCs (TechCrunch, Mar 28, 2026). Rebranded from GrazeMate to Brumby (new site brumby.com) sometime around Jul-Aug 2026 - confirmed via YC's own company page, LinkedIn, and App Store listing, though the exact rebrand date could not be pinned down precisely."
      },
      "what": "Autonomous AI drones that herd cattle between paddocks while estimating weight, grass biomass, water levels, and flagging sick animals. One-tap paddock movement.",
      "ai": "Reinforcement learning for drone-cattle coordination; multi-task phenotyping from the air.",
      "moat": {
        "type": "Drone form factor undercuts collar unit economics",
        "switching_cost": "Low (aerial, no on-animal hardware)",
        "vulnerability": "Regulatory airspace restrictions; Halter bundles drone capability; battery/range limits on extensive ranches"
      },
      "why": "Pasture / extensive-beef oriented today, but near-term overlap with Halter, Nofence, Gallagher eShepherd. If drones become a cheaper alternative to collars for herding and monitoring, the economics of virtual fencing shift and Halter's $2B moat is contested from the air.",
      "confidence": "partial",
      "confidence_note": "YC profile and funding round confirmed; commercial viability unproven. UPDATED Rev 8 (Aug 12, 2026): company rebranded from GrazeMate to Brumby, confirmed via multiple independent sources (YC company page, LinkedIn, App Store) - not just a company claim.",
      "urls": [
        {
          "label": "YC Brumby (formerly GrazeMate) page",
          "url": "https://www.ycombinator.com/companies/brumby"
        },
        {
          "label": "YC launch: GrazeMate now Brumby",
          "url": "https://www.ycombinator.com/launches/PKm-grazemate-now-brumby-drones-that-herd-cattle"
        },
        {
          "label": "AgFunder coverage (as GrazeMate)",
          "url": "https://agfundernews.com/robot-cowboys-grazemate-bets-on-fully-autonomous-cattle-mustering-drones"
        }
      ]
    },
    {
      "id": "abs",
      "name": "ABS Global (Genus plc)",
      "hq": "United States / UK",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "genetics_aus": "P",
        "trans_ova": "P"
      },
      "funding": "Public (Genus plc; LSE: GNS). #1 global bovine genetics brand by revenue.",
      "scale": {
        "revenue": "Genus plc FY2026 (year ended 30 Jun 2026) results, released Sept 10, 2026: Group revenue £658.1M (-2% actual currency, mainly reflecting deconsolidation of PIC China into a JV with Beijing Capital Agribusiness & Foods Group); adjusted PBT £100.2M (+35% YoY); adjusted EPS 110.3p (+35%); FCF £62M at 94% conversion; £60M share buyback launched. ABS segment: revenue ~£300M, down ~2% in constant currency (soft milk pricing/sexed-semen demand). UPDATE: Genus's AGM trading update (covering the four months to 31 Oct 2026, released at the AGM held 18 Nov 2026) described ABS trading as weaker, with continued low global dairy prices weighing on customer profitability, while PIC delivered resilient trading despite challenging pig end-markets; no new quantified ABS figures were disclosed in this update. [WebSearch-snippet-only; direct genusplc.com/RNS access blocked by network egress this cycle]",
        "customers": "World-leading bovine genetics; #1 by volume.",
        "growth": "ABS volume +1%, sexed-semen volume +2% to 8.8M units; ABS adjusted operating profit £22.9M, up 17% YoY, margin 7.5% (+130bps) via Genus's Value Acceleration Programme cost/efficiency gains; management targets \"medium-term double-digit\" ABS operating margins. FY2027 group guidance: moderate profit growth. AGM trading update (18 Nov 2026): management reiterated FY27 adjusted PBT expected in line with market expectations and said it expects a material H2 improvement; next scheduled disclosure is interim results (six months to 31 Dec 2026) due 25 Feb 2027."
      },
      "what": "ABS Genetics Management System, NuEra Genetics, sexed + Beef-on-Dairy semen, Real-Time breeding advisory, IDA via Connecterra partnership.",
      "ai": "Partnership with Connecterra deploys IDA AI across US dairies. Real-Time genomics advisory.",
      "moat": {
        "type": "Public parent balance sheet + #1 volume + Connecterra AI partnership",
        "switching_cost": "Medium (semen is per-straw decision; mating service sticky)",
        "vulnerability": "Alta wins on predictive health index; CRV and Semex gain share in premium Europe / sustainability"
      },
      "why": "Direct competitor to Alta / GENEX. Using Connecterra / Datamars IDA as their AI on-farm platform, a shot across URUS's bow.",
      "confidence": "verified",
      "confidence_note": "Genus plc publicly traded; ABS financial disclosure at parent level. UPDATED Rev 12 (Oct 1, 2026): FY2026 final results (released Sept 10, 2026) replace the prior Jul 14, 2026 trading-update figures; primary genusplc.com/RNS access blocked by network egress this cycle. UPDATED Rev 14 (Dec 1, 2026): Genus held its AGM on 18 Nov 2026 and issued an accompanying trading update (four months to 31 Oct 2026) describing ABS as weaker amid persistently low global dairy prices, while PIC was resilient; FY27 adjusted PBT guidance was maintained in line with market expectations. No new quantified ABS metrics were in the reporting I could access. This is WebSearch-snippet-only - direct genusplc.com/investegate.co.uk/RNS primary-source access was blocked by network egress again this cycle; recommend direct verification next cycle. No other material abs/Genus news (M&A, leadership) found in the window.",
      "urls": [
        {
          "label": "absglobal.com",
          "url": "https://www.absglobal.com/"
        },
        {
          "label": "Genus plc FY25 annual report",
          "url": "https://www.genusplc.com/media/glah32tg/genus-annual-report-2025.pdf"
        },
        {
          "label": "Genus maintains FY27 profit forecast despite weak dairy markets (AGM trading update, 18 Nov 2026)",
          "url": "https://www.directorstalkinterviews.com/genus-maintains-fy27-profit-forecast-despite-weak-dairy-markets/4121269985"
        }
      ]
    },
    {
      "id": "crv",
      "name": "CRV (Dutch cooperative)",
      "hq": "Netherlands (Arnhem)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "genetics_aus": "P",
        "trans_ova": "S"
      },
      "funding": "Independent cooperative.",
      "scale": {
        "revenue": "FY2024-25 (Sep 2024-Aug 2025, CRV's own fiscal year): net revenue >EUR195M (up >EUR10M y/y), operating profit ~EUR3.8M (up ~EUR8M y/y), and a positive net result of ~EUR700K despite a substantial tax charge [CRV press release, corroborated by Dutch trade press]. Growth was helped by higher SiryX sexed-semen sales, ~8% revenue growth in New Zealand, and a favorable Brazil result; China's border closure to foreign genetics removed that market entirely. FY2025-26 (the year ending Aug 2026) figures were not found as published as of this Dec 2026 research pass.",
        "customers": "European dairy genetics leader; Holstein pipeline",
        "growth": "CRISPR climate program co-leader with LIC and AgResearch"
      },
      "what": "SireMatch (Go/Select/Pro), HerdOptimizer, FeedExcel, InSire, Ovalert, CRV MyHerd.",
      "ai": "Breeding-value-driven matching algorithms, inbreeding avoidance, herd-level genetic modeling. AI-driven mating optimizer with 6 pre-set breeding goals.",
      "moat": {
        "type": "Cooperative trust + European Holstein pipeline + CRISPR research",
        "switching_cost": "Medium (mating relationship stickier than per-straw)",
        "vulnerability": "Alta methane/feed-efficiency index; Semex Methane Index"
      },
      "why": "Independent cooperative and direct competitor to Alta Genetics and GENEX. Strong European footprint and Holstein genetics pipeline. Partner in NZ$10M CRISPR climate program. CFO Egon Verheijden's departure (effective June 15, 2026) is confirmed via CRV's own announcement; CRV states a recruitment process for a permanent successor is underway and an interim executive is temporarily covering the role, but neither the interim's nor any permanent successor's name was found in available sources as of Dec 2026. CRV also disclosed FY2024-25 financials showing a return to profit after two difficult years; the outgoing CFO flagged margin pressure ahead from falling milk prices and rising manure-disposal costs.",
      "confidence": "verified",
      "confidence_note": "CRISPR program and AI mating tools publicly documented; CFO transition and FY2024-25 revenue/profit figures confirmed via CRV's own press releases and corroborated by independent Dutch trade press, though the cooperative still discloses little beyond headline figures. Interim/permanent CFO identity not found.",
      "urls": [
        {
          "label": "crv4all.com",
          "url": "https://crv4all.com/"
        },
        {
          "label": "CRV FY2024-25 operating profit release",
          "url": "https://crv4all.com/en/news/crvs-operating-profit-rose-to-3-8-million-euros-in-24-25"
        },
        {
          "label": "CRV CFO departure announcement",
          "url": "https://crv4all.com/en/news/egon-verheijden-steps-down-as-cfo-of-crv"
        }
      ]
    },
    {
      "id": "semex",
      "name": "Semex",
      "hq": "Canada (Guelph, ON)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "trans_ova": "S"
      },
      "funding": "Canadian cooperative.",
      "scale": {
        "revenue": "Not publicly disclosed (Canadian cooperative)",
        "customers": "#2 North American AI cooperative",
        "growth": "Methane Index and Immunity+ are growth differentiators"
      },
      "what": "Elevate female genomic testing, Immunity+, ai24 rumination + heat detection, Semex Works, Optimate, BeefUP.",
      "ai": "Elevate immune-response genomic index; industry's only Methane Index; AI + genomic integration. A January 2026 peer-reviewed Journal of Dairy Science study (Editor's Choice) found cows with Immunity+ genetics were 24% less likely to require supportive treatment during HPAI (avian flu) outbreaks, and had 134 kg less post-treatment milk loss, based on >15,000 cows across six dairy herds with confirmed outbreaks. Independence caveat: the underlying Immunity+ technology was developed by Dr. Bonnie Mallard (University of Guelph) and licensed to Semex; the study's authorship includes both Mallard and Semex-affiliated researchers, making this company-linked evidence (developer + commercial licensee) rather than a fully independent third-party replication.",
      "moat": {
        "type": "Unique Methane Index + Immunity+ differentiators (now peer-reviewed HPAI resilience data) + Canadian cooperative channel",
        "switching_cost": "Medium",
        "vulnerability": "Alta / ABS replicate methane index; STgenetics EcoFeed and VikingGenetics CFIT own feed efficiency"
      },
      "why": "#2 North American AI cooperative. Immunity+ and Methane Index are genuine differentiators for sustainability-minded farms. Stronger R&D on sustainability than Alta today. A Jan 2026 peer-reviewed JDS study gives Immunity+ published evidence of reduced HPAI treatment needs, relevant given active US dairy avian-flu outbreaks, strengthening its health-differentiation story versus Alta/GENEX -- though the study's authorship (technology developer + Semex) means it should be read as company-linked rather than independently replicated evidence. No new Methane Index developments, ownership/funding changes, or leadership changes were found in this Dec 2026 research pass.",
      "confidence": "verified",
      "confidence_note": "Methane Index publicly marketed and peer-referenced. The HPAI/Immunity+ study, while peer-reviewed (JDS/ADSA), involves the technology's own developer (Mallard, U Guelph) as a co-author alongside Semex -- this is a credibility caveat worth flagging even though peer review itself is independent.",
      "urls": [
        {
          "label": "semex.com",
          "url": "https://www.semex.com/"
        },
        {
          "label": "Semex/Mallard ADSA bird-flu study PDF",
          "url": "https://www.semex.com/downloads/immunitytechnology/ADSA-BirdFlu-2025.pdf"
        },
        {
          "label": "U of Guelph coverage of Immunity+ HPAI study",
          "url": "https://news.uoguelph.ca/u-of-g-invention-saving-cows-pigs-and-poultry-from-deadly-diseases"
        }
      ]
    },
    {
      "id": "stgenetics",
      "name": "STgenetics (EcoFeed)",
      "hq": "United States (Navasota, TX)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "jetstream": "S",
        "trans_ova": "S"
      },
      "funding": "Private.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "10,000+ phenotyped heifers/cows for EcoFeed baseline [company data]",
        "growth": "EcoFeed scaling with sustainability-reporting demand"
      },
      "what": "EcoFeed Cow + EcoFeed Heifer, Ultra Plus sexed semen, feed efficiency IP.",
      "ai": "EcoFeed index: progeny-phenotyped Residual Feed Intake modeling; 15% feed / 21% water / 15% methane savings reported [company claim].",
      "moat": {
        "type": "Feed-efficiency IP (phenotyped RFI) + sustainability framing",
        "switching_cost": "Medium",
        "vulnerability": "VikingGenetics CFIT and Semex Methane Index close differentiation gap"
      },
      "why": "Feed-efficiency IP is a genuine moat. Competes on sustainability metrics Alta has not yet packaged as a signature index. Separately, Select Sires Inc. and Inguran LLC (dba STgen, i.e. STgenetics) signed a letter of intent (originally Aug 2023) to combine their production/R&D functions into one new company, with the farmer-owned Select Sires cooperatives and STgen's sales/service network continuing to operate independently. As of trade-press coverage through roughly Aug 2026, DOJ antitrust review was reported (via secondary trade sources) as active and 'nearing a decision,' but no public ruling, clearance, consent order, or block was found in this Dec 2026 research pass -- status remains unresolved and should keep being monitored, as a consummated deal would be a major consolidation of two top US dairy AI genetics players.",
      "confidence": "partial",
      "confidence_note": "Phenotype count and percentage savings are company-stated and not peer-reviewed. UPDATED Rev 11 (Sep 1, 2026): a peer-reviewed Journal of Dairy Science article (\"Improving feed efficiency with the EcoFeed index reduces greenhouse gas emissions in dairy cattle,\" published ~Feb-Apr 2026) independently validates EcoFeed's RFI-based savings via life-cycle assessment (1-SD genetic improvement -> 2.73% less lifetime feed intake / 2.42% less lifetime CO2-eq; 3-SD -> 8.2% / 7.31%) - this partially, not fully, resolves the \"not peer-reviewed\" gap, since the study's LCA-modeled percentages are a different metric set than the company-stated \"15% feed / 21% water / 15% methane\" figures in the `ai` field above. UPDATED Dec 2026 (this pass): the co-authorship question has now been checked -- per secondary trade-press coverage of the study, it was funded by STgenetics and its author list includes STgenetics-affiliated co-authors alongside UC Davis's Ermias Kebreab. This means the study is company-funded, company-co-authored research: the peer-review process itself is independent, but the funding/authorship is not, so this remains a genuine independence caveat rather than a resolved one. (Note: WebSearch snippets only -- the underlying JDS paper's own author/disclosure block was not directly fetched to confirm this.)",
      "urls": [
        {
          "label": "stgen.com",
          "url": "https://www.stgen.com/"
        },
        {
          "label": "The Bullvine: Select Sires/STgenetics merger antitrust coverage",
          "url": "https://www.thebullvine.com/news/select-sires-inc-and-stgen-sign-a-letter-of-intent/"
        },
        {
          "label": "DOJ: bovine AI bid-rigging guilty plea (unrelated to merger review)",
          "url": "https://www.justice.gov/opa/pr/bovine-artificial-insemination-manager-pleads-guilty-multi-year-bid-rigging-conspiracy"
        }
      ]
    },
    {
      "id": "viking",
      "name": "VikingGenetics (CFIT)",
      "hq": "Denmark / Sweden / Finland",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "jetstream": "S"
      },
      "funding": "Nordic cooperative.",
      "scale": {
        "revenue": "Not publicly disclosed (Nordic cooperative)",
        "customers": "Nordic Holstein + Red + licensed globally",
        "growth": "CFIT feed-intake phenotyping licensing internationally. May 2026 proof run extended the Methane Index from VikingHolstein-only to also cover VikingRed and VikingJersey, and increased the Saved Feed Index's weighting within NTM. VikingGenetics also leads an Innovation Fund Denmark-backed international research project with Aarhus University's QGG/ANIS groups and France's INRAE to extend feed-efficiency and disease/lameness-detection modeling."
      },
      "what": "NTM (Nordic Total Merit) index, Saved Feed Index, VikingRed, VikingHolstein, CFIT (Cattle Feed Intake System).",
      "ai": "CFIT uses AI + 3D cameras to phenotype individual cow feed intake at scale. Per VikingGenetics' ICAR 2026 (Verona) presentation, CFIT has logged 1,282,122 weekly intake/bodyweight records from 7,158 Danish Red, 10,914 Holstein, and 7,542 Jersey cows, with heritability estimates of h2=0.30 for feed intake and h2=0.65 for body weight; the company reports 7,600 CFIT installations as of May 2026. VikingGenetics' own site separately claims 23,000+ cows with CFIT data across 2,400+ cameras -- these two figures measure different things (installations vs. cows with data) and are not reconciled across the sources found [mixed ICAR-presentation data / company claim].",
      "moat": {
        "type": "Most sophisticated health/fertility/feed-efficiency genetic evaluation globally",
        "switching_cost": "Medium-high (index licensing + partner relationships)",
        "vulnerability": "Alta adopts CFIT-equivalent phenotyping; EU climate regulations favor national-champion index"
      },
      "why": "Arguably the most sophisticated genetic-evaluation infrastructure for health, fertility, and feed efficiency. Licensed data globally. CFIT continues scaling (Methane Index now extended beyond Holstein to VikingRed and VikingJersey as of the May 2026 proof run) and is backed by an ongoing international public-private research partnership (Innovation Fund Denmark, Aarhus University, INRAE) aimed at extending the system to disease and lameness detection. No M&A, ownership change, or new licensing-deal announcements were found in this Dec 2026 research pass.",
      "confidence": "verified",
      "confidence_note": "CFIT system peer-referenced (ICAR 2026 conference presentation provides concrete sample sizes and heritability estimates); Nordic cooperative financial structure not fully public. Company's own site (vikinggenetics.com) could not be directly fetched in this session due to network egress restrictions, so CFIT scale figures beyond the ICAR presentation are WebSearch-snippet-only and not independently verified against the primary source.",
      "urls": [
        {
          "label": "vikinggenetics.com",
          "url": "https://www.vikinggenetics.com/"
        },
        {
          "label": "ICAR 2026 Verona CFIT presentation (Lassen)",
          "url": "https://www.icar.org/Documents/Verona-2026/Presentations/TS08_01_Lassen.pdf"
        },
        {
          "label": "ICAR 2026 Verona CFIT abstract (Lassen)",
          "url": "https://www.icar.org/Documents/Verona-2026/Abstracts/TS08_Lassen.pdf"
        }
      ]
    },
    {
      "id": "zoetis",
      "name": "Zoetis (CLARIFIDE Plus + SMARTBOW)",
      "hq": "United States (Parsippany, NJ)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "vas": "C",
        "leachman": "S"
      },
      "funding": "Public (NYSE: ZTS).",
      "scale": {
        "revenue": "$9.3B FY2024; Q1 2026 revenue $2.3B (US -8%, International +17%); Q2 2026 revenue $2.5B (flat YoY, -1% organic); Q3 2026 revenue (reported Nov 5, 2026) ~$2.4B, down ~1% reported and organic operational YoY; adjusted diluted EPS $1.75 (+3% reported), beating ~$1.51 consensus; GAAP diluted EPS $1.44 (-12%), reflecting an $89M PetMedix in-process-R&D impairment and $30M restructuring charges. FY2026 guidance narrowed/raised: revenue now $9.22-9.32B (from $9.12-9.32B), adjusted diluted EPS raised to $6.25-6.35 (from $6.15-6.25).",
        "customers": "Global animal health distribution; partners with CentralStar, Holstein Canada, Lactanet",
        "growth": "Companion animal +14% operational; Livestock +5% operational 2024. Q2 2026 (Aug 6, 2026): FY2026 adjusted diluted EPS guidance cut to $6.15-6.25, driven by continued Companion Animal weakness. Q3 2026 (Nov 5, 2026): US Companion Animal revenue -8% continued to drag on the group, partly offset by Livestock/fish growth; shares rose on the print as EPS beat estimates and full-year guidance was raised."
      },
      "what": "CLARIFIDE Plus genomic test, Dairy Wellness Profit Index (DWP$), Calf Wellness Index, SMARTBOW collar (EU). In March 2026 agreed to acquire Neogen's animal-genomics business (GeneSeek/Igenity) for $160M; originally expected to close H2 2026, timeline has since slipped further (see why/confidence_note): per secondary summaries of a Neogen 8-K filed Nov 4, 2026, now \"anticipated to clear regulations by early 2027\" [unverified - secondary-source only, primary SEC filing not independently fetched], and the ACCC's own merger register reportedly now shows a revised Phase 2 determination date of Jan 27, 2027 (vs. the previously tracked Nov 27, 2026) alongside a Zoetis remedy offer (proposed divestiture of specific Australian beef-genomics assets) dated Nov 2, 2026 - two independent research passes this cycle converged on this Jan 27, 2027 date via secondary sources, though neither could verify it directly against accc.gov.au.",
      "ai": "Genomic evaluation with 30+ health/type traits; predictive health indexes.",
      "moat": {
        "type": "Animal-health vet channel + genomic + monitoring vertical stack + public balance sheet",
        "switching_cost": "Medium-high (CLARIFIDE integrated with CentralStar, Holstein Canada, Lactanet)",
        "vulnerability": "Feanix undercuts price; cooperative-owned indexes; the pending Neogen genomics acquisition remains under prolonged, unresolved antitrust review in Australia (ACCC Phase 2, now reportedly extended to a Jan 27, 2027 determination) and New Zealand (Commerce Commission, decision overdue since Sept 2026), with regulatory clearance now reportedly pushed into early 2027 - a real, lengthening delay/contest risk, not just integration risk; Zoetis has reportedly offered to divest its Australian beef-genomics business as an ACCC remedy, with at least one outside lawyer quoted as skeptical this alone resolves the ACCC's broader data-access concerns; separately, Zoetis faces a securities fraud class action (class period Jan 2025-May 2026) over disclosure of weakening Companion Animal demand"
      },
      "why": "Animal health giant with deep vet distribution. Partners with CentralStar, Holstein Canada, Lactanet. Competes with URUS on the 'predictive health genomics' axis. Its pending $160M acquisition of Neogen's genomics business consolidates two genomic-testing rivals into one stronger competitor. UPDATED Rev 7: the deal faced active antitrust opposition in Australia (ACCC Phase 2) and New Zealand (Commerce Commission Statement of Issues). UPDATED Rev 11 (Sep 1, 2026): ACCC's Phase 2 review had a determination due by Nov 27, 2026; Neogen's FY2026 10-K framed the target close as \"by the end of the first half of fiscal year 2027\" (~Nov 2026). UPDATED Rev 13 (Nov 1, 2026): no ruling found yet from either regulator. UPDATED Rev 14 (Dec 1, 2026): the ACCC's Nov 27, 2026 determination date passed without a public ruling; two independent research passes this cycle found secondary-source indications (not independently verified against accc.gov.au, which remains unreachable from this environment) that the ACCC's determination period has been extended to Jan 27, 2027, and that Zoetis has offered to divest its Australian beef-genomics business as a remedy (offer dated Nov 2, 2026). A secondary summary of a Neogen 8-K (filed Nov 4, 2026) correspondingly describes the deal as now anticipated to clear regulatory review in \"early 2027,\" a further slippage from the prior ~Nov 2026 target. New Zealand's Commerce Commission has issued no public decision; its last confirmed target date (~Sept 15, 2026) remains lapsed. Zoetis's own Q3 2026 results (Nov 5, 2026) were a beat-and-raise quarter (Livestock/fish strength offsetting Companion Animal softness) with no Neogen-deal-specific commentary found in available earnings-call coverage - notable by its absence compared to prior quarters. Net: the deal remains pending, neither closed, blocked, nor abandoned, with real and apparently lengthening regulatory delay in both Australia and New Zealand.",
      "confidence": "verified",
      "confidence_note": "Publicly traded with detailed segment reporting. UPDATED Rev 7-13: see `why` for the ACCC/NZ Commerce Commission review timeline through Nov 1, 2026. UPDATED Rev 14 (Dec 1, 2026): Zoetis Q3 2026 results reported Nov 5, 2026 as described in `scale`/`why`. Still no ACCC determination or NZ Commerce Commission decision located directly; secondary sources (not primary-source verified) point to an extended Jan 27, 2027 ACCC determination date and a Zoetis divestiture-remedy offer (Nov 2, 2026) - this convergence across two independently-run research passes this cycle increases confidence the Jan 27, 2027 date is roughly correct, but it remains WebSearch-snippet-sourced, not confirmed against accc.gov.au or sec.gov (both blocked by network egress in this environment). Recommend direct accc.gov.au, comcom.govt.nz, and SEC/EDGAR verification next cycle once network egress allows it.",
      "urls": [
        {
          "label": "zoetis.com",
          "url": "https://www.zoetis.com/"
        },
        {
          "label": "Zoetis FY2024 results",
          "url": "https://investor.zoetis.com/news/news-details/2025/Zoetis-Reports-Fourth-Quarter-and-Full-Year-2024-Results/default.aspx"
        },
        {
          "label": "Zoetis Q3 2026 results (Nov 5, 2026)",
          "url": "https://investor.zoetis.com/news/news-details/2026/Zoetis-Announces-Third-Quarter-2026-Results-Highlights-Progress-Advancing-Innovation-Across-Diversified-Portfolio-and-Narrows-Full-Year-2026-Revenue-Guidance-Raises-Full-Year-2026-Adjusted-EPS-Guidance/default.aspx"
        }
      ]
    },
    {
      "id": "neogen",
      "name": "Neogen (Igenity)",
      "hq": "United States (Lansing, MI)",
      "category": "genetics",
      "threat": "medium",
      "brands": {
        "alta": "P",
        "genex": "P",
        "genetics_aus": "S",
        "leachman": "S"
      },
      "funding": "Public (Nasdaq: NEOG).",
      "scale": {
        "revenue": "$894.7M FY2025 (-3.2% YoY, fiscal ending May 2025); Q4 FY2026 (reported Jul 30, 2026) revenue $225.3M (+4.3% core); full FY2026 revenue $870.4M (+1.9% core), above prior guidance; FY2027 guidance $880-885M revenue, adj. EBITDA $180-182M; Q1 FY2027 (reported Oct 6, 2026): revenue $222.8M (+6.5% YoY, core +8.1%); adjusted EBITDA $41.6M (up from $35.5M); FY2027 guidance raised to $885-890M revenue / $181-183M adjusted EBITDA.",
        "customers": "Mid-size dairies globally; 17-day turnaround edge",
        "growth": "Genomics business pending divestiture to Zoetis, now delayed by antitrust review (ACCC + NZ Commerce Commission); Food Safety accelerated to +5.8% core in Q4 FY2026; Animal Safety returned to +0.5% core growth after supplier disruptions"
      },
      "what": "Igenity Select / Essential / Enhanced / BeefxDairy genomic profiles. On March 2, 2026 signed a definitive agreement to sell its global genomics business (GeneSeek, including Igenity and GGP, plus the Encompass data-integration platform) to Zoetis for $160M (~$140M net), primarily for debt reduction. NOT YET CLOSED; the deal is under active antitrust review in Australia (ACCC Phase 2) and New Zealand (Commerce Commission); per secondary sources, the ACCC's determination period may now extend to Jan 27, 2027 and Zoetis has reportedly offered to divest Australian beef-genomics assets as a remedy (see `zoetis` entry for detail).",
      "ai": "Genomic traits covering production, feed efficiency, health, conformation via CDCB pipeline.",
      "moat": {
        "type": "Tiered pricing + accessible to mid-size dairies + CDCB pipeline",
        "switching_cost": "Low-medium (per-sample testing)",
        "vulnerability": "Feanix hair-sample undercuts; Zoetis CLARIFIDE bundles with SMARTBOW"
      },
      "why": "Historically a genomic-testing rival, agreed March 2026 to divest its genomics business (GeneSeek/Igenity/GGP/Encompass) to Zoetis for $160M. The deal remains under prolonged antitrust review in Australia and New Zealand with completion timing genuinely uncertain. UPDATED Rev 13 (Nov 1, 2026): Q1 FY2027 results (Oct 6, 2026) beat expectations and guidance was raised; the Oct 7, 2026 Investor Day reaffirmed the divestiture as pending, targeted to close 2Q FY2027. UPDATED Rev 14 (Dec 1, 2026): No Q2 FY2027 earnings reported yet as of this check (Neogen fiscal Q2 ends ~Nov 30, 2026; next report expected ~mid-Jan 2027). A Neogen Form 8-K dated Nov 4, 2026 [WebSearch-snippet-sourced; direct sec.gov fetch blocked] indicates both Neogen and Zoetis continue to cooperate with ongoing ACCC (Australia) and NZ Commerce Commission reviews; no final ACCC determination (previously due Nov 27, 2026, now reportedly extended per secondary sources to Jan 27, 2027) or NZ Commerce Commission ruling could be located as of Dec 1, 2026, so the divestiture remains unclosed and under regulatory review, with no new close date, price, or structure change independently confirmed this cycle.",
      "confidence": "verified",
      "confidence_note": "Publicly traded with disclosed financials. UPDATED Rev 13 (Nov 1, 2026): Q1 FY2027 results and Oct 7, 2026 Investor Day reaffirm the Genomics divestiture to Zoetis as pending, targeted close 2Q FY2027. UPDATED Rev 14 (Dec 1, 2026): checked for Q2 FY2027 earnings (none found/reported yet) and for an ACCC determination or NZ Commerce Commission ruling (none found as of this check); a Nov 4, 2026 Neogen 8-K referencing ongoing ACCC/NZCC cooperation was identified only via WebSearch snippet/summary (SEC direct fetch blocked) and has not been independently verified against the primary filing text. See `zoetis` entry for the cross-corroborated Jan 27, 2027 ACCC-determination-date lead and the Zoetis divestiture-remedy offer, both secondary-sourced.",
      "urls": [
        {
          "label": "neogen.com",
          "url": "https://www.neogen.com/"
        },
        {
          "label": "Neogen FY24 annual report",
          "url": "https://www.neogen.com/4a5f33/globalassets/pdfs/annual-reports/annual-report-2024.pdf"
        }
      ]
    },
    {
      "id": "select_sires",
      "name": "Select Sires (CowManager + SimVitro distribution)",
      "hq": "United States (Plain City, OH)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "jetstream": "P",
        "trans_ova": "S",
        "peak": "S"
      },
      "funding": "Largest US AI cooperative by volume.",
      "scale": {
        "revenue": "Not publicly disclosed (US cooperative)",
        "customers": "Largest US AI cooperative",
        "growth": "CowManager and SimVitro distribution are high-growth adjacencies"
      },
      "what": "Select Mating Service (SMS), CowManager distribution, Super Sampler genomic sampling. Distributes Simplot SimVitro.",
      "ai": "SMS mating program, sensor-driven breeding advisory partnerships.",
      "moat": {
        "type": "US cooperative volume leader + channel for CowManager + SimVitro IVF distribution",
        "switching_cost": "Medium (cooperative membership)",
        "vulnerability": "ABS Global gains US volume share; Alta wins on index differentiation"
      },
      "why": "Channel competitor to Alta in the US. Also the distribution backbone for CowManager AND SimVitro beef IVF, a double-pincer. On Jan 5, 2026, Select Sires announced a leadership realignment (Ron Schuller to Chief Strategy Officer) explicitly framed around leading merged operations and a unified organizational/marketing structure between Select Sires and World Wide Sires; no further public detail on final structure or timing had surfaced through July 2026. Separately, effective Oct 1, 2026, four regional member cooperatives (All West/Select Sires, COBA/Select Sires, Select Sires MidAmerica, Minnesota/Select Sires) merged into a single new cooperative, \"Select Sires Member Cooperative,\" serving 25 US states plus Mexico; Chris Sigurdson (formerly GM of COBA/Select Sires and Minnesota/Select Sires) was named CEO, with HQ in Columbus, OH and a joint operations office in Logan, UT. This consolidates US domestic distribution scale, separate from the still-unresolved Select Sires/WWS international unification push and the still-unconfirmed (trade-press-only) DOJ review of a revived Inguran/STgenetics combination.",
      "confidence": "verified",
      "confidence_note": "Cooperative structure well-documented; CowManager and SimVitro distribution publicly announced. Jan 2026 Select Sires/WWS merger-push announcement confirmed via Select Sires' own site and Feedstuffs. UPDATED Rev 12 (Oct 1, 2026): the four-cooperative merger into \"Select Sires Member Cooperative\" (effective Oct 1, 2026) is reported via Farm and Dairy, Brownfield Ag News, and Cowsmo, corroborated by the new entity's own site (ssmcoop.com) - all via search-result summaries, direct fetch blocked by network egress this cycle; recommend direct verification next cycle. The DOJ/Inguran-STgenetics merger-review thread remains unconfirmed by any primary source (DOJ release, consent decree, or company statement) despite repeated trade-press claims it is \"nearing a decision.\"",
      "urls": [
        {
          "label": "selectsires.com",
          "url": "https://www.selectsires.com/"
        }
      ]
    },
    {
      "id": "wws",
      "name": "World Wide Sires (Select Sires international arm)",
      "hq": "United States (Visalia, CA)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "genetics_aus": "P",
        "jetstream": "S"
      },
      "funding": "Business unit of Select Sires Inc.",
      "scale": {
        "revenue": "Not publicly broken out",
        "customers": "90+ countries",
        "growth": "Strong in Latin America, Middle East, and Asia distributor networks"
      },
      "what": "International marketing arm of Select Sires. Distributes Holstein, Jersey, and Beef-on-Dairy semen plus reproductive and herd-management services in more than 90 countries.",
      "ai": "Channel-partner training and advisory; relies on Select Sires genetic programs and CowManager / SimVitro distribution.",
      "moat": {
        "type": "International distributor network + Select Sires programs",
        "switching_cost": "Medium (distributor relationships)",
        "vulnerability": "URUS international with Alta, GENEX, Genetics Australia JV replicates coverage"
      },
      "why": "Often confused with a URUS brand; World Wide Sires is Select Sires' international arm (wholly owned since 2017), not part of URUS. Direct global competitor to Alta, GENEX, and Genetics Australia on international semen distribution. On Jan 5, 2026 Select Sires announced it is actively working toward merged operations and a unified org/marketing structure with WWS; no completed integration or brand change confirmed through July 2026.",
      "confidence": "verified",
      "confidence_note": "Ownership and country coverage publicly documented. Jan 2026 merger-push announcement confirmed via Select Sires' own site and Feedstuffs; predates the May 2026 review window but was not previously reflected here.",
      "urls": [
        {
          "label": "wwsires.com",
          "url": "https://www.wwsires.com/"
        }
      ]
    },
    {
      "id": "feanix",
      "name": "Feanix Bio (GEN AI)",
      "hq": "United States (Davis, CA; YC 2022)",
      "category": "genetics",
      "threat": "high",
      "brands": {
        "alta": "P",
        "genex": "P",
        "jetstream": "S",
        "genetics_aus": "S"
      },
      "funding": "YC 2022; raised a $5.3M seed round (Dec 2025) led by Initialized Capital, with Collaborative Fund, General Catalyst and others.",
      "scale": {
        "revenue": "Not disclosed; $5.3M seed round raised Dec 2025",
        "customers": "Claims 1%+ US dairy market within months of launch [company claim, not independently verified]",
        "growth": "Rapid trajectory if claims hold; threat level rests on verification"
      },
      "what": "Low-cost hair-sample genetic testing (A1/A2 milk protein, Calf Recumbency, Horned/Polled, parentage, sex determination). Breeding-as-a-service software pairing each cow to optimal sire.",
      "ai": "ML mating engine recommending sire pairings to correct inbreeding and reduce genetic-defect proliferation.",
      "moat": {
        "type": "Low-cost wedge + AI mating algorithm",
        "switching_cost": "Low (single-test transaction)",
        "vulnerability": "Zoetis CLARIFIDE Plus or Neogen Igenity match price; mating algorithm unproven at scale"
      },
      "why": "Direct, fast-moving competitor to Alta, GENEX, ABS, CRV, Zoetis CLARIFIDE, Neogen Igenity, STgenetics on mating + genomic-testing axis. Low-cost testing is the wedge; AI mating engine is the moat.",
      "confidence": "partial",
      "confidence_note": "Dec 2025 $5.3M seed round verified; the 1%+ US dairy market-share claim remains company-stated and not independently audited.",
      "urls": [
        {
          "label": "feanixbio.com",
          "url": "https://www.feanixbio.com/"
        }
      ]
    },
    {
      "id": "agboost",
      "name": "AgBoost (Agric-Bioformatics)",
      "hq": "United States (Oklahoma City, OK)",
      "category": "genetics",
      "threat": "medium",
      "brands": {
        "alta": "P",
        "genex": "P",
        "leachman": "P"
      },
      "funding": "$500K Angel investment Apr 2025. Founded 2013.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Small-to-mid cow-calf operations; MedIrAlis Australia licensing deal",
        "growth": "ANZ expansion via MedIrAlis licensing; also Zimbabwe/sub-Saharan Africa expansion via a Feb 16, 2026 partnership with Kraal-Gen Analytics, integrating AgBoost's AI-powered livestock-genetics/herd-analytics platform into Kraal-Gen's advisory services [company-reported, via igrownews.com - predates the Sep 1, 2026 anchor but not previously reflected]."
      },
      "what": "Web-based genetic management for livestock: interactive pedigree and sire link, DNA testing, genetic analysis, breeding suggestion calculator.",
      "ai": "ML mating and genomic-prediction engine across millions of individual cow records. MedIrAlis Australia licensing deal for ANZ.",
      "moat": {
        "type": "Affordable DNA + software bundle for sub-$20 test budgets",
        "switching_cost": "Low",
        "vulnerability": "Feanix further undercuts; Neogen Igenity tier saturates mid-market"
      },
      "why": "Affordable DNA-plus-software bundle for herds where $20-per-test full CLARIFIDE is cost-prohibitive. MedIrAlis deal signals ANZ expansion directly competing with Genetics Australia's producer base. Also expanding into Africa (Zimbabwe) via the Feb 2026 Kraal-Gen Analytics partnership, broadening its low-cost footprint beyond North America/ANZ.",
      "confidence": "partial",
      "confidence_note": "Angel round and MedIrAlis deal publicly reported; scale metrics private.",
      "urls": [
        {
          "label": "ag-boost.com",
          "url": "https://wp.ag-boost.com/"
        }
      ]
    },
    {
      "id": "crispr",
      "name": "AgResearch + LIC + CRV CRISPR climate-smart dairy",
      "hq": "New Zealand consortium",
      "category": "genetics",
      "threat": "medium",
      "brands": {
        "genetics_aus": "P",
        "genex": "S",
        "alta": "S"
      },
      "funding": "NZ$10M MBIE Endeavour Fund (AgResearch-led; LIC and CRV Ambreed as supporting partners).",
      "scale": {
        "revenue": "Non-commercial research program",
        "customers": "N/A (research-stage)",
        "growth": "5-year programme; live animals projected in 5 years; commercial semen years out"
      },
      "what": "CRISPR-based gene editing on bovine embryos for climate-smart traits (heat tolerance via Senepol genome variant).",
      "ai": "Gene-editing prediction and design; genomic selection models for heat tolerance and methane-reduction.",
      "moat": {
        "type": "Regulatory first-mover (NZ EPA-approved outdoor containment); Senepol variant IP; public-private consortium structure",
        "switching_cost": "N/A for customers; high for competitors to replicate",
        "vulnerability": "Regulatory rollback; public opposition to gene-edited livestock; Alta/ABS adopt equivalent"
      },
      "why": "Not a startup but a coordinated public-private research consortium. If NZ/Australian regulators permit CRISPR-edited bovine genetics into commercial pipelines, this program will leapfrog Alta, GENEX, Genetics Australia on climate-resilience within 3 to 5 years. Material risk for Alta US Southwest and any other URUS market where heat tolerance is a first-order selection trait.",
      "confidence": "verified",
      "confidence_note": "MBIE funding publicly disclosed; LIC and CRV participation publicly confirmed.",
      "urls": [
        {
          "label": "AgResearch CRISPR program",
          "url": "https://www.agresearch.co.nz/news/new-tech-to-boost-emissions-reduction-efforts/"
        },
        {
          "label": "LIC pioneering research",
          "url": "https://www.lic.co.nz/news/pioneering-research-brings-new-zealand-closer-to-breeding-climate-friendly-cows/"
        }
      ]
    },
    {
      "id": "nbryo",
      "name": "Nbryo",
      "hq": "Australia (Brisbane, Eight Mile Plains)",
      "category": "ivf",
      "threat": "high",
      "brands": {
        "trans_ova": "P",
        "peak": "P",
        "jetstream": "P",
        "genetics_aus": "P",
        "vytelle": "P"
      },
      "funding": "~A$18M seed round (first close A$10M Oct 2025, second close +A$8M ~March 2026 - corrected, see confidence_note) plus $18M+ in R&D grants (Gates Foundation, MLA, government). Embryo transfer device, now named \"Nbryo Pro\" - an embryo-transfer gun designed to standardize embryo placement and let AI technicians (not just vets) perform transfers - is in field testing as of Sept 2026, with encouraging results reported [trade-press sourced; not yet a primary Nbryo release]; company target was commercial market release in Oct 2026 [company claim, unverified - no primary-sourced evidence of actual launch found as of Dec 1, 2026]. Plus A$2 million from the Queensland Government (~Aug 11, 2026) via the state's new A$30M 'Sowing the Seeds of Farming Innovation Fund' - the first investment announced under that program, which brings the total seed-round-plus-grant figure to A$20M (A$18M seed + A$2M government) per QIC's own release.",
      "scale": {
        "revenue": "Early commercial",
        "customers": "ANZ IVF; global ambitions",
        "growth": "A$18M seed round (two closes, Oct 2025 and ~March 2026) plus $18M+ in grant funding; Queensland Government's A$2M investment brings the combined seed-round+grant total to A$20M (not a conflicting figure vs. the A$18M seed total, as previously flagged - the two numbers are reconciled this cycle)."
      },
      "what": "Proprietary bovine IVF embryo-multiplication. Doubles embryo yield from single OPU.",
      "ai": "Lab-process automation via bio-digital and robotic systems; image-based embryo grading on roadmap.",
      "moat": {
        "type": "Embryo-yield multiplication IP + AgriZeroNZ methane-focused investor alignment",
        "switching_cost": "High (IVF service substitution risk)",
        "vulnerability": "Trans Ova / Vytelle / PEAK counter on integrated genomics + IVF; regulatory friction on bio-digital automation"
      },
      "why": "Claims 7 years of breeding compressed into a 7-day in vitro cycle. Cuts Grade 1 embryo cost from approximately $180 to $150. Directly competes with Vytelle, Trans Ova, PEAK, Jetstream, Simplot SimVitro, ABS IVF. Acquisition reach: within URUS range.",
      "confidence": "verified",
      "confidence_note": "Funding and product scope verified via AgriInvestor and company releases. UPDATED Rev 13 (Nov 1, 2026): no material change confirmed this cycle. Two unreconciled leads for next-cycle follow-up: (1) a secondary source dates a \"second close\" announcement to Mar 31, 2026, conflicting with the previously logged Nov 2025 date; (2) one secondary source cites total seed funding as A$20M vs. the A$18M figure on file. Neither verified against a primary source this cycle. UPDATED Rev 14 (Dec 1, 2026): both Rev 13 open leads now resolved via multiple independent, mutually-corroborating trade-press sources. (1) The A$8M second close is consistently dated ~March 2026 across these sources, not Nov 2025 - the previously-logged Nov 2025 date appears to have conflated the Queensland Government's Nov 4, 2025 statement (which actually announced completion of the FIRST A$10M close) with the second close. Corrected above. (2) The A$20M figure is not a conflicting total - it is the A$18M seed round plus the already-separately-logged A$2M Queensland Government grant, confirmed explicit in multiple sources' own headlines/framing. Still unresolved: Nbryo Pro ET device commercial launch status - no primary-sourced evidence found this cycle that it has shipped/launched past field testing; the Oct 2026 target remains a company claim, unverified. All sources this cycle are secondary/trade-press (WebSearch-snippet-only); nbryo.com could not be directly fetched (network egress block persists in this environment).",
      "urls": [
        {
          "label": "nbryo.com",
          "url": "https://nbryo.com/"
        },
        {
          "label": "Queensland Government Ministerial Statement, ~Aug 11 2026",
          "url": "https://statements.qld.gov.au/statements/105829"
        },
        {
          "label": "Qld DPI AgTech innovation fund program page",
          "url": "https://www.dpi.qld.gov.au/news-media/campaigns/agtech/involve/fund"
        },
        {
          "label": "A$10M Nov 2025 close",
          "url": "https://www.agriinvestor.com/tenacious-agrizeronz-and-qic-back-a10m-raise-for-cattle-breeding-innovator-nbryo/"
        },
        {
          "label": "Second close (~A$8M, Mar 31 2026) - Seedstock Central",
          "url": "https://seedstockcentral.com.au/2026/03/31/agri-biotech-company-announces-second-close-of-capital-raise/"
        },
        {
          "label": "QIC - 'First Sowing the Seeds investment' (A$20M total framing)",
          "url": "https://www.qic.com/News-and-Insights/First-Sowing-the-Seeds-investment"
        },
        {
          "label": "Inforcapital - seed round to A$20M coverage",
          "url": "https://inforcapital.com/news/first-sowing-the-seeds-investment-takes-nbryo-seed-round-to-a20-million/"
        }
      ]
    },
    {
      "id": "simvitro",
      "name": "Simplot SimVitro (HerdFlex + HerdBuilder)",
      "hq": "United States (Boise, ID)",
      "category": "ivf",
      "threat": "high",
      "brands": {
        "trans_ova": "P",
        "peak": "P",
        "jetstream": "S",
        "leachman": "S",
        "vytelle": "P"
      },
      "funding": "Simplot corporate. Distributed via Select Sires since 2021.",
      "scale": {
        "revenue": "Rolled into Simplot corporate",
        "customers": "Nationwide via Select Sires + All West / Select Sires",
        "growth": "Ongoing Select Sires channel expansion"
      },
      "what": "SimVitro HerdFlex (beef IVF embryos from USA Genetic Recovery Oocytes); SimVitro HerdBuilder (Jersey, Holstein, Angus, targeted beef breeds).",
      "ai": "Standardized IVF protocols with recipient-neutral embryo quality; sex-sorted semen integration.",
      "moat": {
        "type": "Simplot corporate parent + Select Sires national distribution + decades of R&D",
        "switching_cost": "Medium-high",
        "vulnerability": "Nbryo price; Vytelle ADVANCE hormone-free"
      },
      "why": "Corporate incumbent with decades of animal-sciences R&D. Crucially distributes through Select Sires, giving SimVitro a channel URUS's owned brands do not match in independent beef and dairy seedstock.",
      "confidence": "verified",
      "confidence_note": "Select Sires partnership publicly documented.",
      "urls": [
        {
          "label": "simvitro.com",
          "url": "https://simvitro.com/"
        }
      ]
    },
    {
      "id": "boviteq",
      "name": "Boviteq (a Semex subsidiary)",
      "hq": "Canada / US (Madison WI + Saint-Hyacinthe QC)",
      "category": "ivf",
      "threat": "medium",
      "brands": {
        "trans_ova": "P",
        "vytelle": "P"
      },
      "funding": "A subsidiary of Semex, the Canadian genetics cooperative.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Accredited partner centers across North America",
        "growth": "Reverse semen-sorting US clients since 2015; recent international licensee expansion - Blue Box Lab launch in Australia (Semex Australia, Bacchus Marsh VIC, 2025), new licensees in Spain/Portugal and Japan (Feb 2026), and a new Netherlands IVF partner (Diamond Genetics, announced Feb 5, 2026, via Semex/EastGen newsroom). Also operates a US Southwest OPU/IVF satellite lab at Arizona Dairy Company (Gila Bend, AZ), opened per Semex/EastGen's own newsroom (~May 2025) - predates the Sep 1, 2026 anchor but not previously reflected here."
      },
      "what": "Boviteq IVF laboratory network, OPU collection through accredited partner centers, reverse semen-sorting (US clients since 2015), embryo transfer.",
      "ai": "Standard IVF protocols with reverse-sort sex selection; industry-specific LIMS.",
      "moat": {
        "type": "Established lab network + reverse-sort sex selection",
        "switching_cost": "Medium-high",
        "vulnerability": "Vytelle / Nbryo / SimVitro price and scale pressure"
      },
      "why": "Long-established commercial IVF lab network with client-facing OPU capacity across North America. As a Semex subsidiary it is a strategic IVF arm of a major URUS genetics rival, not a standalone, and competes directly with Trans Ova and the newly URUS-owned Vytelle.",
      "confidence": "partial",
      "confidence_note": "Long-established; financials not public. UPDATED Rev 11 (Sep 1, 2026): international licensee footprint (Australia, Spain/Portugal, Japan, Netherlands) added to `scale.growth` above, sourced via Semex/EastGen's own newsroom.",
      "urls": [
        {
          "label": "boviteq.com",
          "url": "http://www.boviteq.com/us-about"
        }
      ]
    },
    {
      "id": "abs_ivf",
      "name": "ABS Global IVF (Genus plc)",
      "hq": "United States / UK",
      "category": "ivf",
      "threat": "high",
      "brands": {
        "trans_ova": "P",
        "peak": "P",
        "vytelle": "P",
        "jetstream": "S"
      },
      "funding": "Division of Genus plc (LSE: GNS); public-company balance sheet.",
      "scale": {
        "revenue": "Not separately disclosed; part of Genus / ABS bovine genetics. Genus plc FY2026 (year ended 30 Jun 2026) final results, released Sept 10, 2026: Group revenue £658.1M (-2%), adjusted PBT £100.2M (+35% YoY), adjusted EPS 110.3p (+35%), FCF £62M at 94% conversion, £60M share buyback launched; FY2027 guidance is for moderate profit growth. Standalone IVF/embryo volumes still not broken out. Genus's AGM Trading Update, issued Nov 18, 2026 (covering the four months to 31 Oct 2026), describes ABS trading as 'challenging' amid low global dairy prices weighing on customer profitability, while management reiterates FY27 adjusted PBT guidance in line with market expectations [secondary-sourced - primary genusplc.com/RNS feed not directly fetched this cycle].",
        "customers": "Global; sells in-vitro produced beef and dairy embryos at scale",
        "growth": "IVF embryo volume growing alongside the ABS sexed-semen line. ABS division delivered double-digit profit growth in H2 FY2026 despite softer dairy markets/weaker milk prices; overall Genus guidance upgraded on strong Asia (PIC) performance and China JV cash proceeds, reducing net leverage to 0.4x. However, the subsequent Nov 18, 2026 AGM trading update flags a 'challenging' start to FY2027 for ABS specifically due to continued weak global dairy pricing, with management expecting a material improvement in H2 FY2027 and reaffirming full-year profit guidance."
      },
      "what": "ABS Global's bovine IVF program: in-vitro produced beef and dairy embryos sold through the global ABS channel.",
      "ai": "Genomic plus phenotypic selection feeding embryo production; integrated with ABS Real-Time advisory.",
      "moat": {
        "type": "Genus plc balance sheet + global ABS distribution + integrated genomics",
        "switching_cost": "Medium-high (IVF is production-critical)",
        "vulnerability": "Nbryo undercuts per-embryo price; Trans Ova / PEAK / Vytelle counter on integrated genomics"
      },
      "why": "Large, well-funded IVF competitor to Trans Ova, PEAK and the newly URUS-owned Vytelle. Previously only implied in the dashboard; ABS sells IVF embryos at a scale few independents match.",
      "confidence": "partial",
      "confidence_note": "ABS IVF activity documented via Genus / ABS materials; standalone IVF financials still not broken out, but parent Genus FY2026 final results (Sept 10, 2026) confirm continued group-level profit growth. UPDATED Rev 12 (Oct 1, 2026): figures replace the prior Jul 14, 2026 trading-update reference. UPDATED Rev 14 (Dec 1, 2026): added Genus's Nov 18, 2026 AGM Trading Update (four months to Oct 31, 2026), which flags a challenging start to FY2027 for ABS specifically on weak global dairy prices, while the company reaffirmed FY27 profit guidance. Sourced via secondary summary (WebSearch-snippet-only); genusplc.com and the LSE RNS feed could not be directly fetched this cycle. Standalone IVF/embryo revenue and volumes still not broken out from the broader ABS/bovine genetics segment.",
      "urls": [
        {
          "label": "absglobal.com",
          "url": "https://www.absglobal.com/"
        },
        {
          "label": "Genus plc AGM Trading Update, Nov 18 2026",
          "url": "https://www.directorstalkinterviews.com/genus-maintains-fy27-profit-forecast-despite-weak-dairy-markets/4121269985"
        }
      ]
    },
    {
      "id": "imv",
      "name": "IMV Technologies",
      "hq": "France (L'Aigle)",
      "category": "ivf",
      "threat": "medium",
      "brands": {
        "trans_ova": "P",
        "peak": "S",
        "vytelle": "S"
      },
      "funding": "Private; long-established global animal-reproduction technology manufacturer.",
      "scale": {
        "revenue": "Not publicly disclosed",
        "customers": "Global animal-reproduction labs and AI / ET / IVF practitioners",
        "growth": "Steady; broad reproductive-technology equipment and consumables portfolio"
      },
      "what": "Animal reproductive-technology equipment and services: AI, embryo transfer, IVF instrumentation, imaging and lab consumables for bovine and other species.",
      "ai": "Imaging and lab-automation tooling for reproduction; not an AI-mating platform.",
      "moat": {
        "type": "Global reproductive-technology equipment installed base",
        "switching_cost": "Medium (equipment and consumable lock-in)",
        "vulnerability": "Vytelle hormone-free protocol and integrated-genomics players move up the value chain"
      },
      "why": "Underpins the equipment layer of commercial IVF and embryo transfer; competes with Trans Ova as both a service and a tooling provider, and is relevant as URUS integrates the newly acquired Vytelle.",
      "confidence": "partial",
      "confidence_note": "Long-established firm; private, financials not disclosed. UPDATED Rev 11 (Sep 1, 2026): Oliver Kohlhaas succeeded Alain de Lambilly as CEO of IMV Technologies Group effective April 1, 2025 (de Lambilly departed for family reasons), confirmed via IMV's own news page and trade press. IMV also signed a 12-month exclusive partnership (announced Jan 15, 2026, per Vitrafy's own ASX announcement - corrects the previously logged \"Feb 2026\" date) with ASX-listed Vitrafy Life Sciences to jointly commercialize cryopreservation technology for farm animals/aquaculture (IMV paying Vitrafy up to A$480K/month plus milestones), confirmed via Vitrafy's own ASX announcement. UPDATED Rev 12 (Oct 1, 2026): per Vitrafy's FY2026 H2/Q2 investor materials, the IMV partnership is live and generating ongoing monthly recurring revenue (contracted ~AUD 1M in animal-reproduction revenue across FY2026/FY2027) and described as \"accelerating\" - Vitrafy-side disclosure, no new IMV-side facts beyond the date correction.",
      "urls": [
        {
          "label": "imv-technologies.com",
          "url": "https://www.imv-technologies.com/"
        }
      ]
    },
    {
      "id": "red_angus",
      "name": "Red Angus Association of America",
      "hq": "United States (relocating from Commerce City, CO to Oklahoma City, OK area; temporary offices in Midwest City, OK as of Aug 2026)",
      "category": "beef",
      "threat": "high",
      "brands": {
        "leachman": "P"
      },
      "funding": "Breed association. Uses IGS multi-breed evaluations.",
      "scale": {
        "revenue": "Breed-association member dues + services",
        "customers": "Red Angus breed registry and commercial bull buyers",
        "growth": "ProS Heifer Pregnancy and RanchPro tags are newer value-add 73rd National Red Angus Convention (Sept 15-18, 2026, Hershey PA) State of the Association recap: 104,054 cows on inventory (up from 101,288 prior year), 2,931 regular members, 1,435 junior members, 69,847 registrations."
      },
      "what": "Red Angus breed registry, national cattle evaluation (GE-EPDs via IGS), Red Angus Pro Cattle, ProS Heifer Pregnancy, RanchPro tags, Allied Access.",
      "ai": "IGS multi-breed genomic evaluations; feed efficiency EPD; carcass traits; calving-ease EPDs; heifer pregnancy index. New (July 8, 2026) methodology improving EPD accuracy for Angus-influenced cattle dual-registered with RAAA and the Canadian Angus Association.",
      "moat": {
        "type": "Registry monopoly for Red Angus + EPD infrastructure + breed brand",
        "switching_cost": "High (EPD credibility is registry-gated)",
        "vulnerability": "Leachman publishes $Profit as consumable API; commercial buyers prefer composite indexes over breed purity"
      },
      "why": "Dominant institutional competitor to Leachman's Red Angus line. Breed-association control of registry and national EPD pipelines gives RAAA structural advantages on seedstock marketing credibility. A June 2026 leadership build-out - permanent Director of Breed Improvement Larry Keenan (named June 3, 2026) plus new Co-Directors of Beef Supply & Market Development Troy Marshall (hired away from American Angus Association's commercial-industry-relations role) and Ashley McCoy - signals RAAA is investing more aggressively in commercial-market development and EPD credibility.",
      "confidence": "verified",
      "confidence_note": "Breed association structurally documented. UPDATED Rev 12 (Oct 1, 2026): RAAA's board voted (Jun 2026) to relocate HQ from Commerce City, CO to the Oklahoma City, OK area, leasing temporary offices in Midwest City, OK as of Aug 2026 while searching for a permanent site. UPDATED Rev 14 (Dec 1, 2026): relocation progress continues - redangus.org posted (Nov 11, 2026) that two new staff joined the Oklahoma City-area office for membership services and breed improvement, indicating active build-out at the temporary Midwest City site [WebSearch-snippet only]. Separately, a Greater Oklahoma City Chamber newsletter (Oct 2026) reported the permanent-site search had narrowed to two finalists, Kansas City and Oklahoma City, with RAAA favoring Oklahoma City for earlier market establishment and growth potential [WebSearch-snippet only, not independently re-fetched; the search-result summary's speaker attribution was ambiguous and should be treated cautiously]. No source found confirming a permanent site has actually been selected as of Dec 1, 2026 - still an open process to track next cycle.",
      "urls": [
        {
          "label": "redangus.org",
          "url": "https://redangus.org/"
        }
      ]
    },
    {
      "id": "angus_assoc",
      "name": "American Angus Association + AGI",
      "hq": "United States (Saint Joseph, MO)",
      "category": "beef",
      "threat": "high",
      "brands": {
        "leachman": "P"
      },
      "funding": "Largest beef breed association in the world.",
      "scale": {
        "revenue": "Member dues + AngusLink + AGI services",
        "customers": "Angus breed registry dominates US beef seedstock by volume",
        "growth": "AngusLink(R) enrollment is flat-to-softening YoY (attributed to lower video-sale consignments and market uncertainty), though AngusLink set a monthly enrollment record in June 2026 at 62,560 head across 145 enrollments (Angus Beef Bulletin, July 2026) even as full-year enrollment trends flat-to-softening; AngusVerified(SM), a separate traceability/verification program, passed 1 million head enrolled since 2018. FY2026 (ends Sept 30) board reporting shows registrations up 7.1% and transfers up 1.5% through August, with potential ~330,000 registrations for the year; all entities projected to finish FY2026 with positive bottom lines, in line with budget."
      },
      "what": "Angus breed registry, national cattle evaluation, Pathfinder Program, BIR, MaternalPlus, AngusLink verification.",
      "ai": "National EPD models with weekly genetic evaluations; genomic-enhanced EPDs; AngusLink value-add marketing. Also offers Teat and Udder Structure EPDs and a Functional Longevity (FL) EPD (released June 6, 2025, developed with AGI) - maternally-focused tools not previously reflected here.",
      "moat": {
        "type": "Largest beef registry + AngusLink verification brand + MaternalPlus data",
        "switching_cost": "Very high (Angus brand premium at feeder/packer level)",
        "vulnerability": "Multi-breed composite indexes (IGS, $Profit) erode pure-Angus premium"
      },
      "why": "AngusLink verification and MaternalPlus are data-plus-brand moats no independent seedstock producer can match at Angus-breed scale.",
      "confidence": "verified",
      "confidence_note": "Largest and best-documented beef breed association. UPDATED Rev 12 (Oct 1, 2026): scale.growth updated per the American Angus Association's own Sept 2026 Board Meeting Business summary (angus.org), distinguishing AngusLink (flat/softening) from AngusVerified (passed 1M head milestone); `ai` field updated to add the Teat/Udder Structure and Functional Longevity EPDs (2025 facts, predate the anchor but previously uncaptured). UPDATED Rev 13 (Nov 1, 2026): added the concrete June 2026 AngusLink enrollment record (62,560 head/145 enrollments, Angus Beef Bulletin, via secondary summary - angus.org itself not independently re-fetched). FY2026 (ended Sept 30, 2026) final year-end results had not yet been published as of Nov 1, 2026; expect them around the Nov 16, 2026 Convention of Delegates - check next cycle.",
      "urls": [
        {
          "label": "angus.org",
          "url": "https://www.angus.org/"
        }
      ]
    },
    {
      "id": "origen",
      "name": "ORIgen Beef",
      "hq": "United States (Huntley, MT)",
      "category": "beef",
      "threat": "high",
      "brands": {
        "leachman": "P"
      },
      "funding": "Owner-cooperative model, reinforced by a formal strategic alliance with ABS Global (Genus plc): per ABS Global's own site, \"ABS supports ORIgen through guidance from our veterinarians and marketing opportunities with our representatives who serve as part of their outside sales force,\" and ORIgen serves as ABS Global's main western US semen-collection facility.",
      "scale": {
        "revenue": "Not disclosed (cooperative)",
        "customers": "Bull breeders across US beef belt",
        "growth": "Dominant bull-marketing cooperative"
      },
      "what": "'Breeder to Breeder' bull marketing cooperative; semen collection, freezing, storage, distribution; sire evaluation.",
      "ai": "Limited; traditional sire catalog plus marketing analytics.",
      "moat": {
        "type": "Cooperative distribution sticky + breeder-to-breeder trust network",
        "switching_cost": "High (relationship-driven bull sales)",
        "vulnerability": "Technology-forward Leachman indexes + data reach commercial buyers directly; conversely, the ABS Global tie gives ORIgen institutional backing/distribution reach beyond a pure breeder cooperative, raising its effective threat profile versus Leachman"
      },
      "why": "Primary distribution rival to Leachman for bull breeders placing semen into broader commercial beef market. Owner-cooperative model is sticky and difficult to disintermediate.",
      "confidence": "partial",
      "confidence_note": "Cooperative structure referenced in trade press; scale not quantified publicly. UPDATED Rev 12 (Oct 1, 2026): the long-open lead on a formal ABS Global commercial relationship is now confirmed via ABS Global's own site (absglobal.com/origen-visit/) and corroborated by origenbeef.org - veterinary/health support plus outside-sales-force marketing support from ABS Global, with ORIgen functioning as ABS Global's primary western US semen-collection facility. No date found for when the alliance began (appears long-standing, not a 2026 event). Financial scale remains undisclosed.",
      "urls": [
        {
          "label": "origenbeef.org",
          "url": "https://origenbeef.org/"
        }
      ]
    },
    {
      "id": "gardiner",
      "name": "Gardiner Angus Ranch",
      "hq": "United States (Ashland, KS)",
      "category": "beef",
      "threat": "high",
      "brands": {
        "leachman": "P"
      },
      "funding": "Iconic multi-generational operation.",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Angus seedstock national reach",
        "growth": "Established multi-decade brand; recovering from a Feb 17, 2026 wildfire (Ranger Road Fire) that burned ~35,000 acres and killed an estimated 200-227 head of cattle (~$2.3M in losses per Kansas Livestock Association). Despite this, set a world-record $2.1M sire sale (G A R Market Maker, sold May 4, 2026) and held its Fall Production Sale as planned on Sept 28, 2026 in Ashland, KS: 1,045 lots sold for $9,546,497 total, including 306 Angus bulls averaging $17,003, 71 Angus bred cows averaging $11,633, 58 Angus bred heifers averaging $9,396, 594 commercial bred heifers averaging $4,870, and 16 commercial bred cows averaging $4,993 - confirming seedstock demand held up without material erosion after the wildfire. A 24th Annual \"Profit Proven\" Gardiner-Influenced Commercial Angus Female Sale is scheduled Nov 23, 2026."
      },
      "what": "Registered Black Angus seedstock, production sales, female marketing, embryo transfer, in-house IVF.",
      "ai": "Limited public AI; uses third-party genomic services (Zoetis, Neogen).",
      "moat": {
        "type": "Multi-generational Angus brand + in-house IVF",
        "switching_cost": "Medium (breed purity + relationship)",
        "vulnerability": "Leachman multi-breed composite indexes; younger data-forward seedstock operations"
      },
      "why": "Higher brand equity in the Angus segment than Leachman, though narrower breed scope. Competes head-to-head on Angus seedstock pricing, female marketing, bull marketing. A major Feb 2026 wildfire caused significant cattle/infrastructure losses, but the record-setting May 2026 bull sale and normal-scale fall sale suggest the brand and seedstock demand have weathered the disaster without material erosion.",
      "confidence": "verified",
      "confidence_note": "Iconic operation well-documented in beef trade press. Rev 13 (Nov 1, 2026) note: RFD-TV coverage describes a much larger regional \"Ranger Road Fire\" extent (~283,000-300,000 acres across the Oklahoma Panhandle and Kansas) than the ~35,000-acre, Gardiner-specific figure sourced to the Kansas Livestock Association already in `scale.growth` - not a conflict, likely reflects Gardiner's own property losses within a much larger regional fire.",
      "urls": [
        {
          "label": "gardinerangus.com",
          "url": "https://www.gardinerangus.com/"
        }
      ]
    },
    {
      "id": "igs",
      "name": "International Genetic Solutions (IGS)",
      "hq": "United States",
      "category": "beef",
      "threat": "medium",
      "brands": {
        "leachman": "P"
      },
      "funding": "Pre-competitive infrastructure body.",
      "scale": {
        "revenue": "Service fees across 23 breed associations",
        "customers": "Red Angus, Simmental, Gelbvieh, Charolais, etc.",
        "growth": "Multi-breed EPD standard"
      },
      "what": "Multi-breed genetic evaluation across 23 breed associations (Red Angus, Simmental, Gelbvieh, Charolais). Standardized cross-breed EPDs.",
      "ai": "Multi-breed genomic-enhanced EPDs; ProfitDex composite indexes. Recently added a Dry Matter Intake (DMI) EPD and a $Gain economic subindex (feedlot profitability) in research-release format; full integration into the weekly genetic evaluation still under development.",
      "moat": {
        "type": "Multi-breed evaluation standard + breed-association governance",
        "switching_cost": "Very high (industry standard)",
        "vulnerability": "Leachman's proprietary indexes compete on differentiated economic math, though IGS's new $Gain feedlot-profitability subindex narrows that differentiation somewhat"
      },
      "why": "Leachman's Charolais and Stabilizer lines use IGS evaluations, which means IGS controls the index language Leachman's buyers use. Neutral competitor but a dependency risk.",
      "confidence": "verified",
      "confidence_note": "Industry infrastructure; relationships publicly documented.",
      "urls": [
        {
          "label": "internationalgeneticsolutions.com",
          "url": "https://www.internationalgeneticsolutions.com/"
        }
      ]
    },
    {
      "id": "immucell",
      "name": "ImmuCell Corporation (First Defense)",
      "hq": "United States (Portland, ME)",
      "category": "calf_nutrition",
      "threat": "high",
      "brands": {
        "sccl": "P"
      },
      "funding": "Publicly traded (Nasdaq: ICCC).",
      "scale": {
        "revenue": "$27.6M FY2025 product sales (+4.3% YoY); First Defense alone ~$27.8M trailing-twelve-month Sept 2025. Q1 2026 product sales $10.4M (+28.4% YoY, record quarter); Q2 2026 product sales $7.2M (+11.5% YoY); H1 2026 total product sales $17.5M (+20.9% YoY); Q3 2026 preliminary unaudited sales $8.0M (+46.0% YoY), announced Oct 12, 2026; nine-month 2026 total sales $25.6M (+27.8% YoY). Q3 2026 FINAL results (released Nov 12, 2026, call Nov 13, 2026) confirm product sales of $8.0M (+46.0% YoY), split as domestic $6.9M (+29.2%) and international ~$1.1M (+573% YoY, driven by Canadian shipments clearing prior backorders); net income $953K / $0.10 diluted EPS (vs. a $140K net loss / $0.02 loss per share in Q3 2025); gross margin 44.2% (vs. 42.9% Q3 2025); nine-month 2026 net income $4.7M (includes the $2.0M Norbrook Re-Tain settlement recognized in Q2) vs. $1.8M nine-month 2025.",
        "customers": "#1 US scours-prevention rank (2025 Hoard's Dairyman Continuing Market Study); 29% US scours-prevention spend share; separately, the Aug 13, 2026 Q2 2026 earnings release's Business Update states ImmuCell's share of U.S. calves receiving a scour biological reached 19% in Q2 2026 (a narrower, distinct metric from the 29% scours-prevention spend share above).",
        "growth": "Increased First Defense field sales 50%; expanded manufacturing to 4.6M units; Q1 2026 product sales $10.4M (+28.4% YoY), net income $1.9M, gross margin 45%, operating cash flow $3.57M (more than doubled YoY). Q2 2026: Tri-Shield First Defense sales +8.3% to $4.9M, domestic sales +27.7% but international -38.9%. May 8, 2026: settled all claims with former Re-Tain contract manufacturer Norbrook Laboratories for a $2.0M payment, redirected into colostrum-plant capacity expansion. Q2 2026 (quarter ended June 30, 2026) unaudited results released Aug 13, 2026: net income $1.8M, EPS $0.20 (beat consensus estimate of $0.05), gross margin 34% (down from Q1's 45%, reflecting low manufacturing volumes and absorbed costs from the discontinued Re-Tain development program), cash grew to $8.9M (from $3.8M at 12/31/2025), net working capital ~$16.6M (from $13.0M); the $2.0M Norbrook Re-Tain settlement was recognized in this quarter's results, boosting reported net income. Q3 2026 (preliminary, released Oct 12, 2026): domestic sales $6.9M (+29.2% YoY); Tri-Shield +51%, Dual-Force +36%, functional feed line +37% YoY, partly against a weak Q3 2025 comp. Q3 2026 FINAL results (Nov 12, 2026 release / Nov 13, 2026 call) confirm the preliminary growth rates for Tri-Shield (+51%), Dual-Force (+36%), and functional feed (+37%); Adjusted EBITDA $1.9M (vs. $0.8M Q3 2025); cash $7.9M at Sept 30, 2026 (vs. $3.8M at 12/31/2025); stockholders' equity $32.8M (vs. $27.1M at 12/31/2025). Company ended its at-the-market (ATM) equity offering program and is establishing a new $3M credit facility to replace an expired $1M facility. Confirmed it has discontinued issuing preliminary/early sales press releases ahead of full quarterly results, as flagged last cycle - this was the final such preliminary-then-final release cycle. No explicit Q4 2026 / FY2026 guidance was given in the release or call."
      },
      "what": "First Defense antibody-based oral boluses and gel for newborn calves. Tri-Shield formulation covers E. coli, coronavirus, and Clostridium perfringens.",
      "ai": "Minimal. Product-led, not software-led. No meaningful AI component.",
      "moat": {
        "type": "USDA-licensed specific-antibody regulatory moat + #1 US share + biologics manufacturing",
        "switching_cost": "High (protocol change requires vet sign-off; outcomes-driven)",
        "vulnerability": "Post-Re-Tain FDA Incomplete Letter (Dec 2025) narrows pipeline to First Defense only; SCCL publishes head-to-head trials showing Lifeline efficacy"
      },
      "why": "The single most direct substitute for Lifeline colostrum replacer in the US commercial market. USDA-licensed specific-antibody dose is an FDA-class story SCCL cannot match on the regulatory framing, even though Lifeline's whole-colostrum composition is arguably broader. Strategic focus narrowed to First Defense after Dec 23, 2025 FDA Incomplete Letter on Re-Tain NADA; ImmuCell is now a pure First Defense company. This is the competitor SCCL must beat on published head-to-head calf outcome trials.",
      "confidence": "verified",
      "confidence_note": "Nasdaq listing provides audited financials; Re-Tain FDA letter publicly disclosed. UPDATED Rev 12 (Oct 1, 2026): added the 19% Q2 2026 scour-biological calf-share metric. No Q3 2026 (quarter ended Sep 30, 2026) results announced yet as of Oct 1, 2026. UPDATED Rev 13 (Nov 1, 2026): Q3 2026 preliminary sales (Oct 12, 2026) confirm continued strong growth. Full Q3 financials not yet released as of this review (call Nov 13, 2026) - follow up next cycle. UPDATED Rev 14 (Dec 1, 2026): Q3 2026 final unaudited results released via press release Nov 12, 2026, with earnings call held Nov 13, 2026 as previously flagged. Figures are corroborated across multiple independent secondary aggregators but the primary GlobeNewswire release and SEC 10-Q filing could not be directly fetched this cycle (blocked by network egress) - treat detailed Q3 figures as WebSearch-snippet-sourced pending direct filing confirmation next cycle. No Q4/FY2026 guidance identified in any secondary coverage. One analyst note (via secondary aggregation) flagged distributor-purchase-timing concentration as a possible factor inflating the YoY comparison - noted but not independently verified.",
      "urls": [
        {
          "label": "immucell.com",
          "url": "https://www.immucell.com/"
        },
        {
          "label": "First Defense product page",
          "url": "https://www.firstdefensecalf.com/"
        },
        {
          "label": "Re-Tain FDA letter / strategic focus Dec 2025",
          "url": "https://www.globenewswire.com/news-release/2025/12/24/3210388/0/en/ImmuCell-Announces-Strategic-Focus-on-First-Defense-After-Receiving-an-FDA-Incomplete-Letter-for-Re-Tain.html"
        },
        {
          "label": "ImmuCell Q2 2026 unaudited results (Aug 13, 2026)",
          "url": "https://www.globenewswire.com/news-release/2026/08/13/3344915/0/en/immucell-announces-unaudited-financial-results-for-the-quarter-ended-june-30-2026.html"
        },
        {
          "label": "ImmuCell Q3 2026 preliminary sales 8-K exhibit (Oct 9, 2026)",
          "url": "https://www.sec.gov/Archives/edgar/data/0000811641/000143774926032465/ex_1024934.htm"
        },
        {
          "label": "ImmuCell Q3 2026 8-K filing (Oct 9, 2026)",
          "url": "https://www.sec.gov/Archives/edgar/data/0000811641/000143774926032465/iccc20261009_8k.htm"
        },
        {
          "label": "ImmuCell Q3 2026 final results coverage (Zacks)",
          "url": "https://www.zacks.com/stock/news/3032466/immucell-q3-earnings-rebound-as-sales-surge-and-margins-expand-yy"
        }
      ]
    },
    {
      "id": "milk_specialties",
      "name": "Actus Nutrition (formerly Milk Specialties Global)",
      "hq": "United States (Eden Prairie, MN)",
      "category": "calf_nutrition",
      "threat": "high",
      "brands": {
        "sccl": "P"
      },
      "funding": "Private; Butterfly Equity portfolio (acquired 2023); rebranded Actus Nutrition in 2024; ~$1.5B company-wide revenue. June 2, 2026: strategic partnership announced with dairy cooperative Darigold - Actus is purchasing and operating Darigold's milk-protein plant in Jerome, ID and securing a long-term whey-supply agreement from Darigold's Sunnyside, WA facility; financial terms undisclosed. Revenue reportedly reached ~$2.1B, up 32% YoY, per Minneapolis/St. Paul Business Journal Minnesota Manufacturing Awards coverage (~Jul 2026) and corroborated by Hoodline (Jul 2026) [company claim, unverified - awards-feature figure, not an audited filing; Actus is PE-owned/private with no SEC disclosure]. Aug 13, 2026: completed a major expansion at its Fond du Lac, WI plant, adding 40M lbs/year of whey-powder processing capacity. Jul 13, 2026: Actus Nutrition achieved Certified B Corporation status, confirmed via a Business Wire press release and the B Lab / bcorporation.net directory listing (overall B Impact Score 81.2, against an 80-point qualifying threshold); corroborated by Actus's own site and trade press. This resolves the prior cycle's unconfirmed lead.",
      "scale": {
        "revenue": "~$2.1B company-wide revenue (Actus Nutrition, up 32% YoY per 2026 awards-feature coverage) [company claim, unverified]; calf-nutrition division not separately broken out",
        "customers": "Dealer + cooperative channels across US",
        "growth": "Bundled calf-nutrition economics drive share-of-shelf"
      },
      "what": "Full-line milk replacers, colostrum replacers, transition milk products, and calf starters. Premolac, ColoBoost, ColoStart product families sold through feed dealer and cooperative channels.",
      "ai": "Formulation and production optimization. No farm-facing software layer.",
      "moat": {
        "type": "Dealer channel + bundle economics (one-stop-shop); expanding upstream milk-protein manufacturing scale via Darigold partnership (Jerome, ID plant)",
        "switching_cost": "Medium (dealer convenience)",
        "vulnerability": "SCCL partners with a milk-replacer vendor to match bundle; First Defense regulatory moat"
      },
      "why": "Largest US bundler of colostrum-plus-milk-replacer nutrition. Competes with SCCL on share-of-shelf economics: dealers prefer buying calf nutrition from a single vendor. SCCL's single-product focus is a quality strength and a bundle weakness relative to Actus.",
      "confidence": "partial",
      "confidence_note": "PE ownership and product scope documented; revenue undisclosed. UPDATED Rev 13 (Nov 1, 2026): two leads surfaced, not independently confirmed - (1) a Business Wire release suggests Actus Nutrition achieved Certified B Corporation status ~Jul 13, 2026; (2) a paywalled M&A-data source references Butterfly Equity \"working on a continuation vehicle\" for Actus plus a reported ~$150M term-loan add-on (Jan 2026) funding a dividend recap. Neither corroborated by a primary source or trade press this cycle - not applied to `funding`. UPDATED Rev 14 (Dec 1, 2026): (1) B Corp certification is now CONFIRMED - independently corroborated via the Business Wire press release (Jul 13, 2026), the B Lab/bcorporation.net directory (B Impact Score 81.2), Actus's own site, and trade press; applied to `funding`. Note: the B Lab directory lists a 'certified since' date of May 2026, which precedes the July 13 announcement date - a minor discrepancy, unresolved, likely reflecting certification-vs-announcement lag. (2) Continuation-vehicle/dividend-recap lead: an ION Analytics/Mergermarket report (citing three anonymous sources) elaborates further - target size ~$1B, William Blair advising, a lead investor providing roughly half the capital with the remainder syndicated; also reports a ~$150M term-loan add-on (Jan 2026) funding a further dividend distribution, consistent with the prior cycle's lead. This remains sourced only to anonymous-sourced deal-intelligence reporting, not a Butterfly Equity or Actus primary statement or filing (PE-owned, no SEC disclosure) - still NOT applied to `funding`; recommend continued monitoring next cycle.",
      "urls": [
        {
          "label": "milkspecialties.com",
          "url": "https://www.milkspecialties.com/"
        },
        {
          "label": "Actus Nutrition B Corp press release (Business Wire, Jul 13, 2026)",
          "url": "https://www.businesswire.com/news/home/20260713867540/en"
        },
        {
          "label": "Actus Nutrition B Corp page (actus.com)",
          "url": "https://actus.com/responsibility/b-corp/"
        },
        {
          "label": "ION Analytics/Mergermarket - Butterfly continuation vehicle report (anonymous-sourced, unconfirmed)",
          "url": "https://ionanalytics.com/insights/mergermarket/butterfly-equity-working-on-continuation-vehicle-for-whey-protein-processor-actus-nutrition/"
        }
      ]
    },
    {
      "id": "lolamp",
      "name": "Land O'Lakes Animal Milk Products (Purina Animal Nutrition)",
      "hq": "United States (Arden Hills, MN)",
      "category": "calf_nutrition",
      "threat": "high",
      "brands": {
        "sccl": "P",
        "vas": "S",
        "genex": "C"
      },
      "funding": "Part of Land O'Lakes cooperative.",
      "scale": {
        "revenue": "Land O'Lakes total ~$16B FY2025 (roughly flat); net earnings $265M (+11.3%); Animal Milk Products not separately broken out",
        "customers": "Cooperative feed channels + Land O'Lakes dealer network",
        "growth": "FY2025 all three Land O'Lakes segments beat plan; net earnings +11.3% YoY"
      },
      "what": "Cow's Match, Amplifier Max, Amplifier Optimum milk replacers. Land O'Lakes Bovine IgG colostrum replacer. Distributed through Land O'Lakes dealer network plus cooperative feed channels.",
      "ai": "Purina Animal Nutrition Center runs feed-trial analytics. LAND O'LAKES SUSTAIN and producer sustainability reporting include calf-nutrition inputs.",
      "moat": {
        "type": "Cooperative distribution + household dairy brand + dealer density",
        "switching_cost": "Medium-high (cooperative governance)",
        "vulnerability": "SCCL owns superior colostrum composition story; co-op governance on competing URUS brands (GENEX)"
      },
      "why": "Cooperative distribution and a household brand among US dairy producers. LOL AMP sits adjacent to GENEX on cooperative governance (both Land O'Lakes and CRI are co-op-affiliated), which means SCCL cannot assume GENEX channels are exclusively URUS-friendly for calf-nutrition pull-through.",
      "confidence": "verified",
      "confidence_note": "Land O'Lakes public financials confirm scale of parent; AMP unit revenue not broken out.",
      "urls": [
        {
          "label": "landolakes.com/products-and-brands",
          "url": "https://www.landolakes.com/products-and-brands/"
        }
      ]
    },
    {
      "id": "cargill_provimi",
      "name": "Cargill Provimi (HerdFirst, Neolac, Sprayfo)",
      "hq": "Netherlands / global (Cargill Animal Nutrition)",
      "category": "calf_nutrition",
      "threat": "high",
      "brands": {
        "sccl": "P"
      },
      "funding": "Part of Cargill (privately held).",
      "scale": {
        "revenue": "Cargill total $164B FY2026 (fiscal year ended May 31, 2026, reported Aug 4, 2026), up from $154B FY2025 (-4% YoY from $160B FY2024, down from $177B FY2023) - reversing the prior two years' decline; Animal Nutrition segment still not publicly broken out but multi-billion",
        "customers": "Global; integrator accounts across EU, Americas, Asia",
        "growth": "FY2026 revenue growth reverses two prior years of decline; Animal Nutrition relative resilience"
      },
      "what": "HerdFirst early-life calf and heifer nutrition line (milk replacers and whole-milk additives, calf starter/grower feeds, built around Cargill's proprietary GutXpert technology for rumen development and lower-gut health) - corrects prior entries that referred to this Cargill program as \"LifeStart\"; LifeStart is in fact a Trouw Nutrition (Nutreco) early-life-nutrition brand, a different, competing company, not a Cargill/Provimi product. Neolac and Sprayfo milk replacers. Colostrum management tools (NeoSure, NeoFeed devices). Full transition-to-weaning program sold through Cargill and regional feed distributors.",
      "ai": "Cargill Digital and Cargill Animal Nutrition are building calf-performance analytics. HerdFirst program pushes data-driven calf benchmarking inside Cargill-owned integrator accounts.",
      "moat": {
        "type": "Global Cargill integrator relationships + Provimi R&D network + HerdFirst program brand",
        "switching_cost": "Medium-high in integrator accounts",
        "vulnerability": "SCCL partners with Alta / Genetics Australia field teams to match international co-marketing"
      },
      "why": "Biggest global calf-nutrition bundler, strongest outside North America. Direct rival to Lifeline in Europe, Latin America, and Asia where SCCL is building distribution. Cargill's integrator relationships give Provimi distribution leverage URUS cannot match with semen-channel pull-through alone.",
      "confidence": "verified",
      "confidence_note": "Cargill revenue publicly disclosed; Provimi program documented. UPDATED Rev 10 (Aug 28, 2026): FY2026 annual report ($164B total revenue, released Aug 4, 2026) corroborated by multiple trade press outlets. FLAG for next-cycle verification (Rev 13, Nov 1, 2026): multiple search results suggest \"LifeStart\" may actually be a Trouw Nutrition (Nutreco) early-life-nutrition brand, not a Cargill/Provimi product, and that Cargill's current calf/heifer line is branded \"HerdFirst\" (with \"GutXpert\" technology) instead - not independently confirmed this cycle; recommend verifying before editing `what`. UPDATED Rev 14 (Dec 1, 2026): RESOLVED - verified via Cargill's own website (cargill.com/animal-nutrition/herdfirst-products, reachable this cycle) and Feedstuffs trade press (\"Cargill launches HerdFirst to support calf, business growth\") that Cargill's calf/heifer early-life nutrition line is branded \"HerdFirst\" (GutXpert technology), originally launched 2018 and still actively marketed as of this cycle. Separately confirmed via Trouw Nutrition's own site that \"LifeStart\" is a long-running Trouw Nutrition (part of Nutreco, owned by SHV Holdings - unrelated to Cargill) calf-nutrition research/brand program dating to 2010/2014, tied to Trouw's own Sprayfo product line - note this creates a minor internal naming overlap since this entry also lists \"Sprayfo\" among Cargill Provimi's own brands; that Sprayfo listing was not re-verified this cycle and may itself warrant a future check given Trouw's competing use of the Sprayfo name. Corrected `name` and `what` (LifeStart -> HerdFirst) and updated `ai`/`moat.type` to match. Also noted in passing (not material, not added to core fields): Cargill opened a new dairy feed plant in Wazirabad, Punjab, India (Feb 2026) marketed under the Provimi/Purina brands [WebSearch-snippet only]; a Feed Strategy / Farmers Weekly item reports Harbro acquired Cargill's Dalton, North Yorkshire (UK) feed business (a legacy Provimi site) as a divestiture - exact announcement date not confirmed within this review window, so not treated as falling inside the Nov 1-Dec 1, 2026 window.",
      "urls": [
        {
          "label": "cargill.com/animal-nutrition",
          "url": "https://www.cargill.com/animal-nutrition"
        },
        {
          "label": "Cargill FY2025 revenue",
          "url": "https://www.startribune.com/cargill-fiscal-2025-annual-revenue-down-154-billion-minnetonka-mn-agribusiness/601453847"
        },
        {
          "label": "Cargill FY2026 revenue $164B (Aug 4, 2026)",
          "url": "https://www.feedstuffs.com/business/cargill-annual-revenue-hits-new-record"
        },
        {
          "label": "Cargill HerdFirst product line (cargill.com, directly fetched this cycle)",
          "url": "https://www.cargill.com/animal-nutrition/herdfirst-products"
        },
        {
          "label": "Feedstuffs - Cargill launches HerdFirst to support calf, business growth",
          "url": "https://www.feedstuffs.com/agribusiness-news/cargill-launches-herdfirst-to-support-calf-business-growth"
        },
        {
          "label": "Trouw Nutrition LifeStart program (confirms LifeStart is a Trouw/Nutreco brand, not Cargill's)",
          "url": "https://trouwnutrition.com/en/science-innovation/lifestart/ruminants-lifestart"
        }
      ]
    },
    {
      "id": "apc",
      "name": "APC Inc. (functional proteins)",
      "hq": "United States (Ankeny, IA)",
      "category": "calf_nutrition",
      "threat": "high",
      "brands": {
        "sccl": "P"
      },
      "funding": "Subsidiary of Lauridsen Group Inc. (LGI, Danish family-owned).",
      "scale": {
        "revenue": "Not disclosed (LGI subsidiary)",
        "customers": "Upstream supplier to milk-replacer formulators",
        "growth": "Functional-protein research ongoing; not farm-facing"
      },
      "what": "Plasma-derived protein ingredients (PEPTIVA) plus a farm-facing colostrum line marketed under the LIFELINE brand (LIFELINE Rescue, Nourish, Protect), sold via Valley Vet, Jeffers and similar channels.",
      "ai": "Research on functional proteins and gut health. Not farm-facing.",
      "moat": {
        "type": "Plasma-protein manufacturing + LGI parent",
        "switching_cost": "Ingredient-supplier, not customer-facing",
        "vulnerability": "LGI vertical integration would make APC direct SCCL competitor overnight"
      },
      "why": "Direct competitor: APC already markets a farm-facing colostrum-replacer line under the LIFELINE brand, a name that directly collides with SCCL's own Lifeline product. This is both a competitive and a trademark / positioning concern for SCCL.",
      "confidence": "partial",
      "confidence_note": "LGI ownership confirmed; product portfolio documented; future vertical integration speculative.",
      "urls": [
        {
          "label": "functionalproteins.com",
          "url": "https://www.functionalproteins.com/"
        }
      ]
    },
    {
      "id": "merricks",
      "name": "Merrick's Inc. (Quick Start, Super Calf)",
      "hq": "United States (Middleton, WI)",
      "category": "calf_nutrition",
      "threat": "medium",
      "brands": {
        "sccl": "S"
      },
      "funding": "A wholly-owned subsidiary of Vets Plus Inc. since December 2018 (operates as Merrick's Animal Health LLC).",
      "scale": {
        "revenue": "Not disclosed",
        "customers": "Feed-dealer channel US heifer-rearing market",
        "growth": "Share-of-account competitor, not structural threat"
      },
      "what": "Quick Start bovine colostrum replacer, Super Calf 100 and Super Calf 200 milk replacers, milk balancers, and transition-milk supplements. Distributed through feed dealers.",
      "ai": "None material.",
      "moat": {
        "type": "Dealer relationships + legacy brand",
        "switching_cost": "Low (commoditized price-point market)",
        "vulnerability": "Milk Specialties and Cargill Provimi outscale; ImmuCell First Defense wins quality tier"
      },
      "why": "Smaller than Milk Specialties but a recognized brand in the US heifer-rearing market. Competes with Lifeline on price-point and with SCCL's dealer relationships. Not a structural threat at URUS scale but a share-of-account competitor every SCCL territory manager encounters.",
      "confidence": "partial",
      "confidence_note": "Long-established US brand; financials private. UPDATED Rev 10 (Aug 28, 2026): re-checked the unconfirmed single-source (PitchBook only) claim that Vets Plus was acquired by Parnell Pharmaceuticals Holdings (Dec 2025) - still no independent corroboration found (no press release, filing, or trade-press coverage of a Parnell/Vets Plus deal). Found a distinct, well-corroborated transaction that plausibly explains the PitchBook data point: Parnell acquired Noble Pharma LLC (also Menomonie, WI; also an ex-DW Healthcare Partners portfolio company alongside Vets Plus) around Nov 2025, announced ~Apr 2026 - same city, same PE sponsor, adjacent timing, a plausible source of data conflation rather than confirmation. Vets Plus's actual ownership therefore remains unconfirmed by primary sources; retaining current `funding` field language rather than promoting the Parnell claim.",
      "urls": [
        {
          "label": "merricks.com",
          "url": "https://merricks.com/"
        }
      ]
    }
  ],
  "out_of_scope": [
    {
      "id": "precision_fermentation",
      "name": "Precision-fermentation dairy (Perfect Day, Remilk, Formo, Change Foods, Better Dairy)",
      "category": "alt_protein",
      "relevance": "Substitute to bovine milk protein in ingredient B2B (whey, casein) and CPG formulations",
      "why_parked": "Not competing on-farm. Impact lands downstream at processor/ingredient layer. Dairy producer P&L unaffected until ingredient price parity with bovine whey; most credible analyst estimates put parity 3 to 7 years out. URUS's customer is the dairy, not the ingredient buyer, so the threat surface is indirect. Rev 14 (Dec 1, 2026): light check — no Danone/Nestle/FrieslandCampina formal transition-target announcement found away from bovine whey. Whey protein prices continue surging (USDA WPC80 ~$1.52/lb Jan 2026 to ~$2.18/lb Jul 2026), but market-research cost-parity estimates remain ~2027-2030. Perfect Day's Gujarat plant still on track for 2026 start/2027 ramp. Trigger not met.",
      "trigger_to_promote": "Any URUS dairy customer losing >5% of milk volume to an ingredient buyer citing fermented alternatives. Danone, Nestle, or FrieslandCampina announcing formal transition targets away from bovine whey."
    },
    {
      "id": "cultivated_beef",
      "name": "Cultivated beef (Upside Foods, Mosa Meat, Aleph Farms, Meatable, Believer Meats)",
      "category": "alt_protein",
      "relevance": "Long-term substitute to feedlot/seedstock beef; near-term immaterial on unit cost",
      "why_parked": "Production cost still 10 to 100x conventional beef; regulatory approvals patchy (US, Singapore, Israel only); retail presence negligible. Leachman and Trans Ova beef lines unaffected on 5-year horizon. Rev 14 (Dec 1, 2026): light check — no QSR (McDonald's/Burger King) cultivated-beef commitment found; both are absorbing conventional beef-price inflation instead. Orbillion Bio's claim of ~2026 price parity is a company claim, unverified, not at industrial volume. Trigger not met.",
      "trigger_to_promote": "Any cultivated-beef producer hitting $5/lb wholesale parity at industrial volume, or a major QSR (McDonald's, Burger King) committing to cultivated SKU launch."
    },
    {
      "id": "hyperscaler_agri",
      "name": "Hyperscaler agri-data platforms (Microsoft FarmBeats / Azure FarmVibes, Google Cloud Agri, AWS Agriculture)",
      "category": "big_tech",
      "relevance": "Underlying infrastructure play; could partner-with or disintermediate HMS vendors",
      "why_parked": "Currently enabling rather than competing. No hyperscaler owns a DairyComp-class HMS or a vertically-integrated collar + software product. But all three host competitor stacks (Stellapps on Azure, Halter on AWS), and a shift from IaaS partner to direct-to-farmer product would change the picture fast. Rev 14 (Dec 1, 2026): light check — no hyperscaler acquisition or launch of a branded farmer-facing HMS product found. Microsoft's deepened Land O'Lakes partnership ('Oz' AI assistant — see watchlist) remains an enabling/advisory tool for retail agronomists, not a direct-to-farmer HMS product or exclusive co-op data deal. Trigger not met.",
      "trigger_to_promote": "Any hyperscaler acquiring or launching a branded farmer-facing HMS product, or partnering on exclusive data terms with a major cooperative (DFA, LOL, Arla)."
    },
    {
      "id": "processor_verticalization",
      "name": "Processor verticalization (Nestle, Danone, FrieslandCampina, Fonterra direct-to-farm software)",
      "category": "processor",
      "relevance": "Would compress VAS's processor-layer TAM and give a non-URUS party default HMS control at the farm",
      "why_parked": "Signal in the dashboard already via MILC Group (Nestle / Land O'Lakes backed) and LIC (Fonterra-adjacent). Moving to primary-competitor status would require direct verticalization announcements. Rev 14 (Dec 1, 2026): light check — no major processor acquisition of/investment in an HMS vendor (BoviSync, Ever.Ag, Stellapps) found. Fonterra instead divested its Mainland consumer business to Lactalis (unrelated). Trigger not met.",
      "trigger_to_promote": "Any major processor announcing acquisition of or direct investment in an HMS vendor (BoviSync, Ever.Ag, Stellapps, etc.)."
    },
    {
      "id": "aas",
      "name": "Accelerated Ag Solutions",
      "category": "beef",
      "relevance": "Formerly tracked as a feedlot consulting / animal-health-protocol / data-analytics competitor upstream of Leachman's bull and heifer sales (brands: Leachman P).",
      "why_parked": "Moved out of active tracking at Rev 11 (Sep 1, 2026) after what is now seven consecutive monthly research cycles (Rev 6 through Rev 12, ~3+ months) found the listed domain acceleratedags.com failing to resolve (DNS ENOTFOUND) every time, plus a total absence of any independent footprint (no LinkedIn, no directory listing, no news coverage, no evidence of rebrand, acquisition, or shutdown) under the exact name or plausible variants. Every automated research channel available (broad web search, name-variation search, LinkedIn/registry-style search; archive.org/Wayback Machine was categorically blocked by network egress policy throughout) was exhausted with an identical negative result each cycle. This is very likely a defunct or dissolved entity, but that has not been definitively confirmed - moved here rather than deleted outright, per the dataset convention of not discarding history without a documented reason. Rev 12 (Oct 1, 2026) re-check: acceleratedags.com again fails to resolve (ENOTFOUND on A, NS, MX, and www records); broad search for the exact name and plausible variants again found zero footprint (only unrelated similarly-named entities: Accelerated Agriculture Inc. (Canada), Accelerated Growth Solutions LLC, and Accelerated Ag Technologies/PowerPollen - none a plausible match). A state business-registry lookup remains the one check not yet performed by any automated research pass (no registry API reachable from this environment) - trigger_to_promote still not met. Rev 13 (Nov 1, 2026) re-check: identical result - acceleratedags.com still fails to resolve (direct DNS attempt and broad search both repeated); one additional non-match identified and ruled out (Accelerated Genetics, Baraboo WI, accelgen.com - a distinct dairy/beef genetics cooperative, not a plausible match). The state business-registry lookup remains the one open verification step, not completed this cycle due to research-tool budget constraints rather than lack of registry access. Rev 14 (Dec 1, 2026) re-check: acceleratedags.com still fails to resolve — a direct socket-level DNS resolution attempt from this environment returned 'Name or service not known' (ENOTFOUND), consistent with every prior cycle; a separate HTTPS request to the domain was blocked at the network-egress proxy layer (a distinct, inconclusive signal, not additional evidence either way). Broad search for the exact name and plausible variants again returned zero footprint — no LinkedIn, no news, no directory listing, no rebrand evidence, and no new non-matching entities surfaced. The state business-registry lookup remains the one open verification step, still not completed (tool/budget constraints, not lack of access). This is the ninth consecutive monthly cycle (Rev 6 through Rev 14) with an identical negative result — as expected, this is not itself evidence of change. trigger_to_promote is NOT met this cycle.",
      "trigger_to_promote": "A human-performed state business-registry lookup or direct outreach confirms Accelerated Ag Solutions is still an operating entity (under this name, a rebrand, or new domain) with an active feedlot-consulting/beef-genetics-relevant business - at which point it should be reinstated to `competitors` with corrected contact/domain info."
    }
  ],
  "recommendations": {
    "urus_level": [
      {
        "id": "urgent_daisy",
        "title": "9.0 URGENT: Neutralize the Daisy + DairyComp attack surface (0 to 6 months)",
        "severity": "critical",
        "actions": [
          "Ship a native VAS copilot on DairyComp and PULSE within 6 months. v1 scope: natural-language macro generation, plain-English herd Q&A, auto-generated vet and breeding lists. Free for existing DairyComp customers.",
          "Review DairyComp terms of use and data license. Clarify whether third-party products may generate DairyComp macros or retain user prompts to train competitive foundation models.",
          "Evaluate a commercial conversation with Nexa Labs (acquisition, exclusive distribution, or integration + data license). Cheaper now than in 18 months.",
          "Treat Connecterra Copilot, Ever.Ag Everett, Forster CalfGPT, and Land O'Lakes Oz as early-warning signals. If VAS ships late, the category expectation is already set."
        ]
      },
      {
        "id": "product",
        "title": "9.1 Product: Modernize the VAS stack",
        "severity": "high",
        "actions": [
          "Launch VAS-branded AI assistant on PULSE within 6 to 12 months (not 12 to 18 as in Rev 1). Natural-language querying, predictive vet-list generation, dynamic benchmarking, closed-loop feedback learning.",
          "Complete the DairyComp cloud migration story. BoviSync, Ever.Ag, Cattlytics are winning new multi-site and mobile-first dairies.",
          "Bundle FeedWatch, Parlor Watch, PocketCowCard under a single modern UI with AI recommendations threaded through each.",
          "Ship a first-class mobile experience. PocketCowCard is dated relative to Cattlytics, Herdwatch, Afi2Go."
        ]
      },
      {
        "id": "ai_frontiers",
        "title": "9.2 AI: Own at least two of six frontier capabilities",
        "severity": "high",
        "actions": [
          "Own: the LLM / copilot layer on DairyComp and PULSE, and feed-efficiency + methane AI (competing with VikingGenetics CFIT and STgenetics EcoFeed, anchored in Alta genomic data).",
          "Partner: predictive disease indication (smaXtec, Nedap, Afimilk, Connecterra IDA) and computer vision (CattleEye, Nedap SmartSight, Cainthus, OneCup BETSY).",
          "Monitor: inline milk AI (SomaDetect, Labby, DeLaval biomodels), virtual-fencing-plus-drone convergence (Halter, Nofence, Gallagher eShepherd, GrazeMate), and emerging genomic digital-twin decision layer (SimHerd, Moonsyst, AA Co/UQ/MLA research project)."
        ]
      },
      {
        "id": "data_moat",
        "title": "9.3 Data: Turn the DairyComp install base into a moat",
        "severity": "high",
        "actions": [
          "Create an opt-in anonymized benchmarking product. Every DairyComp customer sees their KPIs against peers in their region, size, and management system.",
          "License aggregated, anonymized data to CDCB, universities, regulators (methane, antibiotic use, welfare). Strengthens brand and creates a revenue stream.",
          "Begin foundation-model training on the longitudinal DairyComp corpus. A cow-LLM trained on 20 to 40 year event logs, breeding records, treatment entries, and milk-weight histories would be genuinely differentiated."
        ]
      },
      {
        "id": "geo",
        "title": "9.4 Geography: Defend NA, win two new regions",
        "severity": "high",
        "actions": [
          "Defend North America against Ever.Ag, BoviSync, SenseHub, ABS-IDA.",
          "Win India / South Asia by building a lightweight SmartMoo competitor or acquiring a regional stack. Stellapps has had capital volatility; M&A window may exist.",
          "Win pasture-based markets (NZ, Ireland, UK, parts of AU and South America) by deeper LIC MINDA partnership or acquiring a mobile-first pasture app."
        ]
      },
      {
        "id": "ma",
        "title": "9.5 M&A: Likely targets and frenemies",
        "severity": "medium",
        "actions": [
          "Nexa Labs as defensive acquisition to retire the DairyComp LLM-interface threat.",
          "Feanix Bio as defensive acquisition or exclusive-distribution partner.",
          "Labby or SomaDetect for inline / farm-side milk AI.",
          "OneCup AI (BETSY) for computer-vision phenotyping.",
          "Herdwatch or Cattlytics for SME mobile-first app depth.",
          "Nbryo as bolt-on to PEAK / Trans Ova to preserve IVF pricing.",
          "Boviteq bolt-on for Canadian IVF footprint.",
          "SimHerd as a Northern European bolt-on to give URUS a defensible 'digital twin' decision-support layer and own the advisor narrative as the category solidifies 2025 to 2028."
        ]
      },
      {
        "id": "ecosystem",
        "title": "9.6 Ecosystem: Position PULSE as Switzerland",
        "severity": "medium",
        "actions": [
          "Publicly commit PULSE to open, documented APIs with tier-based certification. Neutralizes the closed-OEM strategies of Lely, DeLaval, GEA.",
          "Offer a PULSE-branded developer program and incentivize startups to build on VAS.",
          "Use Alta, GENEX, Trans Ova, PEAK as anchor customers to drive AI-model development: every breeding, ET, IVF event is a labeled data point few competitors can source at URUS's scale."
        ]
      }
    ],
    "by_brand": {
      "alta": [
        {
          "type": "Defensive",
          "text": "Open a commercial conversation with Feanix Bio (YC 2022) within 90 days. Acquisition, exclusive distribution, or data-license partnership are all cheaper now than after Feanix closes its next round. If not Feanix, consider AgBoost for small-to-mid cow-calf exposure."
        },
        {
          "type": "Offensive",
          "text": "Launch an Alta Methane Index and Alta Feed Efficiency Index as signature products competing with Semex Methane Index, STgenetics EcoFeed, VikingGenetics CFIT. Cross-operating-company dataset (Alta genomics + VAS phenotype + Trans Ova performance) is a natural advantage."
        },
        {
          "type": "Channel risk",
          "text": "The ABS + Connecterra IDA + Datamars relationship gives Alta's #1 global rival an AI platform Alta does not own. Consider whether Alta COW WATCH should absorb an LLM layer before ABS's IDA-Copilot combo becomes the default AI story in commercial dairy."
        }
      ],
      "genex": [
        {
          "type": "Alongside Alta",
          "text": "See Alta recommendations. GENEX competitive pressure is parallel: ABS, Semex, STgenetics, VikingGenetics, Zoetis, Neogen, Feanix."
        }
      ],
      "genetics_aus": [
        {
          "type": "Defensive (research)",
          "text": "The LIC + CRV Ambreed + AgResearch CRISPR program is a 3 to 5 year threat. Evaluate whether Genetics Australia should participate in the NZ program as a paying data partner or initiate a parallel ANZ-focused climate-tolerance consortium."
        },
        {
          "type": "Defensive (software)",
          "text": "With AgriWebb now a URUS brand, integrate Genetics Australia index data into the AgriWebb platform to turn its ~25M-animal footprint into a URUS distribution channel across ANZ."
        },
        {
          "type": "Defensive (virtual fencing)",
          "text": "Gallagher eShepherd is the default extensive-beef virtual-fencing story in ANZ, bundled through a Gallagher dealer network URUS does not control. Evaluate a Halter or Nofence partnership to give Genetics Australia producers a virtual-fence option aligned with URUS genetics."
        }
      ],
      "sccl": [
        {
          "type": "Defensive",
          "text": "ImmuCell First Defense (now a pure First Defense company post Re-Tain FDA Incomplete Letter Dec 2025) is scaling rapidly through large US integrators. SCCL should quantify Lifeline's real-world morbidity and mortality advantage in controlled calf trials and make that evidence part of every commercial renewal. Without head-to-head data, the category increasingly reads as commodity."
        },
        {
          "type": "Defensive",
          "text": "Milk Specialties Global and Land O'Lakes Animal Milk Products are bundling colostrum, milk replacer, and starter into a single nutrition program through cooperative and feed-dealer channels. SCCL's single-product focus is a strength on quality but a weakness on share-of-shelf. Evaluate milk-replacer and transition-milk product extensions or a co-marketing alliance with a neutral milk-replacer partner to match bundle economics."
        },
        {
          "type": "Offensive (cross-URUS)",
          "text": "SCCL is the only URUS asset the calf buyer sees in the first 24 hours of life. Integrate Lifeline dosing events into DairyComp 305 and VAS PULSE so every colostrum feeding is logged against the calf record and flows into later mating, genomics, and sale decisions. This is the calf equivalent of the PULSE-as-Switzerland play and gives SCCL structural pull through on every URUS herd."
        },
        {
          "type": "Offensive (international)",
          "text": "Lifeline is already shipped into 60+ countries. Pair SCCL's international footprint with Alta and Genetics Australia field teams so URUS sells the first-day-of-life product alongside the semen straw. The competitor set (Milk Specialties, Land O'Lakes, Cargill Provimi, APC) is concentrated in North America and does not have comparable co-marketing leverage across URUS's international semen channels."
        },
        {
          "type": "M&A / partnership watch",
          "text": "Watch APC Inc. (plasma-derived proteins) and any bolt-on acquisition that would give Lifeline an adjacent transition-milk or gut-health product. Any Zoetis or Boehringer Ingelheim move into colostrum-adjacent biologics is a material threat and should trigger a same-quarter SCCL competitive response."
        }
      ],
      "trans_ova": [
        {
          "type": "Defensive",
          "text": "Nbryo (~A$18M seed) claims to cut Grade 1 embryo cost from $180 to $150. Simplot SimVitro distributes nationwide through Select Sires and ABS Global IVF sells embryos at scale. With Vytelle now a URUS brand, run a combined Trans Ova / PEAK / Vytelle pricing-strategy refresh in 2026."
        },
        {
          "type": "Offensive",
          "text": "Differentiate on the AI + data layer rather than pure unit economics. A Trans Ova / PEAK digital platform showing donor-to-recipient match optimization, embryo-grade prediction from imaging, and performance tracking back through DairyComp and VAS PULSE would be difficult for Nbryo or Simplot to replicate in 24 months."
        },
        {
          "type": "M&A option",
          "text": "Nbryo at AUD $22M is within acquisition reach and would consolidate the ANZ commercial IVF market under URUS. Alternatively, Boviteq bolt-on strengthens the Canadian IVF lab footprint."
        }
      ],
      "peak": [
        {
          "type": "Alongside Trans Ova",
          "text": "See Trans Ova recommendations. PEAK faces the same Nbryo / Simplot / Vytelle / ABS IVF pressure on elite-donor multiplication."
        }
      ],
      "jetstream": [
        {
          "type": "Positioning",
          "text": "Jetstream's proprietary AI sire lineup is a natural asset to market through Breedr's verified-records marketplace and AgriWebb's producer network. Consider Jetstream as the test bed for URUS's external-channel strategy before rolling Alta and Genetics Australia into the same channels."
        }
      ],
      "leachman": [
        {
          "type": "Defensive (incumbent seedstock)",
          "text": "Gardiner Angus has higher Angus brand equity; Red Angus Association controls Red Angus EPD infrastructure; ORIgen is the dominant bull-marketing cooperative. Leachman cannot out-spend these on pure seedstock marketing; the differentiator must be the $Profit / $Ranch / $Feedlot indexes plus URUS-owned dairy-beef integration (Alta beef-on-dairy semen, Trans Ova IVF, GENEX indexes)."
        },
        {
          "type": "Offensive (software layer)",
          "text": "AgriWebb, Breedr, Performance Livestock Analytics are capturing the beef producer relationship upstream of bull purchase. Leachman should publish $Profit and $Ranch index logic as APIs that AgriWebb, Breedr, Performance Beef can consume, turning software-layer rivals into distribution partners. Beef equivalent of the PULSE-as-Switzerland play."
        },
        {
          "type": "Link with VAS",
          "text": "Lee Leachman's 'predictor of added yield grade on a beef carcass' work is the kind of cross-URUS project that would benefit from being shipped inside VAS PULSE as a beef-on-dairy decision tool. Scope a Leachman + VAS + Alta beef-on-dairy AI product for 2026 pilot."
        }
      ],
      "vas": [
        {
          "type": "See above",
          "text": "See Sections 9.0 through 9.6. VAS-specific recommendations are captured cross-cuttingly because VAS is both the software arm of URUS and the primary lens of the landscape."
        }
      ]
    }
  },
  "watchlist": [
    "Nexa Labs Daisy adoption curve on DairyComp: any published usage numbers, consultant / co-op partnerships, or integrations with PULSE-adjacent tooling. Rev 14 (Dec 1, 2026): Daisy now listed among 270 companies on the 'Dairy Farm Tech Map 4.0,' confirming market presence; still no published usage numbers, co-op partnership, or PULSE-adjacent integration found — sourcing remains mostly sponsored/promotional. Direct HMS integrations beyond export-file compatibility are described as 'planned for coming months.'",
    "RESOLVED (partially): Halter's post-$220M playbook has materialized on the geographic/product front - confirmed UK, Ireland, and South America entry; 220+ new hires (Auckland-concentrated); 1M+ collars sold; 2,000+ farmers across NZ/AU/US; and a new 'Beef Pro' product line (Jun 2026) moving beyond virtual fencing into grazing/performance management. Still open: no acquisition of a behavior-AI or LLM startup, and no DairyComp/BoviSync/Ever.Ag integration announcement yet - keep watching those two sub-signals.",
    "Feanix Bio's next funding round and any Series A / B signaling a shift from mating-service to full genomics-and-software platform. Rev 14 (Dec 1, 2026): no confirmed Series A found. Deal trackers conflict (most show a ~$3-11.6M seed round, Dec 2025; one tracker headlines a '$16M Series A led by BlackRock and Fin Capital' that appears to be a data/attribution mismatch, uncorroborated elsewhere). No evidence of a shift from mating-service to full genomics-and-software platform.",
    "RESOLVED: CattleEye is confirmed distributed globally through GEA's country sales organizations to all GEA customers (GEA does not own farms), and as of July 2026 is integrated with GEA's DairyNet for daily herd management - the broad-distribution question is settled; no separate figure on the 20+ AI/UX hires was found, so keep watching GEA's software-lab headcount specifically.",
    "RESOLVED (partially): Ever.Ag's Everett agentic-AI engine has rolled out in waves since its April 27, 2026 dairy launch - to livestock/animal-protein operations (Jun 3, 2026, including a Feedlot IQ platform) and to agribusiness (Jul 20, 2026, FieldAlytics/Merchant Ag). No major HMS acquisition has accompanied this (the AI build-out draws on the 2023 Austin Data Labs acquisition), so Ever.Ag has not yet become a full-stack rival via M&A - keep watching for that specific trigger.",
    "Datamars consolidation of Connecterra + HerdInsights into a single IDA-branded AI; this creates a global #3 behind GEA-CattleEye and Nedap SmartSight. Rev 13 (Nov 1, 2026): no confirmed single-IDA-brand consolidation found; Datamars' portfolio still lists HerdInsights and Connecterra/Ida as separate historical acquisitions (2021 and 2023 respectively).",
    "DeLaval dairy-software M&A: monitor for its own moves now that AgriWebb (owner of FarmWizard, and now part of URUS) is off the independent board. CAUTION (Rev 6): a low-quality secondary source claimed 'DeLaval completed acquisition of FarmWizard Ltd in March 2025' - this contradicts the dashboard's own Rev 4 correction that FarmWizard belongs to AgriWebb, not DeLaval, and no primary DeLaval source confirms it. Treat as likely erroneous/confused with AgriWebb's original 2018 FarmWizard acquisition; do not act on it without primary-source verification. Rev 13 (Nov 1, 2026): no M&A found; new organic context - DeLaval is rolling out \"DeLaval Plus,\" an in-house dairy-data platform built on its \"DeepBlue\" AI engine, launched in Canada Oct 2025 and expanding to the US in 2026 (its own competitive response, not M&A).",
    "Lely Horizon's rumored Horizon AI tier and any partnership with a national co-op outside Europe.",
    "Regulatory tailwinds for methane reporting in EU, California, NZ. Winners: vendors who can ship per-cow methane estimates (STgenetics, VikingGenetics, CattleEye-CDCB). Rev 13 (Nov 1, 2026): partial movement, not a resolved trigger - California's CARB issued an SB 1383 information solicitation (Jan 28, 2026) on expanding dairy/livestock methane data collection and reporting (pre-rule, comment period into spring 2026); no EU dairy-specific or NZ mandatory per-cow methane reporting regime has been finalized.",
    "Any move by Cargill, Nestle, or Danone to invest directly in an HMS platform (MILC Group is the signal). Rev 14 (Dec 1, 2026): no new direct HMS investment found from Cargill, Nestle, or Danone this cycle; MILC Group remains the only live signal.",
    "ABS Global / Genus plc earnings calls for any signal Connecterra-IDA adoption is scaling; direct competitive metric for Alta COW WATCH. Rev 13 (Nov 1, 2026): Genus FY26 results (adjusted PBT +35%, GBP60m buyback) and H1 FY26 ABS segment profit +27% (driven by its Value Acceleration Programme pricing/mix initiative) show real improvement, but no earnings commentary found names Connecterra or IDA specifically - still no direct adoption-scaling signal competitive to Alta COW WATCH.",
    "Land O'Lakes Oz: any expansion from agronomy into dairy herd or operations use cases. DISAMBIGUATED (Rev 14, Dec 1, 2026): 'Oz' is the AI digital assistant Land O'Lakes is co-developing with Microsoft (multiyear alliance announced Nov 12, 2025; runs on Azure AI Foundry, trained on Land O'Lakes' agronomic data/Crop Protection Guide). Current coverage shows Oz as an agronomy-advisory tool aimed at retail agronomists (not farmers directly), still in internal pilot/beta, not yet generally released. Land O'Lakes/Microsoft have stated intent to 'continue rolling out AI-powered solutions, including tools for... dairy production optimization,' but no concrete dairy-herd/operations product has shipped. Watch item narrows to: any Oz-branded (or successor) tool specifically addressing dairy herd/operations use cases, as distinct from agronomy advisory. [WebSearch-snippet only; recommend the dataset maintainer confirm this is the intended referent.]",
    "Precision-fermentation dairy price-parity signals and any Danone / Nestle / FrieslandCampina formal transition targets away from bovine whey. Rev 14 (Dec 1, 2026): see out_of_scope `precision_fermentation` — whey prices rising but parity estimates remain ~2027-2030; no formal transition-target announcement from Danone/Nestle/FrieslandCampina found.",
    "Hyperscaler agri-data platforms (Microsoft, Google, AWS) any direct-to-farmer HMS product or exclusive co-op data deal. Rev 14 (Dec 1, 2026): see out_of_scope `hyperscaler_agri` — no direct-to-farmer HMS product or exclusive co-op data deal found; Land O'Lakes/Microsoft 'Oz' remains an agronomy-advisory tool, not dairy-herd operations.",
    "RESOLVED (ongoing): ImmuCell's post-Re-Tain First Defense scale-up is confirmed and ahead of plan - field sales force up 50%, manufacturing capacity expanded, First Defense TTM revenue grew from ~$4.4M to ~$27.8M (period ended Sept 30, 2025), and Q1/Q2 2026 results show continued double-digit growth. ImmuCell will complete existing Re-Tain studies and then seek to license/partner it out rather than continue solo development. Keep watching for any follow-on biologic launch or licensing deal.",
    "AA Co + University of Queensland + MLA 'Digital Twin' beef breeding project: first demonstration of a genomic simulation digital twin in commercial beef breeding (AA Co Wagyu herd, polled selection). If MLA productizes this or UQ spins it out, Leachman and Trans Ova need a direct response within the same cycle. Rev 14 (Dec 1, 2026): no dated 2026 event indicating MLA productization or a UQ spin-out of this specific Digital Twin tool. All sourcing found remains the 2024 pilot. MLA's active 2026 genetics initiatives (multibreed TROPBEEF/TEMPBEEF: commercial release scheduled Nov 2027/Nov 2028; methane genomic Research Breeding Values: producer access via BREEDPLAN targeted 2027-28) are separate programs on their own timelines. No evidence Leachman or Trans Ova have needed to respond. Trigger condition not met.",
    "SimHerd adoption curve outside Northern Europe: any co-op or processor licensing SimHerd at scale creates the first commercial digital-twin decision layer URUS does not own.",
    "'Genomic digital twin' as a category: watch for Zoetis, Genus/ABS, VikingGenetics, or Semex announcing a branded digital-twin product that fuses sensor data with genomic simulation for breeding decisions. Whichever major announces first will set the category frame. Rev 14 (Dec 1, 2026): no branded 'digital twin' product launch found from Zoetis, Genus/ABS, VikingGenetics, or Semex. Closest reference is a conference-agenda teaser (a Zoetis precision-services exec discussing 'digital twins' as a topic at the Animal AgTech Innovation Summit) — not a product announcement. Zoetis's actual 2026 genomic product news is INHERIT (BRD genetic predictions) and CLARIFIDE Plus updates, neither branded as a digital twin. Category remains unclaimed.",
    "Zoetis-Neogen genomics integration: the $160M acquisition of Neogen's GeneSeek/Igenity business (announced March 2026) remains contested and delayed - Australia's ACCC Phase 2 in-depth review (referred Jul 17, 2026) now has a determination due by Nov 27, 2026 per the ACCC's own merger register, and New Zealand's Commerce Commission's ~Sept 15, 2026 target decision date (cross-submissions closed Aug 18, 2026) has now passed with no public decision found as of Oct 1, 2026 (comcom.govt.nz unreachable this cycle - status unconfirmed, not necessarily resolved); Neogen's own FY2026 10-K now targets a close \"by the end of the first half of fiscal year 2027\" (~Nov 2026) rather than calendar H2 2026. Neither regulator has issued a public ruling as of Oct 1, 2026. Monitor both decisions and for pricing/bundling changes once (if) Zoetis controls Igenity. Rev 14 (Dec 1, 2026) update: the ACCC's Nov 27, 2026 determination date passed without a public ruling; two independently-run research passes this cycle found secondary-source indications (not independently verified against accc.gov.au, which remains unreachable from this environment) that the ACCC's determination period has been extended to Jan 27, 2027, and that Zoetis has offered to divest specific Australian beef-genomics assets as a remedy (offer reportedly dated Nov 2, 2026). Neogen's Nov 4, 2026 SEC filing (per secondary summaries) correspondingly now anticipates 'regulatory review completion in early 2027,' pushed back from its prior 'end of H1 FY2027 (~Nov 2026)' guidance. No New Zealand Commerce Commission decision found either (last public step remains the Aug 2026 cross-submissions). Continue monitoring both regulators and the remedy package; treat the Jan 27, 2027 date as best-available, not certain, pending primary-source confirmation."
  ]
};
