import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster41Archetype =
  | 'colostrum_neonatal_immunity'
  | 'calf_nutrition_weaning_growth'
  | 'transition_metabolic_health'
  | 'lactation_dry_udder_care'
  | 'housing_tools_heifer_business';

export interface Cluster41ConfigSpec {
  slug: string;
  archetype: Cluster41Archetype;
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

const ARCHETYPES: Record<Cluster41Archetype, Tpl> = {
  colostrum_neonatal_immunity: {
    hypothesisLabel: 'Colostrum, Synbiotics, Maternal Minerals, Colostrum Bank, MOS, Electrolytes & Brix Hypothesis',
    sampleALabel: 'Colostrum / Synbiotic / Dam Minerals / Bank / MOS / Electrolyte / Brix / Tannin / Oils',
    sampleBLabel: 'Serum IgG g/L, FPT/Scour/Mort. Cut %, Abx Cut % & Recovery %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci.' },
      { key: 'inter', label: 'Intervention', type: 'text', placeholder: 'Colostrum / MOS / Brix' },
      { key: 'nVal', label: 'Calves (n)', type: 'text', placeholder: '40–300 calves' },
      { key: 'gain', label: 'Immunity / Gut', type: 'text', placeholder: 'FPT <10%, -50% Abx' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Heat / storage' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Calves & Doses)',
      title: 'Calves Enrolled, Brix/IgG, Dose Cost & Track Log',
      addLabel: 'Add Calf Cohort',
      columns: [
        { key: 'cfId', label: 'Cohort / Farm', type: 'text', placeholder: 'CLF-01', mono: true },
        { key: 'clfN', label: 'Calves (n)', type: 'number', placeholder: '45', min: '1' },
        { key: 'brixVal', label: 'Brix % / IgG', type: 'number', placeholder: '23', step: '0.5', min: '0' },
        { key: 'costUsd', label: 'Cost ($/calf)', type: 'number', placeholder: '3.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'Protocol', type: 'select', options: ['Colostrum / Bank / Brix', 'Synbiotics / MOS / Tannins', 'Electrolytes / Essential Oils', 'Dam Minerals / Checklist'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Survival & Abx Cut)',
      title: 'FPT/Scour/Abx Cut, Survival % & ADG g/d',
      addLabel: 'Add Health Check',
      columns: [
        { key: 'hcId', label: 'Arm / Week', type: 'text', placeholder: 'W04', mono: true },
        { key: 'baseVal', label: 'Control Scour/FPT', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Scour/FPT', type: 'number', placeholder: '36', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Survival / Se %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'adgG', label: 'ADG (g/day)', type: 'number', placeholder: '620', step: '10', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'clfN', label: 'Calves Enrolled', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'adgG', label: 'Mean ADG', unit: ' g/d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Scour / FPT Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Survival / Se', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Smallholder Dairy Families', roleResponsibility: 'First-hour feeding, navel dips, Brix checks, and daily scour logs', coordinationCadence: 'Daily' },
      { organization: 'Co-Op Calf Health Techs', roleResponsibility: 'Managing frozen colostrum banks, electrolyte packs, and training walks', coordinationCadence: 'Weekly' },
      { organization: 'Veterinary Immunity Labs', roleResponsibility: 'Serum IgG refractometry, fecal pathogen screens, and AMR tracking', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Stop Blanket Calf Antibiotics', description: 'Synbiotics, MOS, and electrolytes replace routine preventive drug dosing.' },
      { label: 'Colostrum Within 4 Hours', description: 'Ensure newborn calves receive hygienic first milk regardless of calf sex.' },
      { label: 'Safe Thaw Temperatures', description: 'Keep water baths <=42 °C avoiding denaturing delicate maternal antibodies.' },
      { label: 'Zero Unassisted Dehydration', description: 'Rapid electrolyte kits prevent painful terminal calf scouring deaths.' },
    ],
  },
  calf_nutrition_weaning_growth: {
    hypothesisLabel: 'Accelerated Feeding, Replacers, Weaning, Papillae, Starter, Water, Silage & Growth Hypothesis',
    sampleALabel: 'Accel. Feed / Plant Replacer / Weaning / Papillae / Starter / Day-1 Water / Silage / Curves',
    sampleBLabel: 'ADG g/d, Feed Cost Cut %, AFC Months & Post-Weaning Slump Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci.' },
      { key: 'diet', label: 'Ration / Curve', type: 'text', placeholder: 'Soy-Mung / Step-Down' },
      { key: 'nVal', label: 'Calves (n)', type: 'text', placeholder: '24–200 calves' },
      { key: 'gain', label: 'ADG & Cost', type: 'text', placeholder: '740 g/d, -32% cost' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Scour / slump' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Diets & Intake)',
      title: 'Calves/Heifers, CP %, Daily Volume/kg & Cost Log',
      addLabel: 'Add Diet Cohort',
      columns: [
        { key: 'dtId', label: 'Arm / Group', type: 'text', placeholder: 'NUT-01', mono: true },
        { key: 'clfN', label: 'Head (n)', type: 'number', placeholder: '36', min: '1' },
        { key: 'cpPct', label: 'CP / DM %', type: 'number', placeholder: '20', step: '0.5', min: '0', max: '100' },
        { key: 'costUsd', label: 'Cost ($/mo)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Accel. Feed / Lact1 Yield', 'Replacer / Local Starter', 'Step-Down / Water / Silage', 'Papillae / Curves / Minerals'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Growth & Transition)',
      title: 'Slump/Cost Cut, ADG g/d & AFC / Lact1 Bonus',
      addLabel: 'Add Weigh Day',
      columns: [
        { key: 'wdId', label: 'Age / Day', type: 'text', placeholder: 'D090', mono: true },
        { key: 'baseVal', label: 'Control Cost/Slump', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Trial Cost/Slump', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'adgG', label: 'ADG (g/day)', type: 'number', placeholder: '710', step: '10', min: '0' },
        { key: 'afcMo', label: 'Est. AFC (mo)', type: 'number', placeholder: '24.5', step: '0.5', min: '18' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'clfN', label: 'Head Tracked', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'adgG', label: 'Mean ADG', unit: ' g/d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Slump Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'afcMo', label: 'Mean Est. AFC', unit: ' mo', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Nutritionists', roleResponsibility: 'Balancing starter CP, rumen-safe amino acids, and local by-product specs', coordinationCadence: 'Monthly' },
      { organization: 'Village Feed Mills', roleResponsibility: 'Pelleting fresh mold-free starters and chelated mineral premixes', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Heifer Raisers', roleResponsibility: 'Daily fresh Day-1 water, tape heart-girth logs, and step-down charts', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Free Clean Water Day 1', description: 'Never withhold drinking water from nursing calves under outdated myths.' },
      { label: 'Gradual Stress-Free Weaning', description: 'Step down milk calmly preventing painful vocalization and gut slumps.' },
      { label: 'Tropical Realistic Growth Goals', description: 'Benchmark indigenous/cross heifers fairly without forcing obese frames.' },
      { label: 'Mycotoxin-Safe Starters', description: 'Screen corn/copra ingredients blocking stunting aflatoxins in calves.' },
    ],
  },
  transition_metabolic_health: {
    hypothesisLabel: 'Ketosis, DCAD, Choline, Bypass Fat, BHB, Vit D3/Ca, Metritis & Uterine Hypothesis',
    sampleALabel: 'Ketosis / DCAD / Choline / Bypass Fat / BHB / D3-Ca Bolus / Metritis / Involution',
    sampleBLabel: 'SCKet./Hypocalc./RP Cut %, Urine pH/BHB, Early Milk +L/d & ROI ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Vet.' },
      { key: 'tool', label: 'Protocol / Test', type: 'text', placeholder: 'DCAD / BHB / RPC / Bolus' },
      { key: 'cows', label: 'Cows (n)', type: 'text', placeholder: '60–400 cows' },
      { key: 'gain', label: 'Clinical Δ', type: 'text', placeholder: '-52% RP, +2.4 L/d' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Forage K%' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Close-Up & Fresh Cows)',
      title: 'Cows Screened, Baseline Issue %, Intervention Cost & Log',
      addLabel: 'Add Transition Cohort',
      columns: [
        { key: 'tcId', label: 'Herd / Arm', type: 'text', placeholder: 'TRN-01', mono: true },
        { key: 'cowN', label: 'Cows (n)', type: 'number', placeholder: '60', min: '1' },
        { key: 'costUsd', label: 'Cost ($/cow)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'prevPct', label: 'Baseline Risk %', type: 'number', placeholder: '28', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Intervention', type: 'select', options: ['DCAD / Ca-D3 Bolus', 'Choline / Bypass Fat', 'BHB Strip / Ketosis Audit', 'Metritis / Uterine Involution'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fresh-Cow Outcomes)',
      title: 'Metabolic/RP Cut, Clean Recovery % & Milk +L/d',
      addLabel: 'Add Day-21 Check',
      columns: [
        { key: 'd21Id', label: 'Wave / Parity', type: 'text', placeholder: 'P2+', mono: true },
        { key: 'baseVal', label: 'Control Issue %', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Managed Issue %', type: 'number', placeholder: '11', step: '0.5', min: '0' },
        { key: 'curPct', label: 'Healthy / Se %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Early Milk (+L/d)', type: 'number', placeholder: '2.2', step: '0.2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Monitored', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'mlkAdd', label: 'Mean Milk Lift', unit: ' L/d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Issue Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'curPct', label: 'Mean Healthy / Se', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Transition Dairy Vets', roleResponsibility: 'Day 5/12 BHB strips, urine pH checks, Ca boluses, and uterine ultrasounds', coordinationCadence: 'Weekly' },
      { organization: 'Forage Mineral Labs', roleResponsibility: 'Potassium/sodium/DCAD assays on local dry-period tropical grasses', coordinationCadence: 'Seasonal' },
      { organization: 'Dairy Barn Managers', roleResponsibility: 'Separate close-up pens, fresh-cow eating space, and morning fever checks', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Zero Antibiotic Withdrawal Waste', description: 'Herbal supportive metritis care protects milk safety honestly.' },
      { label: 'Prevent Downer-Cow Suffering', description: 'Proactive DCAD and Ca boluses stop painful milk-fever collapses.' },
      { label: 'Local Grass Mineral Truth', description: 'Test tropical hay K% rather than copying temperate salt recipes blindly.' },
      { label: 'Early Fever Relief', description: 'Provide shade, clean water, and vet pain control for fresh-cow discomfort.' },
    ],
  },
  lactation_dry_udder_care: {
    hypothesisLabel: 'Dry Length, Galactagogues, 2×/3×, Edema, Teat Sealant, Dry Heat, Extended Lact. & Dam Study Hypothesis',
    sampleALabel: '45 vs 60d Dry / Moringa / 2×–3× / Edema / Sealant / Dry Heat / 18-Mo Lact / Cooled Dams',
    sampleBLabel: 'Milk +L/d, IMI/Abx Cut %, SCC Drop & Lifetime Net ROI',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. Dairy / JDS' },
      { key: 'lever', label: 'Management', type: 'text', placeholder: 'Dry 45d / Sealant / Cool' },
      { key: 'cows', label: 'Cows / Lact.', type: 'text', placeholder: '50–300 cows' },
      { key: 'gain', label: 'Yield & Udder', type: 'text', placeholder: '+2.8 L/d, -58% IMI' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Labor / power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Lactation & Dry Arms)',
      title: 'Cows Enrolled, Cycle/Days, Cost $/cow & Track Log',
      addLabel: 'Add Lactation Arm',
      columns: [
        { key: 'laId', label: 'Arm / Herd', type: 'text', placeholder: 'LAC-01', mono: true },
        { key: 'cowN', label: 'Cows (n)', type: 'number', placeholder: '55', min: '1' },
        { key: 'costUsd', label: 'Cost ($/cow)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'daysN', label: 'Dry / Cycle (d)', type: 'number', placeholder: '45', min: '0' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Dry Length / Heat / Dams', 'Galactagogues / 2× vs. 3×', 'Edema / Teat Sealant', '18-Mo Extended Lactation'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Yield & Udder Health)',
      title: 'IMI/Abx Cut, Control vs. Managed Yield & SCC k/mL',
      addLabel: 'Add Lactation Log',
      columns: [
        { key: 'llId', label: 'Month / Yr', type: 'text', placeholder: 'L1-M3', mono: true },
        { key: 'baseVal', label: 'Control Yield (L/d)', type: 'number', placeholder: '12.5', step: '0.2', min: '0' },
        { key: 'endVal', label: 'Managed Yield (L/d)', type: 'number', placeholder: '15.2', step: '0.2', min: '0' },
        { key: 'abxCut', label: 'IMI / Abx Cut %', type: 'number', placeholder: '58', step: '1', min: '0', max: '100' },
        { key: 'sccVal', label: 'SCC (k/mL)', type: 'number', placeholder: '165', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Enrolled', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Milk Yield Δ' },
      { kind: 'avg', source: 'downstream', key: 'abxCut', label: 'Mean IMI / Abx Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'sccVal', label: 'Mean SCC', unit: ' k', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Co-Op Milk Labs', roleResponsibility: 'SCC tracking, fat/protein curves, and selective dry-cow culture plates', coordinationCadence: 'Monthly' },
      { organization: 'Milking Crew Leaders', roleResponsibility: 'Gentle teat prep, edema massage, clean drying-off, and 2×/3× shift logs', coordinationCadence: 'Daily' },
      { organization: 'Microclimate Engineers', roleResponsibility: 'Low-watt dry-cow shade and misting protecting both dam and unborn calf', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Selective Dry-Cow Antibiotics', description: 'Seal healthy quarters instead of blanket antibiotic tubes at dry-off.' },
      { label: 'Protect Dry-Cow Comfort', description: 'Never stash dry cows in unshaded hot mud sacrificing unborn daughters.' },
      { label: 'Labor Fairness on 3× Shifts', description: 'Avoid unpaid overnight worker fatigue chasing tiny extra milk liters.' },
      { label: 'Safe Botanical Galactagogues', description: 'Verify Moringa/katuk leaves are free of pesticide residue before feeding.' },
    ],
  },
  housing_tools_heifer_business: {
    hypothesisLabel: 'Hutches, Feeders, Ventilation, Waste-Milk, Scales, Warmers, Disbud, Hotels & Manual Hypothesis',
    sampleALabel: 'Hutch / Feeder / Vent / Waste-Milk / Scale / Warmer / Disbud / Hotel / App / Crate / Manual',
    sampleBLabel: 'BRD/Mort./Pain Cut %, Cost $/unit, Net $/hd & Adoption/Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Welf. / Comput.' },
      { key: 'tool', label: 'Tool / Facility', type: 'text', placeholder: 'Hutch / Feeder / Hotel / App' },
      { key: 'scale', label: 'Calves / Units', type: 'text', placeholder: '20–120 head' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '-62% BRD, -3 mo AFC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'CapEx / power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pens, Tools & Models)',
      title: 'Units/Calves, Cost $/unit, Safety/Ease & Track Log',
      addLabel: 'Add Unit / Model',
      columns: [
        { key: 'umId', label: 'Unit / Site', type: 'text', placeholder: 'HSG-01', mono: true },
        { key: 'hdN', label: 'Calves / Users', type: 'number', placeholder: '50', min: '1' },
        { key: 'costUsd', label: 'Cost ($/u or hd)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'adpPct', label: 'Active / Pass %', type: 'number', placeholder: '92', min: '0', max: '100' },
        { key: 'kind', label: 'Category', type: 'select', options: ['Hutch / Vent / Warmer / Crate', 'Auto Feeder / Nipple / Scale', 'Waste-Milk / Disbud / Social', 'Heifer Hotel / App / Manual'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Welfare & Economics)',
      title: 'Mort./Pain/NH3 Cut, Survive/Pass % & AFC / ROI',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'awId', label: 'Wave / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Improved Risk/Cost', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Welfare / Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Net ROI (×)', type: 'number', placeholder: '3.4', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Calves / Users', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Cost $/unit', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Welfare Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Heifer-Hotel Youth Entrepreneurs', roleResponsibility: 'Daily weighing, hutch sanitation, colostrum care, and AI readiness tracking', coordinationCadence: 'Daily' },
      { organization: 'Humane Welfare Vets', roleResponsibility: 'Lidocaine disbudding blocks, socialization audits, and biosecure crates', coordinationCadence: 'Monthly' },
      { organization: 'Open-Hardware Engineers', roleResponsibility: 'ESP32 calf feeders, solar warmers, walk-over scales, and mobile alert apps', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Mandatory Pain Relief on Disbudding', description: 'Always combine local nerve blocks and analgesics ending hot-iron suffering.' },
      { label: 'Pair Social Contact When Clean', description: 'Allow buddy socialization inside dry breezy pens preventing calf isolation.' },
      { label: 'Highland Night Warmth Guaranteed', description: 'Shield newborns below 14 °C with safe electric-free solar thermal boxes.' },
      { label: 'Zero Cross-Village Disease Hauls', description: 'Disinfect washable calf transport crates thoroughly between every delivery.' },
    ],
  },
};

export function buildCluster41Config(spec: Cluster41ConfigSpec): ProjectInstrumentConfig {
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
