import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster24Archetype =
  | 'protein_tca_nutrition'
  | 'circular_biorefinery_cycles'
  | 'land_biodiversity_rewilding'
  | 'macro_policy_futures'
  | 'open_science_commons';

export interface Cluster24ConfigSpec {
  slug: string;
  archetype: Cluster24Archetype;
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

const ARCHETYPES: Record<Cluster24Archetype, Tpl> = {
  protein_tca_nutrition: {
    hypothesisLabel: 'Nutrient-Density LCA, Protein Quality & True-Cost Hypothesis',
    sampleALabel: 'Grass-Fed Beef / Dairy vs. Plant / Hybrid / Cell-Ag / Whole-Food Diet',
    sampleBLabel: 'nLCA, DIAAS Quality, Hidden True-Cost $/kg & WTP/Trust Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nature Food 2024' },
      { key: 'protein', label: 'Protein Pathway', type: 'text', placeholder: 'Pasture / Plant / Hybrid' },
      { key: 'unit', label: 'Functional Unit', type: 'text', placeholder: '100g DIAAS / 100 kcal' },
      { key: 'result', label: 'nLCA & Cost', type: 'text', placeholder: 'nLCA 1.3×, -$1.4/kg TCA' },
      { key: 'gap', label: 'Omission', type: 'text', placeholder: 'Micronutrients / SOC' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pathways & Costs)',
      title: 'Protein Systems Compared, DIAAS, Retail $/kg & Hidden TCA $/kg Log',
      addLabel: 'Add Protein Pathway',
      columns: [
        { key: 'pwId', label: 'System / Food', type: 'text', placeholder: 'REG-01', mono: true },
        { key: 'diaas', label: 'DIAAS Score', type: 'number', placeholder: '1.15', step: '0.05', min: '0' },
        { key: 'retUsd', label: 'Retail ($/kg)', type: 'number', placeholder: '6.5', step: '0.2', min: '0' },
        { key: 'tcaUsd', label: 'Hidden TCA ($/kg)', type: 'number', placeholder: '1.8', step: '0.2' },
        { key: 'cat', label: 'Category', type: 'select', options: ['Regen Beef / Dairy', 'Plant / Hybrid', 'Cell-Ag Comparison', 'Whole-Food Health'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Nutrient LCA & Trust)',
      title: 'Impact/CO2 Cut, Nutrient Index & Consumer Acceptance %',
      addLabel: 'Add Comparison Row',
      columns: [
        { key: 'cmId', label: 'Study / Panel', type: 'text', placeholder: 'P01', mono: true },
        { key: 'baseVal', label: 'Ref Impact / Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Regen / Hybrid Val', type: 'number', placeholder: '64', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Nutrient / Trust %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'wtpPct', label: 'WTP / Effect Δ %', type: 'number', placeholder: '14', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'diaas', label: 'Mean DIAAS', unit: '', digits: 2 },
      { kind: 'avg', source: 'upstream', key: 'retUsd', label: 'Mean Retail $/kg', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Impact / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Nutrient / Trust', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Public-Health Nutritionists', roleResponsibility: 'Bioavailable micronutrient scoring (B12, Fe, Ca, IGF-1) for children', coordinationCadence: 'Quarterly' },
      { organization: 'Independent LCA Analysts', roleResponsibility: 'System-boundary parity, land-use allocation, and SOC accounting', coordinationCadence: 'Quarterly' },
      { organization: 'Consumer & School Panels', roleResponsibility: 'Blind taste trials, label honesty tests, and affordability checks', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Honest Apples-to-Apples Units', description: 'Foods compared on bioavailable human nutrition, not raw wet weight.' },
      { label: 'Zero Industry Spin', description: 'Funding sources disclosed alongside open calculation spreadsheets.' },
      { label: 'Child Nutrition Priority', description: 'Dietary transitions protect vulnerable infants from micronutrient loss.' },
      { label: 'Verifiable Label Claims', description: 'Carbon-negative claims require independent third-party soil audits.' },
    ],
  },
  circular_biorefinery_cycles: {
    hypothesisLabel: 'Circular Nutrient, Biorefinery & Bio-Material Hypothesis',
    sampleALabel: 'Fossil-Free NPK / Upcycling Hub / VFA-H2 / Manure Brick / Algae CO2',
    sampleBLabel: 'NEPR Ratio, Fossil/Rock Input Cut %, Value $/t & Net EROI',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Tech.' },
      { key: 'stream', label: 'Biomass / Output', type: 'text', placeholder: 'NPK / P / H2 / Brick' },
      { key: 'scale', label: 'Throughput', type: 'text', placeholder: '10–500 t/day' },
      { key: 'yield', label: 'NEPR & Value', type: 'text', placeholder: 'NEPR 2.8×, $140/t' },
      { key: 'gap', label: 'Hurdle', type: 'text', placeholder: 'Capex / energy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Feedstocks & Cycles)',
      title: 'Waste Tonnes Recycled, Capex $k, Recovery % & Cycle Track Log',
      addLabel: 'Add Bioeconomy Stream',
      columns: [
        { key: 'stId', label: 'Stream / Hub', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'tonYr', label: 'Waste (t/yr)', type: 'number', placeholder: '1200', min: '0' },
        { key: 'capK', label: 'Capex ($k)', type: 'number', placeholder: '140', min: '0' },
        { key: 'recPct', label: 'Recovery (%)', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'track', label: 'Cycle', type: 'select', options: ['NPK / Fossil-Free', 'NEPR Upcycling', 'VFA / H2 / Algae', 'Bio-Brick / Fiber'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Substitution & EROI)',
      title: 'Synthetic/Waste/CO2 Cut, EROI/NEPR × & Margin IRR %',
      addLabel: 'Add Mass Balance',
      columns: [
        { key: 'mbId', label: 'Balance / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Linear Input/Waste', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Circular Input/Waste', type: 'number', placeholder: '26', step: '0.5', min: '0' },
        { key: 'eroiX', label: 'EROI / NEPR (×)', type: 'number', placeholder: '2.6', step: '0.1', min: '0' },
        { key: 'irrPct', label: 'IRR (%)', type: 'number', placeholder: '16', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonYr', label: 'Waste Recycled', unit: ' t', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'recPct', label: 'Mean Recovery', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Linear Input Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'eroiX', label: 'Mean EROI / NEPR', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biochemical & Materials Engineers', roleResponsibility: 'Cascading mass-energy balances, H2 compression, and brick strength tests', coordinationCadence: 'Monthly' },
      { organization: 'Agro-Processing Mills', roleResponsibility: 'Reliable husks, peels, and industrial CO2 flue-gas off-take contracts', coordinationCadence: 'Quarterly' },
      { organization: 'Regional Farming Cooperatives', roleResponsibility: 'Closing N/P loops across grazing hills and neighboring grain plots', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Food-First Biomass Hierarchy', description: 'Human-edible crops stay in kitchens; cattle upcycle strictly inedible streams.' },
      { label: 'Heavy-Metal & Safety Screening', description: 'Algal and construction outputs tested clean before food or indoor use.' },
      { label: 'Realistic Thermodynamics', description: 'Energy-negative refinery hype flagged transparently vs. direct compost.' },
      { label: 'Local Value Retention', description: 'Bio-district revenue stays in rural processing cooperatives.' },
    ],
  },
  land_biodiversity_rewilding: {
    hypothesisLabel: 'Grassland Sink, Rewilding, Water Sponge & Hydrology Hypothesis',
    sampleALabel: 'Marginal Land / Rewilding / Silvopasture / Multi-Species / Rain Cycle',
    sampleBLabel: 'SOC tC/ha, Species Richness +, Blue-Water Cut % & Drought Weeks',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Global Change Biol.' },
      { key: 'biome', label: 'Ecosystem', type: 'text', placeholder: 'Savanna / Orchard / Crop' },
      { key: 'depth', label: 'Scale / Depth', type: 'text', placeholder: '0–100 cm / watershed' },
      { key: 'flux', label: 'SOC & Water', type: 'text', placeholder: '+1.6 tC/ha, -52% blue H2O' },
      { key: 'gap', label: 'Uncertainty', type: 'text', placeholder: 'Saturation / rain lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Landscapes & Herds)',
      title: 'Hectares Modeled/Managed, Native/Multi-Species Stock & Biome Log',
      addLabel: 'Add Landscape',
      columns: [
        { key: 'lnId', label: 'Biome / Site', type: 'text', placeholder: 'ECO-01', mono: true },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '1200', min: '0' },
        { key: 'auHa', label: 'Stock (AU/ha)', type: 'number', placeholder: '1.1', step: '0.1', min: '0' },
        { key: 'yrSpan', label: 'Years Tracked', type: 'number', placeholder: '8', min: '1' },
        { key: 'type', label: 'System', type: 'select', options: ['Marginal / Rewilding', 'Silvopasture 30%', 'Multi-Species Stack', 'Hydrology / Water'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Carbon, Water & Life)',
      title: 'Erosion/Blue-H2O/Loss Cut, SOC tC/ha & Biodiversity + %',
      addLabel: 'Add Ecological Row',
      columns: [
        { key: 'ecId', label: 'Period / Plot', type: 'text', placeholder: 'T05', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Water', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Regen Loss/Water', type: 'number', placeholder: '44', step: '0.5', min: '0' },
        { key: 'socGain', label: 'SOC (+tC/ha/yr)', type: 'number', placeholder: '1.4', step: '0.1' },
        { key: 'bioPlus', label: 'Species / Yield + %', type: 'number', placeholder: '38', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Total Area', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'socGain', label: 'Mean SOC Gain', unit: ' tC/ha', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Water Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bioPlus', label: 'Mean Species / Yield +', unit: '%', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Grassland & Hydrology Ecologists', roleResponsibility: 'Deep-core SOC, infiltration rings, and watershed rainfall models', coordinationCadence: 'Semi-annual' },
      { organization: 'Indigenous & Pastoral Herders', roleResponsibility: 'Seasonal rest calendars, heritage breed conservation, and fire breaks', coordinationCadence: 'Quarterly' },
      { organization: 'Reforestation & Conservation Bodies', roleResponsibility: 'Native tree corridors, zero-clearing covenants, and PES checks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'No Green Grabbing of Pastures', description: 'Restoration projects secure local customary grazing rights permanently.' },
      { label: 'Living Heritage Breeds', description: 'Rare adaptive cattle kept with local communities, not just cryobanks.' },
      { label: 'Evidence on Rainfall Claims', description: 'Hydrological cycle claims reported with strict meteorological uncertainty.' },
      { label: 'Zero Clearing Trade-Offs', description: 'Silvopasture strictly targets already-degraded open pastures and mines.' },
    ],
  },
  macro_policy_futures: {
    hypothesisLabel: 'Planetary Boundaries, Trade Rules, Finance & 2050 Futures Hypothesis',
    sampleALabel: 'EAT-Lancet Refine / Trade Rules / Nature-Pos Fund / Shock / Vision 2050',
    sampleBLabel: 'Stunting Safety, Well-Being Index, Crowded-In × & Net-Zero Path',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lancet / PNAS' },
      { key: 'scenario', label: 'Scenario / Policy', type: 'text', placeholder: 'Refined PB / WTO / 2050' },
      { key: 'region', label: 'Region', type: 'text', placeholder: 'Global South / Tropics' },
      { key: 'metric', label: 'Key Finding', type: 'text', placeholder: 'Safe herd + 0 stunting' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Policy bluntness' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Scenarios & Capital)',
      title: 'Scenarios Modeled, SDG/Covenants Count, Horizon Yr & Focus Log',
      addLabel: 'Add Policy Scenario',
      columns: [
        { key: 'scId', label: 'Scenario / Fund', type: 'text', placeholder: 'SCN-01', mono: true },
        { key: 'targetYr', label: 'Horizon Year', type: 'number', placeholder: '2050', min: '2025' },
        { key: 'covN', label: 'SDGs / Rules (#)', type: 'number', placeholder: '7', min: '0' },
        { key: 'invM', label: 'Capital ($M)', type: 'number', placeholder: '45', step: '1', min: '0' },
        { key: 'theme', label: 'Track', type: 'select', options: ['Planetary / Trade', 'Bio-District / Shock', 'Well-Being / Youth', 'PES / Vision 2050'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Equity & Transformation)',
      title: 'Deficit/Risk/Import Cut, Well-Being/Resilience Score & Multiplier',
      addLabel: 'Add Forecast Row',
      columns: [
        { key: 'fcId', label: 'Region / Year', type: 'text', placeholder: 'SEA-40', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Imp', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Vision 2050 Risk', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'wbScr', label: 'Well-Being (0–100)', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'multX', label: 'Capital / Rev ×', type: 'number', placeholder: '3.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'invM', label: 'Capital Modeled', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'covN', label: 'Mean SDGs / Rules', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Import Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'wbScr', label: 'Mean Well-Being', unit: '', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Food-System & Trade Economists', roleResponsibility: 'CGE modeling, border-rule equivalence, and smallholder safeguards', coordinationCadence: 'Quarterly' },
      { organization: 'Sovereign & Catalytic Funds', roleResponsibility: 'First-loss risk tranches and binding nature-positive covenants', coordinationCadence: 'Semi-annual' },
      { organization: 'Youth & Pastoral Delegates', roleResponsibility: 'Ensuring 2050 blueprints protect rural livelihoods and mental well-being', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Climate Justice First', description: 'Zero blunt herd-culling mandates harming low-emission food-insecure villages.' },
      { label: 'Beyond GDP & Yield', description: 'Farmer sleep, rest, pride, and community cohesion scored alongside profit.' },
      { label: 'Fair Trade Inclusion', description: 'Border rules fund smallholder MRV rather than shutting poor exporters out.' },
      { label: 'Transparent Scenario Limits', description: 'Assumptions published openly for critique and regional updating.' },
    ],
  },
  open_science_commons: {
    hypothesisLabel: 'Open-Science Commons, TEK, Planetary Dashboard & Manuals Hypothesis',
    sampleALabel: 'Zero-CH4 Network / Biotech Commons / TEK / Earth Dashboard / Manuals',
    sampleBLabel: 'Labs/Villages Linked, Cost Cut %, Comprehension % & Patent-Free Share',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., PLOS Biol. / Nature' },
      { key: 'common', label: 'Commons Model', type: 'text', placeholder: 'Open Rumen / TEK / Guide' },
      { key: 'reach', label: 'Reach', type: 'text', placeholder: '18 labs / 6 provinces' },
      { key: 'gain', label: 'Adoption & Cut', type: 'text', placeholder: '-55% cost, 89% comp.' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Enclosure / translation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nodes & Guides)',
      title: 'Labs/Districts Joined, Open Assets (#), Free Share % & Track Log',
      addLabel: 'Add Commons Node',
      columns: [
        { key: 'cmId', label: 'Network / Pack', type: 'text', placeholder: 'OPN-01', mono: true },
        { key: 'nodeN', label: 'Labs / Sites (n)', type: 'number', placeholder: '22', min: '0' },
        { key: 'assetN', label: 'Open Assets (#)', type: 'number', placeholder: '48', min: '0' },
        { key: 'freePct', label: 'Open / Free (%)', type: 'number', placeholder: '100', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['Zero-CH4 Network', 'Biotech Commons', 'TEK / Action Manual', 'Earth Dashboard'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Diffusion & Equity)',
      title: 'Cost/Lag Cut, Comprehension/Adoption % & Active Reuse ×',
      addLabel: 'Add Diffusion Check',
      columns: [
        { key: 'dfId', label: 'Province / Yr', type: 'text', placeholder: 'PR-01', mono: true },
        { key: 'baseVal', label: 'Closed Cost/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Commons Cost/Lag', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'compPct', label: 'Comp. / Adopt %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'useX', label: 'Reuse / Labs (×)', type: 'number', placeholder: '3.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'nodeN', label: 'Labs / Sites', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'assetN', label: 'Open Assets', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'compPct', label: 'Mean Comp. / Adopt', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Global Public R&D Labs', roleResponsibility: 'Pre-competitive assay sharing, strain banks, and reproducible protocols', coordinationCadence: 'Quarterly' },
      { organization: 'Traditional Knowledge Elders', roleResponsibility: 'Co-authorship, benefit-sharing consent, and local seasonal validation', coordinationCadence: 'Semi-annual' },
      { organization: 'Rural Extension Illustrators', roleResponsibility: 'Translating journal tables into pictorial pocket manuals in local tongues', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Anti-Enclosure Licenses', description: 'Open vaccines, microbes, and tools stay accessible to poor smallholders.' },
      { label: 'Co-Authored Indigenous TEK', description: 'Local knowledge keepers credited and compensated fairly with zero piracy.' },
      { label: 'Plain-Language Accessibility', description: 'Every technical insight distilled into illustrated actionable village guides.' },
      { label: 'Open Planetary Verification', description: 'Global dashboards publish underlying model code and raw satellite feeds.' },
    ],
  },
};

export function buildCluster24Config(spec: Cluster24ConfigSpec): ProjectInstrumentConfig {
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
