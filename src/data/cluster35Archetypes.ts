import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster35Archetype =
  | 'lipids_minerals_nutrients'
  | 'peptides_ferment_probiotics'
  | 'functional_food_formulation'
  | 'safety_qc_adulteration'
  | 'pricing_health_database';

export interface Cluster35ConfigSpec {
  slug: string;
  archetype: Cluster35Archetype;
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

const ARCHETYPES: Record<Cluster35Archetype, Tpl> = {
  lipids_minerals_nutrients: {
    hypothesisLabel: 'CLA, Omega-3, A2, Vitamins, Trace Minerals & Bioavailability Hypothesis',
    sampleALabel: 'CLA / A2 / Vit A / I-Zn-Se / Omega-3 / Soil-Link / MFGM / D3 / Iron / Cool Vit',
    sampleBLabel: 'Concentration Gain %, n-6:n-3 Ratio, RDI Share % & Seasonal Shift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Chem. / JDS' },
      { key: 'comp', label: 'Nutrient / Lipid', type: 'text', placeholder: 'CLA / A2 / I-Zn-Se' },
      { key: 'assay', label: 'Lab Method', type: 'text', placeholder: 'GC-FID / ICP-MS / HPLC' },
      { key: 'gain', label: 'Enrichment', type: 'text', placeholder: '+45% CLA, 2× Vit A' },
      { key: 'gap', label: 'Gap', type: 'text', placeholder: 'Season / breed mix' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Samples & Feeds)',
      title: 'Samples Assayed, Farms/Breeds, Diet Group & Target Log',
      addLabel: 'Add Assay Batch',
      columns: [
        { key: 'btId', label: 'Batch / Site', type: 'text', placeholder: 'NUT-01', mono: true },
        { key: 'smpN', label: 'Samples (n)', type: 'number', placeholder: '48', min: '1' },
        { key: 'frmN', label: 'Farms / Breeds', type: 'number', placeholder: '12', min: '1' },
        { key: 'costUsd', label: 'Assay ($/smp)', type: 'number', placeholder: '22', min: '0' },
        { key: 'kind', label: 'Target', type: 'select', options: ['CLA / Omega / MFGM', 'A2 / Parity / Beef Bio.', 'Vit A / D3 / B2-B12-C', 'I-Zn-Se / Fe / Soil'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Enrichment & RDI)',
      title: 'Deficit/Ratio Cut, RDI / Bioacc. % & Fold Gain ×',
      addLabel: 'Add Lab Result',
      columns: [
        { key: 'lbId', label: 'Group / Season', type: 'text', placeholder: 'GRASS-W', mono: true },
        { key: 'baseVal', label: 'Conv. / Deficit', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Enriched / Grass', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'rdiPct', label: 'RDI / Bioacc. %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'foldX', label: 'Enrich. (×)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Samples Assayed', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'foldX', label: 'Mean Enrichment', unit: ' ×', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Deficit / Ratio Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'rdiPct', label: 'Mean RDI / Bioacc.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Food-Chemistry & ICP-MS Labs', roleResponsibility: 'Validated GC-FID, HPLC, and isotope protocols with CRM blanks', coordinationCadence: 'Monthly' },
      { organization: 'Forage & Dairy Cooperatives', roleResponsibility: 'Consistent diet logging, mineral lick refills, and cold sample pulls', coordinationCadence: 'Monthly' },
      { organization: 'Public Nutrition Agencies', roleResponsibility: 'Translating milk mineral profiles into school-feeding guidelines', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Overstated Health Claims', description: 'Nutrient findings reported strictly inside verified RDI lab evidence.' },
      { label: 'Calf-First Colostrum Rule', description: 'Immune protein samples tap surplus milk after newborn calf dosing.' },
      { label: 'Transparent Diet Disclosure', description: 'Grass-fed premiums backed by verified ration logs and seasonal curves.' },
      { label: 'Accessible Local Testing', description: 'Findings paired with affordable low-cost co-op screening paths.' },
    ],
  },
  peptides_ferment_probiotics: {
    hypothesisLabel: 'Bioactive Peptides, Native Starters, Kefir, Nisin & Allergen Cut Hypothesis',
    sampleALabel: 'ACE Peptides / Probiotic / Dadih / Wood vs Steel / Nisin / Kefir / Allergen',
    sampleBLabel: 'Survival/Kill %, IC50/Epitope Cut %, Shelf +d & Culture Hrs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. Dairy J. / LWT' },
      { key: 'str', label: 'Culture / Peptide', type: 'text', placeholder: 'LAB / VPP / Nisin / Kefir' },
      { key: 'matrix', label: 'Dairy Matrix', type: 'text', placeholder: 'Curd / Dadih / Kefir' },
      { key: 'gain', label: 'Bioactivity', type: 'text', placeholder: '-75% IgE, 92% surv.' },
      { key: 'gap', label: 'QC Hurdle', type: 'text', placeholder: 'Strain stability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cultures & Vessels)',
      title: 'Strains/Batches, Temp °C, Ferment Hrs & Track Log',
      addLabel: 'Add Ferment Run',
      columns: [
        { key: 'fmId', label: 'Strain / Run', type: 'text', placeholder: 'LAB-01', mono: true },
        { key: 'runN', label: 'Batches (n)', type: 'number', placeholder: '18', min: '1' },
        { key: 'hrVal', label: 'Ferment (hr)', type: 'number', placeholder: '16', min: '1' },
        { key: 'tmpC', label: 'Temp (°C)', type: 'number', placeholder: '32', min: '10' },
        { key: 'kind', label: 'Track', type: 'select', options: ['ACE / Lactoferrin / GMP', 'Native LAB / Dadih / Kefir', 'Wood vs. Steel / Nisin', 'Hydrolysis / Allergen Cut'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Bioactivity)',
      title: 'Pathogen/Epitope/Bitter Cut, Survival % & Shelf +Days',
      addLabel: 'Add Bioassay Row',
      columns: [
        { key: 'baId', label: 'Assay / Day', type: 'text', placeholder: 'D-21', mono: true },
        { key: 'baseVal', label: 'Raw Epitope/Path', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Fermented Val', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Safe / Surv. %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'shfD', label: 'Shelf (+days)', type: 'number', placeholder: '14', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'runN', label: 'Total Batches', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'hrVal', label: 'Mean Ferment Hrs', unit: ' h', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Epitope / Path. Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Safe / Surv.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Microbiology & Culture Banks', roleResponsibility: 'WGS safety screening (zero AMR genes), stability, and freeze-drying', coordinationCadence: 'Quarterly' },
      { organization: 'Village Artisan Cheesemakers', roleResponsibility: 'Traditional vessel cleaning, starter swaps, and sensory taste logs', coordinationCadence: 'Monthly' },
      { organization: 'Food-Allergy & Clinical Labs', roleResponsibility: 'ELISA epitope assays and safe infant-tolerance verification', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'QPS/GRAS Culture Safety Only', description: 'Every native strain sequenced clean of antibiotic-resistance genes.' },
      { label: 'Credit Heritage Knowledge', description: 'Traditional Dadih/curd communities recognized inside strain registries.' },
      { label: 'Clear Allergy Warnings', description: 'Reduced-allergen curds never marketed falsely as 100% dairy-allergy safe.' },
      { label: 'Sanitary Wood Protocols', description: 'Traditional vessels validated clean against Listeria and mycotoxins.' },
    ],
  },
  functional_food_formulation: {
    hypothesisLabel: 'Moringa Spreads, Low-GI Drinks, Night Milk, Synbiotic Yogurt & Cubes Hypothesis',
    sampleALabel: 'Antioxidant Fat / Moringa / Night Milk / Low-GI / Colostrum / Synbiotic / Cube',
    sampleBLabel: 'Child/Sensory Score, Sugar/PV Cut %, Shelf Life & Cost $/unit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Funct. Foods' },
      { key: 'prod', label: 'Product', type: 'text', placeholder: 'Spread / Yogurt / Cube' },
      { key: 'ingr', label: 'Local Active', type: 'text', placeholder: 'Moringa / Stevia / Tuber' },
      { key: 'gain', label: 'Perf. & Shelf', type: 'text', placeholder: '-60% sugar, 45 d ok' },
      { key: 'gap', label: 'Hurdle', type: 'text', placeholder: 'Taste / moisture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Recipes & Batches)',
      title: 'Recipes Tested, Active %, Unit Cost $ & Shelf Target Log',
      addLabel: 'Add Formulation',
      columns: [
        { key: 'rcId', label: 'Recipe / SKU', type: 'text', placeholder: 'FNC-01', mono: true },
        { key: 'panN', label: 'Tasters (n)', type: 'number', placeholder: '60', min: '1' },
        { key: 'actPct', label: 'Active Ingr. %', type: 'number', placeholder: '8', step: '0.5', min: '0', max: '100' },
        { key: 'costC', label: 'Cost (¢/serv.)', type: 'number', placeholder: '18', min: '0' },
        { key: 'kind', label: 'Line', type: 'select', options: ['Spread / Cube / Broth', 'Low-GI / Night Milk', 'Synbiotic / Botanical', 'Colostrum / GMP'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Acceptance & Shelf)',
      title: 'Sugar/PV/Na Cut, Acceptance % & Shelf Days/Mo',
      addLabel: 'Add Shelf Test',
      columns: [
        { key: 'shId', label: 'Batch / Day', type: 'text', placeholder: 'SKU-D30', mono: true },
        { key: 'baseVal', label: 'Ref Sugar/Na/PV', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Clean SKU Val', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Liking / Pass %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'shfV', label: 'Shelf (days)', type: 'number', placeholder: '60', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'panN', label: 'Total Panelists', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costC', label: 'Mean ¢/serving', unit: ' ¢', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Sugar / PV / Na Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Acceptance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Food-Tech & Pilot Kitchens', roleResponsibility: 'Stability trials, Aw checks, gentle drying, and sensory lexicon wheels', coordinationCadence: 'Monthly' },
      { organization: 'Local Crop & Herb Suppliers', roleResponsibility: 'Clean organic moringa, prebiotic tubers, and palm nectar sourcing', coordinationCadence: 'Monthly' },
      { organization: 'School & Family Tasting Panels', roleResponsibility: 'Honest child/adult palatability and affordable pack-size feedback', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Affordable Low-Income Nutrition', description: 'Packs priced so rural families afford daily servings without debt.' },
      { label: 'Zero Misleading Sugar Labels', description: 'Total carbohydrates and natural sweeteners declared plainly on fronts.' },
      { label: 'Clean-Label Natural Extracts', description: 'Botanical antioxidants and nisin replace synthetic preservatives.' },
      { label: 'Safe Allergen & Aw Controls', description: 'Dry powders hold Aw <0.30 preventing hidden mold growth.' },
    ],
  },
  safety_qc_adulteration: {
    hypothesisLabel: 'SCC, Heat-Curve, Spores, Spectroscopy, Toxins, Udder & Origin Hypothesis',
    sampleALabel: 'SCC / Heat / Spore / NIR Scan / Metals / Udder Prep / Non-Thermal / AFM1 / Isotope',
    sampleBLabel: 'Spoil/Contam. Cut %, Detect Acc. %, Scan Sec & Shelf +Days',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Control / JFP' },
      { key: 'haz', label: 'Hazard / Check', type: 'text', placeholder: 'Urea / AFM1 / Spore / MP' },
      { key: 'tool', label: 'Method', type: 'text', placeholder: 'NIR / IRMS / Cold Plasma' },
      { key: 'perf', label: 'Detect & Cut', type: 'text', placeholder: '96% acc, -1.8 log' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Matrix noise' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Checks & Lots)',
      title: 'Lots/Samples Tested, Scan Sec, Unit Cost $ & Target Log',
      addLabel: 'Add QC Protocol',
      columns: [
        { key: 'qcId', label: 'Lot / Hub', type: 'text', placeholder: 'QC-01', mono: true },
        { key: 'lotN', label: 'Samples (n)', type: 'number', placeholder: '80', min: '1' },
        { key: 'secVal', label: 'Time (sec/min)', type: 'number', placeholder: '25', min: '0' },
        { key: 'costUsd', label: 'Cost ($/test)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
        { key: 'kind', label: 'Target', type: 'select', options: ['NIR / Isotope / Adulter.', 'SCC / Udder / Psychro.', 'Metals / MP / Mycotoxin', 'Heat / Plasma / Spores'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Protection & Retention)',
      title: 'Contam./Defect Cut, Detect/Pass % & Nutrient Retained %',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'vrId', label: 'Test / Site', type: 'text', placeholder: 'VAL-02', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Defect', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Screened Risk/Defect', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'detPct', label: 'Detect / Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'retPct', label: 'Nutrient Kept %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'lotN', label: 'Samples Tested', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean $/test', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Hazard / Defect Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'detPct', label: 'Mean Detect / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Milk-Center Quality Technicians', roleResponsibility: '30-sec intake checks, dry-towel udder audits, and cold logs', coordinationCadence: 'Daily' },
      { organization: 'Food-Safety Reference Labs', roleResponsibility: 'AFM1/heavy-metal validation, isotope databases, and plasma calibration', coordinationCadence: 'Quarterly' },
      { organization: 'Artisan Dairy Buyers', roleResponsibility: 'Clostridial spore screens and fair clean-milk rejection receipts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Infant Exposure Tolerance', description: 'AFM1, Pb, and pathogen fails diverted cleanly away from school milk.' },
      { label: 'Fair Farmer Test Transparency', description: 'Printed NIR/SCC strips prevent arbitrary broker milk downgrades.' },
      { label: 'Swap Out Plastic Shedding', description: 'Food-grade steel cans replace scratched HDPE jugs shedding particles.' },
      { label: 'Verify Non-Thermal Parity', description: 'Cold-plasma milk passes full 5-log kill against raw pathogens.' },
    ],
  },
  pricing_health_database: {
    hypothesisLabel: 'Fresh vs Powder, Health Swaps, Quality Pay, Open DB & Master Frame Hypothesis',
    sampleALabel: 'Scorecard / Soda-to-Milk / Quality Pay / Sensory / Open DB / Master Frame',
    sampleBLabel: 'TPC/Sugar Cut %, Farm +$/L, Entries Indexed & RDI Lift %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Nutr.' },
      { key: 'tool', label: 'Framework', type: 'text', placeholder: 'Scorecard / Pay / DB' },
      { key: 'scale', label: 'Coverage', type: 'text', placeholder: 'Schools / Co-ops / Nat.' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '+$0.05/L, -42% sugar' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Adherence / upkeep' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Programs & Records)',
      title: 'Schools/Co-Ops/Foods, Records #, Unit Gain $ & Track Log',
      addLabel: 'Add Program / DB',
      columns: [
        { key: 'pgId', label: 'Site / DB', type: 'text', placeholder: 'HQ-01', mono: true },
        { key: 'entN', label: 'Co-Ops / Foods', type: 'number', placeholder: '28', min: '1' },
        { key: 'recN', label: 'People / Attr.', type: 'number', placeholder: '600', min: '1' },
        { key: 'valUsd', label: 'Bonus ($/L or %)', type: 'number', placeholder: '0.05', step: '0.01', min: '0' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Fresh vs. Powder / Swap', 'Quality Pay Formula', 'Sensory Lexicon', 'Open DB / Master Frame'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Health & Equity)',
      title: 'Sugar/TPC/Gap Cut, Pass/Accept % & RDI / Score Lift +%',
      addLabel: 'Add Outcome Wave',
      columns: [
        { key: 'owId', label: 'Wave / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Sugar/TPC', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Program Sugar/TPC', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Accept / Safety %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'rdiAdd', label: 'RDI / Income +%', type: 'number', placeholder: '24', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'entN', label: 'Co-Ops / Foods', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'recN', label: 'Total Reach / Attr.', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Sugar / TPC Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'rdiAdd', label: 'Mean RDI / Income +', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'School Nutrition & Health Boards', roleResponsibility: 'Fresh-milk procurement specs, dental checks, and soda-swap outreach', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Cooperative Pricing Teams', roleResponsibility: 'Fat/protein/TPC bonus tiers and transparent monthly payout slips', coordinationCadence: 'Monthly' },
      { organization: 'Open Food-Data Curators', roleResponsibility: 'FAIR nutrition tables, sensory wheels, and public API updates', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Volume-Only Watering Traps', description: 'Quality pay rewards real nutrition solids rather than raw dilute liters.' },
      { label: 'Open FAIR Local Food Data', description: 'Indigenous food profiles published free for ministries and schools.' },
      { label: 'Respect Child Palate Choices', description: 'Plain fresh milk transitions gradually without shaming low-income homes.' },
      { label: 'Evidence-Backed Label Rules', description: 'Fresh-vs-powder comparisons use blind accredited laboratory scoring.' },
    ],
  },
};

export function buildCluster35Config(spec: Cluster35ConfigSpec): ProjectInstrumentConfig {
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
