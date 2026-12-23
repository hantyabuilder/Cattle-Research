import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster13Archetype =
  | 'thermal_ventilation_barn'
  | 'structural_material_lca'
  | 'energy_water_utility'
  | 'handling_biosecurity_build'
  | 'village_hub_infrastructure';

export interface Cluster13ConfigSpec {
  slug: string;
  archetype: Cluster13Archetype;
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

const ARCHETYPES: Record<Cluster13Archetype, Tpl> = {
  thermal_ventilation_barn: {
    hypothesisLabel: 'Microclimate, Cooling & Air-Quality Hypothesis',
    sampleALabel: 'Barn Geometry / Bedding / Cooling / Lighting Spec',
    sampleBLabel: 'THI, Temp, NH3, Lying Time & Milk KPI Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosyst. Eng.' },
      { key: 'region', label: 'Climate Zone', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'design', label: 'Design Feature', type: 'text', placeholder: 'Stack Vent / CBPB / LED' },
      { key: 'gain', label: 'THI / Temp / Yield', type: 'text', placeholder: '-4.2 THI, +1.4 L/d' },
      { key: 'gap', label: 'Build Gap', type: 'text', placeholder: 'Power-free retrofit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barn Spec & Cost)',
      title: 'Floor Area, Height/Pitch, Headcount & Capex Log',
      addLabel: 'Add Barn Variant',
      columns: [
        { key: 'barnId', label: 'Barn / Variant', type: 'text', placeholder: 'BRN-01', mono: true },
        { key: 'areaM2', label: 'Floor Area (m²)', type: 'number', placeholder: '120', min: '0' },
        { key: 'cowsN', label: 'Capacity (head)', type: 'number', placeholder: '16', min: '0' },
        { key: 'capexCow', label: 'Capex ($/cow)', type: 'number', placeholder: '280', step: '10', min: '0' },
        { key: 'mode', label: 'Cooling Mode', type: 'select', options: ['Passive Vent', 'Mist / Fan', 'Roof Coating', 'Bedding / LED'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Thermal & Cow Gain)',
      title: 'THI/Temp/NH3 Drop, Lying Time & Milk Lift Log',
      addLabel: 'Add Test Run',
      columns: [
        { key: 'runId', label: 'Sensor / Run', type: 'text', placeholder: 'MON-01', mono: true },
        { key: 'baseVal', label: 'Baseline Heat/Gas', type: 'number', placeholder: '84', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Retrofitted Heat/Gas', type: 'number', placeholder: '76', step: '0.5', min: '0' },
        { key: 'cowIdx', label: 'Lying / ACH / Lux', type: 'number', placeholder: '12.4', step: '0.2', min: '0' },
        { key: 'milkLift', label: 'Milk / Health + %', type: 'number', placeholder: '11.5', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowsN', label: 'Total Barn Capacity', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capexCow', label: 'Mean Capex / Cow', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Heat / Gas Load Δ' },
      { kind: 'avg', source: 'downstream', key: 'milkLift', label: 'Mean Yield / Health +', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agricultural Building Engineers', roleResponsibility: 'CFD ridge-vent sizing, thermal sensors, and structural drawings', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Dairy Farmers', roleResponsibility: 'Daily bedding tilling, curtain operation, and hoof/milk logs', coordinationCadence: 'Weekly' },
      { organization: 'Veterinary Microclimate Team', roleResponsibility: 'BRD/mastitis checks, NH3/dBA readings, and lying-time scoring', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Thermal Welfare Floor', description: 'Designs prevent peak interior heat traps above critical THI thresholds.' },
      { label: 'Clean Air & Ammonia Cap', description: 'Closed highland walls retain minimum ACH keeping NH3 below 15 ppm.' },
      { label: 'Fire-Safe Electrical Wiring', description: 'Fogging, fans, and LED circuits IP65-rated against barn wash-down.' },
      { label: 'Worker Ergonomic Safety', description: 'Raised pits and dry non-slip floors protect keepers from joint injuries.' },
    ],
  },
  structural_material_lca: {
    hypothesisLabel: 'Structural Durability, Cost & Embodied-Carbon Hypothesis',
    sampleALabel: 'Material / Floor / Wall / Shelter / Tank Spec',
    sampleBLabel: 'Service Life, $/m², Load Safety & kgCO2e/m² Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Constr. Build. Mater.' },
      { key: 'region', label: 'Exposure Env.', type: 'text', placeholder: 'e.g., Humid / Quake' },
      { key: 'mat', label: 'Material System', type: 'text', placeholder: 'Bamboo / HDPE / Steel' },
      { key: 'metric', label: 'Life / Carbon / Cost', type: 'text', placeholder: '18 yr, -54% kgCO2e' },
      { key: 'gap', label: 'Durability Gap', type: 'text', placeholder: 'Corrosion / termite' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Material & Build)',
      title: 'Option Area, Build Cost, Lifespan & Embodied Carbon',
      addLabel: 'Add Material Option',
      columns: [
        { key: 'matId', label: 'Spec / Build ID', type: 'text', placeholder: 'MAT-01', mono: true },
        { key: 'costM2', label: 'Cost ($/m² or m³)', type: 'number', placeholder: '42', step: '1', min: '0' },
        { key: 'lifeYr', label: 'Lifespan (yrs)', type: 'number', placeholder: '15', min: '0' },
        { key: 'co2M2', label: 'Carbon (kgCO2e/m²)', type: 'number', placeholder: '58', step: '1', min: '0' },
        { key: 'type', label: 'Category', type: 'select', options: ['Bamboo/Timber', 'Recycled Plastic', 'Concrete/Ferro', 'Galv. Steel'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Performance & LCA)',
      title: 'Steel/Concrete Comparison, Waste Saved & Safety Pass',
      addLabel: 'Add Benchmark Row',
      columns: [
        { key: 'bmkId', label: 'Test / Site ID', type: 'text', placeholder: 'TST-01', mono: true },
        { key: 'baseVal', label: 'Conventional Cost/CO2', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Green Design Cost/CO2', type: 'number', placeholder: '54', step: '0.5', min: '0' },
        { key: 'maintYr', label: 'Maint. ($/yr)', type: 'number', placeholder: '35', step: '1', min: '0' },
        { key: 'passPct', label: 'Load/Safety Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'costM2', label: 'Mean Unit Cost', unit: ' $', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'lifeYr', label: 'Mean Lifespan', unit: ' yrs', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Cost / Carbon Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Safety Pass Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Civil & Structural Engineers', roleResponsibility: 'Seismic bracing, flood freeboard, fireproof spacing, and LCA bills', coordinationCadence: 'Monthly' },
      { organization: 'Local Masons & Carpenters', roleResponsibility: 'Bamboo treatment, ferro-cement curing, and modular assembly QA', coordinationCadence: 'Weekly' },
      { organization: 'Rural Building Standards Office', roleResponsibility: 'Permit safety verification and open-source template publishing', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Non-Toxic Wood Preservatives', description: 'Avoid arsenate/creosote leaching near cattle licking rails and feeds.' },
      { label: 'Seismic & Flood Life Safety', description: 'Cost cuts never weaken minimum lateral bracing or escape ramps.' },
      { label: 'Sustainable Timber Sourcing', description: 'Local timber/bamboo harvested strictly from legal managed plots.' },
      { label: 'Open-Source Accessibility', description: 'Publicly funded blueprints released free of restrictive royalty locks.' },
    ],
  },
  energy_water_utility: {
    hypothesisLabel: 'Renewable Energy, Water & Waste-Utility Hypothesis',
    sampleALabel: 'PV / Micro-Hydro / Biogas / Solar-Heat / Rain Unit',
    sampleBLabel: 'LCOE, Capex, Fuel/Water Saved & Payback Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Sustain. Energy' },
      { key: 'region', label: 'Site Type', type: 'text', placeholder: 'e.g., Off-Grid Highland' },
      { key: 'tech', label: 'Utility Tech', type: 'text', placeholder: 'PV / Hydro / HDPE / FRP' },
      { key: 'metric', label: 'Output / Payback', type: 'text', placeholder: '0.11 $/kWh, 3.2 yrs' },
      { key: 'gap', label: 'Field Gap', type: 'text', placeholder: 'Monsoon / dry flow' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Sizing)',
      title: 'Capacity, Capex, Daily Output & Unit Cost Log',
      addLabel: 'Add Utility Unit',
      columns: [
        { key: 'utlId', label: 'System / Site ID', type: 'text', placeholder: 'UTL-01', mono: true },
        { key: 'capKw', label: 'Size (kW / m³)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'capexUsd', label: 'Capex ($)', type: 'number', placeholder: '4800', step: '50', min: '0' },
        { key: 'outDay', label: 'Output (kWh/m³/d)', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'source', label: 'Resource', type: 'select', options: ['Solar PV / Heat', 'Biogas / HDPE', 'Micro-Hydro', 'Rain / Waste'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Savings & Reliability)',
      title: 'Diesel/Grid/Water Cut, Uptime & Payback Log',
      addLabel: 'Add Site Row',
      columns: [
        { key: 'siteId', label: 'Farm / Hub ID', type: 'text', placeholder: 'HUB-01', mono: true },
        { key: 'baseVal', label: 'Baseline Bill/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'New Bill/Loss', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'upPct', label: 'Uptime / Capture %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capexUsd', label: 'Total Capex Modeled', unit: ' $', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'outDay', label: 'Mean Daily Output', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Bill / Fuel Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'payYr', label: 'Mean Payback', unit: ' yrs', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Renewable & Water Technicians', roleResponsibility: 'Turbine screens, HDPE liner welding, solar MPPT, and bio-filter upkeep', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Coop Facility Operators', roleResponsibility: 'Daily meter reads, gutter flushing, scraper rails, and valve checks', coordinationCadence: 'Weekly' },
      { organization: 'Rural Energy & River Authority', roleResponsibility: 'Net-metering rules, run-of-river fish screens, and biogas flare safety', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Biogas Leak & Flame Safety', description: 'H2S scrubbers, flame arrestors, and outdoor vents mandatory on digesters.' },
      { label: 'River Ecology Screens', description: 'Micro-hydro intakes protect native stream fish and downstream irrigators.' },
      { label: 'Zero Aquifer Seepage', description: 'HDPE lagoons leak-tested prior to slurry commissioning.' },
      { label: 'Battery Recycling Plan', description: 'Retired solar lead/lithium cells returned via certified take-back.' },
    ],
  },
  handling_biosecurity_build: {
    hypothesisLabel: 'Handling Flow, Biosecurity & Animal-Safety Hypothesis',
    sampleALabel: 'Corral / Crush / Hutch / Gate / Ramp Design Criteria',
    sampleBLabel: 'Throughput, Injury/Pathogen Drop & Unit Cost Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Anim. Sci. / Prev.' },
      { key: 'region', label: 'Facility Type', type: 'text', placeholder: 'e.g., Village / Feedlot' },
      { key: 'design', label: 'Equipment / Gate', type: 'text', placeholder: 'Grandin / Hutch / Gate' },
      { key: 'metric', label: 'Flow / Safety Δ', type: 'text', placeholder: '-65% balk, -72% scour' },
      { key: 'gap', label: 'Adoption Gap', type: 'text', placeholder: 'Portability / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Unit Specs)',
      title: 'Throughput, Footprint, Unit Capex & Safety Rating',
      addLabel: 'Add Unit Spec',
      columns: [
        { key: 'eqId', label: 'Unit / Gate ID', type: 'text', placeholder: 'HND-01', mono: true },
        { key: 'headHr', label: 'Flow (hd/hr or cap)', type: 'number', placeholder: '28', min: '0' },
        { key: 'costUsd', label: 'Unit Cost ($)', type: 'number', placeholder: '620', step: '10', min: '0' },
        { key: 'incline', label: 'Angle/Gap/Space', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'type', label: 'Function', type: 'select', options: ['Handling / Ramp', 'Isolation Hutch', 'Footbath / Fence', 'Milking Stall'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Biosecurity)',
      title: 'Injury/Slip/Pathogen Cut, Compliance & Time Gain',
      addLabel: 'Add Trial Row',
      columns: [
        { key: 'trId', label: 'Site / Clinic ID', type: 'text', placeholder: 'CLN-01', mono: true },
        { key: 'baseVal', label: 'Base Slip/Risk/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'New Slip/Risk/Lag', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'usePct', label: 'Daily Use Rate (%)', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'mortPct', label: 'Mortality / Inj. %', type: 'number', placeholder: '1.8', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'headHr', label: 'Mean Flow / Cap.', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Unit Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Risk / Injury Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'usePct', label: 'Mean Daily Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Metalwork Fabricators', roleResponsibility: 'Jig-welded curved gates, portable crushes, and anti-slip ramps', coordinationCadence: 'Bi-weekly' },
      { organization: 'Village Vet & Biosecurity Leads', roleResponsibility: 'Footbath disinfectant refills, hutch spacing, and vaccine speed QA', coordinationCadence: 'Weekly' },
      { organization: 'Farmer Handling Teams', roleResponsibility: 'No-prod calm movement, night light checks, and slip audits', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Sharp Pinch Points', description: 'Welds ground smooth; chute latches release rapidly under panic loads.' },
      { label: 'Calf Line-of-Sight Comfort', description: 'Individual isolation hutches still allow safe nose-to-air visual calm.' },
      { label: 'Usable Biosecurity Design', description: 'Shaded boot-dip roofs keep disinfectants active during tropical rains.' },
      { label: 'Inclusive Light & Ramp Limits', description: 'Wheelbarrow grades <=8% and anti-theft lights avoid cow sleep disruption.' },
    ],
  },
  village_hub_infrastructure: {
    hypothesisLabel: 'Shared Village Infrastructure & Blueprint Hypothesis',
    sampleALabel: 'Milk Hub / Feed Mill / Silage / Abattoir / Blueprint',
    sampleBLabel: 'Capex, Throughput, Spoilage/Dust Cut & Open Scaling',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / FAO' },
      { key: 'region', label: 'Village Tier', type: 'text', placeholder: 'e.g., 50–300 Farms' },
      { key: 'facility', label: 'Hub Facility', type: 'text', placeholder: 'Milk Hub / Mill / Abattoir' },
      { key: 'metric', label: 'Capex / Gain', type: 'text', placeholder: '$28k, -75% spoil' },
      { key: 'gap', label: 'Scaling Gap', type: 'text', placeholder: 'Turnkey BOQ' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Facility Sizing)',
      title: 'Capex, Capacity, Farms Served & Daily Throughput',
      addLabel: 'Add Facility',
      columns: [
        { key: 'facId', label: 'Hub / Module ID', type: 'text', placeholder: 'FAC-01', mono: true },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'farmsN', label: 'Farms Served', type: 'number', placeholder: '85', min: '0' },
        { key: 'utilPct', label: 'Target Utiliz. (%)', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'role', label: 'Type', type: 'select', options: ['Milk / Vet Hub', 'Feed / Silage', 'Mini-Abattoir', 'Open Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Performance & Scaling)',
      title: 'Spoilage/Dust/Loss Cut, Cost Reduction & Adoption',
      addLabel: 'Add Benchmark Row',
      columns: [
        { key: 'bmkId', label: 'Site / Tier', type: 'text', placeholder: 'TIER-5', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Hub Loss/Cost', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Hygiene/QA Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'opexR', label: 'Self-Suff. Ratio', type: 'number', placeholder: '1.35', step: '0.05', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capexK', label: 'Total Capex Modeled', unit: ' $k', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Total Farms Served', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Loss / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'opexR', label: 'Mean Opex Ratio', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative Facility Boards', roleResponsibility: 'Hub schedules, preventive maintenance reserves, and fair user fees', coordinationCadence: 'Monthly' },
      { organization: 'Public Works & Architects', roleResponsibility: 'Open-source CAD/BOQ kits, halal rail layouts, and dust controls', coordinationCadence: 'Quarterly' },
      { organization: 'District Vet & Hygiene Officers', roleResponsibility: 'Mini-abattoir QA, vaccine cold-chain audits, and odor buffers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Blood & Paunch Containment', description: 'Mini-abattoirs segregate effluent strictly from village surface drains.' },
      { label: 'Feed-Mill Dust Protection', description: 'Cyclone filters and masks mandatory to protect mill workers’ lungs.' },
      { label: 'Fair Smallholder Tariff', description: '1–2 cow keepers charged identical per-liter/head rates as large farms.' },
      { label: 'Creative-Commons Blueprints', description: 'Verified CAD and BOQ manuals shared openly for rural self-builders.' },
    ],
  },
};

export function buildCluster13Config(spec: Cluster13ConfigSpec): ProjectInstrumentConfig {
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
