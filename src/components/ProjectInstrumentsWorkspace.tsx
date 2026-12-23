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
  GenericInstrumentsState,
  InstrumentColumnDef,
  ProjectInstrumentConfig,
} from '../types/projectInstruments';
import { PaperSectionKey } from '../types/research';
import {
  computeGenericMetricValue,
  createEmptyGenericRow,
  formatGenericFieldLogsMarkdown,
  formatGenericGovernanceMarkdown,
  formatGenericLiteratureMarkdown,
  formatGenericProblemMarkdown,
} from '../utils/projectInstruments';

interface ProjectInstrumentsWorkspaceProps {
  projectSlug: string;
  config: ProjectInstrumentConfig;
  instruments: GenericInstrumentsState;
  onChange: (next: GenericInstrumentsState) => void;
  onPushToSection: (sectionKey: PaperSectionKey, content: string, mode?: 'append' | 'replace') => void;
}

type InstrumentTab = 'problem' | 'literature' | 'field_logs' | 'stakeholders';

export function ProjectInstrumentsWorkspace({
  projectSlug,
  config,
  instruments,
  onChange,
  onPushToSection,
}: ProjectInstrumentsWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<InstrumentTab>('problem');
  const [pushNotice, setPushNotice] = useState<string | null>(null);

  const computedMetrics = useMemo(
    () =>
      config.summaryMetrics.map((m) => ({
        label: m.label,
        value: computeGenericMetricValue(m, instruments),
      })),
    [config.summaryMetrics, instruments]
  );

  const verifiedEthicsCount = instruments.ethicsChecklist.filter((i) => i.completed).length;

  const showNotice = (msg: string) => {
    setPushNotice(msg);
    setTimeout(() => setPushNotice(null), 2600);
  };

  const updateProblem = (
    field: keyof GenericInstrumentsState['problemForm'],
    value: string
  ) => {
    onChange({
      ...instruments,
      problemForm: { ...instruments.problemForm, [field]: value },
      updatedAt: new Date().toISOString(),
    });
  };

  const updateRowValue = (
    bucket: 'literatureRows' | 'upstreamRows' | 'downstreamRows',
    rowId: string,
    key: string,
    value: string
  ) => {
    onChange({
      ...instruments,
      [bucket]: instruments[bucket].map((r) =>
        r.id === rowId ? { ...r, values: { ...r.values, [key]: value } } : r
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const removeRow = (
    bucket: 'literatureRows' | 'upstreamRows' | 'downstreamRows',
    rowId: string
  ) => {
    if (instruments[bucket].length <= 1) return;
    onChange({
      ...instruments,
      [bucket]: instruments[bucket].filter((r) => r.id !== rowId),
      updatedAt: new Date().toISOString(),
    });
  };

  const handlePushProblem = () => {
    const content = formatGenericProblemMarkdown(config, instruments);
    if (!content.trim()) {
      showNotice('Enter at least one problem or hypothesis field first.');
      return;
    }
    onPushToSection('introduction', content, 'append');
    showNotice('Inserted into Introduction (introduction).');
  };

  const handlePushLiterature = () => {
    const content = formatGenericLiteratureMarkdown(config, instruments);
    if (!content.trim()) {
      showNotice('Add at least one study row before inserting.');
      return;
    }
    onPushToSection('theoretical_framework', content, 'append');
    showNotice('Inserted comparison matrix into Theoretical Framework.');
  };

  const handlePushFieldLogs = () => {
    const content = formatGenericFieldLogsMarkdown(config, instruments);
    onPushToSection('results_and_analysis', content, 'append');
    showNotice('Field data summary inserted into results_and_analysis.');
  };

  const handlePushGovernance = () => {
    const content = formatGenericGovernanceMarkdown(instruments);
    onPushToSection('methodology_and_protocol', content, 'append');
    showNotice('Stakeholders & SOP checklist inserted into methodology_and_protocol.');
  };

  const renderCellInput = (
    bucket: 'literatureRows' | 'upstreamRows' | 'downstreamRows',
    rowId: string,
    col: InstrumentColumnDef,
    value: string
  ) => {
    const baseClass = `w-full text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#14532D] ${
      col.mono ? 'font-mono tabular-nums' : ''
    }`;

    if (col.type === 'select') {
      return (
        <select
          value={value}
          onChange={(e) => updateRowValue(bucket, rowId, col.key, e.target.value)}
          className={baseClass}
        >
          {(col.options ?? []).map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    }

    if (col.multiline) {
      return (
        <textarea
          value={value}
          onChange={(e) => updateRowValue(bucket, rowId, col.key, e.target.value)}
          rows={2}
          placeholder={col.placeholder}
          className={baseClass}
        />
      );
    }

    return (
      <input
        type={col.type}
        step={col.step}
        min={col.min}
        max={col.max}
        value={value}
        onChange={(e) => updateRowValue(bucket, rowId, col.key, e.target.value)}
        placeholder={col.placeholder}
        className={baseClass}
      />
    );
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
      {/* Sub-navigation tabs */}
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
          {/* Tab 1: Problem & Hypothesis */}
          {activeTab === 'problem' && (
            <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 lg:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
                <div>
                  <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-1">
                    Instrument 01
                  </p>
                  <h2 className="font-serif text-xl font-medium text-[#0F172A]">
                    Problem Formulation &amp; Research Hypotheses
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Define empirical gaps, core research questions, testable hypotheses, and sampling boundaries.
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
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Regional Research Gap
                  </label>
                  <textarea
                    value={instruments.problemForm.regionalResearchGap}
                    onChange={(e) => updateProblem('regionalResearchGap', e.target.value)}
                    rows={3}
                    placeholder={config.problemLabels.gapPlaceholder}
                    className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    Research Question(s)
                  </label>
                  <textarea
                    value={instruments.problemForm.researchQuestions}
                    onChange={(e) => updateProblem('researchQuestions', e.target.value)}
                    rows={3}
                    placeholder={config.problemLabels.questionPlaceholder}
                    className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    {config.problemLabels.hypothesisLabel}
                  </label>
                  <textarea
                    value={instruments.problemForm.interventionHypothesis}
                    onChange={(e) => updateProblem('interventionHypothesis', e.target.value)}
                    rows={3}
                    placeholder={config.problemLabels.hypothesisPlaceholder}
                    className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-[#F1F5F9]">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {config.problemLabels.sampleALabel}
                    </label>
                    <textarea
                      value={instruments.problemForm.sampleACriteria}
                      onChange={(e) => updateProblem('sampleACriteria', e.target.value)}
                      rows={3}
                      className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                      {config.problemLabels.sampleBLabel}
                    </label>
                    <textarea
                      value={instruments.problemForm.sampleBCriteria}
                      onChange={(e) => updateProblem('sampleBCriteria', e.target.value)}
                      rows={3}
                      className="w-full text-sm leading-relaxed bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Tab 2: Literature Matrix */}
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
                    Benchmark prior peer-reviewed studies and identify remaining field gaps.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...instruments,
                        literatureRows: [
                          ...instruments.literatureRows,
                          createEmptyGenericRow('lit', config.literatureColumns),
                        ],
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Study
                  </button>
                  <button
                    type="button"
                    onClick={handlePushLiterature}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg hover:bg-[#D1FAE5] cursor-pointer"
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
                      {config.literatureColumns.map((col) => (
                        <th key={col.key} className={`px-3 py-2.5 ${col.widthClass ?? ''}`}>
                          {col.label}
                        </th>
                      ))}
                      <th className="px-2 py-2.5 w-10" aria-label="Remove" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {instruments.literatureRows.map((row) => (
                      <tr key={row.id} className="align-top">
                        {config.literatureColumns.map((col) => (
                          <td key={col.key} className="p-2">
                            {renderCellInput('literatureRows', row.id, col, row.values[col.key] ?? '')}
                          </td>
                        ))}
                        <td className="p-2 text-center">
                          <button
                            type="button"
                            disabled={instruments.literatureRows.length <= 1}
                            onClick={() => removeRow('literatureRows', row.id)}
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

          {/* Tab 3: Field Data Logs */}
          {activeTab === 'field_logs' && (
            <div className="space-y-6">
              {/* Auto-computed live metrics strip */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
                {computedMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-[11px] uppercase tracking-wider text-[#64748B] truncate">
                      {m.label}
                    </p>
                    <p className="mt-1 font-mono text-xl font-medium text-[#14532D] tabular-nums">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Sub-form A */}
              <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-0.5">
                      {config.upstream.kicker}
                    </p>
                    <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                      {config.upstream.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...instruments,
                        upstreamRows: [
                          ...instruments.upstreamRows,
                          createEmptyGenericRow('up', config.upstream.columns),
                        ],
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {config.upstream.addLabel}
                  </button>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      <tr>
                        {config.upstream.columns.map((col) => (
                          <th key={col.key} className="px-3 py-2.5">
                            {col.label}
                          </th>
                        ))}
                        <th className="px-2 py-2.5 w-10" aria-label="Remove" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {instruments.upstreamRows.map((row) => (
                        <tr key={row.id}>
                          {config.upstream.columns.map((col) => (
                            <td key={col.key} className="p-2">
                              {renderCellInput('upstreamRows', row.id, col, row.values[col.key] ?? '')}
                            </td>
                          ))}
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              disabled={instruments.upstreamRows.length <= 1}
                              onClick={() => removeRow('upstreamRows', row.id)}
                              aria-label="Remove row"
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

              {/* Sub-form B */}
              <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-0.5">
                      {config.downstream.kicker}
                    </p>
                    <h3 className="font-serif text-lg font-medium text-[#0F172A]">
                      {config.downstream.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...instruments,
                        downstreamRows: [
                          ...instruments.downstreamRows,
                          createEmptyGenericRow('down', config.downstream.columns),
                        ],
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer self-start"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {config.downstream.addLabel}
                  </button>
                </div>

                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      <tr>
                        {config.downstream.columns.map((col) => (
                          <th key={col.key} className="px-3 py-2.5">
                            {col.label}
                          </th>
                        ))}
                        <th className="px-2 py-2.5 w-10" aria-label="Remove" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {instruments.downstreamRows.map((row) => (
                        <tr key={row.id}>
                          {config.downstream.columns.map((col) => (
                            <td key={col.key} className="p-2">
                              {renderCellInput('downstreamRows', row.id, col, row.values[col.key] ?? '')}
                            </td>
                          ))}
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              disabled={instruments.downstreamRows.length <= 1}
                              onClick={() => removeRow('downstreamRows', row.id)}
                              aria-label="Remove row"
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
                    Auto-saved locally to <span className="font-mono">{projectSlug}</span>.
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

          {/* Tab 4: Stakeholders & Ethics */}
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
                      Assign focal responsibilities and coordination cadences across partner institutions.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...instruments,
                          stakeholders: [
                            ...instruments.stakeholders,
                            {
                              id: `stk-${Date.now()}`,
                              organization: '',
                              roleResponsibility: '',
                              focalPoint: '',
                              coordinationCadence: 'Monthly',
                            },
                          ],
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
                                onChange({
                                  ...instruments,
                                  stakeholders: instruments.stakeholders.map((s) =>
                                    s.id === row.id ? { ...s, organization: e.target.value } : s
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
                              }
                              className="w-full text-xs font-medium bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2.5 py-2 focus:outline-none focus:border-[#14532D]"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.roleResponsibility}
                              onChange={(e) =>
                                onChange({
                                  ...instruments,
                                  stakeholders: instruments.stakeholders.map((s) =>
                                    s.id === row.id
                                      ? { ...s, roleResponsibility: e.target.value }
                                      : s
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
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
                                onChange({
                                  ...instruments,
                                  stakeholders: instruments.stakeholders.map((s) =>
                                    s.id === row.id ? { ...s, focalPoint: e.target.value } : s
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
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
                                onChange({
                                  ...instruments,
                                  stakeholders: instruments.stakeholders.map((s) =>
                                    s.id === row.id
                                      ? { ...s, coordinationCadence: e.target.value }
                                      : s
                                  ),
                                  updatedAt: new Date().toISOString(),
                                })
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
                    <div
                      key={item.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...instruments,
                            ethicsChecklist: instruments.ethicsChecklist.map((c) =>
                              c.id === item.id ? { ...c, completed: !c.completed } : c
                            ),
                            updatedAt: new Date().toISOString(),
                          })
                        }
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
                        onChange={(e) =>
                          onChange({
                            ...instruments,
                            ethicsChecklist: instruments.ethicsChecklist.map((c) =>
                              c.id === item.id ? { ...c, verificationNote: e.target.value } : c
                            ),
                            updatedAt: new Date().toISOString(),
                          })
                        }
                        placeholder="Doc ref / audit date..."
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
