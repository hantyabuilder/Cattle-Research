import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster7Archetype =
  | 'computer_vision_ai'
  | 'iot_hardware_sensors'
  | 'predictive_ml_data'
  | 'digital_platform_erp'
  | 'tech_policy_roadmap';

export interface Cluster7ConfigSpec {
  slug: string;
  archetype: Cluster7Archetype;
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

const ARCHETYPES: Record<Cluster7Archetype, Tpl> = {
  computer_vision_ai: {
    hypothesisLabel: 'Computer Vision & AI Accuracy Hypothesis',
    sampleALabel: 'Dataset / Herd / Camera Setup Criteria',
    sampleBLabel: 'Ground-Truth Reference & Edge Latency Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric.' },
      { key: 'region', label: 'Breed / Region', type: 'text', placeholder: 'e.g., Tropical / Zebu' },
      { key: 'model', label: 'Vision / Audio Model', type: 'text', placeholder: 'YOLO / ViT / CNN' },
      { key: 'metric', label: 'F1 / MAE / mAP', type: 'text', placeholder: 'F1 0.91, MAE 9 kg' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Lighting / occlusion' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dataset & Training)',
      title: 'Split, Breed Diversity & Annotation Audit Log',
      addLabel: 'Add Dataset Split',
      columns: [
        { key: 'splitId', label: 'Cohort / Fold ID', type: 'text', placeholder: 'CV-01', mono: true },
        { key: 'samples', label: 'Frames / Clips (#)', type: 'number', placeholder: '1200', min: '0' },
        { key: 'breeds', label: 'Breeds Cov. (#)', type: 'number', placeholder: '4', min: '1' },
        { key: 'latencyS', label: 'Edge Latency (s)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
        { key: 'tier', label: 'Condition', type: 'select', options: ['Daylight', 'Dim Barn', 'Mud/Rain', 'Mixed'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Validation Performance)',
      title: 'Accuracy, Lead-Time & Field Savings Log',
      addLabel: 'Add Eval Run',
      columns: [
        { key: 'runId', label: 'Test Run ID', type: 'text', placeholder: 'EVAL-01', mono: true },
        { key: 'accPct', label: 'Acc. / F1 / mAP %', type: 'number', placeholder: '91.5', step: '0.1', min: '0', max: '100' },
        { key: 'baseErr', label: 'Baseline Error', type: 'number', placeholder: '22', step: '0.1', min: '0' },
        { key: 'endErr', label: 'Model Error', type: 'number', placeholder: '8.5', step: '0.1', min: '0' },
        { key: 'costUnit', label: 'Cost / Unit ($)', type: 'number', placeholder: '0.12', step: '0.01', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'samples', label: 'Samples Evaluated', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'latencyS', label: 'Mean Edge Latency', unit: ' s', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Accuracy / F1', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseErr', nextKey: 'endErr', label: 'Error Reduction Δ' },
    ],
    defaultStakeholders: [
      { organization: 'Livestock AI Research Lab', roleResponsibility: 'Model training, quantization, cross-breed validation, and open release', coordinationCadence: 'Bi-weekly' },
      { organization: 'Smallholder Cooperatives', roleResponsibility: 'Ground-truth weighing/scoring, consent-based image capture, and testing', coordinationCadence: 'Weekly' },
      { organization: 'Veterinary Clinicians', roleResponsibility: 'Label adjudication for mastitis, lameness, pain, and parasite ground truth', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Informed Image & Audio Consent', description: 'Farm owners consent before cameras/mics record barns or workers.' },
      { label: 'Human Privacy Masking', description: 'Worker faces and license plates blurred automatically at capture edge.' },
      { label: 'Breed & Coat Bias Audit', description: 'Error rates reported separately for native dark-coat and exotic crosses.' },
      { label: 'Non-Punitive Clinical Escalation', description: 'Uncertain AI flags route to human vets rather than automated culling.' },
    ],
  },
  iot_hardware_sensors: {
    hypothesisLabel: 'IoT Hardware, Reliability & Cost Hypothesis',
    sampleALabel: 'Device Prototype / Barn / Pasture Criteria',
    sampleBLabel: 'Field Telemetry, Power & Calibration Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosyst. Eng. (2023)' },
      { key: 'region', label: 'Environment', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'hw', label: 'Sensor / Link Tech', type: 'text', placeholder: 'LoRa / Collar / THI / EC' },
      { key: 'perf', label: 'Uptime, Cost & Save', type: 'text', placeholder: '96% PDR, $22/unit' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Repairability / battery' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Deployment & BOM)',
      title: 'Device BOM, Power Budget & Link Coverage Log',
      addLabel: 'Add Node / Site',
      columns: [
        { key: 'nodeId', label: 'Node / Barn ID', type: 'text', placeholder: 'IOT-01', mono: true },
        { key: 'units', label: 'Units Deployed (#)', type: 'number', placeholder: '20', min: '0' },
        { key: 'bomUsd', label: 'Unit BOM ($)', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'pdrPct', label: 'Uptime / PDR (%)', type: 'number', placeholder: '96', step: '0.1', min: '0', max: '100' },
        { key: 'battMo', label: 'Battery Life (mo)', type: 'number', placeholder: '9', step: '0.5', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Operational Impact)',
      title: 'Resource Saving, Outage Drop & Payback Log',
      addLabel: 'Add Impact Row',
      columns: [
        { key: 'siteId', label: 'Trial Cluster', type: 'text', placeholder: 'CLT-01', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Use', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'postVal', label: 'Sensor-Aided Use', type: 'number', placeholder: '68', step: '0.5', min: '0' },
        { key: 'alertLagS', label: 'Alert / MTTR (m)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'paybackMo', label: 'Payback (mo)', type: 'number', placeholder: '11', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'units', label: 'Total Units Deployed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bomUsd', label: 'Mean Unit BOM', unit: ' $', digits: 2 },
      { kind: 'avg', source: 'upstream', key: 'pdrPct', label: 'Mean Uptime / PDR', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'postVal', label: 'Loss / Energy Δ' },
    ],
    defaultStakeholders: [
      { organization: 'Agri-Tech Hardware Lab', roleResponsibility: 'PCB prototyping, IP65 tropical sealing, and firmware OTA updates', coordinationCadence: 'Bi-weekly' },
      { organization: 'District Electronics Repair Shops', roleResponsibility: 'Modular swap training, solder spares, and local warranty servicing', coordinationCadence: 'Monthly' },
      { organization: 'Host Cattle Farms / Coops', roleResponsibility: 'Daily physical checks, battery logs, and alert-response feedback', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Animal Collar Comfort & Weight', description: 'Wearable hardware stays <1% body weight with chafe checks every 2 weeks.' },
      { label: 'Right-to-Repair Open Schematics', description: 'BOM, gerbers, and spare-part sources published openly without lock-in.' },
      { label: 'E-Waste & Battery Recycling', description: 'LiFePO4/NiMH packs recovered via cooperative deposit-return bins.' },
      { label: 'Low-Stress Virtual Cueing', description: 'Audio tones precede minimal pulses with humane escape-safe training.' },
    ],
  },
  predictive_ml_data: {
    hypothesisLabel: 'Predictive ML & Decision Analytics Hypothesis',
    sampleALabel: 'Historical Series / Satellite / Lab Input Criteria',
    sampleBLabel: 'Out-of-Sample Validation & Economic Value Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Systems (2023)' },
      { key: 'region', label: 'Domain / Basin', type: 'text', placeholder: 'e.g., Southeast Asia' },
      { key: 'algo', label: 'ML / Optimization', type: 'text', placeholder: 'XGBoost / GNN / LP / MIR' },
      { key: 'score', label: 'R² / AUC / MAPE', type: 'text', placeholder: 'AUC 0.87, -14% cost' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder ground truth' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Inputs & Models)',
      title: 'Feature Sources, Horizons & Compute Cost Log',
      addLabel: 'Add Model Run',
      columns: [
        { key: 'modId', label: 'Model / Basin ID', type: 'text', placeholder: 'ML-01', mono: true },
        { key: 'records', label: 'Records (#)', type: 'number', placeholder: '4500', min: '0' },
        { key: 'horizonD', label: 'Horizon (days)', type: 'number', placeholder: '14', min: '0' },
        { key: 'solveS', label: 'Compute Time (s)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
        { key: 'costUsd', label: 'Cost ($/mo/site)', type: 'number', placeholder: '1.50', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Forecast & Margin)',
      title: 'Out-of-Sample Accuracy & Economic Gain Log',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'valId', label: 'Holdout Set', type: 'text', placeholder: 'HO-01', mono: true },
        { key: 'scorePct', label: 'R² / AUC / Acc %', type: 'number', placeholder: '86.5', step: '0.1', min: '0', max: '100' },
        { key: 'baseVal', label: 'Baseline Cost/Err', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'AI-Guided Cost/Err', type: 'number', placeholder: '82', step: '0.5', min: '0' },
        { key: 'gainUsd', label: 'Net Gain ($/hd)', type: 'number', placeholder: '18.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'records', label: 'Total Records Modeled', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'scorePct', label: 'Mean R² / AUC / Acc', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Cost / Error Δ' },
      { kind: 'avg', source: 'downstream', key: 'gainUsd', label: 'Mean Gain / Head', unit: ' $', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Data Science & Agronomy Team', roleResponsibility: 'Pipeline reproducibility, temporal cross-validation, and drift alerts', coordinationCadence: 'Bi-weekly' },
      { organization: 'Dairy / Beef Cooperatives', roleResponsibility: 'Historical milk/price/intake logs and field advisory ground-truthing', coordinationCadence: 'Monthly' },
      { organization: 'Public Vet / Met Agencies', roleResponsibility: 'Open satellite, rainfall, and surveillance data feed stewardship', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'No Black-Box Financial Harm', description: 'Credit/insurance triggers include human appeal paths for basis-risk errors.' },
      { label: 'Algorithmic Fairness Audit', description: 'Model accuracy audited separately for women-led and <3-cow herds.' },
      { label: 'Uncertainty Interval Disclosure', description: 'Forecasts display confidence bands alongside single point estimates.' },
      { label: 'Open Reproducible Benchmarking', description: 'Anonymized validation scripts archived under permissive research licenses.' },
    ],
  },
  digital_platform_erp: {
    hypothesisLabel: 'Software Usability, Traceability & Adoption Hypothesis',
    sampleALabel: 'User Cohort / Cooperative / Value-Chain Criteria',
    sampleBLabel: 'Retention, Audit & Data-Safety Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / ICT4D' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Rural LMIC' },
      { key: 'platform', label: 'Platform / Ledger', type: 'text', placeholder: 'Offline App / Chain / ERP' },
      { key: 'outcome', label: 'SUS, Retention & ROI', type: 'text', placeholder: 'SUS 81, 72% @12m' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Literacy / lock-in' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Rollout & Usage)',
      title: 'Pilot Sites, Users, Costs & Offline Sync Log',
      addLabel: 'Add Pilot Site',
      columns: [
        { key: 'siteId', label: 'Coop / Hub ID', type: 'text', placeholder: 'APP-01', mono: true },
        { key: 'users', label: 'Active Users (#)', type: 'number', placeholder: '140', min: '0' },
        { key: 'susScore', label: 'SUS Usability (0–100)', type: 'number', placeholder: '79', step: '0.5', min: '0', max: '100' },
        { key: 'opexUsd', label: 'Opex ($/user/yr)', type: 'number', placeholder: '2.2', step: '0.1', min: '0' },
        { key: 'offlineOk', label: 'Sync Pass (%)', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Retention & Trust)',
      title: '12-Month Retention, Audit Speed & Margin Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'cohId', label: 'Cohort ID', type: 'text', placeholder: 'COH-01', mono: true },
        { key: 'retPct', label: '6–12m Retention (%)', type: 'number', placeholder: '74', step: '0.5', min: '0', max: '100' },
        { key: 'baseLag', label: 'Pre-App Lag / Err', type: 'number', placeholder: '48', step: '0.5', min: '0' },
        { key: 'postLag', label: 'Post-App Lag / Err', type: 'number', placeholder: '6', step: '0.5', min: '0' },
        { key: 'premPct', label: 'Value Lift (%)', type: 'number', placeholder: '12.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'users', label: 'Total Active Users', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'susScore', label: 'Mean SUS Score', unit: '', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean 6–12m Retention', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseLag', nextKey: 'postLag', label: 'Lag / Error Δ' },
    ],
    defaultStakeholders: [
      { organization: 'Coop Management & Enumerators', roleResponsibility: 'Onboarding, offline sync QA, payout reconciliation, and support desk', coordinationCadence: 'Weekly' },
      { organization: 'Open-Source Software Team', roleResponsibility: 'Accessibility, local-dialect strings, security patching, and data exports', coordinationCadence: 'Bi-weekly' },
      { organization: 'Smallholder Farmer Council', roleResponsibility: 'UX co-design, consent governance, and data-ownership oversight', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Farmer Data Ownership & Export', description: 'One-click CSV/JSON export and deletion rights guaranteed for members.' },
      { label: 'Zero Predatory Data Brokerage', description: 'Farm records never sold to lenders or traders without opt-in consent.' },
      { label: 'Low-Literacy & Dialect UX', description: 'Iconic visual flows and local audio prompts verified before release.' },
      { label: 'Human Safety Escalation', description: 'AI vet chatbots clearly mark uncertainty and link licensed clinics.' },
    ],
  },
  tech_policy_roadmap: {
    hypothesisLabel: 'Digital Governance & Open-PLF Roadmap Hypothesis',
    sampleALabel: 'Jurisdiction / Platform / Pillar Scope Criteria',
    sampleBLabel: 'Fairness, Cost-Cut & Macro Adoption Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Digital Ag. Policy' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Global South' },
      { key: 'lever', label: 'Governance / Tech Lever', type: 'text', placeholder: 'Data trust / Open PLF' },
      { key: 'target', label: 'Adoption & Cost Cut', type: 'text', placeholder: '-45% TCO, BCR 3.2×' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Vendor lock-in' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Investment & Governance)',
      title: 'Pillar Budget, Reach & Compliance Audit Log',
      addLabel: 'Add Pillar / Clause',
      columns: [
        { key: 'pilId', label: 'Pillar / App ID', type: 'text', placeholder: 'POL-01', mono: true },
        { key: 'budgetM', label: 'Budget ($M)', type: 'number', placeholder: '8.5', step: '0.5', min: '0' },
        { key: 'farmsK', label: 'Farms (k)', type: 'number', placeholder: '30', step: '1', min: '0' },
        { key: 'fairPct', label: 'Fairness / Pass (%)', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
        { key: 'levRatio', label: 'Co-Finance (×)', type: 'number', placeholder: '2.1', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Strategic Targets)',
      title: 'TCO Reduction, Adoption & Macro BCR Log',
      addLabel: 'Add Milestone Row',
      columns: [
        { key: 'yrId', label: 'Milestone / Group', type: 'text', placeholder: '2035', mono: true },
        { key: 'baseCost', label: 'Baseline TCO / Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newCost', label: 'Open-PLF TCO / Risk', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'adoptPct', label: 'Target Uptake (%)', type: 'number', placeholder: '62', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Macro BCR (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'budgetM', label: 'Total Planned Budget', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'fairPct', label: 'Mean Compliance / Pass', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCost', nextKey: 'newCost', label: 'TCO / Risk Reduction Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Macro BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Digital Agriculture Ministry', roleResponsibility: 'Open-data standards, privacy rules, and rural connectivity budgets', coordinationCadence: 'Semi-annual' },
      { organization: 'Open-Hardware / PLF Coalition', roleResponsibility: 'Shared specs, FAIR datasets, and district repair-hub accreditation', coordinationCadence: 'Quarterly' },
      { organization: 'Farmer Unions & Privacy Counsel', roleResponsibility: 'Data-trust legal audits, opt-in consent rules, and tariff impact reviews', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Digital Sovereignty Safeguard', description: 'National cattle datasets remain governed locally under open standards.' },
      { label: 'Smallholder Equity Mandate', description: 'Shared village-tier tech prioritized over debt-heavy single-cow gear.' },
      { label: 'No Monopoly Royalty Locks', description: 'Publicly funded AI models and sensors published under open licenses.' },
      { label: 'Transparent Policy Simulation', description: 'Assumptions and error bands published alongside tariff/subsidy briefs.' },
    ],
  },
};

export function buildCluster7Config(spec: Cluster7ConfigSpec): ProjectInstrumentConfig {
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
