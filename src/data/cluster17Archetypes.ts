import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster17Archetype =
  | 'zoonotic_surveillance'
  | 'amr_residue_stewardship'
  | 'food_safety_hygiene'
  | 'vector_waste_sanitation'
  | 'onehealth_policy_bridge';

export interface Cluster17ConfigSpec {
  slug: string;
  archetype: Cluster17Archetype;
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

const ARCHETYPES: Record<Cluster17Archetype, Tpl> = {
  zoonotic_surveillance: {
    hypothesisLabel: 'Zoonotic Detection & Spillover Reduction Hypothesis',
    sampleALabel: 'Community / Herd / Wildlife / Market Surveillance Scope',
    sampleBLabel: 'Prevalence, Alert Lag, Sensitivity & Human Risk Cut',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., One Health / EID' },
      { key: 'pathogen', label: 'Zoonosis', type: 'text', placeholder: 'TB / Brucella / Lepto' },
      { key: 'method', label: 'Surveillance Tool', type: 'text', placeholder: 'IGRA / MAT / Mobile' },
      { key: 'metric', label: 'Prev / Lag / Cut', type: 'text', placeholder: '-64% risk, 2× detect' },
      { key: 'gap', label: 'Sector Gap', type: 'text', placeholder: 'Clinic–vet link' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Surveillance Cohort)',
      title: 'Sites, Animals/Humans Screened, Lag & Unit Cost Log',
      addLabel: 'Add Site / Batch',
      columns: [
        { key: 'siteId', label: 'Site / Village', type: 'text', placeholder: 'OHS-01', mono: true },
        { key: 'smpN', label: 'Screened (n)', type: 'number', placeholder: '120', min: '0' },
        { key: 'prevPct', label: 'Baseline Prev. (%)', type: 'number', placeholder: '6.5', step: '0.2', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/test)', type: 'number', placeholder: '4.5', step: '0.2', min: '0' },
        { key: 'host', label: 'Interface', type: 'select', options: ['Dairy / Raw Milk', 'Abattoir / Market', 'Wetland / Wildlife', 'Village Kader'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Spillover & Detection)',
      title: 'Human/Herd Risk Drop, Lag Cut & Referral Compliance',
      addLabel: 'Add Round Row',
      columns: [
        { key: 'rndId', label: 'Round / Period', type: 'text', placeholder: 'R02', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Managed Risk/Lag', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'detPct', label: 'Detect / Vacc. %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Health BCR (×)', type: 'number', placeholder: '3.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Total Screened', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'prevPct', label: 'Mean Baseline Prev.', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Risk / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'detPct', label: 'Detect / Vacc. Cov.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Public Health Clinic', roleResponsibility: 'Human serology, PEP rabies care, and joint fever/abortion alerts', coordinationCadence: 'Bi-weekly' },
      { organization: 'Veterinary Field Surveillance', roleResponsibility: 'TB/Brucella screening, ring vaccination, and market mobile labs', coordinationCadence: 'Weekly' },
      { organization: 'Village Health Volunteers', roleResponsibility: 'Early unusual-illness reporting and culturally sensitive outreach', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Human Consent & Confidentiality', description: 'Zoonotic patient test results kept strictly confidential with free referral.' },
      { label: 'Zero Punitive Quarantine Fear', description: 'Positive herds offered indemnity/milk-boiling options rather than stigma.' },
      { label: 'Safe BSL Sample Transport', description: 'Anthrax, TB, and rabies specimens packed under UN-certified triple seal.' },
      { label: 'Wildlife Conservation Harmony', description: 'Spillover controls prioritize vaccination and fencing, not wildlife culls.' },
    ],
  },
  amr_residue_stewardship: {
    hypothesisLabel: 'AMR, Residue & Botanical Replacement Hypothesis',
    sampleALabel: 'Manure / Milk / Fat / Drug-Store / Botanical Study',
    sampleBLabel: 'ARG/Residue Cut, MRL Pass %, ABX Drop & Cure Rate',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sci. Total Environ.' },
      { key: 'target', label: 'Hazard / Agent', type: 'text', placeholder: 'ESBL / Heavy Metal / AFB1' },
      { key: 'method', label: 'Intervention / Assay', type: 'text', placeholder: 'Botanical / LFA / ICP-MS' },
      { key: 'metric', label: 'Cut / Pass / Cost', type: 'text', placeholder: '-65% ABX, 98% MRL' },
      { key: 'gap', label: 'Safety Gap', type: 'text', placeholder: 'Farmer compliance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Sampling & Exposure)',
      title: 'Batches/Animals Tested, Baseline Violation & Test Cost',
      addLabel: 'Add Sample Batch',
      columns: [
        { key: 'btId', label: 'Batch / Site', type: 'text', placeholder: 'AMR-01', mono: true },
        { key: 'smpN', label: 'Samples (n)', type: 'number', placeholder: '80', min: '0' },
        { key: 'violPct', label: 'Base Viol. / Pos. %', type: 'number', placeholder: '18', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/assay)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
        { key: 'matrix', label: 'Matrix', type: 'select', options: ['Raw Milk / AFM1', 'Manure / Soil', 'Meat / Feed', 'Drug / Strip'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Residue & AMR Drop)',
      title: 'Baseline vs. Mitigated Load, Codex/MRL Pass & Cure %',
      addLabel: 'Add Result Row',
      columns: [
        { key: 'resId', label: 'Arm / Period', type: 'text', placeholder: 'MIT-01', mono: true },
        { key: 'baseVal', label: 'Baseline Load/ABX', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Mitigated Load/ABX', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Codex / MRL Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'curePct', label: 'Cure / Comply %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Total Samples Audited', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'violPct', label: 'Mean Base Violation', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'AMR / Residue Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Codex / MRL Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Residue & AMR Reference Lab', roleResponsibility: 'LC-MS/ICP-MS metal, pesticide, AFM1, and ESBL/ARG qPCR panels', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Coop Quality Officers', roleResponsibility: 'Bulk-tank antibiotic dipsticks, red-band withdrawal tracking, and fines', coordinationCadence: 'Weekly' },
      { organization: 'Vet Pharmacy Regulators', roleResponsibility: 'Counterfeit drug sweeps, prescription logs, and safe expired disposal', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Tainted School Milk', description: 'AFM1 and antibiotic-positive batches strictly blocked from child programs.' },
      { label: 'Withdrawal Income Safety', description: 'Coops offset discarded milk temporarily to reward honest reporting.' },
      { label: 'Independent Assay Blindness', description: 'Fake-drug and residue audits blind lab staff to supplier brand names.' },
      { label: 'Safe Sharp & Drug Disposal', description: 'Expired antimicrobials and needles collected without dumping in waterways.' },
    ],
  },
  food_safety_hygiene: {
    hypothesisLabel: 'Microbial Kill, Cold-Chain & Hygiene Certification Hypothesis',
    sampleALabel: 'Pasteurizer / UV-C / Can / Vendor / Offal / Abattoir',
    sampleBLabel: 'Log Reduction, Shelf Gain, Pass % & Unit Cost Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Control / JFP' },
      { key: 'node', label: 'Food Node', type: 'text', placeholder: 'Hub / Market / Abattoir' },
      { key: 'tech', label: 'Hygiene Control', type: 'text', placeholder: 'HTST / UV-C / SS Can' },
      { key: 'metric', label: 'Log Kill / Pass / $', type: 'text', placeholder: '5-log, 94% pass' },
      { key: 'gap', label: 'Adoption Gap', type: 'text', placeholder: 'Off-grid cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Hygiene Intervention)',
      title: 'Sites/Vendors, Throughput, Capex/Cost & Baseline Load',
      addLabel: 'Add Site / Unit',
      columns: [
        { key: 'utId', label: 'Site / Vendor ID', type: 'text', placeholder: 'FSF-01', mono: true },
        { key: 'unitsN', label: 'Units / Vendors', type: 'number', placeholder: '24', min: '0' },
        { key: 'baseLog', label: 'Base TPC/Coli (log)', type: 'number', placeholder: '6.2', step: '0.1', min: '0' },
        { key: 'costUnit', label: 'Cost ($/L or unit)', type: 'number', placeholder: '0.06', step: '0.02', min: '0' },
        { key: 'node', label: 'Channel', type: 'select', options: ['Milk Hub / UV-C', 'Wet Market / Ice', 'Mini-Abattoir', 'Consumer / Blood'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety Outcome)',
      title: 'Pathogen/Burden Reduction, Audit Pass & Shelf/Sales Gain',
      addLabel: 'Add Verification Row',
      columns: [
        { key: 'vfId', label: 'Batch / Wave', type: 'text', placeholder: 'B01', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Load', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Sanitized Risk/Load', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Hygiene Pass (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'gainPct', label: 'Sales / Shelf + %', type: 'number', placeholder: '18', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'unitsN', label: 'Total Units / Vendors', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'baseLog', label: 'Mean Base Load (log)', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Pathogen / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Hygiene Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Municipal Food Safety Office', roleResponsibility: 'Star-rating stall checks, ice/water sampling, and slaughter QA', coordinationCadence: 'Monthly' },
      { organization: 'Wet-Market & Hub Associations', roleResponsibility: 'Stainless can swaps, offal demos, and peer hygiene mentoring', coordinationCadence: 'Bi-weekly' },
      { organization: 'Food Microbiology Lab', roleResponsibility: 'HTST/UV-C log-kill curves, fermented cultures, and rendering checks', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Upgrade Over Eviction', description: 'Informal beef vendors receive affordable gear before punitive fines.' },
      { label: 'Food-Grade Contact Materials', description: 'Unsafe recycled plastic jugs phased out strictly for stainless milk cans.' },
      { label: 'Transparent Vendor Ratings', description: 'Simple visual star cards help urban families pick safe stalls instantly.' },
      { label: 'UV-C Eye/Skin Shielding', description: 'Solar UV cabinets interlock safely so lamps shut off when opened.' },
    ],
  },
  vector_waste_sanitation: {
    hypothesisLabel: 'Environmental Sanitation, Vector & Biosecurity Hypothesis',
    sampleALabel: 'Compost / Fly / Rodent / Reed-Bed / Air / Carcass Site',
    sampleBLabel: 'Pathogen/Vector Cut, Air/Water Safety & Cost/Farm',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Water Res. / Vet. Par.' },
      { key: 'hazard', label: 'Vector / Effluent', type: 'text', placeholder: 'Fly / Crypto / Disinf.' },
      { key: 'control', label: 'Barrier / Treatment', type: 'text', placeholder: 'Reed-Bed / Silo / Vent' },
      { key: 'metric', label: 'Cut / Temp / Log', type: 'text', placeholder: '58°C 5d, -82% fly' },
      { key: 'gap', label: 'Field Gap', type: 'text', placeholder: 'Rural upkeep' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barrier / Treatment)',
      title: 'Sites, Hold/Exposure Spec, Capex & Hazard Load',
      addLabel: 'Add Site / Unit',
      columns: [
        { key: 'snId', label: 'Site / Unit ID', type: 'text', placeholder: 'SAN-01', mono: true },
        { key: 'sitesN', label: 'Barns / Sites', type: 'number', placeholder: '12', min: '0' },
        { key: 'specVal', label: 'Days/Temp/Depth', type: 'number', placeholder: '56', step: '0.5', min: '0' },
        { key: 'capexUsd', label: 'Cost ($/site)', type: 'number', placeholder: '420', step: '10', min: '0' },
        { key: 'type', label: 'Target', type: 'select', options: ['Compost / Carcass', 'Reed-Bed / Water', 'Fly / Rodent / Bird', 'Barn Air / Autoclave'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Kill & Safety)',
      title: 'Vector/Egg/Runoff Drop, Ecosystem & Worker Safety Pass',
      addLabel: 'Add Test Row',
      columns: [
        { key: 'tsId', label: 'Test / Site ID', type: 'text', placeholder: 'TST-01', mono: true },
        { key: 'baseVal', label: 'Baseline Count/Load', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Post-Control Load', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'safePct', label: 'Water/Air/Kill Pass %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'savePct', label: 'Spoil/Illness Cut %', type: 'number', placeholder: '62', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sitesN', label: 'Total Barns / Sites', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capexUsd', label: 'Mean Cost / Site', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Vector / Load Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safePct', label: 'Safety Pass Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental Health Officers', roleResponsibility: 'Water-table burial maps, disinfectant runoff, and reed-bed checks', coordinationCadence: 'Monthly' },
      { organization: 'Village Sanitation Committees', roleResponsibility: 'Covered dung scheduling, rodent-proof feed lids, and stream taps', coordinationCadence: 'Bi-weekly' },
      { organization: 'Occupational Respiratory Team', roleResponsibility: 'Airborne endotoxin logs, off-grid autoclave cycles, and PPE coaching', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Non-Toxic Rodent & Fly Control', description: 'Physical screens and sanitation replace banned persistent poisons.' },
      { label: 'Freshwater Safety Buffers', description: 'Chlorine/quats neutralized before reaching rural fish ponds or creeks.' },
      { label: 'Groundwater Burial Integrity', description: 'Deep carcass pits mapped strictly away from village drinking wells.' },
      { label: 'Autoclave Verification Strips', description: 'Solar sterilizers validated via spore-indicator strips every cycle.' },
    ],
  },
  onehealth_policy_bridge: {
    hypothesisLabel: 'Cross-Sectoral One Health Governance & ROI Hypothesis',
    sampleALabel: 'Workshop / Audit / Risk-Map / Policy-Framework Scope',
    sampleBLabel: 'BCR, Adoption, Response Lag Cut & Market Access',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lancet Planet. Health' },
      { key: 'scope', label: 'Scale', type: 'text', placeholder: 'District / Nat. / Open' },
      { key: 'lever', label: 'Policy / Tool', type: 'text', placeholder: 'Audit / Map / Erad.' },
      { key: 'metric', label: 'BCR / Lag / Pass', type: 'text', placeholder: '4.2× BCR, -55% lag' },
      { key: 'gap', label: 'Governance Gap', type: 'text', placeholder: 'Siloed budgets' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Program Scope)',
      title: 'Districts, Target Farms, Investment & Governance Tier',
      addLabel: 'Add Pillar / Zone',
      columns: [
        { key: 'plId', label: 'Pillar / Zone', type: 'text', placeholder: 'OHP-01', mono: true },
        { key: 'farmsN', label: 'Farms / Sites', type: 'number', placeholder: '250', min: '0' },
        { key: 'budK', label: 'Budget ($k)', type: 'number', placeholder: '180', step: '5', min: '0' },
        { key: 'complyPct', label: 'Target Pass (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'tier', label: 'Level', type: 'select', options: ['Market Audit', 'Eradication ROI', 'Joint Workshop', 'Policy Framework'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Health & Economic ROI)',
      title: 'Disease/Lag/Risk Cut, Formal Access & Macro BCR',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Phase / Year', type: 'text', placeholder: 'Y2028', mono: true },
        { key: 'baseVal', label: 'Siloed Loss/Burden', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'One Health Burden', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'mktPct', label: 'Formal Access (%)', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'One Health BCR (×)', type: 'number', placeholder: '4.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Total Farms / Sites', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'budK', label: 'Total Program Budget', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Burden / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean One Health BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Joint Doctor–Vet–Farmer Council', roleResponsibility: 'Cross-sectoral case reviews, joint drills, and risk-map alerts', coordinationCadence: 'Quarterly' },
      { organization: 'Health & Agriculture Ministries', roleResponsibility: 'Co-financed Brucella/TB eradication and unified safety laws', coordinationCadence: 'Semi-annual' },
      { organization: 'Formal Dairy & Retail Buyers', roleResponsibility: 'Biosecurity-audit gate incentives rewarding clean smallholder farms', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Equal Human–Animal–Eco Voice', description: 'Workshops treat farmers, doctors, vets, and ecologists as peers.' },
      { label: 'Open-Access Risk Maps', description: 'Emerging pathogen maps shared openly without paywall delays.' },
      { label: 'Inclusive Formal Onboarding', description: 'Biosecurity audit gates pair with micro-grants for tiny 1–3 cow farms.' },
      { label: 'Transparent Public Safety Ledger', description: 'Annual zoonotic DALYs averted and food-safety passes published openly.' },
    ],
  },
};

export function buildCluster17Config(spec: Cluster17ConfigSpec): ProjectInstrumentConfig {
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
