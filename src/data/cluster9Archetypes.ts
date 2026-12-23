import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster9Archetype =
  | 'dairy_meat_formulation'
  | 'coldchain_packaging_shelf'
  | 'byproduct_valorization'
  | 'abattoir_safety_qa'
  | 'market_value_strategy';

export interface Cluster9ConfigSpec {
  slug: string;
  archetype: Cluster9Archetype;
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

const ARCHETYPES: Record<Cluster9Archetype, Tpl> = {
  dairy_meat_formulation: {
    hypothesisLabel: 'Product Formulation, Nutrition & Sensory Hypothesis',
    sampleALabel: 'Raw Input / Batch Formulation Criteria',
    sampleBLabel: 'Nutritional, Safety & Consumer Panel Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Food Sci. / Dairy' },
      { key: 'region', label: 'Market / Origin', type: 'text', placeholder: 'e.g., Tropical Rural' },
      { key: 'product', label: 'Product / Process', type: 'text', placeholder: 'Cheese / Broth / Yogurt / UHT' },
      { key: 'outcome', label: 'Yield, Shelf & Score', type: 'text', placeholder: '12% yield, 7.8/9 hedonic' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Ambient tropical stability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Batch & Processing)',
      title: 'Recipe Arm, Yield, Energy & Unit Cost Log',
      addLabel: 'Add Batch Run',
      columns: [
        { key: 'batchId', label: 'Batch / Formula ID', type: 'text', placeholder: 'PRD-01', mono: true },
        { key: 'inputQty', label: 'Raw Input (kg/L)', type: 'number', placeholder: '100', min: '0' },
        { key: 'yieldPct', label: 'Process Yield (%)', type: 'number', placeholder: '14.5', step: '0.1', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/unit)', type: 'number', placeholder: '0.85', step: '0.05', min: '0' },
        { key: 'status', label: 'Safety QC', type: 'select', options: ['Pass', 'Retest', 'Adjust'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Nutrition & Acceptance)',
      title: 'Protein/Nutrient, Shelf-Life & Hedonic Panel Log',
      addLabel: 'Add Assay Row',
      columns: [
        { key: 'lotId', label: 'Lot / Panel ID', type: 'text', placeholder: 'LOT-01', mono: true },
        { key: 'nutrVal', label: 'Protein / Nutr. %', type: 'number', placeholder: '18.5', step: '0.1', min: '0' },
        { key: 'shelfD', label: 'Shelf Life (d/mo)', type: 'number', placeholder: '90', min: '0' },
        { key: 'hedonic', label: 'Hedonic (1–9)', type: 'number', placeholder: '7.6', step: '0.1', min: '1', max: '9' },
        { key: 'marginX', label: 'Margin Lift (×)', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'inputQty', label: 'Total Raw Input', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Unit Cost', unit: ' $', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'hedonic', label: 'Mean Hedonic Score', unit: '/9', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'marginX', label: 'Mean Margin Lift', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Food Science & Nutrition Lab', roleResponsibility: 'Proximate/micronutrient assays, shelf-life testing, and microbiology QC', coordinationCadence: 'Bi-weekly' },
      { organization: 'Village Creamery / Processor', roleResponsibility: 'Sanitized batch production, temperature logs, and packaging', coordinationCadence: 'Daily' },
      { organization: 'School / Consumer Taste Panel', roleResponsibility: 'Blinded hedonic acceptance, portion feedback, and retail trial', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'HACCP & Food-Grade Sanitation', description: 'All batches meet national bacterial, heavy-metal, and allergen standards.' },
      { label: 'Honest Nutrition & Sugar Caps', description: 'Child-facing dairy drinks restrict added sugar and state exact ingredients.' },
      { label: 'Halal & Cultural Integrity', description: 'Starter enzymes, gelatins, and casings verified from certified halal sources.' },
      { label: 'Informed Sensory Panel Consent', description: 'Tasters screened for lactose/dairy allergies prior to blinded evaluations.' },
    ],
  },
  coldchain_packaging_shelf: {
    hypothesisLabel: 'Cold-Chain, Packaging & Shelf-Life Hypothesis',
    sampleALabel: 'Tank / Package / Corridor Sample Criteria',
    sampleBLabel: 'Temperature, Microbial & Shrink Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Control / Pack.' },
      { key: 'region', label: 'Climate / Route', type: 'text', placeholder: 'e.g., Hot Humid Tropics' },
      { key: 'tech', label: 'Cooling / Pack Tech', type: 'text', placeholder: 'MAP / VSP / Solar / Ice' },
      { key: 'gain', label: 'Shelf, Spoil & Cost', type: 'text', placeholder: '+12 d, -60% shrink' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Off-grid outage tests' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Equipment & Pack Spec)',
      title: 'Thermal Load, Pack Cost & Energy Draw Log',
      addLabel: 'Add Unit / Run',
      columns: [
        { key: 'unitId', label: 'Tank / Route / Pack', type: 'text', placeholder: 'CLD-01', mono: true },
        { key: 'capQty', label: 'Capacity (L/kg)', type: 'number', placeholder: '250', min: '0' },
        { key: 'costUnit', label: 'Cost ($/unit/kg)', type: 'number', placeholder: '0.28', step: '0.02', min: '0' },
        { key: 'energyKwh', label: 'kWh or Temp °C', type: 'number', placeholder: '3.8', step: '0.1', min: '0' },
        { key: 'uptimePct', label: 'Temp Pass (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Spoilage & Nutrient)',
      title: 'Spoilage Cut, Shelf Extension & Drip Loss Log',
      addLabel: 'Add Shelf Row',
      columns: [
        { key: 'lotId', label: 'Lot / Route ID', type: 'text', placeholder: 'SHF-01', mono: true },
        { key: 'baseLoss', label: 'Baseline Loss (%)', type: 'number', placeholder: '22', step: '0.1', min: '0', max: '100' },
        { key: 'newLoss', label: 'Protected Loss (%)', type: 'number', placeholder: '5.5', step: '0.1', min: '0', max: '100' },
        { key: 'extraDays', label: 'Shelf / Hrs Gain', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'paybackMo', label: 'Payback (mo)', type: 'number', placeholder: '10', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capQty', label: 'Total Capacity Tested', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'uptimePct', label: 'Mean Temp Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseLoss', nextKey: 'newLoss', label: 'Spoilage / Loss Δ' },
      { kind: 'avg', source: 'downstream', key: 'extraDays', label: 'Mean Shelf Extension', unit: '', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cold-Chain Engineering Team', roleResponsibility: 'Thermal logging, COP/insulation sizing, and outage simulation', coordinationCadence: 'Bi-weekly' },
      { organization: 'Rural Collectors & Retailers', roleResponsibility: 'Daily handling, sealed transport, and retail shrink/markdown records', coordinationCadence: 'Daily' },
      { organization: 'Food Safety Lab', roleResponsibility: 'TPC/coliform counts, lipid oxidation, vitamin assays, and aw checks', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Recyclable / Bio-Based Films', description: 'Packaging specs track end-of-life plastic recovery or compostability.' },
      { label: 'Natural Food-Safe Preservatives', description: 'Botanical extracts and edible coatings kept free of banned additives.' },
      { label: 'Discard Safety Thresholds', description: 'Clear outage-hour cutoffs prevent degraded milk reaching infants.' },
      { label: 'Low-GWP Refrigerant Standard', description: 'New cooling units use low-GWP refrigerants with safe servicing.' },
    ],
  },
  byproduct_valorization: {
    hypothesisLabel: 'By-Product Upcycling & Zero-Waste Hypothesis',
    sampleALabel: 'Waste Stream / Feedstock Batch Criteria',
    sampleBLabel: 'Purity, Pollution Cut & Co-Product Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod. (2023)' },
      { key: 'region', label: 'Scale / Region', type: 'text', placeholder: 'e.g., Tropical Abattoir' },
      { key: 'stream', label: 'By-Product Stream', type: 'text', placeholder: 'Whey / Hide / Bone / Blood' },
      { key: 'val', label: 'Diversion & Margin', type: 'text', placeholder: '92% divert, +$42/hd' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Effluent safety / scale' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Feedstock & Process)',
      title: 'By-Product Input, Conversion Yield & Cost Log',
      addLabel: 'Add Valorization Lot',
      columns: [
        { key: 'lotId', label: 'Stream / Lot ID', type: 'text', placeholder: 'BYP-01', mono: true },
        { key: 'massKg', label: 'Waste Input (kg/L)', type: 'number', placeholder: '500', min: '0' },
        { key: 'yieldPct', label: 'Recovery Yield (%)', type: 'number', placeholder: '42', step: '0.5', min: '0', max: '100' },
        { key: 'procCost', label: 'Proc. Cost ($/t)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'passQc', label: 'Purity / Halal', type: 'select', options: ['Pass', 'Conditional', 'Retest'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pollution & Revenue)',
      title: 'BOD/COD Drop, Diversion & Co-Product Value Log',
      addLabel: 'Add Impact Row',
      columns: [
        { key: 'resId', label: 'Plant / Trial ID', type: 'text', placeholder: 'VAL-01', mono: true },
        { key: 'baseLoad', label: 'Raw BOD/Waste', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'postLoad', label: 'Post-Upcycle Load', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'revUsd', label: 'Value ($/hd or t)', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'irrPct', label: 'Est. IRR / BCR', type: 'number', placeholder: '26', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'massKg', label: 'Total Waste Upcycled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'yieldPct', label: 'Mean Recovery Yield', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseLoad', nextKey: 'postLoad', label: 'BOD / Waste Load Δ' },
      { kind: 'avg', source: 'downstream', key: 'revUsd', label: 'Mean Co-Product Value', unit: ' $', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Slaughterhouse / Creamery Ops', roleResponsibility: 'Fresh segregation of whey, hide, blood, horn, and effluent streams', coordinationCadence: 'Daily' },
      { organization: 'Bioprocess & Materials Lab', roleResponsibility: 'Extraction/tanning optimization, strength, and BOD/COD lab tests', coordinationCadence: 'Bi-weekly' },
      { organization: 'Industrial / Agro Off-Takers', roleResponsibility: 'Commercial specs for fertilizers, gelatin, soaps, films, and leather', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Toxic Chromium Discharge', description: 'Tannery trials replace hexavalent chrome with safe vegetable tannins.' },
      { label: 'Pathogen-Inactivated Agro Inputs', description: 'Blood/offal fertilizers heat-verified Salmonella-free before farm use.' },
      { label: 'Worker Chemical Safety PPE', description: 'Operators shielded from acid/alkali fumes and wet slip hazards.' },
      { label: 'Halal Feedstock Segregation', description: 'Edible gelatin/collagen streams strictly traced to halal cattle sources.' },
    ],
  },
  abattoir_safety_qa: {
    hypothesisLabel: 'Slaughter Hygiene, Welfare & QA Hypothesis',
    sampleALabel: 'Abattoir / Screening Hub / Sample Criteria',
    sampleBLabel: 'Pathogen, pH, Fraud & Audit Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Science / Food Ctrl' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical LMIC' },
      { key: 'protocol', label: 'QA / Slaughter SOP', type: 'text', placeholder: 'Mobile / Biosensor / Rest' },
      { key: 'result', label: 'CFU, pH & Fraud Cut', type: 'text', placeholder: '-2.2 log, -80% fraud' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Field rapid validation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Facility & Testing)',
      title: 'Abattoir Throughput, Rapid Test & Cost Log',
      addLabel: 'Add Site / Batch',
      columns: [
        { key: 'siteId', label: 'Hub / Abattoir ID', type: 'text', placeholder: 'QA-01', mono: true },
        { key: 'samples', label: 'Head / Tests (#)', type: 'number', placeholder: '120', min: '0' },
        { key: 'costTest', label: 'Cost ($/unit)', type: 'number', placeholder: '1.80', step: '0.1', min: '0' },
        { key: 'timeMin', label: 'Turnaround (min)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Audit Pass (%)', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Quality)',
      title: 'Contamination, Fraud, Shrink & pH Outcomes Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Cohort / Lot ID', type: 'text', placeholder: 'SAF-01', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Fail', type: 'number', placeholder: '28', step: '0.1', min: '0' },
        { key: 'endVal', label: 'Post-SOP Risk/Fail', type: 'number', placeholder: '5.5', step: '0.1', min: '0' },
        { key: 'sensPct', label: 'Sens. / WHC / pH', type: 'number', placeholder: '93', step: '0.1', min: '0', max: '100' },
        { key: 'valueUsd', label: 'Saved ($/hd or lot)', type: 'number', placeholder: '32', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'samples', label: 'Total Head / Tests', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costTest', label: 'Mean Cost / Unit', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Fraud Drop Δ' },
      { kind: 'avg', source: 'downstream', key: 'sensPct', label: 'Mean Pass / Accuracy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Public Health Team', roleResponsibility: 'Ante/post-mortem inspection, swab audits, and export SPS sign-off', coordinationCadence: 'Weekly' },
      { organization: 'Halal Certification Body', roleResponsibility: 'Stunning/slaughter compliance, sharpness checks, and batch traceability', coordinationCadence: 'Monthly' },
      { organization: 'Abattoir / Collection Managers', roleResponsibility: 'Rest pens, hydration, adulteration testing, and corrective logs', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Humane Pre-Slaughter Care', description: 'Shade, water, quiet rest, and non-slip chutes required before slaughter.' },
      { label: 'Fair Anti-Fraud Transparency', description: 'Adulteration penalties paired with blind re-tests and appeal options.' },
      { label: 'Blinded Biosensor Verification', description: 'Rapid strips verified blindly against reference culture/PCR labs.' },
      { label: 'Mandatory Public Recall SOP', description: 'Positive Salmonella/AFM1 lots quarantined immediately from markets.' },
    ],
  },
  market_value_strategy: {
    hypothesisLabel: 'Value-Addition, Pricing & Upgrade Strategy Hypothesis',
    sampleALabel: 'Enterprise / Consumer / Channel Criteria',
    sampleBLabel: 'Margin Share, WTP & Macro BCR Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agribusiness / Food Pol.' },
      { key: 'region', label: 'Market / Segment', type: 'text', placeholder: 'e.g., Urban / Export' },
      { key: 'model', label: 'Model / Lever', type: 'text', placeholder: 'Grading / QR / DTC / Hub' },
      { key: 'result', label: 'Margin & WTP Δ', type: 'text', placeholder: '+24% farm share, 14% WTP' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Small-scale capex' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Enterprise & Capex)',
      title: 'Channel Volume, Capex & Operating Margin Log',
      addLabel: 'Add Channel / Hub',
      columns: [
        { key: 'chId', label: 'Hub / Channel ID', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'farms', label: 'Farms / Units (#)', type: 'number', placeholder: '45', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'farmShare', label: 'Farm Share (%)', type: 'number', placeholder: '58', step: '0.5', min: '0', max: '100' },
        { key: 'paybackMo', label: 'Payback (mo)', type: 'number', placeholder: '16', step: '0.5', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Demand & Returns)',
      title: 'WTP Premium, Loss Cut & Macro BCR Log',
      addLabel: 'Add Segment Row',
      columns: [
        { key: 'segId', label: 'Segment / Tier', type: 'text', placeholder: 'SEG-01', mono: true },
        { key: 'baseVal', label: 'Base Price/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Upgraded Value', type: 'number', placeholder: '124', step: '0.5', min: '0' },
        { key: 'wtpPct', label: 'WTP / Prem. (%)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'bcr', label: 'BCR / SROI (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farms', label: 'Farms / Units Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'farmShare', label: 'Mean Farm Price Share', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'wtpPct', label: 'Mean WTP Premium', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean BCR / SROI', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Women-Led Dairy / Beef Enterprises', roleResponsibility: 'Cream separating, DTC subscriptions, packaging, and local fulfillment', coordinationCadence: 'Weekly' },
      { organization: 'Urban Retailers & HoReCa Buyers', roleResponsibility: 'Quality-grid buying, QR storytelling displays, and scanner sales data', coordinationCadence: 'Monthly' },
      { organization: 'Regional Processing Taskforce', roleResponsibility: 'Modular kitchen permitting, halal export readiness, and co-finance', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Truthful Single-Origin Claims', description: 'QR provenance and grass-fed labels backed by audited batch logs.' },
      { label: 'Women Profit Control Guarantee', description: 'Direct mobile wallets link enterprise earnings to women operators.' },
      { label: 'Transparent Quality Pricing', description: 'Carcass and milk bonus grids published openly at weighing stations.' },
      { label: 'Affordable Nutrition Tier', description: 'Premium export lines balanced alongside accessible local staple packs.' },
    ],
  },
};

export function buildCluster9Config(spec: Cluster9ConfigSpec): ProjectInstrumentConfig {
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
