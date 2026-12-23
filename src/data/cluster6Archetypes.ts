import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster6Archetype =
  | 'tropical_forage_feed'
  | 'precision_ration_additives'
  | 'genetics_genomics_breeding'
  | 'reproduction_art'
  | 'roadmap_systems';

export interface Cluster6ConfigSpec {
  slug: string;
  archetype: Cluster6Archetype;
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

const ARCHETYPES: Record<Cluster6Archetype, Tpl> = {
  tropical_forage_feed: {
    hypothesisLabel: 'Forage Agronomy & Preservation Hypothesis',
    sampleALabel: 'Plot / Cultivar / Silage Module Criteria',
    sampleBLabel: 'Nutritional Assay & Intake Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Tropical Grasslands' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Humid / Marginal' },
      { key: 'species', label: 'Forage / Preservation', type: 'text', placeholder: 'Indigofera / Brachiaria / Hay' },
      { key: 'yield', label: 'DM, CP & Loss Result', type: 'text', placeholder: '18 t DM/ha, 22% CP' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Dry-season persistence' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Plot & Biomass)',
      title: 'Cultivar / Preservation Yield, Water & Cost Log',
      addLabel: 'Add Plot / Batch',
      columns: [
        { key: 'plotId', label: 'Plot / Silo ID', type: 'text', placeholder: 'FOR-01', mono: true },
        { key: 'dmYield', label: 'DM Yield (t/ha)', type: 'number', placeholder: '16.5', step: '0.1', min: '0' },
        { key: 'cpPct', label: 'Crude Protein (%)', type: 'number', placeholder: '18.2', step: '0.1', min: '0', max: '100' },
        { key: 'lossPct', label: 'Loss / Spoil (%)', type: 'number', placeholder: '6.5', step: '0.1', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/kg DM)', type: 'number', placeholder: '0.09', step: '0.01', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Animal & Margin)',
      title: 'Intake, Milk/ADG Response & Substitution Log',
      addLabel: 'Add Feeding Row',
      columns: [
        { key: 'grpId', label: 'Herd / Group', type: 'text', placeholder: 'GRP-01', mono: true },
        { key: 'baseVal', label: 'Control Output', type: 'number', placeholder: '9.0', step: '0.1', min: '0' },
        { key: 'newVal', label: 'Forage Output', type: 'number', placeholder: '11.4', step: '0.1', min: '0' },
        { key: 'subPct', label: 'Import Replaced (%)', type: 'number', placeholder: '40', step: '0.5', min: '0', max: '100' },
        { key: 'savingUsd', label: 'Savings ($/cow/m)', type: 'number', placeholder: '34', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'dmYield', label: 'Mean DM Yield', unit: ' t/ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean CP Content', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Animal Output Δ' },
      { kind: 'avg', source: 'downstream', key: 'subPct', label: 'Mean Import Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Forage Research & Seed Nursery', roleResponsibility: 'Agronomy plots, germination checks, and clean cutting multiplication', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Dairy/Beef Farms', roleResponsibility: 'Plot management, harvest timing, and daily intake/milk recording', coordinationCadence: 'Daily' },
      { organization: 'Feed Chemistry Lab', roleResponsibility: 'DM, CP, NDF/ADF, anti-nutrient, and mycotoxin screening', coordinationCadence: 'Bi-weekly' },
    ],
    defaultEthics: [
      { label: 'Anti-Nutrient & Toxin Clearance', description: 'Mimosine, HCN, oxalate, and aflatoxin capped below toxicity limits.' },
      { label: 'Non-Invasive Species Check', description: 'Introduced forage cultivars cleared against local ecological invasiveness.' },
      { label: 'Sustainable Water Withdrawal', description: 'Drip/hydroponic units avoid depleting household drinking aquifers.' },
      { label: 'Plastic Wrap Recovery Plan', description: 'Silage/haylage film collected for recycling instead of field burning.' },
    ],
  },
  precision_ration_additives: {
    hypothesisLabel: 'Ration & Additive Efficiency Hypothesis',
    sampleALabel: 'Cattle Cohort & Ration Treatment Criteria',
    sampleBLabel: 'Rumen, Blood & Milk Composition Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci. Tech.' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropics / Global' },
      { key: 'input', label: 'Ration / Additive', type: 'text', placeholder: 'RP-AA / DFM / Enzyme / TMR' },
      { key: 'gain', label: 'Output & pH Effect', type: 'text', placeholder: '+1.8 L/d, +0.25% fat' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Local ingredient cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Diet Formulation)',
      title: 'Ration Specification, Dose & Stability Log',
      addLabel: 'Add Diet Arm',
      columns: [
        { key: 'armId', label: 'Diet / Batch ID', type: 'text', placeholder: 'TMR-01', mono: true },
        { key: 'treatment', label: 'Treatment', type: 'select', options: ['Control', 'Formula A', 'Formula B', 'Local Opt.'] },
        { key: 'dmiKg', label: 'DMI (kg/d)', type: 'number', placeholder: '13.2', step: '0.1', min: '0' },
        { key: 'costDay', label: 'Cost ($/cow/d)', type: 'number', placeholder: '2.10', step: '0.01', min: '0' },
        { key: 'qcScore', label: 'PDI / pH / QC', type: 'number', placeholder: '6.3', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Metabolic & Output)',
      title: 'Milk Solids, ADG, Rumen Safety & IOFC Log',
      addLabel: 'Add Trial Row',
      columns: [
        { key: 'cowId', label: 'Cohort / Cow', type: 'text', placeholder: 'COW-01', mono: true },
        { key: 'baseVal', label: 'Baseline Output', type: 'number', placeholder: '11.0', step: '0.1', min: '0' },
        { key: 'newVal', label: 'Trial Output', type: 'number', placeholder: '13.4', step: '0.1', min: '0' },
        { key: 'solidPct', label: 'Fat / Protein %', type: 'number', placeholder: '3.6', step: '0.01', min: '0' },
        { key: 'iofc', label: 'IOFC ($/cow/d)', type: 'number', placeholder: '3.25', step: '0.05' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'dmiKg', label: 'Mean DMI', unit: ' kg/d', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'costDay', label: 'Mean Ration Cost', unit: ' $/d', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Yield / Gain Δ' },
      { kind: 'avg', source: 'downstream', key: 'iofc', label: 'Mean IOFC Margin', unit: ' $/d', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Nutrition Team', roleResponsibility: 'NRC/local ration balancing, mineral mapping, and lab QC checks', coordinationCadence: 'Bi-weekly' },
      { organization: 'Feed Mill / Cooperative Mixer', roleResponsibility: 'Batch precision weighing, pellet/FTMR QC, and stability logs', coordinationCadence: 'Weekly' },
      { organization: 'Enrolled Dairy / Beef Farms', roleResponsibility: 'Bunk refusal logs, body condition scoring, and milk/weight records', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Rumen Health & Acidosis Monitoring', description: 'SARA checks and effective-fiber floors protect animal comfort.' },
      { label: 'Safe Mineral & Salt Upper Limits', description: 'Negative-DCAD and micro-mineral doses verified via blood/urine tests.' },
      { label: 'Transparent Feed Label Disclosure', description: 'Moisture, CP, and binder percentages disclosed on cooperative bags.' },
      { label: 'Humane Calf Weaning Standard', description: 'Plant milk replacers keep pre-wean growth and hydration within safe curves.' },
    ],
  },
  genetics_genomics_breeding: {
    hypothesisLabel: 'Genetic Gain & Diversity Hypothesis',
    sampleALabel: 'Population / Breed / Nucleus Criteria',
    sampleBLabel: 'Genotype, Phenotype & Meat/Milk Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Genet. Sel. Evol. (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Tropical / LMIC' },
      { key: 'breed', label: 'Breed / Method', type: 'text', placeholder: 'Bos indicus / Gyr×HF / SNP' },
      { key: 'result', label: 'EBV, FCR & Diversity', type: 'text', placeholder: 'r=0.62, F<0.03, +12% yield' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder recording lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Population & Genotyping)',
      title: 'Sire Line, Pedigree & Inbreeding Audit Log',
      addLabel: 'Add Cohort / Sire',
      columns: [
        { key: 'popId', label: 'Breed / Line ID', type: 'text', placeholder: 'GEN-01', mono: true },
        { key: 'heads', label: 'Animals (#)', type: 'number', placeholder: '85', min: '0' },
        { key: 'fCoeff', label: 'Mean F Coeff.', type: 'number', placeholder: '0.025', step: '0.001', min: '0', max: '1' },
        { key: 'chipCost', label: 'Test Cost ($/hd)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'gebvAcc', label: 'GEBV / Acc. (r)', type: 'number', placeholder: '0.64', step: '0.01', min: '0', max: '1' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Trait Performance)',
      title: 'Yield, Heat Tolerance, Carcass & Resilience Log',
      addLabel: 'Add Trait Row',
      columns: [
        { key: 'trtId', label: 'Cross / Group', type: 'text', placeholder: 'CRS-01', mono: true },
        { key: 'baseVal', label: 'Base Breed Perf.', type: 'number', placeholder: '2100', step: '10', min: '0' },
        { key: 'newVal', label: 'Improved Perf.', type: 'number', placeholder: '2850', step: '10', min: '0' },
        { key: 'thiSlope', label: 'Resilience / Dress%', type: 'number', placeholder: '53.5', step: '0.1', min: '0' },
        { key: 'gainYr', label: 'Gain / Yr (%)', type: 'number', placeholder: '2.4', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'heads', label: 'Animals Profiled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'fCoeff', label: 'Mean Inbreeding (F)', unit: '', digits: 3 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Trait Output Δ' },
      { kind: 'avg', source: 'downstream', key: 'gainYr', label: 'Mean Annual Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Nucleus Breeding Center', roleResponsibility: 'Performance recording, bull testing, and disease-free sire placement', coordinationCadence: 'Quarterly' },
      { organization: 'University Genomics Lab', roleResponsibility: 'SNP arrays, imputation, diversity indices, and inbreeding mating plans', coordinationCadence: 'Semi-annual' },
      { organization: 'Village Breeder Associations', roleResponsibility: 'Ear-tag pedigree logs, calving weights, and bull rotation governance', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Inbreeding Ceiling (<1%/gen)', description: 'Rotation plans prevent genetic bottlenecks in closed village populations.' },
      { label: 'Indigenous Germplasm Sovereignty', description: 'Local breeder communities share ownership and benefits of native genetic data.' },
      { label: 'Health-Certified Sire Placement', description: 'All bulls screened free of brucellosis, BVD, and trichomoniasis before lease.' },
      { label: 'Humane Meat Quality Sampling', description: 'Carcass tenderness assays sourced from routine certified abattoirs.' },
    ],
  },
  reproduction_art: {
    hypothesisLabel: 'Reproductive Efficiency & ART Hypothesis',
    sampleALabel: 'Cow/Bull/AI Station Sample Criteria',
    sampleBLabel: 'Pregnancy, Semen & LN2 Quality Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Theriogenology (2023)' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'e.g., Rural Tropics' },
      { key: 'tech', label: 'Repro / ART Method', type: 'text', placeholder: 'Sexed / Ovsynch / ET / PAG' },
      { key: 'cr', label: 'CR% & Days Open', type: 'text', placeholder: '56% CR, -32 d open' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'LN2 cold-chain / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Protocol & Inputs)',
      title: 'Semen, LN2, Hormone & Device Deployment Log',
      addLabel: 'Add Station Batch',
      columns: [
        { key: 'stnId', label: 'Station / Herd', type: 'text', placeholder: 'REP-01', mono: true },
        { key: 'events', label: 'AI / Checks (#)', type: 'number', placeholder: '65', min: '0' },
        { key: 'costUnit', label: 'Cost ($/dose/chk)', type: 'number', placeholder: '14.5', step: '0.5', min: '0' },
        { key: 'detectPct', label: 'Heat / Viab. (%)', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
        { key: 'ln2Pass', label: 'Cold-Chain (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Conception Outcomes)',
      title: 'Pregnancy Rate, Female Share & Days-Open Log',
      addLabel: 'Add Result Row',
      columns: [
        { key: 'resId', label: 'Cohort ID', type: 'text', placeholder: 'PREG-01', mono: true },
        { key: 'baseCr', label: 'Baseline CR (%)', type: 'number', placeholder: '34', step: '0.1', min: '0', max: '100' },
        { key: 'newCr', label: 'Protocol CR (%)', type: 'number', placeholder: '56', step: '0.1', min: '0', max: '100' },
        { key: 'daysCut', label: 'Days Open Cut', type: 'number', placeholder: '30', min: '0' },
        { key: 'costPreg', label: 'Cost / Preg ($)', type: 'number', placeholder: '28', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'events', label: 'Total AI / Checks', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'ln2Pass', label: 'Mean Cold-Chain Pass', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCr', nextKey: 'newCr', label: 'Conception Rate Δ' },
      { kind: 'avg', source: 'downstream', key: 'costPreg', label: 'Mean Cost / Preg', unit: ' $', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Regional AI / Cryobank Center', roleResponsibility: 'Frozen/sexed semen QA, LN2 tank dispatch, and embryo vitrification', coordinationCadence: 'Monthly' },
      { organization: 'Field AI Technicians & Vets', roleResponsibility: 'Synchronization, BSE, ultrasound/PAG diagnosis, and accurate thaw SOPs', coordinationCadence: 'Weekly' },
      { organization: 'Smallholder Dairy/Beef Herds', roleResponsibility: 'Estrus observation, BCS targets, and calving date logging', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'LN2 Cryogenic Safety SOP', description: 'Protective gloves, ventilated transit, and tank pressure monitoring enforced.' },
      { label: 'Non-Distress Hormone & ET Use', description: 'Licensed veterinary oversight governs Ovsynch, CIDR, and embryo transfer.' },
      { label: 'Clear Genetic Quality Labeling', description: 'Straw breed, sire ID, and sexed accuracy stated transparently to farmers.' },
      { label: 'Rare Breed Cryobank Redundancy', description: 'Endangered germplasm stored across 2 geographically separated banks.' },
    ],
  },
  roadmap_systems: {
    hypothesisLabel: 'National Roadmap & Self-Reliance Hypothesis',
    sampleALabel: 'Regional Pillar / Program Scope Criteria',
    sampleBLabel: 'Phased Target & Financing Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., FAO / National Plan' },
      { key: 'region', label: 'Jurisdiction', type: 'text', placeholder: 'e.g., National / Basin' },
      { key: 'lever', label: 'Roadmap Lever', type: 'text', placeholder: 'Nucleus / Seed / Feed hub' },
      { key: 'target', label: '15-Yr Target Outcome', type: 'text', placeholder: '-40% import, +35% yield' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Budget sequencing' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Investment Phases)',
      title: 'Program Pillar, Capital & Target Capacity Log',
      addLabel: 'Add Pillar Phase',
      columns: [
        { key: 'pilId', label: 'Phase / Pillar ID', type: 'text', placeholder: 'RD-01', mono: true },
        { key: 'capexM', label: 'Budget ($M)', type: 'number', placeholder: '15.0', step: '0.5', min: '0' },
        { key: 'farmsK', label: 'Farms (k)', type: 'number', placeholder: '25', step: '1', min: '0' },
        { key: 'years', label: 'Horizon (yrs)', type: 'number', placeholder: '5', min: '1' },
        { key: 'leverage', label: 'Co-Finance (×)', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Macro Targets)',
      title: 'Import Substitution, Yield & BCR Trajectory Log',
      addLabel: 'Add Target Row',
      columns: [
        { key: 'tgtId', label: 'Milestone Year', type: 'text', placeholder: '2035', mono: true },
        { key: 'baseVal', label: 'Baseline Yield/Ratio', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Target Yield/Ratio', type: 'number', placeholder: '74', step: '0.5', min: '0' },
        { key: 'impCutPct', label: 'Import Cut (%)', type: 'number', placeholder: '38', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Macro BCR (×)', type: 'number', placeholder: '3.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capexM', label: 'Total Planned Budget', unit: ' $M', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'farmsK', label: 'Total Farms Reached', unit: 'k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Self-Reliance Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Macro BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Ministry of Agriculture Planning', roleResponsibility: 'National breeding policy, feed zoning, and sovereign budget lines', coordinationCadence: 'Semi-annual' },
      { organization: 'Private Feed & Dairy Off-Takers', roleResponsibility: 'Matched investments, contract buying, and processing demand signals', coordinationCadence: 'Quarterly' },
      { organization: 'Cooperative & Research Consortium', roleResponsibility: 'Nucleus center stewardship, seed banks, and open KPI dashboards', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Public Open-Access KPI Dashboard', description: 'Annual budget disbursements and farm outcomes audited publicly.' },
      { label: 'Smallholder Equity Priority', description: 'Minimum 60% public breeding/seed benefits reserved for 1–5 cow households.' },
      { label: 'No Genetic Monopolization', description: 'National nucleus genetics accessible without restrictive royalty locks.' },
      { label: 'Climate & Land-Use Guardrails', description: 'Feed expansion excludes deforestation and peatland drainage.' },
    ],
  },
};

export function buildCluster6Config(spec: Cluster6ConfigSpec): ProjectInstrumentConfig {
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
