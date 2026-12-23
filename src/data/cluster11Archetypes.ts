import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster11Archetype =
  | 'macro_trade_balance'
  | 'fiscal_policy_incentive'
  | 'price_market_regulation'
  | 'climate_traceability_law'
  | 'national_governance_blueprint';

export interface Cluster11ConfigSpec {
  slug: string;
  archetype: Cluster11Archetype;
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

const ARCHETYPES: Record<Cluster11Archetype, Tpl> = {
  macro_trade_balance: {
    hypothesisLabel: 'Macroeconomic & Trade Impact Hypothesis',
    sampleALabel: 'Country / Trade Corridor / Macro Model Criteria',
    sampleBLabel: 'FX, GDP, Elasticity & Welfare Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / FAO' },
      { key: 'region', label: 'Economy / Bloc', type: 'text', placeholder: 'e.g., ASEAN / Mercosur' },
      { key: 'model', label: 'Model Type', type: 'text', placeholder: 'CGE / VAR / Panel' },
      { key: 'finding', label: 'Key Trade / GDP Δ', type: 'text', placeholder: '-$1.2B FX, 1.8× mult' },
      { key: 'gap', label: 'Policy Gap', type: 'text', placeholder: 'Feed-import offset' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Trade & Shocks)',
      title: 'Scenario Volume, Tariff, FX & Cost-Shock Log',
      addLabel: 'Add Scenario',
      columns: [
        { key: 'scenId', label: 'Scenario ID', type: 'text', placeholder: 'MAC-01', mono: true },
        { key: 'volKt', label: 'Trade Vol (kt/yr)', type: 'number', placeholder: '180', min: '0' },
        { key: 'fxUsdM', label: 'FX / Flow ($M)', type: 'number', placeholder: '420', step: '5' },
        { key: 'shockPct', label: 'Price / FX Δ (%)', type: 'number', placeholder: '12', step: '0.5' },
        { key: 'horizon', label: 'Horizon', type: 'select', options: ['Short (1–2y)', 'Mid (3–5y)', 'Long (10y+)', 'Stress Test'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Macro Outcomes)',
      title: 'CPI, Trade Balance, Jobs & GDP Multiplier Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'indId', label: 'Indicator / Yr', type: 'text', placeholder: 'Y2030', mono: true },
        { key: 'baseVal', label: 'Baseline Value', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'polVal', label: 'Policy Outcome', type: 'number', placeholder: '78', step: '0.5', min: '0' },
        { key: 'gdpMult', label: 'Multiplier (×)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
        { key: 'cpiPct', label: 'CPI / Price Δ %', type: 'number', placeholder: '1.4', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'fxUsdM', label: 'Total Modeled Flow', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'shockPct', label: 'Mean Shock / Δ', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'polVal', label: 'Deficit / Exposure Δ' },
      { kind: 'avg', source: 'downstream', key: 'gdpMult', label: 'Mean GDP Multiplier', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Ministry of Finance & Trade', roleResponsibility: 'Tariff schedules, FX balance modeling, and WTO notification', coordinationCadence: 'Quarterly' },
      { organization: 'National Statistical Bureau', roleResponsibility: 'Household consumption panels, CPI weights, and trade customs data', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder & Processor Alliances', roleResponsibility: 'Ground-truthing supply response and rural wage impacts', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Low-Income Consumer Safeguard', description: 'Trade barriers benchmarked against stunting and protein-CPI thresholds.' },
      { label: 'Transparent Data Sources', description: 'All macro elasticity parameters cite auditable public series.' },
      { label: 'Smallholder Impact Equity', description: 'Import substitution benefits tracked for 1–5 head farms, not only conglomerates.' },
      { label: 'WTO & Regional Fairness', description: 'Safeguards follow evidence-based injury tests rather than arbitrary bans.' },
    ],
  },
  fiscal_policy_incentive: {
    hypothesisLabel: 'Fiscal Efficiency & Public Return Hypothesis',
    sampleALabel: 'Budget Program / Subsidy / Bond / Credit Criteria',
    sampleBLabel: 'BCR, Leakage, NPL & Crowding-In Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / IMF' },
      { key: 'region', label: 'Jurisdiction', type: 'text', placeholder: 'e.g., India / Indonesia' },
      { key: 'tool', label: 'Fiscal Tool', type: 'text', placeholder: 'Grant / Credit / Tax' },
      { key: 'roi', label: 'BCR / NPL / Outcome', type: 'text', placeholder: '2.4× BCR, 4.1% NPL' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Leakage / post-exit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fiscal Allocation)',
      title: 'Budget Envelope, Unit Subsidy, Reach & Leakage Log',
      addLabel: 'Add Budget Line',
      columns: [
        { key: 'progId', label: 'Program ID', type: 'text', placeholder: 'FIS-01', mono: true },
        { key: 'budgetM', label: 'Budget ($M)', type: 'number', placeholder: '45', step: '0.5', min: '0' },
        { key: 'farmsK', label: 'Reach (k farms)', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'leakPct', label: 'Leakage / NPL %', type: 'number', placeholder: '6.5', step: '0.5', min: '0', max: '100' },
        { key: 'type', label: 'Mechanism', type: 'select', options: ['Infra Grant', 'Credit / Bond', 'Tax Credit', 'Cash + Asset'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Return & Leverage)',
      title: 'Baseline vs. Reform Output, BCR & Private Leverage Log',
      addLabel: 'Add Audit Row',
      columns: [
        { key: 'audId', label: 'Audit / Cohort', type: 'text', placeholder: 'AUD-01', mono: true },
        { key: 'baseVal', label: 'Status Quo Cost/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'refVal', label: 'Reform Cost/Loss', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'bcr', label: 'Fiscal BCR (×)', type: 'number', placeholder: '2.6', step: '0.1', min: '0' },
        { key: 'levX', label: 'Private Lev. (×)', type: 'number', placeholder: '1.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'budgetM', label: 'Total Budget Modeled', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'leakPct', label: 'Mean Leakage / NPL', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'refVal', label: 'Inefficiency Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Fiscal BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Treasury & Budget Office', roleResponsibility: 'VGF limits, green-bond taxonomies, and fiscal sustainability caps', coordinationCadence: 'Quarterly' },
      { organization: 'Rural Dev. Banks & DFIs', roleResponsibility: 'Gestation-linked livestock credit, first-loss tranches, and NPL audits', coordinationCadence: 'Monthly' },
      { organization: 'Independent Audit Board', roleResponsibility: 'Disbursement verification, targeting integrity, and ex-post BCR scoring', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Anti-Capture Transparency', description: 'Beneficiary lists and subsidy rules published to prevent elite capture.' },
      { label: 'Performance Disbursement', description: 'Transfers release against verified output, health, or survival milestones.' },
      { label: 'Exit & Sustainability Clause', description: 'Every subsidy specifies a sunset date and self-sustaining transition.' },
      { label: 'Smallholder Debt Safety', description: 'Credit designs avoid forcing asset distress sales during outbreaks.' },
    ],
  },
  price_market_regulation: {
    hypothesisLabel: 'Market Structure & Price-Stability Hypothesis',
    sampleALabel: 'Value Chain / Market / Procurement Node Criteria',
    sampleBLabel: 'Spread, HHI, Floor-Price & Volatility Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Am. J. Agric. Econ.' },
      { key: 'region', label: 'Market Scope', type: 'text', placeholder: 'e.g., Urban Wet / Dairy' },
      { key: 'instrument', label: 'Regulation / Tool', type: 'text', placeholder: 'Floor / Buffer / E-com' },
      { key: 'effect', label: 'Spread / Stab. Δ', type: 'text', placeholder: '-24% spread, +15% farm' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Informal compliance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Market Baseline)',
      title: 'Segment Volume, Concentration (HHI), Margin & Lag Log',
      addLabel: 'Add Market Node',
      columns: [
        { key: 'mktId', label: 'Node / Region', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'volKt', label: 'Volume (kt/yr)', type: 'number', placeholder: '85', min: '0' },
        { key: 'hhi', label: 'HHI / Spread %', type: 'number', placeholder: '2150', min: '0' },
        { key: 'farmPct', label: 'Farm Share (%)', type: 'number', placeholder: '46', step: '0.5', min: '0', max: '100' },
        { key: 'status', label: 'Channel', type: 'select', options: ['Formal', 'Informal', 'Public Proc.', 'Digital'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Regulatory Performance)',
      title: 'Volatility, Loss, Price-Gap & Compliance Outcomes',
      addLabel: 'Add Policy Trial',
      columns: [
        { key: 'regId', label: 'Measure ID', type: 'text', placeholder: 'REG-01', mono: true },
        { key: 'baseVal', label: 'Pre-Policy Gap/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'postVal', label: 'Post-Policy Gap/Loss', type: 'number', placeholder: '68', step: '0.5', min: '0' },
        { key: 'complyPct', label: 'Compliance (%)', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
        { key: 'retUsd', label: 'Retail ($/kg or L)', type: 'number', placeholder: '1.15', step: '0.05', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volKt', label: 'Total Volume Audited', unit: ' kt', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'farmPct', label: 'Mean Farm Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'postVal', label: 'Gap / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'complyPct', label: 'Mean Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Competition & Consumer Agency', roleResponsibility: 'HHI audits, anti-oligopsony enforcement, and honest milk labeling', coordinationCadence: 'Quarterly' },
      { organization: 'Food Reserve & Logistics Board', roleResponsibility: 'Buffer stock rotation, holiday supply smoothing, and port dwell limits', coordinationCadence: 'Monthly' },
      { organization: 'Vendor & Dairy Coop Unions', roleResponsibility: 'Graduated street-vendor licensing and transparent floor-price testing', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Predatory Vendor Eviction', description: 'Formalization upgrades informal meat vendors rather than erasing livelihoods.' },
      { label: 'Honest Nutrition Labeling', description: 'Reconstituted and plant drinks clearly differentiated from fresh whole milk.' },
      { label: 'Prompt Public Payments', description: 'School, hospital, and military tenders settle smallholder coops within 14 days.' },
      { label: 'Holiday Supply Protection', description: 'Eid/seasonal demand buffers avoid depleting productive breeding cows.' },
    ],
  },
  climate_traceability_law: {
    hypothesisLabel: 'Climate, Sustainability & Traceability Statute Hypothesis',
    sampleALabel: 'NDC / Standard / Zoning / Conservation Scope',
    sampleBLabel: 'MtCO2e, Compliance Cost & Export-Access Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Clim. Policy / Nature' },
      { key: 'region', label: 'Regime / Standard', type: 'text', placeholder: 'e.g., EUDR / CBAM / NDC' },
      { key: 'mechanism', label: 'Legal Mechanism', type: 'text', placeholder: 'Mandate / MACC / ABS' },
      { key: 'impact', label: 'Abate / Access Δ', type: 'text', placeholder: '-28% CH4, $4/farm' },
      { key: 'gap', label: 'Compliance Gap', type: 'text', placeholder: 'Smallholder burden' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Standards & Costs)',
      title: 'Abatement Target, Tag/Audit Cost & Setback Parameter Log',
      addLabel: 'Add Rule / Tier',
      columns: [
        { key: 'ruleId', label: 'Clause / Tier ID', type: 'text', placeholder: 'LAW-01', mono: true },
        { key: 'covPct', label: 'Coverage Target %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Comply ($/head or farm)', type: 'number', placeholder: '4.2', step: '0.2', min: '0' },
        { key: 'mtCo2', label: 'GHG / Risk Cap (Mt)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'tier', label: 'Enforcement', type: 'select', options: ['Voluntary', 'Incentive', 'Mandatory', 'Export-Gate'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Compliance & Access)',
      title: 'Emissions, Deforestation & Export-Premium Outcomes',
      addLabel: 'Add Verification Row',
      columns: [
        { key: 'verId', label: 'Cohort / Year', type: 'text', placeholder: 'V2030', mono: true },
        { key: 'baseVal', label: 'Baseline Emission/Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Verified Post-Rule', type: 'number', placeholder: '64', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Smallh. Pass (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'premPct', label: 'Export Prem. (%)', type: 'number', placeholder: '7.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'mtCo2', label: 'Total Modeled Cap', unit: ' Mt', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Compliance Cost', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Emission / Risk Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Smallholder Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environment & Forestry Ministry', roleResponsibility: 'NDC livestock roadmaps, deforestation cut-offs, and zoning permits', coordinationCadence: 'Quarterly' },
      { organization: 'Veterinary Quarantine Authority', roleResponsibility: 'National ID tags, cross-border health certificates, and WOAH audits', coordinationCadence: 'Monthly' },
      { organization: 'Breed & Smallholder Custodians', roleResponsibility: 'Conservation ABS benefit sharing and simplified polygon onboarding', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Smallholder Exclusion', description: 'Traceability and EUDR costs pooled so tiny herds retain market access.' },
      { label: 'Farmer Data Sovereignty', description: 'Location and herd registries protected from predatory buyer misuse.' },
      { label: 'Indigenous Breed ABS Fairness', description: 'Genetic conservation acts compensate local communities equitably.' },
      { label: 'Evidence-Based Climate Accounting', description: 'NDC abatement tracks real Tier-2 emission factors without double counting.' },
    ],
  },
  national_governance_blueprint: {
    hypothesisLabel: 'Institutional Governance & National Roadmap Hypothesis',
    sampleALabel: 'Ministry / Province / Extension / Master-Plan Scope',
    sampleBLabel: 'Coordination, Self-Sufficiency & Long-Term BCR Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / OECD' },
      { key: 'region', label: 'Country / Region', type: 'text', placeholder: 'e.g., Global South' },
      { key: 'reform', label: 'Governance Model', type: 'text', placeholder: 'One Health / Extension' },
      { key: 'metric', label: 'Outcome / BCR', type: 'text', placeholder: '+42% adop., 3.4× BCR' },
      { key: 'gap', label: 'Institutional Gap', type: 'text', placeholder: 'Siloed budgets' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Reform Architecture)',
      title: 'Phased Mandate, Budget, Staffing & Tenure Log',
      addLabel: 'Add Reform Pillar',
      columns: [
        { key: 'pilId', label: 'Pillar / Phase', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'capM', label: 'Allocation ($M)', type: 'number', placeholder: '120', step: '5', min: '0' },
        { key: 'adopPct', label: 'Target Adop. (%)', type: 'number', placeholder: '75', step: '0.5', min: '0', max: '100' },
        { key: 'lagCut', label: 'Lag / Ratio Target', type: 'number', placeholder: '24', min: '0' },
        { key: 'stage', label: 'Horizon', type: 'select', options: ['2025–2028', '2029–2035', '2036–2045', 'Permanent'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Sector Outcomes)',
      title: 'Resilience, Self-Sufficiency, Equity & BCR Milestone Log',
      addLabel: 'Add Milestone',
      columns: [
        { key: 'msId', label: 'Milestone Yr', type: 'text', placeholder: '2035', mono: true },
        { key: 'baseVal', label: 'Baseline Deficit/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Target Deficit/Lag', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'suffPct', label: 'Self-Suff. (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Macro BCR (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Total Plan Budget', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'adopPct', label: 'Mean Target Adoption', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Deficit / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Macro BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Inter-Ministerial One Health Council', roleResponsibility: 'Aligning agriculture, health, environment, and finance mandates', coordinationCadence: 'Quarterly' },
      { organization: 'Provincial Extension & Vet Services', roleResponsibility: 'Field advisory delivery, disease alerts, and social-forestry leases', coordinationCadence: 'Monthly' },
      { organization: 'Parliament & Civil Oversight', roleResponsibility: 'Statutory passage, transparent KPI audits, and citizen grievance review', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Multi-Ministry Accountability', description: 'Shared KPIs replace siloed turf reporting across agencies.' },
      { label: 'Secure Land & Grazing Rights', description: 'Social-forestry concessions protect landless cooperatives from eviction.' },
      { label: 'Open Public Progress Ledger', description: 'Annual self-sufficiency, GHG, and stunting dashboards published openly.' },
      { label: 'Climate-Resilient Equity', description: 'National hub strategies prioritize inclusive rural job growth.' },
    ],
  },
};

export function buildCluster11Config(spec: Cluster11ConfigSpec): ProjectInstrumentConfig {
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
