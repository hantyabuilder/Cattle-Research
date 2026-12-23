export type PaperSectionKey =
  | 'abstract'
  | 'introduction'
  | 'theoretical_framework'
  | 'methodology_and_protocol'
  | 'results_and_analysis'
  | 'conclusion'
  | 'references';

export type PaperSections = Record<PaperSectionKey, string>;

export type AgentId =
  | 'ilmuwan_peternakan'
  | 'arsitek_sirkular'
  | 'analis_one_health'
  | 'penulis_naskah_hibah';

export type TargetAgentSelection = 'auto' | AgentId;

export type PillarId =
  | 'pillar_1'
  | 'pillar_2'
  | 'pillar_3'
  | 'pillar_4'
  | 'pillar_5';

export interface PillarDefinition {
  id: PillarId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface AgentDefinition {
  id: AgentId;
  handle: string;
  displayName: string;
  roleTitle: string;
  shortRole: string;
  description: string;
  targetSections: PaperSectionKey[];
  accentText: string;
  accentSurface: string;
  accentBorder: string;
}

export interface ResearchProject {
  index: number;
  slug: string; // e.g. "/scaling-smallholder-dairy-stunting.html"
  id: string;
  groupName: string;
  pillarId: PillarId;
  title: string;
  shortTitle: string;
  summary: string;
  researchFocus: string;
  primaryMetrics: string[];
  welcomeMessage: string;
  starterPrompts: string[];
  isCoreFoundation?: boolean;
  featuredImage?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent' | 'system_welcome';
  agentId?: AgentId;
  agentHandle?: string;
  agentName?: string;
  agentRole?: string;
  content: string;
  updatedSections?: PaperSectionKey[];
  createdAt: string;
}

export interface ProjectStorageState {
  messages: ChatMessage[];
  paperSections: PaperSections;
  updatedAt: string;
  activeSuggestedPrompts: string[];
}

export interface ResearchApiResponse {
  replies: Array<{
    agentId: AgentId;
    agentHandle: string;
    agentName: string;
    roleLabel: string;
    message: string;
    updatedSections: PaperSectionKey[];
  }>;
  sectionUpdates: Partial<PaperSections>;
  suggestedNextPrompts: string[];
}
