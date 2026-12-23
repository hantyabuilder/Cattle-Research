import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster16Archetype =
  | 'curriculum_vocational_lab'
  | 'digital_media_learning'
  | 'extension_coaching_model'
  | 'community_capacity_skill'
  | 'mel_knowledge_commons';

export interface Cluster16ConfigSpec {
  slug: string;
  archetype: Cluster16Archetype;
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

const ARCHETYPES: Record<Cluster16Archetype, Tpl> = {
  curriculum_vocational_lab: {
    hypothesisLabel: 'Competency Mastery & Employability Hypothesis',
    sampleALabel: 'School / Incubator / Apprenticeship / Cert. Cohort',
    sampleBLabel: 'Skill Pass %, Placement, Wage Lift & Opex Ratio',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Agric. Educ.' },
      { key: 'level', label: 'Program Level', type: 'text', placeholder: 'TVET / Incubator / Univ' },
      { key: 'model', label: 'Pedagogy', type: 'text', placeholder: 'CBE / VR / Apprentice' },
      { key: 'gain', label: 'Pass / Job / Wage', type: 'text', placeholder: '86% pass, +28% wage' },
      { key: 'gap', label: 'Skill Gap', type: 'text', placeholder: 'Practical hours' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cohort & Modules)',
      title: 'Trainees, Practical Hours, Cost/Learner & Track Log',
      addLabel: 'Add Cohort',
      columns: [
        { key: 'cohId', label: 'Cohort / Site', type: 'text', placeholder: 'EDU-01', mono: true },
        { key: 'trainN', label: 'Learners (n)', type: 'number', placeholder: '40', min: '0' },
        { key: 'pracHrs', label: 'Practical Hrs', type: 'number', placeholder: '120', min: '0' },
        { key: 'costUnit', label: 'Cost ($/learner)', type: 'number', placeholder: '85', step: '5', min: '0' },
        { key: 'track', label: 'Track', type: 'select', options: ['TVET / Demo', 'Apprentice / Club', 'VR / Cert.', 'Incubator'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Mastery & Career)',
      title: 'Error/Gap Cut, Placement Rate, Wage Lift & Retention',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Wave / Batch', type: 'text', placeholder: 'B2025', mono: true },
        { key: 'baseVal', label: 'Baseline Error/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Lab Error/Gap', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Skill / Job Pass %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'wageLift', label: 'Wage / Rev. + %', type: 'number', placeholder: '26', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'trainN', label: 'Total Learners', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Cost / Learner', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Skill / Error Gap Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Pass / Job %', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Vocational & Agri Universities', roleResponsibility: 'Curriculum standards, VR/demo barns, and certification grading', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Coops & Master Ranchers', roleResponsibility: 'Paid apprenticeships, real-world problem briefs, and hiring pipelines', coordinationCadence: 'Monthly' },
      { organization: 'Labor & Education Ministry', roleResponsibility: 'National competency badges and youth agritech funding grants', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Fair Paid Apprenticeships', description: 'Live-in trainees receive dignified stipends, rest days, and safety gear.' },
      { label: 'Animal-Sparing Simulation', description: 'VR and models precede invasive AI/calving practice on living cows.' },
      { label: 'Gender-Balanced Enrollment', description: 'Scholarships and safe dorms remove barriers for young women trainees.' },
      { label: 'Merit & Practical Access', description: 'Low-income rural applicants scored on hands-on drive, not prior tuition.' },
    ],
  },
  digital_media_learning: {
    hypothesisLabel: 'Digital, Broadcast & Visual Learning Hypothesis',
    sampleALabel: 'App / Game / Video / Radio / WhatsApp / IVR Channel',
    sampleBLabel: 'Completion, Recall, Reach & Cost per Household Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron.' },
      { key: 'channel', label: 'Media Channel', type: 'text', placeholder: 'App / Radio / Video / IVR' },
      { key: 'audience', label: 'Target Group', type: 'text', placeholder: 'Smallh. / Youth / Low-Lit' },
      { key: 'metric', label: 'Reach / Recall / $', type: 'text', placeholder: '84% comp, $1.2/hh' },
      { key: 'gap', label: 'Access Gap', type: 'text', placeholder: 'Offline / dialect' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Production & Reach)',
      title: 'Audience Size, Assets/Episodes, Cost/HH & Format Log',
      addLabel: 'Add Channel Batch',
      columns: [
        { key: 'chId', label: 'Module / Series', type: 'text', placeholder: 'MED-01', mono: true },
        { key: 'reachN', label: 'Reach (learners)', type: 'number', placeholder: '500', min: '0' },
        { key: 'assetsN', label: 'Clips / Lessons', type: 'number', placeholder: '16', min: '0' },
        { key: 'costHh', label: 'Cost ($/learner)', type: 'number', placeholder: '2.4', step: '0.2', min: '0' },
        { key: 'mode', label: 'Channel', type: 'select', options: ['Mobile / Game', 'Radio / IVR', 'Video / Print', 'WhatsApp'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Retention & Shift)',
      title: 'Comprehension/Myth Cut, Completion & Practice Uptake',
      addLabel: 'Add Evaluation Row',
      columns: [
        { key: 'evId', label: 'Wave / Group', type: 'text', placeholder: 'W03M', mono: true },
        { key: 'baseVal', label: 'Pre-Test Error/Myth', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Test Error/Myth', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'compPct', label: 'Completion / Active %', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'adoptPct', label: 'Stall Adoption (%)', type: 'number', placeholder: '64', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'reachN', label: 'Total Reach', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHh', label: 'Mean Cost / Learner', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Error / Myth Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'compPct', label: 'Mean Active / Comp.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agri-EdTech & Media Team', roleResponsibility: 'Low-data 360p compression, offline caching, and dialect audio menus', coordinationCadence: 'Bi-weekly' },
      { organization: 'Vet Moderators & Radio Hosts', roleResponsibility: 'Fact-checking WhatsApp threads and live call-in outbreak answers', coordinationCadence: 'Weekly' },
      { organization: 'Village User Advisory Panel', roleResponsibility: 'Testing visual icons for clarity among older and non-reading keepers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Offline & Feature-Phone Access', description: 'Critical alerts never locked behind expensive smartphones or data plans.' },
      { label: 'Misinformation Guardrails', description: 'Social chats moderated by certified vets against dangerous drug rumors.' },
      { label: 'Regional Language Dignity', description: 'Materials produced cleanly in authentic local dialects, not robotic text.' },
      { label: 'Zero Ad-Tracking Exploitation', description: 'Educational apps avoid selling farmer contact data to lenders.' },
    ],
  },
  extension_coaching_model: {
    hypothesisLabel: 'Extension Adoption, Retention & Behavior Hypothesis',
    sampleALabel: 'FFS / Coaching / Input-Store / Tour / Evening Model',
    sampleBLabel: 'Adoption %, Yr-2 Retention, Cost/Adopter & Fidelity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Agric. Educ. Ext.' },
      { key: 'region', label: 'District / Arm', type: 'text', placeholder: 'FFS / Coaching / Dealer' },
      { key: 'topic', label: 'Practice Focus', type: 'text', placeholder: 'Vacc. / Ration / Biosec.' },
      { key: 'outcome', label: 'Adopt / Retain / $', type: 'text', placeholder: '+42% adopt, $9/farmer' },
      { key: 'gap', label: 'Decay Gap', type: 'text', placeholder: '2-yr drop-off' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Delivery Arm)',
      title: 'Villages, Farmers Reached, Sessions & Unit Cost Log',
      addLabel: 'Add Delivery Arm',
      columns: [
        { key: 'armId', label: 'Arm / District', type: 'text', placeholder: 'EXT-01', mono: true },
        { key: 'farmsN', label: 'Farmers (n)', type: 'number', placeholder: '180', min: '0' },
        { key: 'sessN', label: 'Sessions / Visits', type: 'number', placeholder: '12', min: '0' },
        { key: 'costF', label: 'Cost ($/farmer)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'type', label: 'Approach', type: 'select', options: ['FFS / ToT', 'Coaching / Tour', 'Agro-Dealer', 'Evening / Women'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Stickiness & ROI)',
      title: 'Non-Adoption Cut, Yr-2 Kept %, Fidelity & BCR',
      addLabel: 'Add Follow-Up Row',
      columns: [
        { key: 'fuId', label: 'Wave / Follow-Up', type: 'text', placeholder: 'M24', mono: true },
        { key: 'baseVal', label: 'Pre-Training Gap %', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Training Gap %', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'keptPct', label: 'Yr-2 Retention (%)', type: 'number', placeholder: '76', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Ext. BCR (×)', type: 'number', placeholder: '3.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Total Farmers Reached', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costF', label: 'Mean Cost / Farmer', unit: ' $', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Practice Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'keptPct', label: 'Mean Yr-2 Kept', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Extension & FFS Leads', roleResponsibility: 'Facilitating weekly plots, evening classes, and refresher visits', coordinationCadence: 'Bi-weekly' },
      { organization: 'Women & Youth Champion Hubs', roleResponsibility: 'Co-designing childcare corners, mentor circles, and study tours', coordinationCadence: 'Monthly' },
      { organization: 'Vet Pharmacies & Feed Dealers', roleResponsibility: 'Unbiased dosing, withdrawal advice, and non-pushy stewardship', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Unbiased Input Advice', description: 'Dealer-linked advisors disclose commissions and avoid antibiotic pushing.' },
      { label: 'Childcare & Timing Equity', description: 'Sessions fit women’s milking and caregiving hours with safe child zones.' },
      { label: 'Honest 2-Year Auditing', description: 'Programs report faded practices transparently alongside successes.' },
      { label: 'Respectful Vaccine Coaching', description: 'Hesitancy addressed empathetically without coercive threats.' },
    ],
  },
  community_capacity_skill: {
    hypothesisLabel: 'Hands-On Technical Skill & Enterprise Hypothesis',
    sampleALabel: 'Biogas / Silage / Welding / Soil / Cheese / Handling Skill',
    sampleBLabel: 'Error/Spoil Cut, Income Lift, Uptime & Safety Pass',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Agric. Sustain.' },
      { key: 'skill', label: 'Skill Domain', type: 'text', placeholder: 'Silage / Biogas / QA' },
      { key: 'hands', label: 'Workshop Format', type: 'text', placeholder: '3-day Build / Lab' },
      { key: 'gain', label: 'Uptime / Spoil / $', type: 'text', placeholder: '-62% spoil, +$240/m' },
      { key: 'gap', label: 'Field Gap', type: 'text', placeholder: 'Safety / refresh' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Practical Workshops)',
      title: 'Participants, Units Built/Tested, Tool Cost & Score',
      addLabel: 'Add Workshop',
      columns: [
        { key: 'wkId', label: 'Workshop ID', type: 'text', placeholder: 'SKL-01', mono: true },
        { key: 'partN', label: 'Trainees (n)', type: 'number', placeholder: '30', min: '0' },
        { key: 'daysN', label: 'Lab Days', type: 'number', placeholder: '4', min: '0' },
        { key: 'costUnit', label: 'Kit / Cost ($)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'area', label: 'Skill Area', type: 'select', options: ['Silage / Soil / Ethno', 'Biogas / Welding', 'QA / Dairy / Meat', 'Handling / Mediate'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Field Execution)',
      title: 'Defect/Spoil/Bruise Cut, Safety Pass & Income Gain',
      addLabel: 'Add Audit Row',
      columns: [
        { key: 'audId', label: 'Batch / Site', type: 'text', placeholder: 'AUD-01', mono: true },
        { key: 'baseVal', label: 'Pre-Skill Defect/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Skill Defect/Loss', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Safety / QA Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'incLift', label: 'Margin / Uptime +%', type: 'number', placeholder: '28', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'partN', label: 'Total Trainees', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Kit / Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Defect / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Safety / QA Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Master Artisans & Technicians', roleResponsibility: 'Welding jigs, biogas flame checks, and silage compaction demos', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Coop Processing Leads', roleResponsibility: 'Lactoscan calibration, CIP logs, and artisanal cheese HACCP checks', coordinationCadence: 'Weekly' },
      { organization: 'Local Safety & Referral Vets', roleResponsibility: 'Herbal dosage ceilings and red-flag emergency vet referral rules', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Safety-First Tool Labs', description: 'Welding shields, gloves, and gas-leak soap checks mandatory in training.' },
      { label: 'Red-Flag Vet Boundaries', description: 'Ethnovet workshops teach clear moments to summon licensed vets.' },
      { label: 'Fair Local Enterprise Support', description: 'Graduated biogas/fab techs allowed independent pricing without lock-in.' },
      { label: 'Zero-Prod Handling Standard', description: 'Transport workshops prohibit beating or electric-prod compliance.' },
    ],
  },
  mel_knowledge_commons: {
    hypothesisLabel: 'Governance, Open-Knowledge & MEL Impact Hypothesis',
    sampleALabel: 'Commons / Curriculum / Glossary / MEL / Leadership Scope',
    sampleBLabel: 'Assets Opened, Org Reuse, Cost Saved & Audit Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Eval. Program Plann.' },
      { key: 'scope', label: 'System Scope', type: 'text', placeholder: 'NGO / Fed. / Global' },
      { key: 'asset', label: 'Knowledge Asset', type: 'text', placeholder: 'OER / MEL / Glossary' },
      { key: 'metric', label: 'Reuse / ROI / Cost', type: 'text', placeholder: '18 orgs, -58% cost' },
      { key: 'gap', label: 'Adoption Gap', type: 'text', placeholder: 'Local adaptation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Asset Inventory)',
      title: 'Modules, Organizations, Languages & Build Cost Log',
      addLabel: 'Add Asset / Track',
      columns: [
        { key: 'asId', label: 'Asset / Track ID', type: 'text', placeholder: 'OER-01', mono: true },
        { key: 'modsN', label: 'Modules / Assets', type: 'number', placeholder: '24', min: '0' },
        { key: 'orgsN', label: 'Orgs / Sites', type: 'number', placeholder: '15', min: '0' },
        { key: 'langsN', label: 'Languages (#)', type: 'number', placeholder: '6', min: '0' },
        { key: 'tier', label: 'Type', type: 'select', options: ['OER / Glossary', 'MEL / Audit', 'Citizen Science', 'Global Commons'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Diffusion & Value)',
      title: 'Duplication Cost Cut, Data Accuracy & Institutional ROI',
      addLabel: 'Add Impact Row',
      columns: [
        { key: 'impId', label: 'Cohort / Year', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Siloed Cost/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Commons Cost/Lag', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Accuracy / KPI Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Program ROI (×)', type: 'number', placeholder: '3.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'modsN', label: 'Total Open Assets', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'orgsN', label: 'Adopting Orgs / Sites', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Program ROI', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Knowledge Consortia', roleResponsibility: 'CC-BY licensing, editable CAD/slide updates, and version control', coordinationCadence: 'Quarterly' },
      { organization: 'NGO MEL & Federation Boards', roleResponsibility: 'Outcome auditing, leadership tracks, and anti-vanity KPI design', coordinationCadence: 'Quarterly' },
      { organization: 'Citizen-Science Farmers', roleResponsibility: 'Rain, tick, and forage card validation feeding shared maps', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'True Open Licensing', description: 'Donor-funded livestock curricula published CC-BY free of paywalls.' },
      { label: 'Honest Anti-Vanity MEL', description: 'Reports measure kept income, welfare, and CH4—not headcounts seated.' },
      { label: 'Credit Local Contributors', description: 'Farmer innovators and translators credited explicitly inside commons.' },
      { label: 'Transparent Board Governance', description: 'Federation executives audited annually on conflict-of-interest policies.' },
    ],
  },
};

export function buildCluster16Config(spec: Cluster16ConfigSpec): ProjectInstrumentConfig {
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
