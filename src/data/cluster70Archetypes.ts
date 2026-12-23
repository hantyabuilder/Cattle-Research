import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster70Archetype =
  | 'bsf_insects_bioconversion_frass_feed'
  | 'dung_beetles_earthworms_pasture_soil_fauna'
  | 'biological_botanical_fly_tick_ipm'
  | 'vectors_calf_netting_vaccines_resistance'
  | 'pollinators_agroforestry_apiculture_blueprint';

export interface Cluster70ConfigSpec {
  slug: string;
  archetype: Cluster70Archetype;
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

const ARCHETYPES: Record<Cluster70Archetype, Tpl> = {
  bsf_insects_bioconversion_frass_feed: {
    hypothesisLabel: 'BSF Larvae Cattle Manure Bioconversion, Zero-Waste Manure-to-BSF-Fish-Frass Loops, Heavy-Metal & Pathogen Safety of BSF on Fresh vs. Pre-Composted Dung, BSF Pupal Chitin Bio-Pesticides, Village BSF Micro-Enterprises, Open-Source Self-Harvesting BSF Blueprints, Silkworm/Cricket Calf Protein, BSF Gut Pathogen Destruction, BSF Frass Forage Yield, Consumer Acceptance of Insect-Circular Foods & Modular Containerized Peri-Urban BSF Hypothesis',
    sampleALabel: 'BSF Cattle Manure Reactor / Zero-Waste Manure-BSF-Frass Loop / Self-Harvesting BSF CAD / Containerized BSF / Silkworm Calf Protein',
    sampleBLabel: 'Manure Waste Volume -65%, Larval Protein 42%, E. coli/Salmonella -4.1 log, Frass Forage +28% & Payback <=1.6 yr',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Waste Manag. / J. Insects Food Feed' },
      { key: 'substrate', label: 'Insect / Co-Substrate', type: 'text', placeholder: 'BSF + dung / Silk / Frass / Chitin' },
      { key: 'bcr', label: 'Bioconversion & Protein', type: 'text', placeholder: '14–18% BCR, 42% CP' },
      { key: 'safety', label: 'Pathogen & Crop Δ', type: 'text', placeholder: '-4.1 log E.coli, +28% grass' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'High dung lignin / moisture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Village & Containerized BSF Bioconversion Hubs)',
      title: 'Insectary / Co-Op, Wet Manure Fed, Waste Reduction %, Larval CP % & Track',
      addLabel: 'Add BSF Bioconversion Hub',
      columns: [
        { key: 'bsId', label: 'Insectary / Rack', type: 'text', placeholder: 'BSF-01', mono: true },
        { key: 'manKg', label: 'Manure Processed (kg/wk)', type: 'number', placeholder: '1800', step: '100', min: '20' },
        { key: 'redPct', label: 'Wet Manure Volume Cut %', type: 'number', placeholder: '64', step: '2', min: '10', max: '95' },
        { key: 'cpPct', label: 'Dry Larvae / Meal Protein %', type: 'number', placeholder: '42', step: '1', min: '20', max: '70' },
        { key: 'kind', label: 'Circular Insect Stream', type: 'select', options: ['BSF Manure-to-Feed-and-Frass Loops', 'Pre-Compost Heavy-Metal & Pathogen Safety', 'Open CAD Self-Harvesting & Container BSF', 'Chitin Bio-Pesticides & Silkworm Calf Meal'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pathogen Suppression, Frass Crop Lift & Margins)',
      title: 'Raw Dung Pathogens/Feed Cost, BSF/Frass Rate, Forage Gain % & Enterprise Profit ($)',
      addLabel: 'Add Bioconversion Audit',
      columns: [
        { key: 'baId', label: 'Batch / Month', type: 'text', placeholder: 'BAT-M3', mono: true },
        { key: 'baseVal', label: 'Fishmeal Cost / E. coli Baseline', type: 'number', placeholder: '100', step: '5', min: '1' },
        { key: 'endVal', label: 'BSF Local Feed / Treated Load', type: 'number', placeholder: '34', step: '2', min: '0' },
        { key: 'frsUp', label: 'Frass Forage Grass Yield (+%)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'prfMo', label: 'Village Insectary Net ($/mo)', type: 'number', placeholder: '680', step: '20', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'manKg', label: 'Weekly Manure Bioconverted', unit: ' kg', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'redPct', label: 'Mean Waste Volume Reduction', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pathogen Load & Fishmeal Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'frsUp', label: 'Mean BSF Frass Forage Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village BSF Insectary Micro-Enterprises', roleResponsibility: 'Operating self-harvesting racks co-located beside co-op barns & vegetable markets', coordinationCadence: 'Weekly' },
      { organization: 'Aquaculture, Poultry & Calf Feed Mixers', roleResponsibility: 'Formulating tested BSF larvae and silkworm-pupa meal replacing imported ocean fishmeal', coordinationCadence: 'Monthly' },
      { organization: 'Heavy-Metal & Microbiology Safety Labs', roleResponsibility: 'Assaying BSF pre-pupae for Cd/Pb, mycotoxins, & Salmonella clearance before feed sale', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Screen Manure Substrates Against Heavy Metals', description: 'Keep industrial sludge and copper-footbath dung strictly out of BSF feed trays.' },
      { label: 'Release Self-Harvesting BSF CAD Files Openly', description: 'Share simple sloping-ramp bin blueprints free so rural women launch insectaries cheaply.' },
      { label: 'Sanitize Frass Before Leafy Vegetable Application', description: 'Cure BSF frass 14 days cleanly before spreading onto edible forage or gardens.' },
      { label: 'Communicate Circular Safety Transparently', description: 'Label insect-fed poultry and fish clearly while demonstrating >4-log pathogen destruction.' },
    ],
  },
  dung_beetles_earthworms_pasture_soil_fauna: {
    hypothesisLabel: 'Dung Beetle (Scarabaeidae) Burial Cutting Pasture Flies, Ivermectin Residues Decimating Dung Beetles, Dung Beetle Nutrient & Soil Aeration Value, Pasture Burning vs. Rotational Grazing Soil Arthropods, Dung Beetle × Earthworm Carbon Sequestration Synergy & Holistic Arthropod Ecosystem Health Metrics Hypothesis',
    sampleALabel: 'Scarabaeidae Dung-Beetle Burial / Non-Ivermectin Pasture / Beetle × Earthworm SOC Synergy / Arthropod Soil Index',
    sampleBLabel: 'Manure Pats Buried <48 hr, Horn-Fly Emergence -88%, Water Infiltration +45% & SOC Gain +1.4 tC/ha/yr',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Entomol. / Agric. Ecosyst.' },
      { key: 'fauna', label: 'Soil Fauna / Threat', type: 'text', placeholder: 'Onthophagus / Earthworms / Ivermectin' },
      { key: 'burial', label: 'Burial & Survival Rate', type: 'text', placeholder: '<48h pat burial, 88% fly cut' },
      { key: 'soil', label: 'SOC & Aeration Δ', type: 'text', placeholder: '+45% infilt, +1.4 tC/ha' },
      { key: 'gap', label: 'Threat', type: 'text', placeholder: 'Routine ivermectin pours' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dung Beetle Richness, Pat Burial & Earthworms)',
      title: 'Pasture / Plot, Beetle Richness (#), 48-Hr Pat Burial %, Non-Toxic % & Focus',
      addLabel: 'Add Pasture Fauna Audit',
      columns: [
        { key: 'dbId', label: 'Ranch / Transect', type: 'text', placeholder: 'DNG-01', mono: true },
        { key: 'sppN', label: 'Dung Beetle & Fauna Taxa (#)', type: 'number', placeholder: '18', min: '1' },
        { key: 'burPct', label: '48-Hr Manure Pat Burial %', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
        { key: 'ivmFree', label: 'Ivermectin-Free Herd Share %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'kind', label: 'Fauna Stewardship Focus', type: 'select', options: ['Dung Beetle Pat Burial & Pasture Fly Control', 'Eliminating Ivermectin Beetle Toxicity', 'Dung Beetle × Earthworm Carbon Sequestration', 'No-Burn Rotational Arthropod Biodiversity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fly Suppression, Infiltration & Soil Value)',
      title: 'Ivermectin/Burned Fly Count, Beetle-Healthy Fly Count, Infiltration Lift % & Ranch Value ($/ha)',
      addLabel: 'Add Ecosystem Valuation',
      columns: [
        { key: 'evId', label: 'Paddock / Season', type: 'text', placeholder: 'PAD-S2', mono: true },
        { key: 'baseVal', label: 'Fly Emergence / Pat (#)', type: 'number', placeholder: '165', step: '5', min: '1' },
        { key: 'endVal', label: 'Beetle-Buried Pat Flies (#)', type: 'number', placeholder: '19', step: '2', min: '0' },
        { key: 'infUp', label: 'Soil Rain Infiltration (+%)', type: 'number', placeholder: '45', step: '2', min: '0' },
        { key: 'valHa', label: 'Ecosystem Service Value ($/ha/y)', type: 'number', placeholder: '88', step: '4', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'burPct', label: 'Mean 48-Hr Manure Pat Burial', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pasture Pest Fly Emergence Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'infUp', label: 'Mean Rain Infiltration Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'ivmFree', label: 'Ivermectin-Free Fauna Safe', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Pasture Entomologists & Soil Ecologists', roleResponsibility: 'Monitoring Scarabaeidae pitfall traps, 48-hr pat burial speeds, and earthworm biomass', coordinationCadence: 'Quarterly' },
      { organization: 'Selective Deworming Vet Advisors', roleResponsibility: 'Replacing blanket ivermectin pour-ons with targeted FEC-guided moxidectin/botanicals', coordinationCadence: 'Monthly' },
      { organization: 'Rotational Ranchers & Savanna Stewards', roleResponsibility: 'Ending annual pasture fires so surface litter and tunnel-nesting beetles thrive', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Protect Dung Beetles from Routine Avermectins', description: 'Use targeted fecal-egg-count worming rather than toxic blanket pasture pour-ons.' },
      { label: 'Halt Pasture Burning to Spare Soil Arthropods', description: 'Manage rank dry grass via high-density cattle trampling instead of scorching soil life.' },
      { label: 'Educate Keepers on Beneficial Pasture Insects', description: 'Provide laminated pocket guides showing farmers why dung beetles are allies, not pests.' },
      { label: 'Count Arthropod Indices in Ranch Health Audits', description: 'Include beetle species richness alongside grass cover when certifying regenerative farms.' },
    ],
  },
  biological_botanical_fly_tick_ipm: {
    hypothesisLabel: 'Chemical-Free Barn Stable-Fly IPM, Botanical Neem/Citronella/Lemongrass Repellents, Recycled Solar LED Fly Suction Traps, Entomopathogenic Fungi (Metarhizium/Beauveria) Tick Control, Predatory Spalangia Wasps Against Houseflies, Cattle-Following Free-Range Chickens/Ducks, Automated Cow-Triggered Mist Archways, 7-Day Housefly Sanitary Removal, Slow-Release Essential-Oil Ear Tags, Biochar Compost Suppressing Fly Larvae, Herbal Village Acaricides, Diatomaceous Earth Dusting Bags, Mechanical Manure Drying/Turning & Ultrasonic/Visual Bird-Bunker Deterrents Hypothesis',
    sampleALabel: 'Barn Fly IPM & 7-Day Scrape / Metarhizium Tick Bio-Control / Solar LED Suction Fly Trap / Spalangia Wasps / Essential-Oil Ear Tags / Biochar Fly-Free Compost',
    sampleBLabel: 'Barn Stable Flies -84%, Tick Attachment -76%, Synthetic Insecticides 0% & Milk Loss from Fly Irritation Prevented',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vet. Parasitol. / BioControl' },
      { key: 'agent', label: 'IPM / Bio-Control Tool', type: 'text', placeholder: 'Metarhizium / Spalangia / Neem / LED' },
      { key: 'target', label: 'Target Pest', type: 'text', placeholder: 'Stomoxys / Rhipicephalus / Musca' },
      { key: 'control', label: 'Pest Reduction Δ', type: 'text', placeholder: '-84% flies, -76% ticks' },
      { key: 'gap', label: 'Persistence Limit', type: 'text', placeholder: 'UV degradation / rain wash' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Bio-Pesticides, Traps, Wasps & Sanitary Schedules)',
      title: 'Barn / Herd, Treated Cows/Traps, Pest Knockdown %, Chemical Cut % & IPM Method',
      addLabel: 'Add IPM Protocol',
      columns: [
        { key: 'ipId', label: 'Barn / Trial', type: 'text', placeholder: 'IPM-01', mono: true },
        { key: 'hdN', label: 'Protected Cattle / Traps (#)', type: 'number', placeholder: '140', min: '1' },
        { key: 'kncPct', label: 'Tick / Fly Knockdown %', type: 'number', placeholder: '82', step: '2', min: '0', max: '100' },
        { key: 'chmCut', label: 'Synthetic Spray Eliminated %', type: 'number', placeholder: '95', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Non-Toxic IPM Pillar', type: 'select', options: ['Metarhizium Fungi & Herbal Tick Washes', 'Solar LED Traps, Mist Arch & Oil Ear Tags', '7-Day Manure Scrape, Biochar & Spalangia Wasps', 'Poultry-Follow Grazing & Diatomaceous Bags'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pest Thresholds, Grazing Comfort & Milk Yield)',
      title: 'Untreated Flies/Ticks, IPM Barn Count, Grazing/Milk Gain % & Pyrethroid Avoided',
      addLabel: 'Add IPM Field Audit',
      columns: [
        { key: 'faId', label: 'Season / Herd', type: 'text', placeholder: 'WET-Q2', mono: true },
        { key: 'baseVal', label: 'Untreated Flies/Leg or Ticks/Side', type: 'number', placeholder: '88', step: '2', min: '1' },
        { key: 'endVal', label: 'IPM Managed Count', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'mlkUp', label: 'Milk / ADG Saved vs Irritation (+%)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'appAcc', label: 'Sticky-Trap AI Alert Match %', type: 'number', placeholder: '94', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Cattle Under Chemical-Free IPM', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Barn Fly & Tick Burden Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'chmCut', label: 'Mean Synthetic Insecticide Reduction', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'mlkUp', label: 'Mean Milk Yield Protected', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biocontrol Insectaries & Mycopesticide Co-Ops', roleResponsibility: 'Culturing local Metarhizium fungal spores and releasing Spalangia pupal parasitoid wasps', coordinationCadence: 'Monthly' },
      { organization: 'Village Botanical Formulators', roleResponsibility: 'Blending neem, citronella, & diatomaceous dusting bags cleanly without toxic solvents', coordinationCadence: 'Monthly' },
      { organization: 'Barn Sanitation & Sticky-Trap Monitors', roleResponsibility: 'Running 7-day fly-cycle manure scrapes and phone sticky-trap photo threshold counts', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Eliminate Organophosphate & Pyrethroid Sprays', description: 'Protect rural milk consumers, farm workers, and native bees from neurotoxic dips.' },
      { label: 'Break the 7-Day Housefly Life Cycle Mechanically', description: 'Scrape calf bedding, dry manure, and amend compost with biochar before spraying anything.' },
      { label: 'Verify Fungal Biocontrol Safety for Pollinators', description: 'Apply Metarhizium strictly onto cattle hides or barn floors away from flowering strips.' },
      { label: 'Combine Multiple Mild Controls Instead of One Poison', description: 'Stack birds, wasps, botanicals, and traps so ticks never evolve single-agent resistance.' },
    ],
  },
  vectors_calf_netting_vaccines_resistance: {
    hypothesisLabel: 'Tick-Borne Babesia/Theileria Grazing Regimes, Rotational Tick-Starvation Spelling, Bos indicus Genetic Tick Resistance, Insect-Netted Calf Hutches Stopping LSD/Bluetongue, Sticky-Trap AI Threshold Apps, Culicoides Midge Vector Competence, Screwworm/Myiasis Hide Protection, Synchronized Village Tick Campaigns, Climate-Driven Vector Altitude Shifts, Anti-Tick Vaccine Immunity, Synthetic Pyrethroid Resistance Monitoring & Master IPM Blueprint Hypothesis',
    sampleALabel: 'Rotational Tick-Starve Spelling / Netted Calf Hutch (LSD) / Synchronized Village Tick Wash / Anti-Tick Vaccine / Acaricide Resistance Bioassay',
    sampleBLabel: 'LSD Vector Bites -94%, Babesia Cases -81%, Hide Grade-A +42% & Acaricide Resistance Slowed Cleanly',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ticks Tick-Borne Dis. / Prev. Vet.' },
      { key: 'vector', label: 'Vector / Biosecurity', type: 'text', placeholder: 'Tick spell / LSD net / Vaccine / Sync' },
      { key: 'pathogen', label: 'Target Disease', type: 'text', placeholder: 'Babesia / LSD / Culicoides / Myiasis' },
      { key: 'effect', label: 'Outbreak & Resistance Δ', type: 'text', placeholder: '-94% LSD bites, -81% Babesia' },
      { key: 'gap', label: 'Failure Mode', type: 'text', placeholder: 'Neighbor re-infestation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Vector Netting, Tick Spelling & Resistance Labs)',
      title: 'Village / Belt, Protected Herds, Vector/Outbreak Cut % & Defense Mode',
      addLabel: 'Add Vector Defense',
      columns: [
        { key: 'vcId', label: 'Belt / Village', type: 'text', placeholder: 'VCT-01', mono: true },
        { key: 'cowN', label: 'Protected Cattle (#)', type: 'number', placeholder: '650', min: '1' },
        { key: 'cutPct', label: 'Vector Bite / Larvae Cut %', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
        { key: 'resPct', label: 'Tick Vaccine / Indicus Guard %', type: 'number', placeholder: '84', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Epidemiological Shield', type: 'select', options: ['Insect-Netted Barns & Midges (LSD/Bluetongue)', '45-Day Tick-Starving Pasture & Sync Campaigns', 'Native Bos indicus & Anti-Tick Vaccines', 'Myiasis Hide Guard & Pyrethroid Resistance'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Vector Disease Drop, Hide Grade & Altitude Watch)',
      title: 'Baseline Vector Cases, Shielded Cases, Hide Value Lift % & Climate Elevation Watch',
      addLabel: 'Add Vector Surveillance',
      columns: [
        { key: 'vsId', label: 'District / Year', type: 'text', placeholder: 'ALT-26', mono: true },
        { key: 'baseVal', label: 'Baseline LSD / Babesia Cases (#)', type: 'number', placeholder: '64', step: '2', min: '1' },
        { key: 'endVal', label: 'Protected Zone Cases (#)', type: 'number', placeholder: '5', step: '1', min: '0' },
        { key: 'hidUp', label: 'Grade-A Leather Hide Value (+%)', type: 'number', placeholder: '42', step: '2', min: '0' },
        { key: 'altM', label: 'Warming Vector Ceiling (m asl)', type: 'number', placeholder: '1850', step: '50', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cattle Under Vector Shielding', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Vector-Borne Disease Drop Δ' },
      { kind: 'avg', source: 'upstream', key: 'cutPct', label: 'Mean Vector & Larval Starvation Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'hidUp', label: 'Mean Screwworm-Free Hide Value Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Synchronized Tick-Campaign Teams', roleResponsibility: 'Coordinating village-wide herbal tick treatments & 45-day pasture spells simultaneously', coordinationCadence: 'Monthly' },
      { organization: 'Vector-Competence & Acaricide Bioassay Labs', roleResponsibility: 'Running Larval Packet Tests for pyrethroid resistance and mapping highland warming ticks', coordinationCadence: 'Quarterly' },
      { organization: 'Netted Zero-Grazing Barn Builders', roleResponsibility: 'Fitting affordable 40-mesh insect curtains around calf hutches & LSD-endemic dairy stalls', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Synchronize Whole Villages Against Ticks', description: 'Treat communal boundaries together so clean farms are not re-infested next week.' },
      { label: 'Preserve Native Bos indicus Tick Immunity', description: 'Keep local Zebu/Bali tick-resistance genes inside crossbreeding rather than losing hardiness.' },
      { label: 'Screen Highland Cattle Early as Tropics Warm', description: 'Monitor 1,500+ m mountain pastures proactively as warming carries Babesia vectors uphill.' },
      { label: 'Stop Using Failing Resistance-Locked Pyrethroids', description: 'Test ticks before buying chemical dips wasting scarce smallholder money on resistant strains.' },
    ],
  },
  pollinators_agroforestry_apiculture_blueprint: {
    hypothesisLabel: 'Flowering-Legume Silvopastoral Pollinator Gains, Bat & Insectivorous Bird Houses Around Pastures, Silvopastoral Shade Hosting Pest Predators, Educational Beneficial-Insect Field Guides & Integrated Agroforestry–Apiculture–Cattle Systems Hypothesis',
    sampleALabel: 'Flowering Legume Pollinator Strips / Bat & Bird Predator Boxes / Agroforestry-Apiculture-Cattle / Beneficial Insect Guide',
    sampleBLabel: 'Wild Bee Abundance +58%, Pasture Armyworm Drops -72%, Stingless Honey +$640/farm/yr & Neighbor Fruit +24%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Ecosyst. / J. Appl. Ecol.' },
      { key: 'ecology', label: 'Habitat / Apiculture', type: 'text', placeholder: 'Legume bloom / Bat box / Apiculture' },
      { key: 'guild', label: 'Beneficial Guild', type: 'text', placeholder: 'Bees / Bats / Syrphids / Wasps' },
      { key: 'service', label: 'Pollination & Pest Δ', type: 'text', placeholder: '+58% bees, -72% armyworm' },
      { key: 'gap', label: 'Management Risk', type: 'text', placeholder: 'Neighbor drift sprays' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pollinator Blooms, Bat Houses & Apiculture)',
      title: 'Landscape / Ranch, Hives/Boxes Active, Pollinator/Predator Lift % & Integration',
      addLabel: 'Add Beneficial Habitat',
      columns: [
        { key: 'bhId', label: 'Ranch / Corridor', type: 'text', placeholder: 'POL-01', mono: true },
        { key: 'hivN', label: 'Bee Hives & Bat/Bird Boxes (#)', type: 'number', placeholder: '48', min: '1' },
        { key: 'beeUp', label: 'Wild Pollinator & Predator Gain %', type: 'number', placeholder: '58', step: '2', min: '0' },
        { key: 'hnyUsd', label: 'Annual Honey & Pollination ($/farm)', type: 'number', placeholder: '640', step: '20', min: '0' },
        { key: 'kind', label: 'Agro-Ecological Synergy', type: 'select', options: ['Flowering Legume Pastures & Wild Bees', 'Bat & Insectivorous Bird Predator Boxes', 'Agroforestry–Apiculture–Cattle Co-Income', 'Beneficial Insect Guides & Master IPM'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Forage Pest Drop & Neighbor Crop Pollination)',
      title: 'Pesticide-Bare Pest Attacks, Bio-Habitat Pest Rate, Neighbor Crop Yield Lift % & Guide Reach',
      addLabel: 'Add Ecosystem Audit',
      columns: [
        { key: 'eaId', label: 'Valley / Season', type: 'text', placeholder: 'VLY-S1', mono: true },
        { key: 'baseVal', label: 'Bare Pasture Moth / Pest Loss %', type: 'number', placeholder: '28', step: '1', min: '1' },
        { key: 'endVal', label: 'Bat-Bird-Wasp Pasture Loss %', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'crpUp', label: 'Orchard & Coffee Pollination (+%)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'gdeN', label: 'Farmers Using Field Guides (#)', type: 'number', placeholder: '320', step: '20', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hivN', label: 'Active Bee Hives & Predator Boxes', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'beeUp', label: 'Mean Pollinator & Predator Lift', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pasture & Crop Pest Damage Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'crpUp', label: 'Mean Neighbor Orchard Pollination', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Silvopastoral Apiculture & Bee Co-Ops', roleResponsibility: 'Siting stingless Trigona and Apis cerana hives safely along flowering Gliricidia hedges', coordinationCadence: 'Monthly' },
      { organization: 'Ornithology & Chiroptera Conservationists', roleResponsibility: 'Building wooden barn-owl, swallow, and insectivorous-bat roost boxes over pastures', coordinationCadence: 'Quarterly' },
      { organization: 'Visual Farmer Field-Guide Illustrators', roleResponsibility: 'Publishing water-resistant pocket cards separating friendly wasps/beetles from cattle pests', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Stop Fogging Insecticides Near Flowering Hedges', description: 'Protect bees, syrphid flies, and bats across silvopastoral corridors from drift.' },
      { label: 'Design Bat & Bird Boxes Safely Away from Roof Leaks', description: 'Install roost houses on perimeter shade posts supporting natural evening midge eating.' },
      { label: 'Stagger Legume Strip Mowing for Continuous Blooms', description: 'Leave alternating 20% flowering strips uncut so pollinators always find nectar.' },
      { label: 'Share Visual Insect Pocket Guides Free Locally', description: 'Help farmers recognize natural allies before reaching for chemical sprayers.' },
    ],
  },
};

export function buildCluster70Config(spec: Cluster70ConfigSpec): ProjectInstrumentConfig {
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
