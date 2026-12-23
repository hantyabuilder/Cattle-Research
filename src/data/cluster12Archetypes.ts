import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster12Archetype =
  | 'ethnography_culture_heritage'
  | 'animal_welfare_handling'
  | 'gender_youth_inclusion'
  | 'mental_health_ohs_trust'
  | 'social_learning_ethics';

export interface Cluster12ConfigSpec {
  slug: string;
  archetype: Cluster12Archetype;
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

const ARCHETYPES: Record<Cluster12Archetype, Tpl> = {
  ethnography_culture_heritage: {
    hypothesisLabel: 'Socio-Cultural & Heritage Alignment Hypothesis',
    sampleALabel: 'Community / Pastoral Group / Tradition Scope',
    sampleBLabel: 'Cultural Value, Trust & Policy-Fit Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Hum. Ecol. / Agric.' },
      { key: 'region', label: 'Community', type: 'text', placeholder: 'e.g., Highland / Savanna' },
      { key: 'method', label: 'Ethnography Tool', type: 'text', placeholder: 'FGD / Oral History' },
      { key: 'finding', label: 'Key Norm / Shift', type: 'text', placeholder: 'High reciprocity role' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Policy translation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fieldwork Sample)',
      title: 'Village Cohort, Interviews, Records & Consensus Log',
      addLabel: 'Add Community',
      columns: [
        { key: 'vilId', label: 'Site / Group ID', type: 'text', placeholder: 'ETH-01', mono: true },
        { key: 'respN', label: 'Informants (n)', type: 'number', placeholder: '32', min: '0' },
        { key: 'eldersN', label: 'Elders / Key (n)', type: 'number', placeholder: '6', min: '0' },
        { key: 'ficScore', label: 'Consensus (0–100)', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'mode', label: 'Method', type: 'select', options: ['Interview', 'FGD', 'Participant Obs.', 'Archive'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Integration & Fit)',
      title: 'Cultural Fit, Adoption, Skill & Heritage Retention Log',
      addLabel: 'Add Finding Row',
      columns: [
        { key: 'caseId', label: 'Practice / Case', type: 'text', placeholder: 'CUL-01', mono: true },
        { key: 'baseVal', label: 'Barrier / Risk Base', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Co-Design Barrier', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'fitPct', label: 'Cultural Fit (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'trustIdx', label: 'Trust Score (1–10)', type: 'number', placeholder: '8.4', step: '0.1', min: '0', max: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'respN', label: 'Total Informants', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'ficScore', label: 'Mean Consensus', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Barrier / Friction Δ' },
      { kind: 'avg', source: 'downstream', key: 'trustIdx', label: 'Mean Trust Score', unit: '/10', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Customary Elders (Tokoh Adat)', roleResponsibility: 'Oral heritage stewardship, grazing norms, and dispute mediation', coordinationCadence: 'Monthly' },
      { organization: 'Rural Anthropology Team', roleResponsibility: 'Ethnographic consent, local-language interviews, and bias controls', coordinationCadence: 'Bi-weekly' },
      { organization: 'Cultural & Livestock Agencies', roleResponsibility: 'Integrating heritage protection into dairy/beef upgrade policies', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Free, Prior & Informed Consent', description: 'Indigenous and ethno-botanical knowledge recorded with community approval.' },
      { label: 'Benefit Sharing & Attribution', description: 'Local healers and pastoralists credited; no uncompensated biopiracy.' },
      { label: 'Non-Extraction Guarantee', description: 'Findings shared back with host villages in accessible local language.' },
      { label: 'Respect for Ritual Autonomy', description: 'Technical programs adapt to sacred customs without paternalistic coercion.' },
    ],
  },
  animal_welfare_handling: {
    hypothesisLabel: 'Animal Welfare & Humane Handling Hypothesis',
    sampleALabel: 'Herd / Barn / Transport / Slaughter Node Criteria',
    sampleBLabel: 'Behavior, Cortisol, Bruising & Yield-Comfort Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Anim. Behav.' },
      { key: 'region', label: 'System / Site', type: 'text', placeholder: 'e.g., Tropical Dairy / Qurban' },
      { key: 'protocol', label: 'Welfare Protocol', type: 'text', placeholder: 'Shade / Gentle / RFID' },
      { key: 'gain', label: 'Stress / Yield Δ', type: 'text', placeholder: '-44% bruise, +0.9 L/d' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Low-cost retrofit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Audit Cohort)',
      title: 'Site, Headcount, Baseline Score & Intervention Log',
      addLabel: 'Add Site / Lot',
      columns: [
        { key: 'siteId', label: 'Barn / Route ID', type: 'text', placeholder: 'AWL-01', mono: true },
        { key: 'headN', label: 'Cattle Audited (n)', type: 'number', placeholder: '45', min: '0' },
        { key: 'baseWelf', label: 'Base Score (0–100)', type: 'number', placeholder: '58', step: '0.5', min: '0', max: '100' },
        { key: 'costHd', label: 'Upgrade ($/hd)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'phase', label: 'Stage', type: 'select', options: ['Baseline', 'Training', 'Retrofit', 'Verified'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Comfort & Productivity)',
      title: 'Stress, Bruise, Lameness, Lying Time & Milk Response',
      addLabel: 'Add Welfare Row',
      columns: [
        { key: 'obsId', label: 'Obs. Batch', type: 'text', placeholder: 'OBS-01', mono: true },
        { key: 'baseVal', label: 'Pre-Intervention Stress', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Intervention Stress', type: 'number', placeholder: '52', step: '0.5', min: '0' },
        { key: 'welfNew', label: 'New Score (0–100)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'milkGain', label: 'Milk / Value Lift %', type: 'number', placeholder: '8.5', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Total Cattle Audited', unit: ' hd', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean Upgrade Cost', unit: ' $/hd', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Stress / Bruise Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'welfNew', label: 'Mean Welfare Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Welfare Assessors', roleResponsibility: 'Five Freedoms audits, lameness/BCS scoring, and cortisol checks', coordinationCadence: 'Monthly' },
      { organization: 'Handlers, Drivers & Butchers', roleResponsibility: 'Calm low-stress handling, rest-station watering, and humane restraint', coordinationCadence: 'Weekly' },
      { organization: 'Faith & Consumer Councils', roleResponsibility: 'Culturally aligned Qurban standards and humane label verification', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Cruel Restraint', description: 'Electric prods, beating, and painful hot-iron branding phased out strictly.' },
      { label: 'Shade, Water & Rest Mandate', description: 'Every transport stop and holding yard supplies cool water and dry shade.' },
      { label: 'IACUC Observational Integrity', description: 'Stress studies never induce artificial pain beyond routine field care.' },
      { label: 'Religious & Humane Harmony', description: 'Qurban protocols integrate scholar-approved compassion standards.' },
    ],
  },
  gender_youth_inclusion: {
    hypothesisLabel: 'Equity, Inclusion & Empowerment Hypothesis',
    sampleALabel: 'Household / Women / Youth / Disability Cohort',
    sampleBLabel: 'WEAI, Time Saved, Income & Retention Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Gender' },
      { key: 'region', label: 'Setting', type: 'text', placeholder: 'e.g., Rural Dairy Belt' },
      { key: 'focus', label: 'Equity Lever', type: 'text', placeholder: 'Title / Cart / Sign-Lang' },
      { key: 'outcome', label: 'Time / Income / WEAI', type: 'text', placeholder: '-1.8 h/d, +34% income' },
      { key: 'gap', label: 'Inclusion Gap', type: 'text', placeholder: 'Asset title security' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cohort & Access)',
      title: 'Participants, Care Hours, Tool Cost & Decision Score',
      addLabel: 'Add Cohort',
      columns: [
        { key: 'cohId', label: 'Group / Village', type: 'text', placeholder: 'INC-01', mono: true },
        { key: 'partN', label: 'Participants (n)', type: 'number', placeholder: '40', min: '0' },
        { key: 'femPct', label: 'Women/Youth (%)', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Unit Cost ($)', type: 'number', placeholder: '65', step: '1', min: '0' },
        { key: 'channel', label: 'Support Mode', type: 'select', options: ['Ergonomic Tool', 'Ownership Title', 'Training', 'Apprenticeship'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Empowerment Gains)',
      title: 'Drudgery/Gap Reduction, Income & Retention Outcomes',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'outId', label: 'Wave / Group', type: 'text', placeholder: 'W12M', mono: true },
        { key: 'baseVal', label: 'Baseline Hrs/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Support Hrs/Gap', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'incLift', label: 'Income Lift (%)', type: 'number', placeholder: '32', step: '0.5' },
        { key: 'retainPct', label: '2-Yr Retention %', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'partN', label: 'Total Participants', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'femPct', label: 'Women / Youth Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drudgery / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retainPct', label: 'Mean Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women & Youth Dairy Chapters', roleResponsibility: 'Co-designing ergonomic carts, meeting times, and joint asset titles', coordinationCadence: 'Monthly' },
      { organization: 'Disability Advocacy Partners', roleResponsibility: 'Sign-language, visual tactile guides, and accessible stall layout checks', coordinationCadence: 'Quarterly' },
      { organization: 'Cooperative & Labor Officers', roleResponsibility: 'Fair ranch-worker wage benchmarks and social-security enrollment', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Unpaid Double Burden', description: 'Productivity upgrades avoid adding extra uncompensated labor onto women.' },
      { label: 'Accessible Universal Design', description: 'Training accommodates deaf, mobility-limited, and low-literacy keepers.' },
      { label: 'Fair Wage & Dignity Floor', description: 'Hired farmhands receive clear contracts, rest days, and injury cover.' },
      { label: 'Youth Agency First', description: 'Apprenticeship programs build real equity paths rather than cheap labor.' },
    ],
  },
  mental_health_ohs_trust: {
    hypothesisLabel: 'Safety, Resilience & Trust Hypothesis',
    sampleALabel: 'Affected Village / Handler / Rancher Cohort',
    sampleBLabel: 'Injury, Distress, Trust & Recovery Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Soc. Sci. Med. / Safety' },
      { key: 'region', label: 'Context', type: 'text', placeholder: 'e.g., Post-FMD / Debt' },
      { key: 'support', label: 'Support / PPE', type: 'text', placeholder: 'Counseling / Chute / Aid' },
      { key: 'effect', label: 'Risk / Stress Cut', type: 'text', placeholder: '-48% distress, -60% inj.' },
      { key: 'gap', label: 'System Gap', type: 'text', placeholder: 'Rural stigma / lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Risk & Exposure)',
      title: 'Cohort Size, Hazard/Debt Exposure & Intervention Cost',
      addLabel: 'Add Site / Wave',
      columns: [
        { key: 'grpId', label: 'District / Group', type: 'text', placeholder: 'OHS-01', mono: true },
        { key: 'hhN', label: 'Handlers / HH (n)', type: 'number', placeholder: '60', min: '0' },
        { key: 'baseRisk', label: 'Base Risk Score', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
        { key: 'costHh', label: 'Support ($/hh)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'channel', label: 'Channel', type: 'select', options: ['Gov Program', 'NGO', 'Coop Peer', 'Clinic'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Recovery & Trust)',
      title: 'Trauma/Injury Drop, Indemnity Speed & Trust Recovery',
      addLabel: 'Add Follow-Up',
      columns: [
        { key: 'fuId', label: 'Wave / Quarter', type: 'text', placeholder: 'Q06', mono: true },
        { key: 'baseVal', label: 'Baseline Distress/Inj.', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Follow-Up Distress/Inj.', type: 'number', placeholder: '48', step: '0.5', min: '0' },
        { key: 'trustPct', label: 'Fairness / Trust %', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
        { key: 'keptPct', label: 'Herd / Asset Kept %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Total People / HH', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'baseRisk', label: 'Mean Baseline Risk', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Harm / Distress Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'trustPct', label: 'Mean Trust Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Health & Mental Wellness', roleResponsibility: 'Confidential distress screening, trauma aid, and zoonotic vaccines', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Emergency Teams', roleResponsibility: 'Compassionate culling communication and rapid indemnity processing', coordinationCadence: 'Weekly' },
      { organization: 'Village Trust Committees', roleResponsibility: 'Transparent aid selection and grievance arbitration panels', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Confidential Trauma Support', description: 'Mental-health and debt-distress records never disclosed to lenders or neighbors.' },
      { label: 'Zero Retaliation Reporting', description: 'Farmers reporting zoonosis or unsafe work conditions remain protected.' },
      { label: 'Transparent Aid Lotteries', description: 'Distribution lists verified publicly to prevent patronage distrust.' },
      { label: 'Immediate Referral Pathway', description: 'High-distress survey respondents linked instantly to local care workers.' },
    ],
  },
  social_learning_ethics: {
    hypothesisLabel: 'Social Learning, Adoption & Governance Hypothesis',
    sampleALabel: 'Exchange / Arts / Arisan / CSR / Capstone Scope',
    sampleBLabel: 'Diffusion, Recall, Autonomy & Ethics Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Hum. Values' },
      { key: 'region', label: 'Region / Group', type: 'text', placeholder: 'e.g., Coop / Village' },
      { key: 'approach', label: 'Learning / Ethics', type: 'text', placeholder: 'Video / Arts / Arisan' },
      { key: 'impact', label: 'Adopt / Spillover', type: 'text', placeholder: '+46% recall, 2.8× diff.' },
      { key: 'gap', label: 'Design Gap', type: 'text', placeholder: 'Post-exit autonomy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Campaign / Network)',
      title: 'Village Reach, Media/Exchange Cost & Participation Log',
      addLabel: 'Add Activity',
      columns: [
        { key: 'actId', label: 'Batch / Village', type: 'text', placeholder: 'LRN-01', mono: true },
        { key: 'reachN', label: 'Reach (HH / n)', type: 'number', placeholder: '180', min: '0' },
        { key: 'costUnit', label: 'Cost ($/farmer)', type: 'number', placeholder: '6.5', step: '0.5', min: '0' },
        { key: 'autoIdx', label: 'Autonomy (0–100)', type: 'number', placeholder: '82', step: '0.5', min: '0', max: '100' },
        { key: 'format', label: 'Format', type: 'select', options: ['Video/Radio', 'Local Arts', 'Exchange', 'Arisan/CSR'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Behavioral Diffusion)',
      title: 'Recall, Non-Adoption Cut, Spillover & Post-Exit Kept Log',
      addLabel: 'Add Follow-Up Row',
      columns: [
        { key: 'waveId', label: 'Follow-Up Wave', type: 'text', placeholder: 'M12', mono: true },
        { key: 'baseVal', label: 'Pre-Program Gap %', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Program Gap %', type: 'number', placeholder: '44', step: '0.5', min: '0' },
        { key: 'spillX', label: 'Peer Spillover (×)', type: 'number', placeholder: '2.6', step: '0.1', min: '0' },
        { key: 'keptPct', label: 'Post-Exit Kept %', type: 'number', placeholder: '85', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'reachN', label: 'Total Reach', unit: ' hh', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUnit', label: 'Mean Cost / Farmer', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Adoption Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'keptPct', label: 'Post-Exit Kept', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Farmer Research Committees', roleResponsibility: 'Co-authoring trial questions, filming peer videos, and hosting visits', coordinationCadence: 'Monthly' },
      { organization: 'Community Media & Local Artists', roleResponsibility: 'Village radio dramas, murals, and puppet biosecurity outreach', coordinationCadence: 'Bi-weekly' },
      { organization: 'CSR & Institutional Buyers', roleResponsibility: 'Ethical sourcing compacts and autonomy-respecting endowment exits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Community Veto & Autonomy', description: 'CSR and research agendas co-approved without coercive aid tie-ins.' },
      { label: 'Local Language Accessibility', description: 'All video, audio, and ethics briefs translated accurately for dialects.' },
      { label: 'Anti-Dependency Exit Metrics', description: 'Success tracked 12–24 months after external facilitator withdrawal.' },
      { label: 'Responsible Biotech Oversight', description: 'Gene-editing and repro tech governed via transparent citizen dialogue.' },
    ],
  },
};

export function buildCluster12Config(spec: Cluster12ConfigSpec): ProjectInstrumentConfig {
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
