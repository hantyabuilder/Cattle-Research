import {
  GenericInstrumentsState,
  GenericTableRow,
  InstrumentColumnDef,
  MetricAggregation,
  ProjectInstrumentConfig,
} from '../types/projectInstruments';

const STORAGE_PREFIX = 'riset_instruments:';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createEmptyGenericRow(
  prefix: string,
  columns: InstrumentColumnDef[]
): GenericTableRow {
  const values: Record<string, string> = {};
  for (const col of columns) {
    values[col.key] = col.type === 'select' && col.options?.length ? col.options[0] : '';
  }
  return { id: makeId(prefix), values };
}

export function createInitialGenericState(
  config: ProjectInstrumentConfig
): GenericInstrumentsState {
  return {
    problemForm: {
      regionalResearchGap: '',
      researchQuestions: '',
      interventionHypothesis: '',
      sampleACriteria: config.problemLabels.sampleADefault,
      sampleBCriteria: config.problemLabels.sampleBDefault,
    },
    literatureRows: [createEmptyGenericRow('lit', config.literatureColumns)],
    upstreamRows: [createEmptyGenericRow('up', config.upstream.columns)],
    downstreamRows: [createEmptyGenericRow('down', config.downstream.columns)],
    stakeholders: config.defaultStakeholders.map((s, idx) => ({
      id: `stk-${idx}`,
      organization: s.organization,
      roleResponsibility: s.roleResponsibility,
      focalPoint: '',
      coordinationCadence: s.coordinationCadence,
    })),
    ethicsChecklist: config.defaultEthics.map((e, idx) => ({
      id: `eth-${idx}`,
      label: e.label,
      description: e.description,
      completed: false,
      verificationNote: '',
    })),
    updatedAt: new Date().toISOString(),
  };
}

function getStorageKey(slug: string): string {
  const clean = slug.startsWith('/') ? slug : `/${slug}`;
  return `${STORAGE_PREFIX}${clean}`;
}

