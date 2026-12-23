import { useMemo, useState } from 'react';
import {
  ArrowRightToLine,
  Check,
  CheckSquare,
  Plus,
  Square,
  Trash2,
} from 'lucide-react';
import {
  DairyStuntingInstrumentsState,
  DownstreamNutritionRow,
  LiteratureMatrixRow,
  StakeholderRow,
  UpstreamDairyRow,
} from '../types/dairyInstruments';
import { PaperSectionKey } from '../types/research';
import {
  computeFieldLogStats,
  createEmptyDownstreamRow,
  createEmptyLiteratureRow,
  createEmptyStakeholderRow,
  createEmptyUpstreamRow,
  formatFieldDataResultsSummary,
  formatGovernanceEthicsMarkdown,
  formatLiteratureMatrixMarkdown,
  formatProblemToIntroduction,
} from '../utils/dairyInstruments';

interface DairyStuntingInstrumentsProps {
  instruments: DairyStuntingInstrumentsState;
  onChange: (next: DairyStuntingInstrumentsState) => void;
  onPushToSection: (sectionKey: PaperSectionKey, content: string, mode?: 'append' | 'replace') => void;
}

type InstrumentTab = 'problem' | 'literature' | 'field_logs' | 'stakeholders';

const AGE_GROUPS: DownstreamNutritionRow['ageGroup'][] = [
  '6–11 mo',
  '12–23 mo',
  '24–35 mo',
  '36–59 mo',
];

