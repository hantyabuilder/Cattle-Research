import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster72Archetype =
  | 'farmer_data_sovereignty_trusts_commons'
  | 'frugal_edge_offline_xai_tropical_benchmarks'
  | 'equity_digital_divide_voice_repair_ewaste'
  | 'cyber_ai_auditing_liability_antimonopoly'
  | 'dpi_mesh_dpg_charter_governance';

export interface Cluster72ConfigSpec {
  slug: string;
  archetype: Cluster72Archetype;
  gapHint: string;
  questionHint: string;
  hypothesisHint: string;
  sampleADefault: string;
  sampleBDefault: string;
}

interface Tpl {
  hypothesisLabel: string;
  sampleALabel: string;
  sampleBLabel: string;
  literatureColumns: [InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef];
  upstream: { kicker: string; title: string; addLabel: string; columns: [InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef] };
  downstream: { kicker: string; title: string; addLabel: string; columns: [InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef] };
  summaryMetrics: [MetricAggregation, MetricAggregation, MetricAggregation, MetricAggregation];
  defaultStakeholders: ProjectInstrumentConfig['defaultStakeholders'];
  defaultEthics: ProjectInstrumentConfig['defaultEthics'];
}

const ARCHETYPES: Record<Cluster72Archetype, Tpl> = {
  farmer_data_sovereignty_trusts_commons: {
    hypothesisLabel: 'Farmer Data Sovereignty Charters, Privacy-Preserving Federated Veterinary AI, Cooperative Agri-Data Trusts, Indigenous Breeding IP Commons vs. Biopiracy, Cross-Border Disease Data Rules, Fair Satellite + Farm Data Revenue Sharing, Citizen-Science Carbon Anti-Spoofing Verification, Ethical Storytelling & Photo Consent, & Multi-Stakeholder Dairy Data Cooperatives Hypothesis',
    sampleALabel: 'Farmer Data Charter / Co-Op Agri-Data Trust / Federated Vet AI / Indigenous Breeding IP Commons / Multi-Stakeholder Dairy Data Co-Op',
    sampleBLabel: '100% Consent Revocability, Raw Farm Logs Kept Local, Farmer Data Dividend Share >=50% & Zero Biopiracy Leakage',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gov. Inf. Q. / Big Data Soc.' },
      { key: 'mech', label: 'Sovereignty Mechanism', type: 'text', placeholder: 'Data trust / Federated AI / IP commons' },
      { key: 'rights', label: 'Farmer Rights Enforced', type: 'text', placeholder: 'CARE / GDPR+ / Co-op veto / Dividend' },
      { key: 'outcome', label: 'Trust & Value Δ', type: 'text', placeholder: '0 leak, >=50% rev share' },
      { key: 'gap', label: 'Power Risk', type: 'text', placeholder: 'Asymmetric SaaS EULAs' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Data Trusts, Federated AI Nodes & IP Registries)',
      title: 'Co-Op / Registry, Farms Protected, Local-Data Privacy %, Fair Share % & Model',
      addLabel: 'Add Data Sovereignty Governance',
      columns: [
        { key: 'dsId', label: 'Co-Op / Trust', type: 'text', placeholder: 'SOV-01', mono: true },
        { key: 'frmN', label: 'Farms Under Data Charter (#)', type: 'number', placeholder: '420', min: '1' },
        { key: 'locPct', label: 'Local / Federated Data Kept %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'revPct', label: 'Farmer Revenue-Share Floor %', type: 'number', placeholder: '55', step: '5', min: '0', max: '100' },
        { key: 'kind', label: 'Data Governance Track', type: 'select', options: ['Farmer Data Charters & Co-Op Data Trusts', 'Federated Veterinary & Cross-Border AI', 'Indigenous Breeding IP Commons & Consent', 'Carbon Anti-Spoofing & Revenue Sharing'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Exploitation Blocks, Model Accuracy & Spoof Rejection)',
      title: 'Predatory EULA Clauses, Charter Compliance, Consent Clarity % & Cross-Site F1 %',
      addLabel: 'Add Governance Audit',
      columns: [
        { key: 'gaId', label: 'Audit / Region', type: 'text', placeholder: 'AUD-Q3', mono: true },
        { key: 'baseVal', label: 'Unprotected SaaS Lock Clauses (#)', type: 'number', placeholder: '14', step: '1', min: '1' },
        { key: 'endVal', label: 'Sovereign Charter Violations (#)', type: 'number', placeholder: '0', step: '1', min: '0' },
        { key: 'cnsPct', label: 'Informed Farmer Consent Clarity %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
        { key: 'fedF1', label: 'Federated AI Diagnostic F1 %', type: 'number', placeholder: '91', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Smallholder Farms Under Data Charter', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'locPct', label: 'Mean Raw Data Kept Local', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Exploitative Data Lock-In Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'revPct', label: 'Mean Farmer AI Value-Share Floor', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative Agri-Data Trust Boards', roleResponsibility: 'Holding legal fiduciary veto over external licensing of village milk, feed, & breed logs', coordinationCadence: 'Quarterly' },
      { organization: 'Federated Privacy & Veterinary AI Labs', roleResponsibility: 'Training outbreak detectors locally on co-op servers sharing only encrypted weight gradients', coordinationCadence: 'Monthly' },
      { organization: 'Indigenous Genetic Commons & CARE Advocates', roleResponsibility: 'Recording oral photo/breeding consent and defending local Zebu genetics from patents', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Farmers Own & Export Raw Farm Logs Anytime', description: 'Ban locked proprietary formats; enforce 1-click JSON/CSV portability and deletion.' },
      { label: 'Keep Disease & Photo Data Consent Explicit and Revocable', description: 'Explain in local voice audio exactly who sees farm images and allow painless opt-out.' },
      { label: 'Share Commercial Climate/Carbon Training Value Back', description: 'Return >=50% net licensing value to village cooperatives whose ground truth trained models.' },
      { label: 'Protect Indigenous Herd Knowledge Under Defensive Commons', description: 'Timestamp ancestral breed traits publicly so biotech firms cannot patent village genetics.' },
    ],
  },
  frugal_edge_offline_xai_tropical_benchmarks: {
    hypothesisLabel: 'Western Livestock AI Bias on Tropical Breeds, Explainable AI (XAI) Vet Interfaces, Cloud AI vs. Frugal Edge-AI Energy/Water Footprint, Human-in-the-Loop Health Alert Safeguards, Offline-First Zero-Signal Sync, Standardized Tropical Cattle Metadata Schemas, Ethical AI Selective Breeding Diversity & Open-Source Tropical CV Benchmarks Hypothesis',
    sampleALabel: 'Tropical Breed Bias Fix / Edge-AI Offline App / Explainable XAI Vet Triage / Zero-Signal CRDT Sync / Open Tropical CV Suite',
    sampleBLabel: 'Tropical Breed Accuracy +26% (93% F1), Edge Energy -89%, Zero-Signal Sync 100% & Inbreeding Risk Flagged Early',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric. / Patterns' },
      { key: 'model', label: 'Frugal / XAI Architecture', type: 'text', placeholder: 'Quantized Edge / SHAP / CRDT offline' },
      { key: 'target', label: 'Tropical Adaptation', type: 'text', placeholder: 'Zebu/Bali BCS / LSD / Inbreeding' },
      { key: 'gain', label: 'Bias & Energy Δ', type: 'text', placeholder: '+26% F1, -89% kWh' },
      { key: 'gap', label: 'Failure Mode', type: 'text', placeholder: 'Holstein-only training bias' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tropical AI Fine-Tuning, Edge-AI & Offline Sync)',
      title: 'Dataset / App, Tropical Breeds Included, Edge Power Cut %, Offline Match % & Focus',
      addLabel: 'Add Tropical AI Benchmark',
      columns: [
        { key: 'aiId', label: 'Model / Benchmark', type: 'text', placeholder: 'EDG-01', mono: true },
        { key: 'imgN', label: 'Curated Tropical Images / Records (#)', type: 'number', placeholder: '18500', min: '100' },
        { key: 'pwrCut', label: 'Edge vs. Cloud Energy & Water Cut %', type: 'number', placeholder: '89', step: '2', min: '0', max: '99' },
        { key: 'offPct', label: 'Zero-Signal Offline Reliability %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'kind', label: 'Frugal Technical Pillar', type: 'select', options: ['Western AI Debiasing & Open Tropical CV', 'Frugal Edge-AI Energy & Offline-First Sync', 'Explainable XAI & Human-in-the-Loop Guard', 'Metadata Schemas & Diversity-Safe Breeding'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Breed Bias Closure, Vet XAI Trust & Diversity Guard)',
      title: 'Western-Model Error %, Tropicalized Error %, Vet XAI Trust % & Ne Diversity Safe %',
      addLabel: 'Add AI Accuracy Audit',
      columns: [
        { key: 'baId', label: 'Breed / Task', type: 'text', placeholder: 'ZEB-BCS', mono: true },
        { key: 'baseVal', label: 'Untuned Western Model Error %', type: 'number', placeholder: '33', step: '1', min: '1' },
        { key: 'endVal', label: 'Tropical-Benchmarked Error %', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'xaiPct', label: 'Vet & Farmer XAI Explanation Trust %', type: 'number', placeholder: '92', step: '2', min: '0', max: '100' },
        { key: 'divOk', label: 'Breeding Genetic Diversity Preserved %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'imgN', label: 'Open Tropical Benchmark Samples', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Western Breed-Bias Error Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'pwrCut', label: 'Mean Edge-AI Energy & Water Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'xaiPct', label: 'Mean Vet & Farmer XAI Trust Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Tropical Veterinary AI & Edge-ML Engineers', roleResponsibility: 'Quantizing lightweight mobile vision & audio models under 25 MB for offline Android phones', coordinationCadence: 'Monthly' },
      { organization: 'Open Metadata & Tropical Livestock Consortia', roleResponsibility: 'Curating annotated Bali, Ongole, & Zebu benchmarks under unified FAIR metadata', coordinationCadence: 'Quarterly' },
      { organization: 'Human-Centered Vet Clinicians & Geneticists', roleResponsibility: 'Designing confidence-interval warnings & sire genetic-diversity guardrails in UI', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Audit Every Model on Local Breeds Before Deployment', description: 'Refuse shipping Holstein-trained BCS or mastitis tools uncalibrated for humped Zebu cattle.' },
      { label: 'Keep Clinical Triage Strictly Human-in-the-Loop', description: 'Never automate culling or antibiotic prescriptions; surface clear evidence for vets to decide.' },
      { label: 'Optimize for Frugal Offline Phones Over GPU Farms', description: 'Design quantized tiny models respecting village dead-zones and planetary energy limits.' },
      { label: 'Prevent AI Sire Picks from Collapsing Herd Gene Pools', description: 'Hard-code effective population size (Ne) diversity caps inside breeding recommenders.' },
    ],
  },
  equity_digital_divide_voice_repair_ewaste: {
    hypothesisLabel: 'Non-Smartphone Digital-Divide Subsidy Equity, Multilingual Open Voice Datasets, Participatory Farmer Tech Assessment Boards, Open-Hardware Right to Repair, Rural Youth Digital-Rights Curricula, Frugal Repairable Low E-Waste Sensors, Pastoral Cultural Alignment of Tools, Low-Bandwidth SMS/USSD Fallbacks, Psychological Autonomy vs. Gamification & Analog Manual Backups During Outages Hypothesis',
    sampleALabel: 'Non-Smartphone SMS/USSD Parity / Multilingual Dialect Voice AI / Right-to-Repair Open Sensors / Farmer Tech Board / Analog Fallback Drills',
    sampleBLabel: 'Zero Non-Smartphone Exclusion, Local-Dialect WER <=9%, Sensor Repair Lifespan ×2.8 & 100% Outage Continuity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Inf. Technol. Dev. / CHI' },
      { key: 'focus', label: 'Inclusion / Repair Design', type: 'text', placeholder: 'USSD / Voice / Right-to-Repair / Analog' },
      { key: 'user', label: 'Excluded Group Safeguarded', type: 'text', placeholder: 'Feature-phone elders / Dialects / Pastoralists' },
      { key: 'metric', label: 'Access & Lifespan Δ', type: 'text', placeholder: '0% excluded, ×2.8 sensor life' },
      { key: 'gap', label: 'Design Trap', type: 'text', placeholder: 'Glued disposable IoT pods' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Voice Dialects, USSD Fallbacks, Right-to-Repair & Paper Backups)',
      title: 'Village / Tool, Non-Smartphone & Dialect Users, Repairability Score % & Pillar',
      addLabel: 'Add Inclusion & Repair System',
      columns: [
        { key: 'eqId', label: 'System / Belt', type: 'text', placeholder: 'EQT-01', mono: true },
        { key: 'usrN', label: 'Non-Smartphone & Dialect Farmers (#)', type: 'number', placeholder: '680', min: '1' },
        { key: 'ussdOk', label: 'USSD / Voice / Paper Parity %', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
        { key: 'repSc', label: 'Modular Repair & E-Waste Cut %', type: 'number', placeholder: '84', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Digital Equity & Repair Focus', type: 'select', options: ['Non-Smartphone Subsidy Parity & SMS/USSD', 'Open Multilingual Voice Datasets & Cultural Fit', 'Right-to-Repair Hardware & Low E-Waste Sensors', 'Tech Boards, Data Literacy & Analog Backups'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Subsidy Exclusion Drop, Voice Error & Autonomy Protection)',
      title: 'App-Only Exclusion %, USSD-Parity Exclusion %, Dialect Voice Acc % & Outage Continuity %',
      addLabel: 'Add Equity & Resilience Audit',
      columns: [
        { key: 'erId', label: 'District / Test', type: 'text', placeholder: 'DIV-S1', mono: true },
        { key: 'baseVal', label: 'Smartphone-Only Excluded Farmers %', type: 'number', placeholder: '46', step: '2', min: '1' },
        { key: 'endVal', label: 'Dual USSD + Paper Excluded %', type: 'number', placeholder: '2', step: '1', min: '0' },
        { key: 'vocAcc', label: 'Regional Voice Recognition Acc %', type: 'number', placeholder: '91', step: '1', min: '40', max: '100' },
        { key: 'anaOk', label: '72-Hr Blackout Analog Operations %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'usrN', label: 'Feature-Phone & Dialect Farmers Included', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Digital Subsidy Exclusion Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'repSc', label: 'Mean Modular Repair & E-Waste Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'anaOk', label: 'Mean Outage Analog Resilience', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Farmer Participatory Technology Boards', roleResponsibility: 'Vetoing manipulative gamification nudges and testing pastoral cultural tool alignment', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Speech Linguists & Rural Youth Trainers', roleResponsibility: 'Co-recording open rural dialect voice datasets and teaching digital-rights classes', coordinationCadence: 'Monthly' },
      { organization: 'Right-to-Repair Village Electronics Mechanics', roleResponsibility: 'Servicing screw-open sensors, replaceable AA/LiFePO4 cells, & milking PCBs locally', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Mandate Dual SMS/USSD & Paper Access for Every State Subsidy', description: 'Never cut off elders or feature-phone herders when digitizing vaccine or feed vouchers.' },
      { label: 'Ban Glued Sealed Sensors & Proprietary Screw Heads', description: 'Require socketed probes, open schematics, and spare parts so villages fix tools cheaply.' },
      { label: 'Avoid Stressful Exploitative Gamification Badges', description: 'Respect pastoralists’ ecological judgment rather than turning farm care into anxious streaks.' },
      { label: 'Drill Co-Op Clerks Annually on Analog Ledgers', description: 'Keep stamped paper milk cards and manual scales ready if towers or servers fail.' },
    ],
  },
  cyber_ai_auditing_liability_antimonopoly: {
    hypothesisLabel: 'AI Rural Microfinance Credit Governance, Dairy Co-Op ERP Cybersecurity & Ransomware Resilience, Algorithmic Auditing of Livestock Insurance Claims, Labor Impact of Automated Milking/Feeding, IoT Vendor Lock-In Interoperability, AI Deepfake Market/Outbreak Panics, Algorithmic Fairness in Supply Routing & Milk Grading, AI Vet Triage Legal Liability, Anti-Monopoly Marketplace Guards, Open Pricing Breaking Middleman Cartels & Local University AI Audits Hypothesis',
    sampleALabel: 'Co-Op ERP Ransomware Shield / Insurance Bias Audit / Vet AI Liability Rules / Anti-Monopoly Open Marketplace / University Local AI Audit',
    sampleBLabel: 'ERP Recovery <2 hr, Credit/Claim Demographic Bias 0%, Farmer Price Share +16% & Vendor Lock-In Eliminated',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., AI Soc. / Comput. Law Secur.' },
      { key: 'risk', label: 'Algorithmic / Cyber / Market Risk', type: 'text', placeholder: 'Ransomware / Credit bias / Liability / Cartel' },
      { key: 'control', label: 'Audit / Legal Safeguard', type: 'text', placeholder: 'Offline backup / SHAP audit / Open price API' },
      { key: 'impact', label: 'Fairness & Resilience Δ', type: 'text', placeholder: '0% bias, <2h recovery, +16% price' },
      { key: 'gap', label: 'Regulatory Void', type: 'text', placeholder: 'Black-box triage accountability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cybersecurity, Algorithmic Audits, Liability & Open Pricing)',
      title: 'Co-Op / Platform, Systems Audited, Fairness/Lockout Pass %, Recovery (hr) & Pillar',
      addLabel: 'Add Risk & Fairness Safeguard',
      columns: [
        { key: 'cyId', label: 'Co-Op / Market', type: 'text', placeholder: 'AUD-01', mono: true },
        { key: 'sysN', label: 'Co-Op ERPs / AI Tools Audited (#)', type: 'number', placeholder: '28', min: '1' },
        { key: 'frnPct', label: 'Demographic Fairness & Open-API Pass %', type: 'number', placeholder: '94', step: '2', min: '0', max: '100' },
        { key: 'recHr', label: 'Ransomware Air-Gapped Recovery (hr)', type: 'number', placeholder: '1.8', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'AI Accountability Track', type: 'select', options: ['Co-Op ERP Cyber Resilience & Deepfake Defense', 'Credit, Insurance & Milk-Grading Bias Audits', 'Vet AI Liability, IoT Interop & Labor Impact', 'Anti-Monopoly Apps, Open Pricing & Uni Audits'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Bias & Deepfake Mitigation, Price Transparency & Lock-In)',
      title: 'Opaque Bias / Cartel Spread %, Audited Spread %, Farmer Payout Lift % & Uni Verification %',
      addLabel: 'Add Accountability Metric',
      columns: [
        { key: 'amId', label: 'Market / Tool', type: 'text', placeholder: 'MKT-26', mono: true },
        { key: 'baseVal', label: 'Pre-Audit Credit/Grading/Cartel Gap %', type: 'number', placeholder: '24', step: '1', min: '1' },
        { key: 'endVal', label: 'Post-Audit Unfair Variance %', type: 'number', placeholder: '2', step: '1', min: '0' },
        { key: 'prcUp', label: 'Farmer Net Gate-Price Gain (+%)', type: 'number', placeholder: '16', step: '1', min: '0' },
        { key: 'uniOk', label: 'Local University Independent Audit %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sysN', label: 'Co-Op ERPs & Livestock AI Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Algorithmic Bias & Price Opacity Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'recHr', label: 'Mean Ransomware Backup Recovery', unit: ' hr', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'prcUp', label: 'Mean Open-Pricing Farmer Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Public University AI Audit Labs', roleResponsibility: 'Independently testing vendor mastitis, credit, & grading models for gender/breed bias', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Op Cybersecurity & Backup Stewards', roleResponsibility: 'Running immutable 3-2-1 offline backups and deepfake outbreak verification hotlines', coordinationCadence: 'Monthly' },
      { organization: 'Agricultural Competition & Vet Liability Regulators', roleResponsibility: 'Enforcing open IoT MQTT/ISO protocols, marketplace data portability, & clear triage fault rules', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Assign Clear Legal Accountability to Commercial AI Vendors', description: 'Never blame smallholder farmers when bad vendor AI veterinary triage misdiagnoses herds.' },
      { label: 'Enforce Open Milk-Lab & IoT Hardware Interfaces', description: 'Stop barn-equipment makers from blocking third-party repairs or trapping milk data.' },
      { label: 'Require Immutable Offline Co-Op Payroll Backups', description: 'Protect rural milk-payout ledgers cleanly so ransomware never delays weekly family cash.' },
      { label: 'Expose Automated Loan & Insurance Rejections Plainly', description: 'Guarantee human appeal panels and plain reasons whenever rural credit AI says no.' },
    ],
  },
  dpi_mesh_dpg_charter_governance: {
    hypothesisLabel: 'Open-Source Digital Public Goods (DPGs) for National Livestock Registries, Regulatory Frameworks for Livestock Gene-Editing & SynBio Patents, Continuous Biometric Surveillance Ethics, Foundations Funding Open Livestock AI Infra, Open-Source Policy Regulation Sandboxes, Long-Term Open Agritech Archiving, State Open-Source Procurement Mandates, Global South Smallholder AI Ethics, DPI × National Cattle Traceability, Community LoRaWAN & Mesh Wi-Fi, Autonomous Regenerative Ranches Under Universal Basic Services & Master Digital Sovereignty Charter Hypothesis',
    sampleALabel: 'Open-Source DPG Herd Registry / State Open-Source Procurement / Policy AI Sandbox / Community LoRaWAN Mesh / Master Digital Charter',
    sampleBLabel: '100% Public-Code DPG Portability, Village Connectivity Cost -78%, 10-Yr Code Survival 100% & Full Farmer Governance Control',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Digit. Gov. Res. Pract. / Nat. Food' },
      { key: 'infra', label: 'Public-Interest Digital Layer', type: 'text', placeholder: 'DPG Registry / DPI / LoRaWAN / Open Mandate' },
      { key: 'policy', label: 'Ethics & Charter Rule', type: 'text', placeholder: 'Global South ethics / Gene patent / Archive' },
      { key: 'impact', label: 'Sovereignty & Cost Δ', type: 'text', placeholder: '0 lock-in, -78% net cost' },
      { key: 'gap', label: 'Continuity Risk', type: 'text', placeholder: 'Post-grant repo abandonment' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (DPG Registries, DPI Links, Mesh Networks & Sandboxes)',
      title: 'Jurisdiction / Hub, Nodes/Herds on DPG, Open-License %, Net Cost Cut % & Layer',
      addLabel: 'Add Digital Public Infrastructure',
      columns: [
        { key: 'dpId', label: 'State / Mesh Hub', type: 'text', placeholder: 'DPG-01', mono: true },
        { key: 'hrdN', label: 'Farms on Open DPG & Mesh (#)', type: 'number', placeholder: '1250', min: '1' },
        { key: 'ossPct', label: 'Open-Source & DPI Standards %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'cstCut', label: 'Connectivity & SaaS Cost Cut %', type: 'number', placeholder: '78', step: '2', min: '0', max: '99' },
        { key: 'kind', label: 'Public Digital Architecture', type: 'select', options: ['Open DPG Registries & DPI Cattle Traceability', 'Community LoRaWAN & Mesh Wi-Fi Villages', 'Open Procurement, Sandboxes & Long Archiving', 'Global South Ethics, UBS & Master Charter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Vendor Independence, Archive Endurance & Welfare Balance)',
      title: 'Proprietary Fee / Risk, Public-Commons Rate, 10-Yr Code Uptime % & Welfare Dignity %',
      addLabel: 'Add Public-Interest Audit',
      columns: [
        { key: 'piId', label: 'Program / Year', type: 'text', placeholder: 'DPI-26', mono: true },
        { key: 'baseVal', label: 'Proprietary License Spend ($/farm/y)', type: 'number', placeholder: '48', step: '2', min: '1' },
        { key: 'endVal', label: 'Stewarded DPG Commons Cost ($/farm/y)', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'arcPct', label: 'Stewarded Long-Term Repo Endurance %', type: 'number', placeholder: '98', step: '2', min: '0', max: '100' },
        { key: 'ethOk', label: 'Global South & Biometric Ethics Pass %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Farms on Public-Interest Digital Rails', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Per-Farm Proprietary Software Fee Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'cstCut', label: 'Mean Village Mesh & SaaS Cost Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'ethOk', label: 'Mean Global South AI Ethics Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Digital Public Goods & Ministry Traceability Teams', roleResponsibility: 'Deploying interoperable open-source cattle ID linked safely to farmer payment DPIs', coordinationCadence: 'Quarterly' },
      { organization: 'Village LoRaWAN & Mesh Wi-Fi Co-Ops', roleResponsibility: 'Operating solar hillside mesh relays bringing cheap connectivity to pastoralist barns', coordinationCadence: 'Monthly' },
      { organization: 'Philanthropic Maintainer Funds & Bioethics Panels', roleResponsibility: 'Endowing multi-year agritech maintainers and auditing gene-editing & UBS equity', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Require Open-Source Licenses on Publicly Funded Agritech', description: 'Ensure taxpayer and philanthropic farm tools stay public digital commons, never enclosures.' },
      { label: 'Reject Invasive 24/7 Biometric Factory Surveillance Loops', description: 'Use sensors strictly for cow and farmer wellbeing rather than algorithmic sweatshop policing.' },
      { label: 'Fund Software Maintainers Beyond Pilot Launch Grants', description: 'Budget 10-year university or co-op foundation stewardship so open tools never rot.' },
      { label: 'Anchor Autonomous Tech Inside Universal Basic Services', description: 'Ensure automation dividends enrich rural communities rather than displacing livelihoods.' },
    ],
  },
};

export function buildCluster72Config(spec: Cluster72ConfigSpec): ProjectInstrumentConfig {
  const tpl = ARCHETYPES[spec.archetype];
  return {
    slug: spec.slug,
    problemLabels: {
      gapPlaceholder: spec.gapHint,
      questionPlaceholder: spec.questionHint,
      hypothesisLabel: tpl.hypothesisLabel,
      hypothesisPlaceholder: spec.hypothesisHint,
      sampleALabel: tpl.sampleALabel,
      sampleADefault: spec.sampleADefault,
      sampleBLabel: tpl.sampleBLabel,
      sampleBDefault: spec.sampleBDefault,
    },
    literatureColumns: tpl.literatureColumns,
    upstream: tpl.upstream,
    downstream: tpl.downstream,
    summaryMetrics: tpl.summaryMetrics,
    defaultStakeholders: tpl.defaultStakeholders,
    defaultEthics: tpl.defaultEthics,
  };
}
