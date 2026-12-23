import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster65Archetype =
  | 'social_forestry_concessions_contracts_tenure'
  | 'understory_forages_alley_cropping_trees'
  | 'wildfire_hydrology_erosion_biodiversity'
  | 'forest_grazing_infra_predators_biochar'
  | 'redd_carbon_cert_indigenous_blueprint';

export interface Cluster65ConfigSpec {
  slug: string;
  archetype: Cluster65Archetype;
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

const ARCHETYPES: Record<Cluster65Archetype, Tpl> = {
  social_forestry_concessions_contracts_tenure: {
    hypothesisLabel: 'Perhutanan Sosial Silvopastoral Concessions, State-Co-Op Benefit Contracts, 35-Yr Tenure Security, Ranger-Herder Mediation, LMDH Co-Governance, Forest Micro-Grants & Anti-Illegal-Logging Stewardship Hypothesis',
    sampleALabel: 'Social Forestry Permit / Benefit Contract / LMDH Co-Governance / Hutan Adat GIS / Forest Micro-Grant',
    sampleBLabel: 'Tenure Security >95%, Illegal Logging -82%, Household Income +$1,450/yr & Timber-Beef Dual IRR',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., For. Policy Econ. / Agrofor. Syst.' },
      { key: 'mechanism', label: 'Forest Governance', type: 'text', placeholder: '35-yr Permit / LMDH / GIS' },
      { key: 'scale', label: 'Concession Area', type: 'text', placeholder: '500–4,500 ha state forest' },
      { key: 'outcome', label: 'Stewardship & Income Δ', type: 'text', placeholder: '-82% logging, +$1,450/yr' },
      { key: 'gap', label: 'Conflict Risk', type: 'text', placeholder: 'Permit overlap / elite capture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Social Forestry Concessions & LMDH Co-Ops)',
      title: 'Forest Unit, Permit Area (ha), Landless Herders & Governance Track',
      addLabel: 'Add Forestry Concession',
      columns: [
        { key: 'sfId', label: 'Forest Block / LMDH', type: 'text', placeholder: 'LMDH-01', mono: true },
        { key: 'areaHa', label: 'Silvopastoral Area (ha)', type: 'number', placeholder: '650', min: '1' },
        { key: 'hrdN', label: 'Landless Herders (#)', type: 'number', placeholder: '140', min: '1' },
        { key: 'shPct', label: 'Co-Op Revenue Share %', type: 'number', placeholder: '70', step: '5', min: '0', max: '100' },
        { key: 'kind', label: 'Institutional Instrument', type: 'select', options: ['35-Yr Social Forestry Grazing Concession', 'State Forestry × Co-Op Benefit Contract', 'Hutan Adat Participatory GIS & Mediation', 'Degraded Forest Transition Micro-Grants'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Illegal Logging Drop & Household Gains)',
      title: 'Open-Access Logging/Encroachment, Co-Governed Rate, Net Herd Income & Tree Survival %',
      addLabel: 'Add Stewardship Audit',
      columns: [
        { key: 'saId', label: 'District / Year', type: 'text', placeholder: 'AUD-Y2', mono: true },
        { key: 'baseVal', label: 'Baseline Logging Cases (/yr)', type: 'number', placeholder: '48', step: '1', min: '1' },
        { key: 'endVal', label: 'Co-Governed Cases (/yr)', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'incUsd', label: 'Herder Net Gain ($/yr)', type: 'number', placeholder: '1450', step: '50', min: '0' },
        { key: 'survPct', label: 'Timber Sapling Survival %', type: 'number', placeholder: '91', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Co-Managed Forest Pasture', unit: ' ha', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Landless Herders Included', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Illegal Logging & Encroachment Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'survPct', label: 'Mean Timber Tree Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Forest Farmer Groups (LMDH / KTH)', roleResponsibility: 'Enforcing rotational understory cutting limits, seedling guards, and fire patrols', coordinationCadence: 'Monthly' },
      { organization: 'State Forestry & Social Forestry Agencies', roleResponsibility: 'Issuing 35-year Perhutanan Sosial silvopastoral permits and fair timber-share pacts', coordinationCadence: 'Quarterly' },
      { organization: 'Agrarian Mediation & Customary Councils', roleResponsibility: 'Mapping Hutan Adat grazing corridors cleanly and resolving ranger–herder disputes', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Prioritize Landless Herders in Concessions', description: 'Allocate understory permits transparently to landless livestock families first.' },
      { label: 'Protect Customary Hutan Adat Grazing Rights', description: 'Use participatory GIS to recognize ancestral pastoral corridors without displacement.' },
      { label: 'Guarantee 35-Year Infrastructure Security', description: 'Ensure multi-decade legal tenure before co-ops invest in water cisterns and barns.' },
      { label: 'Share Timber & Carbon Proceeds Transparently', description: 'Publish LMDH revenue splits openly to block elite capture inside forest co-ops.' },
    ],
  },
  understory_forages_alley_cropping_trees: {
    hypothesisLabel: 'Shade-Tolerant Teak/Pine/Mahogany Grasses, Calliandra-Gliricidia Alley Cropping, Cut-and-Carry Pruning Rules, Albizia/Sesbania Soil Restoration, Manure-Driven Timber Acceleration, Tree Pods, & Tropical Canopy Lactation Hypothesis',
    sampleALabel: 'Brachiaria/Panicum Shade Grass / Calliandra Alley Strip / Cut-Carry Pruning / Albizia Soil Fix / Forest Tree Pods',
    sampleBLabel: 'Understory DM 11.4 t/ha, Timber DBH +18%, Soil N +34% & Dairy Lactation +22 d Persistency',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agrofor. Syst. / Trop. Grassl.' },
      { key: 'system', label: 'Canopy–Forage System', type: 'text', placeholder: 'Teak + Brachiaria / Calliandra' },
      { key: 'shade', label: 'PAR Shade Level', type: 'text', placeholder: '35%–65% canopy closure' },
      { key: 'yield', label: 'Forage & Tree Gain', type: 'text', placeholder: '11.4 t DM/ha, +18% DBH' },
      { key: 'gap', label: 'Constraint', type: 'text', placeholder: 'Over-pruning / tannins' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Understory Grasses, Legume Alleys & Tree Pods)',
      title: 'Canopy Stand, Shade Grass/Legume Species, Understory DM Yield & CP %',
      addLabel: 'Add Agroforestry Plot',
      columns: [
        { key: 'afId', label: 'Plot / Plantation', type: 'text', placeholder: 'TEK-01', mono: true },
        { key: 'dmTha', label: 'Understory DM (t/ha/y)', type: 'number', placeholder: '11.4', step: '0.2', min: '0.5' },
        { key: 'cpPct', label: 'Forage Crude Protein %', type: 'number', placeholder: '14.8', step: '0.2', min: '3', max: '35' },
        { key: 'shdPct', label: 'Canopy Closure %', type: 'number', placeholder: '45', step: '5', min: '0', max: '90' },
        { key: 'kind', label: 'Silvopastoral Mix', type: 'select', options: ['Shade-Tolerant Grasses Under Teak/Pine', 'Calliandra & Gliricidia Alley Cropping', 'Albizia & Sesbania N-Fixing Forest Plots', 'Cut-and-Carry Canopy Leaves & Dry Pods'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Timber Growth, Heat Relief & Livestock Output)',
      title: 'Open/Control Baseline, Silvopastoral Result, Timber DBH Gain % & Milk/ADG Lift',
      addLabel: 'Add Canopy Trial',
      columns: [
        { key: 'ctId', label: 'Stand / Season', type: 'text', placeholder: 'DRY-Y3', mono: true },
        { key: 'baseVal', label: 'Bare Understory THI / Weed Cost', type: 'number', placeholder: '80', step: '1', min: '1' },
        { key: 'endVal', label: 'Shaded Forest THI / Net Cost', type: 'number', placeholder: '73', step: '1', min: '0' },
        { key: 'dbhAdd', label: 'Timber Growth Gain (+%)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'mlkAdd', label: 'Lactation / ADG Gain (+%)', type: 'number', placeholder: '21', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'dmTha', label: 'Mean Understory Forage', unit: ' t/ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Ration Crude Protein', unit: '%', digits: 1 },
      { kind: 'mean_diff', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Canopy Thermal & Cost Relief', unit: ' pts', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'dbhAdd', label: 'Mean Timber Acceleration', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Timber Plantation & Agroforestry Agronomists', roleResponsibility: 'Matching shade-tolerant Brachiaria/Setaria grasses cleanly to 45% timber canopies', coordinationCadence: 'Monthly' },
      { organization: 'Community Fodder-Bank Pruners', roleResponsibility: 'Following 1.2 m cut-and-carry pruning rest rules so Calliandra/Albizia crowns rebound', coordinationCadence: 'Monthly' },
      { organization: 'Forest Soil & Dairy Nutrition Labs', roleResponsibility: 'Balancing condensed tannins in forest tree leaves and acidic-soil trace minerals', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Enforce Regenerative Pruning Height Rules', description: 'Ban bark stripping and over-pruning >60% crown so community timber thrives.' },
      { label: 'Protect Acid-Soil Trace Mineral Nutrition', description: 'Supplement Cu, Zn, and P whenever cattle rely heavily on acidic forest forages.' },
      { label: 'Measure Both Timber DBH and Herd Output', description: 'Prove cattle manure fertilization actively accelerates commercial timber harvest value.' },
      { label: 'Preserve Native Understory Pollinator Flora', description: 'Leave flowering border strips uncut between rotational cut-and-carry alleys.' },
    ],
  },
  wildfire_hydrology_erosion_biodiversity: {
    hypothesisLabel: 'Controlled Grazing Wildfire Fuel Reduction, Multi-Canopy Soil Carbon Multipliers, Forest-Edge Bird & Pollinator Recovery, Vetiver-Napier Slope Erosion Strips, Watershed Spring Recharge, Soil Compaction Thresholds, Zero-Burning Prep, Downstream Runoff Drop, Payment for Watershed Services (PWS) & Invasive Lantana Grazing Hypothesis',
    sampleALabel: 'Fire Fuel-Break Grazing / Vetiver Slope Strip / Spring Recharge PWS / Bird-Pollinator Corridors / Lantana Goat-Cattle Grazing',
    sampleBLabel: 'Wildfire Flame Height -68%, Sediment Loss -84%, Spring Baseflow +31% & Pollinator Richness +46%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., For. Ecol. Manag. / Ecol. Eng.' },
      { key: 'ecoService', label: 'Ecosystem Service', type: 'text', placeholder: 'Fire break / Hydrology / SOC / Weed' },
      { key: 'stocking', label: 'Grazing Threshold', type: 'text', placeholder: '0.8–1.5 AU/ha rotational' },
      { key: 'impact', label: 'Ecological Gain Δ', type: 'text', placeholder: '-68% fire fuel, -84% runoff' },
      { key: 'gap', label: 'Threshold Risk', type: 'text', placeholder: 'Wet-season compaction' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fire Fuel Breaks, Contour Strips & Watersheds)',
      title: 'Watershed / Buffer, Stocking Rate, Fuel/Erosion Cut % & Eco Track',
      addLabel: 'Add Ecological Transect',
      columns: [
        { key: 'ecId', label: 'Watershed / Plot', type: 'text', placeholder: 'WSH-01', mono: true },
        { key: 'auHa', label: 'Stocking Limit (AU/ha)', type: 'number', placeholder: '1.1', step: '0.1', min: '0.2' },
        { key: 'socAdd', label: 'Soil Carbon Rate (tC/ha/y)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
        { key: 'cutPct', label: 'Fire Fuel / Erosion Cut %', type: 'number', placeholder: '74', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Ecological Function', type: 'select', options: ['Targeted Wildfire Fuel-Load Grazing', 'Vetiver & Napier Steep-Slope Contours', 'Watershed Spring Recharge & Hydro PWS', 'Pollinator Corridors & Lantana Control'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Runoff, Compaction & Biodiversity Verification)',
      title: 'Uncontrolled Baseline, Managed Forest-Pasture Value, Bird/Bee Gain % & Hydro PWS ($/ha)',
      addLabel: 'Add Watershed Audit',
      columns: [
        { key: 'waId', label: 'Season / Gauge', type: 'text', placeholder: 'MON-24', mono: true },
        { key: 'baseVal', label: 'Uncontrolled Loss / Fuel (t/ha)', type: 'number', placeholder: '18.5', step: '0.5', min: '0.5' },
        { key: 'endVal', label: 'Silvopastoral Value (t/ha)', type: 'number', placeholder: '3.1', step: '0.2', min: '0' },
        { key: 'bioUp', label: 'Bird & Pollinator Gain (+%)', type: 'number', placeholder: '46', step: '2', min: '0' },
        { key: 'pwsUsd', label: 'Watershed PWS Payout ($/ha)', type: 'number', placeholder: '110', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'socAdd', label: 'Mean Forest-Pasture SOC Gain', unit: ' tC/ha/y', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cutPct', label: 'Mean Fire Fuel & Erosion Cut', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Wildfire Fuel & Sediment Drop Δ' },
      { kind: 'avg', source: 'downstream', key: 'bioUp', label: 'Mean Forest-Edge Biodiversity Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Herder Fire-Patrol & Contour Crews', roleResponsibility: 'Deploying targeted dry-season fuel-break grazing and planting Vetiver erosion terraces', coordinationCadence: 'Monthly' },
      { organization: 'Hydroelectric Dams & Water Utilities', roleResponsibility: 'Financing Payment for Watershed Services (PWS) verified by silt & spring baseflow', coordinationCadence: 'Quarterly' },
      { organization: 'Forest Ecology & Biodiversity Teams', roleResponsibility: 'Auditing soil bulk-density compaction limits, bird point-counts, and pollinator corridors', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Respect Wet-Season Soil Compaction Limits', description: 'Move herds onto cut-and-carry bamboo shelters during heavy monsoon saturation.' },
      { label: 'Enforce Zero-Burning Land Preparation', description: 'Use livestock trampling, mulch, and manual clearing instead of dry-season fire.' },
      { label: 'Reward Upstream Herders via Hydro PWS', description: 'Share downstream silt-reduction savings fairly with upland forest cattle stewards.' },
      { label: 'Maintain Uncut Native Biodiversity Buffers', description: 'Keep riparian streams and wildlife corridors free of grazing pressure year-round.' },
    ],
  },
  forest_grazing_infra_predators_biochar: {
    hypothesisLabel: 'Young Orchard Tree-Trunk Guards, Living Park-Boundary Fodder Fences, Seedling Rotational Paddocks, NTFP Honey-Mushroom-Dairy Synergies, Tiger/Leopard Predator-Proof Night Kraals, Mobile Solar Forest Fences, Forest Tick/Parasite Dynamics, Forest-Pruning Biochar Bedding, Bamboo Shelters & Portable Rainwater Tarps Hypothesis',
    sampleALabel: 'Tree-Trunk Guards / Predator Night Kraal / Living Park Fence / Bamboo Forest Barn / Pruning Biochar Bedding / NTFP Synergies',
    sampleBLabel: 'Sapling Bite Damage <2%, Carnivore Predation 0, Tick Burden -54% & NTFP Co-Op Income +38%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Conserv. Lett. / Livest. Sci.' },
      { key: 'hardware', label: 'Forest Infrastructure', type: 'text', placeholder: 'Predator kraal / Solar fence / Bamboo' },
      { key: 'protection', label: 'Biological Target', type: 'text', placeholder: 'Saplings / Tigers / Ticks / Rainwater' },
      { key: 'efficacy', label: 'Field Protection Δ', type: 'text', placeholder: '0 predation, <2% bite' },
      { key: 'gap', label: 'Cost / Maintenance', type: 'text', placeholder: 'Solar theft / shading' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Forest Pens, Guards, Bamboo & NTFP Hubs)',
      title: 'Station / Buffer, Protected Cows/Trees, Protection Pass % & System',
      addLabel: 'Add Forest Station',
      columns: [
        { key: 'fsId', label: 'Station / Corridor', type: 'text', placeholder: 'BUF-01', mono: true },
        { key: 'unitN', label: 'Protected Cows / Trees (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'ntfpUsd', label: 'NTFP / Bamboo Value ($/yr)', type: 'number', placeholder: '920', step: '20', min: '0' },
        { key: 'prtPct', label: 'Predator / Sapling Safe %', type: 'number', placeholder: '99', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Field Hardware & Synergy', type: 'select', options: ['Predator-Proof Kraals & Living Park Fences', 'Sapling Trunk Guards & Rotational Timers', 'Bamboo Shelters, Solar Fence & Rain Tarps', 'NTFP Honey-Mushroom & Biochar Bedding'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Conflict Incidents, Ticks & Co-Existence)',
      title: 'Unguarded Losses, Protected Station Losses, Tick Load Drop % & Water/Bedding Gain',
      addLabel: 'Add Co-Existence Log',
      columns: [
        { key: 'cxId', label: 'Park Edge / Quarter', type: 'text', placeholder: 'EDG-Q2', mono: true },
        { key: 'baseVal', label: 'Unguarded Loss / Damage (#)', type: 'number', placeholder: '24', step: '1', min: '1' },
        { key: 'endVal', label: 'Protected Station Loss (#)', type: 'number', placeholder: '0.5', step: '0.5', min: '0' },
        { key: 'tckCut', label: 'Tick / Shade Parasite Shift (%)', type: 'number', placeholder: '48', step: '2' },
        { key: 'h2oL', label: 'Rain Tarp / Biochar Gain (%)', type: 'number', placeholder: '62', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'unitN', label: 'Protected Cattle & Saplings', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'prtPct', label: 'Mean Sapling & Herd Safety', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Predation & Sapling Loss Cut Δ' },
      { kind: 'sum', source: 'upstream', key: 'ntfpUsd', label: 'Annual NTFP & Bamboo Value', unit: ' $', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Park-Edge Wildlife Co-Existence Rangers', roleResponsibility: 'Installing solar foxlight/thorny predator kraals near tiger/leopard buffers zero-lethality', coordinationCadence: 'Weekly' },
      { organization: 'Community Bamboo & Biochar Workshops', roleResponsibility: 'Turning sustainably thinned forest bamboo and prunings into modular pens & dry bedding', coordinationCadence: 'Monthly' },
      { organization: 'NTFP Beekeeper & Mushroom Guilds', roleResponsibility: 'Integrating stingless-bee honey and sawdust-manure mushroom houses beside forest dairies', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Protect Big Cats via Non-Lethal Kraals', description: 'Eliminate retaliatory predator poisoning by fortifying night corrals cleanly.' },
      { label: 'Never Let Cattle Browse Young Seedlings', description: 'Wait until timber sapling crowns clear 2.2 m or install sturdy bamboo trunk guards.' },
      { label: 'Use Living Fodder Fences on Park Borders', description: 'Plant thorny Erythrina/Gliricidia borders supplying fodder while halting park intrusion.' },
      { label: 'Manage Forest Shade Tick Ecology Proactively', description: 'Track shaded-forest tick vs. helminth dynamics without polluting forest streams with dips.' },
    ],
  },
  redd_carbon_cert_indigenous_blueprint: {
    hypothesisLabel: 'REDD+ & Methane-Reduced Carbon Bundling, Forest-Positive Eco-Certification, Women in Forest Fodder Co-Ops, Open Silvopastoral Extension Manuals, Indigenous Forest-Adapted Bali/Sumba Cattle, Silvopastoral vs. Deforestation Beef LCA, Youth Forest Rangers & Master Social Forestry Blueprint Hypothesis',
    sampleALabel: 'REDD+ × Low-CH4 Carbon Bundle / Forest-Positive Label / Bali & Sumba Forest Genetics / Deforestation-Free LCA / Master Blueprint',
    sampleBLabel: 'Net LCA -14.2 kgCO2e/kg Beef (Carbon Negative), Price Premium +28%, Women Leadership +45% & Blueprint Ready',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Global Change Biol. / Nat. Food' },
      { key: 'standard', label: 'Certification / Breed / LCA', type: 'text', placeholder: 'REDD+ / Forest-Positive / Bali' },
      { key: 'scope', label: 'Audit Scope', type: 'text', placeholder: '15-yr rotation / breed trial' },
      { key: 'impact', label: 'Climate & Equity Δ', type: 'text', placeholder: '-14 kgCO2e, +28% price' },
      { key: 'gap', label: 'Audit Bottleneck', type: 'text', placeholder: 'Leakage / MRV fees' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (REDD+ Carbon, Eco-Labels & Forest Breeds)',
      title: 'Landscape / Breed Cohort, Certified Ha/Head, Carbon Price & Program',
      addLabel: 'Add Landscape Bundle',
      columns: [
        { key: 'rdId', label: 'Landscape / Co-Op', type: 'text', placeholder: 'FOR-01', mono: true },
        { key: 'crtHa', label: 'Forest-Positive Area (ha)', type: 'number', placeholder: '1200', min: '1' },
        { key: 'prmPct', label: 'Forest-Positive Premium %', type: 'number', placeholder: '28', step: '1', min: '0', max: '100' },
        { key: 'wmnPct', label: 'Women & Youth Lead %', type: 'number', placeholder: '52', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Certification & Stewardship', type: 'select', options: ['REDD+ Forest Protection + Methane Bundle', 'Forest-Positive Beef & Dairy Eco-Label', 'Indigenous Bali/Sumba Forest Breed Trials', 'Youth Rangers, Open Manuals & Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Deforestation vs. Silvopastoral Beef LCA)',
      title: 'Deforestation Beef CO2e, Silvopastoral Beef CO2e, Net Carbon Offset & MRV Pass %',
      addLabel: 'Add LCA & Certification',
      columns: [
        { key: 'lcId', label: 'Audit / Cycle', type: 'text', placeholder: 'LCA-15Y', mono: true },
        { key: 'baseVal', label: 'Cleared-Pasture Beef (kgCO2e/kg)', type: 'number', placeholder: '62', step: '2', min: '1' },
        { key: 'endVal', label: 'Silvopastoral Beef (kgCO2e/kg)', type: 'number', placeholder: '8', step: '1', min: '-20' },
        { key: 'mrvPct', label: 'Biodiversity & REDD+ Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'revHa', label: 'Carbon + Beef Return ($/ha/y)', type: 'number', placeholder: '840', step: '20', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'crtHa', label: 'Forest-Positive Certified Area', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Beef Carbon Footprint Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'prmPct', label: 'Mean Forest-Positive Price Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'wmnPct', label: 'Women & Youth Governance Share', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Social Forestry Women & Youth Ranger Corps', roleResponsibility: 'Operating drone/GIS biodiversity monitoring and open-source silvopastoral training hubs', coordinationCadence: 'Monthly' },
      { organization: 'Indigenous Bali & Sumba Breed Keepers', roleResponsibility: 'Maintaining forest-hardy tick-resistant indigenous cattle without imported grain dependence', coordinationCadence: 'Quarterly' },
      { organization: 'REDD+ & Forest-Positive Certifiers', roleResponsibility: 'Bundling avoided deforestation carbon with enteric methane cuts cleanly for co-ops', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Guarantee Zero Forest Clearing for Pasture', description: 'Restrict grazing strictly to existing secondary forest understories and degraded buffers.' },
      { label: 'Seat Women Fodder Harvesters on Boards', description: 'Ensure women forest gatherers receive direct eco-label premiums and governance seats.' },
      { label: 'Open-Source All Forestry Extension Manuals', description: 'Release visual tree-grass spacing and pruning field guides freely under CC-BY.' },
      { label: 'Verify Leakage Across Neighboring Valleys', description: 'Audit landscape boundaries so livestock pressure never shifts onto neighboring primary woods.' },
    ],
  },
};

export function buildCluster65Config(spec: Cluster65ConfigSpec): ProjectInstrumentConfig {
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
