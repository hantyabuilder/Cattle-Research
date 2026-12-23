import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster25Archetype =
  | 'soil_fauna_bioindicators'
  | 'microbiome_enzyme_health'
  | 'grazing_hydrology_carbon'
  | 'habitat_canopy_corridors'
  | 'restoration_field_tools';

export interface Cluster25ConfigSpec {
  slug: string;
  archetype: Cluster25Archetype;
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

const ARCHETYPES: Record<Cluster25Archetype, Tpl> = {
  soil_fauna_bioindicators: {
    hypothesisLabel: 'Soil Fauna, Bio-Indicator & Trophic Balance Hypothesis',
    sampleALabel: 'Earthworms / Dung Beetles / Nematodes / Pollinators / Birds / Herps',
    sampleBLabel: 'Species/Density Gain, Burial/Decay Rate, Toxicity Cut & Indicator Fit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Soil Ecol.' },
      { key: 'taxa', label: 'Bio-Indicator', type: 'text', placeholder: 'Worms / Beetles / EPT' },
      { key: 'regime', label: 'Grazing Contrast', type: 'text', placeholder: 'Rotational vs. Cont.' },
      { key: 'effect', label: 'Biodiversity Δ', type: 'text', placeholder: '+2.6× worms, -55% flies' },
      { key: 'gap', label: 'Confounder', type: 'text', placeholder: 'Season / ivermectin' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Transects & Plots)',
      title: 'Plots/Traps Sampled, Paddock Area, Taxa Class & Season Log',
      addLabel: 'Add Survey Plot',
      columns: [
        { key: 'plId', label: 'Plot / Trap', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'trpN', label: 'Traps / Cores', type: 'number', placeholder: '12', min: '0' },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'sppN', label: 'Species (#)', type: 'number', placeholder: '22', min: '0' },
        { key: 'grp', label: 'Taxa', type: 'select', options: ['Earthworm / Beetle', 'Nematode / EPT', 'Pollinator / Bird', 'Herps / Predators'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Recovery & Health)',
      title: 'Fly/Loss/Pest Cut, Fauna Survival % & Function Gain ×',
      addLabel: 'Add Survey Wave',
      columns: [
        { key: 'wvId', label: 'Season / Yr', type: 'text', placeholder: 'WET-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Tox', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Regen Loss/Tox', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'survPct', label: 'Survival / Pass %', type: 'number', placeholder: '89', step: '0.5', min: '0', max: '100' },
        { key: 'gainX', label: 'Density Gain (×)', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'trpN', label: 'Traps / Cores', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'sppN', label: 'Mean Species', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Tox Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'gainX', label: 'Mean Density Gain', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Soil & Wildlife Ecologists', roleResponsibility: 'Taxonomic IDs, pitfall traps, and paired control paddock sampling', coordinationCadence: 'Seasonal' },
      { organization: 'Ranch & Cooperative Managers', roleResponsibility: 'Ivermectin-free rest buffers and bird-safe grazing rotations', coordinationCadence: 'Monthly' },
      { organization: 'Watershed & Park Monitors', roleResponsibility: 'Stream EPT scoring and night-corral predator coexistence', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Non-Lethal Sampling Preference', description: 'Acoustic and visual counts used wherever feasible over kill traps.' },
      { label: 'Zero Ivermectin Dumping', description: 'Botanical and targeted wormers protect fragile dung beetle food webs.' },
      { label: 'Calf–Predator Coexistence', description: 'Zero poison baits; solar night corrals safeguard calves and owls.' },
      { label: 'Paired Honest Controls', description: 'Seasonal rainfall differences separated cleanly from grazing effects.' },
    ],
  },
  microbiome_enzyme_health: {
    hypothesisLabel: 'Mycorrhizae, Soil Enzyme, Microbial CUE & Bio-Remediation Hypothesis',
    sampleALabel: 'AMF Fungi / Biochar Suppression / Enzymes / PSB / Rhizobium / Exudates',
    sampleBLabel: 'Colonization %, Pathogen/Residue Cut %, CUE Ratio & CEC/P Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Soil Biol. Biochem.' },
      { key: 'microbe', label: 'Microbial Assay', type: 'text', placeholder: 'AMF / DHA / PSB / CUE' },
      { key: 'amend', label: 'Input / System', type: 'text', placeholder: 'Manure / Biochar / No-till' },
      { key: 'gain', label: 'Measured Shift', type: 'text', placeholder: '+48% AMF, -60% wilt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'pH / lab lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Assays & Treatments)',
      title: 'Soil Samples, Treatment Rate t/ha, Depth cm & Assay Class Log',
      addLabel: 'Add Lab / Plot Assay',
      columns: [
        { key: 'asId', label: 'Sample / Plot', type: 'text', placeholder: 'MIC-01', mono: true },
        { key: 'smpN', label: 'Samples (n)', type: 'number', placeholder: '24', min: '0' },
        { key: 'rateT', label: 'Rate (t/ha)', type: 'number', placeholder: '8', step: '0.5', min: '0' },
        { key: 'depCm', label: 'Depth (cm)', type: 'number', placeholder: '15', min: '0' },
        { key: 'typ', label: 'Assay', type: 'select', options: ['AMF / Hyphae', 'Enzyme / CUE / Exudate', 'PSB / Rhizobium', 'Pathogen / Remediation'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Biological Response)',
      title: 'Pathogen/Residue/Input Cut, AMF/Safe % & Gain Multiplier',
      addLabel: 'Add Assay Result',
      columns: [
        { key: 'rsId', label: 'Batch / Month', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Control Stress/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Stress/Loss', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'colPct', label: 'Col. / Pass (%)', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'cueX', label: 'Activity / CEC (×)', type: 'number', placeholder: '1.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Total Samples', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'colPct', label: 'Mean Col. / Pass', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Stress / Input Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cueX', label: 'Mean Activity Gain', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'University Soil Microbiology Labs', roleResponsibility: 'AMF staining, DHA/phosphatase assays, and isotope CUE checks', coordinationCadence: 'Quarterly' },
      { organization: 'Compost & Biochar Producers', roleResponsibility: 'Standardized pyrolysis temps, pathogen kill, and inoculum shelf life', coordinationCadence: 'Monthly' },
      { organization: 'Integrated Forage Farmers', roleResponsibility: 'No-till renovation drills, legume strips, and reduced synthetic sprays', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Native Strain Priority', description: 'Local Rhizobium/PSB strains isolated safely without invasive imports.' },
      { label: 'Clean Compost Standards', description: 'Thermophilic kill verified before applying manure teas or char on food.' },
      { label: 'Heavy-Metal Safety Gate', description: 'Remediated mining/pesticide soils tested clean pre-grazing.' },
      { label: 'Open Protocol Transparency', description: 'Standardized enzyme recipes shared free for rural extension labs.' },
    ],
  },
  grazing_hydrology_carbon: {
    hypothesisLabel: 'Deep Subsoil Carbon, Water Sponge, Flux & Aggregate Hypothesis',
    sampleALabel: '5-Yr Water Sponge / 1m+ Brachiaria / NEE / Urine Patch / Sediment / Sat.',
    sampleBLabel: 'SOC tC/ha, +mm PAW, Sediment/Runoff Cut %, MWD Stability & NEE',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Geoderma / Ag. Ecosys.' },
      { key: 'flux', label: 'Metric / Depth', type: 'text', placeholder: 'SOC 1.5m / PAW / NEE' },
      { key: 'soil', label: 'Soil Type', type: 'text', placeholder: 'Oxisol / Vertisol / Loam' },
      { key: 'val', label: 'Measured Flux', type: 'text', placeholder: '+1.6 tC/ha, -58% silt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Saturation / year lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cores & Flux Sites)',
      title: 'Deep Cores/Weirs, Sampling Depth cm, Area ha & Study Focus Log',
      addLabel: 'Add Core / Flux Site',
      columns: [
        { key: 'stId', label: 'Site / Core', type: 'text', placeholder: 'SOC-01', mono: true },
        { key: 'corN', label: 'Cores / Probes', type: 'number', placeholder: '18', min: '0' },
        { key: 'depCm', label: 'Depth (cm)', type: 'number', placeholder: '100', min: '0' },
        { key: 'haN', label: 'Catchment (ha)', type: 'number', placeholder: '120', min: '0' },
        { key: 'focus', label: 'Process', type: 'select', options: ['Deep SOC / Saturation', 'PAW / Runoff / Silt', 'NEE / CH4 Sink', 'Aggregate / Salinity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Carbon & Hydrology)',
      title: 'Runoff/Silt/EC Cut, Ground Cover % & SOC tC/ha/yr Gain',
      addLabel: 'Add Flux Wave',
      columns: [
        { key: 'wvId', label: 'Year / Cycle', type: 'text', placeholder: 'Y05', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/EC', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Regen Loss/EC', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'covPct', label: 'Cover / Sink %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'socT', label: 'SOC (+tC/ha/yr)', type: 'number', placeholder: '1.3', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'corN', label: 'Cores / Probes', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'socT', label: 'Mean SOC Gain', unit: ' tC/ha', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / EC Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'covPct', label: 'Mean Cover / Sink', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Soil Physics & Hydrology Labs', roleResponsibility: 'Hydraulic coring, bulk density, MAOC fractions, and turbidity weirs', coordinationCadence: 'Semi-annual' },
      { organization: 'River Basin Authorities', roleResponsibility: 'Downstream silt tracking and spring discharge monitoring', coordinationCadence: 'Quarterly' },
      { organization: 'Grazing Cooperatives', roleResponsibility: 'Residual grass-height discipline and seasonal deferment schedules', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Equivalent-Soil-Mass Sampling', description: 'Bulk-density changes corrected strictly before claiming SOC gains.' },
      { label: 'Honest Saturation Ceilings', description: 'Crediting stops honestly once clay/silt MAOC reaches plateau.' },
      { label: 'No Methanotroph Hype', description: 'Modest pasture CH4 sinks reported strictly alongside real enteric flux.' },
      { label: 'Water Justice Downstream', description: 'Silt reductions shared publicly protecting downstream village taps.' },
    ],
  },
  habitat_canopy_corridors: {
    hypothesisLabel: 'Multi-Tier Canopy, Living Fence, Riparian & Connectivity Hypothesis',
    sampleALabel: '4-Tier Canopy / Living Fence / Shade Buffer / Park Buffer / Bamboo Filter',
    sampleBLabel: 'Shade -°C, NO3/PO4 Cut %, LER Yield Ratio & Wildlife Connectivity ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agrofor. Syst.' },
      { key: 'design', label: 'Canopy / Corridor', type: 'text', placeholder: '4-Tier / Fence / Riparian' },
      { key: 'density', label: 'Trees/ha or Width', type: 'text', placeholder: '300 t/ha / 10 m strip' },
      { key: 'gain', label: 'Cooling & Filter', type: 'text', placeholder: '-4.2°C soil, -70% NO3' },
      { key: 'gap', label: 'Trade-off', type: 'text', placeholder: 'Overshade / labor' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Corridors & Trees)',
      title: 'Hectares/km Planted, Trees Planted, Canopy % & Architecture Log',
      addLabel: 'Add Corridor / Plot',
      columns: [
        { key: 'crId', label: 'Corridor / Site', type: 'text', placeholder: 'CAN-01', mono: true },
        { key: 'haKm', label: 'Area (ha / km)', type: 'number', placeholder: '25', step: '0.5', min: '0' },
        { key: 'trN', label: 'Trees (k)', type: 'number', placeholder: '6.5', step: '0.5', min: '0' },
        { key: 'shPct', label: 'Canopy (%)', type: 'number', placeholder: '32', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Structure', type: 'select', options: ['4-Tier Canopy', 'Living Fence', 'Park / Forest Link', 'Riparian Filter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Microclimate & Filter)',
      title: 'Nutrient/Incursion/Cost Cut, Survival % & LER / Conn. ×',
      addLabel: 'Add Monitoring Wave',
      columns: [
        { key: 'mvId', label: 'Year / Season', type: 'text', placeholder: 'Y03', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Canopy Loss/Cost', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Tree Survival %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'lerX', label: 'LER / Conn. (×)', type: 'number', placeholder: '1.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haKm', label: 'Total ha / km', unit: '', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'trN', label: 'Trees (k)', unit: ' k', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Tree Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agroforestry & Park Rangers', roleResponsibility: 'Native seedling choices, buffer boundaries, and poaching deterrence', coordinationCadence: 'Quarterly' },
      { organization: 'Village Nursery Groups', roleResponsibility: 'Local fodder-tree propagation, grafting, and women-led sales', coordinationCadence: 'Monthly' },
      { organization: 'Grazing Landowners', roleResponsibility: 'Pruning cycles keeping grass sunlit below optimal 35% canopy', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Native Species Priority', description: 'Indigenous fodder and timber trees preferred over invasive exotics.' },
      { label: 'Community Buffer Benefit', description: 'Park-edge farmers gain higher fodder/milk income, ending conflict.' },
      { label: 'Zero Forced Evictions', description: 'Wildlife corridors built through voluntary paid village agreements.' },
      { label: '3-Year Survival Auditing', description: 'Success measured by living trees at year 3, not seedlings handed out.' },
    ],
  },
  restoration_field_tools: {
    hypothesisLabel: 'Acoustic Audits, Seed Balls, Ex-Mine Recovery & Field Kit Hypothesis',
    sampleALabel: 'AudioMoth / Seed Pellet / Tin-Mine / Open Soil Kit / Keystone Blueprint',
    sampleBLabel: 'Tool/Audit Cost $, Establ. ×, Lab Correlation R² & Restoration Area',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Restor. Ecol.' },
      { key: 'tool', label: 'Tool / Method', type: 'text', placeholder: 'Audio / Pellet / Kit' },
      { key: 'site', label: 'Landscape', type: 'text', placeholder: 'Savanna / Mine / Farm' },
      { key: 'perf', label: 'Cost & Accuracy', type: 'text', placeholder: '$12 kit, R² 0.86' },
      { key: 'gap', label: 'Hurdle', type: 'text', placeholder: 'Humidity / calibration' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Kits & Deployments)',
      title: 'Kits/Recorders/Ha Deployed, Unit Cost $, Sites & Track Log',
      addLabel: 'Add Tool / Site',
      columns: [
        { key: 'tlId', label: 'Kit / Plot', type: 'text', placeholder: 'RST-01', mono: true },
        { key: 'qtyN', label: 'Units / Ha (n)', type: 'number', placeholder: '40', min: '0' },
        { key: 'costUsd', label: 'Cost ($/unit or ha)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'sitN', label: 'Villages / Sites', type: 'number', placeholder: '12', min: '0' },
        { key: 'track', label: 'Track', type: 'select', options: ['Acoustic Cert.', 'Seed Pellets / Mine', 'Open Soil Kit', 'Keystone Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cost & Accuracy)',
      title: 'Cost/Loss Cut, Lab Match/Verify % & Establishment ×',
      addLabel: 'Add Trial Result',
      columns: [
        { key: 'trId', label: 'Trial / Plot', type: 'text', placeholder: 'T01', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Tool Cost/Loss', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Match / Safe %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'estX', label: 'Establ. / Gain ×', type: 'number', placeholder: '2.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'qtyN', label: 'Units / Ha', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Unit Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Match / Safe', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Restoration Volunteers', roleResponsibility: 'Field soil kits, seed-ball rolling, and quarterly photo monitoring', coordinationCadence: 'Monthly' },
      { organization: 'Bioacoustics & Open-Hardware Labs', roleResponsibility: 'AudioMoth scripts, calibration curves, and open BOM guides', coordinationCadence: 'Quarterly' },
      { organization: 'Reclamation & Nature Funds', roleResponsibility: 'Post-mine safety sign-offs and nature-positive credit payments', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Strict Ex-Mine Metal Screening', description: 'Tailings milk and grass tested safe before opening any herd grazing.' },
      { label: 'Affordable Open Diagnostics', description: 'Soil kits stay under $15 with zero recurring proprietary reagent lock-in.' },
      { label: 'Honest Audio Calibration', description: 'Automated acoustic indices verified against human bird/frog experts.' },
      { label: 'Farmer-Owned Restoration Maps', description: 'Communities hold full ownership of soil and biodiversity credit records.' },
    ],
  },
};

export function buildCluster25Config(spec: Cluster25ConfigSpec): ProjectInstrumentConfig {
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
