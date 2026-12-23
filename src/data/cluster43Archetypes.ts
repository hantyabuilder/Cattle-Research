import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster43Archetype =
  | 'tenure_customary_commons'
  | 'zoning_spatial_corridors'
  | 'contracts_leases_trusts'
  | 'environmental_welfare_regulation'
  | 'licensing_trade_comparative_law';

export interface Cluster43ConfigSpec {
  slug: string;
  archetype: Cluster43Archetype;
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

const ARCHETYPES: Record<Cluster43Archetype, Tpl> = {
  tenure_customary_commons: {
    hypothesisLabel: 'Tanah Ulayat, Agrarian Reform, Tenure, Carbon Title, Adat Sync, Mapping, Inheritance & Mining Hypothesis',
    sampleALabel: 'Ulayat / Reform / Tenure / Carbon Title / Adat / Map Evidence / Gender / Mining Overlap',
    sampleBLabel: 'Ha Titled/Protected, Conflict Cut %, CapEx/Joint Title Lift & Court Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Policy' },
      { key: 'regime', label: 'Tenure Regime', type: 'text', placeholder: 'Adat / Reform / Map' },
      { key: 'juris', label: 'Jurisdiction', type: 'text', placeholder: 'District / National' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '3× biogas, -70% clash' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Overlap / proof' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Parcels & Cases)',
      title: 'Cases/Communities, Area (ha), Women Share % & Track Log',
      addLabel: 'Add Territory / Case',
      columns: [
        { key: 'trId', label: 'Case / Village', type: 'text', placeholder: 'TEN-01', mono: true },
        { key: 'haK', label: 'Area (k ha)', type: 'number', placeholder: '12', step: '0.5', min: '0.1' },
        { key: 'casN', label: 'HH / Cases (#)', type: 'number', placeholder: '240', min: '1' },
        { key: 'womPct', label: 'Women Title %', type: 'number', placeholder: '52', min: '0', max: '100' },
        { key: 'kind', label: 'Instrument', type: 'select', options: ['Customary / Adat Sync', 'Agrarian Reform / Tenure', 'Carbon Title / Easement', 'Map Evidence / Gender / Mining'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Security & Equity)',
      title: 'Dispute/Grab Cut, Win/Comply % & CapEx Lift ×',
      addLabel: 'Add Legal Audit',
      columns: [
        { key: 'laId', label: 'District / Yr', type: 'text', placeholder: 'D-2026', mono: true },
        { key: 'baseVal', label: 'Baseline Clash/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Secured Clash/Gap', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'winPct', label: 'Win / Retain %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'invX', label: 'Inv. / Share ×', type: 'number', placeholder: '2.8', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haK', label: 'Total Protected', unit: ' k ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'womPct', label: 'Mean Women Title', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Conflict / Grab Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'winPct', label: 'Mean Win / Retain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Customary Elder Councils', roleResponsibility: 'Elder boundary testimony, awig-awig codification, and dispute mediation', coordinationCadence: 'Quarterly' },
      { organization: 'Agrarian / Land Offices', roleResponsibility: 'Formal communal deeds, joint gender titles, and overlapping-permit audits', coordinationCadence: 'Semi-annual' },
      { organization: 'Community Legal-Aid Teams', roleResponsibility: 'Court-ready GPS mapping, carbon-title clauses, and FPIC verification', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Free, Prior & Informed Consent', description: 'Require community FPIC before any carbon, mining, or state concession.' },
      { label: 'Women & Widow Deed Protection', description: 'Mandate joint asset naming blocking disinheritance on rural cattle land.' },
      { label: 'Zero Eviction Without Justice', description: 'Ban arbitrary relocation of customary herders lacking fair legal hearings.' },
      { label: 'Local Carbon Ownership', description: 'Keep >=75% carbon-credit value anchored inside community governance councils.' },
    ],
  },
  zoning_spatial_corridors: {
    hypothesisLabel: 'Zoning, Corridors, Buffers, Moratoriums, Tribunals, Displacement, RTRW & Reserve Hypothesis',
    sampleALabel: 'Urban Zoning / Corridors / Buffers / Dairy Belt / Tribunal / Land Bank / RTRW / Drought Reserve',
    sampleBLabel: 'Corridor km / Ha Saved, Clash/Evict Cut %, Resolve Days & Agree %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Plan. Pract. / JRS' },
      { key: 'tool', label: 'Spatial Tool', type: 'text', placeholder: 'Corridor / RTRW / TDR' },
      { key: 'scale', label: 'Scope', type: 'text', placeholder: '1–5 districts' },
      { key: 'gain', label: 'Result', type: 'text', placeholder: '-68% clash, 60d res.' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Sprawl / drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Zones & Corridors)',
      title: 'Zones/Plans, Protected Ha/km, Buffer (m) & Track Log',
      addLabel: 'Add Spatial Zone',
      columns: [
        { key: 'szId', label: 'Zone / Plan', type: 'text', placeholder: 'RTRW-01', mono: true },
        { key: 'haN', label: 'Area (ha / km)', type: 'number', placeholder: '1400', min: '1' },
        { key: 'bufM', label: 'Buffer (m) / Yrs', type: 'number', placeholder: '250', min: '0' },
        { key: 'cmpPct', label: 'Stakeholder Agree %', type: 'number', placeholder: '88', min: '0', max: '100' },
        { key: 'kind', label: 'Type', type: 'select', options: ['Urban Zoning / Dairy Belt', 'Pastoral Corridor / Treaty', 'Park Tribunal / Displacement', 'Land Bank / RTRW / Reserve'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Peace & Retention)',
      title: 'Eviction/Clash/Lawsuit Cut, Farms Kept % & Resolve Days',
      addLabel: 'Add Plan Review',
      columns: [
        { key: 'prId', label: 'Cycle / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Clash/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Planned Clash/Loss', type: 'number', placeholder: '30', step: '0.5', min: '0' },
        { key: 'kptPct', label: 'Farms Kept / Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'resD', label: 'Resolve (days)', type: 'number', placeholder: '45', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Area / Corridor', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Agree %', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Clash / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'resD', label: 'Mean Resolve', unit: ' d', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Municipal Spatial Planners', roleResponsibility: 'RTRW circular zoning, dairy-belt TDR rules, and youth idle-land banks', coordinationCadence: 'Quarterly' },
      { organization: 'Joint Park–Village Tribunals', roleResponsibility: 'Neutral 60-day boundary mediation and NDVI drought-reserve openings', coordinationCadence: 'Monthly' },
      { organization: 'Herder & Resident Associations', roleResponsibility: 'Participatory 3D GIS mapping protecting water, shade, and neighborhood air', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Fair Market Displacement Pay', description: 'Compensate relocated barns, biogas domes, and livelihoods transparently.' },
      { label: 'Dignified Youth Entry Plots', description: 'Lease idle city-edge lands to landless youth rather than speculators.' },
      { label: 'Neutral Participatory Maps', description: 'Draw buffer and corridor lines jointly with herders, farmers, and towns.' },
      { label: 'Safe Road-Crossing Sightlines', description: 'Pair corridors with fencing and reflective tags curbing night crashes.' },
    ],
  },
  contracts_leases_trusts: {
    hypothesisLabel: 'Perhutanan Sosial, Plantation, Residue, Land Trust, Co-Lease, Land-Pool, PES, Gaduhan & Charity Hypothesis',
    sampleALabel: 'Social Forest / Plantation / Residue / Trust / Co-Lease / Pool / PES / Gaduhan / Charity Deed',
    sampleBLabel: 'Signed Contracts #, Term Years, Dispute Cut % & Fair Share %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / FAO Leg.' },
      { key: 'deed', label: 'Contract Type', type: 'text', placeholder: 'Gaduhan / Trust / PES' },
      { key: 'term', label: 'Term (yr)', type: 'text', placeholder: '3–35 yrs / ∞' },
      { key: 'gain', label: 'Stability', type: 'text', placeholder: '-78% dispute, 94% kept' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Verbal bias' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Deeds & Contracts)',
      title: 'Contracts Signed, Area (ha), Term Yrs & Vehicle Log',
      addLabel: 'Add Lease / Trust',
      columns: [
        { key: 'dlId', label: 'Template / Site', type: 'text', placeholder: 'CTR-01', mono: true },
        { key: 'ctrN', label: 'Signed (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'trmYr', label: 'Term (yrs)', type: 'number', placeholder: '15', min: '1' },
        { key: 'haVal', label: 'Ha / Cows', type: 'number', placeholder: '420', min: '1' },
        { key: 'kind', label: 'Template', type: 'select', options: ['Social Forestry / Plantation', 'Residue / Gaduhan / Co-Lease', 'Land Trust / Charity / Pool', 'Watershed PES / PPP'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fairness & Peace)',
      title: 'Dispute/Tax Cut, Retention % & Fair-Share Score',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'awId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Verbal Dispute/Tax', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Contract Dispute/Tax', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Active / Kept %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'frSc', label: 'Fairness (1–10)', type: 'number', placeholder: '9.0', step: '0.1', min: '1', max: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'ctrN', label: 'Contracts Signed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'trmYr', label: 'Mean Term Length', unit: ' yr', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dispute / Tax Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Kept / Active', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Councils & Notaries', roleResponsibility: 'Plain-language bilingual contract witnesses, archive ledgers, and peace waivers', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Op & Foundation Trustees', roleResponsibility: 'Holding perpetual Wakaf/ag trusts, pooling plots, and running PES payouts', coordinationCadence: 'Semi-annual' },
      { organization: 'Forestry & Estate Partners', roleResponsibility: 'Renewing silvopasture leases and tracking canopy covenants annually', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Plain-Language Bilingual Contracts', description: 'Eliminate tricky fine-print clauses disadvantaging low-literacy caretakers.' },
      { label: 'Force-Majeure Death Waivers', description: 'Protect share-farmers fairly when verified floods or epidemics hit herds.' },
      { label: 'Right-to-Exit Land Pooling', description: 'Allow co-op members clean withdrawal equity protecting family autonomy.' },
      { label: 'Anti-Capture Public-Farm Clauses', description: 'Keep native breeds publicly owned inside all state PPP lease deals.' },
    ],
  },
  environmental_welfare_regulation: {
    hypothesisLabel: 'Runoff, Tax Rebate, Water Rights, Clearing Gaps, Biogas Safety, Whistleblower, Welfare & Pollution Hypothesis',
    sampleALabel: 'Runoff / Tax Rebate / Water Law / Clear Gap / Biogas Code / Whistle / Welfare / Pollution Remedy',
    sampleBLabel: 'Pollution/Clear/Crash Cut %, Compliance %, Win Rate % & Fine Collection %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Env. Law / Anim. Pol.' },
      { key: 'rule', label: 'Regulation', type: 'text', placeholder: 'BOD / Water / Welfare / ABS' },
      { key: 'target', label: 'Regulated Unit', type: 'text', placeholder: 'Ranch / Mill / Port' },
      { key: 'gain', label: 'Effect', type: 'text', placeholder: '-65% BOD, 90% comp.' },
      { key: 'gap', label: 'Gap', type: 'text', placeholder: 'Weak audit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Inspections & Claims)',
      title: 'Sites Audited, Grace Months, Code/Tax Delta & Log',
      addLabel: 'Add Compliance Cohort',
      columns: [
        { key: 'cpId', label: 'Agency / Zone', type: 'text', placeholder: 'REG-01', mono: true },
        { key: 'sitN', label: 'Sites / Claims', type: 'number', placeholder: '60', min: '1' },
        { key: 'grcMo', label: 'Grace / Wait (mo)', type: 'number', placeholder: '12', min: '0' },
        { key: 'rebPct', label: 'Rebate / Bond %', type: 'number', placeholder: '30', min: '0', max: '100' },
        { key: 'kind', label: 'Rule', type: 'select', options: ['Runoff / Water / Pollution', 'Clearing / Heritage ABS', 'Biogas Safety / Road Stray', 'Welfare / Whistleblower'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Compliance & Remedies)',
      title: 'Violation/BOD/Crash Cut, Pass % & Payout Days',
      addLabel: 'Add Annual Audit',
      columns: [
        { key: 'auId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Viol./BOD', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Enforced Viol./BOD', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'cmpPct', label: 'Compliance / Win %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'payD', label: 'Payout / Fix (d)', type: 'number', placeholder: '35', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sitN', label: 'Sites / Claims', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'payD', label: 'Mean Fix / Payout', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Violation / BOD Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cmpPct', label: 'Mean Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental & Vet Regulators', roleResponsibility: 'Fair grace-period audits, creek BOD tests, and highway/transport welfare checks', coordinationCadence: 'Quarterly' },
      { organization: 'Public Prosecutors & Ombuds', roleResponsibility: 'Whistleblower anonymity, speculative-clearing fines, and factory remediation', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Defense Unions', roleResponsibility: 'Ensuring big polluters pay strict liability rather than blaming poor farms', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Human Drinking Wells Come First', description: 'Cap intensive forage borewells lawfully whenever village water drops.' },
      { label: 'Target Big Speculators, Not Poor', description: 'Aim clearing fines squarely at wealthy illegal syndicates over small families.' },
      { label: 'Safe Anonymous Whistleblowing', description: 'Protect border vets reporting bribe-driven smuggled diseased herds.' },
      { label: 'Strict Industrial Polluter Liability', description: 'Fund independent grass toxin tests sparing polluted farmers court fees.' },
    ],
  },
  licensing_trade_comparative_law: {
    hypothesisLabel: 'Chattel Credit, Oil-Palm Path, Legal Defs, Microgrid, Milk Licensing, SPS, Digital ID, Grid & Master Hypothesis',
    sampleALabel: 'Chattel Credit / Palm Path / Regen Def / Microgrid / Milk Permit / WTO SPS / Digital ID / Grid / Master',
    sampleBLabel: 'Approval Days/Fees Cut %, Pass/Legal %, Markets Opened & Laws Harmonized',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Law / J. Int. Trade' },
      { key: 'statute', label: 'Reform / Treaty', type: 'text', placeholder: 'SPS / Sandbox / Permit' },
      { key: 'juris', label: 'Country / Bloc', type: 'text', placeholder: 'ASEAN / Nat. / Prov.' },
      { key: 'gain', label: 'Relief', type: 'text', placeholder: '-75% days, -62% fee' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Silo agencies' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Permits & Reforms)',
      title: 'Reforms/Entities, Fee $, Days Wait & Track Log',
      addLabel: 'Add Reform Module',
      columns: [
        { key: 'rfId', label: 'Module / Agency', type: 'text', placeholder: 'LAW-01', mono: true },
        { key: 'entN', label: 'Entities / Orgs', type: 'number', placeholder: '45', min: '1' },
        { key: 'feeUsd', label: 'Fee ($/permit)', type: 'number', placeholder: '45', step: '5', min: '0' },
        { key: 'lvrN', label: 'Clauses / Steps #', type: 'number', placeholder: '8', min: '1' },
        { key: 'kind', label: 'Reform', type: 'select', options: ['Chattel Credit / Digital Title', 'Milk Licensing / Biogas Grid', 'Oil-Palm / Regen Legal Defs', 'WTO SPS / Global / Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Speed & Access)',
      title: 'Wait/Fee Cut, Compliance/Pass % & Markets +',
      addLabel: 'Add Reform Review',
      columns: [
        { key: 'rrId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Old Wait (days)', type: 'number', placeholder: '180', step: '5', min: '0' },
        { key: 'endVal', label: 'New Wait (days)', type: 'number', placeholder: '32', step: '2', min: '0' },
        { key: 'pasPct', label: 'Pass / Valid %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'mktN', label: 'Markets / Hubs +', type: 'number', placeholder: '6', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'entN', label: 'Entities Enabled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'feeUsd', label: 'Mean Permit Fee', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Approval Wait Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'pasPct', label: 'Mean Pass / Valid', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Trade, Energy & Ag Ministries', roleResponsibility: 'Harmonizing sandboxes, SPS zones, digital title acts, and milk permits', coordinationCadence: 'Semi-annual' },
      { organization: 'Rural Credit & Utility Boards', roleResponsibility: 'Accepting biometric cow collateral and fair biogas net-metering tariffs', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy/Beef Legal Drafters', roleResponsibility: 'Translating Master Blueprint #2150 clauses into adoptable district bills', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Risk-Tiered Micro-Dairy Fairness', description: 'Protect clean village plants from mega-factory fee walls blocking entry.' },
      { label: 'Zero Greenwash Legal Definitions', description: 'Tie “regenerative” labels strictly to measurable soil and welfare proofs.' },
      { label: 'Sovereign Rural Power Rights', description: 'Allow farming co-ops fair tariffs exporting surplus clean biogas power.' },
      { label: 'Open Court-Valid Cattle IDs', description: 'Guard poor owners from cattle theft using affordable biometric title proof.' },
    ],
  },
};

export function buildCluster43Config(spec: Cluster43ConfigSpec): ProjectInstrumentConfig {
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
