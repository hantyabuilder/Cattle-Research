import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster88Archetype =
  | 'dual_entity_legal_perpetual_trusts_firewalls_ethics'
  | 'scaling_roadmaps_foundation_in_a_box_modular_academies'
  | 'capital_allocation_endowment_commercial_synergy_funder_pools'
  | 'open_telemetry_impact_ledgers_erp_donor_funnels_auditing'
  | 'net_positive_sroi_4400_pathways_manifesto_master_synthesis';

export interface Cluster88ConfigSpec {
  slug: string;
  archetype: Cluster88Archetype;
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

const ARCHETYPES: Record<Cluster88Archetype, Tpl> = {
  dual_entity_legal_perpetual_trusts_firewalls_ethics: {
    hypothesisLabel: 'Dual-Entity Charity + Agro-Estate Legal Architecture, Perpetual Agricultural Land Trusts, Mission-Drift Governance Firewalls, Cross-Border Philanthropic Tax Optimization, Multi-Stakeholder Scientist-Farmer-Donor-Ethicist Councils, 100-Year Institutional Longevity, Zero-Exploitation Procurement Charters, Land-Acquisition Anti-Displacement Ethics, Independent Whistleblower & Audit Committees & Intergenerational Servant-Leader Succession Hypothesis',
    sampleALabel: 'Dual-Entity Charity-Enterprise Structure / Perpetual Land Trust / Mission-Drift Firewall / Zero-Exploitation Charter / 100-Yr Succession',
    sampleBLabel: 'Zero Mission Drift 100%, Displacement 0%, Tax Drag -74%, Whistleblower Safety 100% & Century Tenure Locked',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Volunt. Sect. Q. / Stanford Soc. Innov.' },
      { key: 'struct', label: 'Legal / Trust / Ethics Architecture', type: 'text', placeholder: 'Dual-entity / Land trust / Firewall / Charter' },
      { key: 'guard', label: 'Governance & Tenure Safeguard', type: 'text', placeholder: 'Golden share / 100-yr covenant / Audit board' },
      { key: 'gain', label: 'Longevity & Integrity Δ', type: 'text', placeholder: 'Drift 0%, Tax -74%, Fair compensation 100%' },
      { key: 'gap', label: 'Foundation Threat', type: 'text', placeholder: 'Commercial capture & post-founder drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dual-Entity Charters, Perpetual Land Trusts, Advisory Councils & Succession)',
      title: 'Charter / Trust ID, Protected Area (ha), Tenure Covenant (Yrs), Governance Integrity % & Model',
      addLabel: 'Add Hybrid Foundation Legal Charter',
      columns: [
        { key: 'lgId', label: 'Trust / Charter ID', type: 'text', placeholder: 'HYB-L01', mono: true },
        { key: 'haN', label: 'Perpetual Agricultural Trust Area (ha)', type: 'number', placeholder: '2400', min: '10' },
        { key: 'yrsN', label: 'Inalienable Non-Profit Mission Lock (Years)', type: 'number', placeholder: '100', step: '5', min: '10' },
        { key: 'govPct', label: 'Firewall, Anti-Displacement & Audit Score %', type: 'number', placeholder: '99', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Legal Architecture & Ethics Safeguard', type: 'select', options: ['Dual-Entity Charity + Enterprise & Tax Compliance', 'Perpetual Agricultural Land Trusts & Anti-Displacement', 'Mission-Drift Firewalls & Ethics/Audit Committees', 'Multi-Stakeholder Councils & Servant Succession'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Mission-Drift Prevention, Cross-Border Tax Drag Drop & Ethical Supply Pass)',
      title: 'Conventional NGO Drift/Leak %, Hybrid Trust Leakage %, Fair-Pay Compliance % & Succession Ready %',
      addLabel: 'Add Governance Integrity & Continuity Audit',
      columns: [
        { key: 'gvId', label: 'Jurisdiction / Board', type: 'text', placeholder: 'BRD-01', mono: true },
        { key: 'baseVal', label: 'Unprotected Hybrid Commercial Drift & Tax Drag %', type: 'number', placeholder: '38', step: '2', min: '5' },
        { key: 'endVal', label: 'Dual-Entity Golden-Share Residual Drift/Drag %', type: 'number', placeholder: '2', step: '1', min: '0' },
        { key: 'ethOk', label: 'Zero-Exploitation Procurement & Wage Pass %', type: 'number', placeholder: '99', step: '1', min: '50', max: '100' },
        { key: 'sucOk', label: 'Intergenerational Servant-Leader Bench Ready %', type: 'number', placeholder: '94', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Inalienable Perpetual Trust Farmland (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Mission-Drift & Cross-Border Tax Leakage Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'govPct', label: 'Mean Firewall, Ethics & Audit Compliance', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'sucOk', label: 'Mean 100-Year Leadership Succession Readiness', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Non-Profit Foundation Guardians & Golden-Share Trustees', roleResponsibility: 'Holding veto rights preventing commercial agro-estates from abandoning free-milk nutrition mandates', coordinationCadence: 'Quarterly' },
      { organization: 'Multi-Stakeholder Ethicist, Farmer & Scientist Councils', roleResponsibility: 'Auditing whistleblower hotlines, fair land prices, and zero-exploitation vendor charters', coordinationCadence: 'Quarterly' },
      { organization: 'Next-Generation Servant-Leader Fellows', roleResponsibility: 'Co-shadowing legal, agronomic, and moral stewardship duties under 100-year continuity charters', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Lock Land Permanently Into Charitable Trusts So Speculators Can Never Flip Soil', description: 'Even 100 years after founders pass, soil and dairy revenues must remain dedicated to humanity.' },
      { label: 'Pay Above-Market Fair Compensation and Never Displace Existing Smallholders', description: 'Expand foundation landholdings strictly via degraded fallow parcels or voluntary farmer partnerships.' },
      { label: 'Grant Independent Whistleblower Boards Absolute Protection Over Commercial CEOs', description: 'Zero-exploitation charters fail unless workers and villagers can safely expose abuses.' },
      { label: 'Legally Separate Tax-Deductible Humanitarian Reserves From Commercial Trading Risks', description: 'Shield donor endowments from enterprise lawsuits or market shocks through strict entity firewalls.' },
    ],
  },
  scaling_roadmaps_foundation_in_a_box_modular_academies: {
    hypothesisLabel: '10-Hectare Pilot to 10,000-Hectare Regional Scaling Roadmaps, Foundation-in-a-Box Replication Kits, University On-Farm Research Partnerships, Top Agronomist-Vet-Engineer Talent Pipelines, Modular Remote Infrastructure Blueprints, Open-Science Free Patent & Blueprint Publishing, Inter-Foundation Global Germplasm Alliances, De-Risking Frontier Seaweed/Edge-AI Tech, Regional Training Academies Graduating 1,000 Farm Managers Annually & Cross-Continent Cultural Adaptation Protocols Hypothesis',
    sampleALabel: '10-ha to 10,000-ha Roadmap / Foundation-in-a-Box Kit / 1,000-Manager Academy / Open-Science Blueprint / Frontier De-Risking',
    sampleBLabel: 'Replication Time -68%, 1,000 Graduates/Yr, 100% Open Patents, Remote Build -52% Days & 6-Continent Fit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Res. Policy / Agric. Syst. / Nat. Sustain.' },
      { key: 'scale', label: 'Replication, Academy & Open-Science Kit', type: 'text', placeholder: '10k-ha roadmap / Box kit / Academy / Open IP' },
      { key: 'reach', label: 'Deployment Speed & Talent KPI', type: 'text', placeholder: 'Months to launch / Grads/yr / Patents free' },
      { key: 'gain', label: 'Scaling & Cost Δ', type: 'text', placeholder: 'Launch -68%, Build -52%, 1,000 mgrs/yr' },
      { key: 'gap', label: 'Replication Failure', type: 'text', placeholder: 'Copy-pasting rigid Western silos globally' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (10-to-10,000 ha Roadmaps, Foundation-in-a-Box Kits, Academies & Open IP)',
      title: 'Site / Kit ID, Target Scale (ha), Managers Trained (#/yr), Open Blueprints (#) & Track',
      addLabel: 'Add Scaling Kit & Regional Academy',
      columns: [
        { key: 'scId', label: 'Kit / Academy ID', type: 'text', placeholder: 'BOX-01', mono: true },
        { key: 'haN', label: 'Replicated Regenerative Ecosystem Area (ha)', type: 'number', placeholder: '10000', min: '10' },
        { key: 'mgrN', label: 'Regenerative Farm Managers Graduated (#/yr)', type: 'number', placeholder: '1000', min: '10' },
        { key: 'ipN', label: 'Open-Science Blueprints & Seeds Shared (#)', type: 'number', placeholder: '145', min: '1' },
        { key: 'kind', label: 'Replication, Talent & Open-Science Track', type: 'select', options: ['10-to-10,000 ha Scaling & Modular Remote Builds', 'Foundation-in-a-Box Kits & Cultural Localization', 'Regional Academies (1,000/yr) & Talent Pipelines', 'University On-Farm R&D, Frontier Tech & Open IP'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Site Launch Speedup, Remote Capex Drop & Cultural Localization Fit)',
      title: 'Bespoke Launch Months, Box-Kit Launch Months, Cultural Fit Score % & Frontier Adoption %',
      addLabel: 'Add Replication Speed & Localization Audit',
      columns: [
        { key: 'rpId', label: 'Region / Satellite', type: 'text', placeholder: 'REP-01', mono: true },
        { key: 'baseVal', label: 'From-Scratch Custom Estate Launch Time (Months)', type: 'number', placeholder: '34', step: '2', min: '6' },
        { key: 'endVal', label: 'Foundation-in-a-Box + Modular Build Time (Months)', type: 'number', placeholder: '10', step: '1', min: '2' },
        { key: 'cltOk', label: 'Local Cultural, Breed & Feed Adaptation Score %', type: 'number', placeholder: '96', step: '2', min: '30', max: '100' },
        { key: 'frtPct', label: 'De-Risked Seaweed/Edge-AI Pilot Scale Rate %', type: 'number', placeholder: '88', step: '2', min: '10', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'mgrN', label: 'Annual Farm Managers Graduated (Academies)', unit: '/yr', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'New Regional Foundation Site Launch Time Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cltOk', label: 'Mean Cross-Continental Cultural Adaptation', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'frtPct', label: 'Mean Frontier Tech De-Risking Graduation', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Regenerative Farm Manager Academies', roleResponsibility: 'Training 1,000 hands-on cattle, biogas, soil, & accounting managers yearly on live estates', coordinationCadence: 'Quarterly' },
      { organization: 'Partner Agricultural Universities & Open-Science Consortia', roleResponsibility: 'Conducting real-herd seaweed/Edge-AI trials and publishing every patent & CAD file CC-BY', coordinationCadence: 'Monthly' },
      { organization: 'Inter-Foundation Germplasm & Seed Alliance Nodes', roleResponsibility: 'Exchanging drought-hardy legumes, local bull genetics, and culturally localized toolkits globally', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Release All Foundation Software, Barn CADs, and Patents Free Under Open Licenses', description: 'Philanthropic science belongs to every rural village worldwide, never locked behind rent-seeking IP.' },
      { label: 'Adapt Every Box-Kit Respectfully to Local Breeds, Faiths, and Diet Traditions', description: 'Never impose rigid blueprints without co-designing alongside indigenous farmers first.' },
      { label: 'Absorb Frontier-Tech R&D Failure Risk on Foundation Farms Before Advising Villages', description: 'Never make impoverished smallholders test unproven seaweed or sensor hardware at their own peril.' },
      { label: 'Pay Academy Apprentices Living Stipends so Rural Youth Can Join Regardless of Wealth', description: 'Open world-class regenerative farm leadership to talented daughters and sons of landless herders.' },
    ],
  },
  capital_allocation_endowment_commercial_synergy_funder_pools: {
    hypothesisLabel: 'Humanitarian Aid vs. Long-Term R&D Capital Allocation, Operational Risk Management in Circular Estates, Employee Ownership & Cooperative Profit Sharing, Inflation-Proof Endowment Strategies, Commercial Premium Beef/Cheese Cross-Subsidizing Free School Milk, Regional Food-Relief Crisis Mobilization, Collaborative Biogas/Cold-Chain Funder Pools, Satellite-to-Co-Op Ownership Transitions, Perpetual-Farm Stress Testing (Drought/Epidemic/Crash) & Public-Private-Philanthropic Dairy Co-Investment Hypothesis',
    sampleALabel: 'Commercial-to-Free-Milk Synergy / Inflation-Proof Endowment / Crisis Relief Pivot / Co-Op Ownership Transition /PPP Co-Investment',
    sampleBLabel: 'Free School Milk Funded 100%, 3-Shock Stress Survival 98%, Satellite Co-Op Independence 92% & CapEx Pool x3.8',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Soc. Entrep. / World Dev. / Agric. Econ.' },
      { key: 'cap', label: 'Capital, Endowment & Co-Ownership Model', type: 'text', placeholder: 'Cross-subsidy / Endowment / Co-op handoff / Stress' },
      { key: 'resil', label: 'Financial Resilience & Equity KPI', type: 'text', placeholder: 'DSCR / Milk margin / Worker stake / Crisis days' },
      { key: 'gain', label: 'Self-Reliance & Shock Survival Δ', type: 'text', placeholder: '100% funded, Stress 98%, Co-op handoff 92%' },
      { key: 'gap', label: 'Hybrid Finance Risk', type: 'text', placeholder: 'Grant dependency & inflation eroding reserves' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Endowments, Commercial Cross-Subsidies, Funder Pools & Co-Op Transitions)',
      title: 'Portfolio / Fund ID, Commercial + Pool Capital ($M), Free Milk Funded (k L/yr), Co-Op Share % & Model',
      addLabel: 'Add Hybrid Capital & Synergy Engine',
      columns: [
        { key: 'cpId', label: 'Fund / Estate ID', type: 'text', placeholder: 'CAP-01', mono: true },
        { key: 'capM', label: 'Endowment & Collaborative CapEx Pool ($M)', type: 'number', placeholder: '18.5', step: '0.5', min: '0.5' },
        { key: 'milkK', label: 'Free School Milk Funded by Premium Sales (k L/yr)', type: 'number', placeholder: '1400', step: '50', min: '10' },
        { key: 'ownPct', label: 'Employee & Satellite Farmer Co-Op Ownership %', type: 'number', placeholder: '49', step: '2', min: '5', max: '100' },
        { key: 'kind', label: 'Hybrid Capital, Risk & Transition Track', type: 'select', options: ['Premium Beef/Cheese Funding Free School Milk & Aid', 'Inflation-Proof Endowments & 3-Shock Stress Testing', 'Collaborative Biogas Pools & PPP National Co-Invest', 'Worker Profit-Share, Crisis Hubs & Co-Op Handoffs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Donor Dependency Drop, Multi-Shock Solvency & Satellite Co-Op Independence)',
      title: 'Grant-Dependent Opex %, Post-Synergy Grant Need %, Drought-Crash Survival % & Crisis Pivot Hrs',
      addLabel: 'Add Self-Sustaining Finance & Stress Audit',
      columns: [
        { key: 'fnId', label: 'Estate / National Hub', type: 'text', placeholder: 'FIN-E01', mono: true },
        { key: 'baseVal', label: 'Year-1 Recurring Charity Grant Dependency %', type: 'number', placeholder: '92', step: '2', min: '10' },
        { key: 'endVal', label: 'Year-5 Commercial-Cross-Subsidized Grant Need %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'strOk', label: 'Triple-Shock (Drought+Epidemic+Crash) Solvency %', type: 'number', placeholder: '98', step: '1', min: '40', max: '100' },
        { key: 'relH', label: 'Regional Food-Relief Hub Mobilization Speed (Hrs)', type: 'number', placeholder: '12', step: '2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'milkK', label: 'Free School Milk Cross-Subsidized (k L/yr)', unit: 'k L', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Ongoing Donor Grant Dependency Elimination Δ' },
      { kind: 'avg', source: 'downstream', key: 'strOk', label: 'Mean Triple-Crisis Stress-Test Solvency', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'ownPct', label: 'Mean Worker & Satellite Co-Op Equity Share', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Foundation Investment & Risk-Stress Committees', roleResponsibility: 'Hedging real agricultural reserves against inflation and stress-testing drought/FMD cash buffers', coordinationCadence: 'Quarterly' },
      { organization: 'Social-Enterprise Creamery, Wagyu & Cheese Brands', roleResponsibility: 'Generating high-margin urban artisan profits explicitly earmarked for free rural school milk', coordinationCadence: 'Monthly' },
      { organization: 'Employee Guilds & Satellite Farmer Cooperatives', roleResponsibility: 'Graduating village cluster hubs from philanthropic incubation into sovereign farmer ownership', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Commercial Profit Pressure Never Dilutes Free School Milk Volumes', description: 'Treat child nutrition liters as senior fixed obligations ahead of commercial expansion bonuses.' },
      { label: 'Transition Incubated Satellite Farms Cleanly to Independent Farmer Co-Ops', description: 'Measure true philanthropic success by how fast villages thrive independently without perpetual control.' },
      { label: 'Share Surplus Estate Profits Directly With Milkers, Herders, and Mechanics', description: 'Employee ownership aligns frontline pride and animal welfare directly with estate excellence.' },
      { label: 'Maintain Untouchable Emergency Fodder & Cash Reserves for Regional Disasters', description: 'Every foundation agro-estate stands ready within 12 hours to feed displaced neighbors in crisis.' },
    ],
  },
  open_telemetry_impact_ledgers_erp_donor_funnels_auditing: {
    hypothesisLabel: 'Transparent Public Impact Ledgers (Free Milk & Carbon), Open-Source Multi-Site Agro-Estate ERP & Telemetry, Digital Search-to-Partner Donor Acquisition Funnels, Outcome-Verified Grant Proposals, Real-Time Telemetry Donor Retention Storytelling, Scientific Rigor + Human Warmth Public Communications, Regulatory Advocacy Converting Field Evidence to National Policy, Holistic Worker-Villager-Livestock Well-Being Metrics, Automated Reporting Cutting Admin Overhead Below 5% & Direct Title/Village Sponsorship Donor Portals Hypothesis',
    sampleALabel: 'Public Impact Ledger / Open Multi-Site Agro-ERP / Automated <5% Admin Reporting / Outcome-Verified Grants / Direct Title Sponsorship',
    sampleBLabel: 'Admin Overhead 3.8%, Donor Retention +62%, Grant Win Rate x2.8 & 100% Live Milk-Carbon Auditability',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Manag. Leadersh. / Comput. Electron.' },
      { key: 'sys', label: 'Ledger, ERP, Donor & Policy Tool', type: 'text', placeholder: 'Impact ledger / Open ERP / <5% pipeline / Portal' },
      { key: 'kpi', label: 'Transparency, Overhead & Advocacy KPI', type: 'text', placeholder: 'Admin % / Retention / Policy bills / Trust' },
      { key: 'gain', label: 'Efficiency & Donor Growth Δ', type: 'text', placeholder: 'Admin 3.8%, Retain +62%, Grants x2.8' },
      { key: 'gap', label: 'Non-Profit Friction', type: 'text', placeholder: '22% manual audit bloat & glossy unverified claims' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Public Ledgers, Open-Source Agro-ERP, <5% Overhead Pipelines & Donor Portals)',
      title: 'Platform / Site ID, Audited Milk/Carbon ($k), Admin Overhead %, Donor Retention + % & Track',
      addLabel: 'Add Impact Telemetry & Donor Platform',
      columns: [
        { key: 'erId', label: 'Ledger / ERP ID', type: 'text', placeholder: 'ERP-01', mono: true },
        { key: 'valK', label: 'Outcome-Verified Grants & Donor Value ($k)', type: 'number', placeholder: '3600', step: '50', min: '10' },
        { key: 'admPct', label: 'Automated Reporting Admin Overhead %', type: 'number', placeholder: '3.8', step: '0.2', min: '0.5', max: '30' },
        { key: 'retPct', label: 'Telemetry-Backed Annual Donor Retention %', type: 'number', placeholder: '89', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Telemetry, Philanthropy & Advocacy Track', type: 'select', options: ['Public Impact Ledgers & Open Multi-Site Agro-ERP', 'Outcome-Verified Grants, Donor Funnels & Portals', '<5% Automated Reporting & Holistic Well-Being KPIs', 'Telemetry Storytelling & Evidence-to-Policy Advocacy'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Administrative Overhead Slashing, Audit Verifiability & Policy Adoption)',
      title: 'Manual NGO Admin %, Automated ERP Admin %, Telemetry Verifiability % & Well-Being Score %',
      addLabel: 'Add Impact Transparency & Overhead Audit',
      columns: [
        { key: 'adId', label: 'Estate / Grant Cycle', type: 'text', placeholder: 'IMP-01', mono: true },
        { key: 'baseVal', label: 'Conventional Charity Paper Reporting Overhead %', type: 'number', placeholder: '22', step: '1', min: '5' },
        { key: 'endVal', label: 'Automated Telemetry-ERP Reporting Overhead %', type: 'number', placeholder: '3.8', step: '0.2', min: '0.5' },
        { key: 'verOk', label: 'Public Real-Time Milk & Carbon Audit Match %', type: 'number', placeholder: '99.2', step: '0.2', min: '70', max: '100' },
        { key: 'wbOk', label: 'Holistic Worker, Villager & Herd Well-Being Index %', type: 'number', placeholder: '94', step: '1', min: '40', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'valK', label: 'Outcome-Verified Philanthropic Flows ($k)', unit: 'k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Philanthropic Administrative Overhead Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'verOk', label: 'Mean Public Impact Ledger Verifiability', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'wbOk', label: 'Mean Worker–Villager–Cattle Well-Being Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Source Agro-ERP & IoT Sensor Engineering Teams', roleResponsibility: 'Streaming tamper-evident daily milk chillers, biogas meters, and pasture carbon to public ledgers', coordinationCadence: 'Monthly' },
      { organization: 'Institutional Climate/Nutrition Grant Auditors', roleResponsibility: 'Verifying outcome-linked child stunting, soil carbon, and household wealth metrics cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Agricultural Ministry & Parliamentary Policy Advisors', roleResponsibility: 'Translating multi-site foundation field telemetry into national circular dairy subsidies', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Cap Administrative Overhead Strictly Below 5% via Open Automation', description: 'Every wasted administrative dollar is stolen from school milk chillers and veterinary care.' },
      { label: 'Tell Human Impact Stories With Dignity, Consent, and Zero Poverty Pornography', description: 'Portray partner villagers as proud innovators and hosts, never helpless charity props.' },
      { label: 'Measure Worker Joy, Villager Nutrition, and Cow Welfare Together', description: 'Never optimize narrow carbon or liter targets at the expense of exhausted herders or stressed cows.' },
      { label: 'Publish Failures Honestly Alongside Wins on Public Impact Ledgers', description: 'Real scientific credibility grows when foundations disclose setbacks and fixes openly.' },
    ],
  },
  net_positive_sroi_4400_pathways_manifesto_master_synthesis: {
    hypothesisLabel: 'Circular Agro-Foundation SROI Benchmarks, Net-Positive Carbon-Water-Biodiversity-Soil Auditing, Integrated Water-Energy-Food-Waste Landholding Plans, Long-Term Degraded Landscape Transformation, Global Macroeconomic Contribution of 1,000 Circular Foundations, Comprehensive Legal-Bio-Climate-Financial Risk Matrices, Grassroots Action × Planetary Boundaries Governance, Interactive 4,400-Pathway Research Platforms, Operational-Scientific-Compassionate Synthesis & The Master Implementation Manifesto Hypothesis',
    sampleALabel: 'Net-Positive C-H2O-Bio Audit / 1,000-Foundation Macro Model / 4,400-Pathway Interactive Web Hub / Master Implementation Manifesto',
    sampleBLabel: 'Verified SROI 5.8:1, Degraded Soil SOC +2.6 tC/ha/yr, 4,400 Pathways Live & Full Planetary-Boundary Net-Positive',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nature / Science / Earth’s Future' },
      { key: 'syn', label: 'Planetary & Master Synthesis Pillar', type: 'text', placeholder: 'SROI / Net-Positive / WEFW / 4,400 Web / Manifesto' },
      { key: 'bound', label: 'Planetary & Human Threshold', type: 'text', placeholder: 'C + Water + Bio + Nutrition + Macro GDP' },
      { key: 'gain', label: 'Global Transformation Δ', type: 'text', placeholder: 'SROI 5.8:1, Soil +2.6t, 1,000 Hubs' },
      { key: 'gap', label: 'Planetary Barrier', type: 'text', placeholder: 'Fragmented silos vs. holistic circular synthesis' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Net-Positive Audits, 1,000-Hub Macro Scale, 4,400-Pathway Hub & Manifesto)',
      title: 'Synthesis / Hub ID, Scaled Foundations (#), SROI Ratio (x:1), Pathways Active (#) & Track',
      addLabel: 'Add Master Synthesis & Planetary Pillar',
      columns: [
        { key: 'msId', label: 'Master Pillar ID', type: 'text', placeholder: 'SYN-01', mono: true },
        { key: 'hubN', label: 'Global Circular Agro-Foundations Modeled (#)', type: 'number', placeholder: '1000', min: '1' },
        { key: 'sroiX', label: 'Verified Holistic SROI Multiple (x:1)', type: 'number', placeholder: '5.8', step: '0.2', min: '1' },
        { key: 'pthN', label: 'Open Research Pathways Integrated (#)', type: 'number', placeholder: '4400', min: '50' },
        { key: 'kind', label: 'Grand Synthesis & Planetary Implementation', type: 'select', options: ['Net-Positive C, Water, Biodiversity & WEFW Master Plan', 'SROI Benchmarks & 1,000-Foundation Global Macroeconomics', '4-Domain Risk Matrix & Planetary Boundaries Synergy', '4,400-Pathway Interactive Platform & Master Manifesto'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Degraded Land Healing, Planetary Boundary Net-Positive & Risk Mitigation)',
      title: 'Degraded Extractive Index, Circular Manifesto Index, Ecological Recovery % & Risk Guard %',
      addLabel: 'Add Planetary Net-Positive & Synthesis Audit',
      columns: [
        { key: 'plId', label: 'Biome / Program', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'baseVal', label: 'Conventional Extractive Cattle Ecological Debt Index', type: 'number', placeholder: '100', step: '5', min: '10' },
        { key: 'endVal', label: 'Circular Manifesto Net-Negative Footprint Residual', type: 'number', placeholder: '-18', step: '2', min: '-50' },
        { key: 'recPct', label: 'Degraded Soil, Water & Biodiversity Net-Positive %', type: 'number', placeholder: '96', step: '2', min: '20', max: '100' },
        { key: 'rskOk', label: '4-Pillar (Legal-Bio-Climate-Finance) Risk Mitigated %', type: 'number', placeholder: '95', step: '2', min: '30', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'pthN', label: 'Open Global Research Pathways Synthesized', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Net Ecological Footprint Flip to Regenerative Gain Δ' },
      { kind: 'avg', source: 'upstream', key: 'sroiX', label: 'Mean Holistic Circular Agro-Foundation SROI', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'recPct', label: 'Mean Degraded-Biome Ecological Net-Positive Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Global Circular Cattle & One Health Research Consortia', roleResponsibility: 'Maintaining 4,400+ open-access blueprints linking universities, village co-ops, & policy', coordinationCadence: 'Quarterly' },
      { organization: 'Planetary Boundaries, Climate & Biodiversity Auditors', roleResponsibility: 'Certifying net-positive carbon, groundwater recharge, & species richness across 1,000 hubs', coordinationCadence: 'Quarterly' },
      { organization: 'Grassroots Farmers, Child Nutrition Advocates & Philanthropists', roleResponsibility: 'Operationalizing compassionate circular abundance feeding families and healing living earth', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Unite Operational Excellence, Rigorous Science, and Unconditional Compassion', description: 'Efficiency without kindness exploits; kindness without rigor stalls; combine both humbly.' },
      { label: 'Never Sacrifice Planetary Boundaries or Animal Dignity for Short-Term Growth', description: 'Leave every watershed cleaner, every pasture richer, and every herd healthier than found.' },
      { label: 'Keep All 4,400 Research Pathways Open and Actionable for Global South Communities', description: 'Democratize elite agro-engineering, veterinary science, and hybrid finance freely worldwide.' },
      { label: 'Serve the Child Who Needs Clean Protein and the Soil That Sustains Us All', description: 'Anchor the entire 88-cluster architecture in healing human hunger and restoring Earth together.' },
    ],
  },
};

export function buildCluster88Config(spec: Cluster88ConfigSpec): ProjectInstrumentConfig {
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
