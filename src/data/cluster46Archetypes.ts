import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster46Archetype =
  | 'shocks_reserves_import_sub'
  | 'trade_blocs_mra_tariffs'
  | 'carbon_borders_climate_finance'
  | 'multimodal_coldchain_digital'
  | 'sovereignty_coalitions_strategy';

export interface Cluster46ConfigSpec {
  slug: string;
  archetype: Cluster46Archetype;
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

const ARCHETYPES: Record<Cluster46Archetype, Tpl> = {
  shocks_reserves_import_sub: {
    hypothesisLabel: 'Shocks, Chokepoints, Reserves, Import-Sub, Soy, FX, Drought Bans, Swaps & SIDS Hypothesis',
    sampleALabel: 'Urea/Grain Shock / Chokepoint / Reserve / 80% Milk / Soy / FX / Biofuel / Swap / SIDS',
    sampleBLabel: 'Buffer Cover (mo/wk), Import Dependency %, Price Spike Cut % & Cost $/head',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / FAO' },
      { key: 'shock', label: 'Shock / Policy', type: 'text', placeholder: 'FX / Chokepoint / Reserve' },
      { key: 'scope', label: 'Region / Span', type: 'text', placeholder: '2015–2035' },
      { key: 'gain', label: 'Buffer / Δ%', type: 'text', placeholder: '6 mo cover, -35% spike' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Carry cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Supply Exposure)',
      title: 'Commodities, Import %, Annual Exposure $M & Track Log',
      addLabel: 'Add Exposure Line',
      columns: [
        { key: 'expId', label: 'Country / Line', type: 'text', placeholder: 'RES-01', mono: true },
        { key: 'impPct', label: 'Import Share %', type: 'number', placeholder: '68', min: '0', max: '100' },
        { key: 'expM', label: 'Exposure ($M/y)', type: 'number', placeholder: '140', step: '5', min: '0' },
        { key: 'bufMo', label: 'Buffer (mo)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'Channel', type: 'select', options: ['Feed / Fertilizer / Soy', 'Dairy Powder / Meat Import', 'Vaccines / LN2 / Vet Drugs', 'Chokepoint / Swap / SIDS'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Shock Absorption)',
      title: 'Price Spike Cut, Self-Sufficiency % & Resilience Index',
      addLabel: 'Add Scenario Run',
      columns: [
        { key: 'scId', label: 'Scenario', type: 'text', placeholder: 'SCN-HI', mono: true },
        { key: 'baseVal', label: 'Unbuffered CPI +%', type: 'number', placeholder: '42', step: '1', min: '0' },
        { key: 'endVal', label: 'Buffered CPI +%', type: 'number', placeholder: '16', step: '1', min: '0' },
        { key: 'selfPct', label: 'Self-Sufficiency %', type: 'number', placeholder: '74', step: '1', min: '0', max: '100' },
        { key: 'resScr', label: 'Resilience (/100)', type: 'number', placeholder: '82', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'expM', label: 'Exposure Tracked', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bufMo', label: 'Mean Buffer Cover', unit: ' mo', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Price Spike Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'selfPct', label: 'Mean Self-Suffic.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Food Reserve Agencies', roleResponsibility: 'Rotating buffer stocks of SMP, vaccines, LN2, and forage seeds (FIFO)', coordinationCadence: 'Monthly' },
      { organization: 'Domestic Feed & Dairy Co-Ops', roleResponsibility: 'Substituting imported soy/maize with verified local by-products', coordinationCadence: 'Quarterly' },
      { organization: 'Central Bank & Trade Ministries', roleResponsibility: 'FX hedging lines, emergency tariff flex, and drought swap triggers', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Poor Household Protein', description: 'Buffer interventions target affordable milk and beef for low-income families.' },
      { label: 'No Speculative Reserve Hoarding', description: 'Publish real-time stock quantities deterring market panic and gouging.' },
      { label: 'FIFO Freshness Accountability', description: 'Rotate emergency vaccines and seeds before expiry minimizing waste.' },
      { label: 'Neighbor Solidarity on Bans', description: 'Favor pre-agreed swap treaties over sudden unilateral export bans.' },
    ],
  },
  trade_blocs_mra_tariffs: {
    hypothesisLabel: 'South-South, Halal MRAs, Blocs, Anti-Dumping, Fair-Trade, RoO, Tariff & War Hypothesis',
    sampleALabel: 'South-South / Halal MRA / Quarantine / Anti-Dumping / Fair-Trade / RoO / Tariff / Sanctions',
    sampleBLabel: 'Clearance Days Cut, Tariff/Fee Cut %, Trade Value +$M & Smallholder Share %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / WTO' },
      { key: 'regime', label: 'Agreement / Rule', type: 'text', placeholder: 'MRA / AfCFTA / Tariff' },
      { key: 'pairs', label: 'Pairs / States', type: 'text', placeholder: '5–24 countries' },
      { key: 'gain', label: 'Trade Effect', type: 'text', placeholder: '-48% fee, +$210M' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'NTM barriers' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Corridors & Rules)',
      title: 'Trade Value $M, Tariff/Fee %, Audit Days & Track Log',
      addLabel: 'Add Trade Lane',
      columns: [
        { key: 'trId', label: 'Corridor / Bloc', type: 'text', placeholder: 'COR-01', mono: true },
        { key: 'valM', label: 'Trade ($M/yr)', type: 'number', placeholder: '185', step: '5', min: '0' },
        { key: 'feePct', label: 'Tariff / Fee %', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'clrDays', label: 'Clearance (d)', type: 'number', placeholder: '9', step: '0.5', min: '0' },
        { key: 'kind', label: 'Instrument', type: 'select', options: ['South-South / Quarantine Bloc', 'Halal MRA / Fair-Trade', 'Anti-Dumping / Tariff Escalation', 'Rules of Origin / Trade War'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Competitiveness)',
      title: 'Fee/Delay Cut, Compliance Pass % & Value Added +%',
      addLabel: 'Add Policy Eval',
      columns: [
        { key: 'evId', label: 'Case / Yr', type: 'text', placeholder: 'E2026', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Days', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Reformed Cost/Days', type: 'number', placeholder: '56', step: '1', min: '0' },
        { key: 'passPct', label: 'Compliance %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'vaAdd', label: 'Value Add +%', type: 'number', placeholder: '18', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'valM', label: 'Trade Volume', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'clrDays', label: 'Mean Clearance', unit: ' d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Friction / Fee Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Trade Secretariats', roleResponsibility: 'Harmonizing quarantine zoning, Halal MRAs, and FTA digital origin checks', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Export Co-Ops', roleResponsibility: 'Aggregating compliant beef, hides, and dairy claiming Fair-Trade/FTA perks', coordinationCadence: 'Monthly' },
      { organization: 'Customs & Trade Lawyers', roleResponsibility: 'Preparing WTO-compliant injury dossiers and transparent anti-dumping bands', coordinationCadence: 'Semi-Annual' },
    ],
    defaultEthics: [
      { label: 'Fair Smallholder Margin Share', description: 'Verify tariff protections and Fair-Trade labels actually lift farmgate pay.' },
      { label: 'No Weaponized SPS Standards', description: 'Keep veterinary barriers science-based rather than disguised protectionism.' },
      { label: 'Affordable Domestic Nutrition', description: 'Balance export earnings with accessible local milk and meat prices.' },
      { label: 'Transparent Rules of Origin', description: 'Simplify paperwork so small processors are not shut out of FTA terms.' },
    ],
  },
  carbon_borders_climate_finance: {
    hypothesisLabel: 'CBAM, N/P Buffers, Climate Finance, Due-Diligence, Leakage, Net-Zero, ESG & CBD Hypothesis',
    sampleALabel: 'CBAM / N-P Loop / Climate Fin. / EUDR / Leakage / Bio-Fert / Net-Zero / ESG / CBD / Limits',
    sampleBLabel: 'Tax/Leakage Cut %, Direct South Share %, SOC/CO2 Delta & Smallholder Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Clim. Policy / Nature' },
      { key: 'policy', label: 'Mechanism', type: 'text', placeholder: 'CBAM / EUDR / GCF' },
      { key: 'scope', label: 'Coverage', type: 'text', placeholder: 'Global / Tropics' },
      { key: 'gain', label: 'Climate / $', type: 'text', placeholder: '-42% leak, +18% SOC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'MRV cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Climate & Trade Exposure)',
      title: 'Flows $M, Carbon $/t, Direct Smallholder % & Track Log',
      addLabel: 'Add Mechanism Line',
      columns: [
        { key: 'cfId', label: 'Fund / Policy', type: 'text', placeholder: 'CLM-01', mono: true },
        { key: 'flowM', label: 'Capital ($M)', type: 'number', placeholder: '120', step: '5', min: '0' },
        { key: 'cPrice', label: 'C Price ($/t)', type: 'number', placeholder: '45', step: '2', min: '0' },
        { key: 'dirPct', label: 'Smallholder %', type: 'number', placeholder: '62', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['CBAM / Carbon Leakage / Limits', 'Climate Finance / ESG / CBD', 'Due-Diligence Inclusion', 'N-P Buffers / Bio-Fertilizer / Tech'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Verified Inclusion)',
      title: 'Exclusion/Leakage Cut, MRV Align % & Net CO2/SOC Δ',
      addLabel: 'Add Audit Cycle',
      columns: [
        { key: 'auId', label: 'Cycle / Yr', type: 'text', placeholder: 'A2026', mono: true },
        { key: 'baseVal', label: 'Default Risk/CO2', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Verified Risk/CO2', type: 'number', placeholder: '54', step: '1', min: '0' },
        { key: 'alnPct', label: 'MRV / Pass %', type: 'number', placeholder: '89', step: '0.5', min: '0', max: '100' },
        { key: 'premPct', label: 'Green Prem. +%', type: 'number', placeholder: '14', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'flowM', label: 'Finance Tracked', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'dirPct', label: 'Mean Direct Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Leakage Δ' },
      { kind: 'avg', source: 'downstream', key: 'alnPct', label: 'Mean MRV / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Climate Finance & ESG Funds', roleResponsibility: 'Routing blended grants directly to smallholder silvopastoral adaptation', coordinationCadence: 'Quarterly' },
      { organization: 'Deforestation-Free Map Co-Ops', roleResponsibility: 'Funding shared polygon GPS verification preventing smallholder exclusion', coordinationCadence: 'Monthly' },
      { organization: 'Biodiversity & GHG Auditors', roleResponsibility: 'Harmonizing GWP*/GWP100, soil permanence, and Kunming-Montreal metrics', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'No Unfair Smallholder Exclusion', description: 'Pool compliance mapping fees so small farms retain EU/global market entry.' },
      { label: 'Direct Climate Justice Share', description: 'Track actual dollars landing on farms versus distant consultant overheads.' },
      { label: 'Honest Leakage Accounting', description: 'Measure offshored deforestation transparently rather than moving emissions.' },
      { label: 'Reward Native Biodiversity', description: 'Pay pastoralists protecting native savannas and migratory wildlife corridors.' },
    ],
  },
  multimodal_coldchain_digital: {
    hypothesisLabel: 'Container Shocks, Clearinghouses, MDB Cold Chains, e-Vet, Pandemics & Multi-Modal Hypothesis',
    sampleALabel: 'Reefer / Clearinghouse / MDB Port / e-Vet / Pandemic Lane / Multi-Modal Rail-Sea-Road',
    sampleBLabel: 'Freight/Dwell Cut %, Spoilage Cut %, CO2 Cut % & Digital Adoption %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Transp. Res. / Logist.' },
      { key: 'node', label: 'Network Node', type: 'text', placeholder: 'Port / Rail / e-Vet' },
      { key: 'scale', label: 'Throughput', type: 'text', placeholder: '10k–200k t/yr' },
      { key: 'gain', label: 'Efficiency', type: 'text', placeholder: '-38% dwell, -24% CO2' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Intermodal cap' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Logistics Legs)',
      title: 'Tonnage kt/y, Freight $/t, Cold Uptime % & Track Log',
      addLabel: 'Add Corridor Leg',
      columns: [
        { key: 'lgId', label: 'Route / Port', type: 'text', placeholder: 'LOG-01', mono: true },
        { key: 'volKt', label: 'Volume (kt/y)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'frUsd', label: 'Cost ($/t)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'upPct', label: 'Uptime %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Mode', type: 'select', options: ['Reefer / Port / MDB Corridor', 'Feed Clearinghouse', 'e-Vet Digital Customs', 'Pandemic Lane / Multi-Modal'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Speed & Reliability)',
      title: 'Dwell/Spoil Cut, Digital Pass % & Freight CO2 Cut %',
      addLabel: 'Add Route Benchmark',
      columns: [
        { key: 'bmId', label: 'Quarter', type: 'text', placeholder: 'Q4-26', mono: true },
        { key: 'baseVal', label: 'Baseline Dwell/Cost', type: 'number', placeholder: '72', step: '1', min: '0' },
        { key: 'endVal', label: 'Optimized Dwell/Cost', type: 'number', placeholder: '32', step: '1', min: '0' },
        { key: 'digPct', label: 'e-Cert / Keep %', type: 'number', placeholder: '91', step: '1', min: '0', max: '100' },
        { key: 'co2Cut', label: 'CO2 Cut %', type: 'number', placeholder: '26', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volKt', label: 'Freight Volume', unit: ' kt/y', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dwell / Cost Δ' },
      { kind: 'avg', source: 'downstream', key: 'digPct', label: 'Mean Digital / Keep', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'co2Cut', label: 'Mean CO2 Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Port & Rail Cold Operators', roleResponsibility: 'Maintaining unbroken reefer plug uptime and multi-modal transfers', coordinationCadence: 'Weekly' },
      { organization: 'National Vet Customs Desks', roleResponsibility: 'Issuing tamper-proof e-Vet health certificates cutting port dwell time', coordinationCadence: 'Daily' },
      { organization: 'MDB Logistics Financiers', roleResponsibility: 'Structuring green concessional loans for regional chilling hubs', coordinationCadence: 'Semi-Annual' },
    ],
    defaultEthics: [
      { label: 'Essential Food Green Lanes', description: 'Guarantee rapid pandemic passage blocking stranded milk and animal harm.' },
      { label: 'Anti-Forgery Digital Trace', description: 'Eliminate bribed paper health permits spreading transboundary disease.' },
      { label: 'Low-Emission Freight Shift', description: 'Favor electrified rail and coastal sea legs cutting highway diesel soot.' },
      { label: 'Transparent Spot-Rate Feeds', description: 'Publish real-time container and feed clearinghouse price indices openly.' },
    ],
  },
  sovereignty_coalitions_strategy: {
    hypothesisLabel: 'Sovereign Funds, Treaties, Biobanks, Hubs, SWFs, Coalitions, IP Waivers & Master Hypothesis',
    sampleALabel: 'Sovereign Fund / FMD Treaty / Biobank / Vaccine Hub / SWF / Coalition / IP Waiver / Master',
    sampleBLabel: 'Capital/Savings $M, Local Equity/Retain %, Lag/Time Cut & Stability/Risk Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Glob. Food Sec. / Lanc.' },
      { key: 'pact', label: 'Institution / Pact', type: 'text', placeholder: 'Fund / Treaty / Hub' },
      { key: 'states', label: 'Partners', type: 'text', placeholder: '4–30 nations' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '-60% lag, $400M' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Governance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Funds, Hubs & Treaties)',
      title: 'Programs, Capital $M, Host-Nation Share % & Track Log',
      addLabel: 'Add Initiative',
      columns: [
        { key: 'inId', label: 'Pact / Hub', type: 'text', placeholder: 'SOV-01', mono: true },
        { key: 'capM', label: 'Capital ($M)', type: 'number', placeholder: '250', step: '10', min: '0' },
        { key: 'hostPct', label: 'Local Share %', type: 'number', placeholder: '65', min: '0', max: '100' },
        { key: 'labN', label: 'Hubs / States', type: 'number', placeholder: '8', min: '1' },
        { key: 'kind', label: 'Pillar', type: 'select', options: ['Sovereign / Diaspora / SWF', 'FMD Treaty / Vaccine Hub / IP', 'Genetics Biobank / Vet CoE', 'Coalition / Stability / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Sovereign Resilience)',
      title: 'Outbreak Lag/Risk Cut, Retention % & Peace/ROI Score',
      addLabel: 'Add Milestone',
      columns: [
        { key: 'msId', label: 'Horizon', type: 'text', placeholder: 'Y2030', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Lag', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Target Risk/Lag', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'retPct', label: 'Retention / Open %', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'roiX', label: 'Social ROI (×)', type: 'number', placeholder: '4.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Capital Mobilized', unit: ' $M', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'hostPct', label: 'Mean Local Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retention / Open', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Animal Health Treaties', roleResponsibility: 'Sharing genomic outbreak sequences, ring vaccines, and emergency waivers', coordinationCadence: 'Quarterly' },
      { organization: 'Sovereign & Diaspora Co-Investors', roleResponsibility: 'Backing patient domestic chilling, breeding, and feed-processing assets', coordinationCadence: 'Semi-Annual' },
      { organization: 'Tropical Vet Science Consortia', roleResponsibility: 'Retaining regional PhDs, biobank ABS rights, and open-access research', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Anti-Biopiracy ABS Sovereignty', description: 'Guarantee Nagoya benefit-sharing for indigenous tropical cattle genetics.' },
      { label: 'No Predatory Land Grabs', description: 'Require host-community equity and free prior consent on rangeland leases.' },
      { label: 'Emergency Vaccine IP Equity', description: 'Trigger royalty-capped license waivers halting transboundary pandemics fast.' },
      { label: 'Open Public-Good R&D', description: 'Publish taxpayer and philanthropic livestock breakthroughs royalty-free.' },
    ],
  },
};

export function buildCluster46Config(spec: Cluster46ConfigSpec): ProjectInstrumentConfig {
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
