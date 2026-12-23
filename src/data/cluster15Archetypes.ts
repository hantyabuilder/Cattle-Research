import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster15Archetype =
  | 'parametric_insurance_pool'
  | 'disaster_evacuation_relief'
  | 'epidemic_biosec_model'
  | 'supply_power_continuity'
  | 'governance_resilience_arch';

export interface Cluster15ConfigSpec {
  slug: string;
  archetype: Cluster15Archetype;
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

const ARCHETYPES: Record<Cluster15Archetype, Tpl> = {
  parametric_insurance_pool: {
    hypothesisLabel: 'Actuarial, Payout-Speed & Risk-Transfer Hypothesis',
    sampleALabel: 'Index / Mutual Pool / Credit-Linked / Guarantee Spec',
    sampleBLabel: 'Premium %, Basis Risk, Payout Lag & Loss-Ratio Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Risk' },
      { key: 'region', label: 'Region / Peril', type: 'text', placeholder: 'e.g., Drought / FMD' },
      { key: 'product', label: 'Risk Product', type: 'text', placeholder: 'NDVI / Mutual / Reins.' },
      { key: 'metric', label: 'Prem / Basis / Lag', type: 'text', placeholder: '4.2% prem, 72h payout' },
      { key: 'gap', label: 'Actuarial Gap', type: 'text', placeholder: 'Fraud / basis risk' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Portfolio & Terms)',
      title: 'Insured Headcount, Sum Insured, Premium & Trigger Log',
      addLabel: 'Add Risk Cohort',
      columns: [
        { key: 'polId', label: 'Pool / Tier ID', type: 'text', placeholder: 'INS-01', mono: true },
        { key: 'headN', label: 'Cattle Covered', type: 'number', placeholder: '400', min: '0' },
        { key: 'sumK', label: 'Sum Insured ($k)', type: 'number', placeholder: '280', step: '5', min: '0' },
        { key: 'premPct', label: 'Premium (%)', type: 'number', placeholder: '4.2', step: '0.2', min: '0' },
        { key: 'trigger', label: 'Trigger Type', type: 'select', options: ['NDVI / Rain', 'Mutual Pool', 'Smart Contract', 'Guarantee / Re'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Payout & Solvency)',
      title: 'Delay/Fraud/NPL Cut, Solvency Ratio & Payout Speed',
      addLabel: 'Add Stress Scenario',
      columns: [
        { key: 'scnId', label: 'Shock / Year', type: 'text', placeholder: 'ELN-15', mono: true },
        { key: 'baseVal', label: 'Uninsured Loss/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Insured Loss/Lag', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'solvPct', label: 'Solvency / Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'payHrs', label: 'Payout Lag (hrs)', type: 'number', placeholder: '72', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Total Cattle Covered', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'premPct', label: 'Mean Premium Rate', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Loss / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'solvPct', label: 'Mean Solvency/Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Micro-Insurer & Reinsurer', roleResponsibility: 'NDVI/weather pricing, cat-layer ceding, and muzzle-ID fraud screening', coordinationCadence: 'Quarterly' },
      { organization: 'Village Risk-Pool Committee', roleResponsibility: 'Dana sosial dues, fair loss witnessing, and mobile-money payout checks', coordinationCadence: 'Monthly' },
      { organization: 'Rural Bank & Regulator', roleResponsibility: 'Collateral acceptance, grace-period triggers, and solvency audits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Plain-Language Policy Terms', description: 'Exclusions and payout triggers translated into visual village guides.' },
      { label: 'Zero Basis-Risk Abandonment', description: 'Ground-truth audit clause triggers review if satellite misses clear drought.' },
      { label: 'Biometric Data Protection', description: 'Cattle muzzle images encrypted solely for claim verification.' },
      { label: 'Anti-Predatory Premium Caps', description: 'Smart-contract efficiencies return savings to lower smallholder dues.' },
    ],
  },
  disaster_evacuation_relief: {
    hypothesisLabel: 'Emergency Readiness, Evacuation & Relief Hypothesis',
    sampleALabel: 'Hazard Zone / Depot / Kit / Voucher / Shelter Scope',
    sampleBLabel: 'Deploy Time, Survival %, Dry-Days & Relief Cost/Head',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Disaster Risk' },
      { key: 'hazard', label: 'Hazard Type', type: 'text', placeholder: 'Volcano / Flood / Fire' },
      { key: 'proto', label: 'Protocol / Asset', type: 'text', placeholder: 'Evac / Depot / DaLA' },
      { key: 'gain', label: 'Surv. / Speed Δ', type: 'text', placeholder: '96% surv, <12h evac' },
      { key: 'gap', label: 'Field Gap', type: 'text', placeholder: 'Last-mile logistics' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Preparedness Stock)',
      title: 'Hazard Cohort, Capacity, Lead Time & Unit Cost Log',
      addLabel: 'Add Zone / Depot',
      columns: [
        { key: 'znId', label: 'Zone / Depot ID', type: 'text', placeholder: 'DSR-01', mono: true },
        { key: 'headN', label: 'Target Cattle (hd)', type: 'number', placeholder: '250', min: '0' },
        { key: 'depHrs', label: 'Deploy / Evac (h)', type: 'number', placeholder: '10', step: '0.5', min: '0' },
        { key: 'costHd', label: 'Cost ($/head)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'hazard', label: 'Hazard', type: 'select', options: ['Flood / Cyclone', 'Volcano / Quake', 'Drought / Fire', 'Conflict / Relief'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Crisis Outcomes)',
      title: 'Mortality/Loss Cut, Survival Rate & Post-Crisis Kept',
      addLabel: 'Add Drill / Event',
      columns: [
        { key: 'evtId', label: 'Event / Drill', type: 'text', placeholder: 'DRL-01', mono: true },
        { key: 'baseVal', label: 'Unprepared Loss %', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Prepared Loss %', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'survPct', label: 'Herd Survival (%)', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'daysCov', label: 'Bridge Days Cov.', type: 'number', placeholder: '14', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Total Cattle Protected', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'depHrs', label: 'Mean Deploy / Evac', unit: ' h', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Crisis Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'survPct', label: 'Mean Herd Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Disaster Management Agency', roleResponsibility: 'Hazard sirens, safe evacuation corridors, and DaLA relief audits', coordinationCadence: 'Quarterly' },
      { organization: 'Village Emergency Teams', roleResponsibility: 'Evacuation drills, fodder-depot rotation, and night theft patrols', coordinationCadence: 'Monthly' },
      { organization: 'Humanitarian Vet Partners', roleResponsibility: 'Air/4×4 vet kits, cash-for-fodder vouchers, and restocking ethics', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Human Life Safety First', description: 'Evacuation protocols move families cleanly without delaying for assets.' },
      { label: 'Equitable Relief Verification', description: 'DaLA and vouchers prioritize smallholders and female-headed homes.' },
      { label: 'Conflict-Sensitive Restocking', description: 'Grants avoid sparking livestock raids via local peace committees.' },
      { label: 'Transparent Public Ledger', description: 'All disaster aid disbursements published openly to stop leakage.' },
    ],
  },
  epidemic_biosec_model: {
    hypothesisLabel: 'Epidemic Containment, Biosecurity & Spillover Hypothesis',
    sampleALabel: 'ABM / Vector / Carcass / Wildlife / Cull Node Criteria',
    sampleBLabel: 'Cases Cut, Alert Lag, Pathogen Log Drop & Valuation',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Prev. Vet. Med.' },
      { key: 'pathogen', label: 'Disease / Vector', type: 'text', placeholder: 'FMD / Tick / Anthrax' },
      { key: 'method', label: 'Model / SOP', type: 'text', placeholder: 'ABM / Buffer / Disposal' },
      { key: 'impact', label: 'Cut / Lag / Log', type: 'text', placeholder: '-68% cases, <24h' },
      { key: 'gap', label: 'Control Gap', type: 'text', placeholder: 'Highland / border' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Epidemic Scenario)',
      title: 'Herd Exposure, Buffer Radius, Alert Lead & Cost Log',
      addLabel: 'Add Scenario',
      columns: [
        { key: 'epiId', label: 'Scenario / Zone', type: 'text', placeholder: 'EPI-01', mono: true },
        { key: 'herdN', label: 'Exposed Herds', type: 'number', placeholder: '120', min: '0' },
        { key: 'radKm', label: 'Buffer / Lead (km/d)', type: 'number', placeholder: '10', step: '0.5', min: '0' },
        { key: 'costHd', label: 'Control ($/head)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'tier', label: 'Strategy', type: 'select', options: ['ABM / Alert', 'Vacc. Buffer', 'Disposal SOP', 'Vector / Forest'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Containment Gain)',
      title: 'Cases/Cull Cut, Alert Lag, Report Lift & Safety Pass',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Run / District', type: 'text', placeholder: 'RUN-01', mono: true },
        { key: 'baseVal', label: 'No-Plan Cases/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Managed Cases/Loss', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'safePct', label: 'Biosec. / GW Pass %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'lagHrs', label: 'Alert Lag (hrs)', type: 'number', placeholder: '18', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'herdN', label: 'Total Exposed Herds', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean Control Cost', unit: ' $/hd', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Outbreak / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'lagHrs', label: 'Mean Alert Lag', unit: ' h', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'National Vet Epidemiology Unit', roleResponsibility: 'ABM movement graphs, cross-border alerts, and highland vector traps', coordinationCadence: 'Weekly' },
      { organization: 'Village Quarantine Officers', roleResponsibility: 'Fair cull valuation, carcass burial/incineration, and border clinics', coordinationCadence: 'Weekly' },
      { organization: 'Wildlife & Forestry Partners', roleResponsibility: 'Deforestation spillover buffering and zoonotic monitoring', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Fair & Rapid Cull Indemnity', description: 'Market-indexed compensation stops secretive movement of sick animals.' },
      { label: 'Safe Groundwater Burial', description: 'Anthrax and FMD carcass pits sited strictly above seasonal water tables.' },
      { label: 'Non-Stigmatizing Reporting', description: 'Early village reporting rewarded rather than met with punitive blame.' },
      { label: 'Wildlife Habitat Respect', description: 'Spillover buffers rely on fences and vaccination, not wildlife culls.' },
    ],
  },
  supply_power_continuity: {
    hypothesisLabel: 'Operational Continuity, Alerts & Asset-Protection Hypothesis',
    sampleALabel: 'Milk Route / Grid / Pump / Vaccine / Cyber System',
    sampleBLabel: 'Bridge Hours, Spoilage Cut, Uptime & Cost Saved Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Control / Energy' },
      { key: 'node', label: 'System Node', type: 'text', placeholder: 'Power / Route / Cyber' },
      { key: 'backup', label: 'Redundancy Tool', type: 'text', placeholder: 'Ice Bank / SMS / Solar' },
      { key: 'gain', label: 'Uptime / Spoil Cut', type: 'text', placeholder: '48h bridge, -80% spoil' },
      { key: 'gap', label: 'Weak Link', type: 'text', placeholder: 'Offline backup' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Continuity Specs)',
      title: 'Site Count, Bridge Autonomy, Redundancy Capex & Risk',
      addLabel: 'Add Node / Plant',
      columns: [
        { key: 'ndId', label: 'Node / Plant ID', type: 'text', placeholder: 'BCP-01', mono: true },
        { key: 'bridgeH', label: 'Bridge / Lead (hrs)', type: 'number', placeholder: '48', min: '0' },
        { key: 'capexUsd', label: 'Upgrade Cost ($)', type: 'number', placeholder: '3200', step: '50', min: '0' },
        { key: 'upPct', label: 'Target Uptime (%)', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'type', label: 'Domain', type: 'select', options: ['Power / Pump', 'Flood / Cold Route', 'SMS / Mycotoxin', 'LN2 / Cyber'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Shock Performance)',
      title: 'Spoilage/Outage/Risk Drop, Value Kept & Payback',
      addLabel: 'Add Stress Test',
      columns: [
        { key: 'tstId', label: 'Stress Test ID', type: 'text', placeholder: 'STR-01', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Down', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Backed-Up Loss/Down', type: 'number', placeholder: '16', step: '0.5', min: '0' },
        { key: 'passPct', label: 'QA / Backup Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '2.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'bridgeH', label: 'Mean Bridge / Lead', unit: ' h', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capexUsd', label: 'Total Upgrade Capex', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Loss / Downtime Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Backup Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Coop Plant & Cold Engineers', roleResponsibility: 'UPS/ice-bank switching, portable pumps, and backup LN2 dewars', coordinationCadence: 'Monthly' },
      { organization: 'Met & Mycotoxin Alert Desks', roleResponsibility: 'SMS heatwave warnings, monsoon route maps, and wet-harvest testing', coordinationCadence: 'Weekly' },
      { organization: 'Cooperative IT & Data Stewards', roleResponsibility: 'Offline ledger backups, role access, and anti-fraud payment locks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Phone-Free Alert Access', description: 'SMS and loudspeaker warnings reach farmers without smartphones.' },
      { label: 'AFM1 Milk-Tank Gate', description: 'Contaminated wet-harvest feed never quietly enters school milk pools.' },
      { label: 'Member Data Recovery', description: 'Encrypted backups ensure member payout history survives device loss.' },
      { label: 'Zero Unsafe Diesel Fumes', description: 'Backup gensets ventilated safely outside enclosed dairy wash rooms.' },
    ],
  },
  governance_resilience_arch: {
    hypothesisLabel: 'Systemic Risk, Diversification & Master Resilience Hypothesis',
    sampleALabel: 'Multi-Species / Regional Pact / Compound-Shock Scope',
    sampleBLabel: 'Volatility Cut, Coverage %, BCR & Equity Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Glob. Food Secur.' },
      { key: 'scope', label: 'System Scope', type: 'text', placeholder: 'Herd / Region / Nat.' },
      { key: 'lever', label: 'Resilience Lever', type: 'text', placeholder: 'Hedge / Pact / Stack' },
      { key: 'metric', label: 'Volat. / BCR / Cov.', type: 'text', placeholder: '-42% shock, 3.5× BCR' },
      { key: 'gap', label: 'System Gap', type: 'text', placeholder: 'Compound shocks' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Layer Stack)',
      title: 'Layer Coverage, Budget, Trigger Speed & Reach Log',
      addLabel: 'Add Resilience Layer',
      columns: [
        { key: 'lyrId', label: 'Layer / Pact ID', type: 'text', placeholder: 'RES-01', mono: true },
        { key: 'farmsK', label: 'Reach (k farms)', type: 'number', placeholder: '50', min: '0' },
        { key: 'capM', label: 'Capital / Cost ($M)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'covPct', label: 'Target Cov. (%)', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'tier', label: 'Layer', type: 'select', options: ['Prevention', 'Diversification', 'Risk Transfer', 'Crisis Relief'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (System Resilience)',
      title: 'Compound Shock Loss Cut, Recovery Speed & BCR',
      addLabel: 'Add Scenario Row',
      columns: [
        { key: 'scnId', label: 'Shock Scenario', type: 'text', placeholder: 'SHK-01', mono: true },
        { key: 'baseVal', label: 'Unbuffered Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Buffered Loss', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'recMo', label: 'Recovery (mos)', type: 'number', placeholder: '9', min: '0' },
        { key: 'bcr', label: 'Resilience BCR (×)', type: 'number', placeholder: '3.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsK', label: 'Total Farms Reached', unit: 'k', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Total Stack Cost', unit: ' $M', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Shock Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Resilience BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Crop–Livestock Boards', roleResponsibility: 'Surplus-deficit straw pacts and fair inter-district pricing rules', coordinationCadence: 'Quarterly' },
      { organization: 'Ministry of Finance & Food', roleResponsibility: 'Contingent credit lines, sovereign cat-pools, and transparency audits', coordinationCadence: 'Semi-annual' },
      { organization: 'Cooperative Federation Council', roleResponsibility: 'Village milk-levy funds, herd diversification, and breed safety', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Emergency Aid Capture', description: 'Citizen portals verify relief reaches genuine impacted keepers.' },
      { label: 'Smallholder Priority Shield', description: 'Compound-shock reserves protect maternal/child nutrition floors first.' },
      { label: 'Zero Straw-Burn Contracting', description: 'Regional feed-sharing pacts convert crop waste cleanly instead of burning.' },
      { label: 'Open Resilience Indicators', description: 'Annual village risk-readiness scores published without stigma.' },
    ],
  },
};

export function buildCluster15Config(spec: Cluster15ConfigSpec): ProjectInstrumentConfig {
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
