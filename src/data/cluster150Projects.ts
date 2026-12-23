import { ResearchProject } from '../types/research';

export const CLUSTER_150_LABEL =
  'Cluster 150: AI for Intergenerational Justice, Commons Stewardship & Century-Scale Philanthropy (2981–3000)';

export const CLUSTER_150_SHORT_LABEL = 'Cluster 150: Intergenerational Justice & Century Philanthropy (2981–3000)';

export const CLUSTER_150_DESCRIPTION =
  'Twenty specialized research workspaces architecting planetary commons governance, intergenerational discount discounting, and century-scale endowment stewardship.';

interface Seed {
  clusterNum: number;
  slug: string;
  pillarId: ResearchProject['pillarId'];
  title: string;
  shortTitle: string;
  summary: string;
  researchFocus: string;
  primaryMetrics: [string, string, string];
}

const ITEMS = [
  "Designing Legal and Financial Architectures for Perpetual Public-Interest AI Research Endowments",
  "Multi-Decade Foresight Simulators Modeling Societal, Ecological, and Labor Transitions Through 2100",
  "AI-Facilitated Global Youth Assemblies Co-Designing Intergenerational AI Governance Charters",
  "Evaluating Long-Term Epistemic Preservation: Protecting Human Ground-Truth Knowledge Across Centuries",
  "Game-Theoretic Models of International Compute-Sharing Treaties and Sovereign Digital Public Goods",
  "Open-Source Planetary Boundaries Dashboards Integrating Real-Time Earth Observation and Socioeconomic AI",
  "Auditing Intergenerational Equity in National Fiscal, Pension, and Climate-Adaptation Policies",
  "Designing Universal Basic Compute and Public AI Utilities to Democratize Economic Opportunity",
  "Cross-Cultural Ethical Synthesis: Integrating Indigenous Stewardship and Commons Philosophy into AI Alignment",
  "Predictive Modeling of Institutional Resilience Under Compounding Technological and Biosphere Shocks",
  "Open-Source Impact-Attribution Graphs Tracing How Philanthropic Seed Grants Catalyze Systemic Change",
  "Simulating Global Loss-and-Damage and Climate-Justice Transfers Using Transparent Fair-Division Algorithms",
  "Studying the Role of Independent Foundations as Counterweights to Concentrated Tech Monopolies",
  "Automated Archiving and Self-Describing Formats for Preserving Open-Source Code and Weights for Future Generations",
  "Designing Democratic Oversight Mechanisms for Long-Horizon Autonomous Infrastructure Systems",
  "Measuring Holistic Human and Ecological Flourishing Beyond Short-Term GDP Growth Metrics",
  "AI-Assisted Diplomacy Platforms Identifying Cooperative Pathways in Transboundary Commons Governance",
  "Evaluating Philanthropic Governance Models That Transfer Decision Power to Affected Communities",
  "Comprehensive Risk-Mitigation Playbooks for Navigating Rapid Cognitive-Labor Transitions Safely",
  "Master Blueprint for a Global Federation of Public-Interest AI Foundations Serving Humanity and Nature"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2981 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c150-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_150_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_150_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 150 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
