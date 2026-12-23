import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  ClipboardList,
  MessageSquare,
  PanelRightOpen,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  AGENT_BY_ID,
  GROUP1_AGENTS,
  detectMentionedAgent,
  getSectionTitle,
} from '../data/agents';
import { PILLAR_BY_ID } from '../data/group1Projects';
import {
  AgentId,
  ChatMessage,
  PaperSectionKey,
  PaperSections,
  ProjectStorageState,
  ResearchApiResponse,
  ResearchProject,
  TargetAgentSelection,
} from '../types/research';
import {
  clearProjectState,
  countFilledSections,
  loadProjectState,
  saveProjectState,
} from '../utils/storage';
import { DairyStuntingInstrumentsState } from '../types/dairyInstruments';
import {
  DAIRY_STUNTING_SLUG,
  loadDairyInstruments,
  resetDairyInstruments,
  saveDairyInstruments,
} from '../utils/dairyInstruments';
import { DairyStuntingInstruments } from './DairyStuntingInstruments';
import { GenericInstrumentsState } from '../types/projectInstruments';
import { getInstrumentConfigForSlug } from '../data/projectInstrumentConfigs';
import {
  loadGenericInstruments,
  resetGenericInstruments,
  saveGenericInstruments,
} from '../utils/projectInstruments';
import { ProjectInstrumentsWorkspace } from './ProjectInstrumentsWorkspace';
import { ManuscriptPanel } from './ManuscriptPanel';

interface ResearchStudioProps {
  project: ResearchProject;
}