export function loadGenericInstruments(
  config: ProjectInstrumentConfig
): GenericInstrumentsState {
  try {
    const raw = window.localStorage.getItem(getStorageKey(config.slug));
    if (!raw) return createInitialGenericState(config);
    const parsed = JSON.parse(raw) as Partial<GenericInstrumentsState>;
    const defaults = createInitialGenericState(config);
    return {
      problemForm: { ...defaults.problemForm, ...(parsed.problemForm ?? {}) },
      literatureRows:
        Array.isArray(parsed.literatureRows) && parsed.literatureRows.length > 0
          ? parsed.literatureRows
          : defaults.literatureRows,
      upstreamRows:
        Array.isArray(parsed.upstreamRows) && parsed.upstreamRows.length > 0
          ? parsed.upstreamRows
          : defaults.upstreamRows,
      downstreamRows:
        Array.isArray(parsed.downstreamRows) && parsed.downstreamRows.length > 0
          ? parsed.downstreamRows
          : defaults.downstreamRows,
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
    return createInitialGenericState(config);
  }
}

export function saveGenericInstruments(
  slug: string,
  state: GenericInstrumentsState
): void {
  try {
    window.localStorage.setItem(getStorageKey(slug), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetGenericInstruments(
  config: ProjectInstrumentConfig
): GenericInstrumentsState {
  const fresh = createInitialGenericState(config);
  saveGenericInstruments(config.slug, fresh);
  return fresh;
}

function toNum(raw: string | undefined): number | null {
  if (!raw) return null;
  const cleaned = raw.trim().replace(',', '.');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function average(nums: number[]): number | null {
  if (nums.length === 0) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function computeGenericMetricValue(
  metric: MetricAggregation,
  state: GenericInstrumentsState
): string {
  const rows = metric.source === 'upstream' ? state.upstreamRows : state.downstreamRows;

  if (metric.kind === 'sum') {
    const nums = rows.map((r) => toNum(r.values[metric.key])).filter((n): n is number => n !== null);
    if (nums.length === 0) return '—';
    const val = nums.reduce((a, b) => a + b, 0);
    return `${val.toFixed(metric.digits ?? 0)}${metric.unit ? ` ${metric.unit}` : ''}`;
  }

  if (metric.kind === 'avg') {
    const nums = rows.map((r) => toNum(r.values[metric.key])).filter((n): n is number => n !== null);
    const val = average(nums);
    if (val === null) return '—';
    return `${val.toFixed(metric.digits ?? 2)}${metric.unit ? ` ${metric.unit}` : ''}`;
  }

  if (metric.kind === 'delta_pct') {
    const baseNums = rows
      .map((r) => toNum(r.values[metric.baseKey]))
      .filter((n): n is number => n !== null);
    const nextNums = rows
      .map((r) => toNum(r.values[metric.nextKey]))
      .filter((n): n is number => n !== null);
    const b = average(baseNums);
    const n = average(nextNums);
    if (b === null || b === 0 || n === null) return '—';
    const pct = ((n - b) / Math.abs(b)) * 100;
    return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
  }

  // mean_diff
  const diffs: number[] = [];
  for (const r of rows) {
    const b = toNum(r.values[metric.baseKey]);
    const n = toNum(r.values[metric.nextKey]);
    if (b !== null && n !== null) diffs.push(n - b);
  }
  const val = average(diffs);
  if (val === null) return '—';
  return `${val >= 0 ? '+' : ''}${val.toFixed(metric.digits ?? 2)}${
    metric.unit ? ` ${metric.unit}` : ''
  }`;
}

export function hasRowData(row: GenericTableRow, columns: InstrumentColumnDef[]): boolean {
  return columns.some((col) => {
    if (col.type === 'select') return false;
    return (row.values[col.key] ?? '').trim().length > 0;
  });
}

export function formatGenericProblemMarkdown(
  config: ProjectInstrumentConfig,
  state: GenericInstrumentsState
): string {
  const f = state.problemForm;
  const parts: string[] = [];
  if (f.regionalResearchGap.trim()) {
    parts.push(`Regional Research Gap:\n${f.regionalResearchGap.trim()}`);
  }
  if (f.researchQuestions.trim()) {
    parts.push(`Research Question(s):\n${f.researchQuestions.trim()}`);
  }
  if (f.interventionHypothesis.trim()) {
    parts.push(`${config.problemLabels.hypothesisLabel}:\n${f.interventionHypothesis.trim()}`);
  }
  if (f.sampleACriteria.trim() || f.sampleBCriteria.trim()) {
    parts.push(
      `Sampling Criteria:\n- ${config.problemLabels.sampleALabel}: ${
        f.sampleACriteria.trim() || '—'
      }\n- ${config.problemLabels.sampleBLabel}: ${f.sampleBCriteria.trim() || '—'}`
    );
  }
  return parts.join('\n\n');
}

function buildMarkdownTable(
  columns: InstrumentColumnDef[],
  rows: GenericTableRow[]
): string {
  const header = `| ${columns.map((c) => c.label).join(' | ')} |`;
  const sep = `| ${columns.map(() => '---').join(' | ')} |`;
  const body = rows.map(
    (r) => `| ${columns.map((c) => (r.values[c.key] ?? '').trim() || '—').join(' | ')} |`
  );
  return [header, sep, ...body].join('\n');
}

export function formatGenericLiteratureMarkdown(
  config: ProjectInstrumentConfig,
  state: GenericInstrumentsState
): string {
  const validRows = state.literatureRows.filter((r) => hasRowData(r, config.literatureColumns));
  if (validRows.length === 0) return '';
  return [
    'Literature Review Comparison Matrix:',
    '',
    buildMarkdownTable(config.literatureColumns, validRows),
  ].join('\n');
}

export function formatGenericFieldLogsMarkdown(
  config: ProjectInstrumentConfig,
  state: GenericInstrumentsState
): string {
  const upRows = state.upstreamRows.filter((r) => hasRowData(r, config.upstream.columns));
  const downRows = state.downstreamRows.filter((r) => hasRowData(r, config.downstream.columns));

  const lines: string[] = [
    'Empirical Field Data Summary (Auto-generated from Research Instruments):',
    '',
    'Key Aggregate Metrics:',
    ...config.summaryMetrics.map(
      (m) => `- ${m.label}: ${computeGenericMetricValue(m, state)}`
    ),
    '',
    `1. ${config.upstream.title} (${upRows.length} record${upRows.length === 1 ? '' : 's'}):`,
  ];

  if (upRows.length > 0) {
    lines.push('', buildMarkdownTable(config.upstream.columns, upRows));
  } else {
    lines.push('_No upstream records entered yet._');
  }

  lines.push(
    '',
    `2. ${config.downstream.title} (${downRows.length} record${downRows.length === 1 ? '' : 's'}):`
  );

  if (downRows.length > 0) {
    lines.push('', buildMarkdownTable(config.downstream.columns, downRows));
  } else {
    lines.push('_No downstream records entered yet._');
  }

  return lines.join('\n');
}

export function formatGenericGovernanceMarkdown(state: GenericInstrumentsState): string {
  const verified = state.ethicsChecklist.filter((c) => c.completed).length;
  const lines = [
    'Stakeholder Roles & Governance Matrix:',
    '',
    '| Stakeholder | Role & Responsibility | Focal Point | Cadence |',
    '| --- | --- | --- | --- |',
    ...state.stakeholders.map(
      (s) =>
        `| ${s.organization.trim() || '—'} | ${s.roleResponsibility.trim() || '—'} | ${
          s.focalPoint.trim() || 'TBD'
        } | ${s.coordinationCadence.trim() || '—'} |`
    ),
    '',
    `Ethics & SOP Compliance Checklist (${verified}/${state.ethicsChecklist.length} verified):`,
    ...state.ethicsChecklist.map(
      (c) =>
        `- [${c.completed ? 'x' : ' '}] ${c.label}: ${c.description}${
          c.verificationNote.trim() ? ` (Note: ${c.verificationNote.trim()})` : ''
        }`
    ),
  ];
  return lines.join('\n');
}
