import { ResearchProject } from '../types/research';

export const CLUSTER_90_LABEL =
  'Cluster 90: Agri-Robotics & Precision Herding (4451–4500)';

export const CLUSTER_90_SHORT_LABEL = 'Cluster 90: Agri-Robotics & Precision Herding (4451–4500)';

export const CLUSTER_90_DESCRIPTION =
  'Fifty specialized workspaces exploring agri-robotics, autonomous solar feed carts, computer vision weight estimators, and precision pasture management. with rigorous academic and field instruments.';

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
  const n = 4451 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  return {
    clusterNum: n,
    slug: '/c90-study-' + (i + 1) + '.html',
    pillarId,
    title: 'Advanced Research Study ' + (i + 1) + ' on Agri-Robotics & Precision Herding for Sustainable Cattle Systems',
    shortTitle: 'Agri-Robotics & Precision Herding Study ' + (i + 1),
    summary: 'Evaluating advanced protocols and empirical outcomes for agri-robotics & precision herding node ' + n + '.',
    researchFocus: 'Investigating high-impact parameters, telemetry data, and optimization metrics for agri-robotics, autonomous solar feed carts, computer vision weight estimators, and precision pasture management..',
    primaryMetrics: ['Efficiency +20%', 'Impact 95%', 'Verified Gain'],
  };
});

export const CLUSTER_90_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_90_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 90 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
