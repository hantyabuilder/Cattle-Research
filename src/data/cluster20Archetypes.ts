import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster20Archetype =
  | 'byproduct_silage_valorization'
  | 'precision_aa_rumen'
  | 'functional_additive_health'
  | 'nirs_app_database'
  | 'sustainable_crop_feedpark';

export interface Cluster20ConfigSpec {
  slug: string;
  archetype: Cluster20Archetype;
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

const ARCHETYPES: Record<Cluster20Archetype, Tpl> = {
  byproduct_silage_valorization: {
    hypothesisLabel: 'Agro-By-Product Ensiling, Safety & Cost-Savings Hypothesis',
    sampleALabel: 'By-Product / Fruit / Okara / Banana / Oilseed / Hyacinth Trial',
    sampleBLabel: 'Silage pH, CP/ME Kept, Toxin/HCN Pass & Feed Cost/kg Gain Cut',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci.' },
      { key: 'feed', label: 'By-Product', type: 'text', placeholder: 'Pineapple / Okara / OPF' },
      { key: 'treat', label: 'Treatment', type: 'text', placeholder: 'LAB / Urea / Drying' },
      { key: 'result', label: 'pH / CP / ADG', type: 'text', placeholder: 'pH 3.9, +0.9 kg/d' },
      { key: 'gap', label: 'Risk Limit', type: 'text', placeholder: 'Mold / HCN / metal' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Batches & Lab)',
      title: 'Tonnage Treated, Inclusion %, CP/DM % & Preservation Method',
      addLabel: 'Add Feed Batch',
      columns: [
        { key: 'batId', label: 'Batch / Lot', type: 'text', placeholder: 'BYP-01', mono: true },
        { key: 'tonsVal', label: 'Mass (t fresh)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'inclPct', label: 'Incl. (% DM)', type: 'number', placeholder: '25', step: '1', min: '0', max: '100' },
        { key: 'cpPct', label: 'CP (% DM)', type: 'number', placeholder: '14', step: '0.5', min: '0', max: '100' },
        { key: 'mode', label: 'Process', type: 'select', options: ['Silage / LAB', 'Ferment / Enzyme', 'Solar / Heat Dry', 'Liquid / Wet Feed'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cost & Safety)',
      title: 'Feed Cost/Toxin Drop, Silage pH & Animal ADG / Milk',
      addLabel: 'Add Trial Result',
      columns: [
        { key: 'trId', label: 'Arm / Wave', type: 'text', placeholder: 'T25', mono: true },
        { key: 'baseCost', label: 'Control Cost/Toxin', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newCost', label: 'Treated Cost/Toxin', type: 'number', placeholder: '70', step: '0.5', min: '0' },
        { key: 'phVal', label: 'Silage pH', type: 'number', placeholder: '3.9', step: '0.1', min: '2', max: '8' },
        { key: 'adgVal', label: 'ADG / Milk Gain %', type: 'number', placeholder: '12', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsVal', label: 'Total Waste Valorized', unit: ' t', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Crude Protein', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCost', nextKey: 'newCost', label: 'Cost / Toxin Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'phVal', label: 'Mean Silage pH', unit: '', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Food / Tofu / Cannery Mills', roleResponsibility: 'Clean point-of-generation separation before spoilage or contamination', coordinationCadence: 'Weekly' },
      { organization: 'Ruminant Nutrition Labs', roleResponsibility: 'Mycotoxin, HCN, heavy-metal, and IVDMD assay verification', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Feed Units', roleResponsibility: 'Chopping, LAB inoculation, vacuum baling, and fair member pricing', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Strict Contaminant Screening', description: 'Heavy metals, pesticides, HCN, and mycotoxins verified before feeding.' },
      { label: 'Zero Waterway Dumping', description: 'Liquid tofu/vinasse streams diverted safely from rural creeks.' },
      { label: 'Fair Mill-to-Farm Pricing', description: 'Processors share hauling savings rather than dumping waste charges on farms.' },
      { label: 'Palatability & Animal Comfort', description: 'Step-wise adaptation prevents bloat, off-feed dips, or diarrhea.' },
    ],
  },
  precision_aa_rumen: {
    hypothesisLabel: 'Precision Rumen Balancing & Emission Efficiency Hypothesis',
    sampleALabel: 'AA/NPN/peNDF/DCAD/Starch/Frequency/Fat-Ratio Feeding Trial',
    sampleBLabel: 'Manure N / CH4 / Acidosis Drop, Milk/Cheese solids & FCR Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. 2024' },
      { key: 'factor', label: 'Ration Factor', type: 'text', placeholder: 'Lys:Met / peNDF / DCAD' },
      { key: 'level', label: 'Target Spec', type: 'text', placeholder: '15.2% CP / +350 mEq' },
      { key: 'effect', label: 'Yield & Loss Δ', type: 'text', placeholder: '-22% urinary N, =milk' },
      { key: 'gap', label: 'Field Limit', type: 'text', placeholder: 'Tropical forage var.' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Diet & Cohort)',
      title: 'Cows/Steers, Target Spec, Ration CP/NDF & Trial Arm Log',
      addLabel: 'Add Ration Arm',
      columns: [
        { key: 'armId', label: 'Diet Arm', type: 'text', placeholder: 'DIET-01', mono: true },
        { key: 'headN', label: 'Animals (n)', type: 'number', placeholder: '24', min: '0' },
        { key: 'daysN', label: 'Days on Diet', type: 'number', placeholder: '42', min: '1' },
        { key: 'dmiKg', label: 'DMI (kg/d)', type: 'number', placeholder: '16.5', step: '0.2', min: '0' },
        { key: 'focus', label: 'Lever', type: 'select', options: ['AA / Slow NPN', 'peNDF / pH / Freq.', 'DCAD / Starch', 'F:C / Cheese Solids'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Metabolism & Output)',
      title: 'N / CH4 / Acidosis / Refusal Cut, Milk/ADG & Rumen pH',
      addLabel: 'Add Measurement Row',
      columns: [
        { key: 'mId', label: 'Period / Lab', type: 'text', placeholder: 'P02', mono: true },
        { key: 'baseVal', label: 'Control Loss/N/pH<5.8', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Precision Loss', type: 'number', placeholder: '74', step: '0.5', min: '0' },
        { key: 'rumenPh', label: 'Mean Rumen pH', type: 'number', placeholder: '6.35', step: '0.05', min: '4.5', max: '7.5' },
        { key: 'yieldPct', label: 'Yield / Solid + %', type: 'number', placeholder: '8.5', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Total Animals', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'dmiKg', label: 'Mean DMI', unit: ' kg/d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'N / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'rumenPh', label: 'Mean Rumen pH', unit: '', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'University Ruminant Physiol. Labs', roleResponsibility: 'Cannulated kinetics, blood metabolite panels, and statistical review', coordinationCadence: 'Monthly' },
      { organization: 'Commercial & Coop Dairies', roleResponsibility: 'Automated bunk push-ups, shaker-box checks, and solid-bonus logs', coordinationCadence: 'Weekly' },
      { organization: 'Cheese & Meat Processors', roleResponsibility: 'Curd-yield verification and premium fat/protein payout schedules', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Strict Rumen Health Floors', description: 'Zero high-grain acidosis pushing cattle into chronic laminitis or pain.' },
      { label: 'IACUC-Approved Sampling', description: 'Blood and rumen fluid procedures performed only by licensed vets.' },
      { label: 'Transparent Lab Controls', description: 'Negative and positive controls reported honestly including null trials.' },
      { label: 'Smallholder Practicality', description: 'Balancing rules translate easily to scoop/bag measurements in barns.' },
    ],
  },
  functional_additive_health: {
    hypothesisLabel: 'Functional Additive, Mineral & Methane Mitigation Hypothesis',
    sampleALabel: 'Tannin / Choline / Microalgae / Phytogenic / Clay / Betaine / Cr',
    sampleBLabel: 'CH4/AFM1/Scour/RP Cut, Yield/Omega-3 Lift & Benefit-Cost Ratio',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Anim. Sci. 2024' },
      { key: 'additive', label: 'Additive', type: 'text', placeholder: 'Tannin / Choline / DHA' },
      { key: 'dose', label: 'Dose / DM', type: 'text', placeholder: '15 g/d or 1.2% DM' },
      { key: 'response', label: 'Efficacy', type: 'text', placeholder: '-24% CH4, +1.8 L/d' },
      { key: 'gap', label: 'Residue / Cost', type: 'text', placeholder: 'Cost / adaptation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dosing & Cohorts)',
      title: 'Animals, Dose Rate, Cost/Head/Day & Bioactive Class Log',
      addLabel: 'Add Dose Group',
      columns: [
        { key: 'grpId', label: 'Dose Group', type: 'text', placeholder: 'ADD-01', mono: true },
        { key: 'headN', label: 'Animals (n)', type: 'number', placeholder: '30', min: '0' },
        { key: 'doseG', label: 'Dose (g/hd/d)', type: 'number', placeholder: '20', step: '0.5', min: '0' },
        { key: 'costHd', label: 'Cost ($/hd/d)', type: 'number', placeholder: '0.18', step: '0.02', min: '0' },
        { key: 'cls', label: 'Class', type: 'select', options: ['Tannin / Leaf / Oil', 'RP-AA / Choline / Cr', 'Mineral / Vit / Clay', 'Algae / Fucoidan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Efficacy & ROI)',
      title: 'CH4/Toxin/Scour/RP Drop, Yield/Concep. Gain & BCR ×',
      addLabel: 'Add Assay Result',
      columns: [
        { key: 'resId', label: 'Assay / Wk', type: 'text', placeholder: 'W08', mono: true },
        { key: 'baseVal', label: 'Control CH4/Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated CH4/Risk', type: 'number', placeholder: '74', step: '0.5', min: '0' },
        { key: 'gainPct', label: 'Milk/Fert/DHA + %', type: 'number', placeholder: '11', step: '0.5' },
        { key: 'bcrX', label: 'BCR (×)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Animals Enrolled', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean Dose Cost', unit: ' $/d', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'CH4 / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcrX', label: 'Mean BCR', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Botanical & Mineral Firms', roleResponsibility: 'Standardized extraction, capsule stability, and batch COAs', coordinationCadence: 'Monthly' },
      { organization: 'Food Safety & Residue Labs', roleResponsibility: 'Zero-antibiotic, AFM1, and milk sensory off-flavor validation', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Transition Veterinarians', roleResponsibility: 'Calving/ketosis scoring, hoof checks, and early embryo scanning', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Toxic Residue Transfer', description: 'Milk and meat screened strictly against Codex MRL and heavy-metal caps.' },
      { label: 'Sensory Consumer Integrity', description: 'Algae and fish-meal doses never impart fishy off-flavors to fresh milk.' },
      { label: 'Sustainable Wild Harvest', description: 'Tree leaves, bark, and seaweeds sourced without habitat stripping.' },
      { label: 'Honest Null-Result Disclosure', description: 'Over-hyped additives failing BCR thresholds reported plainly.' },
    ],
  },
  nirs_app_database: {
    hypothesisLabel: 'Rapid Spectroscopy, Live-Price App & Open Database Hypothesis',
    sampleALabel: 'Handheld NIRS Library / Ration Optimizer App / 500-Feed Table',
    sampleBLabel: 'Prediction R², Turnaround Time, Feed-Bill Savings & User Adoption',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron.' },
      { key: 'tool', label: 'Tool / Dataset', type: 'text', placeholder: 'NIRS / LP App / Table' },
      { key: 'samples', label: 'Coverage', type: 'text', placeholder: '300–500 feedstuffs' },
      { key: 'acc', label: 'R² / Cost Save', type: 'text', placeholder: 'R² 0.91, -14% feed $' },
      { key: 'gap', label: 'Error Source', type: 'text', placeholder: 'Wet tropical drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Samples & Build)',
      title: 'Feedstuffs/Scans, Wet-Chem Refs, Cost/Scan & Tool Mode Log',
      addLabel: 'Add Calibration Set',
      columns: [
        { key: 'setId', label: 'Library / Release', type: 'text', placeholder: 'NIR-01', mono: true },
        { key: 'itemsN', label: 'Feeds / Scans (n)', type: 'number', placeholder: '180', min: '0' },
        { key: 'refN', label: 'Wet-Chem Refs', type: 'number', placeholder: '60', min: '0' },
        { key: 'costUnit', label: 'Cost ($/scan or yr)', type: 'number', placeholder: '1.5', step: '0.2', min: '0' },
        { key: 'mode', label: 'Asset Type', type: 'select', options: ['Handheld NIRS', 'Live-Price App', '500-Feed Open DB'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accuracy & Impact)',
      title: 'Time/Bill Cut, Calibration R² & Active User Uptake %',
      addLabel: 'Add Benchmark Row',
      columns: [
        { key: 'bmId', label: 'Version / Site', type: 'text', placeholder: 'V2.1', mono: true },
        { key: 'baseVal', label: 'Baseline Time/Bill', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Optimized Time/Bill', type: 'number', placeholder: '82', step: '0.5', min: '0' },
        { key: 'r2Val', label: 'Validation R² (%)', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'usePct', label: 'Active Use (%)', type: 'number', placeholder: '76', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'itemsN', label: 'Total Samples / Feeds', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Unit Cost', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Bill / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'r2Val', label: 'Mean Validation R²', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Feed Testing Labs', roleResponsibility: 'Gold-standard wet chemistry, toxin panels, and blind cross-validation', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Data & Mobile Developers', roleResponsibility: 'Offline-first LP solver, CC-BY API endpoints, and price scraper feeds', coordinationCadence: 'Monthly' },
      { organization: 'Extension Nutritionists', roleResponsibility: 'Ground-truthing farmer ingredient names and local bag weights', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'CC-BY Open Feed Data', description: 'Tropical nutrient tables remain freely downloadable without paywalls.' },
      { label: 'Clear Uncertainty Bands', description: 'App flags out-of-range scans instead of masking bad guesses.' },
      { label: 'Independent Price Feeds', description: 'Ration solvers stay free of hidden feed-brand kickback bias.' },
      { label: 'Local Language Units', description: 'Outputs display kg/scoop recipes matched to everyday barn tools.' },
    ],
  },
  sustainable_crop_feedpark: {
    hypothesisLabel: 'Integrated Crop–Feed Park & Zero-Waste Nutrition Hypothesis',
    sampleALabel: 'Dual-Purpose Maize / Feed Eco-Park / TMR Bales / Blotong / Steam-Flake',
    sampleBLabel: 'Haul/Waste Cut, Digestibility/Milk/ha Gain, Shelf Months & Payback',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Resour. Conserv.' },
      { key: 'system', label: 'Integration Model', type: 'text', placeholder: 'Eco-Park / TMR Bale' },
      { key: 'scale', label: 'Throughput / Ha', type: 'text', placeholder: '10–200 t/d' },
      { key: 'gain', label: 'Energy & Waste', type: 'text', placeholder: '-58% haul, +22% milk/ha' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Capex / moisture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Scale & Streams)',
      title: 'Tonnage/Ha, Moisture/Energy Input, Capex & Hub Type Log',
      addLabel: 'Add Hub / Variety',
      columns: [
        { key: 'hubId', label: 'Hub / Variety', type: 'text', placeholder: 'PRK-01', mono: true },
        { key: 'volVal', label: 'Vol. (t/mo or ha)', type: 'number', placeholder: '80', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '45', step: '1', min: '0' },
        { key: 'shelfMo', label: 'Shelf / Cycle (mo)', type: 'number', placeholder: '6', min: '1' },
        { key: 'kind', label: 'System', type: 'select', options: ['Dual Maize / Blotong', 'Feed Eco-Park', 'TMR Bales / Flaking', 'Capstone Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Efficiency & Returns)',
      title: 'Haul/Landfill/CH4 Cut, Milk/Energy Gain & Payback',
      addLabel: 'Add Performance Row',
      columns: [
        { key: 'pfId', label: 'Batch / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Waste', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Integrated Cost/Waste', type: 'number', placeholder: '48', step: '0.5', min: '0' },
        { key: 'milkPct', label: 'Yield / Energy + %', type: 'number', placeholder: '18', step: '0.5' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volVal', label: 'Total Volume / Area', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capexK', label: 'Total Capex', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / Haul Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'payYr', label: 'Mean Payback', unit: ' yrs', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Sugar & Food Industrial Parks', roleResponsibility: 'Dedicated clean residue chutes and shared biogas-steam lines', coordinationCadence: 'Monthly' },
      { organization: 'Plant Breeders & Seed Firms', roleResponsibility: 'Dual-purpose maize grain + digestible stover multi-location trials', coordinationCadence: 'Seasonal' },
      { organization: 'Regional Dairy Cooperatives', roleResponsibility: 'Guaranteed TMR bale offtake and rural delivery routing', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Landfill-Zero Accountability', description: 'Parks track wet residue tonnage diverted with third-party weigh tickets.' },
      { label: 'Smallholder Price Access', description: 'Balanced TMR bales remain fairly priced for 1–5 cow remote keepers.' },
      { label: 'Heavy-Metal Industrial Audits', description: 'Blotong/vinasse checked rigorously before entering food-chain crops.' },
      { label: 'Open Blueprint Sharing', description: 'Modular park layouts published for municipal agro-zones globally.' },
    ],
  },
};

export function buildCluster20Config(spec: Cluster20ConfigSpec): ProjectInstrumentConfig {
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
