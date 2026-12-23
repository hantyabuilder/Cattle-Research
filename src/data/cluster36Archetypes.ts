import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster36Archetype =
  | 'digital_trace_hardware'
  | 'satellite_forest_monitoring'
  | 'eudr_cert_ics_governance'
  | 'origin_forensics_lca_labels'
  | 'equity_tenure_incentives';

export interface Cluster36ConfigSpec {
  slug: string;
  archetype: Cluster36Archetype;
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

const ARCHETYPES: Record<Cluster36Archetype, Tpl> = {
  digital_trace_hardware: {
    hypothesisLabel: 'Digital Traceability, Muzzle ID, Ledger, Offline App & RFID Hypothesis',
    sampleALabel: 'Farm-to-Fork / Muzzle ID / Ledger / Open App / Offline Sync / Open RFID / Std',
    sampleBLabel: 'Trace Rate %, Cost $/head, Error/Fraud Cut % & Sync Reliability %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Ag.' },
      { key: 'tech', label: 'ID / Stack', type: 'text', placeholder: 'RFID / Muzzle / CRDT' },
      { key: 'scale', label: 'Head / Tx', type: 'text', placeholder: '500–1M head' },
      { key: 'perf', label: 'Cost & Acc.', type: 'text', placeholder: '97% ID, <$3/hd' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Offline / swap' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tags, Apps & Scanners)',
      title: 'Farms/Head Tagged, Hardware $/unit, Offline Days & Stack Log',
      addLabel: 'Add Trace Node',
      columns: [
        { key: 'trId', label: 'Node / App', type: 'text', placeholder: 'TRC-01', mono: true },
        { key: 'hdN', label: 'Head / Tx', type: 'number', placeholder: '450', min: '1' },
        { key: 'costUsd', label: 'Cost ($/hd or u)', type: 'number', placeholder: '2.8', step: '0.2', min: '0' },
        { key: 'offD', label: 'Offline (days)', type: 'number', placeholder: '14', min: '0' },
        { key: 'kind', label: 'Stack', type: 'select', options: ['QR / Ear-Tag / Muzzle', 'Open App / Offline Sync', 'Ledger / JSON Std.', 'Open RFID / Abattoir'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Integrity & Speed)',
      title: 'Swap/Error/Lag Cut, Trace Pass % & Entry Sec',
      addLabel: 'Add Field Audit',
      columns: [
        { key: 'auId', label: 'Wave / Hub', type: 'text', placeholder: 'H01', mono: true },
        { key: 'baseVal', label: 'Baseline Gap/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Digital Gap/Cost', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'trPct', label: 'Trace / ID Pass %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'secVal', label: 'Entry / Gate Sec', type: 'number', placeholder: '20', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Head / Tx Tracked', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean $/hd or unit', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Gap / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'trPct', label: 'Mean Trace Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative Field Enumerators', roleResponsibility: 'Offline birth/tag logging, market-day syncs, and muzzle scans', coordinationCadence: 'Weekly' },
      { organization: 'Open-Source Hardware/App Builders', roleResponsibility: 'ESP32 RFID readers, GS1 JSON export schemas, and app security', coordinationCadence: 'Monthly' },
      { organization: 'Abattoir Gate Operators', roleResponsibility: 'Inbound tag scans linking carcasses cleanly to origin polygons', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'No Vendor Lock-In', description: 'Open-license schemas keep farms free of steep proprietary SaaS fees.' },
      { label: 'Zero-Connectivity Fairness', description: 'Offline CRDT apps include remote villages equally without cell towers.' },
      { label: 'Humane Low-Pain Tagging', description: 'Muzzle biometrics reduce invasive ear-tag rips and infections.' },
      { label: 'Farmer-Approved Data Access', description: 'Strict permission scopes shield private herd wealth from misuse.' },
    ],
  },
  satellite_forest_monitoring: {
    hypothesisLabel: 'Polygon Mapping, SAR Fusion, iLUC, Patrols, Geofence & Recovery Hypothesis',
    sampleALabel: 'Polygon / iLUC / Patrol / Land-Sparing / SAR / Buffer / Carbon / Geofence',
    sampleBLabel: 'F1 Accuracy %, Clearing Cut %, Lag Days & Carbon Preserved tCO2e/ha',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Remote Sens. Env.' },
      { key: 'sat', label: 'Sensor / Model', type: 'text', placeholder: 'S1/S2 / Geofence / BNG' },
      { key: 'res', label: 'Min Area', type: 'text', placeholder: '<0.5 ha / polygon' },
      { key: 'gain', label: 'Acc. & Cut', type: 'text', placeholder: 'F1 0.92, -78% clear' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cloud / spill' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Polygons & Patrols)',
      title: 'Parcels Mapped, Area (ha), Revisit Days & Track Log',
      addLabel: 'Add Forest Zone',
      columns: [
        { key: 'fzId', label: 'Zone / Park', type: 'text', placeholder: 'FOR-01', mono: true },
        { key: 'polN', label: 'Polygons (#)', type: 'number', placeholder: '240', min: '1' },
        { key: 'haK', label: 'Area (k ha)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'costUsd', label: 'Cost ($/poly)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'Layer', type: 'select', options: ['Polygon / S1–S2 Cloud', 'Patrol / Geofence / REDD+', 'Buffer / Scrub / Sparing', 'iLUC / Carbon / BNG'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Forest Protection)',
      title: 'Clearing/Fire/Leak Cut, F1 Pass % & Alert Lag Days',
      addLabel: 'Add Monitor Wave',
      columns: [
        { key: 'mnId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Clear/Burn', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Protected Clear/Burn', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'f1Pct', label: 'F1 / BNG Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'lagD', label: 'Alert Lag (days)', type: 'number', placeholder: '8', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'polN', label: 'Polygons Mapped', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'haK', label: 'Area (k ha)', unit: ' k ha', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Clearing / Leak Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'f1Pct', label: 'Mean F1 / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Forest-Edge Patrol Stewards', roleResponsibility: 'Ground-checking alerts, geofence nudges, and buffer replanting', coordinationCadence: 'Monthly' },
      { organization: 'Remote-Sensing Analysts', roleResponsibility: 'Sentinel-1/2 cloud fusion, polygon QA, and savanna iLUC audits', coordinationCadence: 'Quarterly' },
      { organization: 'Park & REDD+ Boards', roleResponsibility: 'Disbursing forest-bonus payments and verifying regeneration plots', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Protect Savannas Alongside Forests', description: 'Zero-clearing shields ancient native grasslands from spillover plowing.' },
      { label: 'Fix First Before Dropping', description: 'Satellite alerts trigger supportive riparian aid ahead of buyer bans.' },
      { label: 'Free Youth Mapping Crews', description: 'Smallholders never pay predatory broker fees for simple GPS boundaries.' },
      { label: 'Non-Violent Park Alerts', description: 'Geofences nudge herders calmly away from borders avoiding ranger clashes.' },
    ],
  },
  eudr_cert_ics_governance: {
    hypothesisLabel: 'EUDR, Jurisdictional, Anti-Laundering, ICS, Auditor & Tenders Hypothesis',
    sampleALabel: 'EUDR / District Cert / Anti-Launder / Data Trust / Auditor / ICS / Tender / Tiered',
    sampleBLabel: 'Audit Cost Cut %, Comply %, Fraud/Drop-Out Cut % & Buyer Co-Pay',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / For. Pol.' },
      { key: 'gov', label: 'Scheme', type: 'text', placeholder: 'EUDR / ICS / Jurisd.' },
      { key: 'farms', label: 'Suppliers', type: 'text', placeholder: '200–50,000' },
      { key: 'gain', label: 'Savings', type: 'text', placeholder: '-72% fee, 90% comp.' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Tier-2 leaks' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Schemes & Audits)',
      title: 'Co-Ops/Districts, Farms Covered, Fee $/farm & Scheme Log',
      addLabel: 'Add Cert. Scheme',
      columns: [
        { key: 'csId', label: 'Scheme / Dist.', type: 'text', placeholder: 'CRT-01', mono: true },
        { key: 'frmN', label: 'Farms (#)', type: 'number', placeholder: '500', min: '1' },
        { key: 'feeUsd', label: 'Fee ($/farm/yr)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 't2Pct', label: 'Tier-2 Cov. %', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Pathway', type: 'select', options: ['EUDR / Jurisdictional', 'ICS / Tiered / Fair-Trade', 'Anti-Launder / Permit API', 'Auditor / Tender / Grievance'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Integrity & Cost)',
      title: 'Fee/Leak/Fraud Cut, Comply Pass % & Resolve Days',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'awId', label: 'Cycle / Yr', type: 'text', placeholder: 'CY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Fee/Leak', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Reformed Fee/Leak', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'cmpPct', label: 'Comply / Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'resD', label: 'Resolve (days)', type: 'number', placeholder: '12', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'feeUsd', label: 'Mean Fee $/farm', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fee / Leak Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cmpPct', label: 'Mean Comply Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Internal Control (ICS)', roleResponsibility: 'Village peer-inspections, corrective plans, and single group audits', coordinationCadence: 'Quarterly' },
      { organization: 'Forestry & Vet Permit Bureaus', roleResponsibility: 'API sync blocking legal transit papers on illegal forest parcels', coordinationCadence: 'Quarterly' },
      { organization: 'Accredited Blind Auditors', roleResponsibility: 'Unannounced sample checks and public non-conformity resolution logs', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Anti-Greenwash Blind Rotation', description: 'Auditors rotated randomly with public miss logs preventing rubber stamps.' },
      { label: 'Single Unified Co-Op Audit', description: 'Fair-trade and forest checks merged sparing poor co-ops duplicate fees.' },
      { label: 'Protect Whistleblower Callers', description: 'Grievance hotlines anonymize tips against retaliation near illegal ranches.' },
      { label: 'Include Mobile Pastoralists', description: 'Certification accepts communal seasonal corridors, not static fences only.' },
    ],
  },
  origin_forensics_lca_labels: {
    hypothesisLabel: 'WTP, DNA/Isotope Forensics, Open Platforms, QR Labels & LCA Passports Hypothesis',
    sampleALabel: 'Forest-Safe WTP / DNA-Isotope / Trase / QR Story / LCA Passport / Master',
    sampleBLabel: 'Origin Acc. %, Scan/WTP +%, Report Cut % & Fraud Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Meat Sci.' },
      { key: 'tool', label: 'Verification', type: 'text', placeholder: 'DNA / IRMS / QR / LCA' },
      { key: 'sample', label: 'Tests / Shoppers', type: 'text', placeholder: '100–1,200' },
      { key: 'gain', label: 'Result', type: 'text', placeholder: '96% origin, +15% WTP' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cost / label noise' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tests & Labels)',
      title: 'Cuts/Labels/Shoppers, Cost $/test, Fields # & Track Log',
      addLabel: 'Add Verification Run',
      columns: [
        { key: 'vfId', label: 'Lot / Study', type: 'text', placeholder: 'FOR-01', mono: true },
        { key: 'smpN', label: 'Tests / N', type: 'number', placeholder: '180', min: '1' },
        { key: 'costUsd', label: 'Cost ($/lot)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'fldN', label: 'Fields / Iso #', type: 'number', placeholder: '12', min: '1' },
        { key: 'kind', label: 'Method', type: 'select', options: ['DNA / Isotope Lab', 'QR Story / WTP Survey', 'Open Trase Platform', 'LCA Passport / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Trust & Premium)',
      title: 'Fraud/Report Cut, Match/Trust % & WTP/Bonus +%',
      addLabel: 'Add Audit Result',
      columns: [
        { key: 'arId', label: 'Cohort / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Fraud/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Verified Fraud/Lag', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Match / Trust %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'wtpPct', label: 'WTP / Bonus +%', type: 'number', placeholder: '15', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Tests / Respondents', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'wtpPct', label: 'Mean WTP / Bonus +', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fraud / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Match / Trust', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Forensic DNA & Isotope Labs', roleResponsibility: 'Reference biome maps, spot retail audits, and chain-of-custody lab reports', coordinationCadence: 'Quarterly' },
      { organization: 'Retailers & Story QR Teams', roleResponsibility: 'Farmer-approved QR stories and fair pass-through bonus tracking', coordinationCadence: 'Monthly' },
      { organization: 'Open Trade Analysts', roleResponsibility: 'Publishing trader-level biome risk dashboards freely for accountability', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Dignified Farmer Storytelling', description: 'QR profiles use full consent and celebrate skills, never poverty tropes.' },
      { label: 'Honest Scope-3 LCA Math', description: 'Digital passports disclose uncertainty ranges and never mask methane.' },
      { label: 'Random Anti-Fraud Sampling', description: 'Blind supermarket meat pulls deter counterfeit forest-safe stickers.' },
      { label: 'Open Public Risk Maps', description: 'Platform data remain free so small NGOs verify supply claims easily.' },
    ],
  },
  equity_tenure_incentives: {
    hypothesisLabel: 'Green Loans, Equity, Micro-Grants, Tenure, Co-Pay & Zero-Burn Hypothesis',
    sampleALabel: 'Green Loan / Margin Impact / Micro-Grant / Tenure / Retailer Co-Pay / Zero-Burn / Gender',
    sampleBLabel: 'Drop-Out/Burn Cut %, Farms Included, Income/Rate Δ & Trust Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Pol. / WD' },
      { key: 'lev', label: 'Equity Lever', type: 'text', placeholder: 'Loan / Grant / Tenure / Burn' },
      { key: 'grp', label: 'Target Group', type: 'text', placeholder: 'Women / Pastoral / Edge' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '-65% burn, 92% kept' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Informal IDs' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Incentives & Grants)',
      title: 'Farms/Traders Reached, Budget $/farm, Women Share % & Track Log',
      addLabel: 'Add Equity Program',
      columns: [
        { key: 'eqId', label: 'Program / Site', type: 'text', placeholder: 'EQT-01', mono: true },
        { key: 'frmN', label: 'Farms / Traders', type: 'number', placeholder: '320', min: '1' },
        { key: 'budUsd', label: 'Grant / Co-Pay $', type: 'number', placeholder: '22', step: '1', min: '0' },
        { key: 'womPct', label: 'Women Share %', type: 'number', placeholder: '46', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Lever', type: 'select', options: ['Green Loan / Co-Pay', 'GPS Micro-Grant / Tenure', 'Zero-Burn Carrots/Sticks', 'Gender / Pastoral Equity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Retention & Nature)',
      title: 'Exclusion/Burn Cut, Retained % & Income / Trust Lift',
      addLabel: 'Add Cohort Wave',
      columns: [
        { key: 'cwId', label: 'Wave / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Excl./Burn', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Supported Excl./Burn', type: 'number', placeholder: '26', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Farms Kept (%)', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'incPct', label: 'Income +%', type: 'number', placeholder: '14', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms / Traders', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'womPct', label: 'Mean Women Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Excl. / Burn Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Forest-Edge & Women Keepers', roleResponsibility: 'Co-designing ID registration, phone access, and safe burn alternatives', coordinationCadence: 'Monthly' },
      { organization: 'Green Lenders & Retail Buyers', roleResponsibility: 'Funding rate rebates, mapping vouchers, and predictable clean-air bonuses', coordinationCadence: 'Quarterly' },
      { organization: 'Customary & Land Agencies', roleResponsibility: 'Regularizing secure tenure and nomadic grazing corridor rights', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Unfunded Mandate Dumping', description: 'Buyers co-finance compliance rather than offloading costs onto poor farms.' },
      { label: 'Women Registered Equally', description: 'IDs and green payouts record co-ownership instead of male heads only.' },
      { label: 'Privacy Consent Guaranteed', description: 'Clear opt-in rules calm tax and land-seizure fears during mapping.' },
      { label: 'Protect Indigenous Pastoral Rights', description: 'Forest rules honor mobile ancestral herders with fair equivalencies.' },
    ],
  },
};

export function buildCluster36Config(spec: Cluster36ConfigSpec): ProjectInstrumentConfig {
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
