import {
  InstrumentColumnDef,
  MetricAggregation,
  ProjectInstrumentConfig,
} from '../types/projectInstruments';

export type Cluster3Archetype =
  | 'biogas_renewable_energy'
  | 'biomass_feed_upcycling'
  | 'biofertilizer_soil_nutrients'
  | 'bioconversion_wastewater'
  | 'circular_estate_economics';

export interface Cluster3ConfigSpec {
  slug: string;
  archetype: Cluster3Archetype;
  gapHint: string;
  questionHint: string;
  hypothesisHint: string;
  sampleADefault: string;
  sampleBDefault: string;
}

interface ArchetypeTemplate {
  hypothesisLabel: string;
  sampleALabel: string;
  sampleBLabel: string;
  literatureColumns: [
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef,
    InstrumentColumnDef
  ];
  upstream: {
    kicker: string;
    title: string;
    addLabel: string;
    columns: [
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef
    ];
  };
  downstream: {
    kicker: string;
    title: string;
    addLabel: string;
    columns: [
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef,
      InstrumentColumnDef
    ];
  };
  summaryMetrics: [MetricAggregation, MetricAggregation, MetricAggregation, MetricAggregation];
  defaultStakeholders: ProjectInstrumentConfig['defaultStakeholders'];
  defaultEthics: ProjectInstrumentConfig['defaultEthics'];
}