export function ResearchStudio({ project }: ResearchStudioProps) {
  const [state, setState] = useState<ProjectStorageState>(() => loadProjectState(project));
  const [inputValue, setInputValue] = useState('');
  const [targetAgent, setTargetAgent] = useState<TargetAgentSelection>('auto');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [recentlyUpdated, setRecentlyUpdated] = useState<PaperSectionKey[]>([]);
  const [showManuscriptDesktop, setShowManuscriptDesktop] = useState(true);
  const [mobileTab, setMobileTab] = useState<'chat' | 'manuscript'>('chat');
  const [confirmReset, setConfirmReset] = useState(false);
  const [showStarterTray, setShowStarterTray] = useState(false);
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const isDairyStunting = project.slug === DAIRY_STUNTING_SLUG;
  const genericConfig = useMemo(
    () => (isDairyStunting ? undefined : getInstrumentConfigForSlug(project.slug)),
    [isDairyStunting, project.slug]
  );
  const hasInstruments = isDairyStunting || Boolean(genericConfig);
  const [leftPaneMode, setLeftPaneMode] = useState<'instruments' | 'chat'>(
    hasInstruments ? 'instruments' : 'chat'
  );
  const [dairyInstruments, setDairyInstruments] = useState<DairyStuntingInstrumentsState>(() =>
    loadDairyInstruments(project.slug)
  );
  const [genericInstruments, setGenericInstruments] = useState<GenericInstrumentsState | null>(
    () => (genericConfig ? loadGenericInstruments(genericConfig) : null)
  );

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const pillar = PILLAR_BY_ID[project.pillarId];

  useEffect(() => {
    saveProjectState(project.slug, state);
  }, [project.slug, state]);

  useEffect(() => {
    if (isDairyStunting) {
      saveDairyInstruments(project.slug, dairyInstruments);
    }
  }, [isDairyStunting, project.slug, dairyInstruments]);

  useEffect(() => {
    if (genericConfig && genericInstruments) {
      saveGenericInstruments(genericConfig.slug, genericInstruments);
    }
  }, [genericConfig, genericInstruments]);

  useEffect(() => {
    setState(loadProjectState(project));
    setRecentlyUpdated([]);
    setErrorMessage(null);
    setConfirmReset(false);
    setMentionQuery(null);
    if (project.slug === DAIRY_STUNTING_SLUG) {
      setDairyInstruments(loadDairyInstruments(project.slug));
      setGenericInstruments(null);
      setLeftPaneMode('instruments');
    } else {
      const cfg = getInstrumentConfigForSlug(project.slug);
      if (cfg) {
        setGenericInstruments(loadGenericInstruments(cfg));
        setLeftPaneMode('instruments');
      } else {
        setGenericInstruments(null);
        setLeftPaneMode('chat');
      }
    }
  }, [project.slug]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages.length, isLoading]);

  const mentionMatches = useMemo(() => {
    if (mentionQuery === null) return [];
    const q = mentionQuery.toLowerCase();
    return GROUP1_AGENTS.filter(
      (a) =>
        a.handle.toLowerCase().includes(q) ||
        a.displayName.toLowerCase().includes(q)
    );
  }, [mentionQuery]);

  const filledCount = countFilledSections(state.paperSections);
  const hasUserMessages = state.messages.some((m) => m.role === 'user');
  const formattedIndex = String(project.index).padStart(2, '0');

  const handleInputChange = (val: string) => {
    setInputValue(val);
    const match = val.match(/(?:^|\s)@([a-zA-Z]*)$/);
    if (match) {
      setMentionQuery(match[1]);
    } else {
      setMentionQuery(null);
    }
  };

  const insertMention = (agentId: AgentId) => {
    const agent = AGENT_BY_ID[agentId];
    const updated = inputValue.replace(/(?:^|\s)@[a-zA-Z]*$/, (full) => {
      const leadingSpace = full.startsWith(' ') ? ' ' : '';
      return `${leadingSpace}${agent.handle} `;
    });
    setInputValue(updated);
    setTargetAgent(agentId);
    setMentionQuery(null);
    textareaRef.current?.focus();
  };

  const handleSectionChange = (key: PaperSectionKey, value: string) => {
    setState((prev) => ({
      ...prev,
      paperSections: {
        ...prev.paperSections,
        [key]: value,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleImportState = (nextState: ProjectStorageState) => {
    setState(nextState);
    setRecentlyUpdated([]);
  };

  const handlePushToSection = (
    sectionKey: PaperSectionKey,
    content: string,
    mode: 'append' | 'replace' = 'append'
  ) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setState((prev) => {
      const existing = (prev.paperSections[sectionKey] ?? '').trim();
      const nextVal =
        mode === 'replace' || !existing ? trimmed : `${existing}\n\n${trimmed}`;
      return {
        ...prev,
        paperSections: {
          ...prev.paperSections,
          [sectionKey]: nextVal,
        },
        updatedAt: new Date().toISOString(),
      };
    });
    setRecentlyUpdated([sectionKey]);
    setShowManuscriptDesktop(true);
  };

  const handleResetSession = () => {
    const fresh = clearProjectState(project);
    setState(fresh);
    if (isDairyStunting) {
      setDairyInstruments(resetDairyInstruments(project.slug));
    } else if (genericConfig) {
      setGenericInstruments(resetGenericInstruments(genericConfig));
    }
    setRecentlyUpdated([]);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setConfirmReset(false);
    setShowStarterTray(false);
  };

  const sendPrompt = async (rawPrompt: string, explicitAgent?: TargetAgentSelection) => {
    const prompt = rawPrompt.trim();
    if (!prompt || isLoading) return;

    const mentioned = detectMentionedAgent(prompt);
    const chosenAgent: TargetAgentSelection = explicitAgent ?? mentioned ?? targetAgent;
    const nowIso = new Date().toISOString();
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: prompt,
      createdAt: nowIso,
    };

    const nextMessages = [...state.messages, userMessage];
    setState((prev) => ({
      ...prev,
      messages: nextMessages,
      updatedAt: nowIso,
    }));
    setInputValue('');
    setMentionQuery(null);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setShowStarterTray(false);
    setIsLoading(true);

    try {
      const response = await fetch('/api/research/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project: {
            index: project.index,
            slug: project.slug,
            title: project.title,
            shortTitle: project.shortTitle,
            cluster: pillar.title,
            summary: project.summary,
            researchFocus: project.researchFocus,
            primaryMetrics: project.primaryMetrics,
          },
          userPrompt: prompt,
          targetAgent: chosenAgent,
          paperSections: state.paperSections,
          history: nextMessages
            .filter((m) => m.role !== 'system_welcome')
            .slice(-8)
            .map((m) => ({
              role: m.role,
              agentHandle: m.agentHandle,
              content: m.content,
            })),
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to process the AI response.');
      }

      const data = payload as ResearchApiResponse;
      const updatedKeys = new Set<PaperSectionKey>();
      const mergedSections: PaperSections = { ...state.paperSections };

      if (data.sectionUpdates) {
        for (const [key, value] of Object.entries(data.sectionUpdates)) {
          if (typeof value === 'string' && value.trim().length > 0) {
            const sectionKey = key as PaperSectionKey;
            mergedSections[sectionKey] = value.trim();
            updatedKeys.add(sectionKey);
          }
        }
      }

      const agentMessages: ChatMessage[] = (data.replies ?? []).map((reply, idx) => {
        const def = AGENT_BY_ID[reply.agentId];
        return {
          id: `agent-${Date.now()}-${idx}`,
          role: 'agent',
          agentId: reply.agentId,
          agentHandle: reply.agentHandle || def?.handle || '@IlmuwanPeternakan',
          agentName: reply.agentName || def?.displayName || 'Research Specialist',
          agentRole: reply.roleLabel || def?.shortRole || 'Research Specialist',
          content: reply.message,
          updatedSections: Array.isArray(reply.updatedSections) ? reply.updatedSections : [],
          createdAt: new Date().toISOString(),
        };
      });

      setRecentlyUpdated(Array.from(updatedKeys));
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, ...agentMessages],
        paperSections: mergedSections,
        activeSuggestedPrompts:
          Array.isArray(data.suggestedNextPrompts) && data.suggestedNextPrompts.length > 0
            ? data.suggestedNextPrompts
            : prev.activeSuggestedPrompts,
        updatedAt: new Date().toISOString(),
      }));
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'A network error occurred while reaching the AI server.';
      setErrorMessage(msg);
      setLastFailedPrompt(prompt);
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendPrompt(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape' && mentionQuery !== null) {
      setMentionQuery(null);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      if (mentionQuery !== null && mentionMatches.length > 0) {
        e.preventDefault();
        insertMention(mentionMatches[0].id);
        return;
      }
      e.preventDefault();
      void sendPrompt(inputValue);
    }
  };

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Studio Top Bar — NO prev/next project arrows */}
      <header className="no-print h-14 px-4 lg:px-6 border-b border-[#E2E8F0] bg-white flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Research Catalog
          </a>
          <span aria-hidden="true" className="text-[#CBD5E1] hidden sm:inline">
            |
          </span>
          <p className="text-xs text-[#64748B] truncate hidden sm:block">
            <span className="font-mono text-[#14532D] font-medium tabular-nums mr-1.5">
              {formattedIndex}
            </span>
            <span className="font-medium text-[#0F172A]">{project.shortTitle}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Mobile / Tablet Pane Switcher */}
          <div className="flex lg:hidden items-center bg-[#F1F5F9] p-0.5 rounded-lg">
            <button
              type="button"
              onClick={() => setMobileTab('chat')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mobileTab === 'chat' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
              }`}
            >
              {leftPaneMode === 'instruments' ? (
                <ClipboardList className="w-3.5 h-3.5" />
              ) : (
                <MessageSquare className="w-3.5 h-3.5" />
              )}
              {leftPaneMode === 'instruments' ? 'Instruments' : 'Chat'}
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('manuscript')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mobileTab === 'manuscript' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Manuscript View ({filledCount}/7)
            </button>
          </div>

          {!showManuscriptDesktop && (
            <button
              type="button"
              onClick={() => setShowManuscriptDesktop(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#14532D] bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg hover:bg-[#D1FAE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PanelRightOpen className="w-3.5 h-3.5" />
              Manuscript View ({filledCount}/7)
            </button>
          )}

          {confirmReset ? (
            <div className="inline-flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={handleResetSession}
                className="px-2.5 py-1.5 text-xs font-medium text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              title="Reset session and manuscript for this URL only"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>
      </header>

      {/* Split-Screen Workspace */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Panel: Multi-Agent Chat Workspace */}
        <main
          className={`no-print flex-1 flex flex-col min-w-0 bg-[#F8FAFC] ${
            mobileTab === 'chat' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Research Title Bar */}
          <div className="px-5 lg:px-8 py-4 border-b border-[#E2E8F0] bg-white shrink-0">
            <div className="max-w-4xl mx-auto">
              <p className="text-[11px] text-[#64748B] mb-1 truncate">
                {project.groupName.startsWith('Cluster 1') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 1</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 2') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 2</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 3') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 3</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 4') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 4</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 5') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 5</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 6') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 6</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 7') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 7</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 8') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 8</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 9') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 9</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 10') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 10</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 11') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 11</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 12') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 12</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 13') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 13</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 14') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 14</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 15') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 15</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 16') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 16</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 17') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 17</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 18') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 18</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 19') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 19</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 20') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 20</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 21') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 21</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 22') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 22</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 23') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 23</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 24') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 24</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 25') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 25</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 26') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 26</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 27') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 27</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 28') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 28</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 29') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 29</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 30') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 30</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 31') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 31</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 32') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 32</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 33') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 33</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 34') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 34</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 35') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 35</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 36') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 36</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 37') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 37</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 38') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 38</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 39') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 39</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 40') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 40</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 41') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 41</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 42') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 42</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 43') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 43</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 44') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 44</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 45') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 45</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 46') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 46</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 47') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 47</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 48') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 48</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 49') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 49</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 50') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 50</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 51') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 51</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 52') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 52</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 53') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 53</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 54') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 54</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 55') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 55</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 56') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 56</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 57') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 57</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 58') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 58</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 59') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 59</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 60') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 60</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 61') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 61</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 62') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 62</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 63') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 63</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 64') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 64</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 65') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 65</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 66') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 66</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 67') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 67</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 68') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 68</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 69') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 69</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 70') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 70</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 71') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 71</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 72') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 72</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 73') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 73</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 74') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 74</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 75') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 75</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 76') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 76</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 77') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 77</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 78') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 78</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 79') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 79</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 80') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 80</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 81') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 81</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 82') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 82</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 83') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 83</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 84') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 84</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 85') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 85</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 86') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 86</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 87') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 87</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                {project.groupName.startsWith('Cluster 88') && (
                  <>
                    <span className="text-[#14532D] font-medium">Cluster 88</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                  </>
                )}
                <span className="text-[#14532D] font-medium">{pillar.code}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{pillar.shortTitle}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="font-mono">{project.slug}</span>
              </p>
              <h1 className="font-serif text-lg lg:text-[1.35rem] leading-snug font-medium text-[#0F172A]">
                {project.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
                  <span>Key metrics:</span>
                  {project.primaryMetrics.map((metric, idx) => (
                    <span key={metric} className="inline-flex items-center gap-2">
                      <span className="text-[#0F172A] font-medium">{metric}</span>
                      {idx < project.primaryMetrics.length - 1 && (
                        <span aria-hidden="true" className="text-[#CBD5E1]">/</span>
                      )}
                    </span>
                  ))}
                </div>

                {hasInstruments && (
                  <div className="inline-flex items-center bg-[#F1F5F9] p-0.5 rounded-lg shrink-0">
                    <button
                      type="button"
                      onClick={() => setLeftPaneMode('instruments')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        leftPaneMode === 'instruments'
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      Research Instruments
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeftPaneMode('chat')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        leftPaneMode === 'chat'
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      AI Agent Chat
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {isDairyStunting && leftPaneMode === 'instruments' ? (
            <DairyStuntingInstruments
              instruments={dairyInstruments}
              onChange={setDairyInstruments}
              onPushToSection={handlePushToSection}
            />
          ) : genericConfig && genericInstruments && leftPaneMode === 'instruments' ? (
            <ProjectInstrumentsWorkspace
              projectSlug={project.slug}
              config={genericConfig}
              instruments={genericInstruments}
              onChange={setGenericInstruments}
              onPushToSection={handlePushToSection}
            />
          ) : (
            <>
          {/* Scrollable Chat Thread */}
          <div className="flex-1 overflow-y-auto studio-scroll px-5 lg:px-8 py-6">
            <div className="max-w-4xl mx-auto space-y-5">
              {state.messages.map((msg) => {
                if (msg.role === 'system_welcome') {
                  return (
                    <div
                      key={msg.id}
                      className="bg-white border border-[#E2E8F0] rounded-xl p-6 lg:p-7"
                    >
                      <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#14532D] mb-2">
                        Workspace Opening Brief
                      </p>
                      <p className="text-[15px] leading-[1.7] text-[#0F172A]">
                        {msg.content}
                      </p>

                      <div className="mt-4 pt-4 border-t border-[#F1F5F9] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                        <span className="text-[#64748B]">Type or click to mention:</span>
                        {GROUP1_AGENTS.map((agent) => (
                          <button
                            key={agent.id}
                            type="button"
                            onClick={() => insertMention(agent.id)}
                            className={`font-mono hover:underline cursor-pointer ${agent.accentText}`}
                          >
                            {agent.handle}
                          </button>
                        ))}
                      </div>

                      <div className="mt-5">
                        <p className="text-xs text-[#64748B] mb-2.5">
                          Select a starter prompt to begin drafting the manuscript:
                        </p>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {project.starterPrompts.map((prompt, idx) => (
                            <button
                              key={prompt}
                              type="button"
                              disabled={isLoading}
                              onClick={() => void sendPrompt(prompt, 'auto')}
                              className="text-left p-3.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#ECFDF5] hover:border-[#86EFAC] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <span className="font-mono text-[11px] text-[#14532D] block mb-1 tabular-nums">
                                Prompt 0{idx + 1}
                              </span>
                              <span className="text-[13px] leading-snug text-[#0F172A]">
                                {prompt}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] lg:max-w-[75%] bg-[#14532D] text-white rounded-xl px-5 py-3.5">
                        <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
                          {msg.content}
                        </p>
                        <p className="mt-1.5 text-[11px] text-white/75 text-right tabular-nums">
                          Researcher · {formatTime(msg.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                }

                const agentDef = msg.agentId ? AGENT_BY_ID[msg.agentId] : undefined;
                return (
                  <article
                    key={msg.id}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-5 lg:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-3 border-b border-[#F1F5F9]">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span
                          className={`font-mono text-xs font-medium ${
                            agentDef?.accentText ?? 'text-[#14532D]'
                          }`}
                        >
                          {msg.agentHandle}
                        </span>
                        <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                        <span className="text-xs text-[#475569]">
                          {msg.agentRole ?? agentDef?.shortRole}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#64748B] tabular-nums">
                        {formatTime(msg.createdAt)}
                      </span>
                    </div>

                    <div className="text-[14.5px] leading-[1.72] text-[#0F172A] whitespace-pre-wrap">
                      {msg.content}
                    </div>

                    {msg.updatedSections && msg.updatedSections.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#F1F5F9] text-xs text-[#14532D]">
                        <span className="font-medium">Updated paperSections:</span>{' '}
                        <span className="text-[#475569]">
                          {msg.updatedSections.map((k) => getSectionTitle(k)).join(' · ')}
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}

              {isLoading && (
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                  <p className="text-xs font-medium text-[#14532D] mb-1">
                    {targetAgent === 'auto'
                      ? 'Coordinating the 4 specialist agents...'
                      : `${AGENT_BY_ID[targetAgent].handle} is analyzing...`}
                  </p>
                  <p className="text-sm text-[#64748B]">
                    Drafting scientific analysis and synchronizing the manuscript workspace on the right panel.
                  </p>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-2.5 text-sm text-red-900">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-700" />
                    <div>
                      <p className="font-medium">Unable to retrieve AI response</p>
                      <p className="text-xs text-red-800 mt-0.5">{errorMessage}</p>
                    </div>
                  </div>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendPrompt(lastFailedPrompt)}
                      className="px-3 py-1.5 text-xs font-medium text-red-900 bg-white border border-red-300 rounded-md hover:bg-red-100 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}

              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Sticky Composer with @mention Autocomplete */}
          <div className="border-t border-[#E2E8F0] bg-white px-5 lg:px-8 py-3.5 shrink-0 relative">
            <div className="max-w-4xl mx-auto relative">
              {/* @mention autocomplete popup */}
              {mentionQuery !== null && mentionMatches.length > 0 && (
                <div className="absolute bottom-full left-0 mb-2 w-80 bg-white border border-[#E2E8F0] rounded-lg shadow-lg py-1.5 z-30">
                  <p className="px-3 py-1 text-[10px] uppercase tracking-wider text-[#64748B]">
                    Invoke specialist agent
                  </p>
                  {mentionMatches.map((agent) => (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => insertMention(agent.id)}
                      className="w-full px-3 py-2 text-left hover:bg-[#F8FAFC] flex flex-col cursor-pointer"
                    >
                      <span className={`font-mono text-xs font-medium ${agent.accentText}`}>
                        {agent.handle}
                      </span>
                      <span className="text-[11px] text-[#64748B] truncate">
                        {agent.shortRole} · updates {agent.targetSections.join(', ')}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {hasUserMessages && showStarterTray && (
                <div className="mb-3 grid sm:grid-cols-2 gap-2">
                  {state.activeSuggestedPrompts.map((p) => (
                    <button
                      key={p}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void sendPrompt(p)}
                      className="text-left px-3 py-2 text-xs text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg hover:border-[#14532D]/40 hover:bg-[#ECFDF5] transition-colors cursor-pointer"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}

              {/* Quick Agent Selector Strip */}
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                  <button
                    type="button"
                    onClick={() => setTargetAgent('auto')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      targetAgent === 'auto'
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#475569] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    Auto Coordinate
                  </button>
                  {GROUP1_AGENTS.map((agent) => {
                    const selected = targetAgent === agent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => setTargetAgent(agent.id)}
                        className={`px-2.5 py-1 font-mono text-[11px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'bg-[#0F172A] text-white'
                            : 'text-[#475569] hover:bg-[#F1F5F9]'
                        }`}
                      >
                        {agent.handle}
                      </button>
                    );
                  })}
                </div>

                {hasUserMessages && (
                  <button
                    type="button"
                    onClick={() => setShowStarterTray((v) => !v)}
                    className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showStarterTray ? 'Hide Prompts' : 'Next Prompts'}
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="flex items-end gap-2.5">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    targetAgent === 'auto'
                      ? 'Ask a research question or type @ to mention an agent (Enter to send)...'
                      : `Send a direct instruction to ${AGENT_BY_ID[targetAgent].handle}...`
                  }
                  rows={2}
                  disabled={isLoading}
                  className="flex-1 resize-none text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-4 py-2.5 text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || inputValue.trim().length === 0}
                  aria-label="Send message"
                  className="h-[54px] px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#14532D] rounded-lg hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </div>
          </div>
            </>
          )}
        </main>

        {/* Right Panel: Live Manuscript Workspace */}
        <div
          className={`${
            mobileTab === 'manuscript' ? 'block w-full' : 'hidden'
          } ${showManuscriptDesktop ? 'lg:block lg:w-[460px] xl:w-[520px] lg:shrink-0' : 'lg:hidden'}`}
        >
          <ManuscriptPanel
            project={project}
            state={state}
            recentlyUpdated={recentlyUpdated}
            onChangeSection={handleSectionChange}
            onImportState={handleImportState}
            onCollapse={() => setShowManuscriptDesktop(false)}
          />
        </div>
      </div>
    </div>
  );
}
