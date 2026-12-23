import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster21Archetype =
  | 'urban_coldchain_retail'
  | 'periurban_odor_waste_loop'
  | 'greenbelt_zoning_policy'
  | 'urban_barn_architecture'
  | 'city_safety_equity';

export interface Cluster21ConfigSpec {
  slug: string;
  archetype: Cluster21Archetype;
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

const ARCHETYPES: Record<Cluster21Archetype, Tpl> = {
  urban_coldchain_retail: {
    hypothesisLabel: 'Metro Cold-Chain, Retail & Direct-to-City Hypothesis',
    sampleALabel: 'Milk ATM / Subscription / E-Bike / Glass Return / Cafe / CSA',
    sampleBLabel: 'Spoilage/Plastic/CO2 Cut, Landed $/L, Margin Lift & Renewal %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy 2024' },
      { key: 'channel', label: 'City Channel', type: 'text', placeholder: 'ATM / E-Bike / CSA / Cafe' },
      { key: 'radius', label: 'Haul / Zone', type: 'text', placeholder: '2–80 km metro' },
      { key: 'result', label: 'Waste & Margin', type: 'text', placeholder: '-75% plastic, +$0.25/L' },
      { key: 'gap', label: 'Friction', type: 'text', placeholder: 'Traffic / deposit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Routes & Kiosks)',
      title: 'Volume/Drops, Distance km, Unit Cost & Channel Log',
      addLabel: 'Add Route / Kiosk',
      columns: [
        { key: 'rtId', label: 'Node / Route', type: 'text', placeholder: 'URB-01', mono: true },
        { key: 'volL', label: 'Daily Vol. (L or box)', type: 'number', placeholder: '320', min: '0' },
        { key: 'distKm', label: 'Route (km)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'unitCost', label: 'Cost ($/unit)', type: 'number', placeholder: '0.18', step: '0.02', min: '0' },
        { key: 'mode', label: 'Format', type: 'select', options: ['Milk ATM / Sub', 'E-Bike / Corridor', 'Glass Return / Inv.', 'Cafe / CSA / Chef'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Freshness & Value)',
      title: 'Spoilage/Plastic/CO2 Cut, Cold Pass % & Farmer Margin +',
      addLabel: 'Add Performance Row',
      columns: [
        { key: 'pfId', label: 'Month / Wave', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/CO2', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'City Model Loss', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'marginPct', label: 'Farmer/Coop + %', type: 'number', placeholder: '24', step: '0.5' },
        { key: 'passPct', label: 'Cold / Renew %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volL', label: 'Total Daily Vol.', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'unitCost', label: 'Mean Drop / Unit Cost', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Spoil / Waste Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'marginPct', label: 'Mean Margin Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Urban Dairy & Beef Coops', roleResponsibility: 'Chilled dispatch, glass CIP washes, and transparent farmer payouts', coordinationCadence: 'Weekly' },
      { organization: 'City Retail, Chefs & Apartments', roleResponsibility: 'Lobby drop slots, refill kiosk hosting, and local-breed menus', coordinationCadence: 'Monthly' },
      { organization: 'Metro Transport & Food Depts', roleResponsibility: 'E-cargo lane access, night-pickup permits, and QR traceability checks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Fair Urban Pricing Tiers', description: 'Refill ATMs keep fresh milk affordable for low-income city blocks.' },
      { label: 'Verified Plastic & CO2 Claims', description: 'Lifecycle comparisons count washing water and battery charging honestly.' },
      { label: 'Strict Cold-Chain Transparency', description: 'Batch pasteurization times and temps visible via kiosk QR stickers.' },
      { label: 'Small-Coop Shelf Access', description: 'Direct channels defend farmers from predatory supermarket slotting fees.' },
    ],
  },
  periurban_odor_waste_loop: {
    hypothesisLabel: 'Zero-Odor, Waste-to-Feed & River Protection Hypothesis',
    sampleALabel: 'Biofilter / Digester / Veg-Waste / Brewery / Compost / Biochar',
    sampleBLabel: 'Odor/BOD/Landfill/NH3 Cut, Gas/Feed Value & Payback Yrs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Waste Manag. 2024' },
      { key: 'stream', label: 'Waste / Odor', type: 'text', placeholder: 'Veg / Spent Grain / NH3' },
      { key: 'tech', label: 'Process', type: 'text', placeholder: 'Biofilter / AD / Compost' },
      { key: 'effect', label: 'Cut & Value', type: 'text', placeholder: '-86% odor, -$45/t feed' },
      { key: 'gap', label: 'City Constraint', type: 'text', placeholder: 'Sorting / heavy metal' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Streams & Sizing)',
      title: 'Tonnage Diverted, Homes/Cows Served, Capex & Tech Log',
      addLabel: 'Add Hub / Yard',
      columns: [
        { key: 'ydId', label: 'Yard / Hub', type: 'text', placeholder: 'WST-01', mono: true },
        { key: 'tonsMo', label: 'Waste (t/mo)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'unitsN', label: 'Cows / Homes', type: 'number', placeholder: '30', min: '0' },
        { key: 'tech', label: 'Loop Type', type: 'select', options: ['Odor / NH3 / Spray', 'Digester / WTE', 'Market / Brewery Feed', 'Compost / Biochar'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pollution & Savings)',
      title: 'Odor / BOD / Landfill / NH3 Cut, Feed/Gas $ & Payback',
      addLabel: 'Add Audit Row',
      columns: [
        { key: 'auId', label: 'Audit / Qtr', type: 'text', placeholder: 'Q02', mono: true },
        { key: 'baseVal', label: 'Baseline Odor/BOD', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Loop Odor/BOD', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'savePct', label: 'Cost / LPG Save %', type: 'number', placeholder: '38', step: '0.5' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '2.9', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsMo', label: 'Waste Diverted / mo', unit: ' t', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'capexK', label: 'Total Capex', unit: ' $k', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Odor / BOD Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'payYr', label: 'Mean Payback', unit: ' yrs', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Municipal Sanitation & Parks', roleResponsibility: 'Clean market trimming sorting, tree prunings, and compost offtake', coordinationCadence: 'Monthly' },
      { organization: 'Urban Breweries & Bakeries', roleResponsibility: 'Daily fresh wet-grain/bread handoff free of packaging plastic', coordinationCadence: 'Weekly' },
      { organization: 'Neighbor Associations (RT/RW)', roleResponsibility: 'Odor logs, gas-meter connections, and grievance feedback lines', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Respect Urban Neighbors', description: 'Odor, fly, and river runoff controls protect adjacent dense housing.' },
      { label: 'Zero Plastic / Toxin Feed', description: 'Market and bakery waste sorted rigorously before cow consumption.' },
      { label: 'Shared Gas Benefits', description: 'Compact biogas lines offer clean cooking fuel to neighboring families.' },
      { label: 'Transparent River Audits', description: 'Downstream BOD/E. coli readings published openly every quarter.' },
    ],
  },
  greenbelt_zoning_policy: {
    hypothesisLabel: 'Greenbelt Protection, Zoning & Fair Transition Hypothesis',
    sampleALabel: 'Greenbelt / Buffer Law / Relocation / Expropriation / PPP / Rules',
    sampleBLabel: 'Ha Protected, Delay/Complaint Cut, Farm Retention & Fair Value %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Policy' },
      { key: 'policy', label: 'Instrument', type: 'text', placeholder: 'TDR / Setback / PPP' },
      { key: 'city', label: 'Metro Region', type: 'text', placeholder: '1–10M pop. city' },
      { key: 'result', label: 'Retain / Delay', type: 'text', placeholder: '84% retain, -65% lag' },
      { key: 'gap', label: 'Conflict', type: 'text', placeholder: 'Speculation / power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Zones & Stakeholders)',
      title: 'Protected Ha, Farms/Coops, Delay/Buffer Spec & Tool Log',
      addLabel: 'Add Policy / Zone',
      columns: [
        { key: 'polId', label: 'District / Rule', type: 'text', placeholder: 'ZON-01', mono: true },
        { key: 'farmsN', label: 'Farms / Coops', type: 'number', placeholder: '65', min: '0' },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '220', min: '0' },
        { key: 'specVal', label: 'Buffer (m) / Yr', type: 'number', placeholder: '50', min: '0' },
        { key: 'kind', label: 'Policy Tool', type: 'select', options: ['Greenbelt / Tax', 'Buffer / Reg. Harm.', 'Relocation / Trans.', 'PPP / Retail Rule'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Retention & Fairness)',
      title: 'Displacement/Complaint/Lag Cut, Retention % & Farm Share %',
      addLabel: 'Add Impact Row',
      columns: [
        { key: 'imId', label: 'Review Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Policy Loss', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'keepPct', label: 'Farm Retention (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'sharePct', label: 'Farm Price Share %', type: 'number', placeholder: '54', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Farms / Coops', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Protected Area', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'keepPct', label: 'Mean Farm Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Metropolitan Planning Agencies', roleResponsibility: 'Greenbelt overlays, TDR tax relief, and harmonized truck permits', coordinationCadence: 'Quarterly' },
      { organization: 'Peri-Urban Dairy Associations', roleResponsibility: 'Tenure negotiation, relocation co-design, and fair-trade codes', coordinationCadence: 'Monthly' },
      { organization: 'Urban Terminal PPP Boards', roleResponsibility: 'Open-access cooling docks protecting small rural cooperatives', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Dignified Relocation Consent', description: 'Families receive modern tenure-secure alternatives before any urban move.' },
      { label: 'Performance Over Blanket Bans', description: 'Clean zero-odor farms rewarded rather than displaced by blunt setbacks.' },
      { label: 'Anti-Monopoly Dock Access', description: 'PPP terminals reserve fair space for independent smallholder coops.' },
      { label: 'Inter-City Transparency', description: 'Single QR transit permits eliminate arbitrary roadside fee extraction.' },
    ],
  },
  urban_barn_architecture: {
    hypothesisLabel: 'Land-Scarce Urban Farm Design & Climate Efficiency Hypothesis',
    sampleALabel: 'Agro-Park / Hydroponic Pod / Multi-Story Barn / Rooftop / UHI Cool',
    sampleBLabel: 'Land/Energy/Grid Water Cut, Yield per m² & Visitor/Payback Metric',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sustain. Cities' },
      { key: 'design', label: 'Architecture', type: 'text', placeholder: 'Agro-Park / 2-Tier / Pod' },
      { key: 'footprint', label: 'Footprint', type: 'text', placeholder: '500–5,000 m²' },
      { key: 'eff', label: 'Land / kWh Δ', type: 'text', placeholder: '-48% land, -28% kWh' },
      { key: 'gap', label: 'Trade-off', type: 'text', placeholder: 'Capex / cow comfort' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Footprint & Capex)',
      title: 'Site Area, Cows/Yield Cap, Capex & Urban Typology Log',
      addLabel: 'Add Site / Spec',
      columns: [
        { key: 'stId', label: 'Design / Site', type: 'text', placeholder: 'ARC-01', mono: true },
        { key: 'areaM2', label: 'Area (m²)', type: 'number', placeholder: '1200', min: '0' },
        { key: 'hdCap', label: 'Capacity (hd)', type: 'number', placeholder: '40', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '95', step: '1', min: '0' },
        { key: 'type', label: 'Typology', type: 'select', options: ['Agro-Park / City Farm', 'Multi-Story Barn', 'Hydroponic / Rooftop', 'UHI / Cold Store'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Efficiency & Comfort)',
      title: 'Land/Energy/Water/Heat Cut, Welfare Pass & Payback Yrs',
      addLabel: 'Add Evaluation Row',
      columns: [
        { key: 'evId', label: 'Case / Yr', type: 'text', placeholder: 'C2026', mono: true },
        { key: 'baseVal', label: 'Baseline Use/Heat', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Design Use/Heat', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'welfPct', label: 'Welfare / Loop Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '5.2', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdCap', label: 'Total Herd Capacity', unit: ' hd', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capexK', label: 'Total Capex', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Use / Heat Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'welfPct', label: 'Mean Welfare / Loop', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Urban Architects & Agronomists', roleResponsibility: 'Ventilation, non-slip ramp engineering, and lightweight roof load specs', coordinationCadence: 'Monthly' },
      { organization: 'City Schools & Families', roleResponsibility: 'Scheduled farm education visits and zero-waste café feedback', coordinationCadence: 'Monthly' },
      { organization: 'Utility & Building Regulators', roleResponsibility: 'Greywater recycling permits, fire safety, and rooftop tax credits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Animal Comfort Above Density', description: 'Vertical barns enforce non-slip ramps, resting space, and fresh air.' },
      { label: 'Honest Capex Disclosures', description: 'High-tech pods compared transparently against simple land leases.' },
      { label: 'Inclusive School Access', description: 'Subsidized education slots welcome low-income city classrooms.' },
      { label: 'Rainwater & Greywater First', description: 'City-edge barns minimize pressure on residential drinking-water mains.' },
    ],
  },
  city_safety_equity: {
    hypothesisLabel: 'Urban Food Safety, Nutrition Equity & Crisis Resilience Hypothesis',
    sampleALabel: 'School Milk / Street Beef / Food Bank / Qurban / Halal Abattoir / Flood',
    sampleBLabel: 'Pathogen/Waste/Gap Cut, Safe Temp Pass % & Cost per Child/Unit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Control 2024' },
      { key: 'node', label: 'Urban Node', type: 'text', placeholder: 'Street / Qurban / School' },
      { key: 'audit', label: 'Risk Factor', type: 'text', placeholder: 'Temp / Metal / Zoonosis' },
      { key: 'gain', label: 'Safety Gain', type: 'text', placeholder: '-2.4 log, 98% pass' },
      { key: 'gap', label: 'Equity Gap', type: 'text', placeholder: 'Cost / informal reach' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nodes & Screening)',
      title: 'Samples/Kids/Cattle, Screen %, Unit Cost & Node Type Log',
      addLabel: 'Add Urban Node',
      columns: [
        { key: 'ndId', label: 'Ward / Market', type: 'text', placeholder: 'CTY-01', mono: true },
        { key: 'unitsN', label: 'Samples / Kids / Hd', type: 'number', placeholder: '250', min: '0' },
        { key: 'covPct', label: 'Cold / Screen %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/unit)', type: 'number', placeholder: '0.45', step: '0.05', min: '0' },
        { key: 'node', label: 'Program', type: 'select', options: ['School / Food Bank', 'Street / Metal Audit', 'Halal / Qurban Pass', 'Flood / Zoonosis'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Equity)',
      title: 'Pathogen/Gap/Loss Cut, Compliance % & On-Time / Meals',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Audit / Wave', type: 'text', placeholder: 'W04', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Prog Risk/Gap', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Safety Pass (%)', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'mealsK', label: 'Units / Meals (k)', type: 'number', placeholder: '18', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'unitsN', label: 'Total Audited / Served', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'covPct', label: 'Mean Screen / Cold %', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Safety Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'City Health & Food Safety Labs', roleResponsibility: 'Heavy-metal forage maps, street swabs, and sentinel tank testing', coordinationCadence: 'Monthly' },
      { organization: 'Municipal Schools & Food Banks', roleResponsibility: 'Cold-box reception, T-3 day dairy pickups, and equity tracking', coordinationCadence: 'Weekly' },
      { organization: 'Halal & Festival Committees', roleResponsibility: 'Digital cattle passports, welfare rails, and clean Qurban zones', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Upgrade, Never Bully Vendors', description: 'Informal street sellers receive ice-box upgrades alongside clear rules.' },
      { label: 'Strict Child Safety First', description: 'Food-bank and school milk never bypass cold-chain expiration checks.' },
      { label: 'Dignified Qurban Welfare', description: 'Holiday cattle handled calmly with certified halal screening and clean pits.' },
      { label: 'Public Health Equity', description: 'Lowest-income urban wards prioritized for affordable milk access.' },
    ],
  },
};

export function buildCluster21Config(spec: Cluster21ConfigSpec): ProjectInstrumentConfig {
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
