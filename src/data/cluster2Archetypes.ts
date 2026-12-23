import {
  InstrumentColumnDef,
  MetricAggregation,
  ProjectInstrumentConfig,
} from '../types/projectInstruments';

export type Cluster2Archetype =
  | 'enteric_mitigation'
  | 'soil_silvopastoral'
  | 'manure_biogas_ghg'
  | 'carbon_mrv_genetics'
  | 'carbon_finance_policy';

export interface Cluster2ConfigSpec {
  slug: string;
  archetype: Cluster2Archetype;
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

const ARCHETYPES: Record<Cluster2Archetype, ArchetypeTemplate> = {
  enteric_mitigation: {
    hypothesisLabel: 'Enteric Methane Mitigation Hypothesis',
    sampleALabel: 'Experimental Cattle & Diet Cohort Criteria',
    sampleBLabel: 'Rumen / Gas Measurement Protocol Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Beauchemin et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropics / OECD' },
      { key: 'additive', label: 'Additive / Forage Type', type: 'text', placeholder: 'Biochar / seaweed / tannin' },
      { key: 'ch4Effect', label: 'CH4 Reduction & Yield', type: 'text', placeholder: '-22% g/kg DMI, neutral milk' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Long-term persistence / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dietary Exposure)',
      title: 'Feed Formulation & Additive Inclusion Log',
      addLabel: 'Add Ration Arm',
      columns: [
        { key: 'armId', label: 'Arm / Cow ID', type: 'text', placeholder: 'TRT-01', mono: true },
        { key: 'regime', label: 'Diet Group', type: 'select', options: ['Control', 'Low Dose', 'Mid Dose', 'High Dose'] },
        { key: 'dosePct', label: 'Dose (% DM)', type: 'number', placeholder: '1.0', step: '0.05', min: '0' },
        { key: 'dmiKg', label: 'DMI (kg/d)', type: 'number', placeholder: '13.5', step: '0.1', min: '0' },
        { key: 'costDay', label: 'Add. Cost ($/d)', type: 'number', placeholder: '0.18', step: '0.01', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Emissions & Output)',
      title: 'Enteric CH4 Intensity, Safety & Performance Log',
      addLabel: 'Add Assay Row',
      columns: [
        { key: 'unitId', label: 'Unit / Period ID', type: 'text', placeholder: 'PER-01', mono: true },
        { key: 'baseCh4', label: 'Base CH4 (g/kg)', type: 'number', placeholder: '22.4', step: '0.1', min: '0' },
        { key: 'trtCh4', label: 'Trial CH4 (g/kg)', type: 'number', placeholder: '16.5', step: '0.1', min: '0' },
        { key: 'prodVal', label: 'Milk/ADG Output', type: 'number', placeholder: '14.2', step: '0.1', min: '0' },
        { key: 'macUsd', label: 'MAC ($/tCO2e)', type: 'number', placeholder: '38', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'dosePct', label: 'Mean Dose (% DM)', unit: '%', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCh4', nextKey: 'trtCh4', label: 'CH4 Intensity Shift' },
      { kind: 'avg', source: 'downstream', key: 'prodVal', label: 'Mean Output (L or kg)', unit: '', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'macUsd', label: 'Mean Abatement Cost', unit: ' $/t', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Nutrition Research Lab', roleResponsibility: 'In-vitro/in-vivo CH4 quantification, active compound assays, and residue checks', coordinationCadence: 'Bi-weekly' },
      { organization: 'Partner Dairy / Beef Farms', roleResponsibility: 'Daily ration mixing, dry matter intake logs, and animal observation', coordinationCadence: 'Daily' },
      { organization: 'Additive / Biochar Supplier', roleResponsibility: 'Standardized feedstock sourcing, drying, and batch quality certificates', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Animal Welfare & Safety Approval', description: 'Dose caps enforce safe bromoform, nitrate, tannin, or lipid limits with vet oversight.' },
      { label: 'Food Residue Clearance', description: 'Milk/meat tissues verified below food-safety limits prior to human market release.' },
      { label: 'No Uncompensated Intake Penalty', description: 'Farmers receive feed support if experimental doses temporarily depress output.' },
      { label: 'QA/QC Instrument Calibration', description: 'Gas analyzers zero- and span-calibrated prior to every measurement period.' },
    ],
  },
  soil_silvopastoral: {
    hypothesisLabel: 'Soil Carbon & Ecosystem Hypothesis',
    sampleALabel: 'Grazing Plot / Landscape Strata Criteria',
    sampleBLabel: 'Soil Core & Biodiversity Sampling Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Cardinael et al. (2022)' },
      { key: 'region', label: 'Region / Biome', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'system', label: 'Grazing / Tree System', type: 'text', placeholder: 'Silvopastoral / AMP / NBS' },
      { key: 'socRate', label: 'SOC & Co-Benefits', type: 'text', placeholder: '+1.8 t C/ha/yr, TSS cut' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Deep-soil permanence (>30cm)' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Land Management)',
      title: 'Plot Canopy, Stocking & Grazing Rotation Log',
      addLabel: 'Add Plot Strata',
      columns: [
        { key: 'plotId', label: 'Plot / Transect', type: 'text', placeholder: 'PLT-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '4.5', step: '0.1', min: '0' },
        { key: 'canopyPct', label: 'Canopy / Cover (%)', type: 'number', placeholder: '38', min: '0', max: '100' },
        { key: 'restDays', label: 'Rest / Cycle (d)', type: 'number', placeholder: '45', min: '0' },
        { key: 'stockAu', label: 'Stocking (AU/ha)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Carbon & Ecology)',
      title: 'SOC Stock, Water & Biodiversity Outcome Log',
      addLabel: 'Add Soil/Eco Core',
      columns: [
        { key: 'coreId', label: 'Sample ID', type: 'text', placeholder: 'SOC-01', mono: true },
        { key: 'baseSoc', label: 'Baseline (t/ha)', type: 'number', placeholder: '42.0', step: '0.1', min: '0' },
        { key: 'endSoc', label: 'Endline (t/ha)', type: 'number', placeholder: '46.5', step: '0.1', min: '0' },
        { key: 'coBenefit', label: 'Bio / Water Metric', type: 'number', placeholder: '2.8', step: '0.01', min: '0' },
        { key: 'netCo2e', label: 'Flux (tCO2e/ha/yr)', type: 'number', placeholder: '5.4', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Total Area Sampled', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'canopyPct', label: 'Mean Canopy / Cover', unit: '%', digits: 1 },
      { kind: 'mean_diff', source: 'downstream', baseKey: 'baseSoc', nextKey: 'endSoc', label: 'Mean SOC Shift', unit: ' t/ha', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'netCo2e', label: 'Mean Removal Rate', unit: ' t/ha/yr', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Grazing Landholder Association', roleResponsibility: 'Rotation scheduling, fencing upkeep, and tree sapling protection', coordinationCadence: 'Monthly' },
      { organization: 'Soil & Ecology Laboratory', roleResponsibility: 'Bulk-density soil coring, POM/MAOM fractionation, and species surveys', coordinationCadence: 'Seasonal' },
      { organization: 'Watershed / Forestry Agency', roleResponsibility: 'Native seedling supply, riparian permits, and corridor mapping', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Equivalent Soil Mass (ESM) Standard', description: 'SOC comparisons normalized to equivalent soil mass rather than fixed depth alone.' },
      { label: 'Native Species Priority', description: 'Silvopastoral plantings prioritize non-invasive native fodder/timber trees.' },
      { label: 'Land Tenure & FPIC Consent', description: 'Verified land-use rights and community consent prior to multi-year carbon covenants.' },
      { label: 'Ivermectin-Free / Wildlife Safeguard', description: 'Parasite management safeguards beneficial dung beetles and buffer-zone wildlife.' },
    ],
  },
  manure_biogas_ghg: {
    hypothesisLabel: 'Manure & Fugitive Emissions Hypothesis',
    sampleALabel: 'Digester / Compost / Barn Unit Criteria',
    sampleBLabel: 'Gas Flux & Nutrient Recovery Sample Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Petersen et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical Asia' },
      { key: 'tech', label: 'Manure Technology', type: 'text', placeholder: 'Covered digester / char compost' },
      { key: 'ghgCut', label: 'GHG / NH3 Abatement', type: 'text', placeholder: '-75% CH4, -50% NH3' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Fugitive leak & digestate fate' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Operations)',
      title: 'Waste Feedstock, Retention & Biogas Upgrade Log',
      addLabel: 'Add Facility Run',
      columns: [
        { key: 'facId', label: 'Unit / Pile ID', type: 'text', placeholder: 'DIG-01', mono: true },
        { key: 'manureKg', label: 'Feedstock (kg/d)', type: 'number', placeholder: '850', min: '0' },
        { key: 'retentionD', label: 'HRT / Cycle (d)', type: 'number', placeholder: '30', min: '0' },
        { key: 'capturePct', label: 'Capture / Purity (%)', type: 'number', placeholder: '91', step: '0.1', min: '0', max: '100' },
        { key: 'opexUsd', label: 'Unit Cost ($/t)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Flux & Nutrient Loop)',
      title: 'CH4, N2O, NH3 Flux & Bio-Slurry Value Log',
      addLabel: 'Add Flux Record',
      columns: [
        { key: 'fluxId', label: 'Chamber ID', type: 'text', placeholder: 'FLX-01', mono: true },
        { key: 'baseFlux', label: 'Baseline GHG', type: 'number', placeholder: '18.5', step: '0.1', min: '0' },
        { key: 'trtFlux', label: 'Mitigated GHG', type: 'number', placeholder: '4.2', step: '0.1', min: '0' },
        { key: 'nRetained', label: 'N Retained / Sub (%)', type: 'number', placeholder: '78', step: '0.1', min: '0', max: '100' },
        { key: 'savingUsd', label: 'Energy/Fert ($/mo)', type: 'number', placeholder: '210', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'manureKg', label: 'Total Feedstock', unit: ' kg/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capturePct', label: 'Mean Capture / Purity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseFlux', nextKey: 'trtFlux', label: 'GHG Flux Shift' },
      { kind: 'avg', source: 'downstream', key: 'nRetained', label: 'Mean N Retention/Sub', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biogas / Compost Operator Group', roleResponsibility: 'Daily loading, leak inspection, desulfurizer upkeep, and slurry dispatch', coordinationCadence: 'Daily' },
      { organization: 'Environmental Engineering Team', roleResponsibility: 'Static chamber GHG sampling, H2S/CH4 metering, and safety audits', coordinationCadence: 'Monthly' },
      { organization: 'Neighboring Crop Farmers', roleResponsibility: 'Bio-slurry / compost field application and synthetic urea tracking', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Explosive Gas & H2S Safety Protocol', description: 'Leak detectors, pressure-relief valves, and flame arrestors inspected monthly.' },
      { label: 'Runoff & Groundwater Protection', description: 'Impermeable liners and bunds prevent leachate contaminating wells.' },
      { label: 'Pathogen Reduction Standard', description: 'Compost/slurry meets thermophilic or digestion retention kill times.' },
      { label: 'Community Odor & Air Check', description: 'Routine ammonia and odor checks protect workers and adjacent households.' },
    ],
  },
  carbon_mrv_genetics: {
    hypothesisLabel: 'MRV, Factor & Efficiency Hypothesis',
    sampleALabel: 'Population / Sensor / Site Network Criteria',
    sampleBLabel: 'Reference Validation & Error Bound Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., IPCC (2019) / Goopy' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Sub-Saharan / SEA' },
      { key: 'method', label: 'MRV / Genomic Method', type: 'text', placeholder: 'LMD / Sentinel-2 / RFI' },
      { key: 'accuracy', label: 'Precision / Intensity Cut', type: 'text', placeholder: 'R²=0.88, -14% CO2e/kg' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'High uncertainty in tropics' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Monitoring & Herd Data)',
      title: 'Sensor, Trait Recording & Activity Inventory Log',
      addLabel: 'Add Site / Cohort',
      columns: [
        { key: 'nodeId', label: 'Site / Animal ID', type: 'text', placeholder: 'MRV-01', mono: true },
        { key: 'sampleN', label: 'Obs / Heads (#)', type: 'number', placeholder: '40', min: '0' },
        { key: 'rawMetric', label: 'Raw Reading / Ym', type: 'number', placeholder: '6.8', step: '0.01', min: '0' },
        { key: 'mrvCost', label: 'Cost ($/unit)', type: 'number', placeholder: '12.5', step: '0.1', min: '0' },
        { key: 'coveragePct', label: 'Coverage (%)', type: 'number', placeholder: '94', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Validation & Intensity)',
      title: 'Reference Agreement, Uncertainty & Emission Shift',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'valId', label: 'Batch / Run ID', type: 'text', placeholder: 'VAL-01', mono: true },
        { key: 'baseVal', label: 'Tier 1 / Base', type: 'number', placeholder: '2.9', step: '0.01', min: '0' },
        { key: 'newVal', label: 'Tier 2/3 / Obs', type: 'number', placeholder: '2.1', step: '0.01', min: '0' },
        { key: 'errorPct', label: 'RMSE / ±CI (%)', type: 'number', placeholder: '8.5', step: '0.1', min: '0' },
        { key: 'rSquared', label: 'R² / Score', type: 'number', placeholder: '0.89', step: '0.01', min: '0', max: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sampleN', label: 'Total Obs / Heads', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'coveragePct', label: 'Mean Data Coverage', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Intensity / Factor Δ' },
      { kind: 'avg', source: 'downstream', key: 'errorPct', label: 'Mean Uncertainty (±%)', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National GHG Inventory Focal Point', roleResponsibility: 'Tier 2/3 methodology alignment and official emissions reporting', coordinationCadence: 'Quarterly' },
      { organization: 'Remote Sensing / Lab Partner', roleResponsibility: 'Sensor calibration, satellite scripts, and ground-truth reference checks', coordinationCadence: 'Monthly' },
      { organization: 'Participating Cooperatives', roleResponsibility: 'Herd tagging, calving dates, and field-level activity logs', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Monte Carlo Uncertainty Disclosure', description: 'Every regional factor and remote-sensing map reports 95% confidence bounds.' },
      { label: 'Open-Source Reproducibility', description: 'Validation datasets and emission equations documented without black-box lock-in.' },
      { label: 'Farmer Data Privacy & Ownership', description: 'Exact farm coordinates masked publicly while retaining audit traceability.' },
      { label: 'Non-Punitive Supply Chain Support', description: 'Smallholders flagged by alerts receive technical remediation before exclusion.' },
    ],
  },
  carbon_finance_policy: {
    hypothesisLabel: 'Carbon Market, Policy & Finance Hypothesis',
    sampleALabel: 'Jurisdiction / Portfolio / Mechanism Criteria',
    sampleBLabel: 'Financial Stress-Test & Equity Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Bank / Verra (2023)' },
      { key: 'region', label: 'Region / Market', type: 'text', placeholder: 'e.g., Global South / VCM' },
      { key: 'instrument', label: 'Credit / Finance / Policy', type: 'text', placeholder: 'PES / AMC / SLL / tax' },
      { key: 'performance', label: 'Abatement & Leverage', type: 'text', placeholder: '3.2× leverage, $18/t' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder transaction cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Capital & Design)',
      title: 'Instrument Structure, Costs & Abatement Volume Log',
      addLabel: 'Add Mechanism Case',
      columns: [
        { key: 'caseId', label: 'Program / Pool ID', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'capitalM', label: 'Capital / Pool ($M)', type: 'number', placeholder: '12.5', step: '0.1', min: '0' },
        { key: 'abateKt', label: 'Abatement (ktCO2e)', type: 'number', placeholder: '180', step: '1', min: '0' },
        { key: 'txCostUsd', label: 'MRV/Tx ($/t)', type: 'number', placeholder: '4.2', step: '0.1', min: '0' },
        { key: 'leverage', label: 'Leverage (×)', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Equity & Resilience)',
      title: 'Farmer Share, Adoption & Risk Outcome Log',
      addLabel: 'Add Scenario / Outcome',
      columns: [
        { key: 'scenId', label: 'Scenario / Group', type: 'text', placeholder: 'SCN-01', mono: true },
        { key: 'baseRate', label: 'Base Uptake/Risk (%)', type: 'number', placeholder: '22', step: '0.1', min: '0', max: '100' },
        { key: 'endRate', label: 'Target Uptake/Risk (%)', type: 'number', placeholder: '64', step: '0.1', min: '0', max: '100' },
        { key: 'farmerShare', label: 'Farmer Share (%)', type: 'number', placeholder: '70', step: '0.1', min: '0', max: '100' },
        { key: 'bcr', label: 'BCR / SROI (×)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'abateKt', label: 'Total Abatement', unit: ' ktCO2e', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'txCostUsd', label: 'Mean MRV / Tx Cost', unit: ' $/t', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'farmerShare', label: 'Mean Farmer Share', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean BCR / SROI', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Carbon Registry / Green Finance Lead', roleResponsibility: 'Methodology validation, KPI step-down covenants, and credit issuance', coordinationCadence: 'Quarterly' },
      { organization: 'Ministry of Agriculture & Environment', roleResponsibility: 'NDC alignment, corresponding adjustments, and fiscal incentive design', coordinationCadence: 'Semi-annual' },
      { organization: 'Smallholder Aggregation Entity', roleResponsibility: 'Equitable payout distribution, farmer contracting, and grievance desk', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Anti-Double-Counting & NDC Integrity', description: 'Credits reconciled clearly against national inventories and corporate claims.' },
      { label: 'Equitable Revenue Sharing Floor', description: 'Majority net carbon or PES proceeds transferred directly to participating farmers.' },
      { label: 'Free, Prior & Informed Consent (FPIC)', description: 'Long-term contract clauses explained in plain local language before signing.' },
      { label: 'Grievance & Exit Mechanism', description: 'Accessible dispute resolution without punitive land-loss clauses.' },
    ],
  },
};

export function buildCluster2Config(spec: Cluster2ConfigSpec): ProjectInstrumentConfig {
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
