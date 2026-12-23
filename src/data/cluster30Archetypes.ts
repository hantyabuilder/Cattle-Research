import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster30Archetype =
  | 'commons_ostrom_rules'
  | 'coop_democracy_finance'
  | 'conflict_mediation_law'
  | 'forest_water_buffers'
  | 'transparent_bylaws_tool';

export interface Cluster30ConfigSpec {
  slug: string;
  archetype: Cluster30Archetype;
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

const ARCHETYPES: Record<Cluster30Archetype, Tpl> = {
  commons_ostrom_rules: {
    hypothesisLabel: 'Ostrom Commons, Customary Law & Collective Biosecurity Hypothesis',
    sampleALabel: 'Grazing Rule / Customary Law / Dip Fee / Peer Biosecurity / Quarantine',
    sampleBLabel: 'Compliance %, Biomass/Safety Gain %, Conflict Cut % & Breach Rate',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Commons' },
      { key: 'rule', label: 'Rule Mechanism', type: 'text', placeholder: 'Ostrom / Adat / Peer' },
      { key: 'scale', label: 'Sites', type: 'text', placeholder: 'Village / District' },
      { key: 'gain', label: 'Compliance Δ', type: 'text', placeholder: '86% comp, -55% breach' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Elite override' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Commons & Rules)',
      title: 'Villages/Posts, Households, Shared Area (ha) & Rule Type Log',
      addLabel: 'Add Commons Site',
      columns: [
        { key: 'cmId', label: 'Site / Post', type: 'text', placeholder: 'COM-01', mono: true },
        { key: 'hhN', label: 'Households', type: 'number', placeholder: '85', min: '0' },
        { key: 'haVal', label: 'Shared (ha)', type: 'number', placeholder: '320', min: '0' },
        { key: 'monN', label: 'Monitors (#)', type: 'number', placeholder: '6', min: '0' },
        { key: 'kind', label: 'Rule Type', type: 'select', options: ['Ostrom / Adat Rule', 'Dip / Vet Fee Pool', 'Peer Biosecurity', 'Faith / Quarantine'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Compliance & Health)',
      title: 'Breach/Conflict/Fire Cut, Rule Compliance % & Trust Score',
      addLabel: 'Add Season Audit',
      columns: [
        { key: 'auId', label: 'Season / Yr', type: 'text', placeholder: 'DRY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Breach', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Chartered Breach', type: 'number', placeholder: '36', step: '0.5', min: '0' },
        { key: 'compPct', label: 'Compliance (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'truScr', label: 'Trust (0–100)', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Total Households', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'haVal', label: 'Shared Area (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Breach / Clash Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'compPct', label: 'Mean Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Grazing Councils', roleResponsibility: 'Boundary patrols, seasonal rest openings, and transparent fine ledgers', coordinationCadence: 'Monthly' },
      { organization: 'Customary & Faith Elders', roleResponsibility: 'Moral stewardship oaths, social backing, and fair dispute hearings', coordinationCadence: 'Quarterly' },
      { organization: 'Para-Vet & Dip Committees', roleResponsibility: 'Bath strength checks, quarantine tags, and visitor logs', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Graduated Fair Sanctions', description: 'First-time honest errors receive warnings; only repeat breaches pay fines.' },
      { label: 'Zero Collective Scapegoating', description: 'Penalties target verified violators rather than punishing minority clans.' },
      { label: 'Equal Voice for Poor Keepers', description: 'Small herd owners hold equal ballot votes alongside wealthy graziers.' },
      { label: 'Transparent Fine Ledgers', description: 'Every collected fee goes publicly back into grass seed or water pumps.' },
    ],
  },
  coop_democracy_finance: {
    hypothesisLabel: 'Co-Op Democracy, Merger, Credit, Mutual & Anti-Capture Hypothesis',
    sampleALabel: 'Audit / Federation / Profit Rule / BUMDes / Quota / Credit / Mutual',
    sampleBLabel: 'Member Trust, Price/Margin +%, Diversion/PAR Cut % & Turnout %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Coop.' },
      { key: 'inst', label: 'Institution', type: 'text', placeholder: 'Federation / Credit / Mutual' },
      { key: 'mem', label: 'Members', type: 'text', placeholder: '200–10,000' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '+12% price, PAR <3%' },
      { key: 'gap', label: 'Vulnerability', type: 'text', placeholder: 'Capture / inertia' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cooperatives & Pools)',
      title: 'Co-Ops Audited, Active Members, Turnover $k & Model Log',
      addLabel: 'Add Co-Op / Pool',
      columns: [
        { key: 'cpId', label: 'Co-Op / Pool', type: 'text', placeholder: 'COP-01', mono: true },
        { key: 'memN', label: 'Members (n)', type: 'number', placeholder: '320', min: '0' },
        { key: 'volK', label: 'Turnover ($k/yr)', type: 'number', placeholder: '180', min: '0' },
        { key: 'womPct', label: 'Women Seats %', type: 'number', placeholder: '38', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Audit / Open-Book', 'Federation / Merger', 'Credit / Mutual', 'BUMDes / Quota / Youth'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Governance & Finance)',
      title: 'Leakage/Delay/Cost Cut, Retention % & Trust Score',
      addLabel: 'Add Governance Wave',
      columns: [
        { key: 'wvId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Reformed Loss/Cost', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Retention / Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'truScr', label: 'Trust (0–100)', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'memN', label: 'Total Members', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'womPct', label: 'Mean Women Seats', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Leak / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Member General Assemblies', roleResponsibility: 'One-member-one-vote elections, open-book sign-offs, and bylaw checks', coordinationCadence: 'Annual' },
      { organization: 'Independent Co-Op Auditors', roleResponsibility: 'Annual financial checks, milk deduction proofs, and mutual reserves', coordinationCadence: 'Semi-annual' },
      { organization: 'Women & Youth Leadership Caucuses', roleResponsibility: 'Quota representation, digital dashboard stewardship, and succession', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'One Member, One Vote', description: 'Wealthy herd owners never buy out democratic control of village co-ops.' },
      { label: 'Public Anti-Capture Lists', description: 'Grant recipients and audit statements posted visibly in plain language.' },
      { label: 'Inclusive Landless Access', description: 'Caretakers and milkers receive equitable votes and patronage shares.' },
      { label: 'Non-Partisan Governance', description: 'Co-op reserves shielded strictly from local electoral campaign capture.' },
    ],
  },
  conflict_mediation_law: {
    hypothesisLabel: 'Conflict Mediation, Tenure Law, Contracts & Legal Aid Hypothesis',
    sampleALabel: 'Crop Clash / Land Rights / Gaduhan Lease / Tribunals / Legal Aid',
    sampleBLabel: 'Settle Days Cut %, Repeat Dispute Cut %, Fairness % & Loss Saved $k',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Policy' },
      { key: 'mech', label: 'Legal / Med. Tool', type: 'text', placeholder: 'Tribunal / Lease / Title' },
      { key: 'cases', label: 'Cases Tracked', type: 'text', placeholder: '40–500 disputes' },
      { key: 'gain', label: 'Resolution', type: 'text', placeholder: '-68% days, 88% fair' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Enforcement lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cases & Contracts)',
      title: 'Cases/Deeds Reviewed, Parties Served, Cost $/case & Track Log',
      addLabel: 'Add Case / Clinic',
      columns: [
        { key: 'csId', label: 'District / Clinic', type: 'text', placeholder: 'LAW-01', mono: true },
        { key: 'casN', label: 'Cases / Deeds', type: 'number', placeholder: '64', min: '0' },
        { key: 'costUsd', label: 'Cost ($/case)', type: 'number', placeholder: '38', min: '0' },
        { key: 'dayVal', label: 'Settle (days)', type: 'number', placeholder: '14', min: '1' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['Crop / Stray Tribunal', 'Pastoral / Boundary Law', 'Gaduhan / Lease Contract', 'Legal Aid / Border Pact'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Justice & Peace)',
      title: 'Repeat/Delay Cut, Perceived Fairness % & Loss Prevented $k',
      addLabel: 'Add Follow-Up Wave',
      columns: [
        { key: 'fwId', label: 'Quarter / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Delay/Clash', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Mediated Delay/Clash', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'fairPct', label: 'Fairness Pass %', type: 'number', placeholder: '89', step: '0.5', min: '0', max: '100' },
        { key: 'savK', label: 'Loss Saved ($k)', type: 'number', placeholder: '42', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'casN', label: 'Total Cases / Deeds', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'dayVal', label: 'Mean Settle Days', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Clash / Delay Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'fairPct', label: 'Mean Fairness Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Neutral Mediation Panels', roleResponsibility: 'Balanced farmer-herder facilitation, photo valuations, and records', coordinationCadence: 'Monthly' },
      { organization: 'Rural Legal Aid Clinics', roleResponsibility: 'Plain-language contract reviews, corridor easements, and defense', coordinationCadence: 'Monthly' },
      { organization: 'District Land & Peace Boards', roleResponsibility: 'Statutory recognition of agreed migration routes and tribunal orders', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Landless Caretakers', description: 'Standard leases prevent abrupt seizure of tended livestock assets.' },
      { label: 'Impartial Mixed Panels', description: 'Tribunals include equal crop-farmer, herder, and women voices.' },
      { label: 'Communal Escape Corridors', description: 'Land titling preserves shared seasonal drought-grazing passages.' },
      { label: 'Zero Retaliatory Harm', description: 'Rapid payouts eliminate motives for poisoning or seizing stray cattle.' },
    ],
  },
  forest_water_buffers: {
    hypothesisLabel: 'Forest Co-Management, Waterhole, Drought Treaty & Watershed Hypothesis',
    sampleALabel: 'Forest Buffer / Waterhole / Drought Pact / JFM / Watershed / Canal',
    sampleBLabel: 'Fire/Clash/Turbidity Cut %, Uptime/Sapling % & Forage Gain t/ha',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Econ. / Forest' },
      { key: 'eco', label: 'Ecosystem', type: 'text', placeholder: 'Forest / Water / Basin' },
      { key: 'tool', label: 'Charter Type', type: 'text', placeholder: 'JFM / PES / Treaty' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '-52% fire, 92% surv.' },
      { key: 'gap', label: 'Hurdle', type: 'text', placeholder: 'Dry-season stress' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Ecosystems & Treaties)',
      title: 'Basins/Villages, Area (ha), Parties & Charter Track Log',
      addLabel: 'Add Charter Site',
      columns: [
        { key: 'ecId', label: 'Basin / Zone', type: 'text', placeholder: 'WSH-01', mono: true },
        { key: 'vilN', label: 'Villages (#)', type: 'number', placeholder: '12', min: '0' },
        { key: 'haVal', label: 'Area (k ha)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'pesUsd', label: 'Fund ($k/yr)', type: 'number', placeholder: '28', min: '0' },
        { key: 'kind', label: 'Charter', type: 'select', options: ['Forest Buffer / JFM', 'Waterhole / Canal', 'Drought Sharing Pact', 'City–Ranch Watershed'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Ecosystem & Peace)',
      title: 'Fire/Turbidity/Clash Cut, Uptime/Surv. % & Forage +%',
      addLabel: 'Add Annual Check',
      columns: [
        { key: 'anId', label: 'Season / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/NTU', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Co-Managed Loss/NTU', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'upPct', label: 'Uptime / Surv. %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'frgPct', label: 'Forage +%', type: 'number', placeholder: '22', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vilN', label: 'Villages Bound', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'haVal', label: 'Area (k ha)', unit: ' k ha', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Silt Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime / Surv.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Forest & Water Agencies', roleResponsibility: 'JFM permits, canal schedules, and downstream PES fee transfers', coordinationCadence: 'Quarterly' },
      { organization: 'Inter-Village Pastoral Councils', roleResponsibility: 'Drought trigger votes, waterhole pump fees, and grass-cut quotas', coordinationCadence: 'Monthly' },
      { organization: 'Municipal Water Utilities', roleResponsibility: 'Raw-water turbidity monitoring and upstream ranch buffer funding', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Cut-and-Carry Protects Saplings', description: 'Understory forage harvest replaces destructive free forest grazing.' },
      { label: 'Pre-Signed Fair Drought Triggers', description: 'Rainfall indexes trigger sharing calmly before animals starve.' },
      { label: 'Downstream Pays Upstream Fairly', description: 'Urban water users compensate ranchers for riparian buffer upkeep.' },
      { label: 'No Exclusion of Poor Herders', description: 'Waterhole queue rules guarantee livestock survival access first.' },
    ],
  },
  transparent_bylaws_tool: {
    hypothesisLabel: 'Digital Voting, Scorecards, GI, Sandboxes & Open Bylaws Hypothesis',
    sampleALabel: 'Ledger/Vote / GI Brand / PGS / Reputation / Sandbox / Bylaw Kit',
    sampleBLabel: 'Turnout/Adoption %, Setup Cost/Fraud Cut %, Trust & Master Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gov. Inf. Q. / Food Pol.' },
      { key: 'tool', label: 'Governance Tool', type: 'text', placeholder: 'Ledger / GI / PGS / Kit' },
      { key: 'users', label: 'Groups / Firms', type: 'text', placeholder: '10–200 co-ops' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '-60% cost, 88% trust' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Digital literacy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Toolkits & Pilots)',
      title: 'Groups/Brands Onboarded, Cost $, Active Users & Track Log',
      addLabel: 'Add Governance Tool',
      columns: [
        { key: 'tlId', label: 'Tool / Charter', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'grpN', label: 'Groups (#)', type: 'number', placeholder: '24', min: '0' },
        { key: 'usrN', label: 'Users (n)', type: 'number', placeholder: '480', min: '0' },
        { key: 'costUsd', label: 'Cost ($/grp)', type: 'number', placeholder: '65', min: '0' },
        { key: 'kind', label: 'Category', type: 'select', options: ['Digital Vote / Ledger', 'GI / PGS / Reputation', 'Sandbox / Gene Charter', 'Open Bylaws / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Trust & Efficiency)',
      title: 'Cost/Fraud/Lag Cut, Adoption % & Trust/Equity Score',
      addLabel: 'Add Benchmark Row',
      columns: [
        { key: 'bmId', label: 'Wave / Cohort', type: 'text', placeholder: 'W2-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Fraud', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Toolkit Cost/Fraud', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'adpPct', label: 'Adoption / Pass %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'truScr', label: 'Trust (0–100)', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'grpN', label: 'Groups Onboarded', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'usrN', label: 'Active Users', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Fraud Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adpPct', label: 'Mean Adoption', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Producer Associations & Guilds', roleResponsibility: 'Testing plain-language bylaws, GI specs, and PGS peer audits', coordinationCadence: 'Monthly' },
      { organization: 'Open-Gov & Fintech Builders', roleResponsibility: 'Offline-friendly voting tools, rating fraud guards, and open repos', coordinationCadence: 'Quarterly' },
      { organization: 'Regulators & Gene-Bank Boards', roleResponsibility: 'Safe sandbox waivers, ABS sharing rules, and public scorecards', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Plain-Language Local Scripts', description: 'Charters translated clearly so low-literacy members verify every clause.' },
      { label: 'Open-Source Royalty-Free Kits', description: 'Bylaws, PGS sheets, and scorecards stay free for all rural groups.' },
      { label: 'Whistleblower Safety First', description: 'Anonymous complaint channels shield vulnerable farmers from reprisals.' },
      { label: 'Farmer-Owned Data & Brand', description: 'GI labels and trader ratings remain controlled by producer collectives.' },
    ],
  },
};

export function buildCluster30Config(spec: Cluster30ConfigSpec): ProjectInstrumentConfig {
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
