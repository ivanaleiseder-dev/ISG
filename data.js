/**
 * Sustainability AI Process Map — Multi-Process Data Model
 * Each process has its own set of phases with steps, AI tools, and outputs.
 */

const PROCESSES = [
  {
    id: "product",
    title: "Sustainable Product Management",
    subtitle: "From Eco-Design to Circular Operations",
    desc: "Optimize your product lifecycle for sustainability — from material selection and eco-design through manufacturing, logistics, and end-of-life circular operations.",
    icon: "product",
    color: "#5B4FC4",
    tags: ["Eco-Design", "LCA", "Circular Economy", "DPP"],
    phaseCount: 6,
    stepCount: 17,
    aiTools: ["GenAI / Impact OS", "NLP / Risk Intelligence", "IoT Analytics", "LLM Chatbot", "Predictive Analytics"],
    phases: [
      {
        id: "p_phase1", number: 1, title: "Strategic Baseline & Hotspot Identification", color: "#5B4FC4",
        steps: [
          { id: "p_p1s1", title: "Data Collection", subtitle: "Analysis of Status Quo", desc: "Collect and consolidate all relevant environmental data: energy consumption, material inputs, waste streams, transport volumes, and supplier information across the product lifecycle.", detail: ["Map all material inputs and quantities","Collect energy data per production site","Gather transport distances and modes","Compile supplier certifications and audit results","Document current waste and recycling rates"] },
          { id: "p_p1s2", title: "Life Cycle Assessment & Hotspot Identification", subtitle: "Calculate environmental footprint", desc: "Calculate the environmental footprint and pinpoint where the highest impact is (Raw Material Extraction, Manufacturing, or Use Phase).", detail: ["Define system boundaries (cradle-to-gate vs. cradle-to-grave)","Calculate carbon footprint per lifecycle phase","Identify top 3 environmental hotspots","Compare against industry benchmarks","Prioritize improvement levers by impact potential"] },
          { id: "p_p1s3", title: "Target Setting", subtitle: "Define product targets", desc: "Define Targets for the product (i.e. \"Increase the share of recycled material to 45% by 2030\").", detail: ["Set quantitative reduction targets per hotspot","Align targets with SBTi or company-level goals","Define KPIs and measurement methodology","Set milestones and review cadence","Get management sign-off on targets"] }
        ],
        ai: { label: "GenAI (Agents/Gems) / Impact OS", desc: "AI-powered data aggregation, automated LCA calculations, benchmark comparison, and target scenario modelling.", color: "#5B4FC4" }
      },
      {
        id: "p_phase2", number: 2, title: "Eco-Design & Material Innovation", color: "#2D8659",
        steps: [
          { id: "p_p2s1", title: "Material Substitution", subtitle: "Replace virgin materials", desc: "Replace virgin plastics with Post-Consumer Recycled materials or bio-based alternatives.", detail: ["Screen available recycled and bio-based alternatives","Evaluate mechanical and chemical properties","Run cost-benefit analysis vs. virgin materials","Test prototypes with substituted materials","Qualify alternative materials with suppliers"], ai: { label: "GenAI — Identifikation von Alternativmaterialien", desc: "AI identifies suitable alternative materials based on technical requirements, availability, and environmental impact.", color: "#5B4FC4" } },
          { id: "p_p2s2", title: "Design for Disassembly", subtitle: "Enable repair and recycling", desc: "Direct engineers to avoid permanent assemblies (glues) in favor of mechanical fasteners (screws) to allow for easy repair and end-of-life recycling.", detail: ["Audit current assembly methods","Redesign joints for mechanical fasteners","Create disassembly instructions for end-of-life","Minimize material mix to improve recyclability","Document design decisions for Digital Product Passport"], output: { label: "DPP", desc: "Design data feeds into the Digital Product Passport" } },
          { id: "p_p2s3", title: "Dematerialization", subtitle: "Lightweighting", desc: "Challenge the design to use less mass without compromising structural integrity (lightweighting).", detail: ["Run topology optimization and FEA simulations","Identify over-engineered components","Evaluate thin-wall or hollow-core alternatives","Test structural integrity of lighter designs","Calculate material and weight savings"] }
        ]
      },
      {
        id: "p_phase3", number: 3, title: "Sustainable Sourcing & Manufacturing", color: "#B8860B",
        steps: [
          { id: "p_p3s1", title: "Supplier Auditing", subtitle: "Sustainability Scorecard", desc: "Implement a Sustainability Scorecard for Tier 1 and Tier 2 suppliers.", detail: ["Define scoring criteria (energy, waste, labor, certifications)","Conduct self-assessment questionnaires","Perform on-site audits for critical suppliers","Rank suppliers and set improvement thresholds","Integrate scorecard into procurement decisions"], ai: { label: "NLP / Risk Intelligence AI", desc: "Automatisierte Auswertung von Lieferantenzertifikaten + Risikoanalyse", color: "#5B4FC4" } },
          { id: "p_p3s2", title: "Green Procurement", subtitle: "Shift to sustainable suppliers", desc: "Shift contracts toward suppliers using 100% renewable energy or those located closer to production sites to minimize \"Logistics Emissions.\"", detail: ["Map supplier locations vs. production sites","Evaluate energy mix of each supplier","Calculate logistics emissions per supplier","Negotiate renewable energy commitments","Set targets for local/regional sourcing ratio"] },
          { id: "p_p3s3", title: "Zero Waste Production", subtitle: "Close production loops", desc: "Audit the factory floor to ensure production scraps are fed back into the loop or recycled externally.", detail: ["Conduct waste stream audit per production line","Identify reuse opportunities for production scraps","Set up internal recycling infrastructure","Establish external recycling partnerships","Track waste-to-landfill ratio monthly"], ai: { label: "IoT Analytics", desc: "Predictive Maintenance und Ausschussminimierung durch Echtzeit-Sensordatenanalyse in der Produktion.", color: "#5B4FC4" } }
        ]
      },
      {
        id: "p_phase4", number: 4, title: "Logistics & Packaging Optimization", color: "#C4601A",
        steps: [
          { id: "p_p4s1", title: "Volume Optimization", subtitle: "Eliminate shipped air", desc: "Redesign packaging to eliminate \"shipped air,\" which increases pallet density and reduces the number of truckloads required.", detail: ["Measure current air-to-product ratio","Redesign packaging geometry for max pallet density","Test with drop and crush simulations","Calculate truckload reduction and cost savings","Pilot redesigned packaging on key routes"], output: { label: "DPP & PPWR", desc: "Packaging data feeds into DPP and PPWR compliance" } },
          { id: "p_p4s2", title: "Material Circularity", subtitle: "Reusable transit packaging", desc: "Transition from single-use plastics to reusable transit packaging.", detail: ["Assess current packaging materials and volumes","Evaluate reusable packaging systems (pooling, deposit)","Calculate breakeven for reusable vs. single-use","Pilot reusable transit packaging","Measure return rates and condition"] },
          { id: "p_p4s3", title: "Mode Shifting", subtitle: "Reduce air freight", desc: "Try to avoid air freight for high-volume lanes >> Move to sea or rail where time allows it.", detail: ["Analyze current transport mode split by lane","Identify high-volume lanes on air freight","Evaluate sea/rail alternatives","Adjust inventory buffers for longer lead times","Monitor CO₂ savings from mode shifts quarterly"] }
        ]
      },
      {
        id: "p_phase5", number: 5, title: "Closing the Loop", color: "#A13544",
        steps: [
          { id: "p_p5s1", title: "Serviceability Infrastructure", subtitle: "Extend product life", desc: "Establish a spare parts webshop and provide \"Right to Repair\" documentation to extend product life.", detail: ["Set up spare parts e-commerce platform","Create repair manuals and video guides","Train authorized repair partners","Track repair rates and most-replaced components","Feed repair data back into design improvement"], ai: { label: "LLM/GenAI", desc: "Reparaturanleitungen und Fehlerdiagnose per Chatbot für Kunden und Techniker.", color: "#5B4FC4" } },
          { id: "p_p5s2", title: "Reverse Logistics", subtitle: "Take-back programs", desc: "Develop \"Take-back\" programs. Decide whether returned products are Refurbished, Remanufactured, or Recycled.", detail: ["Design take-back program","Set up triage process for returned products","Define criteria for Refurbish vs. Remanufacture vs. Recycle","Build partnerships with specialists","Track return volumes and channel allocation"], ai: { label: "Predictive Analytics", desc: "Vorhersage von Rücksendequoten zur Optimierung der Lagerkapazitäten für Retouren.", color: "#5B4FC4" }, decision: { label: "Decision", options: [{ id: "refurbish", label: "Refurbish", color: "#E8A0A0", desc: "Sold as \"Pre-owned\"" },{ id: "remanufacture", label: "Remanufacture", color: "#B8E0B8", desc: "Parts reused" },{ id: "recycle", label: "Recycle", color: "#A8C8E8", desc: "Materials recovered" }] } }
        ]
      },
      {
        id: "p_phase6", number: 6, title: "Compliance, Certification & Communication", color: "#006494",
        steps: [
          { id: "p_p6s1", title: "Third-Party Verification", subtitle: "Obtain certifications", desc: "Obtain certifications to provide credible proof to B2B customers.", detail: ["Identify relevant certifications (ISO 14001, C2C, EU Ecolabel)","Conduct gap analysis","Implement corrective actions","Schedule third-party audit","Maintain and renew annually"], output: { label: "Certifications", desc: "Third-party certifications for B2B credibility" } },
          { id: "p_p6s2", title: "Greenwashing Prevention", subtitle: "Green Claims Directive", desc: "Review all marketing claims against the Green Claims Directive.", detail: ["Audit all current sustainability claims","Verify each claim with primary data","Remove unsubstantiated claims","Implement claim approval workflow","Train marketing team on GCD requirements"], output: { label: "Marketing & Communication", desc: "Verified claims for marketing" } },
          { id: "p_p6s3", title: "Digital Product Passport (DPP)", subtitle: "Consumer transparency", desc: "Prepare the data architecture to make sustainability data accessible to consumers via QR codes on the packaging.", detail: ["Define data fields per ESPR regulation","Build data pipeline from PLM/ERP to DPP","Design QR code → landing page interface","Test data accuracy and completeness","Pilot on first product line"], output: { label: "DPP", desc: "Digital Product Passport via QR code" } }
        ]
      }
    ]
  },
  {
    id: "supply_chain",
    title: "Sustainable Supply Chain",
    subtitle: "End-to-End Supply Chain Decarbonization",
    desc: "Map, measure, and reduce emissions across your entire supply chain — from raw material sourcing through last-mile delivery, including Scope 3 management and supplier engagement.",
    icon: "supply",
    color: "#B8860B",
    tags: ["Scope 3", "Supplier Engagement", "LkSG", "CSDDD"],
    phaseCount: 5,
    stepCount: 14,
    aiTools: ["Emissions AI", "NLP Document Analysis", "Route Optimization AI", "Supplier Risk Scoring"],
    phases: [
      {
        id: "sc_phase1", number: 1, title: "Supply Chain Mapping & Transparency", color: "#B8860B",
        steps: [
          { id: "sc_p1s1", title: "Tier Mapping", subtitle: "Map all supply chain tiers", desc: "Create a comprehensive map of Tier 1, Tier 2, and critical Tier 3 suppliers including geographical locations and material flows.", detail: ["Inventory all direct (Tier 1) suppliers","Trace critical Tier 2 and Tier 3 suppliers","Map geographical locations and risk zones","Document material flows and volumes","Identify single-source dependencies"] },
          { id: "sc_p1s2", title: "Scope 3 Baseline", subtitle: "Calculate supply chain emissions", desc: "Calculate Scope 3 emissions across all relevant categories using activity-based or spend-based methods.", detail: ["Categorize emissions per GHG Protocol Scope 3 categories","Collect primary data from key suppliers","Apply emission factors for secondary data","Calculate baseline year emissions","Identify top 5 emission hotspots in the chain"], ai: { label: "Emissions AI Engine", desc: "Automated calculation of Scope 3 emissions using hybrid data approach — combining supplier-specific data with industry averages and spend-based estimates.", color: "#B8860B" } },
          { id: "sc_p1s3", title: "Risk Assessment", subtitle: "ESG and compliance risks", desc: "Assess environmental, social, and governance risks across the supply chain including LkSG/CSDDD compliance.", detail: ["Screen suppliers against sanctions and watchlists","Assess country-level human rights risks","Evaluate environmental compliance track records","Map climate-related physical and transition risks","Prioritize suppliers by risk severity"], ai: { label: "NLP / Risk Intelligence", desc: "AI-powered document analysis of supplier self-assessments, certificates, and public records for automated risk scoring.", color: "#B8860B" } }
        ]
      },
      {
        id: "sc_phase2", number: 2, title: "Supplier Engagement & Development", color: "#2D8659",
        steps: [
          { id: "sc_p2s1", title: "Sustainability Scorecard", subtitle: "Rate and rank suppliers", desc: "Implement a multi-dimensional sustainability scorecard and integrate it into supplier selection and review processes.", detail: ["Define KPIs across E, S, and G dimensions","Weight criteria by materiality","Automate data collection via supplier portal","Set minimum thresholds for new and existing suppliers","Link scorecard performance to contract renewal"] },
          { id: "sc_p2s2", title: "Capacity Building", subtitle: "Develop supplier capabilities", desc: "Provide training, tools, and resources to help key suppliers improve their sustainability performance.", detail: ["Develop sustainability training modules","Provide emissions measurement toolkits","Offer co-investment for clean technology","Run supplier sustainability workshops","Share best practices across supplier network"] },
          { id: "sc_p2s3", title: "Contractual Integration", subtitle: "Embed sustainability in contracts", desc: "Integrate binding sustainability clauses, targets, and audit rights into supplier contracts.", detail: ["Draft sustainability code of conduct","Include emission reduction targets in contracts","Establish audit and verification rights","Define escalation and exit procedures","Require sustainability data reporting quarterly"] }
        ]
      },
      {
        id: "sc_phase3", number: 3, title: "Logistics Decarbonization", color: "#C4601A",
        steps: [
          { id: "sc_p3s1", title: "Network Optimization", subtitle: "Redesign logistics network", desc: "Optimize warehouse locations, distribution routes, and fulfilment strategies to minimize transport emissions.", detail: ["Model current network emissions footprint","Simulate alternative warehouse locations","Optimize routes for emissions vs. cost vs. time","Evaluate nearshoring opportunities","Implement hub-and-spoke vs. direct ship analysis"], ai: { label: "Route Optimization AI", desc: "AI-powered logistics network optimization considering emissions, cost, and service level trade-offs in real-time.", color: "#C4601A" } },
          { id: "sc_p3s2", title: "Fleet Transition", subtitle: "Electrify and decarbonize", desc: "Transition logistics fleet to low-emission vehicles (electric, hydrogen, biofuel) and optimize fleet utilization.", detail: ["Assess current fleet emissions profile","Plan EV transition roadmap by route type","Evaluate charging/refueling infrastructure needs","Pilot alternative fuel vehicles on select routes","Track emissions reduction per vehicle class"] },
          { id: "sc_p3s3", title: "Modal Shift & Consolidation", subtitle: "Reduce air freight, increase rail", desc: "Shift transport modes from air to sea/rail where feasible and improve load consolidation.", detail: ["Analyze mode split by lane and urgency","Identify air-to-sea/rail conversion opportunities","Implement collaborative shipping with partners","Optimize container and pallet utilization","Monitor mode shift impact on emissions and cost"] }
        ]
      },
      {
        id: "sc_phase4", number: 4, title: "Due Diligence & Compliance", color: "#A13544",
        steps: [
          { id: "sc_p4s1", title: "LkSG / CSDDD Compliance", subtitle: "Human rights due diligence", desc: "Implement human rights and environmental due diligence processes as required by LkSG and the upcoming CSDDD.", detail: ["Establish risk management system","Conduct regular risk analyses for direct and indirect suppliers","Define preventive and remedial measures","Set up grievance mechanism / whistleblower channel","File annual compliance report (BAFA for LkSG)"], ai: { label: "NLP Compliance AI", desc: "Automated monitoring of supplier compliance documents, media screening, and regulatory change tracking.", color: "#A13544" } },
          { id: "sc_p4s2", title: "Conflict Minerals & EUDR", subtitle: "Commodity-specific due diligence", desc: "Ensure compliance with conflict minerals regulation and EUDR for forest-risk commodities.", detail: ["Map commodity origins with geolocation data","Verify conflict-free mineral sourcing","Assess deforestation risk per commodity","Implement traceability systems","Submit due diligence declarations"] }
        ]
      },
      {
        id: "sc_phase5", number: 5, title: "Reporting & Continuous Improvement", color: "#006494",
        steps: [
          { id: "sc_p5s1", title: "CSRD / ESRS Reporting", subtitle: "Value chain disclosures", desc: "Report supply chain sustainability data as part of CSRD requirements, covering ESRS S2 (Workers in the Value Chain) and environmental standards.", detail: ["Compile Scope 3 data for ESRS E1","Report on value chain workforce metrics (ESRS S2)","Document due diligence processes for ESRS G1","Ensure data quality and third-party verification","Align with double materiality assessment results"] },
          { id: "sc_p5s2", title: "CDP & Benchmarking", subtitle: "External disclosure and ratings", desc: "Submit supply chain data to CDP and participate in industry benchmarks like EcoVadis.", detail: ["Complete CDP Supply Chain questionnaire","Encourage key suppliers to disclose via CDP","Participate in EcoVadis or similar benchmarks","Analyze peer performance and gaps","Set year-over-year improvement targets"] },
          { id: "sc_p5s3", title: "Continuous Improvement Loop", subtitle: "Iterate and optimize", desc: "Establish feedback loops from reporting insights back to supply chain strategy and supplier engagement.", detail: ["Review KPIs quarterly against targets","Identify underperforming suppliers for intervention","Update risk assessments based on new data","Adjust sourcing strategy based on emission trends","Share progress updates with stakeholders"] }
        ]
      }
    ]
  },
  {
    id: "esg_reporting",
    title: "ESG Reporting & Disclosure",
    subtitle: "From Data Collection to Stakeholder Communication",
    desc: "Build a robust ESG reporting process covering CSRD/ESRS compliance, EU Taxonomy alignment, and effective sustainability communication — powered by AI-driven data management.",
    icon: "reporting",
    color: "#006494",
    tags: ["CSRD", "ESRS", "EU Taxonomy", "Double Materiality"],
    phaseCount: 5,
    stepCount: 14,
    aiTools: ["Data Extraction AI", "GenAI Report Drafting", "Taxonomy Classifier", "Materiality AI"],
    phases: [
      {
        id: "esg_phase1", number: 1, title: "Governance & Materiality", color: "#006494",
        steps: [
          { id: "esg_p1s1", title: "ESG Governance Setup", subtitle: "Roles and responsibilities", desc: "Define ESG governance structure — who owns sustainability reporting, decision-making authority, and escalation paths.", detail: ["Appoint sustainability steering committee","Define board-level ESG oversight","Assign data owners per ESRS topic","Establish reporting calendar and deadlines","Set up ESG risk management integration"] },
          { id: "esg_p1s2", title: "Double Materiality Assessment", subtitle: "Impact and financial materiality", desc: "Conduct a double materiality assessment to identify which ESRS topics are material for your company.", detail: ["Map stakeholder universe and conduct engagement","Assess impact materiality (inside-out)","Assess financial materiality (outside-in)","Score and prioritize all ESRS topics","Validate results with management and auditors"], ai: { label: "Materiality AI", desc: "AI-assisted stakeholder sentiment analysis and automated benchmarking against peer companies for materiality prioritization.", color: "#006494" } },
          { id: "esg_p1s3", title: "Gap Analysis", subtitle: "ESRS readiness check", desc: "Assess current data availability and reporting capabilities against ESRS disclosure requirements.", detail: ["Map all required ESRS disclosures for material topics","Inventory existing data points and sources","Identify data gaps and quality issues","Estimate effort and cost to close each gap","Create prioritized implementation roadmap"] }
        ]
      },
      {
        id: "esg_phase2", number: 2, title: "Data Architecture & Collection", color: "#5B4FC4",
        steps: [
          { id: "esg_p2s1", title: "Data Model Design", subtitle: "ESRS-aligned data structure", desc: "Design a data model that maps all ESRS disclosure requirements to specific data points, sources, and owners.", detail: ["Create ESRS disclosure → data point mapping","Define data formats, units, and validation rules","Assign data owners and collection schedules","Design approval and quality check workflows","Select or configure ESG data management tool"] },
          { id: "esg_p2s2", title: "Automated Data Collection", subtitle: "Connect data sources", desc: "Automate data collection from ERP, HR, energy management, and other source systems to minimize manual effort.", detail: ["Connect ERP for financial and operational data","Integrate HR system for workforce metrics","Link energy management for consumption data","Set up supplier portal for value chain data","Build API connections to ESG software platform"], ai: { label: "Data Extraction AI", desc: "Automated extraction and validation of ESG data from unstructured sources (PDFs, invoices, certificates) using NLP.", color: "#5B4FC4" } },
          { id: "esg_p2s3", title: "EU Taxonomy Assessment", subtitle: "Eligibility and alignment", desc: "Classify economic activities for EU Taxonomy eligibility and assess alignment against Technical Screening Criteria.", detail: ["Map activities to NACE codes and Taxonomy activities","Assess Substantial Contribution to environmental objectives","Verify Do No Significant Harm (DNSH) criteria","Confirm Minimum Safeguards compliance","Calculate taxonomy-aligned KPIs (revenue, CapEx, OpEx)"], ai: { label: "Taxonomy Classifier AI", desc: "AI-assisted classification of economic activities and automated Technical Screening Criteria assessment.", color: "#5B4FC4" } }
        ]
      },
      {
        id: "esg_phase3", number: 3, title: "Report Preparation", color: "#2D8659",
        steps: [
          { id: "esg_p3s1", title: "ESRS Report Drafting", subtitle: "Structured sustainability report", desc: "Draft the CSRD-compliant sustainability report following ESRS structure — narrative disclosures, metrics, and targets.", detail: ["Draft strategy and governance disclosures (ESRS 2)","Prepare topic-specific disclosures (E1-E5, S1-S4, G1)","Calculate and present all required metrics","Document policies, actions, and targets per topic","Cross-reference with financial statements where required"], ai: { label: "GenAI Report Drafting", desc: "AI generates first drafts of narrative disclosures based on data inputs, company context, and ESRS templates.", color: "#2D8659" } },
          { id: "esg_p3s2", title: "Internal Review & Validation", subtitle: "Quality assurance", desc: "Run multi-level review process to ensure accuracy, consistency, and completeness before external audit.", detail: ["Data owner sign-off on all data points","Cross-functional review of narrative sections","Consistency check across all disclosures","Legal review of forward-looking statements","Management board approval"] }
        ]
      },
      {
        id: "esg_phase4", number: 4, title: "Assurance & Filing", color: "#A13544",
        steps: [
          { id: "esg_p4s1", title: "External Assurance", subtitle: "Limited or reasonable assurance", desc: "Engage external auditors for assurance of the sustainability report as required by CSRD.", detail: ["Select assurance provider (auditor or accredited body)","Provide documentation and audit trail","Support auditor walkthroughs and testing","Resolve findings and adjust disclosures","Obtain assurance opinion"] },
          { id: "esg_p4s2", title: "XBRL Tagging & Filing", subtitle: "Digital reporting format", desc: "Tag the sustainability report in ESEF/XBRL format for regulatory filing.", detail: ["Map disclosures to ESRS XBRL taxonomy","Tag all data points and narrative blocks","Validate XBRL output for technical compliance","File via regulatory platform (e.g., BaFin, AFM)","Archive final version with full audit trail"], output: { label: "CSRD Report", desc: "Filed and assured sustainability report" } }
        ]
      },
      {
        id: "esg_phase5", number: 5, title: "Communication & Impact", color: "#B8860B",
        steps: [
          { id: "esg_p5s1", title: "Stakeholder Communication", subtitle: "Tailored messaging", desc: "Translate the regulatory report into targeted communications for investors, customers, employees, and the public.", detail: ["Create executive summary for board/investors","Develop customer-facing sustainability highlights","Prepare employee communications and engagement materials","Design public sustainability website/microsite","Brief PR and communications team"] },
          { id: "esg_p5s2", title: "ESG Ratings Management", subtitle: "Optimize ratings performance", desc: "Proactively manage ESG ratings and rankings by ensuring data availability and responding to rating agency questionnaires.", detail: ["Map key ESG ratings (MSCI, Sustainalytics, ISS, CDP)","Align internal data with rating methodologies","Respond to questionnaires proactively","Track rating changes and peer comparison","Address gaps identified by rating agencies"] },
          { id: "esg_p5s3", title: "Improvement Planning", subtitle: "Next reporting cycle", desc: "Analyze lessons learned and feed insights back into strategy, targets, and data infrastructure for the next cycle.", detail: ["Debrief with all data owners and reviewers","Document process improvements needed","Update materiality assessment if needed","Adjust targets based on performance trends","Enhance data automation for next cycle"] }
        ]
      }
    ]
  },
  {
    id: "buildings",
    title: "Sustainable Buildings & Facilities",
    subtitle: "Decarbonize Real Estate & Operations",
    desc: "Optimize the environmental footprint of your building portfolio — from energy efficiency and renewable energy through green certifications and tenant engagement.",
    icon: "building",
    color: "#2D8659",
    tags: ["Energy Efficiency", "Green Building", "CRREM", "Scope 1 & 2"],
    phaseCount: 4,
    stepCount: 11,
    aiTools: ["Energy AI", "Digital Twin", "Predictive HVAC", "Carbon Accounting AI"],
    phases: [
      {
        id: "b_phase1", number: 1, title: "Portfolio Baselining", color: "#2D8659",
        steps: [
          { id: "b_p1s1", title: "Energy & Emissions Audit", subtitle: "Baseline measurement", desc: "Conduct comprehensive energy audits and calculate Scope 1 & 2 emissions for all buildings in the portfolio.", detail: ["Collect 12-month energy consumption data per building","Calculate Scope 1 emissions (gas, oil, refrigerants)","Calculate Scope 2 emissions (electricity, district heating)","Benchmark against CRREM decarbonization pathway","Identify top 10 energy-intensive buildings"] },
          { id: "b_p1s2", title: "CRREM Pathway Analysis", subtitle: "Stranding risk assessment", desc: "Assess each building against CRREM (Carbon Risk Real Estate Monitor) pathways to identify stranding risk.", detail: ["Map buildings on CRREM 1.5°C pathway","Calculate year of potential stranding per asset","Prioritize assets by stranding risk and value","Model retrofit scenarios and cost estimates","Create CapEx roadmap for portfolio decarbonization"], ai: { label: "Carbon Accounting AI", desc: "Automated emissions calculations and CRREM pathway modelling for large building portfolios.", color: "#2D8659" } },
          { id: "b_p1s3", title: "Smart Metering Setup", subtitle: "Real-time monitoring", desc: "Install IoT-based smart metering infrastructure for real-time energy and resource monitoring.", detail: ["Deploy smart electricity, gas, and water meters","Connect to building management system (BMS)","Set up real-time dashboards per building","Configure anomaly detection alerts","Establish data pipeline for automated reporting"] }
        ]
      },
      {
        id: "b_phase2", number: 2, title: "Energy Efficiency & Renewables", color: "#B8860B",
        steps: [
          { id: "b_p2s1", title: "Efficiency Retrofits", subtitle: "Reduce energy demand", desc: "Implement energy efficiency measures — insulation, LED lighting, HVAC optimization, and building envelope improvements.", detail: ["Prioritize measures by payback period","Plan insulation and window upgrades","Replace lighting with LED and smart controls","Optimize HVAC systems and controls","Implement building automation for load management"], ai: { label: "Predictive HVAC AI", desc: "AI-driven HVAC optimization using weather forecasts, occupancy patterns, and energy price signals.", color: "#B8860B" } },
          { id: "b_p2s2", title: "On-Site Renewables", subtitle: "Solar, heat pumps, storage", desc: "Install on-site renewable energy generation (solar PV, heat pumps) and battery storage where feasible.", detail: ["Assess solar PV potential per rooftop","Evaluate heat pump feasibility for heating/cooling","Size battery storage for self-consumption optimization","Calculate ROI and payback for each installation","Manage grid connection and feed-in tariff"] },
          { id: "b_p2s3", title: "Green Energy Procurement", subtitle: "100% renewable electricity", desc: "Shift electricity procurement to 100% renewable sources through PPAs, green tariffs, or renewable energy certificates.", detail: ["Assess current electricity sourcing and contracts","Evaluate PPA vs. green tariff vs. GoO options","Negotiate long-term renewable PPAs","Track and verify renewable energy claims","Report procurement in Scope 2 (market-based method)"] }
        ]
      },
      {
        id: "b_phase3", number: 3, title: "Operations & Tenant Engagement", color: "#C4601A",
        steps: [
          { id: "b_p3s1", title: "Green Lease Implementation", subtitle: "Align incentives with tenants", desc: "Implement green lease clauses to share sustainability responsibilities and data with tenants.", detail: ["Draft green lease clauses (energy sharing, fit-out standards)","Negotiate with existing and new tenants","Establish joint sustainability KPIs","Share energy data transparently","Co-invest in efficiency improvements"] },
          { id: "b_p3s2", title: "Waste & Water Management", subtitle: "Resource efficiency", desc: "Implement waste reduction, recycling programs, and water efficiency measures across the portfolio.", detail: ["Audit waste streams per building","Implement recycling and composting infrastructure","Set waste diversion targets","Install water-efficient fixtures","Monitor water consumption and set reduction targets"], ai: { label: "Digital Twin", desc: "Building digital twins for real-time resource monitoring, scenario simulation, and optimization of building operations.", color: "#C4601A" } }
        ]
      },
      {
        id: "b_phase4", number: 4, title: "Certification & Disclosure", color: "#006494",
        steps: [
          { id: "b_p4s1", title: "Green Building Certification", subtitle: "LEED, BREEAM, DGNB", desc: "Obtain green building certifications for key assets to demonstrate sustainability performance.", detail: ["Select target certification (LEED, BREEAM, DGNB)","Conduct pre-assessment against criteria","Implement required measures","Submit documentation and undergo audit","Maintain and renew certifications"], output: { label: "LEED / BREEAM / DGNB", desc: "Green building certifications for portfolio assets" } },
          { id: "b_p4s2", title: "GRESB & ESG Reporting", subtitle: "Real estate benchmarking", desc: "Report building portfolio performance to GRESB and integrate into corporate ESG reporting.", detail: ["Complete annual GRESB assessment","Track GRESB score vs. peer group","Integrate building data into corporate CSRD report","Report EU Taxonomy alignment for real estate assets","Communicate portfolio improvements to investors"] },
          { id: "b_p4s3", title: "Net-Zero Roadmap", subtitle: "Long-term decarbonization plan", desc: "Define a credible net-zero roadmap for the building portfolio with interim milestones.", detail: ["Set portfolio-level net-zero target year","Define interim milestones (2030, 2035, 2040)","Model investment requirements per milestone","Plan residual emissions offset strategy","Publish and communicate roadmap to stakeholders"], output: { label: "Net-Zero Roadmap", desc: "Published decarbonization pathway for building portfolio" } }
        ]
      }
    ]
  }
];
