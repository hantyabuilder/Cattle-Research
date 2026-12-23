import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster55Archetype =
  | 'computer_vision_bcs_weight_lameness'
  | 'acoustic_thermal_collar_mastitis_iot'
  | 'predictive_rations_forage_epidemic'
  | 'finance_insurance_supplychain_ai'
  | 'local_voice_ethics_open_infrastructure';

export interface Cluster55ConfigSpec {
  slug: string;
  archetype: Cluster55Archetype;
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

const ARCHETYPES: Record<Cluster55Archetype, Tpl> = {
  computer_vision_bcs_weight_lameness: {
    hypothesisLabel: 'Offline CV Weight, Mobile BCS, Calving Video, Drone Herds, Muzzle ID, Open Images, Weed ID, Gait, Dung & Fly AI Hypothesis',
    sampleALabel: 'Phone Weigh / BCS / Calving Video / Drone Herd / Muzzle ID / Dataset / Weed ID / Gait / Dung / Fly Scan',
    sampleBLabel: 'Error/Price-Gap/Lead Cut %, Accuracy / Top-1 / F1 %, Scan Time & Breed Generalization',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric.' },
      { key: 'model', label: 'Vision Model', type: 'text', placeholder: 'YOLOv8n / Edge Depth CNN' },
      { key: 'data', label: 'Dataset / Herd', type: 'text', placeholder: '5k–50k tropical imgs' },
      { key: 'gain', label: 'Metric Δ', type: 'text', placeholder: '±3.2% wt, 97% F1' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Hump / shade / glare' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Vision Datasets & Devices)',
      title: 'Images/Frames, Latency ms, Model MB & Vision Domain',
      addLabel: 'Add CV Evaluation',
      columns: [
        { key: 'cvId', label: 'Model / Site', type: 'text', placeholder: 'CV-01', mono: true },
        { key: 'imgN', label: 'Labeled Cattle/Imgs', type: 'number', placeholder: '1800', step: '100', min: '1' },
        { key: 'latMs', label: 'On-Device (ms)', type: 'number', placeholder: '140', step: '10', min: '1' },
        { key: 'sizeMb', label: 'Footprint (MB)', type: 'number', placeholder: '14', step: '1', min: '1' },
        { key: 'kind', label: 'Task', type: 'select', options: ['Liveweight / BCS / Muzzle ID', 'Calving Video / Gait Lameness', 'Drone Herd Count / Open Dataset', 'Leaf Weed / Dung / Fly-Trap CV'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accuracy & Field Edge)',
      title: 'Error/Delay/Spray Cut, F1/Accuracy % & Margin/Price +%',
      addLabel: 'Add Field Benchmark',
      columns: [
        { key: 'fbId', label: 'Breed / Barn', type: 'text', placeholder: 'BALI-ZEBU', mono: true },
        { key: 'baseVal', label: 'Eyeball / Baseline Err.', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Edge-AI Error / Lag', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'accPct', label: 'F1 / Precision %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'valAdd', label: 'Farmer Gain (+%)', type: 'number', placeholder: '19', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'imgN', label: 'Images / Cattle Tested', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'sizeMb', label: 'Mean App Footprint', unit: ' MB', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Error / Lag / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Vision Accuracy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Smallholders & Para-Vets', roleResponsibility: 'Testing offline phone camera apps in dusty muddy barns with zero internet signal', coordinationCadence: 'Weekly' },
      { organization: 'Tropical Agri-AI Engineers', roleResponsibility: 'Quantizing mobile-ready weights across native zebu humps and dim stall lighting', coordinationCadence: 'Monthly' },
      { organization: 'Village Markets & Insurers', roleResponsibility: 'Accepting CV weights and anti-spoof muzzle biometrics for fair pricing & policies', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Work 100% Offline in Low-Spec Phones', description: 'Run quantized edge models smoothly on $80 Android devices without cloud fees.' },
      { label: 'Train on Diverse Tropical Breeds', description: 'Include humped Bali, Ongole, and crossbred cows preventing Western breed bias.' },
      { label: 'Consent Before Capturing Herd Images', description: 'Share open datasets cleanly with farmer permission and zero GPS leaks.' },
      { label: 'Never Replace Veterinary Judgment', description: 'Pair lameness and weed alerts clearly with local para-vet confirmation.' },
    ],
  },
  acoustic_thermal_collar_mastitis_iot: {
    hypothesisLabel: 'LoRaWAN Tags, Cough AI, Heat ML, Thermal Gates, Edge Climate, Optical Milk, Flow Meters, Digester & Workshop IoT Hypothesis',
    sampleALabel: 'LoRa Tag / Cough AI / Heat ML / Thermal Gate / Solar Node / Optical Milk / Flow / AD Sensor / Local PCB / SARA Collar',
    sampleBLabel: 'Theft/Abx/Spoil/Cost Cut %, Sensitivity / Battery Life, Lead Hours & Repairability',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sensors / Smart Ag.' },
      { key: 'node', label: 'IoT / Sensor', type: 'text', placeholder: 'LoRaWAN / Thermal / MEMS' },
      { key: 'power', label: 'Power / Link', type: 'text', placeholder: 'Solar 5 yr / 8 km LoRa' },
      { key: 'gain', label: 'Detection Δ', type: 'text', placeholder: '48 hr lead, >96% Sens.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dust / battery / repair' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Frugal Hardware Fleet)',
      title: 'Nodes Deployed, Unit Cost $, Battery Yr/Months & Track Log',
      addLabel: 'Add Sensor Fleet',
      columns: [
        { key: 'ioId', label: 'Node / Village', type: 'text', placeholder: 'IOT-01', mono: true },
        { key: 'nodN', label: 'Sensors (n)', type: 'number', placeholder: '120', min: '1' },
        { key: 'costUsd', label: 'BOM Cost ($/u)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'lifeMo', label: 'Battery Life (mo)', type: 'number', placeholder: '48', step: '3', min: '1' },
        { key: 'kind', label: 'Sensing Layer', type: 'select', options: ['LoRaWAN / Solar Collar / Calf Scale', 'Cough Acoustic / Thermal Mastitis Gate', 'Optical Milk / Digester / Flow Meter', 'Heat Activity / SARA / Local Open PCB'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Early Detection & Uptime)',
      title: 'Loss/Abx/Cost Cut, Sensitivity/Uptime % & Lead Hours',
      addLabel: 'Add Telemetry Audit',
      columns: [
        { key: 'taId', label: 'Season / Alert', type: 'text', placeholder: 'MON-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Sensor-Guided', type: 'number', placeholder: '31', step: '1', min: '0' },
        { key: 'senPct', label: 'Sensitivity / Uptime %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'leadHr', label: 'Warning Lead (hr)', type: 'number', placeholder: '42', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'nodN', label: 'IoT Nodes Deployed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Node Cost', unit: ' $', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Abx / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'senPct', label: 'Mean Sensitivity / Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Vocational Electronics Shops', roleResponsibility: 'Assembling socketed open-IoT LoRa boards and servicing solar ear tags cheaply', coordinationCadence: 'Monthly' },
      { organization: 'Village Dairy Chilling Co-Ops', roleResponsibility: 'Hosting shared thermal mastitis gates, optical purity probes, and LoRa receivers', coordinationCadence: 'Daily' },
      { organization: 'Barn Keepers & Night Watchmen', roleResponsibility: 'Responding fast to instant geofence, dehydration, cough, and heat SMS triggers', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Design for Rural Repairability', description: 'Use socketed common parts and open schematics avoiding locked e-waste.' },
      { label: 'Humane Lightweight Ear & Neck Tags', description: 'Cap collar and tag mass safely preventing skin chafing or ear tearing.' },
      { label: 'Share Expensive Gates Cooperatively', description: 'Place thermal and optical scanners at village vats so everyone benefits.' },
      { label: 'Zero Unannounced Cloud Lock-Ins', description: 'Store raw telemetry locally on farm/co-op nodes with zero mandatory subscriptions.' },
    ],
  },
  predictive_rations_forage_epidemic: {
    hypothesisLabel: 'Daily AI Rations, Satellite Grass, Market Epidemics, Maintenance AI, Digital Twins, Surplus AI, NLP & Soil-C AI Hypothesis',
    sampleALabel: 'Least-Cost Ration / Grass Forecast / Market Epi / Uptime AI / Twin / Cheese AI / Mating AI / NLP Radar / Policy',
    sampleBLabel: 'Feed/Fuel/MRV/Lag Cut %, Forecast R2 / AUC %, Early Lead Days & IOFC / Profit Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / Prev. Vet.' },
      { key: 'algo', label: 'Predictive AI', type: 'text', placeholder: 'LP / SAR-ML / GNN / NLP' },
      { key: 'horizon', label: 'Horizon / Scope', type: 'text', placeholder: '7–30 d / 14 markets' },
      { key: 'gain', label: 'Forecast Δ', type: 'text', placeholder: 'R2=0.90, -22% feed $' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Sparse labels / cloud' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Predictive Pipelines)',
      title: 'Farms/Markets Served, Model R2/AUC, Horizon d & Domain',
      addLabel: 'Add Forecast Model',
      columns: [
        { key: 'pmId', label: 'Pipeline / Region', type: 'text', placeholder: 'PRD-01', mono: true },
        { key: 'srvN', label: 'Farms / Markets', type: 'number', placeholder: '260', min: '1' },
        { key: 'fitVal', label: 'Skill (R2 or AUC)', type: 'number', placeholder: '0.89', step: '0.02', min: '0', max: '1' },
        { key: 'horD', label: 'Forecast Lead (d)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'kind', label: 'Model Domain', type: 'select', options: ['Least-Cost AI Rations / Mating', 'Satellite Grass / Soil-C MRV AI', 'Epidemic GNN / Helpline NLP / Citizen', 'Co-Op Twin / Surplus / Chiller Uptime'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Decision Value)',
      title: 'Cost/Spoil/Risk Cut, Decision Hit % & Net Margin Lift +%',
      addLabel: 'Add Decision Audit',
      columns: [
        { key: 'daId', label: 'Quarter / Wave', type: 'text', placeholder: 'Q3-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Lag', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'AI-Guided Cost/Lag', type: 'number', placeholder: '68', step: '1', min: '0' },
        { key: 'hitPct', label: 'Alert Precision %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'mgnAdd', label: 'IOFC / Margin +%', type: 'number', placeholder: '24', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'srvN', label: 'Farms / Markets Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'fitVal', label: 'Mean Skill (R2 / AUC)', unit: '', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Lag / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'mgnAdd', label: 'Mean Margin / IOFC Lift', unit: ' +%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Ration & Cheese Planners', roleResponsibility: 'Updating daily local price feeds and balancing flush milk into aged cheese runs', coordinationCadence: 'Weekly' },
      { organization: 'District Epidemiology & Helpline Teams', roleResponsibility: 'Triaging NLP disease clusters and market-network vaccination choke points swiftly', coordinationCadence: 'Daily' },
      { organization: 'Satellite & Soil MRV Scientists', roleResponsibility: 'Calibrating cloud-free grass biomass and carbon estimates for small paddocks', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Explainable Actionable Forecasts', description: 'Show clear local feed substitutions or ring clinics, not opaque black-box numbers.' },
      { label: 'Mask Individual Farm Locations in Radar', description: 'Share village disease heatmaps without exposing stigmatizing household pins.' },
      { label: 'Ground-Truth Against Local Fields', description: 'Verify satellite biomass and carbon predictions physically each monsoon.' },
      { label: 'Test Policy Simulators Transparently', description: 'Publish subsidy simulation assumptions openly for farmer federation review.' },
    ],
  },
  finance_insurance_supplychain_ai: {
    hypothesisLabel: 'AI Credit Scoring, Milk-Truck Routing, Shared Co-Op IoT, Weather Payouts, Cyber Resilience, Price AI & Peer Adoption Hypothesis',
    sampleALabel: 'Credit AI / Truck Route / Co-Op IoT Share / Drought Payout / Cyber Shield / Price Negotiator / Peer Village',
    sampleBLabel: 'Fuel/Basis/Rate Cut %, Access/Renew/Adopt Lift %, NPL <2% & Payout Hours',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / FinTech' },
      { key: 'tool', label: 'Digital System', type: 'text', placeholder: 'Credit AI / VRP / Drought' },
      { key: 'reach', label: 'Co-Op Scale', type: 'text', placeholder: '300–4,000 farms' },
      { key: 'gain', label: 'Finance / Ops Δ', type: 'text', placeholder: '<2% NPL, -22% fuel' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Blackouts / literacy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Co-Op Digital Rails)',
      title: 'Members Reached, Transaction $k, Payout/Route Lag & Track',
      addLabel: 'Add Digital Rail',
      columns: [
        { key: 'drId', label: 'Co-Op / Route', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'memN', label: 'Farmers Served', type: 'number', placeholder: '450', step: '25', min: '1' },
        { key: 'valK', label: 'Volume ($k/yr)', type: 'number', placeholder: '320', step: '20', min: '0' },
        { key: 'lagHr', label: 'Turnaround (hr)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'kind', label: 'Rail Type', type: 'select', options: ['AI Herd Credit / Drought Payouts', 'Milk-Truck VRP / Price Aggregator', 'Shared Co-Op IoT Cost Sharing', 'Cyber Shield / Peer Adoption'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Inclusion & Uptime)',
      title: 'Cost/Fuel/Basis Cut, Retain/Uptime % & Access/Price Lift +%',
      addLabel: 'Add Quarter Audit',
      columns: [
        { key: 'qaId', label: 'Quarter', type: 'text', placeholder: 'Q4-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Fuel', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'AI-Optimized', type: 'number', placeholder: '66', step: '1', min: '0' },
        { key: 'retPct', label: 'Retain / Uptime %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'accAdd', label: 'Price / Access +%', type: 'number', placeholder: '28', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'memN', label: 'Smallholders Connected', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'valK', label: 'Annual Flow Tracked', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Fuel / Basis Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retention / Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Microfinance & InsurTech Partners', roleResponsibility: 'Accepting verified digital milk and calving logs as collateral with fair caps', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Truck & Co-Op Dispatchers', roleResponsibility: 'Running dynamic route optimizers and hardened offline-first bookkeeping servers', coordinationCadence: 'Daily' },
      { organization: 'Village Youth Digital Champions', roleResponsibility: 'Coaching elders and women on fair-price negotiators and mobile wallet safety', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'No Predatory AI Credit Traps', description: 'Cap micro-loan interest and enforce human appeal before automated denials.' },
      { label: 'Keep Books Working During Blackouts', description: 'Run offline-first local ledgers so milk payouts never stall in network drops.' },
      { label: 'Transparent Fair Price Benchmarks', description: 'Show clear grade formulas empowering smallholders at live cattle markets.' },
      { label: 'Invest in Youth Peer Support', description: 'Fund local village champions instead of dropping cold apps without support.' },
    ],
  },
  local_voice_ethics_open_infrastructure: {
    hypothesisLabel: 'Dialect Voice AI, Illustrated Guides, Federated Learning, First-Time UX, Gamified Vet Quizzes, Bias, APIs & Charters Hypothesis',
    sampleALabel: 'Voice AI / Dialect Flipbook / Federated AI / Farmer UX / Vet Quiz / Bias Fix / Open API / Data Charter / Master',
    sampleBLabel: 'Cost/Bias/Double-Entry Cut %, Retain/Ownership 100%, Models/Co-Ops # & Profit +35%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., ICT4D / CHI / AI Soc.' },
      { key: 'focus', label: 'DPI / Ethics', type: 'text', placeholder: 'Voice / UX / Federated / API' },
      { key: 'users', label: 'Cohort Size', type: 'text', placeholder: '200–2,500 users' },
      { key: 'gain', label: 'Impact Δ', type: 'text', placeholder: '100% own, -70% cost' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dialect / trust' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Digital Public Infrastructure)',
      title: 'Users/Co-Ops, Languages/Models, Compliance % & Domain',
      addLabel: 'Add DPI Component',
      columns: [
        { key: 'dpId', label: 'Module / Co-Op', type: 'text', placeholder: 'DPI-01', mono: true },
        { key: 'usrN', label: 'Farmers / Co-Ops', type: 'number', placeholder: '500', step: '25', min: '1' },
        { key: 'modN', label: 'Dialects / Models', type: 'number', placeholder: '6', min: '1' },
        { key: 'ownPct', label: 'Data Ownership %', type: 'number', placeholder: '100', min: '0', max: '100' },
        { key: 'kind', label: 'DPI Pillar', type: 'select', options: ['Dialect Voice AI / Illustrated Guides', 'First-Time Farmer UX / Vet Quizzes', 'Federated Privacy / Bias Audits', 'Open Vet APIs / Data Charter / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adoption & Sovereignty)',
      title: 'Bias/Error/Cost Cut, Retention/Trust % & Adoption Lift ×',
      addLabel: 'Add Usability Audit',
      columns: [
        { key: 'uaId', label: 'Wave / Release', type: 'text', placeholder: 'REL-26', mono: true },
        { key: 'baseVal', label: 'Baseline Bias/Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Frugal DPI Metric', type: 'number', placeholder: '26', step: '1', min: '0' },
        { key: 'retPct', label: '6-Mo Retain / Trust %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'adpAdd', label: 'Profit / Usage Lift +%', type: 'number', placeholder: '36', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'usrN', label: 'Users / Co-Ops Empowered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'ownPct', label: 'Mean Co-Op Ownership', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Bias / Cost / Error Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean 6-Mo Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Farmer Cooperative Data Trusts', roleResponsibility: 'Governing federated training permissions, open API keys, and fair revenue terms', coordinationCadence: 'Quarterly' },
      { organization: 'Rural UX & Dialect Linguists', roleResponsibility: 'Co-designing voice assistants and vet-verified pictorial guides with village elders', coordinationCadence: 'Monthly' },
      { organization: 'Public Agri-AI Commons Maintainers', roleResponsibility: 'Auditing breed bias and publishing free tropical model repositories cleanly', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Cooperatives Own Their Digital Data', description: 'Enforce binding charters banning corporate sale of private farmer records.' },
      { label: 'Respect Every Local Dialect & Literacy Level', description: 'Deliver warm voice-first and visual interfaces excluding nobody.' },
      { label: 'Audit Algorithmic Bias Continuously', description: 'Test vision and clinical models equally across small native zebu breeds.' },
      { label: 'Build Open Interoperable Public Rails', description: 'Reject closed vendor lock-in via standard open national veterinary APIs.' },
    ],
  },
};

export function buildCluster55Config(spec: Cluster55ConfigSpec): ProjectInstrumentConfig {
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
