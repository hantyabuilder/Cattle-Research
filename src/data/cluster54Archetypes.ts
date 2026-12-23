import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster54Archetype =
  | 'indigenous_conservation_cryo_sires'
  | 'genomics_snp_selection_indexes'
  | 'crossbreeding_tropics_heat_disease'
  | 'traits_udder_tannin_a2_calving'
  | 'registries_treaties_open_roadmap';

export interface Cluster54ConfigSpec {
  slug: string;
  archetype: Cluster54Archetype;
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

const ARCHETYPES: Record<Cluster54Archetype, Tpl> = {
  indigenous_conservation_cryo_sires: {
    hypothesisLabel: 'Indigenous WGS, Bali Roughage, Island Ne, Cryo Banks, Sire Swaps, Subsidies & Heritage Niches Hypothesis',
    sampleALabel: 'Native WGS / Bali Diet / Island Ne / Cryo Vault / Sire Ring / Custodian Pay / Solar Bull / Heritage',
    sampleBLabel: 'Inbreeding Cut %, Ne / Viability / Purebred %, Calving / Survival % & Margin / Price Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Genet. / FAO' },
      { key: 'breed', label: 'Indigenous Breed', type: 'text', placeholder: 'Bali / Madura / Ongole' },
      { key: 'metric', label: 'Diversity Metric', type: 'text', placeholder: 'Ne, F_ROH, straws' },
      { key: 'gain', label: 'Conserve Δ', type: 'text', placeholder: 'Ne >100, +94% viable' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Admixture / power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Breeds & Repositories)',
      title: 'Populations/Straws, Effective Size Ne, Cost $/hd & Track Log',
      addLabel: 'Add Breed / Hub',
      columns: [
        { key: 'brId', label: 'Breed / Village Ring', type: 'text', placeholder: 'IND-01', mono: true },
        { key: 'headN', label: 'Stock / Straws (n)', type: 'number', placeholder: '240', min: '1' },
        { key: 'neVal', label: 'Effective Pop (Ne)', type: 'number', placeholder: '115', min: '1' },
        { key: 'costUsd', label: 'Cost / Pay ($/hd)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'kind', label: 'Strategy', type: 'select', options: ['WGS / Rare Island Ne Census', 'Bali / Native Forage & Culture', 'Cryo Vaults / Solar Bull Stations', 'Sire Rings / Custodian / Heritage Niche'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Diversity & Survival)',
      title: 'Inbreeding/Admixture Cut, Survival/Pure % & Premium/Calv. %',
      addLabel: 'Add Gen Audit',
      columns: [
        { key: 'gaId', label: 'Generation / Yr', type: 'text', placeholder: 'G-2026', mono: true },
        { key: 'baseVal', label: 'Baseline ΔF / Loss', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Managed ΔF / Loss', type: 'number', placeholder: '24', step: '1', min: '0' },
        { key: 'purPct', label: 'Pure / Viable %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'valAdd', label: 'Price / Calv. Lift +%', type: 'number', placeholder: '26', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Genotypes / Straws Logged', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'neVal', label: 'Mean Effective Pop Ne', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Inbreeding / Erosion Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'purPct', label: 'Mean Pure / Viable', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Breeding Elders & Custodians', roleResponsibility: 'Running 24-month bull-exchange schedules and guarding pure native cow nuclei', coordinationCadence: 'Quarterly' },
      { organization: 'National Cryo-Bank Curators', roleResponsibility: 'Storing power-safe duplicate semen/embryos and publishing open breed DNA atlases', coordinationCadence: 'Annual' },
      { organization: 'Artisanal Heritage Buyers', roleResponsibility: 'Paying verified geographic-indication premiums funding in-situ breed survival', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Keep Rare Breeds Alive In Communities', description: 'Pair frozen cryo vaults with thriving farmer-owned living herds.' },
      { label: 'Zero Unregulated Exotic Swamping', description: 'Protect designated native heartlands from unchecked imported semen drift.' },
      { label: 'Prevent Father-Daughter Inbreeding', description: 'Enforce strict 2-year rotational sire swaps across village rings.' },
      { label: 'Honor Cultural Agro-Biodiversity', description: 'Document oral traditions alongside genomic sequences respectfully.' },
    ],
  },
  genomics_snp_selection_indexes: {
    hypothesisLabel: 'Tropical SNP Chips, Beef RFI, Fertility-Yield Tradeoffs, Farmer Indexes, Low-CH4, HSP70 & Multi-Trait Hypothesis',
    sampleALabel: '5k–10k SNP / Beef RFI / Yield–Fertility / Farmer Index / Low-CH4 / HSP70 / Marbling / Hair DNA / Multi-Trait',
    sampleBLabel: 'Cost/RFI/CH4 Cut %, Accuracy r / h2, CR1/Merit +$% & Microbiome Efficiency',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / GSE' },
      { key: 'trait', label: 'Genomic Trait', type: 'text', placeholder: 'RFI / CH4 / HSP70 / Index' },
      { key: 'h2', label: 'h2 / Accuracy', type: 'text', placeholder: 'h2=0.28, r=0.68' },
      { key: 'gain', label: 'Genetic Δ', type: 'text', placeholder: '-14% RFI, +1.8% ΔG' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Chip cost / records' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Genotyping & Phenotypes)',
      title: 'Animals Genotyped, Heritability h2, Cost $/hd & Track Log',
      addLabel: 'Add Genomic Cohort',
      columns: [
        { key: 'gnId', label: 'Cohort / Panel', type: 'text', placeholder: 'SNP-01', mono: true },
        { key: 'animN', label: 'Cattle Phenotyped', type: 'number', placeholder: '420', min: '1' },
        { key: 'h2Val', label: 'Heritability (h2)', type: 'number', placeholder: '0.31', step: '0.02', min: '0', max: '1' },
        { key: 'costUsd', label: 'Assay Cost ($/hd)', type: 'number', placeholder: '16', step: '1', min: '0' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Tropical SNP / Hair-Follicle DNA', 'RFI Efficiency / Rumen Microbiome', 'Low-CH4 / HSP70 Thermotolerance', 'Farmer Index / Multi-Trait Merit'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Selection Response)',
      title: 'Test Cost/RFI/CH4 Cut, EBV Accuracy % & Merit Lift +%',
      addLabel: 'Add EBV Cycle',
      columns: [
        { key: 'ebId', label: 'Cycle / Sire Set', type: 'text', placeholder: 'EBV-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/CH4/RFI', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Selected Metric', type: 'number', placeholder: '45', step: '1', min: '0' },
        { key: 'accPct', label: 'Acc. / Call Rate %', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'merAdd', label: 'Net Merit Gain (+%)', type: 'number', placeholder: '18', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'animN', label: 'Genotyped / Scored Cattle', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Assay Cost', unit: ' $', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / CH4 / RFI Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Accuracy / Call', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Tropical Animal Genomics Labs', roleResponsibility: 'Validating low-cost 5k–10k imputed tropical SNP chips and tail-hair DNA workflows', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder AI Technicians', roleResponsibility: 'Collecting hair cards and matching local cow traits to mobile genomic sire rankings', coordinationCadence: 'Monthly' },
      { organization: 'Farmer Breeding Assemblies', roleResponsibility: 'Weighting docility, fertility, tick tolerance, and longevity ahead of raw peak liters', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Balance Yield with Fertility & Health', description: 'Refuse single-trait yield indexes that cause metabolic collapse in heat.' },
      { label: 'Return Genomic Insights to Villages', description: 'Deliver practical mating advice back to every sampled farm promptly.' },
      { label: 'Non-Invasive Field Sampling', description: 'Prefer tail-hair follicles over painful ear notches or stressful bleeds.' },
      { label: 'Weight Farmer Trait Priorities', description: 'Reflect smallholder docility and feed-thrift values in selection math.' },
    ],
  },
  crossbreeding_tropics_heat_disease: {
    hypothesisLabel: 'Tick/Babesia Markers, Indicus×Taurus Ratio, Sahiwal/Gir, Epigenetics, Heifer Contracts, Climate Shifts & FMD/LSD Hypothesis',
    sampleALabel: 'Tick Genes / Indicus×Taurus / Girolando / Epigenetic / Contract Heifer / Dual-vs-Dairy / 2040 Shift / FMD-LSD',
    sampleBLabel: 'Tick/Severity/Calv. Int Cut %, Survive/Heat Pass %, Milk L/d & 6-Yr Household Net $',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Trop. Anim. Health' },
      { key: 'cross', label: 'Breed / Cross', type: 'text', placeholder: '5/8 Gir×Hol / Sahiwal' },
      { key: 'thi', label: 'Climate / Stress', type: 'text', placeholder: 'THI 78–86 / ticks' },
      { key: 'gain', label: 'Resilience Δ', type: 'text', placeholder: '-65% ticks, +92% surv.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'F2 segregation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Crossbred & Adaptation Trials)',
      title: 'Cows Tracked, THI / Elevation, Exotic % & Track Log',
      addLabel: 'Add Crossbred Group',
      columns: [
        { key: 'cbId', label: 'Cross / District', type: 'text', placeholder: 'CRS-01', mono: true },
        { key: 'cowsN', label: 'Cattle (n)', type: 'number', placeholder: '140', min: '1' },
        { key: 'exoPct', label: 'Exotic Blood %', type: 'number', placeholder: '62.5', step: '5', min: '0', max: '100' },
        { key: 'thiVal', label: 'Peak THI', type: 'number', placeholder: '81', step: '1', min: '60', max: '98' },
        { key: 'kind', label: 'Adaptation Area', type: 'select', options: ['50–62.5% Indicus × Taurus / Gir', 'Tick / FMD / LSD Genetic Resistance', 'Heifer Contracts / Dual-vs-Dairy', 'Maternal Epigenetics / 2040 Shifts'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Tropical Resilience)',
      title: 'Tick/Disease/Dip Cut, Survival/Conceive % & Yield/Net +%',
      addLabel: 'Add Lactation Audit',
      columns: [
        { key: 'laId', label: 'Parity / Wave', type: 'text', placeholder: 'LACT-2', mono: true },
        { key: 'baseVal', label: 'Unadapted Baseline', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Adapted Crossbred', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'srvPct', label: 'Survive / Heat OK %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'netAdd', label: 'Lifetime Net Lift +%', type: 'number', placeholder: '34', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowsN', label: 'Crossbred Cattle Logged', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'exoPct', label: 'Mean Exotic Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Parasite / Stress Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Tropical Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Dairy Breeding Unions', roleResponsibility: 'Supplying stabilized 5/8 Girolando/Sahiwal crosses rather than over-graded >88% Holsteins', coordinationCadence: 'Monthly' },
      { organization: 'Specialized Heifer Rearing Growers', roleResponsibility: 'Raising hardy F1 calves cleanly to confirmed 22-month pregnancy under fair contracts', coordinationCadence: 'Quarterly' },
      { organization: 'Tropical Vet Genetics Teams', roleResponsibility: 'Scoring tick counts, FMD/LSD severity, and dry-dam epigenetic resilience cleanly', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Stop Over-Grading Beyond Farm Feed', description: 'Advise against >75% exotic bloodlines where barns lack intense cooling.' },
      { label: 'Guarantee Vaccination Alongside Genetics', description: 'Never replace essential FMD/LSD vaccines with partial genetic tolerance.' },
      { label: 'Educate Against Erratic F2 Crossing', description: 'Show visual guides preventing random unplanned inter-se crossbred degeneration.' },
      { label: 'Fair Risk Split in Heifer Contracts', description: 'Protect rural heifer growers cleanly against insured weather/disease losses.' },
    ],
  },
  traits_udder_tannin_a2_calving: {
    hypothesisLabel: 'Calving Ease, Polled Genes, A2 Casein, Muzzle Herd-Books, Machine Udders, Browse, ET/IVF, Mastitis & Soundness Hypothesis',
    sampleALabel: 'Calving Ease / Polled / A2 Casein / Muzzle ID / Udder Score / Browse / OPU–IVF / SCS / Bull Soundness',
    sampleBLabel: 'Dystocia/Horn/SCC Cut %, A2/Preg/ID Pass %, Milk/Milking Speed & Vet Cost Savings',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Theriogenology / Livest.' },
      { key: 'trait', label: 'Functional Trait', type: 'text', placeholder: 'Polled / A2 / Udder / IVF' },
      { key: 'herds', label: 'Herds (n)', type: 'text', placeholder: '20–120 farms' },
      { key: 'gain', label: 'Impact Δ', type: 'text', placeholder: '-75% dyst., 97% ID' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cost / training' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Functional & Repro Audits)',
      title: 'Animals Scored, Frequency/Preg %, Unit Cost $/hd & Track',
      addLabel: 'Add Trait / Repro Log',
      columns: [
        { key: 'ftId', label: 'Line / Clinic', type: 'text', placeholder: 'TRT-01', mono: true },
        { key: 'headN', label: 'Animals (n)', type: 'number', placeholder: '180', min: '1' },
        { key: 'frqPct', label: 'Trait / Pass %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'costUsd', label: 'Unit Cost ($/hd)', type: 'number', placeholder: '12', step: '1', min: '0' },
        { key: 'kind', label: 'Trait / Tech', type: 'select', options: ['Calving Ease / Polled / Soundness', 'A2 Casein / Browse Adaptation', 'Machine Udder / Mastitis SCS', 'Muzzle ID / Morphometrics / IVF'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Herd Welfare & Value)',
      title: 'Dystocia/SCC/Error Cut, ID/Preg Pass % & Value Lift +%',
      addLabel: 'Add Herd Validation',
      columns: [
        { key: 'hvId', label: 'Batch / Cohort', type: 'text', placeholder: 'VAL-26', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Error', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Selected Cohort', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'pasPct', label: 'ID / Preg / Pass %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'valAdd', label: 'Revenue / Speed +%', type: 'number', placeholder: '22', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Trait Records Logged', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'frqPct', label: 'Mean Trait / Pass Rate', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dystocia / SCC / Error Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'pasPct', label: 'Mean Validation Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Repro & Soundness Vets', roleResponsibility: 'Certifying active bulls via BSE exams and managing elite donor OPU-IVF transfers', coordinationCadence: 'Monthly' },
      { organization: 'Village Herd-Book Clerks', roleResponsibility: 'Capturing smartphone muzzle biometrics and bull depth-camera scores cleanly', coordinationCadence: 'Weekly' },
      { organization: 'Specialty A2 Dairy Processors', roleResponsibility: 'Paying clean A2 beta-casein milk premiums verifying native genetic value', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Phase Out Painful Hot-Iron Dehorning', description: 'Breed natural Pc polled genetics protecting calves from burns.' },
      { label: 'Never Use Giant Bulls on Small Heifers', description: 'Enforce strict calving-ease EBV guardrails protecting village cows.' },
      { label: 'Retire Sub-Fertile Bulls Swiftly', description: 'Certify semen soundness before breeding seasons protecting village calf crops.' },
      { label: 'Protect Herd Privacy in Muzzle IDs', description: 'Keep cooperative herd-book registries farmer-governed and secure.' },
    ],
  },
  registries_treaties_open_roadmap: {
    hypothesisLabel: 'Co-Op Nuclei, Nucleus Biosecurity, Open BLUP, ABS Sovereignty, Treaties, Progeny ROI, Endowments & Roadmap Hypothesis',
    sampleALabel: 'Co-Op Nucleus / Nucleus Biosec / Open BLUP / ABS Law / Linear Clinic / Treaty / Progeny ROI / Endowment / Master',
    sampleBLabel: 'Fee/STD/Import Cut %, ΔG Gain +%/y, Biosecure Pass 100% & 20-Yr Institutional Resilience',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Genet. Sel. / FAO' },
      { key: 'system', label: 'Breeding System', type: 'text', placeholder: 'Nucleus / Open BLUP / ABS' },
      { key: 'scale', label: 'National / Co-Op', type: 'text', placeholder: '2,000–25k cows' },
      { key: 'gain', label: 'System Δ', type: 'text', placeholder: '+2.0% ΔG/y, 9× BCR' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Funding / quarantine' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Breeding Institutions)',
      title: 'Daughters/Centers, Budget $k/y, Biosecurity Pass % & Track',
      addLabel: 'Add Breeding Center',
      columns: [
        { key: 'bcId', label: 'Nucleus / Treaty', type: 'text', placeholder: 'NUC-01', mono: true },
        { key: 'cowN', label: 'Recorded Cows (n)', type: 'number', placeholder: '1200', step: '50', min: '1' },
        { key: 'budK', label: 'Endowment ($k/y)', type: 'number', placeholder: '85', step: '5', min: '0' },
        { key: 'bioPct', label: 'Biosec / MTA Pass %', type: 'number', placeholder: '100', min: '0', max: '100' },
        { key: 'kind', label: 'Institution', type: 'select', options: ['Co-Op Open Nucleus / Progeny Test', 'Disease-Free Center / Linear Clinics', 'Open BLUP / Diversity Atlases', 'ABS Sovereignty / Treaties / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Sovereign Genetic Gain)',
      title: 'Import/Fee/STD Cut, Compliance % & Annual ΔG / BCR ×',
      addLabel: 'Add Annual Evaluation',
      columns: [
        { key: 'aeId', label: 'Eval Year', type: 'text', placeholder: 'EY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Import/Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Sovereign Program', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'pasPct', label: 'Disease-Free / Open %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: 'Program BCR (×)', type: 'number', placeholder: '8.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Recorded Nucleus Cows', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'budK', label: 'Annual Endowment Logged', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Import / Fee Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcrX', label: 'Mean Progeny BCR', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Open-Nucleus Federations', roleResponsibility: 'Running farmer-governed progeny testing and linear appraisal teams cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Regional Germplasm & ABS Regulators', roleResponsibility: 'Enforcing Nagoya-fair DNA benefit-sharing and south–south cryo swap quarantine rules', coordinationCadence: 'Quarterly' },
      { organization: 'Breeding Endowment Trustees', roleResponsibility: 'Safeguarding 20-year continuous genetic selection funds against short budget shocks', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Protect National Germplasm Sovereignty', description: 'Enforce fair ABS agreements stopping corporate enclosure of village DNA.' },
      { label: 'Zero STD Risk from Nucleus Stations', description: 'Mandate strict closed-herd PCR testing on every semen batch released.' },
      { label: 'Keep Breeding Software Open-Source', description: 'Share BLUP evaluation engines and breed diversity atlases freely.' },
      { label: 'Lock 20-Year Multi-Generation Horizons', description: 'Fund genetic selection patiently because real herd gains compound over decades.' },
    ],
  },
};

export function buildCluster54Config(spec: Cluster54ConfigSpec): ProjectInstrumentConfig {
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
