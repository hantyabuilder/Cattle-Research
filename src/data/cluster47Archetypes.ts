import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster47Archetype =
  | 'plantation_forestry_cattle'
  | 'rice_fish_crop_rotations'
  | 'agroindustry_hort_biorefinery'
  | 'multispecies_pest_biodiversity'
  | 'economics_contracts_software';

export interface Cluster47ConfigSpec {
  slug: string;
  archetype: Cluster47Archetype;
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

const ARCHETYPES: Record<Cluster47Archetype, Tpl> = {
  plantation_forestry_cattle: {
    hypothesisLabel: 'Oil Palm, Coconut, Coffee/Cocoa, Teak, Rubber, Orchard, Tea, Bamboo, Sago & Canopy Hypothesis',
    sampleALabel: 'Oil Palm / Coconut / Coffee / Teak / Rubber / Orchard / Tea / Bamboo / Sago / Canopy',
    sampleBLabel: 'Herbicide/Mow Cut %, Tree/Beef Yield +%, SOC/THI Gain & Net $/ha',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agrofor. Syst.' },
      { key: 'system', label: 'Tree–Cattle Pair', type: 'text', placeholder: 'Palm / Coconut / Teak' },
      { key: 'area', label: 'Plot Scale', type: 'text', placeholder: '2–50 ha' },
      { key: 'gain', label: 'Yield & Carbon', type: 'text', placeholder: '-45% spray, +$420/ha' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Bark / shade' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Integrated Estates)',
      title: 'Plot ha, Cattle Head, Tree Crop & Management Log',
      addLabel: 'Add Estate Block',
      columns: [
        { key: 'blkId', label: 'Block / Site', type: 'text', placeholder: 'PLT-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '12', step: '0.5', min: '0.1' },
        { key: 'headN', label: 'Cattle (hd)', type: 'number', placeholder: '24', min: '1' },
        { key: 'thiDrop', label: 'THI Drop (°C)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['Oil Palm / Coconut / Rubber', 'Coffee / Cocoa / Tea / Sago', 'Teak / Bamboo / Canopy', 'Fruit Orchard + Guards'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Synergy Returns)',
      title: 'Spray/Weed Cut, Net Income $/ha & SOC +t/ha/y',
      addLabel: 'Add Harvest Year',
      columns: [
        { key: 'yrId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Mono Cost/Spray', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Integ. Cost/Spray', type: 'number', placeholder: '48', step: '1', min: '0' },
        { key: 'netHa', label: 'Net (+$/ha)', type: 'number', placeholder: '460', step: '20' },
        { key: 'socAdd', label: 'SOC (+t/ha/y)', type: 'number', placeholder: '1.8', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Integrated Area', unit: ' ha', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Cattle Integrated', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Spray / Weed Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'netHa', label: 'Mean Net Lift', unit: ' $/ha', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Plantation & Smallholder Groups', roleResponsibility: 'Rotating cattle safely behind guard sleeves and logging tree yields', coordinationCadence: 'Monthly' },
      { organization: 'Forestry & Soil Labs', roleResponsibility: 'Tracking canopy microclimate, SOC cores, and zero peat drainage lines', coordinationCadence: 'Annual' },
      { organization: 'Herder Co-Op Managers', roleResponsibility: 'Scheduling portable electric fences, drinking water, and salt blocks', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Zero Peatland Drainage Fires', description: 'Keep water tables high in sago-cattle peat buffers preventing smoke haze.' },
      { label: 'Protect Bark & Sapling Growth', description: 'Use safe guards and rotation rest windows preventing tree damage.' },
      { label: 'Cut Toxic Herbicide Runoff', description: 'Replace chemical blanket sprays with targeted gentle understory grazing.' },
      { label: 'Share Canopy Welfare Shade', description: 'Maintain natural tree shade dropping THI stress cleanly without fans.' },
    ],
  },
  rice_fish_crop_rotations: {
    hypothesisLabel: 'Rice-Duck-Azolla, Bio-Slurry Ponds, Corn-Soy, Aquaponics, Alleys, Reservoirs & NPK Hypothesis',
    sampleALabel: 'Rice-Azolla / Bio-Slurry Pond / Corn-Soy / Aquaponics / Alleys / Reservoir / NPK / Burn',
    sampleBLabel: 'Urea/Pellet/Water Cut %, Fish/Crop Yield +%, N-Use Efficiency % & Burn/NO3 Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Ecosyst.' },
      { key: 'loop', label: 'Circular Loop', type: 'text', placeholder: 'Rice–Azolla / Slurry Pond' },
      { key: 'scale', label: 'Farm Size', type: 'text', placeholder: '0.5–10 ha' },
      { key: 'gain', label: 'Input & Yield', type: 'text', placeholder: '-42% urea, +22% fish' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'DO / pathogens' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nutrient & Water Loops)',
      title: 'Farm ha, Pond/Crop Units, Slurry m3/wk & Input Track',
      addLabel: 'Add Integrated Plot',
      columns: [
        { key: 'lpId', label: 'Plot / Hub', type: 'text', placeholder: 'CYC-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '3.5', step: '0.2', min: '0.1' },
        { key: 'slurM3', label: 'Slurry (m3/wk)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'nuePct', label: 'N-Use Eff. %', type: 'number', placeholder: '68', min: '0', max: '100' },
        { key: 'kind', label: 'Loop Type', type: 'select', options: ['Rice-Cattle-Duck-Azolla', 'Bio-Slurry Fish / Aquaponics', 'Corn-Soy / Moringa Alleys', 'Reservoir / Terrace / NPK'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Yield & Clean Runoff)',
      title: 'Input/Runoff Cut, Fish/Crop Lift % & $/m3 Water',
      addLabel: 'Add Season Check',
      columns: [
        { key: 'snId', label: 'Season', type: 'text', placeholder: 'S2-26', mono: true },
        { key: 'baseVal', label: 'Baseline Chem/Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Loop Chem/Cost', type: 'number', placeholder: '52', step: '1', min: '0' },
        { key: 'yldAdd', label: 'Yield Lift (+%)', type: 'number', placeholder: '19', step: '1' },
        { key: 'no3Cut', label: 'Runoff / Burn Cut %', type: 'number', placeholder: '65', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Total Loop Area', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'nuePct', label: 'Mean N-Use Eff.', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Input / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'no3Cut', label: 'Mean Runoff / Burn Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Lowland & Upland Farm Groups', roleResponsibility: 'Sharing straw, Azolla mats, bio-slurry valves, and dry-season reservoirs', coordinationCadence: 'Weekly' },
      { organization: 'Smallholder Fish Farmers', roleResponsibility: 'Monitoring pond DO, safe coliform counts, and tilapia/catfish harvest gain', coordinationCadence: 'Weekly' },
      { organization: 'Watershed Quality Labs', roleResponsibility: 'Testing downstream river nitrate, sediment traps, and satellite burn pixels', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Digested Slurry Only in Ponds', description: 'Use biodigested effluent—never raw manure—protecting fish and consumer safety.' },
      { label: 'Eliminate Straw Burning', description: 'Route harvest residues cleanly into cattle feed ending toxic village haze.' },
      { label: 'Balanced Whole-Farm NPK', description: 'Verify nutrients match crop uptake stopping hidden groundwater leaching.' },
      { label: 'Equitable Reservoir Water Rules', description: 'Protect dry-season water sharing across rice, fish, and drinking troughs.' },
    ],
  },
  agroindustry_hort_biorefinery: {
    hypothesisLabel: 'Sugarcane, Greenhouse, Cassava, Banana, Vermicompost, Brewery, Bio-Refinery & Dairy-Bakery Hypothesis',
    sampleALabel: 'Cane / Greenhouse / Cassava / Banana / Vermi / Brewery / Bio-Refinery / Cotton / Dairy-Bakery / Hemp',
    sampleBLabel: 'Waste/Tipping Cut %, Feed/LPG Cost Cut %, Value Multiplier × & Biogas/Yield',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod.' },
      { key: 'stream', label: 'Co-Product / Hub', type: 'text', placeholder: 'Cassava / Brewery / Whey' },
      { key: 'vol', label: 'Throughput', type: 'text', placeholder: '1–50 t/day' },
      { key: 'gain', label: 'Valorization', type: 'text', placeholder: '3.5× value, -30% feed' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Moisture / toxin' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (By-Product Streams)',
      title: 'Tonnage t/mo, Feed CP %, Disposal Saved $/t & Track Log',
      addLabel: 'Add Waste Stream',
      columns: [
        { key: 'wsId', label: 'Mill / Cluster', type: 'text', placeholder: 'BRF-01', mono: true },
        { key: 'tonsMo', label: 'Stream (t/mo)', type: 'number', placeholder: '45', step: '5', min: '0' },
        { key: 'cpPct', label: 'CP / DM %', type: 'number', placeholder: '16', step: '0.5', min: '0', max: '100' },
        { key: 'saveT', label: 'Saved ($/t)', type: 'number', placeholder: '38', step: '2', min: '0' },
        { key: 'kind', label: 'Cluster', type: 'select', options: ['Sugarcane / Cassava / Banana', 'Brewery / Cotton / Hemp', 'Greenhouse / Vermi / Fungi', 'Bio-Refinery / Dairy-Bakery'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cascading Value)',
      title: 'Waste/BOD Cut, Value Multiplier × & Product Margin',
      addLabel: 'Add Batch Run',
      columns: [
        { key: 'brId', label: 'Batch / Qtr', type: 'text', placeholder: 'Q3-26', mono: true },
        { key: 'baseVal', label: 'Raw Waste / Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Cascaded Waste', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'valX', label: 'Value Multi (×)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
        { key: 'irrPct', label: 'Est. IRR (%)', type: 'number', placeholder: '24', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsMo', label: 'By-Products Routed', unit: ' t/mo', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'saveT', label: 'Mean Saved $/t', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / BOD Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'valX', label: 'Mean Value Multi', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Agro-Mills & Breweries', roleResponsibility: 'Routing fresh pomace, spent grains, bagasse, and cassava peels clean daily', coordinationCadence: 'Daily' },
      { organization: 'Women Bakery & Fungi Groups', roleResponsibility: 'Processing surplus milk/whey baked goods and spent-straw oyster mushrooms', coordinationCadence: 'Weekly' },
      { organization: 'Biorefinery Safety Analysts', roleResponsibility: 'Testing cyanide/gossypol limits, mycotoxins, and NH3 greenhouse scrubbing', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Detoxify Peel & Seed Limits', description: 'Enforce cassava HCN and cottonseed gossypol safety ceilings before feeding.' },
      { label: 'Zero Stream Effluent Dumping', description: 'Capture starch BOD and whey waste cleanly inside biogas or food loops.' },
      { label: 'Food-Safe Upcycled Kitchens', description: 'Separate dairy-bakery whey lines cleanly from manure/mushroom zones.' },
      { label: 'Fair Mill-Farmer Tip Splits', description: 'Share disposal-fee savings transparently with smallholder haulers.' },
    ],
  },
  multispecies_pest_biodiversity: {
    hypothesisLabel: 'Poultry Sanitation, Apiculture, Multi-Species, Pest, 4-Tier C, Vetiver, Soil Life & 50-Yr Hypothesis',
    sampleALabel: 'Poultry / Bees / Multi-Sp. / Pest / 4-Tier C / Vetiver / Halophyte / Soil eDNA / 50-Yr',
    sampleBLabel: 'Fly/Pest/Erosion Cut %, Honey/Egg/Oil Bonus, Carbon tCO2e/ha & Biodiversity Index',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Appl. / Soil' },
      { key: 'guild', label: 'Species Guild', type: 'text', placeholder: 'Poultry / Bees / Multi-Sp.' },
      { key: 'years', label: 'Horizon', type: 'text', placeholder: '1–50 yrs' },
      { key: 'gain', label: 'Eco Gain', type: 'text', placeholder: '-68% fly, +3.4× worms' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Predators / scale' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Living Biodiversity)',
      title: 'Landscape ha, Species Count, Buffer Strips & Baseline Log',
      addLabel: 'Add Site / Tier',
      columns: [
        { key: 'ecId', label: 'Zone / Farm', type: 'text', placeholder: 'ECO-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '8', step: '0.5', min: '0.1' },
        { key: 'sppN', label: 'Enterprises (#)', type: 'number', placeholder: '4', min: '1' },
        { key: 'co2Ha', label: 'tCO2e/ha/y', type: 'number', placeholder: '4.6', step: '0.2' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Poultry / Multi-Species Grazing', 'Apiculture / Vetiver Oil', 'Soil Life / Pest Suppression', 'Halophyte / 4-Tier / 50-Yr'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Ecological Resilience)',
      title: 'Pest/Parasite/Erosion Cut, eDNA/AMF Gain & Side Revenue',
      addLabel: 'Add Eco Audit',
      columns: [
        { key: 'eaId', label: 'Audit Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Pest/Eros.', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Synergy Pest/Eros.', type: 'number', placeholder: '32', step: '1', min: '0' },
        { key: 'bioIdx', label: 'Soil/Bio Lift (+%)', type: 'number', placeholder: '58', step: '2' },
        { key: 'sideUsd', label: 'Bonus ($/ha)', type: 'number', placeholder: '280', step: '15', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Area Monitored', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'co2Ha', label: 'Mean Carbon Lock', unit: ' t/ha', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pest / Eros. Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'sideUsd', label: 'Mean Side Revenue', unit: ' $/ha', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Regenerative Multi-Gen Farmers', roleResponsibility: 'Sharing 50-year soil stewardship records, poultry rotations, and hive care', coordinationCadence: 'Seasonal' },
      { organization: 'Ecologists & Soil Taxonomists', roleResponsibility: 'Running earthworm, mycorrhizal AMF, eDNA, and deep-carbon soil cores', coordinationCadence: 'Annual' },
      { organization: 'Essential-Oil & Honey Buyers', roleResponsibility: 'Paying fair premiums for vetiver oils and silvopasture wildflower honey', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Bee-Toxic Pesticides', description: 'Protect flowering legume pollinators inside all grazing buffer strips.' },
      { label: 'Low-Stress Multi-Species Pens', description: 'Rotate goats, sheep, and poultry cleanly preventing cross-species crowding.' },
      { label: 'No Greenwashed Carbon Multipliers', description: 'Measure deep cores accurately preventing double-counted estate credits.' },
      { label: 'Honor Elder Ecological Knowledge', description: 'Credit multi-generational farm stewards co-authoring legacy case studies.' },
    ],
  },
  economics_contracts_software: {
    hypothesisLabel: 'Resilience, Agro-Tourism, Labor, Contracts, Risk, Demo, Policy, Software & Blueprint Hypothesis',
    sampleALabel: 'Resilience / Eco-Park / Labor / Contract / Risk VaR / Demo / Extension / Software / Blueprint',
    sampleBLabel: 'Volatility/Conflict Cut %, Adoption/Joint %, Net Profit +$% & Active Users/Sites',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / Pol.' },
      { key: 'tool', label: 'Model / Policy', type: 'text', placeholder: 'Contract / App / Demo' },
      { key: 'sample', label: 'Farms / Pairs', type: 'text', placeholder: '30–400 farms' },
      { key: 'gain', label: 'Economic Δ', type: 'text', placeholder: '-44% VaR, +52% net' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Silos / trust' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Co-Ops, Demos & Apps)',
      title: 'Farms/Users, Loops Count, Cost $/site & Track Log',
      addLabel: 'Add Hub / Program',
      columns: [
        { key: 'hmId', label: 'Hub / Tool', type: 'text', placeholder: 'SYN-01', mono: true },
        { key: 'farmsN', label: 'Farms / Users', type: 'number', placeholder: '120', min: '1' },
        { key: 'loopsN', label: 'Loops Linked', type: 'number', placeholder: '6', min: '1' },
        { key: 'costUsd', label: 'Cost ($/farm)', type: 'number', placeholder: '45', step: '5', min: '0' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Resilience / Risk VaR / Labor', 'Contracts / Unified Extension', 'Agro-Tourism / 10-Loop Demo', 'Open Software / Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adoption & Stability)',
      title: 'Risk/Conflict Cut, Adoption % & Household Profit +%',
      addLabel: 'Add Evaluation Wave',
      columns: [
        { key: 'evId', label: 'Wave / Yr', type: 'text', placeholder: 'W2-26', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Var.', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Integ. Risk/Var.', type: 'number', placeholder: '52', step: '1', min: '0' },
        { key: 'adpPct', label: 'Adopt / Joint %', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'netAdd', label: 'Profit Lift (+%)', type: 'number', placeholder: '38', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Farms / Users', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'loopsN', label: 'Mean Loops Linked', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Volat. Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'netAdd', label: 'Mean Profit Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Joint Crop–Livestock Extension', roleResponsibility: 'Co-delivering unified farm plans breaking siloed agronomy/vet advice', coordinationCadence: 'Monthly' },
      { organization: 'Crop & Herder Co-Op Signatories', roleResponsibility: 'Enforcing fair manure-for-stover exchange contracts and dispute boards', coordinationCadence: 'Seasonal' },
      { organization: 'Open-Software & Demo Campuses', roleResponsibility: 'Hosting live 10-commodity teaching tours and free tablet planning apps', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Fair Two-Way Exchange Pricing', description: 'Value stover and manure transparently stopping power imbalance in contracts.' },
      { label: 'Prevent Seasonal Family Burnout', description: 'Design labor calendars respecting rest, schooling, and unpaid care work.' },
      { label: 'Open-Access Planning Tools', description: 'Keep farm-optimization software free and offline-ready for public advisors.' },
      { label: 'Honest Multi-Year Risk Numbers', description: 'Report bad drought years alongside bumper seasons when training farmers.' },
    ],
  },
};

export function buildCluster47Config(spec: Cluster47ConfigSpec): ProjectInstrumentConfig {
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
