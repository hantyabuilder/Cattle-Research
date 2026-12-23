import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster50Archetype =
  | 'abattoir_modular_rails_coldchain'
  | 'halal_welfare_stunning_hygiene'
  | 'effluent_biogas_compost_odor'
  | 'offal_rendering_leather_collagen'
  | 'surveillance_finance_justice_blueprint';

export interface Cluster50ConfigSpec {
  slug: string;
  archetype: Cluster50Archetype;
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

const ARCHETYPES: Record<Cluster50Archetype, Tpl> = {
  abattoir_modular_rails_coldchain: {
    hypothesisLabel: 'Mini-Abattoirs, Cold Rooms, Rails, Trailers, Offal Rooms, UV-C, Vans, Packaging & Blueprints Hypothesis',
    sampleALabel: 'Mini-RPH / Solar Cold / Rail Hoist / Mobile Trailer / Offal Room / UV-C / Cold Van / VSP / Plans',
    sampleBLabel: 'TVC / E. coli Log Drop, Shelf Life +Days, Cost $/unit & Cold-Chain °C Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / Food Ctrl' },
      { key: 'module', label: 'Facility / Cold', type: 'text', placeholder: 'Mini-RPH / Rail / UV-C' },
      { key: 'cap', label: 'Head / Day', type: 'text', placeholder: '10–50 head/d' },
      { key: 'gain', label: 'Hygiene & Shelf', type: 'text', placeholder: '-2.2 log TVC, +18d' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'CapEx / grid' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Abattoir Modules & Cold)',
      title: 'Plants/Vans, Head/day, CapEx $k & Track Log',
      addLabel: 'Add Plant / Cold Line',
      columns: [
        { key: 'abId', label: 'Plant / Route', type: 'text', placeholder: 'RPH-01', mono: true },
        { key: 'headD', label: 'Capacity (hd/d)', type: 'number', placeholder: '20', min: '1' },
        { key: 'capK', label: 'CapEx ($k)', type: 'number', placeholder: '45', step: '5', min: '0' },
        { key: 'tmpC', label: 'Core Temp (°C)', type: 'number', placeholder: '4.0', step: '0.5' },
        { key: 'kind', label: 'Asset', type: 'select', options: ['Mini-Abattoir / Open Plans', 'Overhead Rail / Offal Room', 'Solar Cold / UV-C / VSP', 'Mobile Trailer / Cold Van'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Shelf Life)',
      title: 'TVC Log Drop, Shelf Life Days & Hygiene Pass %',
      addLabel: 'Add Swab / Batch',
      columns: [
        { key: 'swId', label: 'Lot / Shift', type: 'text', placeholder: 'L2026-1', mono: true },
        { key: 'baseVal', label: 'Floor TVC (log)', type: 'number', placeholder: '6.2', step: '0.2', min: '0' },
        { key: 'endVal', label: 'Modern TVC (log)', type: 'number', placeholder: '3.6', step: '0.2', min: '0' },
        { key: 'pasPct', label: 'Hygiene / Cold Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'shfDay', label: 'Shelf Life (d)', type: 'number', placeholder: '21', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headD', label: 'Daily Head Cap.', unit: ' hd/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'tmpC', label: 'Mean Chill Temp', unit: ' °C', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Log Contamination Δ' },
      { kind: 'avg', source: 'downstream', key: 'pasPct', label: 'Mean Hygiene Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Abattoir Operators', roleResponsibility: 'Running clean overhead rails, separate offal zones, and cold-van loading', coordinationCadence: 'Daily' },
      { organization: 'Municipal Food-Safety Vets', roleResponsibility: 'Conducting swab audits, cold-room logs, and wet-market cold verification', coordinationCadence: 'Weekly' },
      { organization: 'Modular Steel Fabricators', roleResponsibility: 'Building bolt-together mini-abattoirs and mobile island trailers to open specs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Floor Carcass Dressing', description: 'Keep every beef half suspended on clean overhead hoists away from drains.' },
      { label: 'Isolate Green Offal Rooms', description: 'Separate gut-washing chambers preventing fecal splatter onto red meat.' },
      { label: 'Protect Wet-Market Shoppers', description: 'Maintain unbroken chilled delivery eliminating warm tarped meat hauls.' },
      { label: 'Publish Open CAD Blue-Prints', description: 'Offer free 10–50 head designs stopping costly municipal drain blunders.' },
    ],
  },
  halal_welfare_stunning_hygiene: {
    hypothesisLabel: 'Halal Boxes, Hotspots, Vet Apps, Fasting/pH, Auditor Specs, Lairage, ATP, Festival Kits, Stimulation & Sanitizers Hypothesis',
    sampleALabel: 'Halal Box / Hotspot / Vet App / Fast-pH / Auditor / Lairage / ATP / Eid Kit / E-Stim / Botanical',
    sampleBLabel: 'Cortisol/DFD/TVC Cut %, Ultimate pH 5.6, Welfare/Audit Pass % & Tenderness Shear Drop %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Welf. / Meat' },
      { key: 'ctrl', label: 'Welfare / Hygiene', type: 'text', placeholder: 'Halal Box / Lairage / ATP' },
      { key: 'head', label: 'Cattle (n)', type: 'text', placeholder: '50–400 head' },
      { key: 'gain', label: 'Welfare & pH', type: 'text', placeholder: '-58% DFD, pH 5.6' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Skill / heat' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pre- & Post-Slaughter)',
      title: 'Cattle Audited, Lairage °C, Check Time s/m & Log',
      addLabel: 'Add Inspection Cohort',
      columns: [
        { key: 'hcId', label: 'Line / Shift', type: 'text', placeholder: 'HL-01', mono: true },
        { key: 'headN', label: 'Cattle (n)', type: 'number', placeholder: '80', min: '1' },
        { key: 'thiC', label: 'Lairage (°C)', type: 'number', placeholder: '26', step: '0.5' },
        { key: 'secVal', label: 'Check / Hold (s)', type: 'number', placeholder: '25', step: '5', min: '0' },
        { key: 'kind', label: 'Protocol', type: 'select', options: ['Halal Box / Lairage / Auditor', 'Fasting-Hydration / E-Stim', 'Hotspot / ATP / Botanical Rinse', 'Digital Vet App / Festival Kit'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Humane & Microbial Wins)',
      title: 'DFD/Cortisol/Contam Cut, Pass % & Ultimate pH / Shear',
      addLabel: 'Add Audit Batch',
      columns: [
        { key: 'abId', label: 'Batch', type: 'text', placeholder: 'B-2026', mono: true },
        { key: 'baseVal', label: 'Baseline DFD/TVC', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Managed DFD/TVC', type: 'number', placeholder: '7', step: '0.5', min: '0' },
        { key: 'wlfPct', label: 'Welfare / ATP Pass %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'phVal', label: 'Mean Meat pH', type: 'number', placeholder: '5.6', step: '0.05', min: '4.5', max: '7.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Cattle Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'DFD / Hazard Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'wlfPct', label: 'Mean Welfare / ATP', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'phVal', label: 'Mean Meat pH', unit: '', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Halal Slaughter Certifiers', roleResponsibility: 'Training knife precision, calm box restraint, and humane unconscious checks', coordinationCadence: 'Quarterly' },
      { organization: 'Abattoir Meat Inspectors', roleResponsibility: 'Running 15-second ATP pre-shift swabs and tablet ante/post-mortem logs', coordinationCadence: 'Daily' },
      { organization: 'Festival Logistics Committees', roleResponsibility: 'Deploying portable courtyard hoists and misting shade during Eid rushes', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Zero Leg-Roping Cast Falls', description: 'Use cushioned upright boxes eliminating terrified animals slamming floors.' },
      { label: 'Continuous Lairage Shade & Water', description: 'Keep cool drinking troughs accessible right up until quiet slaughter.' },
      { label: 'Residue-Free Botanical Rinses', description: 'Avoid harsh chlorine bleaching favoring lactic acid and herbal sanitizers.' },
      { label: 'Condemn Sick Meat Honestly', description: 'Log lesions digitally rewarding vets for protecting public food safety.' },
    ],
  },
  effluent_biogas_compost_odor: {
    hypothesisLabel: 'Reed Beds, Paunch Biogas, Water Washers, Bio-Filters, Compost, Boilers, Wetlands, Rain & Park LCA Hypothesis',
    sampleALabel: 'Reed Bed / Paunch Biogas / Low-Water Spray / Bio-Filter / Mortality Compost / Boiler / Chiller / Rain / LCA',
    sampleBLabel: 'BOD/Water/Odor/CO2e Cut %, Biogas m3/t, Compost °C & Rainwater Supply %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod.' },
      { key: 'unit', label: 'Eco-Tech', type: 'text', placeholder: 'Reed Bed / Paunch Gas' },
      { key: 'flow', label: 'Load', type: 'text', placeholder: '5–80 m3/day' },
      { key: 'gain', label: 'Clean Gain', type: 'text', placeholder: '-92% BOD, 0 odor' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Fat clog / FOG' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Effluent & Waste Load)',
      title: 'Effluent/Paunch Load, Water Cut %, Cost $/t & Track Log',
      addLabel: 'Add Plant Stream',
      columns: [
        { key: 'stId', label: 'Plant / Cell', type: 'text', placeholder: 'ECO-01', mono: true },
        { key: 'loadM3', label: 'Load (m3 or t/d)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'watCut', label: 'Water/Fuel Cut %', type: 'number', placeholder: '58', min: '0', max: '100' },
        { key: 'costUsd', label: 'OpEx ($/unit)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['Anaerobic + Reed Bed / Wetland', 'Paunch Biogas / Boiler / Chiller', 'Low-Water Spray / Roof Rain', 'Bio-Filter / Mortality Compost / LCA'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Discharge & Carbon)',
      title: 'BOD/Odor/CO2e Cut, Pathogen Kill % & Payback Yr',
      addLabel: 'Add Lab Test',
      columns: [
        { key: 'lbId', label: 'Quarter', type: 'text', placeholder: 'Q3-26', mono: true },
        { key: 'baseVal', label: 'Raw BOD/CO2e', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Treated BOD/CO2e', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'kilPct', label: 'Pathogen / Odor Pass %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yr)', type: 'number', placeholder: '2.8', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'loadM3', label: 'Daily Load Treated', unit: ' u/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'watCut', label: 'Mean Water / Fuel Cut', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'BOD / CO2e Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'kilPct', label: 'Mean Clean Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental Plant Engineers', roleResponsibility: 'Maintaining fat-grease traps, reed-bed gravel beds, and gas chillers', coordinationCadence: 'Weekly' },
      { organization: 'Local Water & EPA Monitors', roleResponsibility: 'Sampling wetland discharge BOD/Salmonella and perimeter odor limits', coordinationCadence: 'Monthly' },
      { organization: 'Biogas Boiler Operators', roleResponsibility: 'Routing paunch-methane steam directly into knife sterilization and hot wash', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Zero Raw Blood in Rivers', description: 'Capture blood separately preventing oxygen-starving crimson river plumes.' },
      { label: 'Safe Condemned Bio-Composting', description: 'Hold >=60 °C inside windrows killing anthrax/TB rather than burying near wells.' },
      { label: 'Odor-Free Neighborhood Co-Existence', description: 'Scrub rendering vapors through damp woodchip biofilters cleanly.' },
      { label: 'Recycle Roof Monsoon Rain', description: 'Cut municipal aquifer stress supplying 70% abattoir washdown from rooftops.' },
    ],
  },
  offal_rendering_leather_collagen: {
    hypothesisLabel: 'Blood/Bone Meal, Veg Tanneries, Bone Biochar, Hide Flaying & Collagen Peptides Hypothesis',
    sampleALabel: 'Blood-Bone Rendering / Co-Located Veg Tannery / Bone Biochar P / Hide Grade / Collagen Peptides',
    sampleBLabel: 'Meal CP / Value Multiplier ×, Chrome 0%, Grade-A Hide +%, & Plant IRR %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Waste Manag. / Leather' },
      { key: 'byprod', label: 'By-Product', type: 'text', placeholder: 'Blood / Hide / Bone' },
      { key: 'tons', label: 'Throughput', type: 'text', placeholder: '0.5–20 t/day' },
      { key: 'gain', label: 'Valorization', type: 'text', placeholder: '3.8× val, 0 chrome' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Moisture / odor' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Valorization Streams)',
      title: 'By-Product t/mo, Raw Value $/t, Zero-Chrome % & Log',
      addLabel: 'Add Valorization Line',
      columns: [
        { key: 'vrId', label: 'Line / Unit', type: 'text', placeholder: 'VAL-01', mono: true },
        { key: 'tonsMo', label: 'Stream (t/mo)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'costT', label: 'Process ($/t)', type: 'number', placeholder: '85', step: '5', min: '0' },
        { key: 'grnPct', label: 'Safe / Chrome-0 %', type: 'number', placeholder: '98', min: '0', max: '100' },
        { key: 'kind', label: 'Stream', type: 'select', options: ['Blood & Offal Protein Meal', 'Co-Located Vegetable Tannery', 'Bone-Char Phosphorus Pyrolysis', 'Enzymatic Collagen / Flay Grade'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Margins & Grade)',
      title: 'Waste Cut, Value Multiplier × & Net IRR %',
      addLabel: 'Add Product Batch',
      columns: [
        { key: 'pbId', label: 'Batch', type: 'text', placeholder: 'B2026', mono: true },
        { key: 'baseVal', label: 'Unprocessed Waste', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Dumped Residue', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'valX', label: 'Value Multi (×)', type: 'number', placeholder: '3.4', step: '0.2', min: '0' },
        { key: 'irrPct', label: 'Project IRR (%)', type: 'number', placeholder: '26', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsMo', label: 'By-Products Upcycled', unit: ' t/mo', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'grnPct', label: 'Mean Chrome-0 / Safe', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste Dump Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'valX', label: 'Mean Value Multi', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Tanner & Render Micro-Firms', roleResponsibility: 'Running vegetable-bark leather drums and food-safe peptide enzymes on-site', coordinationCadence: 'Weekly' },
      { organization: 'Abattoir Flaying Instructors', roleResponsibility: 'Training pneumatic/curved-knife pullers eliminating hide holes and score cuts', coordinationCadence: 'Monthly' },
      { organization: 'Feed Mills & Crop Co-Ops', roleResponsibility: 'Buying pathogen-free blood meal and bone-biochar slow-release phosphorus', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Toxic Chromium Tannery Effluent', description: 'Use mimosa/mangrove vegetable bark keeping rural groundwater clean.' },
      { label: 'Strict Rendering Biosafety', description: 'Cook blood/bone meals past prion/pathogen kill norms without shortcutting.' },
      { label: 'Share Hide-Grade Bonuses Upward', description: 'Pass leather Grade-A premiums cleanly back to tick-free cattle farmers.' },
      { label: 'Food-Grade Collagen Separation', description: 'Handle edible peptide hide splits inside hygienic food-contact zones only.' },
    ],
  },
  surveillance_finance_justice_blueprint: {
    hypothesisLabel: 'PPP, Workers, Informal Phaseout, Dashboards, Sentinels, Co-Ops, Justice, WTP, Culling, Feedlots & Audits Hypothesis',
    sampleALabel: 'PPP / Butcher Justice / Phaseout / Origin Trace / Sentinel / Co-Op Loan / Zoning / WTP / Feedlot / Fee Audit / Master',
    sampleBLabel: 'Formalization/Sentinel/Retain %, Fee Leak/Shrink Cut %, Consumer WTP +% & Net IRR %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Prev. Vet.' },
      { key: 'mech', label: 'Governance / Biz', type: 'text', placeholder: 'PPP / Co-Op / Cashless / WTP' },
      { key: 'plants', label: 'Municipalities', type: 'text', placeholder: '3–30 hubs' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '+45% rev, 92% formal' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Enforcement' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Governance & Markets)',
      title: 'Abattoirs/Butchers, CapEx/Fee $, Compliance % & Log',
      addLabel: 'Add Municipal Hub',
      columns: [
        { key: 'mhId', label: 'Hub / City', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'butN', label: 'Butchers / Farms', type: 'number', placeholder: '65', min: '1' },
        { key: 'feeUsd', label: 'Kill Fee ($/hd)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'frmPct', label: 'Formal / Clean %', type: 'number', placeholder: '89', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['PPP / Butcher Co-Op / Transition', 'Informal Phaseout / Zoning / Fee Audit', 'Disease Sentinel / Mass Culling / Trace', 'Farmer Cards / WTP / Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Accountability)',
      title: 'Fee Leak/Backyard Cut, Butcher Retain % & WTP / IRR',
      addLabel: 'Add Governance Check',
      columns: [
        { key: 'gcId', label: 'Quarter / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Leak/Risk', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Audited Leak/Risk', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'retPct', label: 'Retain / Insp. %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'wtpAdd', label: 'WTP / Rev. Lift (+%)', type: 'number', placeholder: '24', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'butN', label: 'Butchers / Farms', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'frmPct', label: 'Mean Formalization', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Leak / Informal Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retain / Insp.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Butcher Co-Op Federations', roleResponsibility: 'Co-owning lease-to-own abattoir shares, safety gear, and fair kill fees', coordinationCadence: 'Monthly' },
      { organization: 'Municipal Vet & Audit Boards', roleResponsibility: 'Running QR cashless tickets, sentinel serology, and open hygiene web portals', coordinationCadence: 'Weekly' },
      { organization: 'Consumer & Neighborhood Alliances', roleResponsibility: 'Monitoring odor zoning buffers and buying verified hygienic QR-labeled beef', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Fair Transition for Informal Butchers', description: 'Provide affordable hub stalls and training instead of brutal police raids.' },
      { label: 'Environmental Justice Buffers', description: 'Never site noisy smelly rendering plants beside underserved low-income homes.' },
      { label: 'QR Cashless Fee Integrity', description: 'End informal gate bribes redirecting revenues directly to plant maintenance.' },
      { label: 'Humane Outbreak Mass-Culling', description: 'Mandate instant stunning and sealed rendering avoiding cruel pits in crises.' },
    ],
  },
};

export function buildCluster50Config(spec: Cluster50ConfigSpec): ProjectInstrumentConfig {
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