const ARCHETYPES: Record<Cluster3Archetype, ArchetypeTemplate> = {
  biogas_renewable_energy: {
    hypothesisLabel: 'Biogas & Energy System Hypothesis',
    sampleALabel: 'Digester / Microgrid Unit Sample Criteria',
    sampleBLabel: 'Gas Yield & Household Dispatch Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., IRENA / FAO (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical Rural' },
      { key: 'system', label: 'Reactor / Grid Design', type: 'text', placeholder: 'CSTR / lagoon / hybrid PV' },
      { key: 'perf', label: 'Yield & LCOE Result', type: 'text', placeholder: 'Nm³/t VS, $/kWh, % CH4' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder O&M / H2S' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Feedstock & Sizing)',
      title: 'Reactor Loading, Retention & Gas Composition Log',
      addLabel: 'Add Reactor Run',
      columns: [
        { key: 'unitId', label: 'Unit / Site ID', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'feedKg', label: 'Loading (kg VS/d)', type: 'number', placeholder: '180', min: '0' },
        { key: 'ch4Pct', label: 'CH4 Purity (%)', type: 'number', placeholder: '62', step: '0.1', min: '0', max: '100' },
        { key: 'capexUsd', label: 'CAPEX ($k)', type: 'number', placeholder: '18.5', step: '0.1', min: '0' },
        { key: 'uptimePct', label: 'Uptime (%)', type: 'number', placeholder: '94', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Energy & Adoption)',
      title: 'kWh / Fuel Output, LCOE & Displacement Log',
      addLabel: 'Add Energy Log',
      columns: [
        { key: 'outId', label: 'Grid / Home ID', type: 'text', placeholder: 'PWR-01', mono: true },
        { key: 'baseCost', label: 'Diesel/LPG ($/u)', type: 'number', placeholder: '0.32', step: '0.01', min: '0' },
        { key: 'newCost', label: 'Biogas LCOE ($/u)', type: 'number', placeholder: '0.14', step: '0.01', min: '0' },
        { key: 'kwhDay', label: 'Energy (kWh/d)', type: 'number', placeholder: '85', step: '1', min: '0' },
        { key: 'dispPct', label: 'Fossil Displaced (%)', type: 'number', placeholder: '78', step: '0.1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'feedKg', label: 'Total Loading', unit: ' kg VS/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'ch4Pct', label: 'Mean CH4 Purity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCost', nextKey: 'newCost', label: 'Unit Energy Cost Δ' },
      { kind: 'avg', source: 'downstream', key: 'dispPct', label: 'Mean Fossil Displaced', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative Energy Operator', roleResponsibility: 'Daily loading, desulfurizer regeneration, metering, and tariff billing', coordinationCadence: 'Daily' },
      { organization: 'Rural Household Users', roleResponsibility: 'Clean-cooking adoption, appliance care, and feedback logs', coordinationCadence: 'Monthly' },
      { organization: 'Renewable Engineering Partner', roleResponsibility: 'Pressure safety audits, CHP/inverter service, and spare parts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Gas Leak & Flame-Arrestor Safety', description: 'H2S/CH4 detectors and pressure-relief valves certified before commissioning.' },
      { label: 'Fair Utility Tariff Cap', description: 'Community biogas pricing stays below existing LPG/firewood household spend.' },
      { label: 'Safe Slurry Overflow Containment', description: 'Bunded storage prevents raw effluent reaching streams during monsoon surges.' },
      { label: 'Cultural Acceptance & Gender Design', description: 'Women cooks consulted on stove height, ignition reliability, and hygiene.' },
    ],
  },
  biomass_feed_upcycling: {
    hypothesisLabel: 'Biomass-to-Feed Valorization Hypothesis',
    sampleALabel: 'By-Product Batch / Hub Criteria',
    sampleBLabel: 'Rumen / Animal Performance Trial Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sarnklong et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Southeast Asia' },
      { key: 'substrate', label: 'Agro-Waste Substrate', type: 'text', placeholder: 'Straw / POME / cassava / BSG' },
      { key: 'upgrade', label: 'CP / Digestibility / ADG', type: 'text', placeholder: '+5% CP, -20% cost/kg' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Toxin / drying / haulage cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Substrate & Processing)',
      title: 'Residue Collection, Pretreatment & Safety Log',
      addLabel: 'Add Feed Batch',
      columns: [
        { key: 'batchId', label: 'Batch / Hub ID', type: 'text', placeholder: 'FDH-01', mono: true },
        { key: 'tonnes', label: 'Volume (t DM)', type: 'number', placeholder: '12.5', step: '0.1', min: '0' },
        { key: 'cpPct', label: 'Final CP (%)', type: 'number', placeholder: '13.4', step: '0.1', min: '0', max: '100' },
        { key: 'toxinSafe', label: 'Safety Screen', type: 'select', options: ['Pass', 'Pending', 'Adjusted'] },
        { key: 'unitCost', label: 'Cost ($/t DM)', type: 'number', placeholder: '72', step: '1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Herd & Savings)',
      title: 'Animal Output, Import Substitution & Margin Log',
      addLabel: 'Add Trial Group',
      columns: [
        { key: 'grpId', label: 'Herd / Group ID', type: 'text', placeholder: 'TRL-01', mono: true },
        { key: 'baseCost', label: 'Base Ration ($/d)', type: 'number', placeholder: '2.40', step: '0.01', min: '0' },
        { key: 'newCost', label: 'Circular ($/d)', type: 'number', placeholder: '1.72', step: '0.01', min: '0' },
        { key: 'output', label: 'Milk/ADG Gain', type: 'number', placeholder: '1.4', step: '0.1' },
        { key: 'subPct', label: 'Import Replaced (%)', type: 'number', placeholder: '45', step: '0.1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonnes', label: 'Total Biomass Processed', unit: ' t DM', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Final CP', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCost', nextKey: 'newCost', label: 'Ration Cost Shift' },
      { kind: 'avg', source: 'downstream', key: 'subPct', label: 'Mean Import Replaced', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Crop Farmers / Agro-Mill Suppliers', roleResponsibility: 'Fresh residue delivery, moisture checks, and seasonal supply commitments', coordinationCadence: 'Seasonal' },
      { organization: 'Village Feed Processing Hub', roleResponsibility: 'Chopping, fermentation/pelleting, storage, and quality-ticket issuance', coordinationCadence: 'Daily' },
      { organization: 'Nutrition & Toxicology Lab', roleResponsibility: 'Mycotoxin, HCN, copper, alkaloid, and proximate nutrient verification', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Anti-Nutritional & Toxin Clearance', description: 'Every batch screened for HCN, aflatoxin, copper, or caffeine below safe limits.' },
      { label: 'Zero Open-Field Residue Burning', description: 'Supplier contracts incentivize collection rather than burning straw/stover.' },
      { label: 'Fair Crop-Residue Payment', description: 'Crop farmers compensated transparently for baling and soil-nutrient export.' },
      { label: 'Animal Health Monitoring', description: 'Veterinary check for acidosis or palatability drop during diet transitions.' },
    ],
  },
  biofertilizer_soil_nutrients: {
    hypothesisLabel: 'Nutrient Loop & Bio-Fertilizer Hypothesis',
    sampleALabel: 'Fertilizer Batch / Landscape Node Criteria',
    sampleBLabel: 'Agronomic Plot & Soil Assay Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vanlauwe et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'product', label: 'Bio-Fertilizer / Recovery', type: 'text', placeholder: 'Bio-slurry / vermi / struvite' },
      { key: 'agResult', label: 'Yield & Urea Substitution', type: 'text', placeholder: '+12% yield, 80% urea cut' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Long-term microbiome / cert.' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nutrient Formulation)',
      title: 'Organic Product / Recovery Process Quality Log',
      addLabel: 'Add Nutrient Batch',
      columns: [
        { key: 'lotId', label: 'Batch / Reactor ID', type: 'text', placeholder: 'FRT-01', mono: true },
        { key: 'tonnes', label: 'Output (t/yr)', type: 'number', placeholder: '45', step: '0.5', min: '0' },
        { key: 'npkPct', label: 'Total N+P+K (%)', type: 'number', placeholder: '5.8', step: '0.1', min: '0', max: '100' },
        { key: 'recoveryPct', label: 'Recovery / Stab. (%)', type: 'number', placeholder: '82', step: '0.1', min: '0', max: '100' },
        { key: 'unitVal', label: 'Shadow Val ($/t)', type: 'number', placeholder: '95', step: '1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Soil & Crop Parity)',
      title: 'Agronomic Trial, Urea Offset & Runoff Log',
      addLabel: 'Add Crop Plot',
      columns: [
        { key: 'plotId', label: 'Plot / Field ID', type: 'text', placeholder: 'FLD-01', mono: true },
        { key: 'baseYield', label: 'Chem. Ctrl (t/ha)', type: 'number', placeholder: '5.2', step: '0.1', min: '0' },
        { key: 'bioYield', label: 'Bio-Fert (t/ha)', type: 'number', placeholder: '5.8', step: '0.1', min: '0' },
        { key: 'ureaCutPct', label: 'Urea Replaced (%)', type: 'number', placeholder: '75', step: '0.1', min: '0', max: '100' },
        { key: 'savingHa', label: 'Savings ($/ha)', type: 'number', placeholder: '165', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonnes', label: 'Total Output', unit: ' t/yr', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'recoveryPct', label: 'Mean Nutrient Recovery', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseYield', nextKey: 'bioYield', label: 'Crop Yield Shift' },
      { kind: 'avg', source: 'downstream', key: 'ureaCutPct', label: 'Mean Urea Replaced', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Organic Fertilizer Production Unit', roleResponsibility: 'Curing, screening, moisture control, bagging, and batch labeling', coordinationCadence: 'Weekly' },
      { organization: 'Soil & Microbiology Lab', roleResponsibility: 'NPK, humic, CEC, pathogen, heavy-metal, and 16S/ITS assays', coordinationCadence: 'Seasonal' },
      { organization: 'Partner Crop Farmer Network', roleResponsibility: 'Side-by-side plot applications, yield weighing, and input-cost diaries', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Organic Heavy-Metal & Pathogen Limits', description: 'Cu, Zn, As, Cd, Pb, E. coli, and Salmonella certified below national caps.' },
      { label: 'Zero Raw Slurry Over-Application', description: 'Nutrient budgeting prevents N/P runoff into nearby irrigation canals.' },
      { label: 'Open Label NPK Disclosure', description: 'Moisture content and guaranteed nutrient ranges printed on every sack.' },
      { label: 'Safe Foliar Extraction Protocol', description: 'Bio-pesticide dilutions verified non-toxic to bees and soil earthworms.' },
    ],
  },
  bioconversion_wastewater: {
    hypothesisLabel: 'Bioconversion & Water Loop Hypothesis',
    sampleALabel: 'Reactor / Pond / Barn Module Criteria',
    sampleBLabel: 'Safety, Effluent & Output Assay Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lalander et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'organism', label: 'Process / Species', type: 'text', placeholder: 'BSF / algae / mushroom / sep.' },
      { key: 'eff', label: 'Conversion / Removal', type: 'text', placeholder: '70% waste cut, 85% N/P' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Pathogen safety / scale-up' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Module Operations)',
      title: 'Waste / Effluent Loading & Separation Log',
      addLabel: 'Add Module Run',
      columns: [
        { key: 'modId', label: 'Module / Pond ID', type: 'text', placeholder: 'MOD-01', mono: true },
        { key: 'inputVal', label: 'Input (kg or m³/d)', type: 'number', placeholder: '320', step: '1', min: '0' },
        { key: 'retentionD', label: 'HRT / Cycle (d)', type: 'number', placeholder: '14', min: '0' },
        { key: 'energyKwh', label: 'Power (kWh/u)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
        { key: 'removalPct', label: 'Waste/TS Cut (%)', type: 'number', placeholder: '68', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Product & Effluent Quality)',
      title: 'Recovered Protein / Water Polish & Biosafety Log',
      addLabel: 'Add Assay Batch',
      columns: [
        { key: 'outId', label: 'Batch ID', type: 'text', placeholder: 'OUT-01', mono: true },
        { key: 'baseLoad', label: 'Inlet COD/BOD', type: 'number', placeholder: '4200', min: '0' },
        { key: 'endLoad', label: 'Outlet COD/BOD', type: 'number', placeholder: '480', min: '0' },
        { key: 'prodYield', label: 'Yield (kg or %)', type: 'number', placeholder: '42', step: '0.1', min: '0' },
        { key: 'passFlag', label: 'Biosafety Status', type: 'select', options: ['Pass', 'Retest', 'Hold'] },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'inputVal', label: 'Total Loading', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'removalPct', label: 'Mean Waste/TS Cut', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseLoad', nextKey: 'endLoad', label: 'Pollution Load Δ' },
      { kind: 'avg', source: 'downstream', key: 'prodYield', label: 'Mean Product Yield', unit: '', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Bioconversion / Wastewater Operator', roleResponsibility: 'Loading ratios, moisture/DO checks, harvesting, and routine cleaning', coordinationCadence: 'Daily' },
      { organization: 'Microbiology & Water Quality Lab', roleResponsibility: 'Log pathogen reduction, COD/BOD, heavy metals, and amino-acid assays', coordinationCadence: 'Bi-weekly' },
      { organization: 'Feed / Organic Off-Taker', roleResponsibility: 'Quality acceptance specs for dried larvae, mushrooms, algae, or frass', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Class-A Biosafety Clearance', description: 'Zero E. coli/Salmonella exceedance before recycled water or substrate leaves site.' },
      { label: 'Worker PPE & Vector Control', description: 'Gloves, masks, and enclosed traps prevent flies and bio-aerosol exposure.' },
      { label: 'Stormwater Retention Guarantee', description: 'Zero-runoff berms retain 1-in-25-year storm surges without river discharge.' },
      { label: 'Residue & Antibiotic Exclusion', description: 'Treated-animal waste quarantined separately from food-chain bioconversion.' },
    ],
  },
  circular_estate_economics: {
    hypothesisLabel: 'Circular System Architecture Hypothesis',
    sampleALabel: 'Estate / Cooperative Model Criteria',
    sampleBLabel: 'Multi-Stream Revenue & Policy Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ellen MacArthur / FAO' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Developing Tropics' },
      { key: 'model', label: 'Circular Blueprint', type: 'text', placeholder: 'Estate / LCA / contract' },
      { key: 'metrics', label: 'LER, IRR & GWP Cut', type: 'text', placeholder: 'LER 1.6, IRR 18%, -35% GWP' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Governance & scale-up' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Inventory)',
      title: 'Enterprise Area, Revenue Stack & CAPEX Log',
      addLabel: 'Add Blueprint Case',
      columns: [
        { key: 'caseId', label: 'Estate / Hub ID', type: 'text', placeholder: 'EST-01', mono: true },
        { key: 'areaHa', label: 'Scale (ha)', type: 'number', placeholder: '500', min: '0' },
        { key: 'capexM', label: 'CAPEX ($M)', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
        { key: 'wasteDiv', label: 'Waste Diverted (%)', type: 'number', placeholder: '92', step: '0.1', min: '0', max: '100' },
        { key: 'energySelf', label: 'Energy Self-Suff (%)', type: 'number', placeholder: '85', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (LCA & Sustainability)',
      title: 'Financial Return, Footprint Cut & SROI Log',
      addLabel: 'Add Scenario Row',
      columns: [
        { key: 'scenId', label: 'Scenario ID', type: 'text', placeholder: 'SCN-01', mono: true },
        { key: 'baseVal', label: 'Linear Baseline ($/ha)', type: 'number', placeholder: '620', step: '10', min: '0' },
        { key: 'circVal', label: 'Circular Model ($/ha)', type: 'number', placeholder: '980', step: '10', min: '0' },
        { key: 'opexCov', label: 'Opex Coverage (%)', type: 'number', placeholder: '124', step: '1', min: '0' },
        { key: 'sroi', label: 'SROI / LER Ratio', type: 'number', placeholder: '2.7', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Total Modeled Scale', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'wasteDiv', label: 'Mean Waste Diverted', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'circVal', label: 'Value / Ha Shift' },
      { kind: 'avg', source: 'downstream', key: 'opexCov', label: 'Mean Opex Coverage', unit: '%', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Estate / Cooperative Board', roleResponsibility: 'Cross-enterprise budgeting, contract execution, and audited impact reporting', coordinationCadence: 'Monthly' },
      { organization: 'Crop & Energy Partner Leads', roleResponsibility: 'Seasonal swap schedules, utility service SLAs, and maintenance reserves', coordinationCadence: 'Quarterly' },
      { organization: 'Foundation / Development Financier', roleResponsibility: 'Concessional anchor capital, open-IP replication rules, and audits', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Independent ISO 14044 System Expansion', description: 'Co-product energy, feed, and fertilizer credits transparently reconciled.' },
      { label: 'Equitable Tenant & Smallholder Contracts', description: 'Long-term swap contracts protect marginal growers from price exploitation.' },
      { label: 'Open-Source Replication Charter', description: 'Technical SOPs and capital templates documented for public replication.' },
      { label: 'Transparent Financial & Impact Audits', description: 'Annual third-party review separates commercial profit from social distribution.' },
    ],
  },
};

export function buildCluster3Config(spec: Cluster3ConfigSpec): ProjectInstrumentConfig {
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
