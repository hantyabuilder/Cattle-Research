import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster34Archetype =
  | 'physiology_hormones_blood'
  | 'barn_cooling_architecture'
  | 'diet_water_heat_mitigation'
  | 'genetics_repro_heat_traits'
  | 'sensors_apps_economics';

export interface Cluster34ConfigSpec {
  slug: string;
  archetype: Cluster34Archetype;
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

const ARCHETYPES: Record<Cluster34Archetype, Tpl> = {
  physiology_hormones_blood: {
    hypothesisLabel: 'Thermoregulation, Endocrine, Gut, Hoof & Rehydration Physiology Hypothesis',
    sampleALabel: 'Indicus/Taurus / Panting / Thyroid / Mammary Flow / Leaky Gut / Hoof / Walk',
    sampleBLabel: 'Rectal -°C, Panting BPM, Biomarker Δ, Milk/Welfare Impact & THI Break',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Biometeorol.' },
      { key: 'breed', label: 'Breed / Stage', type: 'text', placeholder: 'Gyr×Hol / Lact. / Dry' },
      { key: 'thi', label: 'THI Band', type: 'text', placeholder: '68–88 THI' },
      { key: 'resp', label: 'Response Δ', type: 'text', placeholder: '-0.8°C, -18 BPM' },
      { key: 'gap', label: 'Gap', type: 'text', placeholder: 'Night Tmin lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cohorts & Assays)',
      title: 'Animals Monitored, THI Peak, Assays/Cow & Focus Log',
      addLabel: 'Add Physio Cohort',
      columns: [
        { key: 'phId', label: 'Group / Farm', type: 'text', placeholder: 'PHY-01', mono: true },
        { key: 'cowN', label: 'Cattle (n)', type: 'number', placeholder: '40', min: '1' },
        { key: 'thiVal', label: 'Peak THI', type: 'number', placeholder: '84', step: '0.5', min: '50' },
        { key: 'smpN', label: 'Assays / cow', type: 'number', placeholder: '6', min: '1' },
        { key: 'kind', label: 'System', type: 'select', options: ['Core / Sweat / Panting', 'Hormones / Blood Flow', 'Rumen / Leaky Gut', 'Hoof / Hydration / Wallow'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Stress & Recovery)',
      title: 'Peak Core/BPM/Lesion Cut, Normal Pass % & THI Breakpoint',
      addLabel: 'Add Reading Wave',
      columns: [
        { key: 'rdId', label: 'Wave / Season', type: 'text', placeholder: 'HOT-26', mono: true },
        { key: 'baseVal', label: 'Stressed Val', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Adapted / Cooled', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'okPct', label: 'Comfort Pass %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'dT', label: 'Core Δ (°C)', type: 'number', placeholder: '0.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Total Cattle', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'thiVal', label: 'Mean Peak THI', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Heat Strain Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'dT', label: 'Mean Core Drop', unit: ' °C', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Physiology Labs', roleResponsibility: 'Non-invasive loggers, blood hormone ELISA, and mastitis/hoof scoring', coordinationCadence: 'Monthly' },
      { organization: 'Partner Dairy & Beef Herds', roleResponsibility: 'Consistent milking shifts, water logs, and gentle chute handling', coordinationCadence: 'Weekly' },
      { organization: 'IACUC Welfare Reviewers', roleResponsibility: 'Strict stopping rules whenever rectal temps hit >=40.5°C', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'No Intentional Extreme Heating', description: 'Trials monitor natural seasonal waves with shade/water rescues always ready.' },
      { label: 'Immediate Emergency Cooling', description: 'Any cow above 40.5°C or panting >=100 BPM receives immediate dousing.' },
      { label: 'Minimal Blood Draw Volumes', description: 'Thermal cameras and saliva tests replace invasive sampling where feasible.' },
      { label: 'Zero Unshaded Ties', description: 'Control groups retain minimum humane roof or tree cover at all times.' },
    ],
  },
  barn_cooling_architecture: {
    hypothesisLabel: 'Passive Roofs, Evap Pads, Shade, Fans, Soakers & Malqaf Hypothesis',
    sampleALabel: 'THI Fan / Evap Pad / Ridge Roof / Shade / Hydrogel / Malqaf / Solar Chiller',
    sampleBLabel: 'Peak Barn -°C, Airflow m/s, Water/kWh Cut %, Milk +L/d & Payback',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Build. Environ. / AgEng' },
      { key: 'arch', label: 'Cooling Design', type: 'text', placeholder: 'Roof / Evap / Shade / Fan' },
      { key: 'clim', label: 'Climate', type: 'text', placeholder: 'Humid / Semi-arid' },
      { key: 'gain', label: 'Drop & Save', type: 'text', placeholder: '-4.5°C, +2.1 L/d' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'High RH / dust' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barns & Retrofits)',
      title: 'Barns/Paddocks, Cows Served, Capex $/cow & Tech Log',
      addLabel: 'Add Barn Design',
      columns: [
        { key: 'bnId', label: 'Barn / Site', type: 'text', placeholder: 'CLG-01', mono: true },
        { key: 'cowN', label: 'Cows (n)', type: 'number', placeholder: '40', min: '1' },
        { key: 'capUsd', label: 'Capex ($/cow)', type: 'number', placeholder: '65', min: '0' },
        { key: 'airMs', label: 'Airflow (m/s)', type: 'number', placeholder: '2.2', step: '0.1', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['THI Soaker / Fan / Pad', 'Roof / Malqaf / Paint', 'Shade Sail / Agroforest', 'Hydrogel / Water Chiller'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Thermal & Yield)',
      title: 'Heat/Water/kWh Cut, Comfort Pass % & Peak ΔT °C',
      addLabel: 'Add Thermal Check',
      columns: [
        { key: 'thId', label: 'Month / Test', type: 'text', placeholder: 'AUG-26', mono: true },
        { key: 'baseVal', label: 'Un-Cooled Load/kWh', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Cooled Load/kWh', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'comPct', label: 'THI Safe (%)', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'dT', label: 'Barn ΔT (°C)', type: 'number', placeholder: '4.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Cooled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capUsd', label: 'Mean Capex $/cow', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Load / Energy Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'dT', label: 'Mean Barn ΔT', unit: ' °C', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Tropical Barn Architects', roleResponsibility: 'CFD ridge venting, Malqaf scoops, reflective roofs, and safe overhangs', coordinationCadence: 'Quarterly' },
      { organization: 'Solar & Pump Installers', roleResponsibility: 'DC fan sizing, intermittent soaking timers, and trough chiller wiring', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Dairy Groups', roleResponsibility: 'Low-cost shade sail towing, lime whitewashing, and filter rinsing', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Passive-First Low Energy', description: 'Orientation, trees, and white roofs come before electric AC loads.' },
      { label: 'No Excess Humidity Spikes', description: 'Misting paused above 80% RH avoiding dangerous heat-index traps.' },
      { label: 'Dry Clean Bedding Priority', description: 'Bunk soakers keep feed troughs dry and stalls free of mastitis mud.' },
      { label: 'Storm-Safe Anchoring', description: 'Shade sails and towers engineered for tropical cyclone wind loads.' },
    ],
  },
  diet_water_heat_mitigation: {
    hypothesisLabel: 'Osmolytes, Chilled Water, Evening Feeding, Buffers & Fats Hypothesis',
    sampleALabel: 'Betaine / Chilled H2O / Night Graze / DCAD / Bypass Fat / Vit C-E / Yeast',
    sampleBLabel: 'DMI +kg/d, Milk +L/d, Core -°C, Oxidative/SCC Cut % & Cost $/cow',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Anim.' },
      { key: 'nutr', label: 'Diet Strategy', type: 'text', placeholder: 'Betaine / Fat / DCAD' },
      { key: 'dose', label: 'Dose / Shift', type: 'text', placeholder: '20 g/d / 18:00 PM' },
      { key: 'gain', label: 'Intake & Milk', type: 'text', placeholder: '+1.4 kg DMI, +1.8 L' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Cost / palatability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Rations & Shifts)',
      title: 'Cows Fed, Dose/Shift, Added Cost $/d & Intervention Log',
      addLabel: 'Add Diet Trial',
      columns: [
        { key: 'dtId', label: 'Trial / Pen', type: 'text', placeholder: 'NUT-01', mono: true },
        { key: 'cowN', label: 'Cows (n)', type: 'number', placeholder: '32', min: '1' },
        { key: 'durD', label: 'Days (n)', type: 'number', placeholder: '56', min: '1' },
        { key: 'costHd', label: 'Cost ($/hd/d)', type: 'number', placeholder: '0.35', step: '0.05', min: '0' },
        { key: 'kind', label: 'Strategy', type: 'select', options: ['Osmolyte / Antioxidant', 'Bypass Fat / Yeast', 'DCAD / Electrolyte', 'Chilled H2O / Night Shift'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Intake & Milk)',
      title: 'Drop/Oxidative Cut, Milk/DMI Parity % & +L/d Gain',
      addLabel: 'Add Trial Result',
      columns: [
        { key: 'rsId', label: 'Arm / Week', type: 'text', placeholder: 'TRT-W4', mono: true },
        { key: 'baseVal', label: 'Control Drop/MDA', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Drop/MDA', type: 'number', placeholder: '54', step: '0.5', min: '0' },
        { key: 'parPct', label: 'Yield Kept (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Milk (+L/d)', type: 'number', placeholder: '1.7', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Total Cows Fed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean $/hd/d', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drop / MDA Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'mlkAdd', label: 'Mean Milk Lift', unit: ' L/d', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Nutritionists', roleResponsibility: 'Balanced DCAD, safe fat ceilings, and rumen-pH safety checks', coordinationCadence: 'Monthly' },
      { organization: 'Feed-Mill & Co-Op Suppliers', roleResponsibility: 'Consistent premix blending, evening delivery, and local salt sourcing', coordinationCadence: 'Monthly' },
      { organization: 'Farm Dairy Hands', roleResponsibility: 'Fresh clean trough refills, bunk sweeping, and feeding-time shifts', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'No Excess Fat Acidosis', description: 'Bypass-fat doses stay capped <=3% DM protecting healthy rumens.' },
      { label: 'Clean Un-Spoiled Trough Water', description: 'Chilled drinkers scrubbed weekly removing biofilm and warm algae.' },
      { label: 'Affordability First', description: 'Zero-cost evening feeding promoted alongside paid additive options.' },
      { label: 'Predator-Safe Night Grazing', description: 'Night schedules run strictly inside secure fenced shaded paddocks.' },
    ],
  },
  genetics_repro_heat_traits: {
    hypothesisLabel: 'SLICK Gene, HSP70/90, Embryo, Bull Semen & Breeding Index Hypothesis',
    sampleALabel: 'SLICK / Oocyte / Maternal Heat / Bull Semen / 5:8 Hol×Gyr / Index',
    sampleBLabel: 'THI Slope Cut %, Conception +pts, Colostrum IgG & Lifetime Profit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Genet. Sel. Evol.' },
      { key: 'gene', label: 'Marker / Cross', type: 'text', placeholder: 'SLICK / HSP70 / 5:8' },
      { key: 'trait', label: 'Trait', type: 'text', placeholder: 'Fertility / IgG / Milk' },
      { key: 'gain', label: 'Effect', type: 'text', placeholder: '+12 pts conc, -0.5°C' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Linkage / n' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Genotypes & Herds)',
      title: 'Animals Genotyped/Scored, Cross Ratio, Lactations & Track Log',
      addLabel: 'Add Genetic Cohort',
      columns: [
        { key: 'gnId', label: 'Herd / Line', type: 'text', placeholder: 'GEN-01', mono: true },
        { key: 'hdN', label: 'Head (n)', type: 'number', placeholder: '120', min: '1' },
        { key: 'locN', label: 'Markers / Traits', type: 'number', placeholder: '8', min: '1' },
        { key: 'genYr', label: 'Years / Lact.', type: 'number', placeholder: '3', min: '1' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['SLICK / HSP / Mito', '5:8 Cross / Acclim.', 'Oocyte / IgG / Bull', 'Climate Index'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Resilience & Fertility)',
      title: 'Loss/Defect Cut, Surv./Conc. % & Lifetime +$/cow',
      addLabel: 'Add Genetic Result',
      columns: [
        { key: 'grId', label: 'Line / Season', type: 'text', placeholder: 'SLK-HOT', mono: true },
        { key: 'baseVal', label: 'Temp. Breed Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Resilient Loss', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'sucPct', label: 'Conc. / Surv. %', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'addUsd', label: 'Profit (+$/cow)', type: 'number', placeholder: '145', step: '5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Total Head Scored', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'genYr', label: 'Mean Years Tracked', unit: ' yr', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Heat Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'sucPct', label: 'Mean Conc. / Surv.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Genomics & AI Centers', roleResponsibility: 'CASA semen stress screening, PRLR/HSP assays, and sire index updates', coordinationCadence: 'Quarterly' },
      { organization: 'Breeder Associations', roleResponsibility: 'Phenotype recording, calving survival logs, and balanced cross ratios', coordinationCadence: 'Semi-annual' },
      { organization: 'National Livestock Extension', roleResponsibility: 'Steering subsidy straws away from unsuited pure-temperate bulls', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Honest Imported-Breed Warnings', description: 'Smallholders never sold fragile pure-Holstein heifers without cooling plans.' },
      { label: 'Protect Native Gene Pools', description: 'Heat-adaptive Gyr, Bali, and local traits conserved against wipeout.' },
      { label: 'Multi-Trait Balanced Indices', description: 'Selection guards fertility and longevity alongside peak daily liters.' },
      { label: 'Cool Dry-Cow Protection', description: 'Pregnant cows shielded from late-gestation stress protecting unborn calves.' },
    ],
  },
  sensors_apps_economics: {
    hypothesisLabel: 'Wearables, IR Triage, Forecast Apps, Belt Economics & Master Guide Hypothesis',
    sampleALabel: 'Ear-Tag Sensor / THI App / IR Camera / Belt $ Loss / Master Guide',
    sampleBLabel: 'Error ±°C, Lead Hrs, Alert Speed, Belt $M Loss & Cooling BCR ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Ag.' },
      { key: 'tool', label: 'Sensor / Model', type: 'text', placeholder: 'Ear-Tag / IR / App / Econ' },
      { key: 'scale', label: 'Farms / Cows', type: 'text', placeholder: '10–500 farms' },
      { key: 'gain', label: 'Accuracy / BCR', type: 'text', placeholder: '±0.2°C, BCR 3.2×' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Signal / battery' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Sensors & Pilots)',
      title: 'Farms/Devices, Lead Hrs, Cost $/unit & Track Log',
      addLabel: 'Add Pilot / Audit',
      columns: [
        { key: 'snId', label: 'Device / Belt', type: 'text', placeholder: 'SNS-01', mono: true },
        { key: 'devN', label: 'Tags / Farms', type: 'number', placeholder: '120', min: '1' },
        { key: 'costUsd', label: 'Cost ($/unit)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'leadHr', label: 'Lead / Scan', type: 'number', placeholder: '48', min: '0' },
        { key: 'kind', label: 'Tool', type: 'select', options: ['Ear-Tag Core Sensor', 'IR Eye / Udder Cam', 'THI Forecast App', 'Belt Econ / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accuracy & ROI)',
      title: 'Surprise-Loss Cut, Sensitivity/Acc. % & BCR ×',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'vlId', label: 'Season / Test', type: 'text', placeholder: 'SUM-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Alerted Loss/Lag', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Acc. / Sens. %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: 'BCR (×)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'devN', label: 'Devices / Farms', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Cost / Unit', unit: ' $', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcrX', label: 'Mean Cooling BCR', unit: ' ×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Met-Station & Ag-Tech Teams', roleResponsibility: 'Local THI API tuning, battery checks, and SMS fallback delivery', coordinationCadence: 'Monthly' },
      { organization: 'Parlor Techs & Para-Vets', roleResponsibility: '5-sec IR eye/udder triage and timely tag alert follow-up cooling', coordinationCadence: 'Weekly' },
      { organization: 'Dairy Policy Treasuries', roleResponsibility: 'Using hard belt-loss audits to prioritize shade and fan grant budgets', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Offline SMS Alert Fallback', description: 'Apps never lock warnings behind smartphone-only or pricey cloud plans.' },
      { label: 'Replace Painful Probes Gently', description: 'IR and ear-tag checks lower animal handling stress every shift.' },
      { label: 'Transparent ROI Claims', description: 'Economic loss audits separate pure heat effects from poor nutrition.' },
      { label: 'Open Repairable Hardware', description: 'Ear-tag specs and THI alert rules published free for local co-ops.' },
    ],
  },
};

export function buildCluster34Config(spec: Cluster34ConfigSpec): ProjectInstrumentConfig {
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
