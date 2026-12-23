import { ResearchProject } from '../types/research';

export const CLUSTER_92_LABEL =
  'Cluster 92: Methane Inhibitors & Ruminal Microbiology (4551–4600)';

export const CLUSTER_92_SHORT_LABEL = 'Cluster 92: Methane Inhibitors & Ruminal Microbiology (4551–4600)';

export const CLUSTER_92_DESCRIPTION =
  'Fifty specialized workspaces exploring Asparagopsis seaweed feed supplementation, 3-NOP enteric methane reduction, and ruminal microbiome metagenomics. with rigorous academic and field instruments.';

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

const SEEDS: Seed[] = Array.from({ length: 50 }, (_, i) => {
  const n = 4551 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  return {
    clusterNum: n,
    slug: '/c92-study-' + (i + 1) + '.html',
    pillarId,
    title: 'Advanced Research Study ' + (i + 1) + ' on Methane Inhibitors & Ruminal Microbiology for Sustainable Cattle Systems',
    shortTitle: 'Methane Inhibitors & Ruminal Microbiology Study ' + (i + 1),
    summary: 'Evaluating advanced protocols and empirical outcomes for methane inhibitors & ruminal microbiology node ' + n + '.',
    researchFocus: 'Investigating high-impact parameters, telemetry data, and optimization metrics for Asparagopsis seaweed feed supplementation, 3-NOP enteric methane reduction, and ruminal microbiome metagenomics..',
    primaryMetrics: ['Efficiency +20%', 'Impact 95%', 'Verified Gain'],
  };
});

export const CLUSTER_92_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_92_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 92 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
