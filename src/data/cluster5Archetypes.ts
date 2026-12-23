import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster5Archetype =
  | 'epi_surveillance'
  | 'biosecurity_protocols'
  | 'clinical_therapeutics'
  | 'diagnostics_coldchain'
  | 'one_health_policy';

export interface Cluster5ConfigSpec {
  slug: string;
  archetype: Cluster5Archetype;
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

const ARCHETYPES: Record<Cluster5Archetype, Tpl> = {
  epi_surveillance: {
    hypothesisLabel: 'Epidemiological & Containment Hypothesis',
    sampleALabel: 'Herd / Node / District Surveillance Criteria',
    sampleBLabel: 'Case Confirmation & Response Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., WOAH / FAO (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Endemic Tropics' },
      { key: 'disease', label: 'Disease / System', type: 'text', placeholder: 'FMD / LSD / Zoonosis' },
      { key: 'metric', label: 'Detection / R0 Effect', type: 'text', placeholder: 'Lag -60%, R<1.0' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Under-reporting / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Network & Exposure)',
      title: 'Village Node, Reporting & Risk Exposure Log',
      addLabel: 'Add Node / Herd',
      columns: [
        { key: 'nodeId', label: 'Node / Village ID', type: 'text', placeholder: 'EPI-01', mono: true },
        { key: 'heads', label: 'Cattle Exposed (#)', type: 'number', placeholder: '180', min: '0' },
        { key: 'vaxPct', label: 'Protected / Vax (%)', type: 'number', placeholder: '78', step: '0.1', min: '0', max: '100' },
        { key: 'lagHrs', label: 'Report Lag (hrs)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'riskIdx', label: 'Risk Score (1–10)', type: 'number', placeholder: '5.5', step: '0.1', min: '1', max: '10' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Containment Outcomes)',
      title: 'Prevalence, Loss Avoidance & Lab Concordance Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Cluster / Wave', type: 'text', placeholder: 'OUT-01', mono: true },
        { key: 'basePrev', label: 'Baseline Risk (%)', type: 'number', placeholder: '24', step: '0.1', min: '0', max: '100' },
        { key: 'endPrev', label: 'Controlled (%)', type: 'number', placeholder: '5.5', step: '0.1', min: '0', max: '100' },
        { key: 'concordPct', label: 'Lab Match (%)', type: 'number', placeholder: '91', step: '0.1', min: '0', max: '100' },
        { key: 'lossSaved', label: 'Loss Saved ($/hd)', type: 'number', placeholder: '140', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'heads', label: 'Cattle Monitored', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'lagHrs', label: 'Mean Report Lag', unit: ' hrs', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'basePrev', nextKey: 'endPrev', label: 'Risk / Incidence Δ' },
      { kind: 'avg', source: 'downstream', key: 'concordPct', label: 'Mean Lab Match', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Veterinary Authority', roleResponsibility: 'Outbreak verification, standstill enforcement, and emergency ring vaccination', coordinationCadence: 'Immediate / Weekly' },
      { organization: 'Village Para-Vets / CAHWs', roleResponsibility: 'Active syndromic surveillance, SMS alerts, and farmer guidance', coordinationCadence: 'Weekly' },
      { organization: 'Reference Diagnostic Lab', roleResponsibility: 'PCR / ELISA confirmation, strain typing, and turnaround SLAs', coordinationCadence: 'Bi-weekly' },
    ],
    defaultEthics: [
      { label: 'Non-Stigmatizing Outbreak Reporting', description: 'Village identities protected publicly to prevent concealment and panic sales.' },
      { label: 'Fair Indemnity / Support Link', description: 'Movement standstills paired with emergency fodder or compensation access.' },
      { label: 'Biosafety Sample Transport', description: 'Triple-packaged UN-compliant coolers used for infectious field specimens.' },
      { label: 'Zoonosis Worker PPE', description: 'Gloves, masks, and decontamination mandatory during suspect investigations.' },
    ],
  },
  biosecurity_protocols: {
    hypothesisLabel: 'Biosecurity & Hygiene Compliance Hypothesis',
    sampleALabel: 'Facility / Market / Barn Sample Criteria',
    sampleBLabel: 'Swab, Vector & Compliance Audit Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., FAO Biosecurity (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical Rural' },
      { key: 'measure', label: 'Biosecurity Measure', type: 'text', placeholder: 'Quarantine / CIP / DIP' },
      { key: 'impact', label: 'Pathogen / Spread Cut', type: 'text', placeholder: '-2.1 log CFU, 85% pass' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder cost / drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Protocol Execution)',
      title: 'SOP Adoption, Infrastructure & Cost-per-Head Log',
      addLabel: 'Add Site Audit',
      columns: [
        { key: 'siteId', label: 'Market / Barn ID', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'capacity', label: 'Throughput (hd)', type: 'number', placeholder: '120', min: '0' },
        { key: 'compPct', label: 'SOP Score (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'costHd', label: 'Cost ($/hd)', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
        { key: 'status', label: 'Audit Tier', type: 'select', options: ['Pass', 'Conditional', 'Retrain'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Load Reduction)',
      title: 'Environmental Swab, Vector & Injury Reduction Log',
      addLabel: 'Add Assay Row',
      columns: [
        { key: 'swabId', label: 'Sample / Check', type: 'text', placeholder: 'SWB-01', mono: true },
        { key: 'baseVal', label: 'Pre-SOP Load', type: 'number', placeholder: '100', step: '0.1', min: '0' },
        { key: 'postVal', label: 'Post-SOP Load', type: 'number', placeholder: '18', step: '0.1', min: '0' },
        { key: 'sustainPct', label: '6m Habit Kept (%)', type: 'number', placeholder: '79', step: '0.1', min: '0', max: '100' },
        { key: 'savingUsd', label: 'Loss Saved ($/mo)', type: 'number', placeholder: '320', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capacity', label: 'Throughput Audited', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'compPct', label: 'Mean SOP Score', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'postVal', label: 'Pathogen/Risk Δ' },
      { kind: 'avg', source: 'downstream', key: 'sustainPct', label: 'Mean 6m Adherence', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Market / Cooperative Operators', roleResponsibility: 'Daily disinfection, entry checks, quarantine logs, and maintenance', coordinationCadence: 'Daily' },
      { organization: 'Veterinary Inspectors', roleResponsibility: 'Random swab audits, animal movement permits, and welfare checks', coordinationCadence: 'Monthly' },
      { organization: 'Traders & Transport Associations', roleResponsibility: 'Truck cleaning logs, humane loading ramps, and health passport checks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Food-Safe Sanitizer Standard', description: 'Dairy contact disinfectants meet residue-free approved dilutions.' },
      { label: 'Humane Handling & Loading', description: 'Electric prods banned; shade and water required in holding/quarantine pens.' },
      { label: 'Safe Wastewater Containment', description: 'Disinfectant and dip-tank effluent isolated from wells and streams.' },
      { label: 'Fair Vendor Transition Support', description: 'Practical grace periods and training accompany new market biosecurity rules.' },
    ],
  },
  clinical_therapeutics: {
    hypothesisLabel: 'Clinical, Immunity & Welfare Hypothesis',
    sampleALabel: 'Animal Treatment / Control Cohort Criteria',
    sampleBLabel: 'Clinical, Blood & Welfare Scoring Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'tx', label: 'Protocol / Formulation', type: 'text', placeholder: 'Herbal / probiotic / NSAID' },
      { key: 'effect', label: 'Clinical / Gain Effect', type: 'text', placeholder: '-45% IMI, +180 g/d' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'On-farm field validation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cohort & Dosing)',
      title: 'Animal Enrollment, Regimen & Cost Log',
      addLabel: 'Add Cohort Group',
      columns: [
        { key: 'grpId', label: 'Herd / Arm ID', type: 'text', placeholder: 'CLN-01', mono: true },
        { key: 'arm', label: 'Arm', type: 'select', options: ['Control', 'Treatment A', 'Treatment B', 'Standard'] },
        { key: 'heads', label: 'Animals (#)', type: 'number', placeholder: '24', min: '0' },
        { key: 'costHd', label: 'Cost ($/hd)', type: 'number', placeholder: '4.50', step: '0.1', min: '0' },
        { key: 'adherePct', label: 'Protocol Pass (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Efficacy & Recovery)',
      title: 'Morbidity, Parasite/Antibiotic Cut & Output Log',
      addLabel: 'Add Result Row',
      columns: [
        { key: 'resId', label: 'Period / Lot', type: 'text', placeholder: 'RES-01', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Load', type: 'number', placeholder: '32', step: '0.1', min: '0' },
        { key: 'endVal', label: 'Endline Risk/Load', type: 'number', placeholder: '12', step: '0.1', min: '0' },
        { key: 'gainVal', label: 'ADG / Milk / IgG', type: 'number', placeholder: '14.5', step: '0.1' },
        { key: 'bcr', label: 'Net BCR (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'heads', label: 'Animals Enrolled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean Cost / Head', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Clinical Load Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Net BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Licensed Veterinarian / Clinic', roleResponsibility: 'IACUC supervision, blinded scoring, and emergency rescue treatment', coordinationCadence: 'Bi-weekly' },
      { organization: 'Participating Livestock Farms', roleResponsibility: 'Daily dosing logs, welfare checks, and withholding compliance', coordinationCadence: 'Daily' },
      { organization: 'Diagnostic & Toxicity Lab', roleResponsibility: 'Blood panels, FECRT, SCC, residue LC-MS, and safety verification', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'IACUC Welfare & Pain Relief', description: 'Humane endpoints, anesthesia/NSAIDs, and low-stress handling enforced.' },
      { label: 'Emergency Rescue Treatment', description: 'Control animals receive standard veterinary therapy if clinical signs worsen.' },
      { label: 'AMR & Withdrawal Stewardship', description: 'Milk/meat withdrawal times strictly recorded for every treated animal.' },
      { label: 'Safe Botanical Upper Limits', description: 'Herbal extracts/minerals standardized below toxicity thresholds.' },
    ],
  },
  diagnostics_coldchain: {
    hypothesisLabel: 'Diagnostic / Cold-Chain Performance Hypothesis',
    sampleALabel: 'Device / Depot / Sample Batch Criteria',
    sampleBLabel: 'Gold-Standard Reference Validation Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Preventive Vet Med' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Remote Tropics' },
      { key: 'tool', label: 'Tool / Chain Element', type: 'text', placeholder: 'POC / Thermography / VVM' },
      { key: 'perf', label: 'Sens./Spec. or Excur.', type: 'text', placeholder: '94% sens, <$0.50/test' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Field ambient extremes' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Field Deployment)',
      title: 'Split-Sample Screening, Route & Cost Log',
      addLabel: 'Add Site / Batch',
      columns: [
        { key: 'batchId', label: 'Site / Batch ID', type: 'text', placeholder: 'DX-01', mono: true },
        { key: 'samples', label: 'Samples / Doses (#)', type: 'number', placeholder: '80', min: '0' },
        { key: 'costUnit', label: 'Cost ($/unit)', type: 'number', placeholder: '0.45', step: '0.05', min: '0' },
        { key: 'timeMin', label: 'Time / Delay (min)', type: 'number', placeholder: '8', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Temp / Pass (%)', type: 'number', placeholder: '93', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Lab Agreement)',
      title: 'Sensitivity, Specificity & Seroconversion Log',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'valId', label: 'Assay Run ID', type: 'text', placeholder: 'VAL-01', mono: true },
        { key: 'sensPct', label: 'Sensitivity (%)', type: 'number', placeholder: '92', step: '0.1', min: '0', max: '100' },
        { key: 'specPct', label: 'Specificity (%)', type: 'number', placeholder: '94', step: '0.1', min: '0', max: '100' },
        { key: 'baseWaste', label: 'Baseline Loss (%)', type: 'number', placeholder: '18', step: '0.1', min: '0', max: '100' },
        { key: 'endWaste', label: 'Post Loss (%)', type: 'number', placeholder: '4.5', step: '0.1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'samples', label: 'Total Samples / Doses', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Unit Cost', unit: ' $', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'sensPct', label: 'Mean Sensitivity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseWaste', nextKey: 'endWaste', label: 'Wastage/Excursion Δ' },
    ],
    defaultStakeholders: [
      { organization: 'Regional Diagnostic / Cold-Chain Hub', roleResponsibility: 'Calibration, reference PCR/ELISA, and temperature logger dispatch', coordinationCadence: 'Weekly' },
      { organization: 'Field Vet / Tele-Vet Technicians', roleResponsibility: 'Split-sample screening, cold-box care, and rapid triage logging', coordinationCadence: 'Daily' },
      { organization: 'Device / Vaccine Supplier', roleResponsibility: 'Warranty, VVM replacement, and local reagent supply assurance', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Blinded Gold-Standard Validation', description: 'Field testers blinded to reference lab outcomes during accuracy trials.' },
      { label: 'Immediate Action on Positive Screen', description: 'True-positive zoonoses/mastitis cases referred for care without delay.' },
      { label: 'No Expired Vaccine Use', description: 'Stage 3–4 VVM vials removed immediately from rural circulation.' },
      { label: 'Farmer Result Confidentiality', description: 'Individual herd results shared privately alongside remediation steps.' },
    ],
  },
  one_health_policy: {
    hypothesisLabel: 'One Health, Policy & Incentive Hypothesis',
    sampleALabel: 'Jurisdiction / Service Unit Criteria',
    sampleBLabel: 'Human-Animal-Environment Metrics Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lancet One Health (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., LMIC Rural' },
      { key: 'policy', label: 'Program / Policy', type: 'text', placeholder: 'PPP / Indemnity / KAP' },
      { key: 'outcome', label: 'BCR, Uptake & DALYs', type: 'text', placeholder: 'BCR 3.8×, -30% misuse' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Cross-ministry silos' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Delivery & Costs)',
      title: 'Program Budget, Reach & Compliance Incentive Log',
      addLabel: 'Add Site / Policy',
      columns: [
        { key: 'siteId', label: 'District / Hub ID', type: 'text', placeholder: 'OH-01', mono: true },
        { key: 'farms', label: 'Farms Covered (#)', type: 'number', placeholder: '160', min: '0' },
        { key: 'budgetUsd', label: 'Cost ($/farm/yr)', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'uptakePct', label: 'Uptake / Reach (%)', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
        { key: 'delayHrs', label: 'Response Lag (hrs)', type: 'number', placeholder: '12', step: '1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (One Health Impact)',
      title: 'Loss Avoided, KAP Lift & Recovery Metrics Log',
      addLabel: 'Add Impact Row',
      columns: [
        { key: 'impId', label: 'Cohort ID', type: 'text', placeholder: 'IMP-01', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Score', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Endline Risk/Score', type: 'number', placeholder: '74', step: '0.5', min: '0' },
        { key: 'bcr', label: 'BCR / SROI (×)', type: 'number', placeholder: '3.6', step: '0.1', min: '0' },
        { key: 'recoverMo', label: 'Recovery / Gain', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farms', label: 'Total Farms Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'uptakePct', label: 'Mean Uptake / Reach', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'KAP / Index Shift' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean BCR / SROI', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Public Health & Vet Ministries', roleResponsibility: 'Cross-sector One Health protocols, indemnity funding, and surveillance', coordinationCadence: 'Quarterly' },
      { organization: 'Local CAHW / Extension Dialects Team', roleResponsibility: 'Accessible training media, KAP surveys, and village trust-building', coordinationCadence: 'Monthly' },
      { organization: 'Coops & Insurance Partners', roleResponsibility: 'Compliance bonuses, insured recovery payouts, and open scorecards', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Joint Human-Animal Consent', description: 'Household interviews and herd sampling consent clearly separated and voluntary.' },
      { label: 'Dialect & Low-Literacy Inclusion', description: 'Extension materials delivered in spoken local languages with visual cues.' },
      { label: 'Anti-Punitive Reporting Guarantee', description: 'Good-faith early reporters shielded from arbitrary seizure penalties.' },
      { label: 'Cross-Sector Data Governance', description: 'Shared zoonotic dashboards anonymize individual farms and patients.' },
    ],
  },
};

export function buildCluster5Config(spec: Cluster5ConfigSpec): ProjectInstrumentConfig {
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
