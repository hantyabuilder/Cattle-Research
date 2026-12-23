import {
  InstrumentColumnDef,
  MetricAggregation,
  ProjectInstrumentConfig,
} from '../types/projectInstruments';

export type Cluster4Archetype =
  | 'profit_sharing_finance'
  | 'coop_governance_policy'
  | 'markets_pricing_trade'
  | 'social_equity_extension'
  | 'philanthropy_resilience';

export interface Cluster4ConfigSpec {
  slug: string;
  archetype: Cluster4Archetype;
  gapHint: string;
  questionHint: string;
  hypothesisHint: string;
  sampleADefault: string;
  sampleBDefault: string;
}

interface ArchetypeTemplate {
  hypothesisLabel: string;
  sampleALabel: string;
  sampleBLabel: string;
  literatureColumns: [
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef
  ];
  upstream: {
    kicker: string;
    title: string;
    addLabel: string;
    columns: [
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef
    ];
  };
  downstream: {
    kicker: string;
    title: string;
    addLabel: string;
    columns: [
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef
    ];
  };
  summaryMetrics: [MetricAggregation, MetricAggregation, MetricAggregation, MetricAggregation];
  defaultStakeholders: ProjectInstrumentConfig['defaultStakeholders'];
  defaultEthics: ProjectInstrumentConfig['defaultEthics'];
}

