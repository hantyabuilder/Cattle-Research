import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster39Archetype =
  | 'forage_barn_handling_gear'
  | 'dairy_cooling_processing_gear'
  | 'biogas_energy_water_kits'
  | 'workshop_parts_enterprise'
  | 'hardware_commons_catalog';

export interface Cluster39ConfigSpec {
  slug: string;
  archetype: Cluster39Archetype;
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

const ARCHETYPES: Record<Cluster39Archetype, Tpl> = {
  forage_barn_handling_gear: {
    hypothesisLabel: 'Chaff, Crush, Waterer, Silage, Cart, Mixer, Trough, Hoof, Hay & Gate Hardware Hypothesis',
    sampleALabel: 'Chaff / Crush / Waterer / Silage / Cart / Mixer / Trough / Hay / Ramp / Headlock / Planter',
    sampleBLabel: 'Local Cost $/unit, Savings vs. Import %, Output kg/hr & Durability Years',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Approp. Tech. J.' },
      { key: 'device', label: 'Device', type: 'text', placeholder: 'Chaff / Crush / Cart' },
      { key: 'mat', label: 'Local Mat.', type: 'text', placeholder: 'Angle iron / PVC / wood' },
      { key: 'gain', label: 'Cost & Life', type: 'text', placeholder: '-62% cost, 8 yr life' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Weld / guard' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Builds & BOM)',
      title: 'Prototypes Built, BOM Cost $, Local Mat. % & Device Log',
      addLabel: 'Add Prototype',
      columns: [
        { key: 'ptId', label: 'Build / Unit', type: 'text', placeholder: 'FAB-01', mono: true },
        { key: 'untN', label: 'Units Built', type: 'number', placeholder: '6', min: '1' },
        { key: 'bomUsd', label: 'BOM ($/unit)', type: 'number', placeholder: '75', step: '1', min: '0' },
        { key: 'locPct', label: 'Local Mat. %', type: 'number', placeholder: '92', min: '0', max: '100' },
        { key: 'kind', label: 'Category', type: 'select', options: ['Chaff / Mixer / UMMB / Crusher', 'Crush / Ramp / Headlock / Vet', 'Waterer / Trough / Slurry Cart', 'Silage / Hay / Planter / Fence'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cost & Field Test)',
      title: 'Import vs. Local Cost, Safety/Durability % & Labor Cut',
      addLabel: 'Add Field Test',
      columns: [
        { key: 'ftId', label: 'Site / Trial', type: 'text', placeholder: 'T01', mono: true },
        { key: 'impVal', label: 'Import / Base Cost', type: 'number', placeholder: '240', step: '5', min: '0' },
        { key: 'locVal', label: 'Local / Trial Cost', type: 'number', placeholder: '82', step: '5', min: '0' },
        { key: 'safPct', label: 'Safety / Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'yrLife', label: 'Est. Life (yrs)', type: 'number', placeholder: '8', step: '0.5', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'untN', label: 'Prototypes Built', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bomUsd', label: 'Mean BOM $/unit', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'impVal', nextKey: 'locVal', label: 'Cost Cut vs. Import Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Safety Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Blacksmith & Welding Shops', roleResponsibility: 'Cutting, welding, stress testing, and local warranty repairs', coordinationCadence: 'Weekly' },
      { organization: 'Smallholder Farm Testers', roleResponsibility: 'Daily ergonomics, feed wastage, and durability logbooks', coordinationCadence: 'Monthly' },
      { organization: 'Open-Hardware Mechanical Engineers', roleResponsibility: 'CAD tolerances, blade guards, and metric/local-steel updates', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Mandatory Finger & Kick Guards', description: 'Chaff cutters, crushers, and gates protect operators from amputations.' },
      { label: 'Women-Ergonomic Weight Limits', description: 'Cart handles, cranks, and slings fit diverse village operator heights.' },
      { label: 'Locally Sourced Fasteners Only', description: 'Avoid rare proprietary bolts forcing machines into scrap heaps.' },
      { label: 'Non-Toxic Barn Coatings', description: 'Skip lead paint near feed mangers, calves, and drinking troughs.' },
    ],
  },
  dairy_cooling_processing_gear: {
    hypothesisLabel: 'Cream Separator, Solar Pasteurizer, Milk Can, Cooler, Pulsator, Meter & Abattoir Hypothesis',
    sampleALabel: 'Separator / Pasteurizer / Milk Can / Clay Cooler / Pulsator / Lactometer / Abattoir / Coir Box',
    sampleBLabel: 'Temp/Bacterial Kill, Reject/Spill Cut %, Cost $/unit & Food-Grade Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. Dairy J.' },
      { key: 'gear', label: 'Dairy/Meat Unit', type: 'text', placeholder: 'Pasteur. / Cooler / Puls.' },
      { key: 'cap', label: 'Capacity', type: 'text', placeholder: '20–250 L/batch' },
      { key: 'gain', label: 'QA Result', type: 'text', placeholder: '5-log kill, -6°C/4h' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Clean / gasket' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Units & Hygiene)',
      title: 'Units Fabricated, Capacity (L), BOM Cost $ & Food-Grade %',
      addLabel: 'Add Unit Build',
      columns: [
        { key: 'duId', label: 'Unit / Co-Op', type: 'text', placeholder: 'DRY-01', mono: true },
        { key: 'untN', label: 'Units Built', type: 'number', placeholder: '8', min: '1' },
        { key: 'bomUsd', label: 'BOM ($/unit)', type: 'number', placeholder: '110', step: '2', min: '0' },
        { key: 'capL', label: 'Cap. (L/batch)', type: 'number', placeholder: '80', min: '1' },
        { key: 'kind', label: 'Function', type: 'select', options: ['Separator / Churn / Pulsator', 'Solar Pasteurizer / Milk Can', 'Clay Cooler / Coir Cool-Box', 'Lactometer / Kit / Abattoir'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Food Safety & Hold)',
      title: 'Sour/Bacteria Cut, Safety Pass % & Δ°C / Log Kill',
      addLabel: 'Add QA Test',
      columns: [
        { key: 'qaId', label: 'Batch / Day', type: 'text', placeholder: 'B01', mono: true },
        { key: 'baseVal', label: 'Baseline Reject/TBC', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Protected Reject/TBC', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'fgPct', label: 'Food-Grade Pass %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'valK', label: 'Drop °C / Log Kill', type: 'number', placeholder: '12', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'untN', label: 'Units Fabricated', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bomUsd', label: 'Mean BOM $/unit', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Reject / TBC Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'fgPct', label: 'Mean Hygiene Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Stainless Sheet Fabricators', roleResponsibility: 'Food-grade TIG welds, smooth seams, and insulated drum assembly', coordinationCadence: 'Monthly' },
      { organization: 'Village Dairy Women Groups', roleResponsibility: 'Cleaning checks, butter churning, lactometer logs, and cooling runs', coordinationCadence: 'Weekly' },
      { organization: 'Food Safety Inspectors', roleResponsibility: 'Swabbing abattoir hoists, pasteurization kill curves, and milk liners', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strictly Food-Grade Liners', description: 'Reject recycled chemical drums; require 304 stainless or certified liners.' },
      { label: 'Smooth Cleanable Welds', description: 'Grind inside seams flat preventing hidden mastitis/Listeria biofilm pockets.' },
      { label: 'Off-Grid Equality', description: 'Pedal and evaporative coolers serve un-electrified mountain villages fairly.' },
      { label: 'Clean Meat Dignity', description: 'Mini-abattoir hoists end muddy slab slaughter protecting rural consumers.' },
    ],
  },
  biogas_energy_water_kits: {
    hypothesisLabel: 'Biogas, Briquette, Gas Holder, Bio-Filter, Drip, Rain, Bone-Char, Screw Press & H2S Hypothesis',
    sampleALabel: 'Biogas / Briquette / Gas Bell / Wash Filter / Vermi / Drip / Rain / Bone-Char / H2S / Fly Trap',
    sampleBLabel: 'CapEx/Fuel/PM2.5/COD Cut %, Output (m3/L/kg) & Uptime/Life %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Energy / Biores.' },
      { key: 'kit', label: 'Kit / Process', type: 'text', placeholder: 'Ferro-cement / H2S / Filter' },
      { key: 'scale', label: 'Output / Flow', type: 'text', placeholder: '4–8 m3/d / 100 L/h' },
      { key: 'gain', label: 'Reduction', type: 'text', placeholder: '-82% H2S, -70% COD' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Leak / media' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Installations & Kits)',
      title: 'Systems Built, CapEx $/unit, Flow/Output & Track Log',
      addLabel: 'Add Energy/H2O Kit',
      columns: [
        { key: 'ekId', label: 'Site / Kit', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'sysN', label: 'Units Built', type: 'number', placeholder: '10', min: '1' },
        { key: 'capUsd', label: 'Cost ($/unit)', type: 'number', placeholder: '185', step: '5', min: '0' },
        { key: 'outVal', label: 'Out (m3 / L/hr)', type: 'number', placeholder: '4.5', step: '0.2', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['Biogas / Gas Bell / H2S', 'Briquette / Heater / Vermi', 'Wash Filter / Bone-Char', 'Drip / Rain / Slurry Press'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Clean Output & Cuts)',
      title: 'Fuel/H2S/COD/Smoke Cut, Pass % & Payback Months',
      addLabel: 'Add Field Audit',
      columns: [
        { key: 'faId', label: 'Wave / Unit', type: 'text', placeholder: 'W01', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Gas', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Loss/Gas', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'upPct', label: 'Uptime / Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'pbMo', label: 'Payback (mo)', type: 'number', placeholder: '14', step: '1', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sysN', label: 'Systems Installed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capUsd', label: 'Mean Cost $/unit', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pollution / Fuel Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Masons & Potters', roleResponsibility: 'Building ferro-cement shells, kiln bone-char filters, and first-flush gutters', coordinationCadence: 'Monthly' },
      { organization: 'Household Kitchen Operators', roleResponsibility: 'Daily manure feeding, briquette drying, and stove-pressure logs', coordinationCadence: 'Weekly' },
      { organization: 'Water & Air Quality Testers', roleResponsibility: 'Measuring COD/TSS washwater, fluoride removal, H2S ppm, and PM2.5', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Biogas Flame & Leak Safety', description: 'Include shut-off valves, flame traps, and soapy-water leak tests before use.' },
      { label: 'Safe Fluoride & Bone Firing', description: 'Char slaughterhouse bone thoroughly preventing pathogen or odor hazards.' },
      { label: 'No Un-Capped Recycled Plastic Burning', description: 'Never melt dirty toxic plastic indoors during lumber fabrication.' },
      { label: 'Clean Smoke-Free Kitchens', description: 'Target measurable PM2.5 reductions safeguarding women and infants.' },
    ],
  },
  workshop_parts_enterprise: {
    hypothesisLabel: 'Blacksmith Capacity, Spare Parts, Mechanic Enterprise & Co-Design Hypothesis',
    sampleALabel: 'Welding Audit / Spare-Parts Chain / Mechanic Micro-Biz / Farmer Co-Design',
    sampleBLabel: 'Shop Pass %, Downtime Cut %, Net Income $/mo & 1-Yr Retention %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Small Enterpr. Dev.' },
      { key: 'model', label: 'Model', type: 'text', placeholder: 'Parts / Subscr. / Co-design' },
      { key: 'shops', label: 'Workshops', type: 'text', placeholder: '10–50 shops' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '-72% wait, +$340/mo' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Credit / steel' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Workshops & Spares)',
      title: 'Shops/Techs Audited, Part SKUs, Lead Days & Revenue Log',
      addLabel: 'Add Workshop / Biz',
      columns: [
        { key: 'wsId', label: 'Shop / Zone', type: 'text', placeholder: 'WKS-01', mono: true },
        { key: 'shpN', label: 'Shops / Clients', type: 'number', placeholder: '32', min: '1' },
        { key: 'netUsd', label: 'Net ($/mo)', type: 'number', placeholder: '320', step: '10', min: '0' },
        { key: 'skuN', label: 'Part SKUs / Tool #', type: 'number', placeholder: '24', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Blacksmith/Weld Readiness', 'Spare-Parts Supply Chain', 'Mechanic Micro-Enterprise', 'Farmer Co-Design Lab'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Uptime & Adoption)',
      title: 'Wait/Idle-Machine Cut, 1-Yr Use % & Client Satisfaction',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'awId', label: 'Cycle / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Wait (d)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'endVal', label: 'Local Wait (d)', type: 'number', placeholder: '5', step: '1', min: '0' },
        { key: 'retPct', label: '1-Yr Active %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'satSc', label: 'Sat. (1–10)', type: 'number', placeholder: '8.8', step: '0.1', min: '1', max: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'shpN', label: 'Shops / Clients', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'netUsd', label: 'Mean Net $/mo', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Repair Wait Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean 1-Yr Active', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Mechanic Guilds', roleResponsibility: 'Shared gasket/belt stock, peer tool loans, and welding safety checks', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Equipment Users', roleResponsibility: 'Co-design feedback sessions, preventive maintenance logs, and fair fees', coordinationCadence: 'Quarterly' },
      { organization: 'Micro-Finance & Tool Lenders', roleResponsibility: 'Small working-capital lines stocking rural welder steel and spare kits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Eye & Lung PPE Mandatory', description: 'Welding helmets, aprons, and shop ventilation protect young artisans.' },
      { label: 'Build With, Never For', description: 'Farmers co-test cardboard/steel mockups prior to batch manufacturing.' },
      { label: 'Fair Local Mechanic Margins', description: 'Avoid free NGO dumping that wipes out sustainable rural repair shops.' },
      { label: 'Women Mechanic Inclusion', description: 'Open apprenticeship spots to young women interested in farm agritech.' },
    ],
  },
  hardware_commons_catalog: {
    hypothesisLabel: 'Open-Hardware IP Commons, Vocational Maker-Spaces & 100-Tech Master Catalog Hypothesis',
    sampleALabel: 'CERN-OHL IP Commons / Ag-School Maker-Space / Master 100-Blueprint Catalog',
    sampleBLabel: 'Published Plans #, Cost Cut %, Grad Employment % & Free Replication ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Open Hardware' },
      { key: 'lic', label: 'License / Lab', type: 'text', placeholder: 'CERN-OHL / Maker-Space' },
      { key: 'plans', label: 'Plans / Grads', type: 'text', placeholder: '20–100 blueprints' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '4× replic., -58% cost' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Docs / parts' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Blueprints & Labs)',
      title: 'Blueprints/Prototypes, Cost $/lab, Licenses & Track Log',
      addLabel: 'Add Catalog / Lab',
      columns: [
        { key: 'ctId', label: 'Pack / School', type: 'text', placeholder: 'OHL-01', mono: true },
        { key: 'plnN', label: 'Blueprints / Proto.', type: 'number', placeholder: '25', min: '1' },
        { key: 'costUsd', label: 'Avg Build/Lab $', type: 'number', placeholder: '140', step: '5', min: '0' },
        { key: 'repN', label: 'Villages Built #', type: 'number', placeholder: '18', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Open-Hardware IP License', 'Ag-School Maker-Space', 'Master 100-Tech Catalog'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Replication & Jobs)',
      title: 'Import vs. Open Cost, Free-License % & Grad Job %',
      addLabel: 'Add Impact Wave',
      columns: [
        { key: 'iwId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Import Cost Index', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Open-Build Index', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'freePct', label: 'Open / Verified %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'jobPct', label: 'Grad Job / Adopt %', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'plnN', label: 'Blueprints / Protos', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'repN', label: 'Villages Replicating', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost Cut vs. Import Δ' },
      { kind: 'avg', source: 'downstream', key: 'freePct', label: 'Mean Open-License', unit: '%', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Vocational Ag-School Faculty', roleResponsibility: 'Running student welding/CAD labs and maintaining test-barn benches', coordinationCadence: 'Monthly' },
      { organization: 'Open-Hardware Commons Curators', roleResponsibility: 'Checking CERN-OHL licenses, printable PDF drawings, and BOM translations', coordinationCadence: 'Quarterly' },
      { organization: 'Farmer Innovation Networks', roleResponsibility: 'Contributing local hacks, safety warnings, and village fabrication photos', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Credit Farmer Inventors Clearly', description: 'Cite rural workshop originators inside every updated open blueprint.' },
      { label: 'Printable Offline PDF Formats', description: 'Include millimeter chalk-cut diagrams readable without CAD laptops.' },
      { label: 'Liability-Clear Safety Warnings', description: 'Highlight pinch, high-voltage, and gas-explosion hazards visually in red.' },
      { label: 'Zero Patent-Trap Licensing', description: 'Use reciprocal open-hardware licenses keeping upgrades free forever.' },
    ],
  },
};

export function buildCluster39Config(spec: Cluster39ConfigSpec): ProjectInstrumentConfig {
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
