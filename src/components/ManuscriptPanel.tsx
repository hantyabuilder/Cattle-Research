import { useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileCode2,
  FileJson,
  FileText,
  PanelRightClose,
  Printer,
  Upload,
} from 'lucide-react';
import { PAPER_SECTION_META } from '../data/agents';
import {
  PaperSectionKey,
  ProjectStorageState,
  ResearchProject,
} from '../types/research';
import {
  countFilledSections,
  countManuscriptWords,
  formatManuscriptHtmlDocument,
  formatManuscriptMarkdown,
  formatProjectBackupJson,
  parseProjectBackupJson,
} from '../utils/storage';

interface ManuscriptPanelProps {
  project: ResearchProject;
  state: ProjectStorageState;
  recentlyUpdated: PaperSectionKey[];
  onChangeSection: (key: PaperSectionKey, value: string) => void;
  onImportState: (nextState: ProjectStorageState) => void;
  onCollapse?: () => void;
}

export function ManuscriptPanel({
  project,
  state,
  recentlyUpdated,
  onChangeSection,
  onImportState,
  onCollapse,
}: ManuscriptPanelProps) {
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [expanded, setExpanded] = useState<Record<PaperSectionKey, boolean>>({
    abstract: true,
    introduction: true,
    theoretical_framework: false,
    methodology_and_protocol: true,
    results_and_analysis: false,
    conclusion: false,
    references: false,
  });
  const [copied, setCopied] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const sections = state.paperSections;
  const filledCount = countFilledSections(sections);
  const wordCount = countManuscriptWords(sections);
  const progressPercent = Math.round((filledCount / PAPER_SECTION_META.length) * 100);

  const toggleSection = (key: PaperSectionKey) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExpandAll = () => {
    const allOpen = PAPER_SECTION_META.every((m) => expanded[m.key]);
    const next = {} as Record<PaperSectionKey, boolean>;
    for (const m of PAPER_SECTION_META) {
      next[m.key] = !allOpen;
    }
    setExpanded(next);
  };

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const handleExportMarkdown = () => {
    triggerDownload(
      formatManuscriptMarkdown(project, sections),
      `${project.id}-manuscript.md`,
      'text/markdown;charset=utf-8'
    );
  };

  const handleExportHtml = () => {
    triggerDownload(
      formatManuscriptHtmlDocument(project, sections, false),
      `${project.id}-manuscript.html`,
      'text/html;charset=utf-8'
    );
  };

  const handleExportWord = () => {
    triggerDownload(
      formatManuscriptHtmlDocument(project, sections, true),
      `${project.id}-manuscript.doc`,
      'application/msword;charset=utf-8'
    );
  };

  const handleExportJson = () => {
    triggerDownload(
      formatProjectBackupJson(project, state),
      `${project.id}-backup.json`,
      'application/json;charset=utf-8'
    );
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(formatManuscriptMarkdown(project, sections));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handlePrint = () => {
    setViewMode('preview');
    setShowExportMenu(false);
    setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const restored = parseProjectBackupJson(text, project);
      onImportState(restored);
      setImportFeedback('Backup restored successfully.');
      setTimeout(() => setImportFeedback(null), 2600);
    } catch {
      setImportFeedback('Invalid JSON backup file.');
      setTimeout(() => setImportFeedback(null), 3200);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
      setShowExportMenu(false);
    }
  };

  return (
    <aside
      className="print-only-full h-full flex flex-col bg-[#F8FAFC] border-l border-[#E2E8F0] min-w-0"
      aria-label="Automated Manuscript Drafting Engine"
    >
      {/* Header */}
      <div className="no-print px-5 pt-4 pb-3.5 border-b border-[#E2E8F0] bg-white shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-serif text-base font-medium text-[#0F172A] truncate">
              Manuscript Workspace
            </h2>
            <p className="text-xs text-[#64748B] tabular-nums mt-0.5">
              {filledCount}/7 sections drafted · {wordCount.toLocaleString('en-US')} words
            </p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Edit / Serif Preview Toggle */}
            <div className="flex items-center bg-[#F1F5F9] p-0.5 rounded-md">
              <button
                type="button"
                onClick={() => setViewMode('edit')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'edit' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B]'
                }`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'preview' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B]'
                }`}
              >
                Preview
              </button>
            </div>

            {onCollapse && (
              <button
                type="button"
                onClick={onCollapse}
                title="Expand chat to full screen"
                aria-label="Hide manuscript panel"
                className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Hairline completion progress bar */}
        <div className="mt-3 h-1 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#14532D] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Actions row */}
        <div className="mt-3 flex items-center justify-between gap-2 relative">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              .md
            </button>
            <button
              type="button"
              onClick={() => setShowExportMenu((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-md hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Export More
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {viewMode === 'edit' && (
            <button
              type="button"
              onClick={handleExpandAll}
              className="text-[11px] font-medium text-[#64748B] hover:text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {PAPER_SECTION_META.every((m) => expanded[m.key]) ? 'Collapse' : 'Expand All'}
            </button>
          )}

          {/* Dropdown export menu */}
          {showExportMenu && (
            <div className="absolute left-0 top-10 z-30 w-56 bg-white border border-[#E2E8F0] rounded-lg shadow-lg py-1.5 text-xs">
              <button
                type="button"
                onClick={handleExportHtml}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5 text-[#14532D]" />
                Print-Ready HTML (.html)
              </button>
              <button
                type="button"
                onClick={handleExportWord}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#14532D]" />
                Word Document (.doc)
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#475569]" />
                Print / Save as PDF
              </button>
              <div className="my-1 border-t border-[#E2E8F0]" />
              <button
                type="button"
                onClick={handleExportJson}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <FileJson className="w-3.5 h-3.5 text-[#14532D]" />
                Export Backup (.json)
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#475569]" />
                Restore Backup (.json)
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleImportFile(e)}
            className="hidden"
          />
        </div>

        {importFeedback && (
          <p className="mt-2 text-xs text-[#14532D] font-medium">{importFeedback}</p>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto studio-scroll">
        {viewMode === 'preview' ? (
          <article className="px-7 py-8 bg-white min-h-full font-serif">
            <header className="pb-5 mb-6 border-b border-[#E2E8F0]">
              <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#14532D] mb-2">
                {project.groupName}
              </p>
              <h1 className="text-xl leading-snug font-medium text-[#0F172A]">
                {project.title}
              </h1>
              <p className="font-sans text-xs text-[#64748B] mt-2 font-mono">{project.slug}</p>
            </header>

            <div className="space-y-6">
              {PAPER_SECTION_META.map((meta) => {
                const raw = (sections[meta.key] ?? '').trim();
                return (
                  <section key={meta.key}>
                    <h2 className="text-base font-medium text-[#14532D] pb-1.5 mb-2.5 border-b border-[#F1F5F9]">
                      <span className="font-mono text-xs text-[#64748B] mr-2">
                        {meta.order}.
                      </span>
                      {meta.title}
                    </h2>
                    {raw ? (
                      <div className="text-[14.5px] leading-[1.8] text-[#1E293B] whitespace-pre-wrap">
                        {raw}
                      </div>
                    ) : (
                      <p className="font-sans text-xs italic text-[#94A3B8]">
                        Not yet drafted. Invoke {meta.ownerLabel} in the chat workspace to populate this section.
                      </p>
                    )}
                  </section>
                );
              })}
            </div>
          </article>
        ) : (
          <div className="divide-y divide-[#E2E8F0] px-5 py-2">
            {PAPER_SECTION_META.map((meta) => {
              const content = sections[meta.key] ?? '';
              const isFilled = content.trim().length > 0;
              const isOpen = expanded[meta.key];
              const wasJustUpdated = recentlyUpdated.includes(meta.key);

              return (
                <section
                  key={meta.key}
                  className={`py-3.5 transition-colors ${
                    wasJustUpdated ? 'bg-[#ECFDF5] -mx-3 px-3 rounded-lg' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(meta.key)}
                    className="no-print w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] text-[#64748B] tabular-nums shrink-0">
                        {meta.order}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0F172A] group-hover:text-[#14532D] transition-colors truncate">
                          {meta.title}
                        </p>
                        <p className="text-[11px] text-[#64748B] truncate">
                          <span className="font-mono">{meta.englishKey}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>
                            {wasJustUpdated
                              ? 'Updated just now'
                              : isFilled
                              ? `${content.trim().split(/\s+/).length} words`
                              : 'Empty'}
                          </span>
                        </p>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-2.5">
                      <textarea
                        value={content}
                        onChange={(e) => onChangeSection(meta.key, e.target.value)}
                        placeholder={`${meta.hint} (${meta.ownerLabel})`}
                        rows={isFilled ? Math.min(12, Math.max(4, Math.ceil(content.length / 78))) : 3}
                        aria-label={meta.title}
                        className="no-print w-full resize-y text-[13.5px] leading-relaxed font-serif bg-white border border-[#CBD5E1] rounded-lg px-3.5 py-2.5 text-[#0F172A] placeholder:font-sans placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#14532D]/15 focus:border-[#14532D]"
                      />
                      <p className="no-print mt-1 text-[10px] text-[#64748B]">
                        Auto-saved to <span className="font-mono">{project.slug}</span> · Lead: {meta.ownerLabel}
                      </p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
