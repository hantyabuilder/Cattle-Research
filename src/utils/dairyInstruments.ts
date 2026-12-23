import {
  DairyStuntingInstrumentsState,
  DownstreamNutritionRow,
  LiteratureMatrixRow,
  StakeholderRow,
  UpstreamDairyRow,
} from '../types/dairyInstruments';

export const DAIRY_STUNTING_SLUG = '/scaling-smallholder-dairy-stunting.html';
const INSTRUMENT_STORAGE_PREFIX = 'riset_instruments:';

export function makeRowId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createEmptyLiteratureRow(): LiteratureMatrixRow {
  return {
    id: makeRowId('lit'),
    authorYear: '',
    region: '',
    interventionType: '',
    hazWazImpact: '',
    studyGap: '',
  };
}

export function createEmptyUpstreamRow(): UpstreamDairyRow {
  return {
    id: makeRowId('up'),
    villageGroupId: '',
    lactatingCows: '',
    baselineYieldLiters: '',
    interventionYieldLiters: '',
    spoilagePercent: '',
  };
}

export function createEmptyDownstreamRow(): DownstreamNutritionRow {
  return {
    id: makeRowId('down'),
    cohortPostId: '',
    ageGroup: '12–23 mo',
    milkIntakeMl: '',
    baselineHaz: '',
    endlineHaz: '',
  };
}

export function createEmptyStakeholderRow(): StakeholderRow {
  return {
    id: makeRowId('stk'),
    organization: '',
    roleResponsibility: '',
    focalPoint: '',
    coordinationCadence: 'Monthly',
  };
}

