import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster40Archetype =
  | 'endowment_solidarity_finance'
  | 'youth_women_inclusion_care'
  | 'culture_education_storytelling'
  | 'resilience_welfare_cohesion'
  | 'open_blueprints_flourishing';

export interface Cluster40ConfigSpec {
  slug: string;
  archetype: Cluster40Archetype;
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

const ARCHETYPES: Record<Cluster40Archetype, Tpl> = {
  endowment_solidarity_finance: {
    hypothesisLabel: 'Waqf/Zakat, Pass-on-Gift, School Milk, Crowdfund, SROI, Solidarity & Health Trust Hypothesis',
    sampleALabel: 'Waqf / Heifer Chain / School Milk / Diaspora / SROI / 2% Levy / Savings / Round-Up / Trust',
    sampleBLabel: 'Capital Retained %, Multiplier/SROI ×, Households Reached & Pass-Through %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Nonprofit' },
      { key: 'model', label: 'Finance Model', type: 'text', placeholder: 'Waqf / Chain / SROI / Levy' },
      { key: 'horizon', label: 'Horizon', type: 'text', placeholder: '5–15 yrs' },
      { key: 'gain', label: 'Return', type: 'text', placeholder: '5.4× SROI, 94% kept' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Leak / exit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Funds & Endowments)',
      title: 'Villages/Donors, Fund Pool ($k), Households # & Model Log',
      addLabel: 'Add Fund Cohort',
      columns: [
        { key: 'fdId', label: 'Fund / Village', type: 'text', placeholder: 'END-01', mono: true },
        { key: 'hhN', label: 'Families / Kids', type: 'number', placeholder: '180', min: '1' },
        { key: 'poolK', label: 'Pool ($k)', type: 'number', placeholder: '65', step: '5', min: '0' },
        { key: 'passPct', label: 'Pass-Thru / Kept %', type: 'number', placeholder: '94', min: '0', max: '100' },
        { key: 'kind', label: 'Vehicle', type: 'select', options: ['Waqf / Zakat / Health Trust', 'Heifer Chain / Penggaduh', 'School Milk / 2% Levy / Savings', 'Diaspora / Round-Up / Climate'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Compounding & Dignity)',
      title: 'Baseline vs. Current Asset/Debt, SROI × & Survival %',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'awId', label: 'Gen / Year', type: 'text', placeholder: 'G2-Y5', mono: true },
        { key: 'baseVal', label: 'Baseline Poverty/Leak', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Endowed Poverty/Leak', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Capital / Retain %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'SROI / Mult. (×)', type: 'number', placeholder: '5.2', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Families / Kids', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'poolK', label: 'Total Fund Pool', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Poverty / Leak Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean SROI / Mult.', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Endowment Trustees', roleResponsibility: 'Quarterly public noticeboard audits, calf pass-on verification, and reserve rules', coordinationCadence: 'Quarterly' },
      { organization: 'Local Faith & Civic Leaders', roleResponsibility: 'Mobilizing sustained milk pledges, solidarity levies, and ethical accountability', coordinationCadence: 'Monthly' },
      { organization: 'Independent Impact Evaluators', roleResponsibility: 'Conservative 5–15 yr SROI calculation avoiding double counting', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Radical Public Transparency', description: 'Post receipts, recipients, and pass-on calves publicly halting ghost aid.' },
      { label: 'Perpetual Principal Lock', description: 'Protect endowment herd cores so inflation or politics cannot strip capital.' },
      { label: 'Compassionate Pass-On Waivers', description: 'Forgive calves lost to certified lightning or epidemics without shaming.' },
      { label: 'Zero Fee Bloating', description: 'Target >=92% philanthropic dollars arriving directly at village barns.' },
    ],
  },
  youth_women_inclusion_care: {
    hypothesisLabel: 'Mentorship, Girls’ Schooling, Inclusive Co-Op, Childcare, Time Relief, Agency & Youth Jobs Hypothesis',
    sampleALabel: 'Mentorship / Girls School / Inclusive / Childcare / Time Relief / Agency / Youth Hub',
    sampleBLabel: 'Enrollment/Jobs +%, Hours Saved/day, Retention % & Agency Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gender Dev. / J. Rural' },
      { key: 'grp', label: 'Focus Group', type: 'text', placeholder: 'Girls / Youth / Disabled' },
      { key: 'cohort', label: 'Sample N', type: 'text', placeholder: '80–600 people' },
      { key: 'gain', label: 'Gain', type: 'text', placeholder: '+24% school, -2.5 h/d' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Norms / care' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Inclusion & Care)',
      title: 'Participants, Women/Youth %, Hours Saved & Program Log',
      addLabel: 'Add Inclusion Cohort',
      columns: [
        { key: 'icId', label: 'Cohort / Hub', type: 'text', placeholder: 'INC-01', mono: true },
        { key: 'pplN', label: 'Participants', type: 'number', placeholder: '140', min: '1' },
        { key: 'hrsVal', label: 'Hours Freed/day', type: 'number', placeholder: '2.4', step: '0.2', min: '0' },
        { key: 'womPct', label: 'Women/Youth %', type: 'number', placeholder: '68', min: '0', max: '100' },
        { key: 'kind', label: 'Program', type: 'select', options: ['Elder-Youth / Milk-Hub Jobs', 'Girls School / Childcare', 'Inclusive Elder/Disabled Co-Op', 'Biogas Time / Dignity Study'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Opportunity & Voice)',
      title: 'Dropout/Stress/Cough Cut, Retention % & Agency +%',
      addLabel: 'Add Outcome Wave',
      columns: [
        { key: 'owId', label: 'Wave / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Drop', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Program Risk/Drop', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Active / Stay %', type: 'number', placeholder: '89', step: '0.5', min: '0', max: '100' },
        { key: 'agPct', label: 'Agency / School +%', type: 'number', placeholder: '26', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'pplN', label: 'Total Participants', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'hrsVal', label: 'Mean Hrs Freed/d', unit: ' h', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Drop Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women & Mothers Co-Op Councils', roleResponsibility: 'Governing childcare centers, emergency fodder, and safe milk-payout equity', coordinationCadence: 'Monthly' },
      { organization: 'Retired Ranchers & Youth Clubs', roleResponsibility: 'Pairing husbandry mentors with landless teens inside village hubs', coordinationCadence: 'Monthly' },
      { organization: 'Village Schools & Nurses', roleResponsibility: 'Tracking girls’ secondary attendance, respiratory health, and dignity scales', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'No Unpaid Double Burden', description: 'Pair dairy roles with childcare and biogas relief freeing mothers’ evenings.' },
      { label: 'Equal Pay for Adapted Tasks', description: 'Elderly and disabled members receive transparent fair wages, never token charity.' },
      { label: 'Youth Land-Access Pathways', description: 'Mentorships connect clearly to lease-to-own assets avoiding dead-end labor.' },
      { label: 'Measure Dignity Alongside Cash', description: 'Track psychological agency, voice, and respect respectfully with consent.' },
    ],
  },
  culture_education_storytelling: {
    hypothesisLabel: 'Festivals, Cognition, Wayang, Homestays, Badges, Storytelling, Video & Exchanges Hypothesis',
    sampleALabel: 'Festival / Milk Cogn. / Wayang / Homestay / Badges / Ethics Story / Hack / Video / Exchange',
    sampleBLabel: 'Recall/Adopt +%, Dignity/Trust Score, Reach # & Repeat/Retention %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Dev. Pract. / J. Nutr.' },
      { key: 'media', label: 'Channel / Format', type: 'text', placeholder: 'Wayang / Video / Festival' },
      { key: 'reach', label: 'Audience N', type: 'text', placeholder: '200–5,000' },
      { key: 'gain', label: 'Shift', type: 'text', placeholder: '+38% boil, +0.35 SD' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Fade / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Events & Media)',
      title: 'Events/Videos/Kids, Reach #, Consent % & Channel Log',
      addLabel: 'Add Campaign / Study',
      columns: [
        { key: 'cmId', label: 'Event / Film', type: 'text', placeholder: 'CUL-01', mono: true },
        { key: 'rchN', label: 'People Reached', type: 'number', placeholder: '650', min: '1' },
        { key: 'costUsd', label: 'Cost ($/event)', type: 'number', placeholder: '420', step: '20', min: '0' },
        { key: 'conPct', label: 'Consent / Ethics %', type: 'number', placeholder: '100', min: '0', max: '100' },
        { key: 'kind', label: 'Format', type: 'select', options: ['Festival / Badges / Homestay', 'Milk Cognition / Schools', 'Wayang / Farmer Video / Awards', 'Ethics Story / Hack / Exchange'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Behavior & Pride)',
      title: 'Unsafe-Habit Cut, Recall/Adopt % & Dignity Score',
      addLabel: 'Add Follow-Up',
      columns: [
        { key: 'fuId', label: 'Wave / Village', type: 'text', placeholder: 'V01', mono: true },
        { key: 'baseVal', label: 'Baseline Gap/Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Campaign Gap', type: 'number', placeholder: '52', step: '0.5', min: '0' },
        { key: 'adpPct', label: 'Recall / Adopt %', type: 'number', placeholder: '74', step: '0.5', min: '0', max: '100' },
        { key: 'digSc', label: 'Dignity (1–10)', type: 'number', placeholder: '9.2', step: '0.1', min: '1', max: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'rchN', label: 'People Reached', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'digSc', label: 'Mean Dignity Score', unit: '/10', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adpPct', label: 'Mean Recall / Adopt', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Artists & Wayang Troupes', roleResponsibility: 'Scripting humorous dialect One Health stories rooted in village life', coordinationCadence: 'Seasonal' },
      { organization: 'Farmer Film & Exchange Fellows', roleResponsibility: 'Shooting honest barn videos and hosting South-South peer farm walks', coordinationCadence: 'Quarterly' },
      { organization: 'Fundraising Ethics Review Panels', roleResponsibility: 'Checking photo consent, dignity phrasing, and right-of-reply approval', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Poverty-Pity Fundraising', description: 'Show farmers as skilled stewards with informed consent, never helpless props.' },
      { label: 'Honor Local Languages', description: 'Deliver theater, videos, and radio scripts in beloved home dialects.' },
      { label: 'Credit Grassroots Innovators', description: 'Village awards name farmer inventors publicly on shared open guides.' },
      { label: 'Child Privacy Protection', description: 'Blur or gain explicit guardian sign-off for all school milk imagery.' },
    ],
  },
  resilience_welfare_cohesion: {
    hypothesisLabel: 'Trauma, Time-Bank, Watchdogs, Noticeboards, Cold Chains, Commons, Cohesion & Drills Hypothesis',
    sampleALabel: 'Trauma / Time-Bank / Biogas Trust / Watchdog / Clinic-School / Cold Chain / Commons / Drills',
    sampleBLabel: 'Loss/Conflict/Distress Cut %, Trust/Comply % & Recovery Speed',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Disasters / Ecol. Econ.' },
      { key: 'mech', label: 'Mechanism', type: 'text', placeholder: 'Commons / Drill / Cold Chain' },
      { key: 'sites', label: 'Villages', type: 'text', placeholder: '6–30 villages' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '-68% loss, +44% trust' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Bypass / fatigue' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Villages & Systems)',
      title: 'Villages Covered, Events/Hours, Compliance % & Track Log',
      addLabel: 'Add Village System',
      columns: [
        { key: 'vsId', label: 'Village / Grid', type: 'text', placeholder: 'RES-01', mono: true },
        { key: 'vilN', label: 'Households', type: 'number', placeholder: '160', min: '1' },
        { key: 'hrsVal', label: 'Hours / Drills', type: 'number', placeholder: '12', step: '1', min: '0' },
        { key: 'cmpPct', label: 'Bylaw Comply %', type: 'number', placeholder: '90', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Trauma / Welfare / Drills', 'Time-Bank / Biogas / Cohesion', 'Commons / Seed-Fodder Swap', 'Cold Chain / Noticeboard / Herbs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Peace & Resilience)',
      title: 'Loss/Conflict/Leak Cut, Trust % & SOC/Recovery',
      addLabel: 'Add Annual Audit',
      columns: [
        { key: 'aaId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Fric.', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Protected Loss/Fric.', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'trsPct', label: 'Social Trust %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'socVal', label: 'SOC / Evac. min', type: 'number', placeholder: '42', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vilN', label: 'Households Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Bylaw Comply', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Friction Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'trsPct', label: 'Mean Social Trust', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Inter-Ethnic Village Councils', roleResponsibility: 'Fair water/biogas rosters, conflict mediation, and public aid noticeboards', coordinationCadence: 'Monthly' },
      { organization: 'Disaster & Welfare Watchdogs', roleResponsibility: 'Annual human+cow evacuation drills and compassionate tether-sore aid', coordinationCadence: 'Semi-annual' },
      { organization: 'Elder Herbalist Keepers', roleResponsibility: 'Documenting safe plant remedies paired alongside modern veterinary review', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Help, Don’t Shame Neglect', description: 'Welfare panels solve poverty-driven neglect via water, shade, and vet aid.' },
      { label: 'Evacuate Humans & Herds Together', description: 'Protect families who refuse to abandon beloved livestock during disasters.' },
      { label: 'Respect Traditional Herbalists', description: 'Cite elders ethically while flagging toxic or ineffective doses gently.' },
      { label: 'Neutral Shared Infrastructure', description: 'Rotate co-op chairs fairly across ethnic and faith groups sustaining peace.' },
    ],
  },
  open_blueprints_flourishing: {
    hypothesisLabel: 'Farmer Grants, Open Playbooks, Well-Being, Case Repo, Flourishing & Blueprint #2000 Hypothesis',
    sampleALabel: 'Farmer Grants / Open Playbooks / Uni Pro-Bono / 4-Pillar Index / Case Repo / Blueprint #2000',
    sampleBLabel: 'Cases/Playbooks #, Replicating Orgs #, 4-Pillar Flourishing & SROI ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lancet / Nature Food' },
      { key: 'frame', label: 'Framework', type: 'text', placeholder: '4-Pillar / Global Blueprint' },
      { key: 'scope', label: 'Scope', type: 'text', placeholder: '10–200 villages' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '6.2× SROI, -42% stunt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Local fit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Open Archives & Grants)',
      title: 'Docs/Cases/Villages, Budget ($k), Languages # & Track Log',
      addLabel: 'Add Portfolio Node',
      columns: [
        { key: 'pnId', label: 'Node / Repo', type: 'text', placeholder: 'BP-2000', mono: true },
        { key: 'docN', label: 'Docs / Cases #', type: 'number', placeholder: '50', min: '1' },
        { key: 'repN', label: 'Villages / Orgs #', type: 'number', placeholder: '40', min: '1' },
        { key: 'lngN', label: 'Languages #', type: 'number', placeholder: '6', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Farmer Grant / Uni Pro-Bono', 'Open Playbook / Case Repo', '4-Pillar / Mature Village', 'Blueprint #2000 Synthesis'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Holistic Flourishing)',
      title: 'Hunger/Stunting Cut, 4-Pillar Index % & SROI ×',
      addLabel: 'Add Synthesis Wave',
      columns: [
        { key: 'swId', label: 'Horizon / Yr', type: 'text', placeholder: 'YR-10', mono: true },
        { key: 'baseVal', label: 'Baseline Hunger/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Blueprint Hunger/Gap', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'flrPct', label: '4-Pillar Score %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Net SROI (×)', type: 'number', placeholder: '6.4', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'docN', label: 'Open Docs / Cases', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'repN', label: 'Orgs / Villages', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Hunger / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'flrPct', label: 'Mean 4-Pillar Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Grassroots Foundation Consortia', roleResponsibility: 'Sharing editable open playbooks, honest failure logs, and free templates', coordinationCadence: 'Quarterly' },
      { organization: 'Local University Pro-Bono Labs', roleResponsibility: 'Free soil, feed, and water testing paired with longitudinal well-being tracking', coordinationCadence: 'Seasonal' },
      { organization: 'Global Village Farmer Juries', roleResponsibility: 'Co-authoring Blueprint #2000 revisions guided by lived dignity & soil outcomes', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Publish Failures Honestly', description: 'Open case archives share missteps saving future foundations costly repeats.' },
      { label: '100% Free Public Commons', description: 'Blueprint #2000 assets stay CC-BY open forever with zero consultant paywalls.' },
      { label: 'Human–Animal–Soil Balance', description: 'Never trade child nutrition for carbon or profit against cow dignity.' },
      { label: 'Local Ownership Exit Plan', description: 'Every philanthropic grant hands governance cleanly back to village trusts.' },
    ],
  },
};

export function buildCluster40Config(spec: Cluster40ConfigSpec): ProjectInstrumentConfig {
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
