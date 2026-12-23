import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster53Archetype =
  | 'mfa_nutrients_watersheds_cooling'
  | 'waste_to_feed_logistics_pellets'
  | 'biogas_cng_cold_bioplastics'
  | 'urban_markets_bonds_anchor_buyers'
  | 'regulation_councils_toolkits_blueprint';

export interface Cluster53ConfigSpec {
  slug: string;
  archetype: Cluster53Archetype;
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

const ARCHETYPES: Record<Cluster53Archetype, Tpl> = {
  mfa_nutrients_watersheds_cooling: {
    hypothesisLabel: 'Regional Nutrient MFA, Water Offsets, LCA, Greenbelts, Bio-Slurry, N/P Index & Cooling Hypothesis',
    sampleALabel: 'MFA Flow / Water Offset / Freight Radius / Greenbelt / Veg Slurry / Circular LCA / N-P Index / Cooling',
    sampleBLabel: 'N/P Loop %, SOC/Cool Δ, Import/CO2e Cut % & Nutrient Sink Capacity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Resour. Conserv. / JIE' },
      { key: 'flow', label: 'Metabolic Flow', type: 'text', placeholder: 'N/P MFA / LCA / LST' },
      { key: 'radius', label: 'Shed Radius', type: 'text', placeholder: '25–75 km belt' },
      { key: 'gain', label: 'Circular Δ', type: 'text', placeholder: '+74% P-loop, -38% GHG' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Haul moisture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (City–Belt Nutrient Flows)',
      title: 'Corridor Tonnage t/y, Haul km, DM/Nutrient % & Flow Track',
      addLabel: 'Add Nutrient Node',
      columns: [
        { key: 'mfId', label: 'Belt / Corridor', type: 'text', placeholder: 'MFA-01', mono: true },
        { key: 'tonsY', label: 'Mass (t/yr)', type: 'number', placeholder: '2400', step: '50', min: '0' },
        { key: 'distKm', label: 'Radius (km)', type: 'number', placeholder: '32', step: '2', min: '0' },
        { key: 'npPct', label: 'Loop Recovery %', type: 'number', placeholder: '72', min: '0', max: '100' },
        { key: 'kind', label: 'Loop Domain', type: 'select', options: ['Regional MFA / N-P Indices', 'Water Offset / Watershed Farm', 'Veg Bio-Slurry / Urban Compost', 'Greenbelt / LCA / City Cooling'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Metabolic Circularity)',
      title: 'Import/CO2e/NPK Cut, Nutrient Retention % & Sink +SOC',
      addLabel: 'Add Shed Audit',
      columns: [
        { key: 'saId', label: 'Quarter / Shed', type: 'text', placeholder: 'SHED-26', mono: true },
        { key: 'baseVal', label: 'Linear Loss/CO2e', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Circular Loss/CO2e', type: 'number', placeholder: '36', step: '1', min: '0' },
        { key: 'retPct', label: 'N/P Retained %', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'socAdd', label: 'SOC (+t/ha/y)', type: 'number', placeholder: '2.2', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsY', label: 'Nutrient Mass Logged', unit: ' t/y', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'distKm', label: 'Mean Belt Radius', unit: ' km', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Linear Loss / GHG Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean N/P Circularity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Metropolitan Planning & Water Utilities', roleResponsibility: 'Protecting peri-urban greenbelts and paying upstream watershed pasture offsets', coordinationCadence: 'Quarterly' },
      { organization: 'Peri-Urban Dairy & Veg Co-Ops', roleResponsibility: 'Cycling bio-slurry and compost cleanly back onto market-garden soils', coordinationCadence: 'Weekly' },
      { organization: 'Industrial Ecology Analysts', roleResponsibility: 'Auditing regional N/P circularity indices and transport break-even radii', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Stop Urban Sprawl Over Prime Belts', description: 'Preserve fertile peri-urban forage zones from irreversible concrete sprawl.' },
      { label: 'Net-Positive Transport Radii', description: 'Dewater wet feeds before hauling ensuring net regional carbon remains negative.' },
      { label: 'Screen Urban Compost Heavy Metals', description: 'Verify street-leaf or city compost meets strict agricultural metal limits.' },
      { label: 'Compensate Rural Nutrient Stewards', description: 'Share municipal treatment savings fairly with farms absorbing metro nutrients.' },
    ],
  },
  waste_to_feed_logistics_pellets: {
    hypothesisLabel: 'Brewery/Bakery Loops, Market Veg Sorting, B2B Dispatch, Sterile Pellets, Backhaul & Hygiene Hypothesis',
    sampleALabel: 'Brewery/Bakery / Market Veg / B2B App / Catering Pellets / Cross-Dock / Urban Toxin Screen / Hygiene',
    sampleBLabel: 'Feed Cost/Spoil Cut %, Purity/Pass %, Divert Tonnage & Zero-Pathogen Safety',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Waste Manag.' },
      { key: 'stream', label: 'Urban Stream', type: 'text', placeholder: 'Brewers / Veg / Bakery' },
      { key: 'tons', label: 'Scale (t/wk)', type: 'text', placeholder: '15–120 t/wk' },
      { key: 'gain', label: 'Feed / Safety', type: 'text', placeholder: '-34% cost, 0 pathog.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Plastic sort / damp' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Waste-to-Feed Logistics)',
      title: 'Weekly Supply t/wk, Purity %, Processing $/t & Stream Log',
      addLabel: 'Add Feed Stream',
      columns: [
        { key: 'wfId', label: 'Stream / Hub', type: 'text', placeholder: 'W2F-01', mono: true },
        { key: 'tonsWk', label: 'Volume (t/wk)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'purPct', label: 'Clean Purity %', type: 'number', placeholder: '99.2', step: '0.1', min: '0', max: '100' },
        { key: 'costT', label: 'Landed Cost ($/t)', type: 'number', placeholder: '38', step: '2', min: '0' },
        { key: 'kind', label: 'Process Track', type: 'select', options: ['Brewery / Bakery Reverse Haul', 'Market Veg Sorting / Cross-Dock', 'B2B Matching App / Safety SLA', 'Steam Pellets / Toxin & Odor QA'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Savings)',
      title: 'Feed Cost/Spoil Cut, QA Pass % & Milk/ADG Lift',
      addLabel: 'Add Batch QA Log',
      columns: [
        { key: 'qaId', label: 'Batch / Month', type: 'text', placeholder: 'LOT-06', mono: true },
        { key: 'baseVal', label: 'Grain Cost / Waste', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Circular Cost / Waste', type: 'number', placeholder: '62', step: '1', min: '0' },
        { key: 'pasPct', label: 'Toxin / Pathog. Pass %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'adgAdd', label: 'ADG / Milk Lift', type: 'number', placeholder: '1.2', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsWk', label: 'Weekly Feed Upcycled', unit: ' t/wk', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'purPct', label: 'Mean Sort Purity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Feed Cost / Waste Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'pasPct', label: 'Mean Safety Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Urban Breweries, Bakeries & Markets', roleResponsibility: 'Segregating clean food-grade co-products cleanly at loading docks daily', coordinationCadence: 'Daily' },
      { organization: 'Perimeter Cross-Dock & Pellet Hubs', roleResponsibility: 'Backhauling cooled milk in, sterilizing scraps, and screening heavy metals', coordinationCadence: 'Daily' },
      { organization: 'Peri-Urban Dairy Associations', roleResponsibility: 'Balancing fresh co-products safely into dry-fiber TMR rations', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Zero Swill-Feeding Animal Protein', description: 'Enforce strict plant/dairy/bakery-only separation guarding against prions.' },
      { label: 'Glass & Plastic-Free Sourcing', description: 'Keep dedicated clean bins in markets eliminating hardware ingestion risk.' },
      { label: 'Thermal Kill Before Long Hauls', description: 'Steam-extrude wet catering scraps sealing out Salmonella and molds.' },
      { label: 'Zero-Odor Neighborhood Respect', description: 'Run enclosed bio-filtered pellet lines protecting perimeter home neighbors.' },
    ],
  },
  biogas_cng_cold_bioplastics: {
    hypothesisLabel: 'Agro-Parks, Bio-CNG Buses, Vermicompost, Landfill CH4, Market Digesters, EV Vans, Cold & PHA Hypothesis',
    sampleALabel: 'Agro-Park / Bio-CNG Bus / Vermicompost / Landfill CH4 / Digester / Biochar Bed / EV Fleet / Cold / PHA',
    sampleBLabel: 'Diesel/Landfill/NH3 Cut %, Clean Gas/Cold Uptime %, Payback yr & IRR %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Tech.' },
      { key: 'tech', label: 'Bio-Energy Tech', type: 'text', placeholder: 'Bio-CNG / Market AD / PHA' },
      { key: 'capacity', label: 'Throughput', type: 'text', placeholder: '5–80 t/day' },
      { key: 'gain', label: 'Output / IRR', type: 'text', placeholder: '96% CH4, 21% IRR' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'H2S scrub / CapEx' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Bio-Energy & Materials)',
      title: 'Feedstock t/d, Energy kWh/m3, CapEx $k & Tech Log',
      addLabel: 'Add Circular Plant',
      columns: [
        { key: 'bpId', label: 'Plant / Fleet', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'tonsD', label: 'Feedstock (t/d)', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'eneVal', label: 'Output (kWh or m3/d)', type: 'number', placeholder: '1800', step: '100', min: '0' },
        { key: 'capK', label: 'CapEx ($k)', type: 'number', placeholder: '120', step: '10', min: '0' },
        { key: 'kind', label: 'Pathway', type: 'select', options: ['Bio-CNG Buses / EV Cargo Vans', 'Agro-Park / Market AD + Cold', 'Vermicompost / Tree Biochar Bed', 'Landfill Diversion / PHA Plastic'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Climate & Cash Return)',
      title: 'Fossil/Landfill/Spoil Cut, Uptime % & Payback/IRR',
      addLabel: 'Add Plant Audit',
      columns: [
        { key: 'paId', label: 'Period', type: 'text', placeholder: 'YR-01', mono: true },
        { key: 'baseVal', label: 'Baseline Diesel/CH4', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Circular Residual', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'upPct', label: 'Plant / Purity %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'irrPct', label: 'Project IRR (%)', type: 'number', placeholder: '21.5', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsD', label: 'Daily Organic Load', unit: ' t/d', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'eneVal', label: 'Clean Output Logged', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fossil / CH4 Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'irrPct', label: 'Mean Circular IRR', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Municipal Transit & Market Authorities', roleResponsibility: 'Contracting upgraded cow Bio-CNG for city buses and wholesale market cold depots', coordinationCadence: 'Monthly' },
      { organization: 'City Forestry & Park Teams', roleResponsibility: 'Supplying storm tree trimmings for biochar bedding and buying co-op vermicompost', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Op Bio-Refinery Operators', roleResponsibility: 'Running H2S scrubbers, anaerobic digesters, and zero-emission EV cargo vans', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Share Manure Gas Royalties', description: 'Pay village cow owners reliable monthly fees for manure powering urban buses.' },
      { label: 'Zero Unscrubbed Flare Leaks', description: 'Maintain airtight digester membranes and H2S scrubbers safely.' },
      { label: 'Replace Single-Use Plastic Packs', description: 'Scale compostable bio-plastics and reusable milk crates ahead of throwaways.' },
      { label: 'Verify Net Landfill Diversion', description: 'Track weighbridge receipts proving diverted waste bypassed open city dumps.' },
    ],
  },
  urban_markets_bonds_anchor_buyers: {
    hypothesisLabel: 'Carbon Splits, Sub Boxes, Bottle Returns, Green Bonds, Jobs, WTP, Tax Credits, Equity & Anchor Buyers Hypothesis',
    sampleALabel: 'Carbon Split / Box Sub / Bottle Return / Green Bond / Jobs / WTP / Tax Credit / Anchor / SROI',
    sampleBLabel: 'Margin/WTP/Jobs Lift, Repeat/Retention %, Cost/Plastic Cut % & Fair Farm Share / SROI ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Econ. / JCP' },
      { key: 'mech', label: 'Market / Finance', type: 'text', placeholder: 'Green Bond / Anchor / Sub' },
      { key: 'sample', label: 'Metro Market', type: 'text', placeholder: '400 HH / 12 anchors' },
      { key: 'gain', label: 'Value / Equity Δ', type: 'text', placeholder: '+24% WTP, 4.8× SROI' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Split / churn' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Urban Circular Markets)',
      title: 'Volume/Spend $k, Participants, Farm Share % & Track',
      addLabel: 'Add Market Program',
      columns: [
        { key: 'umId', label: 'Program / Bond', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'volK', label: 'Annual Flow ($k)', type: 'number', placeholder: '240', step: '10', min: '0' },
        { key: 'partN', label: 'Buyers / Farms (n)', type: 'number', placeholder: '350', min: '1' },
        { key: 'frmPct', label: 'Farm Share %', type: 'number', placeholder: '62', min: '0', max: '100' },
        { key: 'kind', label: 'Instrument', type: 'select', options: ['Subscription / Bottle Loop / Brand', 'Hospital & Campus Anchor Buys', 'Green Bond / Tax Rebate / Carbon Split', 'Green Jobs / Equity / SROI Study'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Equity & SROI Impact)',
      title: 'Waste/Plastic Cut, Retention/WTP % & SROI/Margin ×',
      addLabel: 'Add Market Audit',
      columns: [
        { key: 'maId', label: 'Cohort / Yr', type: 'text', placeholder: 'CY-26', mono: true },
        { key: 'baseVal', label: 'Conventional Metric', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Circular Metric', type: 'number', placeholder: '48', step: '1', min: '0' },
        { key: 'retPct', label: 'Repeat / Return %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'sroiX', label: 'SROI / Margin (×)', type: 'number', placeholder: '4.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volK', label: 'Circular Market Flow', unit: ' $k', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'frmPct', label: 'Mean Farm Value Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / Churn Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'sroiX', label: 'Mean SROI / Margin', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Hospitals, Universities & City Cafes', roleResponsibility: 'Signing multi-year local circular milk tenders and glass bottle return loops', coordinationCadence: 'Monthly' },
      { organization: 'Municipal Treasury & Green Bond Underwriters', roleResponsibility: 'Issuing city green bonds and food-waste tax credits with strict rural equity rules', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Cooperative Federations', roleResponsibility: 'Auditing profit splits, carbon revenue checks, and doorstep dairy box fulfillment', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Majority Farm Profit Share', description: 'Ensure circular cost savings enrich village farmers, not just middlemen.' },
      { label: 'No Greenwashing Claims', description: 'Audit zero-landfill labels rigorously before marketing urban premiums.' },
      { label: 'Protect Low-Income Urban Access', description: 'Channel hospital and school contracts to supply affordable circular milk.' },
      { label: 'Transparent Municipal Bond Reporting', description: 'Publish annual SROI, jobs created, and landfill years saved openly.' },
    ],
  },
  regulation_councils_toolkits_blueprint: {
    hypothesisLabel: 'Bio-Hubs, Upcycle Laws, IoT Scales, PPPs, Crisis Sheds, Dashboards, Councils, Toolkits & Blueprint Hypothesis',
    sampleALabel: 'Bio-Hub / Upcycle Law / IoT Scale / PPP / Crisis Shed / Dashboard / Council / Toolkit / Master',
    sampleBLabel: 'Lead/Leak/Silo Cut %, Divert/Supply %, Cities/Nodes # & Loop Integration >80%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Cities / Food Policy' },
      { key: 'pillar', label: 'Governance / Infra', type: 'text', placeholder: 'Council / Law / PPP / Tool' },
      { key: 'scope', label: 'Metro Scope', type: 'text', placeholder: '1–15 secondary cities' },
      { key: 'gain', label: 'Policy Δ', type: 'text', placeholder: '80% loop, 0% leak' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Agency silos' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Bioregional Governance)',
      title: 'Jurisdictions/Hubs, Tonnage/Nodes, Compliance % & Domain',
      addLabel: 'Add Governance Unit',
      columns: [
        { key: 'bgId', label: 'Metro / Council', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'citN', label: 'Districts / Hubs', type: 'number', placeholder: '6', min: '1' },
        { key: 'nodN', label: 'Active Nodes (#)', type: 'number', placeholder: '45', min: '1' },
        { key: 'cmpPct', label: 'Compliance / Trace %', type: 'number', placeholder: '94', min: '0', max: '100' },
        { key: 'kind', label: 'Architecture', type: 'select', options: ['Food-Shed Councils / Policy Silos', 'Sanitation PPPs / Upcycling Laws', 'IoT Weighbridges / Open Dashboards', 'Bio-Hubs / Toolkits / Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Shed Integration)',
      title: 'Lag/Leak/Silo Cut, Circular Loop % & Crisis Readiness %',
      addLabel: 'Add Annual Review',
      columns: [
        { key: 'arId', label: 'Review Yr', type: 'text', placeholder: 'FY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Silo/Leak', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Integrated Metric', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'lopPct', label: 'Regional Loop %', type: 'number', placeholder: '81', step: '0.5', min: '0', max: '100' },
        { key: 'rdyPct', label: 'Crisis Supply %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'citN', label: 'Municipal Jurisdictions', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'nodN', label: 'Tracked IoT Nodes', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Silo / Leak Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'lopPct', label: 'Mean Circular Loop', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Inter-Municipal Food-Shed Councils', roleResponsibility: 'Aligning city sanitation budgets with rural county veterinary and dairy offices', coordinationCadence: 'Monthly' },
      { organization: 'Secondary-City Mayors & Dairy Federations', roleResponsibility: 'Deploying open-source replication toolkits, IoT weighbridges, and crisis milk routes', coordinationCadence: 'Quarterly' },
      { organization: 'Urban Civic & Youth Stewards', roleResponsibility: 'Using open metabolism dashboards and bio-hubs to champion zero-waste regions', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Give Rural Districts Equal Council Votes', description: 'Ensure smaller surrounding farming counties co-govern food-shed policies fairly.' },
      { label: 'Keep Metabolism Dashboards Open-Source', description: 'Share IoT weighbridge and city-loop blueprints free for secondary towns.' },
      { label: 'Zero Tolerance for Illegal Waste Dumping', description: 'Require verified digital gate chain-of-custody on subsidized waste hauls.' },
      { label: 'Protect Urban Infant Milk Continuity', description: 'Mandate crisis bypass routes securing hospital and child dairy supplies.' },
    ],
  },
};

export function buildCluster53Config(spec: Cluster53ConfigSpec): ProjectInstrumentConfig {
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