export function createInitialDairyInstruments(): DairyStuntingInstrumentsState {
  return {
    problemForm: {
      regionalResearchGap: '',
      researchQuestions: '',
      interventionHypothesis: '',
      farmerSampleCriteria:
        'Smallholder dairy households owning 1–5 lactating cows with routine morning/evening milking.',
      childCohortCriteria:
        'Children aged 6–59 months enrolled in local community health posts without acute congenital disorders.',
    },
    literatureMatrix: [createEmptyLiteratureRow()],
    upstreamLogs: [createEmptyUpstreamRow()],
    downstreamLogs: [createEmptyDownstreamRow()],
    stakeholders: [
      {
        id: 'stk-coop',
        organization: 'Dairy Cooperative',
        roleResponsibility:
          'Milk collection, hygienic chilling, daily yield logging, and cooperative farmer incentives.',
        focalPoint: '',
        coordinationCadence: 'Weekly',
      },
      {
        id: 'stk-health',
        organization: 'Community Health Post / Clinic (Posyandu / Puskesmas)',
        roleResponsibility:
          'Child anthropometric measurement (height/weight), HAZ tracking, and maternal nutrition counseling.',
        focalPoint: '',
        coordinationCadence: 'Monthly',
      },
      {
        id: 'stk-extension',
        organization: 'Livestock Extension Officer',
        roleResponsibility:
          'Local feed formulation coaching, udder hygiene audits, and dairy herd health monitoring.',
        focalPoint: '',
        coordinationCadence: 'Bi-weekly',
      },
      {
        id: 'stk-village',
        organization: 'Village Government',
        roleResponsibility:
          'Community endorsement, nutrition budget alignment, clean water access, and beneficiary registry.',
        focalPoint: '',
        coordinationCadence: 'Quarterly',
      },
    ],
    ethicsChecklist: [
      {
        id: 'eth-1',
        key: 'ethical_clearance',
        label: 'Ethical Clearance',
        description: 'Institutional review board (IRB) approval obtained before baseline surveys and anthropometry.',
        completed: false,
        verificationNote: '',
      },
      {
        id: 'eth-2',
        key: 'informed_consent',
        label: 'Informed Consent',
        description: 'Signed caregiver and smallholder farmer consent forms archived in local language.',
        completed: false,
        verificationNote: '',
      },
      {
        id: 'eth-3',
        key: 'tool_calibration',
        label: 'Measurement Tool Calibration',
        description: 'Stadiometers, infant length boards, digital scales, and milk lactometers calibrated prior to each wave.',
        completed: false,
        verificationNote: '',
      },
      {
        id: 'eth-4',
        key: 'aflatoxin_testing',
        label: 'Milk Aflatoxin-Free Testing',
        description: 'Batch screening for Aflatoxin M1 compliance and microbial safety before distribution to children.',
        completed: false,
        verificationNote: '',
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

export function getInstrumentStorageKey(slug: string): string {
  const clean = slug.startsWith('/') ? slug : `/${slug}`;
  return `${INSTRUMENT_STORAGE_PREFIX}${clean}`;
}

export function loadDairyInstruments(slug: string): DairyStuntingInstrumentsState {
  try {
    const raw = window.localStorage.getItem(getInstrumentStorageKey(slug));
    if (!raw) return createInitialDairyInstruments();
    const parsed = JSON.parse(raw) as Partial<DairyStuntingInstrumentsState>;
    const defaults = createInitialDairyInstruments();
    return {
      problemForm: { ...defaults.problemForm, ...(parsed.problemForm ?? {}) },
      literatureMatrix:
        Array.isArray(parsed.literatureMatrix) && parsed.literatureMatrix.length > 0
          ? parsed.literatureMatrix
          : defaults.literatureMatrix,
      upstreamLogs:
        Array.isArray(parsed.upstreamLogs) && parsed.upstreamLogs.length > 0
          ? parsed.upstreamLogs
          : defaults.upstreamLogs,
      downstreamLogs:
        Array.isArray(parsed.downstreamLogs) && parsed.downstreamLogs.length > 0
          ? parsed.downstreamLogs
          : defaults.downstreamLogs,
      stakeholders:
        Array.isArray(parsed.stakeholders) && parsed.stakeholders.length > 0
          ? parsed.stakeholders
          : defaults.stakeholders,
      ethicsChecklist:
        Array.isArray(parsed.ethicsChecklist) && parsed.ethicsChecklist.length > 0
          ? parsed.ethicsChecklist
          : defaults.ethicsChecklist,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    return createInitialDairyInstruments();
  }
}

export function saveDairyInstruments(
  slug: string,
  state: DairyStuntingInstrumentsState
): void {
  try {
    window.localStorage.setItem(getInstrumentStorageKey(slug), JSON.stringify(state));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetDairyInstruments(slug: string): DairyStuntingInstrumentsState {
  const fresh = createInitialDairyInstruments();
  saveDairyInstruments(slug, fresh);
  return fresh;
}

function parseFinite(val: string): number | null {
  const cleaned = val.trim().replace(',', '.');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function avg(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export interface FieldLogSummaryStats {
  upstreamCount: number;
  totalCows: number;
  avgBaselineYield: number | null;
  avgInterventionYield: number | null;
  yieldDeltaPct: number | null;
  avgSpoilage: number | null;
  downstreamCount: number;
  avgMilkIntake: number | null;
  avgBaselineHaz: number | null;
  avgEndlineHaz: number | null;
  meanHazDelta: number | null;
}

export function computeFieldLogStats(
  state: DairyStuntingInstrumentsState
): FieldLogSummaryStats {
  const validUpstream = state.upstreamLogs.filter(
    (r) =>
      r.villageGroupId.trim() ||
      parseFinite(r.lactatingCows) !== null ||
      parseFinite(r.baselineYieldLiters) !== null ||
      parseFinite(r.interventionYieldLiters) !== null ||
      parseFinite(r.spoilagePercent) !== null
  );
  const cows = validUpstream
    .map((r) => parseFinite(r.lactatingCows))
    .filter((n): n is number => n !== null);
  const baseYields = validUpstream
    .map((r) => parseFinite(r.baselineYieldLiters))
    .filter((n): n is number => n !== null);
  const intYields = validUpstream
    .map((r) => parseFinite(r.interventionYieldLiters))
    .filter((n): n is number => n !== null);
  const spoilages = validUpstream
    .map((r) => parseFinite(r.spoilagePercent))
    .filter((n): n is number => n !== null);

  const avgBaselineYield = avg(baseYields);
  const avgInterventionYield = avg(intYields);
  const yieldDeltaPct =
    avgBaselineYield !== null && avgBaselineYield > 0 && avgInterventionYield !== null
      ? ((avgInterventionYield - avgBaselineYield) / avgBaselineYield) * 100
      : null;

  const validDownstream = state.downstreamLogs.filter(
    (r) =>
      r.cohortPostId.trim() ||
      parseFinite(r.milkIntakeMl) !== null ||
      parseFinite(r.baselineHaz) !== null ||
      parseFinite(r.endlineHaz) !== null
  );
  const intakes = validDownstream
    .map((r) => parseFinite(r.milkIntakeMl))
    .filter((n): n is number => n !== null);
  const baseHazList = validDownstream
    .map((r) => parseFinite(r.baselineHaz))
    .filter((n): n is number => n !== null);
  const endHazList = validDownstream
    .map((r) => parseFinite(r.endlineHaz))
    .filter((n): n is number => n !== null);

  const hazDeltas: number[] = [];
  for (const r of validDownstream) {
    const b = parseFinite(r.baselineHaz);
    const e = parseFinite(r.endlineHaz);
    if (b !== null && e !== null) {
      hazDeltas.push(e - b);
    }
  }

  return {
    upstreamCount: validUpstream.length,
    totalCows: cows.reduce((a, b) => a + b, 0),
    avgBaselineYield,
    avgInterventionYield,
    yieldDeltaPct,
    avgSpoilage: avg(spoilages),
    downstreamCount: validDownstream.length,
    avgMilkIntake: avg(intakes),
    avgBaselineHaz: avg(baseHazList),
    avgEndlineHaz: avg(endHazList),
    meanHazDelta: avg(hazDeltas),
  };
}

export function formatProblemToIntroduction(state: DairyStuntingInstrumentsState): string {
  const f = state.problemForm;
  const parts: string[] = [];
  if (f.regionalResearchGap.trim()) {
    parts.push(`Regional Research Gap:\n${f.regionalResearchGap.trim()}`);
  }
  if (f.researchQuestions.trim()) {
    parts.push(`Research Question(s):\n${f.researchQuestions.trim()}`);
  }
  if (f.interventionHypothesis.trim()) {
    parts.push(`Dairy–Stunting Intervention Hypothesis:\n${f.interventionHypothesis.trim()}`);
  }
  if (f.farmerSampleCriteria.trim() || f.childCohortCriteria.trim()) {
    parts.push(
      `Target Sampling Criteria:\n- Smallholder Dairy Farmers: ${f.farmerSampleCriteria.trim() || '—'}\n- Child Cohort: ${f.childCohortCriteria.trim() || '—'}`
    );
  }
  return parts.join('\n\n');
}

export function formatLiteratureMatrixMarkdown(state: DairyStuntingInstrumentsState): string {
  const rows = state.literatureMatrix.filter(
    (r) =>
      r.authorYear.trim() ||
      r.region.trim() ||
      r.interventionType.trim() ||
      r.hazWazImpact.trim() ||
      r.studyGap.trim()
  );
  if (rows.length === 0) return '';

  const lines = [
    'Literature Review Comparison Matrix:',
    '',
    '| Author / Year | Region | Dairy Intervention Type | Child HAZ / WAZ Impact | Study Gap |',
    '| --- | --- | --- | --- | --- |',
    ...rows.map(
      (r) =>
        `| ${r.authorYear.trim() || '—'} | ${r.region.trim() || '—'} | ${r.interventionType.trim() || '—'} | ${r.hazWazImpact.trim() || '—'} | ${r.studyGap.trim() || '—'} |`
    ),
  ];
  return lines.join('\n');
}

export function formatFieldDataResultsSummary(state: DairyStuntingInstrumentsState): string {
  const stats = computeFieldLogStats(state);
  const fmt = (n: number | null, digits = 2, suffix = '') =>
    n === null ? 'N/A' : `${n.toFixed(digits)}${suffix}`;

  const upstreamRows = state.upstreamLogs.filter(
    (r) =>
      r.villageGroupId.trim() ||
      r.lactatingCows.trim() ||
      r.baselineYieldLiters.trim() ||
      r.interventionYieldLiters.trim() ||
      r.spoilagePercent.trim()
  );
  const downstreamRows = state.downstreamLogs.filter(
    (r) =>
      r.cohortPostId.trim() ||
      r.milkIntakeMl.trim() ||
      r.baselineHaz.trim() ||
      r.endlineHaz.trim()
  );

  const sections: string[] = [
    'Empirical Field Data Summary (Auto-generated from Field Data Logs):',
    '',
    `1. Upstream Dairy Production (${stats.upstreamCount} village/group record${stats.upstreamCount === 1 ? '' : 's'}, ${stats.totalCows} total lactating cows):`,
    `- Mean Baseline Yield: ${fmt(stats.avgBaselineYield, 2, ' L/day')}`,
    `- Mean Intervention Yield: ${fmt(stats.avgInterventionYield, 2, ' L/day')}${
      stats.yieldDeltaPct !== null
        ? ` (${stats.yieldDeltaPct >= 0 ? '+' : ''}${stats.yieldDeltaPct.toFixed(1)}% vs. baseline)`
        : ''
    }`,
    `- Mean Post-Harvest Spoilage Rate: ${fmt(stats.avgSpoilage, 2, '%')}`,
  ];

  if (upstreamRows.length > 0) {
    sections.push(
      '',
      '| Village / Group ID | Lactating Cows | Baseline Yield (L/d) | Intervention Yield (L/d) | Spoilage (%) |',
      '| --- | --- | --- | --- | --- |',
      ...upstreamRows.map(
        (r) =>
          `| ${r.villageGroupId.trim() || '—'} | ${r.lactatingCows.trim() || '—'} | ${r.baselineYieldLiters.trim() || '—'} | ${r.interventionYieldLiters.trim() || '—'} | ${r.spoilagePercent.trim() || '—'} |`
      )
    );
  }

  sections.push(
    '',
    `2. Downstream Nutrition & Anthropometry (${stats.downstreamCount} cohort/health-post record${stats.downstreamCount === 1 ? '' : 's'}):`,
    `- Mean Daily Milk Intake: ${fmt(stats.avgMilkIntake, 1, ' mL/day')}`,
    `- Mean Baseline HAZ Score: ${fmt(stats.avgBaselineHaz, 2)}`,
    `- Mean Endline HAZ Score: ${fmt(stats.avgEndlineHaz, 2)}`,
    `- Mean Δ HAZ Change: ${
      stats.meanHazDelta !== null
        ? `${stats.meanHazDelta >= 0 ? '+' : ''}${stats.meanHazDelta.toFixed(2)}`
        : 'N/A'
    }`
  );

  if (downstreamRows.length > 0) {
    sections.push(
      '',
      '| Cohort / Health Post ID | Age Group | Milk Intake (mL/d) | Baseline HAZ | Endline HAZ | Δ HAZ |',
      '| --- | --- | --- | --- | --- | --- |',
      ...downstreamRows.map((r) => {
        const b = parseFinite(r.baselineHaz);
        const e = parseFinite(r.endlineHaz);
        const d = b !== null && e !== null ? `${e - b >= 0 ? '+' : ''}${(e - b).toFixed(2)}` : '—';
        return `| ${r.cohortPostId.trim() || '—'} | ${r.ageGroup} | ${r.milkIntakeMl.trim() || '—'} | ${r.baselineHaz.trim() || '—'} | ${r.endlineHaz.trim() || '—'} | ${d} |`;
      })
    );
  }

  return sections.join('\n');
}

export function formatGovernanceEthicsMarkdown(state: DairyStuntingInstrumentsState): string {
  const verifiedCount = state.ethicsChecklist.filter((c) => c.completed).length;
  const lines = [
    'Stakeholder Roles & Governance Matrix:',
    '',
    '| Stakeholder | Core Responsibility | Focal Point | Coordination Cadence |',
    '| --- | --- | --- | --- |',
    ...state.stakeholders.map(
      (s) =>
        `| ${s.organization.trim() || '—'} | ${s.roleResponsibility.trim() || '—'} | ${s.focalPoint.trim() || 'TBD'} | ${s.coordinationCadence.trim() || '—'} |`
    ),
    '',
    `Ethics & SOP Compliance Checklist (${verifiedCount}/${state.ethicsChecklist.length} verified):`,
    ...state.ethicsChecklist.map(
      (c) =>
        `- [${c.completed ? 'x' : ' '}] ${c.label}: ${c.description}${
          c.verificationNote.trim() ? ` (Note: ${c.verificationNote.trim()})` : ''
        }`
    ),
  ];
  return lines.join('\n');
}
