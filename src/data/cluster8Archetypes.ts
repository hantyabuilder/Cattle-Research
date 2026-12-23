import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster8Archetype =
  | 'wildlife_conservation'
  | 'watershed_soil_restoration'
  | 'land_policy_governance'
  | 'finance_trade_safeguards'
  | 'disaster_master_framework';

export interface Cluster8ConfigSpec {
  slug: string;
  archetype: Cluster8Archetype;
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

const ARCHETYPES: Record<Cluster8Archetype, Tpl> = {
  wildlife_conservation: {
    hypothesisLabel: 'Biodiversity & Coexistence Hypothesis',
    sampleALabel: 'Forest-Edge / Corridor / Habitat Criteria',
    sampleBLabel: 'Species Transit, Loss & Livelihood Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Conserv. Biol. (2023)' },
      { key: 'region', label: 'Landscape', type: 'text', placeholder: 'e.g., Tropical Buffer' },
      { key: 'measure', label: 'Conservation Measure', type: 'text', placeholder: 'Boma / Corridor / Silvo' },
      { key: 'impact', label: 'Loss & Species Δ', type: 'text', placeholder: '-80% attack, +35% H’' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Multi-year maintenance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Site & Buffer Design)',
      title: 'Site Area, Protection Capex & Connectivity Log',
      addLabel: 'Add Site / Boma',
      columns: [
        { key: 'siteId', label: 'Zone / Boma ID', type: 'text', placeholder: 'ECO-01', mono: true },
        { key: 'areaHa', label: 'Area / Count (ha/#)', type: 'number', placeholder: '45', step: '0.5', min: '0' },
        { key: 'canopyPct', label: 'Cover / Shield (%)', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Capex ($/hd or ha)', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'durabYr', label: 'Durability (yrs)', type: 'number', placeholder: '6', step: '0.5', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Ecological & Loss Outcomes)',
      title: 'Conflict Drop, Biodiversity Index & Margin Log',
      addLabel: 'Add Survey Row',
      columns: [
        { key: 'trId', label: 'Transect / Village', type: 'text', placeholder: 'TRN-01', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Risk', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Buffer Loss', type: 'number', placeholder: '3.5', step: '0.5', min: '0' },
        { key: 'speciesN', label: 'Species / Transit #', type: 'number', placeholder: '28', min: '0' },
        { key: 'bcr', label: 'BCR / Income Δ', type: 'number', placeholder: '2.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Total Area / Units', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'canopyPct', label: 'Mean Cover / Shield', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Conflict / Loss Δ' },
      { kind: 'avg', source: 'downstream', key: 'speciesN', label: 'Mean Species / Transit', unit: '', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Park / Forestry Agency', roleResponsibility: 'Boundary patrols, camera-trap monitoring, and predator alert protocols', coordinationCadence: 'Monthly' },
      { organization: 'Forest-Edge Pastoral Households', roleResponsibility: 'Night enclosure upkeep, grazing-buffer rules, and incident logs', coordinationCadence: 'Weekly' },
      { organization: 'Conservation Ecology NGO', roleResponsibility: 'Biodiversity transects, boma co-funding, and rapid compensation links', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Retaliatory Wildlife Harm', description: 'Non-lethal deterrents and rapid loss funds prevent poisoning or trapping.' },
      { label: 'FPIC for Buffer Zoning', description: 'Indigenous and resident herders co-approve all corridor and boma maps.' },
      { label: 'Sensitive Species Location Mask', description: 'Exact endangered-species GPS points withheld from public exports.' },
      { label: 'Non-Toxic Deterrent Standard', description: 'Solar strobes and living fences protect both predator and cattle welfare.' },
    ],
  },
  watershed_soil_restoration: {
    hypothesisLabel: 'Soil, Water & Ecosystem Recovery Hypothesis',
    sampleALabel: 'Watershed / Slope / Restoration Plot Criteria',
    sampleBLabel: 'Hydrology, Residue & Carbon Sampling Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Degrad. Dev.' },
      { key: 'region', label: 'Eco-Zone', type: 'text', placeholder: 'e.g., Upland / Peat / Mine' },
      { key: 'practice', label: 'Restoration Method', type: 'text', placeholder: 'Riparian / Kraal / Embung' },
      { key: 'result', label: 'SOC, Runoff & Quality', type: 'text', placeholder: '-55% runoff, +1.8 t SOC' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Multi-year persistence' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Site Treatment & Load)',
      title: 'Plot Management, Stocking Rate & Cost Log',
      addLabel: 'Add Plot / Reach',
      columns: [
        { key: 'plotId', label: 'Plot / Reach ID', type: 'text', placeholder: 'WS-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'tluHa', label: 'Stocking (TLU/ha)', type: 'number', placeholder: '1.2', step: '0.1', min: '0' },
        { key: 'coverPct', label: 'Ground Cover (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'costHa', label: 'Cost ($/ha)', type: 'number', placeholder: '185', step: '5', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Hydrology & Soil Assay)',
      title: 'Runoff, SOC, Nutrient & Toxicity Recovery Log',
      addLabel: 'Add Assay Row',
      columns: [
        { key: 'smpId', label: 'Sample / Station', type: 'text', placeholder: 'HYD-01', mono: true },
        { key: 'baseVal', label: 'Degraded Baseline', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Restored Measure', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'socGain', label: 'SOC / DM / Safe', type: 'number', placeholder: '1.8', step: '0.1' },
        { key: 'paybackYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Total Area Monitored', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'coverPct', label: 'Mean Ground Cover', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Runoff / Risk Δ' },
      { kind: 'avg', source: 'downstream', key: 'socGain', label: 'Mean SOC / Recovery', unit: '', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Watershed & Soil Lab', roleResponsibility: 'Water quality, piezometer, SOC core, and heavy-metal/microplastic assays', coordinationCadence: 'Quarterly' },
      { organization: 'Local Grazing & Landholders', roleResponsibility: 'Rotational rest timing, filter-strip harvests, and pond maintenance', coordinationCadence: 'Monthly' },
      { organization: 'Environmental Regulator', roleResponsibility: 'Ex-mining/peatland compliance sign-off and PES verification', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Food-Chain Contaminant Clearance', description: 'Ex-mining and waste-edge sites block harvest if Pb/Cd exceeds Codex caps.' },
      { label: 'Downstream Drinking Water Priority', description: 'Riparian setbacks protect village wells ahead of cattle stream access.' },
      { label: 'Zero Peatland Drainage Burning', description: 'Rewetting water-table floors maintained year-round without fire clearing.' },
      { label: 'Dung-Beetle & Soil Fauna Care', description: 'Routine macrocyclic parasiticides avoided in grazing recovery zones.' },
    ],
  },
  land_policy_governance: {
    hypothesisLabel: 'Land-Use, Zoning & Institutional Policy Hypothesis',
    sampleALabel: 'Jurisdiction / Community / Regulation Scope',
    sampleBLabel: 'Compliance, Tenure & Conflict Metrics Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Policy' },
      { key: 'region', label: 'Country / Region', type: 'text', placeholder: 'e.g., ASEAN / East Africa' },
      { key: 'instrument', label: 'Policy / Governance', type: 'text', placeholder: 'Zoning / NDC / Mandate' },
      { key: 'impact', label: 'Comply & Equity Δ', type: 'text', placeholder: '+40% tenure, -50% clash' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Enforcement capacity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Jurisdiction & Rules)',
      title: 'Districts, Households, Enforcement & Cost Log',
      addLabel: 'Add Jurisdiction',
      columns: [
        { key: 'jurId', label: 'District / Case ID', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'hhCount', label: 'Households (#)', type: 'number', placeholder: '280', min: '0' },
        { key: 'complyPct', label: 'Compliance (%)', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'costFarm', label: 'Cost ($/farm/yr)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'tier', label: 'Model Type', type: 'select', options: ['Co-Mgmt', 'Statutory', 'PES', 'Hybrid'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Governance Outcomes)',
      title: 'Conflict Drop, Margin Shift & Audit Score Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Cluster / Year', type: 'text', placeholder: 'POL-01', mono: true },
        { key: 'baseIdx', label: 'Baseline Risk/Gap', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'endIdx', label: 'Endline Risk/Gap', type: 'number', placeholder: '26', step: '0.5', min: '0' },
        { key: 'equityPct', label: 'Equity / Reach (%)', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Fiscal BCR (×)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhCount', label: 'Households Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'complyPct', label: 'Mean Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseIdx', nextKey: 'endIdx', label: 'Conflict / Gap Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Fiscal BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Planning & Ag Ministries', roleResponsibility: 'Spatial zoning bylaws, tenure certification, and subsidy alignment', coordinationCadence: 'Quarterly' },
      { organization: 'Customary Elders & Farmer Unions', roleResponsibility: 'Participatory mapping, seasonal corridors, and village mediation', coordinationCadence: 'Monthly' },
      { organization: 'Independent Oversight Auditor', roleResponsibility: 'Public KPI scorecards, grievance resolution, and grant leakage checks', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Customary Tenure Recognition', description: 'Ancestral grazing routes mapped and protected before concessions.' },
      { label: 'Gender-Equal Representation', description: 'Women farmers hold voting seats across roundtables and land boards.' },
      { label: 'Graduated Non-Punitive Transitions', description: 'Informal vendors supported into compliance instead of abrupt shutdowns.' },
      { label: 'Public Open Grant Registries', description: 'Beneficiary lists and audit findings disclosed to eliminate leakage.' },
    ],
  },
  finance_trade_safeguards: {
    hypothesisLabel: 'Green Finance, Trade & Certification Hypothesis',
    sampleALabel: 'Facility / Bond / Value-Chain Cohort Criteria',
    sampleBLabel: 'Premium, Margin & ESG Compliance Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Ecol. Econ.' },
      { key: 'region', label: 'Market / Region', type: 'text', placeholder: 'e.g., Tropical Export' },
      { key: 'tool', label: 'Finance / Trade Tool', type: 'text', placeholder: 'Green Bond / Quota / Cert' },
      { key: 'outcome', label: 'Leverage & Margin Δ', type: 'text', placeholder: '2.8× cap, +11% prem.' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Smallholder audit cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Instrument & Cost)',
      title: 'Capital Mobilized, Audit Fee & Safeguard Log',
      addLabel: 'Add Program / Deal',
      columns: [
        { key: 'dealId', label: 'Facility / Deal ID', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'capM', label: 'Capital ($M)', type: 'number', placeholder: '12.0', step: '0.5', min: '0' },
        { key: 'auditUsd', label: 'MRV Cost ($/hd)', type: 'number', placeholder: '6.5', step: '0.5', min: '0' },
        { key: 'esgPct', label: 'ESG Pass (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'levX', label: 'Leverage (×)', type: 'number', placeholder: '2.6', step: '0.1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Market & Equity Impact)',
      title: 'Price Premium, Smallholder Margin & SROI Log',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'mktId', label: 'Chain / Cohort', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Share', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Reformed Cost/Share', type: 'number', placeholder: '82', step: '0.5', min: '0' },
        { key: 'premPct', label: 'Price / Income Δ%', type: 'number', placeholder: '11.5', step: '0.5' },
        { key: 'sroi', label: 'SROI / BCR (×)', type: 'number', placeholder: '3.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Total Capital Modeled', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'esgPct', label: 'Mean ESG Pass Rate', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'premPct', label: 'Mean Price/Income Δ', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'sroi', label: 'Mean SROI / BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Development Bank / Endowment', roleResponsibility: 'First-loss guarantees, green-bond taxonomy, and impact covenants', coordinationCadence: 'Quarterly' },
      { organization: 'Certified Off-Takers & Auditors', roleResponsibility: 'Group certification audits, premium price contracts, and zero-defor. proofs', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Producer Groups', roleResponsibility: 'FPIC governance, shared MRV records, and benefit-distribution audits', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Anti-Greenwashing Verification', description: 'Third-party annual audits validate wildlife-friendly and net-zero claims.' },
      { label: 'Smallholder Audit Cost Sharing', description: 'Group certification keeps per-farm MRV costs under 3% of price premium.' },
      { label: 'Grievance Mechanism Access', description: 'Independent anonymous hotline resolves land or labor complaints swiftly.' },
      { label: 'Fair Risk-Return Allocation', description: 'De-risking capital shields vulnerable farmers from first-loss shocks.' },
    ],
  },
  disaster_master_framework: {
    hypothesisLabel: 'Resilience, Biosecurity & Master-Strategy Hypothesis',
    sampleALabel: 'Island / Floodplain / National Pillar Criteria',
    sampleBLabel: 'Survival, Net-Zero & Equity Target Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., FAO / IPCC / Lancet' },
      { key: 'region', label: 'Scope', type: 'text', placeholder: 'e.g., Archipelago / National' },
      { key: 'lever', label: 'Resilience / Master Lever', type: 'text', placeholder: 'Quarantine / Evac / Net-Zero' },
      { key: 'target', label: 'Survival & BCR Target', type: 'text', placeholder: '+85% survival, BCR 3.8×' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Cross-pillar sequencing' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Preparedness & Pillars)',
      title: 'Staging Hubs, Cache Budget & Readiness Log',
      addLabel: 'Add Hub / Pillar',
      columns: [
        { key: 'hubId', label: 'Hub / Pillar ID', type: 'text', placeholder: 'STR-01', mono: true },
        { key: 'capM', label: 'Budget ($M)', type: 'number', placeholder: '10.0', step: '0.5', min: '0' },
        { key: 'headsK', label: 'Cattle / Farms (k)', type: 'number', placeholder: '40', step: '1', min: '0' },
        { key: 'readyPct', label: 'Readiness (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'respHr', label: 'Evac / Hold (hrs)', type: 'number', placeholder: '18', step: '1', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Long-Term Impact)',
      title: 'Mortality Averted, Net-Zero Gap & Macro BCR Log',
      addLabel: 'Add Milestone Row',
      columns: [
        { key: 'msId', label: 'Zone / Year', type: 'text', placeholder: '2040', mono: true },
        { key: 'baseVal', label: 'Baseline Loss / GHG', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Target Loss / GHG', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'equityPct', label: 'Smallholder Share %', type: 'number', placeholder: '70', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Macro BCR (×)', type: 'number', placeholder: '3.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Total Strategy Budget', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'readyPct', label: 'Mean Readiness Score', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Emission Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Macro BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Disaster / Quarantine Authority', roleResponsibility: 'Port holding centers, evacuation routes, and emergency fodder reserves', coordinationCadence: 'Quarterly' },
      { organization: 'National Climate & Ag Coalition', roleResponsibility: 'Net-zero pathway alignment, NDC finance, and public KPI tracking', coordinationCadence: 'Semi-annual' },
      { organization: 'Coastal / Village Farmer Leaders', roleResponsibility: 'Drill rehearsals, safe-mound upkeep, and cultural/welfare oversight', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Human & Animal Joint Evacuation', description: 'Refuge mounds shelter both families and cattle to stop fatal return trips.' },
      { label: 'Cultural & Religious Welfare Alignment', description: 'Slaughter and handling protocols honor both faith norms and Five Freedoms.' },
      { label: 'Disease-Free Island Biosecurity', description: 'Legal fast-track corridors replace risky informal border smuggling.' },
      { label: 'Open 2050 Accountability Charter', description: 'Publicly audited annual progress across equity, methane, and nutrition.' },
    ],
  },
};

export function buildCluster8Config(spec: Cluster8ConfigSpec): ProjectInstrumentConfig {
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
