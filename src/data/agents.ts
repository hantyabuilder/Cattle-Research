import { AgentDefinition, AgentId, PaperSectionKey } from '../types/research';

export const PAPER_SECTION_META: Array<{
  key: PaperSectionKey;
  order: string;
  title: string;
  englishKey: string;
  hint: string;
  ownerLabel: string;
}> = [
  {
    key: 'abstract',
    order: '01',
    title: 'Abstract',
    englishKey: 'abstract',
    hint: 'Concise synthesis of the problem, objective, core intervention, and measurable impact targets.',
    ownerLabel: '@IlmuwanPeternakan',
  },
  {
    key: 'introduction',
    order: '02',
    title: 'Introduction & Background',
    englishKey: 'introduction',
    hint: 'Empirical context of tropical smallholder cattle systems, nutrition/ecological gaps, and problem statement.',
    ownerLabel: '@IlmuwanPeternakan',
  },
  {
    key: 'theoretical_framework',
    order: '03',
    title: 'Theoretical Framework',
    englishKey: 'theoretical_framework',
    hint: 'Ruminant physiology, fermentation biochemistry, adaptive genetics, and circular bioeconomy foundations.',
    ownerLabel: '@IlmuwanPeternakan',
  },
  {
    key: 'methodology_and_protocol',
    order: '04',
    title: 'Methodology & Field Protocol',
    englishKey: 'methodology_and_protocol',
    hint: 'Climate-smart housing engineering, waste-to-feed/biogas/biofertilizer bioprocessing, and cold-chain design.',
    ownerLabel: '@ArsitekEkosistemSirkular',
  },
  {
    key: 'results_and_analysis',
    order: '05',
    title: 'Results, Projections & Impact Analysis',
    englishKey: 'results_and_analysis',
    hint: 'Experiment design, methane abatement, milk yield gains, childhood stunting reduction, village SROI, and simulated outcomes.',
    ownerLabel: '@AnalisDampakOneHealth',
  },
  {
    key: 'conclusion',
    order: '06',
    title: 'Conclusion & Policy Recommendations',
    englishKey: 'conclusion',
    hint: 'Formal synthesis and livestock development & food security policy recommendations ready for download.',
    ownerLabel: '@PenulisNaskah',
  },
  {
    key: 'references',
    order: '07',
    title: 'References & Literature',
    englishKey: 'references',
    hint: 'Key peer-reviewed literature, FAO/IPCC guidelines, and foundational tropical agriculture publications.',
    ownerLabel: '@PenulisNaskah',
  },
];

export const GROUP1_AGENTS: AgentDefinition[] = [
  {
    id: 'ilmuwan_peternakan',
    handle: '@IlmuwanPeternakan',
    displayName: 'Livestock Scientist',
    roleTitle: 'Agent 1 · Physiology, Nutrition & Genetics',
    shortRole: 'Physiology & Nutrition',
    description:
      'Analyzes tropical cattle physiology, local feed formulation, adaptive genetics, and formulates the theoretical framework.',
    targetSections: ['abstract', 'introduction', 'theoretical_framework'],
    accentText: 'text-[#14532D]',
    accentSurface: 'bg-[#ECFDF5]',
    accentBorder: 'border-[#BBF7D0]',
  },
  {
    id: 'arsitek_sirkular',
    handle: '@ArsitekEkosistemSirkular',
    displayName: 'Circular Systems Architect',
    roleTitle: 'Agent 2 · Barns, Bioprocessing & Cold Chains',
    shortRole: 'Circular Engineering',
    description:
      'Designs climate-smart housing, waste-to-feed/biogas/biofertilizer bioprocessing, and low-cost cold-chain infrastructure.',
    targetSections: ['methodology_and_protocol'],
    accentText: 'text-[#78350F]',
    accentSurface: 'bg-[#FFFBEB]',
    accentBorder: 'border-[#FDE68A]',
  },
  {
    id: 'analis_one_health',
    handle: '@AnalisDampakOneHealth',
    displayName: 'One Health Impact Analyst',
    roleTitle: 'Agent 3 · Experiments, Impact Metrics & Simulations',
    shortRole: 'One Health & SROI',
    description:
      'Designs experimental evaluations, impact metrics (methane emissions, milk yield, stunting, SROI), and simulated study outcomes.',
    targetSections: ['results_and_analysis'],
    accentText: 'text-[#1E3A5F]',
    accentSurface: 'bg-[#EFF6FF]',
    accentBorder: 'border-[#BFDBFE]',
  },
  {
    id: 'penulis_naskah_hibah',
    handle: '@PenulisNaskah',
    displayName: 'Manuscript & Policy Writer',
    roleTitle: 'Agent 4 · Editing, Citations & Conclusions',
    shortRole: 'Manuscript & Policy',
    description:
      'Edits prose, standardizes citations, and drafts formal conclusions ready as academic papers or policy briefs.',
    targetSections: ['conclusion', 'references'],
    accentText: 'text-[#334155]',
    accentSurface: 'bg-[#F1F5F9]',
    accentBorder: 'border-[#CBD5E1]',
  },
];

export const AGENT_BY_ID: Record<AgentId, AgentDefinition> = GROUP1_AGENTS.reduce(
  (acc, agent) => {
    acc[agent.id] = agent;
    return acc;
  },
  {} as Record<AgentId, AgentDefinition>
);

export function getSectionTitle(key: PaperSectionKey): string {
  return PAPER_SECTION_META.find((item) => item.key === key)?.title ?? key;
}

export function detectMentionedAgent(text: string): AgentId | null {
  const lower = text.toLowerCase();
  for (const agent of GROUP1_AGENTS) {
    if (lower.includes(agent.handle.toLowerCase())) {
      return agent.id;
    }
  }
  return null;
}
