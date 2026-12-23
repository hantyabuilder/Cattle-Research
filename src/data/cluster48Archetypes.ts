import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster48Archetype =
  | 'longitudinal_did_counterfactual'
  | 'mrv_carbon_lca_audits'
  | 'governance_ethics_exit_equity'
  | 'participatory_learning_dashboards'
  | 'vfm_scaling_mel_charter';

export interface Cluster48ConfigSpec {
  slug: string;
  archetype: Cluster48Archetype;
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

const ARCHETYPES: Record<Cluster48Archetype, Tpl> = {
  longitudinal_did_counterfactual: {
    hypothesisLabel: '10-Yr Panel, DiD, Attribution, School Milk, Baseline, Recovery & Legacy Hypothesis',
    sampleALabel: '10-Yr Panel / DiD / Contribution / School Milk / Baseline / Bounce-Back / Legacy',
    sampleBLabel: 'Sample Retention %, Causal ATT / HAZ Gain, Recovery Months & Power %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dev. Econ.' },
      { key: 'design', label: 'Eval. Design', type: 'text', placeholder: 'DiD / 10-Yr Panel / RCT' },
      { key: 'sample', label: 'Households (n)', type: 'text', placeholder: '400–2,400 hh' },
      { key: 'gain', label: 'Effect Size', type: 'text', placeholder: 'ATT +$310/yr, p<0.01' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Attrition / drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Panel & Arms)',
      title: 'Households/Children, Waves, Power % & Track Log',
      addLabel: 'Add Study Cohort',
      columns: [
        { key: 'chId', label: 'Cohort / Site', type: 'text', placeholder: 'PNL-01', mono: true },
        { key: 'hhN', label: 'Sample (n)', type: 'number', placeholder: '600', min: '10' },
        { key: 'wavesN', label: 'Waves (#)', type: 'number', placeholder: '4', min: '1' },
        { key: 'pwrPct', label: 'Power / Ret. %', type: 'number', placeholder: '86', min: '0', max: '100' },
        { key: 'kind', label: 'Method', type: 'select', options: ['10-Yr Longitudinal / Soil', 'DiD / Counterfactual Base', 'Attribution / School Milk', 'Disaster Bounce / Legacy'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Causal Persistence)',
      title: 'Control vs. Treated Gain, Retention % & Significance',
      addLabel: 'Add Wave Check',
      columns: [
        { key: 'wvId', label: 'Wave / Yr', type: 'text', placeholder: 'W4-Y10', mono: true },
        { key: 'baseVal', label: 'Control Outcome', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Treated Outcome', type: 'number', placeholder: '138', step: '1', min: '0' },
        { key: 'retPct', label: 'Persistence %', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'errPct', label: 'Attrition %', type: 'number', placeholder: '9', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Total Sample (n)', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'pwrPct', label: 'Mean Power / Ret.', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Causal Lift Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Persistence', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Independent Impact Evaluators', roleResponsibility: 'Pre-registering DiD/baseline power plans, attrition tracking, and bias audits', coordinationCadence: 'Semi-Annual' },
      { organization: 'Village Community Stewards', roleResponsibility: 'Guiding ethical consent, recall schedules, and legacy community validation', coordinationCadence: 'Annual' },
      { organization: 'Regional Research Universities', roleResponsibility: 'Archiving de-identified multi-wave panel data for peer replication', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Pre-Registered Analysis Plans', description: 'Lock hypotheses prior to midline runs preventing p-hacking or cherry-picking.' },
      { label: 'Fair Control-Group Value', description: 'Offer light extension updates or delayed rollout benefits honestly to controls.' },
      { label: 'Honest Attribution Boundaries', description: 'Acknowledge partner NGOs, weather shifts, and markets driving shared wins.' },
      { label: 'Return Results to Villages', description: 'Present findings in plain local language inside participating communities.' },
    ],
  },
  mrv_carbon_lca_audits: {
    hypothesisLabel: 'Biogas 5-Yr, 3rd-Party Carbon, Estate Safeguards, 10-Yr Soil, Regen Retention, SDG & LCA Hypothesis',
    sampleALabel: 'Biogas 5-Yr / 3rd-Party MRV / Safeguards / 10-Yr Soil / Regen Keep / SDG / LCA Accuracy',
    sampleBLabel: 'Active/Pass %, Gap/Error Cut ±%, Retained SOC % & Audit Cost $/farm',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Glob. Chang. Biol.' },
      { key: 'proto', label: 'Audit Protocol', type: 'text', placeholder: 'Tier-2 / 3rd-Party MRV' },
      { key: 'sites', label: 'Sites / Domes', type: 'text', placeholder: '40–500 units' },
      { key: 'gain', label: 'Verification', type: 'text', placeholder: '±8% gap, 82% active' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Lab cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Audit Samples)',
      title: 'Sites Audited, Audit Cost $, Core Score % & Track Log',
      addLabel: 'Add Audit Batch',
      columns: [
        { key: 'abId', label: 'Site / Batch', type: 'text', placeholder: 'MRV-01', mono: true },
        { key: 'sitesN', label: 'Sites / Units', type: 'number', placeholder: '85', min: '1' },
        { key: 'costUsd', label: 'Cost ($/unit)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'tierOk', label: 'Pass / Active %', type: 'number', placeholder: '88', min: '0', max: '100' },
        { key: 'kind', label: 'Standard', type: 'select', options: ['Biogas 5-Yr / Regen Retention', '3rd-Party CH4 & Soil MRV', 'Estate Safeguards / 10-Yr Soil', 'Smallholder LCA / SDG Matrix'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accuracy & Permanence)',
      title: 'Claim Gap/Error Cut, Permanence % & Verified tCO2e',
      addLabel: 'Add Verification Run',
      columns: [
        { key: 'vrId', label: 'Audit Cycle', type: 'text', placeholder: 'A2026', mono: true },
        { key: 'baseVal', label: 'Initial Error/Gap', type: 'number', placeholder: '44', step: '1', min: '0' },
        { key: 'endVal', label: 'Audited Error/Gap', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'permPct', label: 'Permanence / Keep %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'sdgIdx', label: 'Net SDG Score', type: 'number', placeholder: '78', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sitesN', label: 'Sites Audited', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'tierOk', label: 'Mean Pass / Active', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Claim Error Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'permPct', label: 'Mean Permanence', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Accredited 3rd-Party Auditors', roleResponsibility: 'Blind soil-core resampling, gas-meter checks, and deforestation screening', coordinationCadence: 'Annual' },
      { organization: 'Biogas & Pasture Technicians', roleResponsibility: 'Logging real 5-year dome repairs and abandonment triggers candidly', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder LCA Scientists', roleResponsibility: 'Upgrading IPCC Tier-1 guesses to real measured local feed intake factors', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Independent Blind Auditors', description: 'Pay verifiers flat fees decoupled from credit volume ending inflation bias.' },
      { label: 'No Unverified Carbon Marketing', description: 'Publish actual soil/biogas failures alongside verified permanence scores.' },
      { label: 'Check SDG Trade-Offs Openly', description: 'Flag water, equity, or land clashes hidden beneath headline climate wins.' },
      { label: 'Zero Smallholder Green-Washing', description: 'Replace crude Tier-1 defaults hurting genuine low-input mixed farmers.' },
    ],
  },
  governance_ethics_exit_equity: {
    hypothesisLabel: 'Spillovers, BUMDes Audits, Exits, Equity, Social Audits, Succession, Debt, Fatigue & Hybrid Hypothesis',
    sampleALabel: 'Aid Spillover / BUMDes / Exit / Equity / Social Audit / Succession / Debt / Fatigue / Hybrid',
    sampleBLabel: 'Leak/NPL/Drop Cut %, Q1-Q2/Women Share %, Self-Financed % & Clean Audit %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Ethics' },
      { key: 'focus', label: 'Safeguard', type: 'text', placeholder: 'Exit / Equity / Debt' },
      { key: 'entities', label: 'Co-Ops / HH', type: 'text', placeholder: '15–300 units' },
      { key: 'gain', label: 'Risk Cut', type: 'text', placeholder: '-58% leak, 92% clean' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Elite power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Governance & Equity)',
      title: 'Entities Audited, Target Q1-Q2/Women %, Clean % & Log',
      addLabel: 'Add Entity Audit',
      columns: [
        { key: 'gvId', label: 'Co-Op / Village', type: 'text', placeholder: 'GOV-01', mono: true },
        { key: 'entN', label: 'Entities / HH', type: 'number', placeholder: '42', min: '1' },
        { key: 'eqPct', label: 'Q1-Q2 / Women %', type: 'number', placeholder: '62', min: '0', max: '100' },
        { key: 'clnPct', label: 'Clean Audit %', type: 'number', placeholder: '94', min: '0', max: '100' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['Spillover / Social Audit / Exit', 'BUMDes / Succession / Hybrid', 'Equity Quintile / Fatigue', 'Smallholder Debt DSCR'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fiduciary Integrity)',
      title: 'Leak/Default/Fatigue Cut, Self-Sustaining % & DSCR ×',
      addLabel: 'Add Risk Review',
      columns: [
        { key: 'rrId', label: 'Quarter / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Leak/Min', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Audited Leak/Min', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'susPct', label: 'Post-Exit Run %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'dscrX', label: 'DSCR / Fairness', type: 'number', placeholder: '1.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'entN', label: 'Entities Audited', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'eqPct', label: 'Mean Q1-Q2 / Women', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Leak / Fatigue Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'susPct', label: 'Mean Post-Exit Run', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Audit Committees', roleResponsibility: 'Posting beneficiary lists publicly, open lotteries, and hotline triage', coordinationCadence: 'Quarterly' },
      { organization: 'Chartered Social Auditors', roleResponsibility: 'Ring-fencing grant funds inside hybrid entities and reviewing DSCR stress', coordinationCadence: 'Annual' },
      { organization: 'Exit Transition Boards', roleResponsibility: '3-year tapering budgets preparing co-ops to stand fully self-financed', coordinationCadence: 'Semi-Annual' },
    ],
    defaultEthics: [
      { label: 'Zero Survey-Fatigue Extraction', description: 'Cap interviews at 30 minutes with fair stipends honoring farmer labor.' },
      { label: 'Prevent Elite Capture Publicly', description: 'Run transparent open lotteries verified by independent community monitors.' },
      { label: 'Never Trigger Predatory Debt', description: 'Stress-test drought DSCR before endorsing smallholder expansion loans.' },
      { label: 'No Cliff-Edge Grant Exits', description: 'Build 3-year local ownership handover budgets long before funding ends.' },
    ],
  },
  participatory_learning_dashboards: {
    hypothesisLabel: 'Workshops, Failure Analysis, Learning Loops, Dashboards, Failure Reports, Data QA, Labs & Kaizen Hypothesis',
    sampleALabel: 'Workshop / Failure Study / Learning Loop / Dashboard / Public Report / Data QA / Lab Loop / Kaizen',
    sampleBLabel: 'Turnaround/Lag Cut, Back-Check/Acted %, Budget Pivots/y & Repeat Donor/Views',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Eval. Program Plann.' },
      { key: 'practice', label: 'Learning Tool', type: 'text', placeholder: 'Failure Log / Dashboard' },
      { key: 'teams', label: 'Sites / Teams', type: 'text', placeholder: '6–60 hubs' },
      { key: 'gain', label: 'Agility Gain', type: 'text', placeholder: '-72% lag, 100% open' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Blame fear' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Learning & QA Ops)',
      title: 'Sites/Teams, Lag Days/Hr, Back-Check % & Track Log',
      addLabel: 'Add Hub / Loop',
      columns: [
        { key: 'lnId', label: 'Hub / Team', type: 'text', placeholder: 'LRN-01', mono: true },
        { key: 'sitesN', label: 'Sites / Forms', type: 'number', placeholder: '24', min: '1' },
        { key: 'lagVal', label: 'Lag (days / hr)', type: 'number', placeholder: '6', step: '0.5', min: '0' },
        { key: 'qaPct', label: 'QA / Back-chk %', type: 'number', placeholder: '95', min: '0', max: '100' },
        { key: 'kind', label: 'Mechanism', type: 'select', options: ['Workshop / Failure Report', 'Dashboard / Op-Risk Triggers', 'Data QA / Vet-Lab Loop', 'Donor Trust / Kaizen Hub'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adaptation Speed)',
      title: 'Reject/Lag Cut, Acted/Pivots % & Trust Lift',
      addLabel: 'Add Learning Cycle',
      columns: [
        { key: 'lcId', label: 'Quarter', type: 'text', placeholder: 'Q4-26', mono: true },
        { key: 'baseVal', label: 'Baseline Lag/Rej.', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Improved Lag/Rej.', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'actPct', label: 'Acted / Fix %', type: 'number', placeholder: '91', step: '1', min: '0', max: '100' },
        { key: 'pvtN', label: 'Pivots / Saves', type: 'number', placeholder: '6', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sitesN', label: 'Sites / Teams', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'qaPct', label: 'Mean QA / Check', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lag / Reject Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'pvtN', label: 'Documented Pivots', unit: '', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Milk-Hub & Field Teams', roleResponsibility: 'Running 15-min weekly Kaizen standups and honest monthly failure logs', coordinationCadence: 'Weekly' },
      { organization: 'QA & Diagnostic Lab Leads', roleResponsibility: 'GPS back-checks, rapid PCR turnaround <48 hr, and data-outlier flags', coordinationCadence: 'Daily' },
      { organization: 'Foundation Boards & Donors', roleResponsibility: 'Rewarding candid failure reports and funding rapid mid-course pivots', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Blameless Failure Culture', description: 'Protect field staff reporting genuine setbacks from punitive budget cuts.' },
      { label: 'Publish Misses Next to Wins', description: 'Balance glossy highlights with candid lessons inside public reports.' },
      { label: 'Stop Fake Enumerator Forms', description: 'Mandate blind back-checks keeping livestock datasets trustworthy globally.' },
      { label: 'Actionable Real-Time Alerts', description: 'Pair dashboard indicators with clear budgets empowering fast local fixes.' },
    ],
  },
  vfm_scaling_mel_charter: {
    hypothesisLabel: 'Cost-Per-Outcome, FFS, VfM, SROI, Cash vs. Heifer, Rubrics, Scaling, Datasets, MEL & Charter Hypothesis',
    sampleALabel: 'Cost/Outcome / FFS / VfM / SROI / Cash-Heifer / Rubric / Scaling / FAIR / MEL / Charter',
    sampleBLabel: 'Admin/Cost Cut %, SROI/BCR ×, Open/FAIR Score & Scaling/Replication Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / Impact' },
      { key: 'frame', label: 'Framework', type: 'text', placeholder: 'VfM / SROI / Rubric / MEL' },
      { key: 'scope', label: 'Programs', type: 'text', placeholder: '5–48 clusters' },
      { key: 'gain', label: 'Benchmark', type: 'text', placeholder: '3.6× SROI, -42% admin' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Context fit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Portfolios & Toolkits)',
      title: 'Programs/Forms, Admin %, Open/FAIR Score & Track Log',
      addLabel: 'Add Portfolio Line',
      columns: [
        { key: 'pfId', label: 'Program / Kit', type: 'text', placeholder: 'MEL-01', mono: true },
        { key: 'progN', label: 'Sites / Forms', type: 'number', placeholder: '32', min: '1' },
        { key: 'admPct', label: 'Admin Share %', type: 'number', placeholder: '14', step: '0.5', min: '0', max: '100' },
        { key: 'fairScr', label: 'FAIR / Open %', type: 'number', placeholder: '96', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Cost/Outcome / VfM / SROI', 'FFS / Cash vs. Heifer / Rubric', 'Donor Std. / Scaling / Fidelity', 'Datasets / Briefs / MEL / Charter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Value & Scaling)',
      title: 'Overhead/Cost Cut, Replication Pass % & SROI/BCR ×',
      addLabel: 'Add Benchmark Row',
      columns: [
        { key: 'bmId', label: 'Review Yr', type: 'text', placeholder: 'R2026', mono: true },
        { key: 'baseVal', label: 'Legacy Cost/Hr', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Streamlined Cost', type: 'number', placeholder: '58', step: '1', min: '0' },
        { key: 'repPct', label: 'Fidelity / Scale %', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
        { key: 'sroiX', label: 'Net SROI (×)', type: 'number', placeholder: '3.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'progN', label: 'Sites / Forms', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'fairScr', label: 'Mean Open / FAIR', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Overhead / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'sroiX', label: 'Mean Net SROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Grassroots Livestock Charities', roleResponsibility: 'Adopting free Kobo/ODK forms, core rubrics, and single donor templates', coordinationCadence: 'Quarterly' },
      { organization: 'Local Universities & Policy Units', roleResponsibility: 'Co-authoring open policy briefs and retaining accredited domestic labs', coordinationCadence: 'Semi-Annual' },
      { organization: 'Peer-Review Foundation Boards', roleResponsibility: 'Reciprocal site-visit critiques enforcing the capstone learning charter', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Cut Donor Paperwork Waste', description: 'Harmonize reporting freeing vets and NGOs back to village barn work.' },
      { label: 'Zero-Cost Open MEL Public Goods', description: 'Publish survey guides, audit code, and datasets free with persistent DOIs.' },
      { label: 'Stress-Test SROI at $0 Carbon', description: 'Ensure rural livelihoods succeed cleanly even without volatile offset cash.' },
      { label: 'Holistic 4-Pillar Accountability', description: 'Balance ecology, economics, child nutrition, and humane care equally.' },
    ],
  },
};

export function buildCluster48Config(spec: Cluster48ConfigSpec): ProjectInstrumentConfig {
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
