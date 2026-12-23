import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster23Archetype =
  | 'open_impact_metrics'
  | 'rct_longitudinal_eval'
  | 'open_data_geospatial_api'
  | 'governance_audit_compliance'
  | 'philanthropy_finance_comms';

export interface Cluster23ConfigSpec {
  slug: string;
  archetype: Cluster23Archetype;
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

const ARCHETYPES: Record<Cluster23Archetype, Tpl> = {
  open_impact_metrics: {
    hypothesisLabel: 'Impact Framework, Dashboard & Benchmarking Hypothesis',
    sampleALabel: 'MEL Framework / Live Dashboard / Lean Metrics / Gender / Benchmark',
    sampleBLabel: 'Reporting Hours Cut, Audit Pass %, Trust Score & Indicator Signal',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. 2024' },
      { key: 'framework', label: 'MEL Framework', type: 'text', placeholder: 'Open KPI / Dashboard / LCA' },
      { key: 'scope', label: 'Scope', type: 'text', placeholder: 'Milk / SOC / Gender' },
      { key: 'result', label: 'Signal & Gain', type: 'text', placeholder: '-48% hrs, 96% audit' },
      { key: 'gap', label: 'Blind Spot', type: 'text', placeholder: 'Gaming / burden' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (KPI Packs & Orgs)',
      title: 'Indicators Defined, Partner Orgs, Update Cadence & Scope Log',
      addLabel: 'Add Metric Pack',
      columns: [
        { key: 'pkId', label: 'Pack / Portal', type: 'text', placeholder: 'MEL-01', mono: true },
        { key: 'kpiN', label: 'KPIs (#)', type: 'number', placeholder: '12', min: '0' },
        { key: 'orgN', label: 'Orgs / Coops', type: 'number', placeholder: '24', min: '0' },
        { key: 'latD', label: 'Latency (d)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'tier', label: 'Domain', type: 'select', options: ['Open MEL / Dashboard', 'Lean Donor Pack', 'LCA / Footprint', 'Gender / Benchmark'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Burden & Trust)',
      title: 'Hours/Error Cut, Audit Pass % & Stakeholder Trust Score',
      addLabel: 'Add Review Wave',
      columns: [
        { key: 'wvId', label: 'Wave / Qtr', type: 'text', placeholder: 'Q3-26', mono: true },
        { key: 'baseVal', label: 'Baseline Hrs/Err', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Streamlined Hrs/Err', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Audit Pass (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'trustScr', label: 'Trust (0–100)', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'orgN', label: 'Partner Orgs', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'latD', label: 'Mean Latency', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Burden / Err Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Audit Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Grassroots MEL Officers', roleResponsibility: 'Quarterly data hygiene, indicator definitions, and field feedback', coordinationCadence: 'Monthly' },
      { organization: 'Donor Evaluation Desks', roleResponsibility: 'Harmonized report acceptance avoiding duplicate templates', coordinationCadence: 'Quarterly' },
      { organization: 'Cooperative Member Boards', roleResponsibility: 'Public dashboard verification against village milk receipts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Privacy-Safe Public Dashboards', description: 'Village totals aggregated so individual households cannot be exposed.' },
      { label: 'Zero Single-Metric Tunnel Vision', description: 'Carbon metrics paired with welfare, nutrition, and wage fairness.' },
      { label: 'Honest Negative Findings', description: 'Missed targets displayed alongside wins to guide real learning.' },
      { label: 'Lean Field Burden', description: 'Indicators chosen strictly when they improve farmer decisions.' },
    ],
  },
  rct_longitudinal_eval: {
    hypothesisLabel: 'Causal RCT, Cohort & Spillover Evaluation Hypothesis',
    sampleALabel: '5-Yr Panel / School Milk RCT / Cash vs. Cow / Spillover / Tipping Pt',
    sampleBLabel: 'Effect Size (HAZ/Income/Assets), Retention %, Spillover BCR & Power',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., QJE / Lancet GH' },
      { key: 'design', label: 'Study Design', type: 'text', placeholder: 'Cluster RCT / DiD / Panel' },
      { key: 'sample', label: 'Sample N', type: 'text', placeholder: '1,200 hh / 32 schools' },
      { key: 'effect', label: 'Causal Effect', type: 'text', placeholder: '+0.24 HAZ, 88% retain' },
      { key: 'gap', label: 'Confounder', type: 'text', placeholder: 'Attrition / spillover' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cohorts & Arms)',
      title: 'Clusters/Schools, Households Enrolled, Years & Design Log',
      addLabel: 'Add Study Arm',
      columns: [
        { key: 'armId', label: 'Arm / Site', type: 'text', placeholder: 'TRT-01', mono: true },
        { key: 'hhN', label: 'Subjects / HH (n)', type: 'number', placeholder: '450', min: '0' },
        { key: 'yrsN', label: 'Duration (yrs)', type: 'number', placeholder: '5', step: '0.5', min: '0' },
        { key: 'costUsd', label: 'Eval Cost ($k)', type: 'number', placeholder: '95', step: '1', min: '0' },
        { key: 'design', label: 'Method', type: 'select', options: ['Cluster RCT', 'Longitudinal Cohort', 'DiD / Spillover', 'Tipping-Point Panel'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Causal Outcomes)',
      title: 'Deficit/Poverty Cut, Retention % & Benefit-Cost Ratio',
      addLabel: 'Add Wave Result',
      columns: [
        { key: 'wvId', label: 'Wave / Endline', type: 'text', placeholder: 'Y3', mono: true },
        { key: 'baseVal', label: 'Control / Base', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treatment End', type: 'number', placeholder: '68', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Retention (%)', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'bcrVal', label: 'BCR (×) / z-Δ', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Total Sample', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'yrsN', label: 'Mean Horizon', unit: ' yr', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Deficit / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Independent Research Universities', roleResponsibility: 'Pre-registration, randomization integrity, and open replication code', coordinationCadence: 'Quarterly' },
      { organization: 'Ethics / IRB Committees', roleResponsibility: 'Child assent, caregiver consent, and control-group equity safeguards', coordinationCadence: 'Semi-annual' },
      { organization: 'District Health & Extension', roleResponsibility: 'Referral pathways for severely malnourished control children', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Pre-Registered Analysis Plans', description: 'Primary outcomes locked publicly before endline data unblinding.' },
      { label: 'Clinical Rescue Duty', description: 'Severely ill or stunted control children receive immediate referrals.' },
      { label: 'Results Returned to Villages', description: 'Plain-language findings shared in community halls before journals.' },
      { label: 'Open De-Identified Microdata', description: 'Replication files archived safely without revealing home GPS.' },
    ],
  },
  open_data_geospatial_api: {
    hypothesisLabel: 'Open Dataset, Geospatial Atlas, API & Digital Twin Hypothesis',
    sampleALabel: 'FAIR Dataset / Forage Atlas / Vet API / Citizen App / Digital Twin',
    sampleBLabel: 'Records/Terms, Recall/R², Sync Latency & Anomaly Detection FPR',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sci. Data 2024' },
      { key: 'asset', label: 'Data / Tool', type: 'text', placeholder: 'FAIR / GIS / API / Twin' },
      { key: 'scale', label: 'Scale', type: 'text', placeholder: '30m / 12k records' },
      { key: 'perf', label: 'Accuracy & Lag', type: 'text', placeholder: 'R² 0.84, <2 s sync' },
      { key: 'gap', label: 'Bottleneck', type: 'text', placeholder: 'Interoperability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Datasets & Nodes)',
      title: 'Records/Nodes Indexed, Linked Partners, Cost & Open Class Log',
      addLabel: 'Add Data Node',
      columns: [
        { key: 'ndId', label: 'Node / Repo', type: 'text', placeholder: 'API-01', mono: true },
        { key: 'recK', label: 'Records / Terms (k)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'siteN', label: 'Linked Sites', type: 'number', placeholder: '35', min: '0' },
        { key: 'costK', label: 'Build ($k)', type: 'number', placeholder: '42', min: '0' },
        { key: 'kind', label: 'Asset', type: 'select', options: ['FAIR Dataset / Atlas', 'Open API / Taxonomy', 'Citizen App / Preprint', 'Anomaly AI / Twin'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Quality & Speed)',
      title: 'Friction/Fraud/Lag Cut, Uptime/F1 % & FAIR Reuse Score',
      addLabel: 'Add Benchmark',
      columns: [
        { key: 'bmId', label: 'Release / Test', type: 'text', placeholder: 'v2.0', mono: true },
        { key: 'baseVal', label: 'Baseline Lag/Err', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Open-Stack Lag/Err', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'accPct', label: 'F1 / Uptime / Active %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'fairScr', label: 'FAIR / Reuse (0–100)', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'recK', label: 'Total Indexed (k)', unit: ' k', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'siteN', label: 'Linked Sites', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lag / Err Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean F1 / Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Science Data Stewards', roleResponsibility: 'FAIR schemas, versioning, DOIs, and automated QA checks', coordinationCadence: 'Monthly' },
      { organization: 'National Vet & GIS Agencies', roleResponsibility: 'Read/write API keys and satellite ground-truth sharing', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Cooperative Users', roleResponsibility: 'Offline voice UX testing and reciprocal local advisories', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Strict Spatial Fuzzing', description: 'Exact farm coordinates blurred protecting smallholders from theft or reprisal.' },
      { label: 'Revocable Farmer Consent', description: 'Herdsmen may opt out or withdraw personal records cleanly anytime.' },
      { label: 'Zero Vendor Lock-In', description: 'Open APIs and CC-BY formats remain free to fork permanently.' },
      { label: 'Anti-Fabrication Hygiene', description: 'Anomaly flags trigger respectful coaching and field re-verification.' },
    ],
  },
  governance_audit_compliance: {
    hypothesisLabel: 'Governance, Anti-Corruption, Auditing & Safeguarding Hypothesis',
    sampleALabel: 'Biometric ID / Coop Scorecard / Audit Std / Tender Portal / Grievance',
    sampleBLabel: 'Leakage/Ghost/Bid Cost Cut, Resolution Days & Compliance %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Governance 2024' },
      { key: 'ctrl', label: 'Control Mechanism', type: 'text', placeholder: 'Biometric / Scorecard / GRM' },
      { key: 'scope', label: 'Coverage', type: 'text', placeholder: 'Coops / Tenders / Aid' },
      { key: 'impact', label: 'Leakage & SLA', type: 'text', placeholder: '-72% leak, 11 d fix' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Exclusion / capture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Entities Audited)',
      title: 'Coops/Tenders Audited, Budget Covered $k, Audit Cost & Control Log',
      addLabel: 'Add Audit Unit',
      columns: [
        { key: 'auId', label: 'Unit / Zone', type: 'text', placeholder: 'AUD-01', mono: true },
        { key: 'entN', label: 'Coops / Lots (n)', type: 'number', placeholder: '28', min: '0' },
        { key: 'covK', label: 'Value Audited ($k)', type: 'number', placeholder: '420', min: '0' },
        { key: 'feePct', label: 'Audit Cost (%)', type: 'number', placeholder: '2.4', step: '0.2', min: '0', max: '100' },
        { key: 'ctrl', label: 'Mechanism', type: 'select', options: ['Biometric / Anti-Fraud', 'Scorecard / CAB', 'Tender / Due Diligence', 'GRM / Legal Charter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Integrity Outcomes)',
      title: 'Leakage/Bid/Delay Cut, Compliance/Close % & SLA Days',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'wvId', label: 'Audit / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Leak/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Ctrl Leak/Cost', type: 'number', placeholder: '26', step: '0.5', min: '0' },
        { key: 'clsPct', label: 'Pass / Closed (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'slaD', label: 'SLA / Clear (days)', type: 'number', placeholder: '12', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'entN', label: 'Entities Audited', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'covK', label: 'Value Audited', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Leak / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'clsPct', label: 'Mean Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Independent Audit Committees', roleResponsibility: 'Blind bid checks, field verification, and annual public statements', coordinationCadence: 'Quarterly' },
      { organization: 'Community Advisory Boards', roleResponsibility: 'Co-governing R&D priorities and grievance oversight independent of staff', coordinationCadence: 'Quarterly' },
      { organization: 'Safeguarding & Legal Counsel', roleResponsibility: 'Cross-border compliance, whistleblower anonymity, and tax ring-fencing', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Non-Exclusion ID Fallbacks', description: 'Worn fingerprints or missing IDs never block genuine poor families.' },
      { label: 'Retaliation-Free Reporting', description: 'Anonymous grievance channels shielded from local project managers.' },
      { label: 'Conflict-of-Interest Posting', description: 'Board ties and procurement bids disclosed publicly before awards.' },
      { label: 'Balanced Partner Vetting', description: 'Due diligence scaled proportionally so capable village groups qualify.' },
    ],
  },
  philanthropy_finance_comms: {
    hypothesisLabel: 'Endowment, Pooled Funding, Scaling & Stewardship Hypothesis',
    sampleALabel: 'Endowment / Funder Pool / ROPI / Succession / Relief Nexus / Comms',
    sampleBLabel: 'Survival 3–5yr %, Overhead Cut %, Donor Retention & Match ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Q.' },
      { key: 'model', label: 'Model', type: 'text', placeholder: 'Endowment / Pool / ROPI' },
      { key: 'scale', label: 'Fund Scale', type: 'text', placeholder: '$0.5M–$25M' },
      { key: 'result', label: 'Retention / Survival', type: 'text', placeholder: '86% 3yr, -34% overhead' },
      { key: 'gap', label: 'Friction', type: 'text', placeholder: 'FX / donor fatigue' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Capital & Programs)',
      title: 'Pool/Endowment $k, NGOs Funded, Horizon Yrs & Strategy Log',
      addLabel: 'Add Funding Model',
      columns: [
        { key: 'fdId', label: 'Fund / Campaign', type: 'text', placeholder: 'END-01', mono: true },
        { key: 'poolK', label: 'Capital ($k)', type: 'number', placeholder: '2500', min: '0' },
        { key: 'ngoN', label: 'Grantees / Hubs', type: 'number', placeholder: '18', min: '0' },
        { key: 'yrsN', label: 'Horizon (yrs)', type: 'number', placeholder: '10', min: '1' },
        { key: 'track', label: 'Track', type: 'select', options: ['Endowment / Legal', 'Funder Pool / Match', 'Donor Comms / ROPI', 'Succession / Relief'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Durability & ROI)',
      title: 'Overhead/Friction Cut, Post-Grant Survival % & Leverage ×',
      addLabel: 'Add Cohort Year',
      columns: [
        { key: 'yrId', label: 'Year / Wave', type: 'text', placeholder: 'Y03', mono: true },
        { key: 'baseVal', label: 'Baseline Drag/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Optimized Drag/Cost', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'survPct', label: 'Survival / Retain %', type: 'number', placeholder: '87', step: '0.5', min: '0', max: '100' },
        { key: 'levX', label: 'Match / ROPI (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'poolK', label: 'Total Capital', unit: ' $k', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'ngoN', label: 'Grantees / Hubs', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drag / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'survPct', label: 'Mean Survival / Retain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Foundation Investment Boards', roleResponsibility: '4% spending rules, FX hedging, and blended-capital approvals', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Funding Philanthropies', roleResponsibility: 'Shared applications, pooled multi-year awards, and joint audits', coordinationCadence: 'Quarterly' },
      { organization: 'Local Implementing Leaders', roleResponsibility: 'Succession pipelines, dignified media consent, and exit reserves', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Dignified Storytelling', description: 'Zero exploitative imagery; farmers featured as co-researchers and leaders.' },
      { label: 'Responsible Donor Exit', description: 'Grants taper gradually after cooperative reserves cover core opex.' },
      { label: 'Honest Behavioral Design', description: 'Retention nudges share verified facts with zero manipulative guilt tactics.' },
      { label: 'Mission-Lock Ring-Fencing', description: 'Commercial profits legally bound to perpetually fund free rural nutrition.' },
    ],
  },
};

export function buildCluster23Config(spec: Cluster23ConfigSpec): ProjectInstrumentConfig {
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
