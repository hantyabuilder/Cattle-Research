import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster57Archetype =
  | 'biohydrogen_mfc_sofc_saf'
  | 'solar_biogas_microgrids_dc_ev'
  | 'thermal_scrubbers_chillers_dryers'
  | 'rural_utility_coops_safety_stoves'
  | 'policy_scada_tarrifs_netzero_blueprint';

export interface Cluster57ConfigSpec {
  slug: string;
  archetype: Cluster57Archetype;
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

const ARCHETYPES: Record<Cluster57Archetype, Tpl> = {
  biohydrogen_mfc_sofc_saf: {
    hypothesisLabel: 'Dark-Fermentation H2, Bio-CNG, MFCs, SOFCs, Hyacinth Co-Digestion, Biochar DIET, Bio-Methanol, SAF & Ultrasonic Hypothesis',
    sampleALabel: 'Bio-H2 / Bio-CNG / MFC / SOFC / Hyacinth / Biochar DIET / Bio-Methanol / Tallow SAF / Ultrasonic Pretreatment',
    sampleBLabel: 'H2/CH4 Purity %, COD/HRT Cut %, Energy Yield / Efficiency & Net Cost/Carbon Intensity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Technol.' },
      { key: 'pathway', label: 'Bio-Energy Tech', type: 'text', placeholder: 'Dark-H2 / SOFC / DIET / SAF' },
      { key: 'feedstock', label: 'Substrate', type: 'text', placeholder: 'Slurry / whey / tallow' },
      { key: 'yield', label: 'Yield / Eff.', type: 'text', placeholder: '+28% CH4, >58% SOFC' },
      { key: 'limit', label: 'Bottleneck', type: 'text', placeholder: 'H2S / fouling / capex' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Reactors & Substrates)',
      title: 'Reactor Batch, Substrate t/d or kW, Purity % & Pathway',
      addLabel: 'Add Reactor Run',
      columns: [
        { key: 'rxId', label: 'Reactor / Run', type: 'text', placeholder: 'BH2-01', mono: true },
        { key: 'feedT', label: 'Feedstock (t/d)', type: 'number', placeholder: '4.5', step: '0.5', min: '0.1' },
        { key: 'purPct', label: 'Gas / Fuel Purity %', type: 'number', placeholder: '96.5', step: '0.5', min: '0', max: '100' },
        { key: 'codCut', label: 'COD / HRT Cut %', type: 'number', placeholder: '74', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Process', type: 'select', options: ['Dark-H2 / MFC / Biochar DIET', 'Bio-CNG / Membrane Upgrading', 'SOFC / Bio-Methanol / Tallow SAF', 'Hyacinth Co-Digestion / Ultrasonic'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Conversion & Carbon Intensity)',
      title: 'Diesel/Fossil Baseline, Bio-Fuel CI/Cost, Efficiency % & Net Gain',
      addLabel: 'Add Output Assay',
      columns: [
        { key: 'oaId', label: 'Cycle / Lot', type: 'text', placeholder: 'LOT-04', mono: true },
        { key: 'baseVal', label: 'Fossil Baseline (CI/Cost)', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Bio-Fuel Output', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'effPct', label: 'Conversion Eff. %', type: 'number', placeholder: '68', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yr)', type: 'number', placeholder: '3.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'feedT', label: 'Manure & Waste Fed', unit: ' t/d', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'purPct', label: 'Mean Fuel / Gas Purity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fossil Carbon / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'effPct', label: 'Mean Energy Conversion', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biogas & Bio-Hydrogen Engineering Labs', roleResponsibility: 'Calibrating thermophilic H2 reactors, biochar DIET dosing, and membrane scrubbers', coordinationCadence: 'Monthly' },
      { organization: 'Feedlot & Dairy Plant Operators', roleResponsibility: 'Supplying steady screened manure, whey, and rendered tallow feedstocks cleanly', coordinationCadence: 'Weekly' },
      { organization: 'Rural Fleet & SAF Off-Takers', roleResponsibility: 'Qualifying ASTM bio-jet and Bio-CNG cylinders for rural haulage contracts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Prioritize Non-Food Waste Substrates', description: 'Convert slurry, whey, weed hyacinth, and waste tallow before edible crops.' },
      { label: 'Prevent Methane Slip at Upgraders', description: 'Keep tail-gas flares and leak sensors tight so climate gains stay intact.' },
      { label: 'Share Digestate Nutrients Locally', description: 'Return phosphorus and nitrogen bio-slurry back to neighboring forage fields.' },
      { label: 'Validate Operator Gas-Safety Training', description: 'Enforce strict H2/CH4 flame arrestor and pressure-relief maintenance.' },
    ],
  },
  solar_biogas_microgrids_dc_ev: {
    hypothesisLabel: 'Solar-Biogas Microgrids, Dual-Fuel Pumps, Floating PV, Ram Pumps, Solar Barns, Electric Fences, Loaders, Wind & DC Dairy Hypothesis',
    sampleALabel: '24/7 Microgrid / Dual-Fuel Pump / Floating PV / Ram Pump / Solar Barn / EV Loader / Wind / 48V DC / Hydro-Biogas',
    sampleBLabel: 'Diesel Displacement %, System Uptime 24/7 %, LCOE $/kWh & Battery/Conversion Savings',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Energy / Appl. Energy' },
      { key: 'arch', label: 'Hybrid System', type: 'text', placeholder: 'PV+Biogas / DC / Ram / Wind' },
      { key: 'capacity', label: 'Capacity', type: 'text', placeholder: '10–250 kW / 48V DC' },
      { key: 'saving', label: 'Diesel / Cost Δ', type: 'text', placeholder: '100% diesel cut, 99.6% up' },
      { key: 'gap', label: 'Challenge', type: 'text', placeholder: 'Night chill / cloud dips' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Microgrids & Off-Grid Hardware)',
      title: 'Site, Capacity kW, Uptime % & Clean Electrification Track',
      addLabel: 'Add Off-Grid Node',
      columns: [
        { key: 'mgId', label: 'Plant / Ranch', type: 'text', placeholder: 'MGR-01', mono: true },
        { key: 'kwCap', label: 'PV/Biogas/Wind (kW)', type: 'number', placeholder: '45', step: '5', min: '0.5' },
        { key: 'upPct', label: 'Uptime / Firmness %', type: 'number', placeholder: '99.4', step: '0.2', min: '0', max: '100' },
        { key: 'dCut', label: 'Diesel Displaced %', type: 'number', placeholder: '95', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Architecture', type: 'select', options: ['Solar–Biogas–LFP Milk Microgrid', 'Floating PV / Wind / Micro-Hydro', '48V DC Dairy / Pedal-Solar Choppers', 'Dual-Fuel / Ram Pump / EV Barn Loader'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Reliability & Economics)',
      title: 'Diesel Baseline Cost, Hybrid OpEx, Conversion Gain & Payback',
      addLabel: 'Add Dispatch Log',
      columns: [
        { key: 'dlId', label: 'Season / Mo', type: 'text', placeholder: 'MON-08', mono: true },
        { key: 'baseVal', label: 'Diesel Baseline ($/mo)', type: 'number', placeholder: '1850', step: '50', min: '1' },
        { key: 'endVal', label: 'Hybrid LCOE/OpEx ($)', type: 'number', placeholder: '420', step: '20', min: '0' },
        { key: 'effPct', label: 'DC / Dispatch Eff. %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yr)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kwCap', label: 'Installed Clean Capacity', unit: ' kW', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'upPct', label: 'Mean 24/7 Uptime', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Power Cost Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'dCut', label: 'Mean Diesel Displaced', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Cooperative Cold-Hub Operators', roleResponsibility: 'Scheduling daytime PV pasteurizing and night biogas milk-tank chilling cycles', coordinationCadence: 'Weekly' },
      { organization: 'Rural Solar & Biogas Microgrid Engineers', roleResponsibility: 'Sizing 48V DC milkers, floating lagoon racks, and LoRa fence telemetry', coordinationCadence: 'Monthly' },
      { organization: 'Highland & Coastal Ranchers', roleResponsibility: 'Operating fuel-free hydraulic ram troughs, wind bores, and electric loaders', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Design Repairable Open-Hardware Parts', description: 'Avoid locked proprietary inverters village technicians cannot service locally.' },
      { label: 'Prioritize Dairy Cooling Reliability', description: 'Protect cold-chain and vaccine freezers via dual battery + biogas redundancy.' },
      { label: 'Eliminate Diesel Exhaust in Closed Barns', description: 'Switch indoor skid-steers and chaff cutters to clean DC electric drive.' },
      { label: 'Dual-Use Existing Ponds Over Cropland', description: 'Float solar arrays over covered lagoons rather than paving fertile pasture.' },
    ],
  },
  thermal_scrubbers_chillers_dryers: {
    hypothesisLabel: 'Solar Parlor Sterilizers, H2S Biochar Scrubbers, Exhaust Chillers, Corn Dryers, PCM Ice Tanks, Bio-Coal & Digestate Dewatering Hypothesis',
    sampleALabel: 'Solar Sterilizer / H2S Scrubber / Waste-Heat Chiller / Corn Dryer / PCM Cold Tank / Highland Coil / Bio-Coal / Dewater',
    sampleBLabel: 'H2S <50 ppm / Aflatoxin Cut %, Volume/Battery Savings %, Thermal Efficiency & Milk 4°C Compliance',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sol. Energy / Energy' },
      { key: 'unit', label: 'Thermal / Scrub Unit', type: 'text', placeholder: 'PCM / H2S / Absorber / Dryer' },
      { key: 'metric', label: 'Operating Spec', type: 'text', placeholder: '85°C / <50 ppm / 4°C' },
      { key: 'gain', label: 'Performance Δ', type: 'text', placeholder: '-70% LiFePO4, -92% Afla' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Scaling / fouling' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Thermal & Scrubbing Hardware)',
      title: 'Unit Batch, Capacity L/hr or kg/hr, Target Compliance % & Track',
      addLabel: 'Add Thermal Unit',
      columns: [
        { key: 'thId', label: 'Unit / Co-Op', type: 'text', placeholder: 'THM-01', mono: true },
        { key: 'capHr', label: 'Throughput (L or kg/h)', type: 'number', placeholder: '320', step: '20', min: '1' },
        { key: 'tgtPct', label: 'Spec Compliance %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'savPct', label: 'Fossil / Batt. Cut %', type: 'number', placeholder: '82', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Subsystem', type: 'select', options: ['Solar Parlor Sterilizer / PCM Tank', 'Biochar H2S Scrubber / Bio-Coal', 'Exhaust Chiller / Digestate Evaporator', 'Biogas Corn Dryer / Greenhouse CO2'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Quality & Waste-Heat Yield)',
      title: 'Baseline Spoilage/H2S/Vol, Treated Level, Recovery % & Payback',
      addLabel: 'Add Thermal Audit',
      columns: [
        { key: 'taId', label: 'Test / Batch', type: 'text', placeholder: 'TST-03', mono: true },
        { key: 'baseVal', label: 'Baseline H2S/Loss/Vol', type: 'number', placeholder: '1800', step: '20', min: '1' },
        { key: 'endVal', label: 'Treated Level', type: 'number', placeholder: '45', step: '5', min: '0' },
        { key: 'recPct', label: 'Heat / Nutrient Rec. %', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'opSave', label: 'Annual Save ($/unit)', type: 'number', placeholder: '1650', step: '50', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capHr', label: 'Thermal Throughput Logged', unit: ' /h', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'tgtPct', label: 'Mean Spec Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'H2S / Spoilage / Vol. Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'opSave', label: 'Cumulative Annual Savings', unit: ' $', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Mini-Creamery & Chilling Operators', roleResponsibility: 'Validating PCM solar ice-bank holdover temperatures and 85°C hot-water wash cycles', coordinationCadence: 'Monthly' },
      { organization: 'Village Biochar & Dryer Fabricators', roleResponsibility: 'Assembling iron-sponge H2S cartridges, grain dryers, and digestate dewatering screws', coordinationCadence: 'Quarterly' },
      { organization: 'Agricultural Extension Nutritionists', roleResponsibility: 'Testing dried silage maize for <20 ppb aflatoxin and concentrated digestate NPK', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Replace Toxic Batteries with PCM Ice', description: 'Use safe salt-hydrate thermal storage where possible over short-lived lead acid.' },
      { label: 'Dispose Spent H2S Media Safely', description: 'Regenerate iron-biochar beds cleanly or bind sulfur safely into soil amendments.' },
      { label: 'Keep Pasteurization Controls Foolproof', description: 'Install simple PID temperature interlocks preventing scorched or under-heated milk.' },
      { label: 'Ensure Safe Bio-Coal Stove Emissions', description: 'Test carbonized manure briquettes rigorously for low indoor CO and PM2.5.' },
    ],
  },
  rural_utility_coops_safety_stoves: {
    hypothesisLabel: 'Village Utilities, EROEI Scale, Energy Poverty, Safety Valves, Co-Op Meters, Deforestation, Technician Guilds & Women’s Stoves Hypothesis',
    sampleALabel: 'Village Utility / LPG Swap / EROEI / Safety Grid / Wood Conservation / Balloon Bag / Tech Guild / Stove Ergonomics',
    sampleBLabel: 'MEPI/Wood/Incident Cut %, Grid Uptime 97%, Prepaid Payment % & Women Stove Adoption',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Energy Sustain. Dev.' },
      { key: 'socTech', label: 'Utility / Safety', type: 'text', placeholder: 'Prepaid / Valve / Guild' },
      { key: 'homes', label: 'Community Scale', type: 'text', placeholder: '40–800 homes' },
      { key: 'impact', label: 'Social / Forest Δ', type: 'text', placeholder: '-85% wood, 97% uptime' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Orphaned tanks' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Community Grids & Technicians)',
      title: 'Village Grid, Homes Served, Uptime/Safety % & Program Track',
      addLabel: 'Add Village Utility',
      columns: [
        { key: 'vuId', label: 'Village Grid', type: 'text', placeholder: 'VGU-01', mono: true },
        { key: 'homN', label: 'Households (#)', type: 'number', placeholder: '140', min: '1' },
        { key: 'upPct', label: 'Uptime / Safety %', type: 'number', placeholder: '97.5', step: '0.5', min: '0', max: '100' },
        { key: 'eroei', label: 'EROEI / Stove Adopt %', type: 'number', placeholder: '94', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Utility Model', type: 'select', options: ['Piped Village Biogas Co-Op Utility', 'Balloon Gas Bags / Women’s Stoves', 'Safety Valves / LEL Alarms / Inspections', 'Certified RE Tech Guild / Wood Shield'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Energy Poverty & Safety Impact)',
      title: 'Wood/LPG Baseline, Post-Grid Use, Payment/Adopt % & Cash Saved',
      addLabel: 'Add Household Audit',
      columns: [
        { key: 'haId', label: 'Survey Wave', type: 'text', placeholder: 'SW-02', mono: true },
        { key: 'baseVal', label: 'Baseline Wood/LPG ($/y)', type: 'number', placeholder: '480', step: '20', min: '1' },
        { key: 'endVal', label: 'Biogas Kitchen Cost ($)', type: 'number', placeholder: '65', step: '5', min: '0' },
        { key: 'payPct', label: 'Prepaid / Adoption %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'forHa', label: 'Forest Spared (ha)', type: 'number', placeholder: '38', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'homN', label: 'Households Connected', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'upPct', label: 'Mean Grid Safety & Uptime', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cooking Fuel Cost Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'forHa', label: 'Woodland Area Spared', unit: ' ha', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Women’s Cookstove Design Circles', roleResponsibility: 'Testing burner heat speed, flame adjustability, and waist-high kitchen layout', coordinationCadence: 'Monthly' },
      { organization: 'Village Energy Cooperative Boards', roleResponsibility: 'Managing prepaid smart biogas meters, maintenance funds, and technician salaries', coordinationCadence: 'Monthly' },
      { organization: 'Local Certified RE Technicians', roleResponsibility: 'Running <24-hr dome, valve, inverter, and LEL gas-leak alarm preventive checks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Compromise on Pipeline Safety', description: 'Require water traps, flame arrestors, and leak alarms on every piped home.' },
      { label: 'Include Landless Homes via Gas Bags', description: 'Extend affordable clean biogas beyond fixed pipe limits using safe TPU bags.' },
      { label: 'Embed Maintenance Reserves in Tariffs', description: 'Ring-fence small monthly fees so village digesters never sit broken.' },
      { label: 'Respect Women Cooks’ Ergonomic Needs', description: 'Design high-flame wok burners fitting daily family meal routines naturally.' },
    ],
  },
  policy_scada_tarrifs_netzero_blueprint: {
    hypothesisLabel: 'Grid Stabilization, Carbon Flaring vs. Use, Zero-Grid LCA, Open SCADA, Feedlot Payback, Vaccine Cold Power, FIT Tariffs & Net-Zero Master Hypothesis',
    sampleALabel: 'Grid Dispatch / Carbon Credits / Zero-Grid LCA / Open SCADA / Feedlot ROI / Vaccine Cold / FIT Policy / Retire 1000 Diesels / Master',
    sampleBLabel: 'Fossil/Black-Carbon Cut %, Clean Holdover 72h, FIT $/kWh & Feedlot IRR / Payback',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Energy Policy / J. Clean. Prod.' },
      { key: 'lever', label: 'Policy / SCADA / Master', type: 'text', placeholder: 'FIT / SCADA / LCA / Vaccine' },
      { key: 'scale', label: 'Deployment', type: 'text', placeholder: '10–1,000 dairy hubs' },
      { key: 'gain', label: 'System Δ', type: 'text', placeholder: '-45 kt CO2, 3.2y ROI' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Utility PPA delays' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Policies, SCADA & Cold Vaults)',
      title: 'Hubs Deployed, Exported/Saved MWh, Compliance % & Lever',
      addLabel: 'Add System Rollout',
      columns: [
        { key: 'syId', label: 'Cluster / Utility', type: 'text', placeholder: 'NET-01', mono: true },
        { key: 'hubN', label: 'Hubs / Cold Stores (#)', type: 'number', placeholder: '120', min: '1' },
        { key: 'mwhY', label: 'Clean Energy (MWh/y)', type: 'number', placeholder: '1450', step: '50', min: '0' },
        { key: 'okPct', label: 'Reliability / Open %', type: 'number', placeholder: '99', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'System Lever', type: 'select', options: ['Feed-In Tariffs / Grid Dispatch', 'Open SCADA / Carbon-Credit Stacking', 'Vaccine Backup Cold / Zero-Grid LCA', '1,000-Diesel Phaseout / Net-Zero Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Net-Zero Carbon & ROI)',
      title: 'Diesel Fleet CO2e, Net-Zero Estate CO2e, IRR % & Payback Years',
      addLabel: 'Add Portfolio Audit',
      columns: [
        { key: 'paId', label: 'Portfolio', type: 'text', placeholder: 'PRT-10', mono: true },
        { key: 'baseVal', label: 'Baseline Diesel (ktCO2)', type: 'number', placeholder: '45', step: '1', min: '0.1' },
        { key: 'endVal', label: 'Net-Zero Estate (ktCO2)', type: 'number', placeholder: '2.5', step: '0.5', min: '0' },
        { key: 'irrPct', label: 'Blended Project IRR %', type: 'number', placeholder: '24', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yr)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hubN', label: 'Clean Hubs Instrumented', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'mwhY', label: 'Annual Clean Power', unit: ' MWh', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fleet CO2e Displacement Δ' },
      { kind: 'avg', source: 'downstream', key: 'irrPct', label: 'Mean Retrofit IRR', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Grid Regulators & Rural Utilities', roleResponsibility: 'Enacting streamlined net-metering and dispatchable biogas feed-in tariffs cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Source SCADA & IoT Maintainers', roleResponsibility: 'Supporting free MQTT/Grafana plant monitoring across co-op energy boards', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Vaccine Cold-Chain Authorities', roleResponsibility: 'Standardizing 72-hr cyclone-resilient PV + eutectic backup stores district-wide', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Keep Monitoring Software Open Source', description: 'Avoid vendor telemetry lock-in stranding village energy cooperatives.' },
      { label: 'Back Up Life-Saving Vaccine Stocks', description: 'Pair clean solar power with passive ice storage for cyclone resilience.' },
      { label: 'Prefer Productive Biogas Over Bare Flaring', description: 'Channel methane into productive cooking, chilling, and power before burning.' },
      { label: 'Verify Net-Positive LCA Boundaries Honestly', description: 'Account for embodied panels, batteries, and fugitive slips conservatively.' },
    ],
  },
};

export function buildCluster57Config(spec: Cluster57ConfigSpec): ProjectInstrumentConfig {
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
