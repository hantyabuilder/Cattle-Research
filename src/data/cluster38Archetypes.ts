import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster38Archetype =
  | 'ftai_estrus_embryo_tech'
  | 'genomics_breeding_pyramid'
  | 'bull_semen_cryo_ln2'
  | 'fertility_nutrition_health'
  | 'software_ethics_strategy';

export interface Cluster38ConfigSpec {
  slug: string;
  archetype: Cluster38Archetype;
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

const ARCHETYPES: Record<Cluster38Archetype, Tpl> = {
  ftai_estrus_embryo_tech: {
    hypothesisLabel: 'FTAI, Ultrasound, Sexed Semen, OPU/IVF, CIDR, Pedometer, P4 Strip & ET Hypothesis',
    sampleALabel: 'FTAI / Ultrasound / Sexed / OPU-IVF / CIDR / Pedometer / Day-21 P4 / Field ET',
    sampleBLabel: 'Conception Rate %, Cost $/preg, Days-Open Cut & Female/Detection %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Theriogenology' },
      { key: 'proto', label: 'Protocol / Tech', type: 'text', placeholder: 'FTAI / CIDR / ET / P4' },
      { key: 'breed', label: 'Breed / N', type: 'text', placeholder: 'Bos indicus ×, n=200' },
      { key: 'gain', label: 'CR & Cost', type: 'text', placeholder: '52% CR, -22 d open' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'THI / skill' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Herds & Protocols)',
      title: 'Cows Enrolled, Protocol Cost $/hd, Parity/THI & Track Log',
      addLabel: 'Add Trial Cohort',
      columns: [
        { key: 'trId', label: 'Cohort / Site', type: 'text', placeholder: 'REP-01', mono: true },
        { key: 'cowN', label: 'Cows (n)', type: 'number', placeholder: '80', min: '1' },
        { key: 'costUsd', label: 'Cost ($/cow)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'bcsVal', label: 'Mean BCS (1–5)', type: 'number', placeholder: '3.1', step: '0.1', min: '1', max: '5' },
        { key: 'kind', label: 'Protocol', type: 'select', options: ['FTAI / CIDR Reuse', 'Ultrasound / Pedometer / P4', 'Sexed Semen / Synced Heifer', 'OPU-IVF / Field ET'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pregnancy Outcomes)',
      title: 'Days-Open Cut, Conception Rate % & Tech Cost $/preg',
      addLabel: 'Add Preg. Check',
      columns: [
        { key: 'pgId', label: 'Round / Grp', type: 'text', placeholder: 'R01', mono: true },
        { key: 'baseVal', label: 'Baseline Days/Cost', type: 'number', placeholder: '145', step: '1', min: '0' },
        { key: 'endVal', label: 'Protocol Days/Cost', type: 'number', placeholder: '108', step: '1', min: '0' },
        { key: 'crPct', label: 'Conception / Se %', type: 'number', placeholder: '52', step: '0.5', min: '0', max: '100' },
        { key: 'calvPct', label: 'Calv./Female %', type: 'number', placeholder: '46', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Total Cows Enrolled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Cost $/cow', unit: ' $', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Days / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'crPct', label: 'Mean CR / Se', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village AI & Vet Technicians', roleResponsibility: 'Hormone dosing, ultrasound scans, hygiene checks, and Day-60 confirmations', coordinationCadence: 'Weekly' },
      { organization: 'Dairy/Beef Cooperatives', roleResponsibility: 'Scheduling synced cow groups, CIDR sterilization, and cold straw stock', coordinationCadence: 'Monthly' },
      { organization: 'Embryology / Repro Labs', roleResponsibility: 'Sexed straw QA, OPU/IVF media prep, and training competency exams', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strict CIDR Reuse Sanitation', description: 'Autoclave/disinfect protocols halt venereal disease transfer between herds.' },
      { label: 'Hormone-Minimal Priority', description: 'Use nutritional flushing and heat sensors reducing unnecessary hormone rounds.' },
      { label: 'Humane Handling in Crushes', description: 'No electric prods or rough palpation during timed AI and ultrasound sessions.' },
      { label: 'Transparent Outcome Pricing', description: 'Protect farmers from repeated unpaid failed insemination visits.' },
    ],
  },
  genomics_breeding_pyramid: {
    hypothesisLabel: 'Genomics, QTL, CBBP, Heterosis, Parentage, Native Fiber & Lifespan Hypothesis',
    sampleALabel: 'GBLUP / bTB-FMD QTL / CBBP / Heterosis / Pyramid / Coat / Native / Parentage / Lifespan',
    sampleBLabel: 'Selection Acc. (r), Genetic Gain +%/yr, Error/Inbreed Cut % & Trait Resilience',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Genet. Sel. Evol.' },
      { key: 'model', label: 'Model / Design', type: 'text', placeholder: 'GBLUP / CBBP / GWAS' },
      { key: 'pop', label: 'Breed / SNP', type: 'text', placeholder: '50k SNP, n=1,200' },
      { key: 'gain', label: 'Acc. & Gain', type: 'text', placeholder: 'r=0.68, +2.4%/yr' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Ref. pop size' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Populations & Chips)',
      title: 'Animals Genotyped, SNP Panel, Herd Count & Breed Log',
      addLabel: 'Add Breeding Pop.',
      columns: [
        { key: 'bpId', label: 'Pop / Breed', type: 'text', placeholder: 'GEN-01', mono: true },
        { key: 'hdN', label: 'Animals (n)', type: 'number', placeholder: '600', min: '1' },
        { key: 'chipUsd', label: 'Panel ($/hd)', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'h2Val', label: 'Heritability h2', type: 'number', placeholder: '0.28', step: '0.01', min: '0', max: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Genomic / QTL / Parentage', 'CBBP / Breeding Pyramid', 'Heterosis / Wagyu Cross', 'Coat / Fiber / Lifespan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Genetic Progress)',
      title: 'Error/Import Cut, Accuracy r (%) & Annual Gain +%',
      addLabel: 'Add Eval Cycle',
      columns: [
        { key: 'evId', label: 'Cycle / Yr', type: 'text', placeholder: 'EV-26', mono: true },
        { key: 'baseVal', label: 'Baseline Err./Imp.', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Selected Err./Imp.', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Acc. / Vigor %', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
        { key: 'gnPct', label: 'Gain (%/yr)', type: 'number', placeholder: '2.4', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Animals Evaluated', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'gnPct', label: 'Mean Annual Gain', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Error / Import Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Acc. / Vigor', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op CBBP Committees', roleResponsibility: 'Setting farmer-weighted selection indices and rotating elite young bulls', coordinationCadence: 'Quarterly' },
      { organization: 'Animal Genomics Labs', roleResponsibility: 'SNP extraction, parentage checks, and native breed phylogeny reports', coordinationCadence: 'Quarterly' },
      { organization: 'National Breeding Centers', roleResponsibility: 'Maintaining nucleus herds and distributing clean proven sires fairly', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Farmer-Owned Breeding Data', description: 'Village SNP and milk logs remain governed by cooperatives, not locked away.' },
      { label: 'Guard Against Fragile Yield Chasing', description: 'Balance milk traits firmly with fertility, heat tolerance, and tick defense.' },
      { label: 'Protect Native Breed Sovereignty', description: 'Document indigenous origins preventing unauthorized patenting abroad.' },
      { label: 'Low-Density Affordable Chips', description: 'Subsidized testing includes tiny farms equally in genetic progress.' },
    ],
  },
  bull_semen_cryo_ln2: {
    hypothesisLabel: 'Cryobank, Mobile LN2, BSE Ratio, Island Exchange, Extender, Solar Tank & Bull Hub Hypothesis',
    sampleALabel: 'Cryobank / Mobile LN2 / Bull BSE / Sire Swap / Extender / Solar Tank / Bull Station',
    sampleBLabel: 'Post-Thaw Motility %, Dry-Out/Mort. Cut %, ΔF %/gen & Cost $/L or Dose',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Cryobiology / Repro.' },
      { key: 'asset', label: 'Asset / Extender', type: 'text', placeholder: 'LN2 / Moringa / BSE' },
      { key: 'scale', label: 'Doses / Bulls', type: 'text', placeholder: '500–10,000 doses' },
      { key: 'gain', label: 'Motil. & ΔF', type: 'text', placeholder: '+12% motil, ΔF<0.4%' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Power / road' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Vaults, Bulls & Tanks)',
      title: 'Bulls/Doses Stored, Motility %, Operating Cost & Track Log',
      addLabel: 'Add Cryo / Bull Hub',
      columns: [
        { key: 'chId', label: 'Hub / Breed', type: 'text', placeholder: 'CRY-01', mono: true },
        { key: 'dosN', label: 'Doses / Bulls', type: 'number', placeholder: '1200', min: '1' },
        { key: 'costUsd', label: 'Cost ($/L or d)', type: 'number', placeholder: '2.5', step: '0.2', min: '0' },
        { key: 'motPct', label: 'Post-Thaw Motil. %', type: 'number', placeholder: '62', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Unit', type: 'select', options: ['Breed Cryobank Vault', 'Mobile LN2 / Solar Tank', 'Bull BSE / Sire Exchange', 'Botanical Extender / RFI Hub'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Reliability & Diversity)',
      title: 'Dry-Out/Inbreed/CH4 Cut, Pass % & Calving Lift',
      addLabel: 'Add Station Audit',
      columns: [
        { key: 'stId', label: 'Cycle / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/ΔF', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Managed Loss/ΔF', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Uptime / BSE %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'calvPct', label: 'Calving / CR %', type: 'number', placeholder: '58', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'dosN', label: 'Doses / Bulls Tracked', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'motPct', label: 'Mean Post-Thaw', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / ΔF Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Uptime / BSE', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional AI & Cryo Centers', roleResponsibility: 'Redundant LN2 backup vaults, QA sperm checks, and bull disease screening', coordinationCadence: 'Monthly' },
      { organization: 'Island Sire-Exchange Rings', roleResponsibility: 'Rotating verified healthy young bulls every 24 months across herds', coordinationCadence: 'Semi-annual' },
      { organization: 'Solar Cryo Engineers', roleResponsibility: 'Maintaining off-grid mini-cryo coolers and alarm logging', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Two-Site Disaster Redundancy', description: 'Store rare native germplasm in split geographic vaults against loss.' },
      { label: 'Zero Pathogen Transmission', description: 'Mandate IBR/BVD/Brucella clearing on every bull entering cryo or swaps.' },
      { label: 'No Antibiotic-Excess Extenders', description: 'Botanical antioxidants reduce chemical antimicrobial loads in straws.' },
      { label: 'Humane Bull Housing', description: 'Provide shade, turnout yards, and calm handling at testing stations.' },
    ],
  },
  fertility_nutrition_health: {
    hypothesisLabel: 'NEB, Flushing, Repeat-Breeder, Herbal Estrus, Minerals, Loss, Twins, BCS, Ozone & ZEA Hypothesis',
    sampleALabel: 'NEB / Flushing / Repeat-Breed / Herbal / Trace Min. / Loss / Twins / BCS / Ozone / ZEA / Deworm',
    sampleBLabel: 'Days-Open / RP / Loss Cut %, Conception Rate %, P4/BCS Target & Puberty Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Repro. Sci.' },
      { key: 'factor', label: 'Risk / Remedy', type: 'text', placeholder: 'NEB / Se-Zn / Ozone / ZEA' },
      { key: 'cohort', label: 'Herds / Cows', type: 'text', placeholder: '150–400 cows' },
      { key: 'gain', label: 'Effect', type: 'text', placeholder: '-48% RP, +14% CR' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dry fodder' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Clinical & Diet Arms)',
      title: 'Cows Tested, Risk Factor %, Intervention Cost & Track Log',
      addLabel: 'Add Health Cohort',
      columns: [
        { key: 'hcId', label: 'Arm / Village', type: 'text', placeholder: 'FER-01', mono: true },
        { key: 'cowN', label: 'Cows (n)', type: 'number', placeholder: '90', min: '1' },
        { key: 'costUsd', label: 'Cost ($/cow)', type: 'number', placeholder: '6.5', step: '0.5', min: '0' },
        { key: 'prevPct', label: 'Baseline Issue %', type: 'number', placeholder: '32', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['NEB / BCS / Flushing / Suckling', 'Mineral / β-Carotene / Deworm', 'Repeat-Breed / Ozone / Herbal', 'Embryo Loss / Twins / ZEA'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fertility Recovery)',
      title: 'Issue/RP/Loss Cut, Recovery/CR % & Calving Interval',
      addLabel: 'Add Follow-Up',
      columns: [
        { key: 'fuId', label: 'Wave / Arm', type: 'text', placeholder: 'FU-01', mono: true },
        { key: 'baseVal', label: 'Control Issue/Open', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Issue/Open', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'crPct', label: 'Cure / CR %', type: 'number', placeholder: '64', step: '0.5', min: '0', max: '100' },
        { key: 'ciMo', label: 'Calving Int. (mo)', type: 'number', placeholder: '13.2', step: '0.1', min: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Monitored', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'ciMo', label: 'Mean Calving Int.', unit: ' mo', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Issue / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'crPct', label: 'Mean Cure / CR', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Large-Animal Vets', roleResponsibility: 'Cytology brushes, BCS checks, twin ultrasounds, and toxin sampling', coordinationCadence: 'Monthly' },
      { organization: 'Feed & Mineral Labs', roleResponsibility: 'ELISA ZEA assays, selenium/copper blood tests, and legume flushing diets', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Women Caretakers', roleResponsibility: 'Daily calf suckling timing, dry-cow cooling, and heat logging', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Zero Milk Antibiotic Waste', description: 'Non-antibiotic ozone/herbal uterine care prevents illegal drug residues.' },
      { label: 'Prevent Painful Dystocia', description: 'Mineral prep and twin care lower risky assisted calvings and losses.' },
      { label: 'Dose Botanical Safely', description: 'Standardize herbal extracts avoiding accidental toxicity or abortion.' },
      { label: 'Feed Mold Transparency', description: 'Flag ZEA-contaminated silage batches swiftly across buying co-ops.' },
    ],
  },
  software_ethics_strategy: {
    hypothesisLabel: 'Pedigree App, Calving ROI, Preferences, AI Pay, Culling, Open EBV, CRISPR Ethics & Master Hypothesis',
    sampleALabel: 'Pedigree App / 18→13 Mo ROI / Trait WTP / AI Bonus / Culling / Open EBV / CRISPR / Master',
    sampleBLabel: 'Net +$/cow/yr, ΔF/Error Cut %, Adoption/Trust % & Equity Safeguards',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Livest. Sci. / Ag. Econ.' },
      { key: 'tool', label: 'Tool / Policy', type: 'text', placeholder: 'App / Bonus / EBV / Ethics' },
      { key: 'cohort', label: 'Herds / Users', type: 'text', placeholder: '100–2,000 farms' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '+$240/cow, ΔF<0.5%' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Trust / norm' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tools, Policies & Surveys)',
      title: 'Farms/Techs Reached, Cost $/farm, Checks # & Track Log',
      addLabel: 'Add Module / Survey',
      columns: [
        { key: 'mdId', label: 'Module / Site', type: 'text', placeholder: 'STR-01', mono: true },
        { key: 'frmN', label: 'Farms / Techs', type: 'number', placeholder: '220', min: '1' },
        { key: 'valUsd', label: 'Gain / Cost ($/cow)', type: 'number', placeholder: '240', step: '5', min: '0' },
        { key: 'chkN', label: 'Checks / Traits #', type: 'number', placeholder: '10', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Pedigree App / Open EBV', 'Calving ROI / AI Tech Bonus', 'Trait Prefs / Culling Culture', 'CRISPR Ethics / Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adoption & Trust)',
      title: 'Error/Non-Prod Cut, Trust/Adopt % & Net Gain',
      addLabel: 'Add Eval Wave',
      columns: [
        { key: 'evId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Err./Cull', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Managed Err./Cull', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'trstPct', label: 'Adopt / Trust %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'ciMo', label: 'Target CI (mo)', type: 'number', placeholder: '13.0', step: '0.1', min: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms / Users', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'valUsd', label: 'Mean $/cow Value', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Error / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'trstPct', label: 'Mean Adopt / Trust', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Boards & AI Tech Unions', roleResponsibility: 'Outcome-based AI contracts, pedigree software use, and fair culling swaps', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Source Animal Breeders', roleResponsibility: 'Maintaining zero-license R/web BLUP code and farmer star-rating UX', coordinationCadence: 'Quarterly' },
      { organization: 'Bioethics & Farmer Councils', roleResponsibility: 'CRISPR red-lines, welfare audits, and indigenous breed IP protections', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Corporate Gene Monopolies', description: 'Open EBV code and CRISPR licensing protect village herd autonomy.' },
      { label: 'Respectful Infertile-Cow Transitions', description: 'Honor dowry and elder norms via dignified swaps, never forced culling.' },
      { label: 'Transparent AI Performance Fees', description: 'Shared Day-60 pregnancy records prevent blame disputes honestly.' },
      { label: 'Precautionary Gene-Edit Review', description: 'Assess off-target welfare and biodiversity risks prior to any release.' },
    ],
  },
};

export function buildCluster38Config(spec: Cluster38ConfigSpec): ProjectInstrumentConfig {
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
