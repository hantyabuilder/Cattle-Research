import {
  InstrumentColumnDef,
  MetricAggregation,
  ProjectInstrumentConfig,
} from '../types/projectInstruments';

export type Cluster1Archetype =
  | 'nutrition_cohort'
  | 'forage_feeding'
  | 'cold_chain_quality'
  | 'genetics_breeding'
  | 'health_calf_barn'
  | 'policy_economics_coop'
  | 'sustainability_climate';

export interface Cluster1ConfigSpec {
  slug: string;
  archetype: Cluster1Archetype;
  titleShort: string;
  gapHint: string;
  questionHint: string;
  hypothesisHint: string;
  sampleADefault: string;
  sampleBDefault: string;
  upstreamTitle?: string;
  downstreamTitle?: string;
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

const ARCHETYPES: Record<Cluster1Archetype, ArchetypeTemplate> = {
  nutrition_cohort: {
    hypothesisLabel: 'Nutrition Intervention Hypothesis',
    sampleALabel: 'Supply / Distribution Unit Sample Criteria',
    sampleBLabel: 'Target Beneficiary Cohort Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Neumann et al. (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., East Africa / SEA' },
      { key: 'intervention', label: 'Dairy / Nutrition Model', type: 'text', placeholder: 'Fresh milk / school feeding' },
      { key: 'outcome', label: 'Nutrition / Health Effect', type: 'text', placeholder: 'HAZ, Hb, B12, DDS delta' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Missing local cold-chain cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Supply & Quality)',
      title: 'Fresh Milk Delivery & Safety Batch Log',
      addLabel: 'Add Supply Batch',
      columns: [
        { key: 'unitId', label: 'Hub / School ID', type: 'text', placeholder: 'SCH-01', mono: true },
        { key: 'litersPlanned', label: 'Planned (L/wk)', type: 'number', placeholder: '120', step: '0.1', min: '0' },
        { key: 'litersDelivered', label: 'Delivered (L/wk)', type: 'number', placeholder: '115', step: '0.1', min: '0' },
        { key: 'proteinPct', label: 'Milk Protein (%)', type: 'number', placeholder: '3.4', step: '0.1', min: '0', max: '10' },
        { key: 'tempC', label: 'Delivery Temp (°C)', type: 'number', placeholder: '4.5', step: '0.1' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cohort Outcomes)',
      title: 'Beneficiary Intake & Nutrition Trajectory Log',
      addLabel: 'Add Cohort Record',
      columns: [
        { key: 'cohortId', label: 'Cohort / Site ID', type: 'text', placeholder: 'COH-01', mono: true },
        { key: 'intakeMl', label: 'Daily Intake (mL)', type: 'number', placeholder: '200', min: '0' },
        { key: 'baseScore', label: 'Baseline Metric', type: 'number', placeholder: '-1.8', step: '0.01' },
        { key: 'endScore', label: 'Endline Metric', type: 'number', placeholder: '-1.2', step: '0.01' },
        { key: 'compliance', label: 'Adherence (%)', type: 'number', placeholder: '92', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'litersDelivered', label: 'Total Milk Delivered', unit: ' L/wk', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'proteinPct', label: 'Mean Milk Protein', unit: '%', digits: 2 },
      { kind: 'mean_diff', source: 'downstream', baseKey: 'baseScore', nextKey: 'endScore', label: 'Avg Outcome Shift', unit: '', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'compliance', label: 'Mean Adherence', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Dairy Cooperative', roleResponsibility: 'Fresh milk aggregation, pasteurization, and quality certification', coordinationCadence: 'Daily delivery' },
      { organization: 'School / Health Post Committee', roleResponsibility: 'Chilled storage, serving logs, and beneficiary attendance tracking', coordinationCadence: 'Weekly' },
      { organization: 'District Health & Nutrition Office', roleResponsibility: 'Anthropometric/biomarker audits and referral pathways', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Informed Consent / Parental Assent', description: 'Signed consent obtained from mothers/guardians prior to intake or biomarker tracking.' },
      { label: 'Food Safety & Pasteurization Release', description: 'Every batch meets temperature, microbiological, and antibiotic-free clearance.' },
      { label: 'Allergy & Lactose Screening', description: 'Alternative fortified protein ration available for lactose-intolerant participants.' },
      { label: 'Data Anonymization Protocol', description: 'Participant records coded with non-identifying cohort IDs prior to analysis.' },
    ],
  },
  forage_feeding: {
    hypothesisLabel: 'Nutrition & Ration Performance Hypothesis',
    sampleALabel: 'Livestock / Plot Treatment Group Criteria',
    sampleBLabel: 'Feed / Water Assay Sample Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Mwangi et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'ration', label: 'Forage / Supplement Type', type: 'text', placeholder: 'Legume / mineral / silage' },
      { key: 'milkImpact', label: 'Yield & Quality Effect', type: 'text', placeholder: '+L/day, % protein, CLA' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Seasonal cost & adoption' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Diet & Input Quality)',
      title: 'Ration Formulation & Input Analysis Log',
      addLabel: 'Add Ration Lot',
      columns: [
        { key: 'lotId', label: 'Lot / Plot ID', type: 'text', placeholder: 'RAT-01', mono: true },
        { key: 'treatment', label: 'Diet / Regime', type: 'select', options: ['Control', 'Treatment A', 'Treatment B', 'Mixed'] },
        { key: 'dmIntake', label: 'DMI / Supply (kg/d)', type: 'number', placeholder: '12.4', step: '0.1', min: '0' },
        { key: 'cpPct', label: 'CP / Active (%)', type: 'number', placeholder: '15.2', step: '0.1', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/day)', type: 'number', placeholder: '1.85', step: '0.01', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Lactation Response)',
      title: 'Milk Output & Composition Response Log',
      addLabel: 'Add Animal Record',
      columns: [
        { key: 'cowId', label: 'Herd / Cow ID', type: 'text', placeholder: 'COW-01', mono: true },
        { key: 'baseYield', label: 'Baseline Yield (L/d)', type: 'number', placeholder: '8.5', step: '0.1', min: '0' },
        { key: 'trialYield', label: 'Trial Yield (L/d)', type: 'number', placeholder: '11.2', step: '0.1', min: '0' },
        { key: 'proteinPct', label: 'Protein / Solid (%)', type: 'number', placeholder: '3.45', step: '0.01', min: '0' },
        { key: 'iofc', label: 'IOFC ($/cow/d)', type: 'number', placeholder: '2.90', step: '0.01' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean CP / Concentration', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseYield', nextKey: 'trialYield', label: 'Yield Change' },
      { kind: 'avg', source: 'downstream', key: 'proteinPct', label: 'Mean Milk Solids', unit: '%', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'iofc', label: 'Mean IOFC Margin', unit: ' $/d', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Smallholder Dairy Farmers', roleResponsibility: 'On-farm feeding compliance, daily milk recording, and storage care', coordinationCadence: 'Daily' },
      { organization: 'Animal Nutrition Laboratory', roleResponsibility: 'Proximate, fiber, mineral, and milk composition assays', coordinationCadence: 'Bi-weekly' },
      { organization: 'Livestock Extension Service', roleResponsibility: 'Ration balancing demonstrations and forage seed distribution', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'IACUC / Animal Welfare Approval', description: 'Non-invasive feeding and sampling protocol approved for lactating cows.' },
      { label: 'Safe Upper-Limit Verification', description: 'Mineral, urea, or additive doses capped below toxicity thresholds.' },
      { label: 'Clean Water Provision Guarantee', description: 'Ad libitum clean drinking water verified for all treatment and control animals.' },
      { label: 'Farmer Compensation for Trial Loss', description: 'Contingency stipend covers any temporary milk drop in control/trial groups.' },
    ],
  },
  cold_chain_quality: {
    hypothesisLabel: 'Cold-Chain & Quality Hypothesis',
    sampleALabel: 'Collection Point / Hardware Unit Criteria',
    sampleBLabel: 'Milk Quality Batch Sampling Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ndambi et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical Rural' },
      { key: 'tech', label: 'Chilling / Safety Method', type: 'text', placeholder: 'Solar chiller / HTST / kit' },
      { key: 'effect', label: 'Loss / Safety Reduction', type: 'text', placeholder: '% spoilage, log CFU drop' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'O&M / off-grid cost gap' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Equipment & Reception)',
      title: 'Cold-Chain Operations & Throughput Log',
      addLabel: 'Add Hub Log',
      columns: [
        { key: 'hubId', label: 'Unit / VMCC ID', type: 'text', placeholder: 'HUB-01', mono: true },
        { key: 'volumeL', label: 'Throughput (L/d)', type: 'number', placeholder: '450', step: '1', min: '0' },
        { key: 'energyCost', label: 'Unit Cost ($/L)', type: 'number', placeholder: '0.03', step: '0.001', min: '0' },
        { key: 'baseLoss', label: 'Baseline Loss (%)', type: 'number', placeholder: '14', step: '0.1', min: '0', max: '100' },
        { key: 'postLoss', label: 'Trial Loss (%)', type: 'number', placeholder: '2.5', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Lab & Safety Assurance)',
      title: 'Microbiological, Residue & Shelf-Life Assay Log',
      addLabel: 'Add Lab Assay',
      columns: [
        { key: 'sampleId', label: 'Batch ID', type: 'text', placeholder: 'BAT-01', mono: true },
        { key: 'tempC', label: 'Hold Temp (°C)', type: 'number', placeholder: '4.0', step: '0.1' },
        { key: 'qualityVal', label: 'Key Assay Value', type: 'number', placeholder: '3.2', step: '0.01', min: '0' },
        { key: 'shelfDays', label: 'Shelf Life (days)', type: 'number', placeholder: '7', step: '0.5', min: '0' },
        { key: 'passFlag', label: 'Spec Result', type: 'select', options: ['Pass', 'Borderline', 'Fail'] },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volumeL', label: 'Total Throughput', unit: ' L/d', digits: 0 },
      { kind: 'delta_pct', source: 'upstream', baseKey: 'baseLoss', nextKey: 'postLoss', label: 'Loss Rate Shift' },
      { kind: 'avg', source: 'upstream', key: 'energyCost', label: 'Mean Unit Cost', unit: ' $/L', digits: 3 },
      { kind: 'avg', source: 'downstream', key: 'shelfDays', label: 'Mean Shelf Life', unit: ' days', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Milk Collection Center', roleResponsibility: 'Reception grading, cooling log maintenance, and CIP cleaning', coordinationCadence: 'Daily' },
      { organization: 'Food Safety & Accredited Lab', roleResponsibility: 'TPC, coliform, AFM1, and antibiotic residue verification', coordinationCadence: 'Weekly' },
      { organization: 'Equipment / Solar Service Partner', roleResponsibility: 'Preventive maintenance, spare parts, and operator training', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Mandatory Rejection of Unsafe Milk', description: 'Batches failing acidity, residue, or toxin screens never enter human consumption.' },
      { label: 'Food-Grade Equipment Verification', description: 'All contact surfaces certified SS-304 or approved food-grade polymers.' },
      { label: 'Transparent Test Disclosure', description: 'Farmers receive printed/SMS quality results before price deductions.' },
      { label: 'CIP Effluent Safe Disposal', description: 'Sanitizer rinse water routed away from drinking wells and surface streams.' },
    ],
  },
  genetics_breeding: {
    hypothesisLabel: 'Genetic & Breeding Performance Hypothesis',
    sampleALabel: 'Breed / Cohort Population Criteria',
    sampleBLabel: 'Reproductive & Recording Unit Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Pryce et al. (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Brazil / India / SEA' },
      { key: 'breed', label: 'Breed / Strategy', type: 'text', placeholder: 'Girolando / A2 / AI protocol' },
      { key: 'gain', label: 'Genetic / Fertility Gain', type: 'text', placeholder: 'Yield, CR%, THI tolerance' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder pedigree gap' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Breeding & AI Inputs)',
      title: 'Genotype, Breed Group & Service Record Log',
      addLabel: 'Add Breeding Record',
      columns: [
        { key: 'herdId', label: 'Herd / Bull ID', type: 'text', placeholder: 'BRD-01', mono: true },
        { key: 'breedClass', label: 'Genetic Class', type: 'select', options: ['Local', 'F1 Cross', 'Girolando', 'A2A2 Verified'] },
        { key: 'services', label: 'Services / AI (#)', type: 'number', placeholder: '24', min: '0' },
        { key: 'conceptionPct', label: '1st-Service CR (%)', type: 'number', placeholder: '58', step: '0.1', min: '0', max: '100' },
        { key: 'thi', label: 'Mean THI', type: 'number', placeholder: '74.5', step: '0.1' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Lifetime Output)',
      title: 'Lactation Persistence, Fertility & Resilience Log',
      addLabel: 'Add Cohort Output',
      columns: [
        { key: 'groupId', label: 'Group / Farm ID', type: 'text', placeholder: 'GRP-01', mono: true },
        { key: 'baseYield', label: 'Ref Yield (kg/305d)', type: 'number', placeholder: '2400', step: '10', min: '0' },
        { key: 'obsYield', label: 'Obs Yield (kg/305d)', type: 'number', placeholder: '3150', step: '10', min: '0' },
        { key: 'calvingInt', label: 'Calving Int. (days)', type: 'number', placeholder: '395', min: '0' },
        { key: 'valueRatio', label: 'Net Value ($/cow)', type: 'number', placeholder: '680', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'services', label: 'Total AI / Services', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'conceptionPct', label: 'Mean Conception Rate', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseYield', nextKey: 'obsYield', label: '305d Yield Gain' },
      { kind: 'avg', source: 'downstream', key: 'calvingInt', label: 'Mean Calving Interval', unit: ' d', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Regional AI & Breeding Center', roleResponsibility: 'Semen cold-chain, genomic testing, and sire catalog transparency', coordinationCadence: 'Monthly' },
      { organization: 'Breeders / Smallholder Network', roleResponsibility: 'Estrus reporting, ear-tag pedigree logs, and milk recording', coordinationCadence: 'Weekly' },
      { organization: 'Veterinary University Lab', roleResponsibility: 'Allele genotyping (A1/A2), EBV estimation, and inbreeding control', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Inbreeding Coefficient Safeguard', description: 'Mating plans cap inbreeding increment below 1% per generation.' },
      { label: 'Farmer Ownership of Genetic Data', description: 'Pedigree and SNP results remain accessible to participating farmers.' },
      { label: 'Indigenous Diversity Preservation', description: 'Crossbreeding avoids erasing pure local founder populations.' },
      { label: 'LN2 Handling Safety SOP', description: 'Technicians equipped with cryo-gloves and ventilated storage tanks.' },
    ],
  },
  health_calf_barn: {
    hypothesisLabel: 'Animal Health & Housing Hypothesis',
    sampleALabel: 'Herd / Barn Cohort Criteria',
    sampleBLabel: 'Clinical / Microclimate Measurement Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lago et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Humid Tropics' },
      { key: 'protocol', label: 'Health / Housing Protocol', type: 'text', placeholder: 'CMT / colostrum / vent' },
      { key: 'outcome', label: 'Morbidity / Yield Outcome', type: 'text', placeholder: 'Mortality %, SCC, ΔTHI' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Low-CAPEX smallholder fit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Preventive Intervention)',
      title: 'Protocol Exposure & Barn Environment Log',
      addLabel: 'Add Barn / Herd',
      columns: [
        { key: 'barnId', label: 'Farm / Barn ID', type: 'text', placeholder: 'BRN-01', mono: true },
        { key: 'headCount', label: 'Animals (#)', type: 'number', placeholder: '18', min: '0' },
        { key: 'compliancePct', label: 'SOP Score (%)', type: 'number', placeholder: '88', min: '0', max: '100' },
        { key: 'envMetric', label: 'THI / Brix / Air', type: 'number', placeholder: '71.2', step: '0.1' },
        { key: 'costHead', label: 'Protocol Cost ($/hd)', type: 'number', placeholder: '6.50', step: '0.01', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Clinical & Productivity)',
      title: 'Health Incidence, Growth & Income Outcome Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'cohortId', label: 'Cohort ID', type: 'text', placeholder: 'HLT-01', mono: true },
        { key: 'baseInc', label: 'Baseline Risk (%)', type: 'number', placeholder: '28', step: '0.1', min: '0', max: '100' },
        { key: 'endInc', label: 'Endline Risk (%)', type: 'number', placeholder: '11', step: '0.1', min: '0', max: '100' },
        { key: 'perfGain', label: 'Gain (L/d or g/d)', type: 'number', placeholder: '1.6', step: '0.1' },
        { key: 'netSave', label: 'Net Benefit ($/hd)', type: 'number', placeholder: '85', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headCount', label: 'Total Animals Enrolled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'compliancePct', label: 'Mean SOP Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseInc', nextKey: 'endInc', label: 'Disease / Risk Shift' },
      { kind: 'avg', source: 'downstream', key: 'netSave', label: 'Mean Benefit / Head', unit: ' $', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Local Veterinary Officer / Clinic', roleResponsibility: 'Clinical exams, sample collection, and emergency treatment backup', coordinationCadence: 'Bi-weekly' },
      { organization: 'Participating Dairy Farms', roleResponsibility: 'Daily calf/udder/ventilation logbooks and sanitation execution', coordinationCadence: 'Daily' },
      { organization: 'Agricultural Engineering Advisor', roleResponsibility: 'Airflow, roof overhang, drainage, and bedding ergonomics', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Veterinary Oversight & Pain Relief', description: 'Licensed veterinarian supervises all invasive checks and clinical treatments.' },
      { label: 'Emergency Rescue Treatment Clause', description: 'Sick control animals receive prompt standard care regardless of trial arm.' },
      { label: 'Antimicrobial Stewardship', description: 'Prophylactic antibiotics avoided; withdrawals logged strictly when treated.' },
      { label: 'Worker Safety & Zoonosis Hygiene', description: 'Gloves, boots, and disinfection baths required for field visits.' },
    ],
  },
  policy_economics_coop: {
    hypothesisLabel: 'Economic & Institutional Hypothesis',
    sampleALabel: 'Enterprise / Cooperative Sample Criteria',
    sampleBLabel: 'Household / Market Respondent Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., IFAD / FAO (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., LMIC / SEA' },
      { key: 'model', label: 'Policy / Business Model', type: 'text', placeholder: 'Coop / PPPP / voucher' },
      { key: 'impact', label: 'Economic / Social Result', type: 'text', placeholder: 'Margin %, IRR, WTP, SROI' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Post-grant sustainability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Enterprise & Capital)',
      title: 'Cooperative, Tender or Value-Chain Unit Log',
      addLabel: 'Add Unit / Model',
      columns: [
        { key: 'unitId', label: 'Org / Region ID', type: 'text', placeholder: 'ORG-01', mono: true },
        { key: 'members', label: 'Farmers / Buyers (#)', type: 'number', placeholder: '65', min: '0' },
        { key: 'capexUsd', label: 'Capital / Cost ($k)', type: 'number', placeholder: '42', step: '0.1', min: '0' },
        { key: 'volumeDay', label: 'Volume (L/d)', type: 'number', placeholder: '850', min: '0' },
        { key: 'marginPct', label: 'Gross Margin (%)', type: 'number', placeholder: '22', step: '0.1' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Livelihood & Demand)',
      title: 'Household Income, Trust & Policy KPI Log',
      addLabel: 'Add Impact Row',
      columns: [
        { key: 'siteId', label: 'Market / Site ID', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'baseVal', label: 'Baseline ($ or %)', type: 'number', placeholder: '140', step: '0.1', min: '0' },
        { key: 'endVal', label: 'Target/End ($ or %)', type: 'number', placeholder: '195', step: '0.1', min: '0' },
        { key: 'retentionPct', label: 'Retention / Trust (%)', type: 'number', placeholder: '86', step: '0.1', min: '0', max: '100' },
        { key: 'sroi', label: 'SROI / BCR Ratio', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'members', label: 'Total Participants', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'marginPct', label: 'Mean Gross Margin', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Income / KPI Shift' },
      { kind: 'avg', source: 'downstream', key: 'sroi', label: 'Mean SROI / BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Cooperative / Enterprise Board', roleResponsibility: 'Financial ledgers, member pricing, and governance minutes', coordinationCadence: 'Monthly' },
      { organization: 'Local Government / Public Agency', roleResponsibility: 'Licensing, public procurement tenders, and extension alignment', coordinationCadence: 'Quarterly' },
      { organization: 'Off-Taker / Microfinance Partner', roleResponsibility: 'Working-capital lines, forward contracts, and payment SLAs', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Voluntary Survey & Audit Consent', description: 'Households and enterprises opt in with transparent privacy terms.' },
      { label: 'Conflict-of-Interest Disclosure', description: 'Public/private partner incentives documented independently.' },
      { label: 'Gender & Marginal Farmer Inclusion', description: 'Sampling guarantees representation of landless and women-headed farms.' },
      { label: 'Open Pricing & Benefit Reporting', description: 'Summary benchmarks returned to participating cooperative assemblies.' },
    ],
  },
  sustainability_climate: {
    hypothesisLabel: 'Environmental & Resilience Hypothesis',
    sampleALabel: 'System Boundary / Farm Site Criteria',
    sampleBLabel: 'Shock / Resource Footprint Unit Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gerber et al. (2022)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical Basin' },
      { key: 'method', label: 'LCA / Resilience Method', type: 'text', placeholder: 'IPCC Tier 2 / Water FP' },
      { key: 'intensity', label: 'Footprint / Resilience KPI', type: 'text', placeholder: 'kg CO2e, L/L milk, loss%' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Nutrient-adjusted FU' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Resource Inputs)',
      title: 'Farm Energy, Water & Feed Footprint Log',
      addLabel: 'Add Site Inventory',
      columns: [
        { key: 'siteId', label: 'Site / Farm ID', type: 'text', placeholder: 'ENV-01', mono: true },
        { key: 'fpcmKg', label: 'Output (kg FPCM/yr)', type: 'number', placeholder: '18500', min: '0' },
        { key: 'baseFp', label: 'Baseline Intensity', type: 'number', placeholder: '2.6', step: '0.01', min: '0' },
        { key: 'optFp', label: 'Mitigated Intensity', type: 'number', placeholder: '1.8', step: '0.01', min: '0' },
        { key: 'recyclePct', label: 'Circular / Reuse (%)', type: 'number', placeholder: '45', step: '0.1', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Resilience & Co-Benefits)',
      title: 'Climate Shock Recovery & Nutrient-Adjusted Impact',
      addLabel: 'Add Scenario Row',
      columns: [
        { key: 'scenId', label: 'Scenario / Zone', type: 'text', placeholder: 'SCN-01', mono: true },
        { key: 'shockLossPct', label: 'Shock Loss (%)', type: 'number', placeholder: '9.5', step: '0.1', min: '0', max: '100' },
        { key: 'recoveryDays', label: 'Recovery (days)', type: 'number', placeholder: '18', min: '0' },
        { key: 'nutrIndex', label: 'CO2e / 100g Protein', type: 'number', placeholder: '4.1', step: '0.01', min: '0' },
        { key: 'benefitUsd', label: 'Savings ($/farm/yr)', type: 'number', placeholder: '420', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'fpcmKg', label: 'Total FPCM Modeled', unit: ' kg', digits: 0 },
      { kind: 'delta_pct', source: 'upstream', baseKey: 'baseFp', nextKey: 'optFp', label: 'Footprint Shift' },
      { kind: 'avg', source: 'upstream', key: 'recyclePct', label: 'Mean Circular Reuse', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'recoveryDays', label: 'Mean Recovery Time', unit: ' days', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Watershed / District Environment Office', roleResponsibility: 'Water withdrawal permits, flood alerts, and effluent standards', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Cooperative Cluster', roleResponsibility: 'Metered utility logs, feed inventory, and manure handling data', coordinationCadence: 'Monthly' },
      { organization: 'LCA / Climate Modeling Team', roleResponsibility: 'IPCC Tier-2 emission factors and uncertainty checks', coordinationCadence: 'Bi-monthly' },
    ],
    defaultEthics: [
      { label: 'IPCC / ISO 14044 Allocation Transparency', description: 'Co-product allocation between milk, meat, and manure explicitly documented.' },
      { label: 'No Double-Counting of Credits', description: 'Carbon/water savings reconciled against local cooperative registries.' },
      { label: 'Community Water Priority Safeguard', description: 'Dairy recycling never diverts domestic drinking water sources.' },
      { label: 'Open Uncertainty Bounds Reporting', description: 'Sensitivity ranges published alongside point footprint estimates.' },
    ],
  },
};

export function buildCluster1Config(spec: Cluster1ConfigSpec): ProjectInstrumentConfig {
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
    upstream: {
      ...tpl.upstream,
      title: spec.upstreamTitle ?? tpl.upstream.title,
    },
    downstream: {
      ...tpl.downstream,
      title: spec.downstreamTitle ?? tpl.downstream.title,
    },
    summaryMetrics: tpl.summaryMetrics,
    defaultStakeholders: tpl.defaultStakeholders,
    defaultEthics: tpl.defaultEthics,
  };
}