export function DairyStuntingInstruments({
  instruments,
  onChange,
  onPushToSection,
}: DairyStuntingInstrumentsProps) {
  const [activeTab, setActiveTab] = useState<InstrumentTab>('problem');
  const [pushNotice, setPushNotice] = useState<string | null>(null);

  const stats = useMemo(() => computeFieldLogStats(instruments), [instruments]);
  const verifiedEthicsCount = instruments.ethicsChecklist.filter((i) => i.completed).length;

  const showNotice = (msg: string) => {
    setPushNotice(msg);
    setTimeout(() => setPushNotice(null), 2600);
  };

  const updateProblem = (
    field: keyof DairyStuntingInstrumentsState['problemForm'],
    value: string
  ) => {
    onChange({
      ...instruments,
      problemForm: { ...instruments.problemForm, [field]: value },
      updatedAt: new Date().toISOString(),
    });
  };

  const updateLiteratureRow = (id: string, field: keyof LiteratureMatrixRow, value: string) => {
    onChange({
      ...instruments,
      literatureMatrix: instruments.literatureMatrix.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const updateUpstreamRow = (id: string, field: keyof UpstreamDairyRow, value: string) => {
    onChange({
      ...instruments,
      upstreamLogs: instruments.upstreamLogs.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const updateDownstreamRow = <K extends keyof DownstreamNutritionRow>(
    id: string,
    field: K,
    value: DownstreamNutritionRow[K]
  ) => {
    onChange({
      ...instruments,
      downstreamLogs: instruments.downstreamLogs.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const updateStakeholderRow = (id: string, field: keyof StakeholderRow, value: string) => {
    onChange({
      ...instruments,
      stakeholders: instruments.stakeholders.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const toggleEthicsItem = (id: string) => {
    onChange({
      ...instruments,
      ethicsChecklist: instruments.ethicsChecklist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const updateEthicsNote = (id: string, value: string) => {
    onChange({
      ...instruments,
      ethicsChecklist: instruments.ethicsChecklist.map((item) =>
        item.id === id ? { ...item, verificationNote: value } : item
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const handlePushProblem = () => {
    const content = formatProblemToIntroduction(instruments);
    if (!content.trim()) {
      showNotice('Please enter at least one field before inserting.');
      return;
    }
    onPushToSection('introduction', content, 'append');
    showNotice('Inserted into Introduction (introduction).');
  };

  const handlePushLiterature = () => {
    const content = formatLiteratureMatrixMarkdown(instruments);
    if (!content.trim()) {
      showNotice('Add at least one study row before inserting.');
      return;
    }
    onPushToSection('theoretical_framework', content, 'append');
    showNotice('Inserted matrix into Theoretical Framework (theoretical_framework).');
  };

  const handlePushFieldLogs = () => {
    const content = formatFieldDataResultsSummary(instruments);
    onPushToSection('results_and_analysis', content, 'append');
    showNotice('Field data summary inserted into results_and_analysis.');
  };

  const handlePushGovernance = () => {
    const content = formatGovernanceEthicsMarkdown(instruments);
    onPushToSection('methodology_and_protocol', content, 'append');
    showNotice('Stakeholders & SOP checklist inserted into methodology_and_protocol.');
  };

  const formatMetric = (n: number | null, digits = 2, suffix = '') =>
    n === null ? '—' : `${n.toFixed(digits)}${suffix}`;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
      {/* Sub-navigation tabs for the 4 custom instruments */}
      <div className="px-5 lg:px-8 pt-3.5 pb-3 border-b border-[#E2E8F0] bg-white shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div
            className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Research instrument forms"
          >
            {[
              { id: 'problem' as const, label: '1. Problem & Hypothesis' },
              { id: 'literature' as const, label: '2. Literature Matrix' },
              { id: 'field_logs' as const, label: '3. Field Data Logs' },
              { id: 'stakeholders' as const, label: '4. Stakeholders & Ethics' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handlePushFieldLogs}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowRightToLine className="w-3.5 h-3.5" />
            Sync Field Summary to Results
          </button>
        </div>

        {pushNotice && (
          <div className="max-w-5xl mx-auto mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#14532D]">
            <Check className="w-3.5 h-3.5" />
            {pushNotice}
          </div>
        )}
      </div>

      {/* Scrollable Active Form */}
      <div className="flex-1 overflow-y-auto studio-scroll px-5 lg:px-8 py-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Form 1: Problem Formulation & Hypotheses */}
          {activeTab === 'problem' && (
            <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 lg:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
                <div>
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-1">
                    Instrument 01
                  </p>
                  <h2 className="font-serif text-xl font-medium text-[#0F172A]">
                    Problem Formulation &amp; Intervention Hypotheses
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Define regional research gaps, core inquiry, dairy–stunting hypotheses, and sampling boundaries.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handlePushProblem}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg hover:bg-[#D1FAE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowRightToLine className="w-3.5 h-3.5" />
                  Insert into Introduction
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="regional-gap"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Regional Research Gap
                  </label>
                  <textarea
                    id="regional-gap"
                    value={instruments.problemForm.regionalResearchGap}
                    onChange={(e) => updateProblem('regionalResearchGap', e.target.value)}
                    rows={3}
                    placeholder="Summarize local evidence gaps (e.g., low farm-gate milk supply, high post-harvest spoilage, persistent rural stunting despite national supplementation)..."
                    className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="research-questions"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Research Question(s)
                  </label>
                  <textarea
                    id="research-questions"
                    value={instruments.problemForm.researchQuestions}
                    onChange={(e) => updateProblem('researchQuestions', e.target.value)}
                    rows={3}
                    placeholder="e.g., How significantly does a +2 L/cow/day increase in smallholder fresh milk production coupled with cooperative chilling reduce stunting (HAZ) over 24 months?"
                    className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="intervention-hypothesis"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    Dairy–Stunting Intervention Hypothesis
                  </label>
                  <textarea
                    id="intervention-hypothesis"
                    value={instruments.problemForm.interventionHypothesis}
                    onChange={(e) => updateProblem('interventionHypothesis', e.target.value)}
                    rows={3}
                    placeholder="State your testable hypothesis linking upstream dairy yield, spoilage reduction, child daily milk intake (mL/day), and endline HAZ scores..."
                    className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-[#F1F5F9]">
                  <div>
                    <label
                      htmlFor="farmer-criteria"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Sample Criteria — Smallholder Farmers (1–5 Cows)
                    </label>
                    <textarea
                      id="farmer-criteria"
                      value={instruments.problemForm.farmerSampleCriteria}
                      onChange={(e) => updateProblem('farmerSampleCriteria', e.target.value)}
                      rows={3}
                      className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="child-criteria"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      Sample Criteria — Child Cohort (6–59 Months)
                    </label>
                    <textarea
                      id="child-criteria"
                      value={instruments.problemForm.childCohortCriteria}
                      onChange={(e) => updateProblem('childCohortCriteria', e.target.value)}
                      rows={3}
                      className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Form 2: Literature Review Matrix */}
          {activeTab === 'literature' && (
            <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 lg:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
                <div>
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-1">
                    Instrument 02
                  </p>
                  <h2 className="font-serif text-xl font-medium text-[#0F172A]">
                    Literature Review Comparison Matrix
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Compare prior dairy-nutrition studies by region, intervention model, HAZ/WAZ outcomes, and remaining evidence gaps.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...instruments,
                        literatureMatrix: [
                          ...instruments.literatureMatrix,
                          createEmptyLiteratureRow(),
                        ],
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Study
                  </button>
                  <button
                    type="button"
                    onClick={handlePushLiterature}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg hover:bg-[#D1FAE5] transition-colors cursor-pointer"
                  >
                    <ArrowRightToLine className="w-3.5 h-3.5" />
                    Insert to Framework
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                    <tr>
                      <th className="px-3 py-2.5 w-[17%]">Author / Year</th>
                      <th className="px-3 py-2.5 w-[15%]">Region</th>
                      <th className="px-3 py-2.5 w-[22%]">Dairy Intervention Type</th>
                      <th className="px-3 py-2.5 w-[22%]">Child HAZ / WAZ Impact</th>
                      <th className="px-3 py-2.5 w-[20%]">Study Gap</th>
                      <th className="px-2 py-2.5 w-[4%]" aria-label="Actions" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {instruments.literatureMatrix.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.authorYear}
                            onChange={(e) => updateLiteratureRow(row.id, 'authorYear', e.target.value)}
                            placeholder="e.g., Hoddinott et al., 2015"
                            className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={row.region}
                            onChange={(e) => updateLiteratureRow(row.id, 'region', e.target.value)}
                            placeholder="e.g., Rural Ethiopia"
                            className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                          />
                        </td>
                        <td className="p-2">
                          <textarea
                            value={row.interventionType}
                            onChange={(e) =>
                              updateLiteratureRow(row.id, 'interventionType', e.target.value)
                            }
                            rows={2}
                            placeholder="Cow ownership, fresh milk voucher..."
                            className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                          />
                        </td>
                        <td className="p-2">
                          <textarea
                            value={row.hazWazImpact}
                            onChange={(e) =>
                              updateLiteratureRow(row.id, 'hazWazImpact', e.target.value)
                            }
                            rows={2}
                            placeholder="e.g., +0.52 SD HAZ (p < 0.05)"
                            className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                          />
                        </td>
                        <td className="p-2">
                          <textarea
                            value={row.studyGap}
                            onChange={(e) => updateLiteratureRow(row.id, 'studyGap', e.target.value)}
                            rows={2}
                            placeholder="No cold-chain / spoilage data..."
                            className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            disabled={instruments.literatureMatrix.length <= 1}
                            onClick={() =>
                              onChange({
                                ...instruments,
                                literatureMatrix: instruments.literatureMatrix.filter(
                                  (item) => item.id !== row.id
                                ),
                                updatedAt: new Date().toISOString(),
                              })
                            }
                            aria-label="Remove study row"
                            className="p-1.5 text-[#94A3B8] hover:text-red-700 disabled:opacity-30 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Form 3: Field Data Logs (Upstream & Downstream) */}
          {activeTab === 'field_logs' && (
            <div className="space-y-6">
              {/* Live aggregate summary strip */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">Lactating Herd</p>
                  <p className="mt-1 font-mono text-xl font-medium text-[#0F172A] tabular-nums">
                    {stats.totalCows}{' '}
                    <span className="text-xs font-sans text-[#64748B]">cows</span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">Yield Gain</p>
                  <p className="mt-1 font-mono text-xl font-medium text-[#14532D] tabular-nums">
                    {stats.yieldDeltaPct === null
                      ? '—'
                      : `${stats.yieldDeltaPct >= 0 ? '+' : ''}${stats.yieldDeltaPct.toFixed(1)}%`}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">Avg Spoilage</p>
                  <p className="mt-1 font-mono text-xl font-medium text-[#0F172A] tabular-nums">
                    {formatMetric(stats.avgSpoilage, 1, '%')}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#64748B]">Mean Δ HAZ</p>
                  <p className="mt-1 font-mono text-xl font-medium text-[#14532D] tabular-nums">
                    {stats.meanHazDelta === null
                      ? '—'
                      : `${stats.meanHazDelta >= 0 ? '+' : ''}${stats.meanHazDelta.toFixed(2)}`}
                  </p>
                </div>
              </div>

              {/* Sub-form A: Upstream (Milk Production) */}
              <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-0.5">
                      Sub-form A · Upstream
                    </p>
                    <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                      Dairy Production &amp; Spoilage Log
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...instruments,
                        upstreamLogs: [...instruments.upstreamLogs, createEmptyUpstreamRow()],
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Village Row
                  </button>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      <tr>
                        <th className="px-3 py-2.5">Village / Group ID</th>
                        <th className="px-3 py-2.5">Lactating Cows</th>
                        <th className="px-3 py-2.5">Baseline (L/day)</th>
                        <th className="px-3 py-2.5">Intervention (L/day)</th>
                        <th className="px-3 py-2.5">Spoilage (%)</th>
                        <th className="px-2 py-2.5 w-10" aria-label="Remove" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {instruments.upstreamLogs.map((row) => (
                        <tr key={row.id}>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.villageGroupId}
                              onChange={(e) =>
                                updateUpstreamRow(row.id, 'villageGroupId', e.target.value)
                              }
                              placeholder="e.g., VLG-01 / Group A"
                              className="w-full text-xs font-mono bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              min="0"
                              value={row.lactatingCows}
                              onChange={(e) =>
                                updateUpstreamRow(row.id, 'lactatingCows', e.target.value)
                              }
                              placeholder="0"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              step="0.1"
                              min="0"
                              value={row.baselineYieldLiters}
                              onChange={(e) =>
                                updateUpstreamRow(row.id, 'baselineYieldLiters', e.target.value)
                              }
                              placeholder="0.0"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              step="0.1"
                              min="0"
                              value={row.interventionYieldLiters}
                              onChange={(e) =>
                                updateUpstreamRow(row.id, 'interventionYieldLiters', e.target.value)
                              }
                              placeholder="0.0"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              step="0.1"
                              min="0"
                              max="100"
                              value={row.spoilagePercent}
                              onChange={(e) =>
                                updateUpstreamRow(row.id, 'spoilagePercent', e.target.value)
                              }
                              placeholder="0.0"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              disabled={instruments.upstreamLogs.length <= 1}
                              onClick={() =>
                                onChange({
                                  ...instruments,
                                  upstreamLogs: instruments.upstreamLogs.filter(
                                    (item) => item.id !== row.id
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
                              }
                              aria-label="Remove upstream row"
                              className="p-1.5 text-[#94A3B8] hover:text-red-700 disabled:opacity-30 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Sub-form B: Downstream (Nutrition & Anthropometry) */}
              <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-0.5">
                      Sub-form B · Downstream
                    </p>
                    <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                      Child Nutrition &amp; Anthropometry Log
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...instruments,
                        downstreamLogs: [
                          ...instruments.downstreamLogs,
                          createEmptyDownstreamRow(),
                        ],
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Cohort Row
                  </button>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      <tr>
                        <th className="px-3 py-2.5">Cohort / Health Post ID</th>
                        <th className="px-3 py-2.5">Age Group</th>
                        <th className="px-3 py-2.5">Milk Intake (mL/day)</th>
                        <th className="px-3 py-2.5">Baseline HAZ</th>
                        <th className="px-3 py-2.5">Endline HAZ</th>
                        <th className="px-2 py-2.5 w-10" aria-label="Remove" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {instruments.downstreamLogs.map((row) => (
                        <tr key={row.id}>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.cohortPostId}
                              onChange={(e) =>
                                updateDownstreamRow(row.id, 'cohortPostId', e.target.value)
                              }
                              placeholder="e.g., POS-01 / Melati"
                              className="w-full text-xs font-mono bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <select
                              value={row.ageGroup}
                              onChange={(e) =>
                                updateDownstreamRow(
                                  row.id,
                                  'ageGroup',
                                  e.target.value as DownstreamNutritionRow['ageGroup']
                                )
                              }
                              className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2 py-2 focus:outline-none focus:border-[#14532D]"
                            >
                              {AGE_GROUPS.map((g) => (
                                <option key={g} value={g}>
                                  {g}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              min="0"
                              value={row.milkIntakeMl}
                              onChange={(e) =>
                                updateDownstreamRow(row.id, 'milkIntakeMl', e.target.value)
                              }
                              placeholder="200"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              step="0.01"
                              value={row.baselineHaz}
                              onChange={(e) =>
                                updateDownstreamRow(row.id, 'baselineHaz', e.target.value)
                              }
                              placeholder="-2.15"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              step="0.01"
                              value={row.endlineHaz}
                              onChange={(e) =>
                                updateDownstreamRow(row.id, 'endlineHaz', e.target.value)
                              }
                              placeholder="-1.65"
                              className="w-full text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              disabled={instruments.downstreamLogs.length <= 1}
                              onClick={() =>
                                onChange({
                                  ...instruments,
                                  downstreamLogs: instruments.downstreamLogs.filter(
                                    (item) => item.id !== row.id
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
                              }
                              aria-label="Remove downstream row"
                              className="p-1.5 text-[#94A3B8] hover:text-red-700 disabled:opacity-30 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#64748B]">
                    All field logs auto-save locally to <span className="font-mono">/scaling-smallholder-dairy-stunting.html</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handlePushFieldLogs}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowRightToLine className="w-3.5 h-3.5" />
                    Insert Field Summary into results_and_analysis
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* Form 4: Stakeholders & Ethics Protocol */}
          {activeTab === 'stakeholders' && (
            <div className="space-y-6">
              <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-0.5">
                      Instrument 04 · Governance
                    </p>
                    <h2 className="font-serif text-lg font-medium text-[#0F172A]">
                      Stakeholder Roles Matrix
                    </h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Document responsibilities across Dairy Cooperative, Health Post/Clinic, Extension Officers, and Village Government.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...instruments,
                          stakeholders: [...instruments.stakeholders, createEmptyStakeholderRow()],
                          updatedAt: new Date().toISOString(),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Role
                    </button>
                    <button
                      type="button"
                      onClick={handlePushGovernance}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg hover:bg-[#D1FAE5] cursor-pointer"
                    >
                      <ArrowRightToLine className="w-3.5 h-3.5" />
                      Insert to Methodology
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      <tr>
                        <th className="px-3 py-2.5 w-[26%]">Stakeholder</th>
                        <th className="px-3 py-2.5 w-[40%]">Role &amp; Responsibility</th>
                        <th className="px-3 py-2.5 w-[18%]">Focal Point</th>
                        <th className="px-3 py-2.5 w-[12%]">Cadence</th>
                        <th className="px-2 py-2.5 w-10" aria-label="Remove" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {instruments.stakeholders.map((row) => (
                        <tr key={row.id} className="align-top">
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.organization}
                              onChange={(e) =>
                                updateStakeholderRow(row.id, 'organization', e.target.value)
                              }
                              className="w-full text-xs font-medium bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.roleResponsibility}
                              onChange={(e) =>
                                updateStakeholderRow(row.id, 'roleResponsibility', e.target.value)
                              }
                              rows={2}
                              className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.focalPoint}
                              onChange={(e) =>
                                updateStakeholderRow(row.id, 'focalPoint', e.target.value)
                              }
                              placeholder="Name / Unit"
                              className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.coordinationCadence}
                              onChange={(e) =>
                                updateStakeholderRow(row.id, 'coordinationCadence', e.target.value)
                              }
                              className="w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              disabled={instruments.stakeholders.length <= 1}
                              onClick={() =>
                                onChange({
                                  ...instruments,
                                  stakeholders: instruments.stakeholders.filter(
                                    (s) => s.id !== row.id
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
                              }
                              aria-label="Remove stakeholder row"
                              className="p-1.5 text-[#94A3B8] hover:text-red-700 disabled:opacity-30 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                <div className="flex items-baseline justify-between pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-0.5">
                      Ethics &amp; Safety Protocol
                    </p>
                    <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                      SOP Compliance Checklist
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-[#14532D] tabular-nums">
                    {verifiedEthicsCount}/{instruments.ethicsChecklist.length} verified
                  </p>
                </div>

                <div className="divide-y divide-[#F1F5F9]">
                  {instruments.ethicsChecklist.map((item) => (
                    <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                      <button
                        type="button"
                        onClick={() => toggleEthicsItem(item.id)}
                        className="flex items-start gap-3 text-left cursor-pointer group"
                      >
                        {item.completed ? (
                          <CheckSquare className="w-4 h-4 text-[#14532D] mt-0.5 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-[#94A3B8] group-hover:text-[#14532D] mt-0.5 shrink-0" />
                        )}
                        <div>
                          <p
                            className={`text-sm font-medium ${
                              item.completed ? 'text-[#14532D]' : 'text-[#0F172A]'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">{item.description}</p>
                        </div>
                      </button>

                      <input
                        type="text"
                        value={item.verificationNote}
                        onChange={(e) => updateEthicsNote(item.id, e.target.value)}
                        placeholder="Doc ref / calibration date..."
                        aria-label={`Verification note for ${item.label}`}
                        className="w-full sm:w-56 shrink-0 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-1.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#14532D]"
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