const ARCHETYPES: Record<Cluster4Archetype, ArchetypeTemplate> = {
  profit_sharing_finance: {
    hypothesisLabel: 'Financial & Risk-Sharing Hypothesis',
    sampleALabel: 'Loan / Contract / Cohort Criteria',
    sampleBLabel: 'Household Balance-Sheet & Risk Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., IFAD / World Bank (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Rural SEA / Africa' },
      { key: 'model', label: 'Financing Instrument', type: 'text', placeholder: 'Profit-share / lease / MFI' },
      { key: 'result', label: 'Repayment & IRR Result', type: 'text', placeholder: '96% repay, +22% asset' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Mortality/price shock risk' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Contract Terms)',
      title: 'Capital Disbursed, Terms & Portfolio Exposure Log',
      addLabel: 'Add Contract Batch',
      columns: [
        { key: 'batchId', label: 'Scheme / Group ID', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'households', label: 'Households (#)', type: 'number', placeholder: '45', min: '0' },
        { key: 'capitalUsd', label: 'Capital ($/hh)', type: 'number', placeholder: '850', step: '10', min: '0' },
        { key: 'sharePct', label: 'Farmer Share (%)', type: 'number', placeholder: '65', step: '0.5', min: '0', max: '100' },
        { key: 'aprPct', label: 'Rate / Fee (%)', type: 'number', placeholder: '8.5', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Asset & Risk Outcomes)',
      title: 'Net Income, Repayment & Default Resilience Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'cohortId', label: 'Cohort ID', type: 'text', placeholder: 'OUT-01', mono: true },
        { key: 'baseInc', label: 'Base Net ($/cycle)', type: 'number', placeholder: '180', step: '5', min: '0' },
        { key: 'endInc', label: 'End Net ($/cycle)', type: 'number', placeholder: '310', step: '5', min: '0' },
        { key: 'repayPct', label: 'Repay / Payoff (%)', type: 'number', placeholder: '95', step: '0.1', min: '0', max: '100' },
        { key: 'nplPct', label: 'Default / Loss (%)', type: 'number', placeholder: '2.8', step: '0.1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'households', label: 'Total Households', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'sharePct', label: 'Mean Farmer Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseInc', nextKey: 'endInc', label: 'Net Income Shift' },
      { kind: 'avg', source: 'downstream', key: 'repayPct', label: 'Mean Repayment Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Microfinance / Impact Investor', roleResponsibility: 'Term sheets, escrow settlement, insurance bundling, and NPL monitoring', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Caretaker Groups', roleResponsibility: 'Daily husbandry, weight/milk records, and peer accountability', coordinationCadence: 'Weekly' },
      { organization: 'Livestock Insurance / Vet Partner', roleResponsibility: 'Ear-tag verification, mortality claims, and health clearance', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Plain-Language APR & Split Disclosure', description: 'Total fees, APR, and loss-sharing clauses explained transparently before signing.' },
      { label: 'No Predatory Debt Seizure', description: 'Force-majeure mortality/drought triggers grace periods rather than asset stripping.' },
      { label: 'Gender-Inclusive Contract Rights', description: 'Women eligible to hold leases, loans, and mobile repayment wallets independently.' },
      { label: 'Financial Data Privacy', description: 'Credit scores and household income ledgers protected from unauthorized resale.' },
    ],
  },
  coop_governance_policy: {
    hypothesisLabel: 'Governance & Institutional Hypothesis',
    sampleALabel: 'Cooperative / BUMDes / Entity Sample Criteria',
    sampleBLabel: 'Audit, Regulatory & Retention Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., ICA / FAO (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Indonesia / East Africa' },
      { key: 'structure', label: 'Governance Model', type: 'text', placeholder: 'Coop / BUMDes / Inti-Plasma' },
      { key: 'kpi', label: 'Retention & Audit KPI', type: 'text', placeholder: '88% retention, +30% vol.' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Mission drift / bylaw reform' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Institutional Profile)',
      title: 'Governance Structure, Board & Audit Readiness Log',
      addLabel: 'Add Entity Case',
      columns: [
        { key: 'orgId', label: 'Entity / Coop ID', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'members', label: 'Members (#)', type: 'number', placeholder: '140', min: '0' },
        { key: 'auditScore', label: 'Audit Score (1–100)', type: 'number', placeholder: '82', min: '0', max: '100' },
        { key: 'overheadPct', label: 'Admin Cost (%)', type: 'number', placeholder: '9.5', step: '0.1', min: '0', max: '100' },
        { key: 'matchRatio', label: 'Equity / Match (%)', type: 'number', placeholder: '32', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Member & Performance)',
      title: 'Retention, Volume Growth & Survival Outcomes Log',
      addLabel: 'Add Performance Row',
      columns: [
        { key: 'perfId', label: 'Site / Year ID', type: 'text', placeholder: 'PER-01', mono: true },
        { key: 'baseVol', label: 'Baseline Vol (kL/m)', type: 'number', placeholder: '45', step: '0.5', min: '0' },
        { key: 'endVol', label: 'Post Vol (kL/m)', type: 'number', placeholder: '68', step: '0.5', min: '0' },
        { key: 'retentionPct', label: 'Retention 24m (%)', type: 'number', placeholder: '87', step: '0.1', min: '0', max: '100' },
        { key: 'survivePct', label: 'Survival / Pass (%)', type: 'number', placeholder: '92', step: '0.1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'members', label: 'Total Members', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'auditScore', label: 'Mean Audit Score', unit: '/100', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVol', nextKey: 'endVol', label: 'Volume Growth Δ' },
      { kind: 'avg', source: 'downstream', key: 'retentionPct', label: 'Mean Retention 24m', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative / BUMDes Board', roleResponsibility: 'Bylaw compliance, annual general meetings, and open financial statements', coordinationCadence: 'Monthly' },
      { organization: 'Regulatory & Cooperative Agency', roleResponsibility: 'Licensing, tax compliance, audit oversight, and model bylaws', coordinationCadence: 'Quarterly' },
      { organization: 'Independent External Auditor', roleResponsibility: 'Annual financial/impact assurance and anti-fraud control testing', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Independent Annual Audit', description: 'Financial statements audited externally and posted for all members.' },
      { label: 'Conflict-of-Interest Policy', description: 'Board procurement contracts disclosed and recused from interested votes.' },
      { label: 'Anti-Mission-Drift Charter', description: 'Founding bylaws ring-fence farmer-benefit and charitable distribution mandates.' },
      { label: 'Whistleblower & Grievance Channel', description: 'Anonymous complaint channel protects whistleblowing members.' },
    ],
  },
  markets_pricing_trade: {
    hypothesisLabel: 'Market Structure & Pricing Hypothesis',
    sampleALabel: 'Market Channel / Route / Platform Criteria',
    sampleBLabel: 'Price Spread & Buyer Survey Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Reardon et al. (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Peri-urban / Regional' },
      { key: 'channel', label: 'Market / Cert. Channel', type: 'text', placeholder: 'Contract / Halal / Digital' },
      { key: 'spread', label: 'Farmer Share & WTP', type: 'text', placeholder: '+15% price, 62% share' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Compliance / logistics cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Channel & Logistics)',
      title: 'Supply-Chain Cost, Markup & Quality Specs Log',
      addLabel: 'Add Channel Route',
      columns: [
        { key: 'chanId', label: 'Channel / Route ID', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'volDay', label: 'Volume (hd or L)', type: 'number', placeholder: '420', min: '0' },
        { key: 'txCost', label: 'Logistics/Cert ($/u)', type: 'number', placeholder: '0.09', step: '0.01', min: '0' },
        { key: 'shrinkPct', label: 'Loss/Shrink (%)', type: 'number', placeholder: '4.5', step: '0.1', min: '0', max: '100' },
        { key: 'farmerShare', label: 'Farmer Share (%)', type: 'number', placeholder: '58', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pricing & Buyer Demand)',
      title: 'Farm-Gate Price, WTP Premium & Repeat Demand Log',
      addLabel: 'Add Market Result',
      columns: [
        { key: 'resId', label: 'Buyer / Site ID', type: 'text', placeholder: 'BYR-01', mono: true },
        { key: 'basePrice', label: 'Spot Price ($/u)', type: 'number', placeholder: '0.45', step: '0.01', min: '0' },
        { key: 'newPrice', label: 'Contract/Brand ($/u)', type: 'number', placeholder: '0.54', step: '0.01', min: '0' },
        { key: 'trustScore', label: 'Trust / Sat. (1–5)', type: 'number', placeholder: '4.3', step: '0.1', min: '1', max: '5' },
        { key: 'repeatPct', label: 'Repeat Rate (%)', type: 'number', placeholder: '79', step: '0.1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volDay', label: 'Total Volume Traded', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'farmerShare', label: 'Mean Farmer Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'basePrice', nextKey: 'newPrice', label: 'Price Realization Δ' },
      { kind: 'avg', source: 'downstream', key: 'repeatPct', label: 'Mean Repeat Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Producer Cooperative / Traders', roleResponsibility: 'Transparent weighing, batch grading, and fair invoice settlement', coordinationCadence: 'Weekly' },
      { organization: 'Processors / Halal & Retail Buyers', roleResponsibility: 'Contract specs, food-safety audits, and timely payment SLAs', coordinationCadence: 'Monthly' },
      { organization: 'Certification / Standards Body', roleResponsibility: 'Fair-trade, halal, animal-welfare, and origin verification audits', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Calibrated Scale & Grade Transparency', description: 'Digital weight and fat/SNF receipts issued before ownership transfers.' },
      { label: 'Animal Transport Welfare Standards', description: 'Max transit hours, water/rest stops, and gentle loading enforced.' },
      { label: 'Truthful Labeling & Halal Integrity', description: 'Origin, farmer-owned, and halal claims backed by auditable chain-of-custody.' },
      { label: 'Fair Bargaining Protections', description: 'Contracts prohibit unilateral retrospective price deductions.' },
    ],
  },
  social_equity_extension: {
    hypothesisLabel: 'Adoption, Equity & Advisory Hypothesis',
    sampleALabel: 'Village / School / Advisory Cohort Criteria',
    sampleBLabel: 'Household Agency & Behavior Metrics Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., IFPRI / WEAI (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Rural Tropics' },
      { key: 'approach', label: 'Intervention / Tool', type: 'text', placeholder: 'FFS / SMS nudge / mobile pay' },
      { key: 'effect', label: 'Adoption & Equity Gain', type: 'text', placeholder: '+32% uptake, +0.18 WEAI' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Post-project persistence' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Delivery & Reach)',
      title: 'Training, Digital Tool & Advisory Exposure Log',
      addLabel: 'Add Cohort Group',
      columns: [
        { key: 'grpId', label: 'Village / FFS ID', type: 'text', placeholder: 'FFS-01', mono: true },
        { key: 'participants', label: 'Farmers (#)', type: 'number', placeholder: '35', min: '0' },
        { key: 'femalePct', label: 'Women / Youth (%)', type: 'number', placeholder: '52', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/farmer)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'attendPct', label: 'Completion (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Behavior & Outcomes)',
      title: 'Adoption Persistence, Trust & Yield-Gap Outcome Log',
      addLabel: 'Add Follow-Up Row',
      columns: [
        { key: 'fupId', label: 'Cohort / Wave', type: 'text', placeholder: 'WAV-01', mono: true },
        { key: 'baseRate', label: 'Baseline (%)', type: 'number', placeholder: '26', step: '0.1', min: '0', max: '100' },
        { key: 'endRate', label: 'Follow-Up (%)', type: 'number', placeholder: '68', step: '0.1', min: '0', max: '100' },
        { key: 'timeSaved', label: 'Hrs Saved / Pay Δ', type: 'number', placeholder: '2.1', step: '0.1' },
        { key: 'gapClosed', label: 'Yield/Trust Gain (%)', type: 'number', placeholder: '34', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'participants', label: 'Total Farmers Reached', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'femalePct', label: 'Mean Women/Youth %', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseRate', nextKey: 'endRate', label: 'Adoption Rate Δ' },
      { kind: 'avg', source: 'downstream', key: 'gapClosed', label: 'Mean Gain / Closed', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Extension / Field School Facilitators', roleResponsibility: 'Curriculum delivery, SMS nudge scheduling, and mentorship logs', coordinationCadence: 'Bi-weekly' },
      { organization: 'Women & Youth Farmer Collectives', roleResponsibility: 'Co-designing mobile wallets, scheduling, and peer knowledge exchange', coordinationCadence: 'Monthly' },
      { organization: 'Local Telecom / Fintech Partner', roleResponsibility: 'Low-bandwidth bookkeeping UI, SMS receipts, and digital wallet onboarding', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Informed Survey & Digital Consent', description: 'Participants understand data use in plain local language with opt-out rights.' },
      { label: 'Safe Women’s Meeting Timing', description: 'Training hours scheduled to avoid overburdening unpaid household care work.' },
      { label: 'Accessible Non-Smartphone Option', description: 'Feature-phone SMS and paper ledgers retained so low-literacy peers stay included.' },
      { label: 'Transparent Findings Feedback', description: 'Village results presented back to participating cohorts before publication.' },
    ],
  },
  philanthropy_resilience: {
    hypothesisLabel: 'Empowerment, Aid & Resilience Hypothesis',
    sampleALabel: 'Beneficiary / Reserve / Asset Transfer Criteria',
    sampleBLabel: 'Durability, Pass-On & Graduation Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Banerjee / Heifer (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Disaster / Marginal Zone' },
      { key: 'program', label: 'Aid / Buffer / Hub Model', type: 'text', placeholder: 'Waqf / restock / feed bank' },
      { key: 'durability', label: 'Graduation & SROI', type: 'text', placeholder: '78% graduate, 3.2× SROI' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Post-exit relapse risk' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Asset & Reserve Deployment)',
      title: 'Program Allocation, Buffer Capacity & Cost-Share Log',
      addLabel: 'Add Program Batch',
      columns: [
        { key: 'progId', label: 'Village / Fund ID', type: 'text', placeholder: 'AID-01', mono: true },
        { key: 'hhCount', label: 'Households (#)', type: 'number', placeholder: '60', min: '0' },
        { key: 'costHh', label: 'Grant/Asset ($/hh)', type: 'number', placeholder: '650', step: '10', min: '0' },
        { key: 'bufferDays', label: 'Reserve / Match (%)', type: 'number', placeholder: '60', min: '0' },
        { key: 'survivePct', label: 'Asset Survival (%)', type: 'number', placeholder: '91', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Graduation & SROI)',
      title: 'Pass-On, Relapse Prevention & Social Value Log',
      addLabel: 'Add Impact Wave',
      columns: [
        { key: 'waveId', label: 'Cohort / Wave', type: 'text', placeholder: 'GRD-01', mono: true },
        { key: 'baseVal', label: 'Baseline ($/mo)', type: 'number', placeholder: '65', step: '1', min: '0' },
        { key: 'endVal', label: 'Endline ($/mo)', type: 'number', placeholder: '148', step: '1', min: '0' },
        { key: 'gradPct', label: 'Graduate/Pass-On (%)', type: 'number', placeholder: '76', step: '0.1', min: '0', max: '100' },
        { key: 'sroi', label: 'Net SROI (×)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhCount', label: 'Total Households', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'survivePct', label: 'Mean Asset Survival', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Monthly Income Δ' },
      { kind: 'avg', source: 'downstream', key: 'sroi', label: 'Mean Net SROI', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Waqf / Philanthropic Trustee Board', roleResponsibility: 'Endowment principal protection, eligibility criteria, and public impact audit', coordinationCadence: 'Quarterly' },
      { organization: 'Village Selection & Disaster Committee', roleResponsibility: 'Transparent beneficiary targeting, pass-on tracking, and dispute mediation', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary & Extension Anchor', roleResponsibility: 'Quarantine checks, starter feed kits, and shock-recovery mentoring', coordinationCadence: 'Bi-weekly' },
    ],
    defaultEthics: [
      { label: 'Anti-Elite-Capture Targeting Audit', description: 'Beneficiary selection verified publicly against poverty/disaster criteria.' },
      { label: 'Conservative SROI Discounting', description: 'Deadweight, attribution, and drop-off explicitly deducted in impact claims.' },
      { label: 'Post-Exit Relapse Protection', description: 'Tapering advisory and emergency savings buffer active during exit year.' },
      { label: 'Quarantine & Welfare Before Transfer', description: 'All restocked/granted cattle vaccinated, tagged, and shelter-ready first.' },
    ],
  },
};

export function buildCluster4Config(spec: Cluster4ConfigSpec): ProjectInstrumentConfig {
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
