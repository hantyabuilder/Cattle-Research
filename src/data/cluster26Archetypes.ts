import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster26Archetype =
  | 'social_maternal_behavior'
  | 'enrichment_sensory_comfort'
  | 'pain_stress_biomarkers'
  | 'handling_transport_slaughter'
  | 'welfare_audits_training';

export interface Cluster26ConfigSpec {
  slug: string;
  archetype: Cluster26Archetype;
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

const ARCHETYPES: Record<Cluster26Archetype, Tpl> = {
  social_maternal_behavior: {
    hypothesisLabel: 'Social Bonding, Hierarchy, Play & Learning Hypothesis',
    sampleALabel: 'Cow-Calf Contact / Hierarchy / Pair Hutches / Mentor Cows / Heifer Intro',
    sampleBLabel: 'Agonistic/Stress Cut %, Calf ADG/Starter +, Play Bouts & Stability',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Anim. Behav.' },
      { key: 'group', label: 'Social Design', type: 'text', placeholder: 'CCC / Pair / Mentor' },
      { key: 'age', label: 'Age / Breed', type: 'text', placeholder: 'Calves / Heifers / Cows' },
      { key: 'effect', label: 'Behavior Δ', type: 'text', placeholder: '-48% fights, +2× play' },
      { key: 'gap', label: 'Trade-off', type: 'text', placeholder: 'Milk / biosecurity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Herds & Groups)',
      title: 'Animals Observed, Group Size, Weeks Logged & Protocol Log',
      addLabel: 'Add Herd Cohort',
      columns: [
        { key: 'hdId', label: 'Group / Barn', type: 'text', placeholder: 'SOC-01', mono: true },
        { key: 'cowN', label: 'Animals (n)', type: 'number', placeholder: '24', min: '0' },
        { key: 'wkN', label: 'Weeks (n)', type: 'number', placeholder: '8', min: '0' },
        { key: 'spcM', label: 'Space (m²/hd)', type: 'number', placeholder: '7.5', step: '0.5', min: '0' },
        { key: 'mode', label: 'Focus', type: 'select', options: ['Cow–Calf / Maternal', 'Hierarchy / Heifer Intro', 'Pair / Mixed Grazing', 'Play / Sync'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Bonds & Calm)',
      title: 'Aggression/Stress Cut, Survival/Sync % & Growth/Play +',
      addLabel: 'Add Observation Wave',
      columns: [
        { key: 'wvId', label: 'Week / Test', type: 'text', placeholder: 'WK-06', mono: true },
        { key: 'baseVal', label: 'Control Stress/Fight', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Social Stress/Fight', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'okPct', label: 'Health / Sync (%)', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'gainVal', label: 'ADG / Play Gain %', type: 'number', placeholder: '22', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Animals Observed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'spcM', label: 'Mean Space m²/hd', unit: ' m²', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Stress / Fight Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'okPct', label: 'Mean Health / Sync', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Applied Ethologists', roleResponsibility: 'Instantaneous scan sampling, inter-observer kappa, and social graphs', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Dairy Families', roleResponsibility: 'Practical calf-nursing windows, hygiene, and night-pen spacing', coordinationCadence: 'Weekly' },
      { organization: 'Barn Veterinarians', roleResponsibility: 'Respiratory monitoring in paired hutches and gradual weaning plans', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Two-Step Gentle Weaning', description: 'Fence-line or nose-flap transitions soften calf separation distress.' },
      { label: 'Hygienic Group Airflow', description: 'Paired calves housed strictly with dry bedding and low-draft ventilation.' },
      { label: 'Subordinate Cow Access', description: 'Wide entries prevent dominant cows from blocking food or water.' },
      { label: 'Positive-State Indicators', description: 'Play, mutual grooming, and calm sync scored alongside injury counts.' },
    ],
  },
  enrichment_sensory_comfort: {
    hypothesisLabel: 'Enrichment, Acoustics, Lighting, Bedding & Comfort Hypothesis',
    sampleALabel: 'Grooming Brush / Acoustics / Bedding Choice / Hay Net / Stray Voltage',
    sampleBLabel: 'Lying Hours/d, Milk + L/d, Stereotypy/Kick Cut % & Choice Pref.',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. 2024' },
      { key: 'item', label: 'Comfort Tool', type: 'text', placeholder: 'Brush / Sand / LED / Net' },
      { key: 'design', label: 'Contrast', type: 'text', placeholder: 'Choice test / Crossover' },
      { key: 'result', label: 'Comfort & Yield', type: 'text', placeholder: '+1.4 L/d, +1.8 hr lie' },
      { key: 'gap', label: 'Cost/Limit', type: 'text', placeholder: 'Dryness / maintenance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barns & Upgrades)',
      title: 'Cows/Pens Tested, Upgrade Cost $/hd, Hours/Day & Feature Log',
      addLabel: 'Add Comfort Test',
      columns: [
        { key: 'bfId', label: 'Barn / Bay', type: 'text', placeholder: 'CMF-01', mono: true },
        { key: 'cowN', label: 'Animals (n)', type: 'number', placeholder: '30', min: '0' },
        { key: 'costHd', label: 'Cost ($/hd)', type: 'number', placeholder: '45', min: '0' },
        { key: 'lieHr', label: 'Lying (hr/d)', type: 'number', placeholder: '12.8', step: '0.2', min: '0', max: '24' },
        { key: 'feat', label: 'Enrichment', type: 'select', options: ['Brush / Bull Toy', 'Bedding / Shade / Pad', 'Noise / Light / Volt', 'Hay Net / Bunk / Trough'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Yield & Relief)',
      title: 'Stress/Stereotypy/Waste Cut, Preference % & Milk + %',
      addLabel: 'Add Choice Wave',
      columns: [
        { key: 'chId', label: 'Period / Test', type: 'text', placeholder: 'P02', mono: true },
        { key: 'baseVal', label: 'Baseline Vice/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Enriched Vice/Loss', type: 'number', placeholder: '36', step: '0.5', min: '0' },
        { key: 'prfPct', label: 'Choice / Hock OK %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'mlkPct', label: 'Milk / Intake + %', type: 'number', placeholder: '7.5', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Animals Tested', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'lieHr', label: 'Mean Lying Hrs', unit: ' h', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Vice / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'prfPct', label: 'Mean Choice / OK', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Barn Architects', roleResponsibility: 'Bedding depth, shade nets, rubber mats, and cow-eye LED lighting', coordinationCadence: 'Quarterly' },
      { organization: 'Electrical & Milking Techs', roleResponsibility: 'Stray-voltage earthing (<0.5 V), quiet latches, and pump dampers', coordinationCadence: 'Semi-annual' },
      { organization: 'Farmer Comfort Groups', roleResponsibility: 'Daily brush cleaning, dry compost turning, and hay-net refills', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Preference Over Assumptions', description: 'Free-choice bay tests let cows reveal true comfort needs directly.' },
      { label: 'Udder-Safe Dry Bedding', description: 'Soft compost and sand beds audited for clean low-SCC hygiene.' },
      { label: 'Flicker-Free Low-Stress Sheds', description: 'Harsh buzzing LEDs and stray parlor shocks eliminated promptly.' },
      { label: 'Affordable Local Materials', description: 'Comfort upgrades use local timber, ropes, and scrap tires safely.' },
    ],
  },
  pain_stress_biomarkers: {
    hypothesisLabel: 'Pain Relief, Grimace Coding, HRV & Thermal Biomarker Hypothesis',
    sampleALabel: 'Grimace Scale / Tropical Pain / HRV / Eye IR / NSAID Block / Illness Cue',
    sampleBLabel: 'Detection AUC/Kappa, Pain/Cortisol Cut %, Lead Hrs & Cost $/head',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sci. Rep. / JDS' },
      { key: 'bio', label: 'Biomarker / Relief', type: 'text', placeholder: 'Grimace / HRV / IR / NSAID' },
      { key: 'cond', label: 'Condition', type: 'text', placeholder: 'Disbud / Heat / Mastitis' },
      { key: 'acc', label: 'AUC & Drop', type: 'text', placeholder: 'AUC 0.89, -62% pain' },
      { key: 'gap', label: 'Field Limit', type: 'text', placeholder: 'Stoic breeds / sun glare' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Validation Cases)',
      title: 'Animals Screened, Cost $/hd, Scan Time & Biomarker Track Log',
      addLabel: 'Add Clinical Cohort',
      columns: [
        { key: 'clId', label: 'Cohort / Clinic', type: 'text', placeholder: 'PAI-01', mono: true },
        { key: 'cowN', label: 'Animals (n)', type: 'number', placeholder: '45', min: '0' },
        { key: 'costHd', label: 'Cost ($/hd or kit)', type: 'number', placeholder: '1.5', step: '0.5', min: '0' },
        { key: 'secT', label: 'Scan / Score (s)', type: 'number', placeholder: '30', min: '0' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Grimace / Pain Cues', 'HRV / Eye Thermal IR', 'NSAID / Local Block', 'Subclinical / Euthanasia'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Sensitivity & Relief)',
      title: 'Pain/Cortisol/Drug Cut, Sensitivity/Kappa % & Lead Hrs',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'vlId', label: 'Test / Trial', type: 'text', placeholder: 'T01', mono: true },
        { key: 'baseVal', label: 'Unmedicated / Base', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated / Flagged', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'senPct', label: 'Sensit. / Agree %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'leadH', label: 'Lead / Speed (hr)', type: 'number', placeholder: '36', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Animals Screened', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean Cost / hd', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pain / Cortisol Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'senPct', label: 'Mean Sensit. / Agree', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Welfare Clinicians', roleResponsibility: 'Lidocaine/NSAID field blocks, humane end-of-life scoring, and gold-standard checks', coordinationCadence: 'Monthly' },
      { organization: 'Animal Physiology Researchers', roleResponsibility: 'HRV chest-belt, eye IR dongle, and Grimace Scale kappa calibration', coordinationCadence: 'Quarterly' },
      { organization: 'Religious & Local Leaders', roleResponsibility: 'Culturally respectful humane care and suffering-prevention guidelines', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Mandatory Procedure Relief', description: 'Disbudding and castration use local anesthetic plus NSAID relief.' },
      { label: 'Zero Prolonged Downer Suffering', description: 'Timely humane end-of-life decisions prioritized over futile delay.' },
      { label: 'Non-Contact First', description: 'Eye IR and video scoring minimize frightening restraint blood draws.' },
      { label: 'Stoic Tropical Calibration', description: 'Pain rubrics tuned specifically for zebu/indicus subtle body cues.' },
    ],
  },
  handling_transport_slaughter: {
    hypothesisLabel: 'Low-Stress Handling, Transport, Ramp & Lairage Quality Hypothesis',
    sampleALabel: 'Flight Zone / Ramp Fear / BAP Pheromone / Maritime / Lairage DFD',
    sampleBLabel: 'Prod/Balk/DFD/Shrink Cut %, pH24 Pass %, Injury Drop % & Value +',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / Animals' },
      { key: 'stage', label: 'Chain Stage', type: 'text', placeholder: 'Ramp / Boat / Lairage' },
      { key: 'design', label: 'Intervention', type: 'text', placeholder: 'No-prod / BAP / Non-mix' },
      { key: 'gain', label: 'Welfare & Meat', type: 'text', placeholder: '-74% prod, -52% DFD' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Rushed quotas' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Routes & Abattoirs)',
      title: 'Loads/Sessions Audited, Head Handled, Hours/km & Stage Log',
      addLabel: 'Add Route / Abattoir',
      columns: [
        { key: 'rtId', label: 'Load / Plant', type: 'text', placeholder: 'TRN-01', mono: true },
        { key: 'hdN', label: 'Head (n)', type: 'number', placeholder: '180', min: '0' },
        { key: 'durH', label: 'Hours / km', type: 'number', placeholder: '12', step: '1', min: '0' },
        { key: 'retUsd', label: 'Retrofit ($/hd)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'stage', label: 'Stage', type: 'select', options: ['Farm Handling / Flight', 'Ramp / Road / BAP', 'Maritime / Walking', 'Lairage / Halal DFD'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Calm & Carcass)',
      title: 'Prod/Balk/DFD/Shrink Cut, pH24/Safe % & Value + $/kg',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'auId', label: 'Batch / Month', type: 'text', placeholder: 'B04', mono: true },
        { key: 'baseVal', label: 'Baseline Balk/DFD', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Quiet-SOP Balk/DFD', type: 'number', placeholder: '30', step: '0.5', min: '0' },
        { key: 'okPct', label: 'pH24 / Hoof OK %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'valAdd', label: 'Meat Value + %', type: 'number', placeholder: '9', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Total Head Audited', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'retUsd', label: 'Mean Retrofit $/hd', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Stress / DFD Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'okPct', label: 'Mean pH24 / OK', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Abattoir & Halal Guilds', roleResponsibility: 'Quiet non-mix lairage pens, sharp blades, and electric-prod bans', coordinationCadence: 'Monthly' },
      { organization: 'Livestock Haulers & Captains', roleResponsibility: 'Slip-free ramps, familiar pen groups, and shade-rest schedules', coordinationCadence: 'Quarterly' },
      { organization: 'Animal-Handling Trainers', roleResponsibility: 'Practical pressure-and-release stockmanship coaching for handlers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Electric Prods & Tail Twists', description: 'Flags, body positioning, and curved solid walls replace coercion.' },
      { label: 'Respectful Halal Dignity', description: 'Calm dark lairage, water access, and unhurried handling pre-harvest.' },
      { label: 'No Unfamiliar Pen Mixing', description: 'Social groups kept intact reducing fighting and dark-cutting stress.' },
      { label: 'Worker Safety Co-Benefit', description: 'Quieter cattle dramatically reduce kicks and fractures for staff.' },
    ],
  },
  welfare_audits_training: {
    hypothesisLabel: 'Positive-Welfare Audits, Open Video Training & Charter Hypothesis',
    sampleALabel: 'Smallholder 20-Min Audit / Open Video Clips / Five-Domains Charter',
    sampleBLabel: 'Audit Mins, Kappa Agreement, Prod/Roughness Cut % & Pass Lift %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Welfare 2024' },
      { key: 'tool', label: 'Audit / Training', type: 'text', placeholder: 'WQ-Lite / Video / Charter' },
      { key: 'reach', label: 'Reach', type: 'text', placeholder: 'Coops / Markets / Trucks' },
      { key: 'gain', label: 'Change & Speed', type: 'text', placeholder: '20 min, -62% prods' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Compliance fatigue' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Coops & Learners)',
      title: 'Farms/Workers Trained, Videos/Clauses (#), Audit Mins & Track Log',
      addLabel: 'Add Audit / Training',
      columns: [
        { key: 'trId', label: 'Program / Coop', type: 'text', placeholder: 'WEL-01', mono: true },
        { key: 'usrN', label: 'Farms / Staff (n)', type: 'number', placeholder: '120', min: '0' },
        { key: 'modN', label: 'Clips / Items (#)', type: 'number', placeholder: '12', min: '0' },
        { key: 'minT', label: 'Audit (min)', type: 'number', placeholder: '20', min: '0' },
        { key: 'track', label: 'Format', type: 'select', options: ['Smallholder Audit', 'Open Video Guide', 'Positive Charter', 'Mixed Outreach'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Behavior Shift)',
      title: 'Rough-Handling Cut, Kappa/Pass % & Welfare Score (0–100)',
      addLabel: 'Add Follow-Up Wave',
      columns: [
        { key: 'fwId', label: 'Wave / Mo', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Baseline Rough/Fail', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Guide Rough', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'kapPct', label: 'Kappa / Pass (%)', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'wfScr', label: 'Welfare (0–100)', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'usrN', label: 'Farms / Staff Reached', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'minT', label: 'Mean Audit Speed', unit: ' min', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Rough / Fail Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'wfScr', label: 'Mean Welfare Score', unit: '', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative Welfare Champions', roleResponsibility: 'Peer coaching, 20-minute barn walks, and positive win spotlights', coordinationCadence: 'Monthly' },
      { organization: 'Market & Transport Supervisors', roleResponsibility: 'Playing 3-min dialect videos during morning loading briefings', coordinationCadence: 'Monthly' },
      { organization: 'Independent Welfare Stewards', roleResponsibility: 'Calibrating inter-observer kappa and Five-Domains charter sign-off', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Coaching Over Punishment', description: 'Audits reward incremental wins instead of shaming poor smallholders.' },
      { label: 'Five-Domains Positive Standard', description: 'Nutrition, shelter, health, agency, and positive emotion all scored.' },
      { label: 'Free Local-Dialect Access', description: 'Smartphone training clips shared offline via WhatsApp/SD cards free.' },
      { label: 'Sentience & Respect First', description: 'Cattle treated as feeling beings rather than mere output units.' },
    ],
  },
};

export function buildCluster26Config(spec: Cluster26ConfigSpec): ProjectInstrumentConfig {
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
