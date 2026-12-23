import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster32Archetype =
  | 'global_partnerships_consortia'
  | 'open_science_commons_ip'
  | 'finance_endowments_prizes'
  | 'nexus_wefe_peace_urban'
  | 'roadmaps_education_manifesto';

export interface Cluster32ConfigSpec {
  slug: string;
  archetype: Cluster32Archetype;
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

const ARCHETYPES: Record<Cluster32Archetype, Tpl> = {
  global_partnerships_consortia: {
    hypothesisLabel: 'Global Consortia, South–South, Regional Pacts & Practitioner Network Hypothesis',
    sampleALabel: 'Bridge / Dairy Lessons / South–South / CH4 Lab / Trade Pact / Alumni / Think Tank',
    sampleBLabel: 'Labs/Countries Linked, Lag/Delay Cut %, Co-Design % & Scale Factor',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nature Food / Glob. Food' },
      { key: 'coal', label: 'Coalition', type: 'text', placeholder: 'Consortium / Pact / Net' },
      { key: 'scope', label: 'Geography', type: 'text', placeholder: 'SEA / Africa / Global' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '-55% lag, 24 hubs' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Coord. / funding' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Partners & Nodes)',
      title: 'Countries/Hubs Linked, Active Members, Budget $k & Track Log',
      addLabel: 'Add Partnership Node',
      columns: [
        { key: 'ptId', label: 'Hub / Pact', type: 'text', placeholder: 'NET-01', mono: true },
        { key: 'hubN', label: 'Hubs / Labs', type: 'number', placeholder: '14', min: '0' },
        { key: 'memN', label: 'Practitioners', type: 'number', placeholder: '240', min: '0' },
        { key: 'budK', label: 'Budget ($k/yr)', type: 'number', placeholder: '180', min: '0' },
        { key: 'kind', label: 'Scope', type: 'select', options: ['Bridge / Lessons', 'South–South / CH4', 'Regional Trade / Lab', 'Alumni / Think Tank'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Speed & Uptake)',
      title: 'Lag/Delay/Cost Cut, Uptake/Pass % & Scale Factor ×',
      addLabel: 'Add Network Wave',
      columns: [
        { key: 'wvId', label: 'Year / Phase', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Lag/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Network Lag/Cost', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'upPct', label: 'Uptake / Active %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'sclX', label: 'Scale / ROI (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hubN', label: 'Hubs / Labs Linked', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'memN', label: 'Practitioners', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lag / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptake / Active', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Research Consortia', roleResponsibility: 'Harmonized trial protocols, open benchmarks, and shared peer reviews', coordinationCadence: 'Quarterly' },
      { organization: 'Farmer & Alumni Federations', roleResponsibility: 'Field hosting, farmer-to-farmer exchanges, and co-design priorities', coordinationCadence: 'Monthly' },
      { organization: 'Philanthropy & Policy Think Tanks', roleResponsibility: 'Multi-year patient compacts and independent evidence synthesis', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Equal Global South Voice', description: 'Local institutes co-lead agenda setting and first-author publications.' },
      { label: 'Independent From Corporate Capture', description: 'Policy briefs disclose all funding sources transparently.' },
      { label: 'Two-Way Mutual Learning', description: 'Practitioner wisdom valued equally alongside academic publications.' },
      { label: 'Failure Logs Shared Openly', description: 'Networks share what failed so peers never repeat costly errors.' },
    ],
  },
  open_science_commons_ip: {
    hypothesisLabel: 'Open Hardware, Data Sovereignty, Preprints, Twins & IP Commons Hypothesis',
    sampleALabel: 'Tech Transfer / PPP Sovereignty / Hardware / Seed / Preprint / Twin / Herbal IP',
    sampleBLabel: 'Cost/Fee Cut %, Open-License Pass %, Replicators # & Fairness %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sci. Data / HardwareX' },
      { key: 'lic', label: 'License / Std', type: 'text', placeholder: 'OSHWA / CC-BY / ABS' },
      { key: 'asset', label: 'Commons Type', type: 'text', placeholder: 'CAD / Seed / Twin / AI' },
      { key: 'gain', label: 'Savings', type: 'text', placeholder: '-58% cost, 100% open' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Biopiracy / drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Open Assets & Hubs)',
      title: 'Blueprints/Assets, Replicators, Local Languages & Track Log',
      addLabel: 'Add Open Asset',
      columns: [
        { key: 'osId', label: 'Asset / Repo', type: 'text', placeholder: 'OPN-01', mono: true },
        { key: 'astN', label: 'Assets (#)', type: 'number', placeholder: '18', min: '0' },
        { key: 'repN', label: 'Replicators', type: 'number', placeholder: '42', min: '0' },
        { key: 'lngN', label: 'Languages (#)', type: 'number', placeholder: '6', min: '1' },
        { key: 'kind', label: 'Type', type: 'select', options: ['Tech / Hardware / Kit', 'Data / Seed / Herbal IP', 'Preprint / Grant Lib.', 'Digital Twin / Meta-AI'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Equity & Replication)',
      title: 'Cost/Time/Fee Cut, ABS/Pass % & User Rating',
      addLabel: 'Add Commons Audit',
      columns: [
        { key: 'auId', label: 'Release', type: 'text', placeholder: 'V2-26', mono: true },
        { key: 'baseVal', label: 'Closed Cost/Time', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Open Cost/Time', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'absPct', label: 'License / ABS %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'rScr', label: 'Quality (0–100)', type: 'number', placeholder: '90', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'astN', label: 'Open Assets Shared', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'repN', label: 'Active Replicators', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Time Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'absPct', label: 'Mean ABS / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Science & Hardware Guilds', roleResponsibility: 'CAD verification, multilingual digest edits, and open-license checks', coordinationCadence: 'Monthly' },
      { organization: 'Community IP & Seed Custodians', roleResponsibility: 'Prior informed consent, defensive registries, and ABS royalty trusts', coordinationCadence: 'Quarterly' },
      { organization: 'Rural Makers & Extensionists', roleResponsibility: 'Field builds, spare-part feedback, and AI-database error flags', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Biopiracy Tolerance', description: 'Indigenous breeds, seeds, and herbal remedies require signed community IP.' },
      { label: 'Farmer Data Sovereignty', description: 'Raw herd and soil data stay owned by cooperatives, never resold.' },
      { label: 'Multilingual Accessibility', description: 'Key manuals ship in plain audio and visual local-language formats.' },
      { label: 'Locally Repairable Engineering', description: 'Hardware designs rely on welding rods and spares sold in market towns.' },
    ],
  },
  finance_endowments_prizes: {
    hypothesisLabel: 'Blended Finance, Endowments, Prizes, Registries & Hybrid Models Hypothesis',
    sampleALabel: 'Unified Grant / Faith / Prize / SWF / Endowment / Registry / Relief / Hybrid',
    sampleBLabel: 'Admin/Fee Cut %, Farmer Share %, Real Return % & Capital Leveraged',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Fin.' },
      { key: 'veh', label: 'Capital Tool', type: 'text', placeholder: 'Endow / Prize / Blend' },
      { key: 'size', label: 'Scale ($M)', type: 'text', placeholder: '$2M–$500M' },
      { key: 'gain', label: 'Efficiency', type: 'text', placeholder: '78% to farm, 5% real' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Mission drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Funds & Instruments)',
      title: 'Vehicles Modeled, Corpus $M, Horizon (yrs) & Structure Log',
      addLabel: 'Add Fund Vehicle',
      columns: [
        { key: 'fnId', label: 'Fund / Prize', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'corM', label: 'Capital ($M)', type: 'number', placeholder: '25', step: '0.5', min: '0' },
        { key: 'horYr', label: 'Horizon (yrs)', type: 'number', placeholder: '25', min: '1' },
        { key: 'prjN', label: 'Grantees (#)', type: 'number', placeholder: '40', min: '0' },
        { key: 'kind', label: 'Instrument', type: 'select', options: ['Unified / Faith / Hybrid', 'Prize / SWF / DevBank', 'Perpetual / Solidarity', 'Global Credit Registry'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Impact & Integrity)',
      title: 'Admin/Delay Cut, Farmer Share % & Real Yield / SROI',
      addLabel: 'Add Fund Year',
      columns: [
        { key: 'yrId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Fee/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Streamlined Fee/Lag', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'frmPct', label: 'Farmer / Pass %', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'retPct', label: 'Real Yield / ROI %', type: 'number', placeholder: '5.4', step: '0.2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'corM', label: 'Total Capital ($M)', unit: ' $M', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'prjN', label: 'Grantees / Hubs', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fee / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'frmPct', label: 'Mean Farmer Share', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Endowment & Faith Trustees', roleResponsibility: 'Fiduciary asset mix, perpetual spend caps, and annual mission audits', coordinationCadence: 'Quarterly' },
      { organization: 'Independent Registry Auditors', roleResponsibility: 'Anti-double-counting checks, milestone verification, and payouts', coordinationCadence: 'Semi-annual' },
      { organization: 'Community Recipient Boards', roleResponsibility: 'Co-approving fund priorities and monitoring farmer fee pass-through', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: '75%+ Credit Value to Farmers', description: 'Registry caps broker fees so climate finance actually lifts households.' },
      { label: 'Anti-Mission-Drift Firewalls', description: 'Hybrid enterprises legally ring-fence nutrition and equity targets.' },
      { label: 'Fast Humanitarian Payouts', description: 'Parametric solidarity pools release relief inside 72 hours.' },
      { label: 'Transparent Public Ledgers', description: 'Audited annual disbursements posted openly preventing elite capture.' },
    ],
  },
  nexus_wefe_peace_urban: {
    hypothesisLabel: 'WEFE Nexus, GBF, Restoration, Peace, Bioeconomy & Planetary Bounds Hypothesis',
    sampleALabel: 'GBF / UN Decade / Soil-Loop / HDP Peace / 4-Sector / Trade / WEFE / Bounds',
    sampleBLabel: 'Co-Benefits #, Waste/Overshoot/Clash Cut %, Protein + % & Basin Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lancet / One Earth' },
      { key: 'nex', label: 'Nexus Scope', type: 'text', placeholder: 'WEFE / GBF / HDP' },
      { key: 'scale', label: 'Scale', type: 'text', placeholder: 'Basin / National / Global' },
      { key: 'gain', label: 'Synergy', type: 'text', placeholder: '+32% prot., -48% waste' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Siloed budgets' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Basins & Systems)',
      title: 'Basins/Estates, Area (k ha), Sectors Linked & Scope Log',
      addLabel: 'Add Nexus System',
      columns: [
        { key: 'nxId', label: 'Basin / Case', type: 'text', placeholder: 'NEX-01', mono: true },
        { key: 'haK', label: 'Area (k ha)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'secN', label: 'Sectors (#)', type: 'number', placeholder: '4', min: '1' },
        { key: 'hhN', label: 'Households', type: 'number', placeholder: '650', min: '0' },
        { key: 'kind', label: 'Nexus', type: 'select', options: ['GBF / UN Rest. / Soil', 'HDP Peace / Urban', '4-Sector / WEFE', 'Trade / Reserve / Bound'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Planetary & Human Gains)',
      title: 'Waste/Clash/Overshoot Cut, Safe-Ceiling % & LER / Gain +%',
      addLabel: 'Add Synthesis Row',
      columns: [
        { key: 'syId', label: 'Metric / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Siloed Loss/Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Nexus Loss/Risk', type: 'number', placeholder: '44', step: '0.5', min: '0' },
        { key: 'bndPct', label: 'Safe-Bound Pass %', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'gainPct', label: 'Yield / Prot. +%', type: 'number', placeholder: '28', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haK', label: 'Area (k ha)', unit: ' k ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'secN', label: 'Mean Sectors Linked', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bndPct', label: 'Mean Bound Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Basin & Ecosystem Agencies', roleResponsibility: 'Aligning water, wildlife corridors, carbon, and pasture caps jointly', coordinationCadence: 'Quarterly' },
      { organization: 'Humanitarian & Food Security Desks', roleResponsibility: 'Pre-positioning fodder/vaccine reserves and urban school-milk links', coordinationCadence: 'Quarterly' },
      { organization: 'Mixed Farming Communities', roleResponsibility: 'Co-managing crop–cattle–fish–tree loops and peace-council compacts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Single-Metric Tunnel Vision', description: 'Carbon targets never override nutrition, dignity, or biodiversity.' },
      { label: 'Protect Pastoral Peace First', description: 'HDP programs pair fodder relief directly with neutral mediation.' },
      { label: 'Fair Trade Without Smallholder Ban', description: 'Climate border rules fund transition aid instead of blocking poor farms.' },
      { label: 'Respect Planetary Ceilings', description: 'Regional stocking budgets honor real water, N/P, and land boundaries.' },
    ],
  },
  roadmaps_education_manifesto: {
    hypothesisLabel: 'Manuals, Curricula, Universal Design, Ethics & 21st-Century Manifesto Hypothesis',
    sampleALabel: 'Farm Manual / Behavioral / Impact Std / Academy / Roadmap / Design / Manifesto',
    sampleBLabel: 'Modules/Pillars Complete, Survival/Retain %, Equity Score & Adoption %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Educ. / Sustain.' },
      { key: 'frm', label: 'Framework', type: 'text', placeholder: 'Roadmap / Curric. / Charter' },
      { key: 'aud', label: 'Audience', type: 'text', placeholder: 'Co-ops / Univ / Policy' },
      { key: 'gain', label: 'Result', type: 'text', placeholder: '86% retain, 5/5 pillars' },
      { key: 'gap', label: 'Challenge', type: 'text', placeholder: 'Sustained funding' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Blueprints & Cohorts)',
      title: 'Manuals/Modules, Institutions, Learners/Farms & Track Log',
      addLabel: 'Add Blueprint / Unit',
      columns: [
        { key: 'bpId', label: 'Unit / Cohort', type: 'text', placeholder: 'MAP-01', mono: true },
        { key: 'modN', label: 'Modules / Steps', type: 'number', placeholder: '12', min: '1' },
        { key: 'orgN', label: 'Orgs / Univs', type: 'number', placeholder: '10', min: '0' },
        { key: 'lrnN', label: 'People Reached', type: 'number', placeholder: '320', min: '0' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Manual / Roadmap / Design', 'Academy / Curriculum', 'Citizen Sci / Safety', 'Impact Std / Manifesto'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Readiness & Equity)',
      title: 'Dip/Injury/Cost Cut, Retention/Pass % & Holistic Score',
      addLabel: 'Add Milestone Check',
      columns: [
        { key: 'msId', label: 'Phase / Yr', type: 'text', placeholder: 'YR-5', mono: true },
        { key: 'baseVal', label: 'Baseline Dip/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Guided Dip/Gap', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Retain / Equity %', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'holScr', label: 'Holistic (0–100)', type: 'number', placeholder: '92', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'modN', label: 'Modules / Steps', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'lrnN', label: 'People Reached', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dip / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retain / Equity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Training Academies', roleResponsibility: 'Hands-on regenerative fellowships, curriculum testing, and alumni care', coordinationCadence: 'Quarterly' },
      { organization: 'Grassroots Co-Ops & Citizen Scientists', roleResponsibility: 'Testing transition roadmaps, accessible barns, and wet-market upgrades', coordinationCadence: 'Monthly' },
      { organization: 'Global Stewardship Council', roleResponsibility: 'Five-capital accounting, labor ethics, and manifesto stewardship', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Human–Animal–Land Reciprocity', description: 'Cattle ecosystems honor dignity, living soils, and community duties.' },
      { label: 'Universal Physical Inclusion', description: 'Barn tools and parlors welcome elders, women, youth, and disabled keepers.' },
      { label: 'Upgrade Instead of Evict', description: 'Informal market safety lifts vendors rather than demolishing livelihoods.' },
      { label: 'Five-Capital Honesty', description: 'Soil, water, nutrition, fairness, and carbon scored equally together.' },
    ],
  },
};

export function buildCluster32Config(spec: Cluster32ConfigSpec): ProjectInstrumentConfig {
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
