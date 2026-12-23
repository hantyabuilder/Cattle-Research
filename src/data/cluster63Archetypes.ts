import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster63Archetype =
  | 'wetlands_abr_zeolite_biochar_filters'
  | 'struvite_algae_duckweed_fertigation'
  | 'urine_trenches_roof_gutters_zero_liquid'
  | 'water_testing_sensors_amr_pathogens'
  | 'pes_clean_water_audits_stewardship_blueprint';

export interface Cluster63ConfigSpec {
  slug: string;
  archetype: Cluster63Archetype;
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

const ARCHETYPES: Record<Cluster63Archetype, Tpl> = {
  wetlands_abr_zeolite_biochar_filters: {
    hypothesisLabel: 'Vetiver-Typha Wetlands, HDPE Pond Liners, Riparian Buffers, Biochar-Sand Filters, ABR Reactors, Solar Electrocoagulation, Floating Islands, Zeolite Beds, Whey Bioremediation & Bamboo Buffers Hypothesis',
    sampleALabel: 'Vetiver Wetland / HDPE Liner / Riparian Buffer / Biochar Filter / ABR Reactor / Electrocoag / Floating Island / Zeolite / Whey AD',
    sampleBLabel: 'BOD/COD/Nitrate Cut 88–96%, River Effluent <25 mg/L, Pathogen -3 log & Riparian Bamboo Poles',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Water Res. / Ecol. Eng.' },
      { key: 'system', label: 'Treatment Unit', type: 'text', placeholder: 'Vetiver / ABR / Zeolite / EC' },
      { key: 'load', label: 'Hydraulic Spec', type: 'text', placeholder: '24h HRT / 12m buffer / 5 m3/d' },
      { key: 'removal', label: 'BOD / N / P Cut', type: 'text', placeholder: '-94% BOD, -91% NH4' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Clogging / monsoon surge' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Wetlands, ABR & Bio-Filter Units)',
      title: 'Site / Unit, Treated Flow m3/d, BOD/COD Cut % & Filter Track',
      addLabel: 'Add Treatment System',
      columns: [
        { key: 'wtId', label: 'Barn / Wetland', type: 'text', placeholder: 'WET-01', mono: true },
        { key: 'flwM3', label: 'Flow Treated (m3/d)', type: 'number', placeholder: '18', step: '2', min: '0.5' },
        { key: 'bodCut', label: 'BOD / Turb. Cut %', type: 'number', placeholder: '93', step: '1', min: '0', max: '100' },
        { key: 'ntCut', label: 'N / Nitrate Cut %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Unit Type', type: 'select', options: ['Vetiver-Typha & Floating Pond Wetlands', 'ABR Reactors & Whey Bioremediation', 'Biochar-Sand & Zeolite NH4 Filters', 'HDPE Liners / Solar Electrocoag / Buffers'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Discharge Quality & Aquifer Safety)',
      title: 'Raw Barn BOD/NO3, Treated Discharge mg/L, Safe Well % & Cost $/m2',
      addLabel: 'Add Water Assay',
      columns: [
        { key: 'waId', label: 'Outflow / Well', type: 'text', placeholder: 'OUT-04', mono: true },
        { key: 'baseVal', label: 'Raw Effluent (mg/L)', type: 'number', placeholder: '1450', step: '50', min: '1' },
        { key: 'endVal', label: 'Treated Outflow (mg/L)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'safPct', label: 'River / Well Pass %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'capM2', label: 'Unit Cost ($/m2)', type: 'number', placeholder: '58', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'flwM3', label: 'Wastewater Polished Daily', unit: ' m3/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bodCut', label: 'Mean BOD & Turbidity Cut', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Effluent Load Reduction Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Clean-Water Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Co-Op Wetland & ABR Masons', roleResponsibility: 'Building horizontal Typha beds, bamboo pond islands, and 5-chamber ABR tanks', coordinationCadence: 'Monthly' },
      { organization: 'Village Abattoir & Creamery Managers', roleResponsibility: 'Operating 25-min solar blood electrocoagulation and cheese-whey digesters', coordinationCadence: 'Weekly' },
      { organization: 'Watershed Buffer & Well Monitors', roleResponsibility: 'Auditing riparian Napier/bamboo belts and testing piezometer nitrates monthly', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Line Manure Ponds Over Sandy Aquifers', description: 'Require HDPE or compacted clay liners protecting rural drinking wells from nitrate.' },
      { label: 'Keep Riparian Creeks Fenced & Vegetated', description: 'Plant productive Napier and bamboo buffers filtering storm runoff cleanly.' },
      { label: 'Reuse Saturated Biochar & Zeolite in Soil', description: 'Turn N-loaded filter media back into slow-release pasture amendments.' },
      { label: 'Avoid Electric Pumps Villages Cannot Fix', description: 'Favor gravity-fed reed beds and passive inclined screens over complex WWTPs.' },
    ],
  },
  struvite_algae_duckweed_fertigation: {
    hypothesisLabel: 'Struvite P-Reactors, Microalgae Protein, Bio-Slurry Fertigation, Duckweed Lagoons, Soil Salinity/SAR Caps, Liquid Bio-Fertilizer Sales, Aquaponics Loops, Soil P-Saturation & Mobile Slurry Tankers Hypothesis',
    sampleALabel: 'Struvite Reactor / Microalgae Feed / EC Fertigation / Duckweed Pond / Slurry SAR / Bio-Fert Sales / Aquaponics / P-Cap / Tankers',
    sampleBLabel: 'Phosphorus Recovery 89%, Feed Protein 38–52%, Soil EC <2.0 & Rice Urea -50%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Technol. / Sci. Total' },
      { key: 'recovery', label: 'Nutrient / Biomass', type: 'text', placeholder: 'Struvite / Lemna / Algae / Tanker' },
      { key: 'yield', label: 'Output Quality', type: 'text', placeholder: '89% P / 52% CP / +14% rice' },
      { key: 'limit', label: 'Safe Soil Cap', type: 'text', placeholder: 'EC <2.0 dS/m, PSI <20%' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Tanker haul / Mg cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nutrient Recovery & Bio-Fertilizer Loops)',
      title: 'Facility / Co-Op, Liquid/Dry Volume, P/N Recovery % & Valorization Track',
      addLabel: 'Add Recovery Unit',
      columns: [
        { key: 'nrId', label: 'Reactor / Pond', type: 'text', placeholder: 'REC-01', mono: true },
        { key: 'volT', label: 'Slurry / Biomass (m3 or t)', type: 'number', placeholder: '65', step: '5', min: '0.5' },
        { key: 'recPct', label: 'P / N Recovery %', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
        { key: 'cpPct', label: 'Algae / Lemna CP %', type: 'number', placeholder: '42', step: '1', min: '0', max: '70' },
        { key: 'kind', label: 'Loop Type', type: 'select', options: ['Struvite P-Reactors & Soil PSI Export', 'Chlorella / Duckweed High-Protein Ponds', 'EC-Metered Bio-Slurry Fertigation & SAR', 'Aquaponics Loops & Mobile Rice Tankers'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Eutrophication Cut & Fertilizer Revenue)',
      title: 'Lost Nutrient P/Urea, Recovered Output, Safe Soil EC Pass % & Farm Revenue',
      addLabel: 'Add Nutrient Audit',
      columns: [
        { key: 'naId', label: 'Season / Lot', type: 'text', placeholder: 'PADDY-1', mono: true },
        { key: 'baseVal', label: 'Chemical Urea/P Spend ($/ha)', type: 'number', placeholder: '280', step: '10', min: '1' },
        { key: 'endVal', label: 'Bio-Slurry Residual Cost', type: 'number', placeholder: '68', step: '5', min: '0' },
        { key: 'ecOk', label: 'Soil EC <2 & PSI Safe %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'revUsd', label: 'Net Bio-NPK / Fish ($/m)', type: 'number', placeholder: '1450', step: '50', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volT', label: 'Slurry & Algae Processed', unit: ' t/m3', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'recPct', label: 'Mean N & P Recovery', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Chemical NPK Spend Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'revUsd', label: 'Bio-Fertilizer & Feed Value', unit: ' $', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Mobile Bio-Slurry Tanker Co-Ops', roleResponsibility: 'Hauling nutrient-rich dairy slurry out to surrounding rice deltas at safe EC rates', coordinationCadence: 'Monthly' },
      { organization: 'Struvite & Algae Bio-Engineers', roleResponsibility: 'Harvesting slow-release phosphate crystals and clean 38%–52% protein Lemna/Chlorella', coordinationCadence: 'Monthly' },
      { organization: 'Rice & Forage Agronomists', roleResponsibility: 'Tracking soil P-saturation <20% and SAR <6 preventing long-term salinity lockup', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Export Surplus P Away from Saturated Barns', description: 'Use struvite and slurry tankers to ship nutrients to P-hungry crop lands.' },
      { label: 'Guard Soil Against Undiluted Slurry Salt', description: 'Enforce 1:4 rainwater dilution and annual EC/SAR checks on fertigated plots.' },
      { label: 'Keep Duckweed Ponds Free of Mosquitoes', description: 'Maintain full green Lemna surface mats and aerated edges protecting villagers.' },
      { label: 'Test Algae & Aquaponics Fish Safety', description: 'Confirm zero heavy metals or antibiotic residues prior to feeding or harvest.' },
    ],
  },
  urine_trenches_roof_gutters_zero_liquid: {
    hypothesisLabel: '80% Washwater Reuse, Precision Rumen Protein, Tie-Stall Urine Gutters, Monsoon Covered Roofs, Gravity Separators, Roof Rain Gutters, Peristaltic Slurry Pumps, Zero-Liquid Compost Barns & Ferro-Cement Tanks Hypothesis',
    sampleALabel: '80% Washwater / Rumen N Balance / Urine Gutters / Monsoon Roof / Gravity Screen / Rain Gutters / Peristaltic Pump / Compost Barn / Ferro-Cement Tank',
    sampleBLabel: 'Freshwater Demand -80%, Pit Volatization/Overflow 0%, Compost Pack Effluent 0 & Ferro-Cement Cost -55%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosyst. Eng. / J. Dairy Sci.' },
      { key: 'barnTech', label: 'Source-Control Tech', type: 'text', placeholder: 'Urine Gutter / Roof / Compost Barn' },
      { key: 'savings', label: 'Water / Volume Cut', type: 'text', placeholder: '-80% water, -58% pit' },
      { key: 'cost', label: 'Smallholder Capex', type: 'text', placeholder: '$85 gutter / $95 roof' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cement skills / bedding' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Zero-Runoff Barns & Source Controls)',
      title: 'Village Barns Upgraded, Clean Water Saved %, Urine Capture % & Hardware',
      addLabel: 'Add Barn Upgrade',
      columns: [
        { key: 'buId', label: 'Village / Barn', type: 'text', placeholder: 'ZRO-01', mono: true },
        { key: 'brnN', label: 'Barns Upgraded (#)', type: 'number', placeholder: '45', min: '1' },
        { key: 'h2oCut', label: 'Freshwater / Pit Cut %', type: 'number', placeholder: '74', step: '1', min: '0', max: '100' },
        { key: 'capPct', label: 'Urine / Storm Capture %', type: 'number', placeholder: '94', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Source Control', type: 'select', options: ['Urine Gutters & Ferro-Cement Vaults', 'Roof Rain Gutters & Covered Manure Roofs', '80% Washwater Reuse & UV/Ozone Parlor', 'Zero-Liquid Compost Barns / Peristaltic / Fiber'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Overflow Elimination & Savings)',
      title: 'Unmodified Monsoon/Wash Loss, Upgraded Zero-Runoff, Capex Save % & Cost',
      addLabel: 'Add Monsoon Audit',
      columns: [
        { key: 'maId', label: 'Monsoon Cycle', type: 'text', placeholder: 'MON-26', mono: true },
        { key: 'baseVal', label: 'Baseline Wash/Spill (L/c/d)', type: 'number', placeholder: '140', step: '5', min: '1' },
        { key: 'endVal', label: 'Zero-Runoff Barn (L/c/d)', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'splZero', label: 'Zero Overflow Pass %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'kitUsd', label: 'Upgrade Cost ($/barn)', type: 'number', placeholder: '135', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'brnN', label: 'Zero-Runoff Barns Built', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capPct', label: 'Mean Urine & Storm Isolation', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Freshwater & Wash Demand Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'splZero', label: 'Monsoon Zero-Overflow Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Smallholder Tie-Stall Barn Keepers', roleResponsibility: 'Sweeping separated dung dry and channeling urine gutters into sealed tanks', coordinationCadence: 'Weekly' },
      { organization: 'Village Ferro-Cement Masons', roleResponsibility: 'Constructing crack-free wire-mesh rainwater and slurry vaults at 55% savings', coordinationCadence: 'Monthly' },
      { organization: 'Zero-Liquid Compost Barn Pioneers', roleResponsibility: 'Managing aerated sawdust-biochar pack floors emitting zero parlor runoff', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Keep Clean Roof Rainwater Out of Manure', description: 'Divert storms first with $95 roof gutters shrinking waste tanks by half.' },
      { label: 'Stop Urine Pollution at the Stalls', description: 'Reward rumen N-balancing and concrete separation trenches before runoff starts.' },
      { label: 'Build Affordable Ferro-Cement Tanks', description: 'Use local wire-mesh mortar engineering smallholders can build themselves.' },
      { label: 'Sanitize Recycled Parlor Washwater Safely', description: 'Keep non-potable recycled wash loops UV-disinfected away from drinking lines.' },
    ],
  },
  water_testing_sensors_amr_pathogens: {
    hypothesisLabel: 'Eutrophication Audits, Antibiotic/Metal Bio-Removal, Co-Op Water Test Kits, Zoonotic Crypto/Lepto Control, Riparian Exclusion Fences, IoT Creek Ammonia Sensors, AMR Gene Attenuation & Biogas-Pathogen Synergy Hypothesis',
    sampleALabel: 'River Algae Audit / Bio-ABX Removal / Co-Op $2 Kit / Crypto-Lepto Decay / Fenced Creeks / IoT Creek Buoy / AMR qPCR / Biogas-Pathogen Kill',
    sampleBLabel: 'E. coli/Crypto/AMR Log Cut 3.5–4.2, Sensor Alert 15 min, Creek DO >6 mg/L & Test Cost $2',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Environ. Sci. Technol.' },
      { key: 'hazard', label: 'Pathogen / AMR / Ion', type: 'text', placeholder: 'Crypto / tetW / NO3 / NH3' },
      { key: 'assay', label: 'Diagnostic / Kill', type: 'text', placeholder: 'qPCR / $2 Strip / IoT LoRa' },
      { key: 'kill', label: 'Log / Load Reduction', type: 'text', placeholder: '-4.2 log, -96% E. coli' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Biofilm / calibration' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Co-Op Water Kits, Sensors & Pathogen Logs)',
      title: 'Creek / Lagoon Station, Monthly Samples/Nodes, Kit/Sensor Accuracy % & Target',
      addLabel: 'Add Surveillance Node',
      columns: [
        { key: 'wsId', label: 'River / Buoy', type: 'text', placeholder: 'SEN-01', mono: true },
        { key: 'smpN', label: 'Tests / Nodes (#)', type: 'number', placeholder: '180', min: '1' },
        { key: 'logCut', label: 'Pathogen / AMR Cut (log)', type: 'number', placeholder: '3.8', step: '0.2', min: '0' },
        { key: 'doMg', label: 'Creek DO (mg/L)', type: 'number', placeholder: '6.8', step: '0.2', min: '0', max: '14' },
        { key: 'kind', label: 'Monitoring Target', type: 'select', options: ['Co-Op $2 Kits & IoT Ammonia/EC Buoys', 'Crypto / Lepto & Biogas Slurry Kill', 'AMR Gene (tetW/sul1) & ABX Lagoon Decay', 'Downstream Algae Chl-a & Riparian Exclusion'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Eutrophication, Pathogens & Public Health)',
      title: 'Pre-Fix River Coliform/Chl-a, Post-Fix Safe Level, Alert/Pass % & Health Drop',
      addLabel: 'Add Watershed Health Audit',
      columns: [
        { key: 'whId', label: 'Basin / Quarter', type: 'text', placeholder: 'BSN-Q2', mono: true },
        { key: 'baseVal', label: 'Polluted Creek Index', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: 'Restored Creek Index', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'okPct', label: 'Safe Bathing / Well %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'medSav', label: 'Clinic Diarrhea Drop (%)', type: 'number', placeholder: '62', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Water Tests & Creek Buoys', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'logCut', label: 'Mean Pathogen & AMR Kill', unit: ' log', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Downstream River Pollution Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'doMg', label: 'Mean Creek Dissolved O2', unit: ' mg/L', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Downstream Village Water & Health Clinics', roleResponsibility: 'Tracking pediatric diarrhea drops and well purity once upstream creeks heal', coordinationCadence: 'Quarterly' },
      { organization: 'Cooperative Water-Quality Self-Auditors', roleResponsibility: 'Running $2 colorimetric nitrate/BOD strips and maintaining solar creek NH3 buoys', coordinationCadence: 'Monthly' },
      { organization: 'One Health AMR & Pathogen Labs', roleResponsibility: 'Verifying anaerobic digestion + UV wetlands eliminate Crypto, Lepto, & AMR genes', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Share Creek Sensor Alerts Publicly', description: 'Warn downstream villages within 15 minutes if any manure pond berm ever leaks.' },
      { label: 'Keep Cattle Out of Drinking Streams', description: 'Pair riparian exclusion fences with comfortable off-stream solar troughs cleanly.' },
      { label: 'Verify Zero AMR Escape Before Fertigation', description: 'Hold slurry through anaerobic digestion + 7-day solar hold ahead of crops.' },
      { label: 'Center Downstream Children’s Health', description: 'Measure success by clean swimming creeks and fewer rural clinic diarrhea visits.' },
    ],
  },
  pes_clean_water_audits_stewardship_blueprint: {
    hypothesisLabel: 'Clean Water Act Co-Op Permits, Canal Dumping Bans, Water-Utility PES Contracts, Zero-Runoff Audit Checklists, Clean-Water Milk Premiums, SWAT Basin Modeling, Open Reed Blueprints, Floor Micro-Grants & Master Blueprint Hypothesis',
    sampleALabel: 'Group Co-Op Permit / End Canal Dumping / Utility PES / Zero-Runoff Audit / Clean-Water Milk WTP / SWAT Basin / Open Blueprint / Floor Micro-Grant / Master',
    sampleBLabel: 'Zero Canal Dumping 100%, Utility PES $/hh, Consumer WTP +16% & Basin TP Load Collapse',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Econ. / J. Hydrol.' },
      { key: 'gov', label: 'Water Policy / Model', type: 'text', placeholder: 'Utility PES / SWAT / Micro-Grant' },
      { key: 'basin', label: 'Watershed Scope', type: 'text', placeholder: '50–500 farms / 1 basin' },
      { key: 'gain', label: 'Water / PES Δ', type: 'text', placeholder: '-38% alum, +16% WTP' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Upfront barn cement' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Watershed Compacts, PES & Micro-Grants)',
      title: 'Basin / Co-Op, Barns Funded, Zero-Dump Compliance % & Instrument',
      addLabel: 'Add Watershed Compact',
      columns: [
        { key: 'wcId', label: 'Basin / PDAM', type: 'text', placeholder: 'PES-01', mono: true },
        { key: 'brnN', label: 'Participating Barns (#)', type: 'number', placeholder: '350', min: '1' },
        { key: 'cmpPct', label: 'Zero-Runoff Audit %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'pesUsd', label: 'PES / Grant ($/barn/y)', type: 'number', placeholder: '185', step: '10', min: '0' },
        { key: 'kind', label: 'Governance Tool', type: 'select', options: ['Municipal Water-Utility (PDAM) PES', 'Smallholder Floor Grants & Canal Bylaws', 'Clean-Water Milk Label & Group Permits', 'SWAT Modeling / Open Blueprints / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Basin Eutrophication & Utility Savings)',
      title: 'Pre-Compact Basin P/Alum, Post-Compact Rate, WTP/Trust % & Save $k',
      addLabel: 'Add Basin Verification',
      columns: [
        { key: 'bvId', label: 'Year / Basin', type: 'text', placeholder: 'BSN-Y3', mono: true },
        { key: 'baseVal', label: 'Baseline Canal Dump / TP', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: '100% Circular Basin', type: 'number', placeholder: '5', step: '1', min: '0' },
        { key: 'wtpPct', label: 'Clean-Water WTP (+%)', type: 'number', placeholder: '16', step: '1', min: '0', max: '100' },
        { key: 'almSav', label: 'Utility Alum Save ($k/y)', type: 'number', placeholder: '140', step: '10', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'brnN', label: 'Farms in Clean-Water Pacts', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Zero-Runoff Audit', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Watershed Nutrient Dump Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'almSav', label: 'Water-Utility Chemical Saved', unit: ' $k/y', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Municipal Water Utilities (PDAM) & Basin Boards', roleResponsibility: 'Paying verified upstream dairy co-ops PES rebates from saved water-treatment alum', coordinationCadence: 'Quarterly' },
      { organization: 'Village Irrigation & Canal Committees', roleResponsibility: 'Offering free slurry pickups and performance micro-grants before canal fines start', coordinationCadence: 'Monthly' },
      { organization: 'Watershed Hydrologists & Open Engineers', roleResponsibility: 'Publishing SWAT nutrient recovery curves and CAD reed-bed kits open-source', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Help Poor Keepers Upgrade Before Fining', description: 'Provide $150 urine-floor grants and free slurry tankers ahead of canal bans.' },
      { label: 'Share City Water-Treatment Savings Fairly', description: 'Channel downstream municipal alum savings straight to upstream village stewards.' },
      { label: 'Verify Claims by Real Creek Sampling', description: 'Tie clean-water dairy eco-labels strictly to live creek nitrate/BOD passes.' },
      { label: 'Keep Village Wetland Blueprints Open Free', description: 'Publish 5- to 100-cow reed-bed plans free globally ending river eutrophication.' },
    ],
  },
};

export function buildCluster63Config(spec: Cluster63ConfigSpec): ProjectInstrumentConfig {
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
