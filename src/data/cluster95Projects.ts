import { ResearchProject } from '../types/research';

export const CLUSTER_95_LABEL =
  'Cluster 95: Climate Resilience & Carbon MRV (4701–4750)';

export const CLUSTER_95_SHORT_LABEL = 'Cluster 95: Climate Resilience & Carbon MRV (4701–4750)';

export const CLUSTER_95_DESCRIPTION =
  'Fifty specialized workspaces exploring global climate risk modeling, satellite-verified soil carbon MRV, and international policy frameworks. with rigorous academic and field instruments.';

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
  const n = 4701 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  return {
    clusterNum: n,
    slug: '/c95-study-' + (i + 1) + '.html',
    pillarId,
    title: 'Advanced Research Study ' + (i + 1) + ' on Climate Resilience & Carbon MRV for Sustainable Cattle Systems',
    shortTitle: 'Climate Resilience & Carbon MRV Study ' + (i + 1),
    summary: 'Evaluating advanced protocols and empirical outcomes for climate resilience & carbon mrv node ' + n + '.',
    researchFocus: 'Investigating high-impact parameters, telemetry data, and optimization metrics for global climate risk modeling, satellite-verified soil carbon MRV, and international policy frameworks..',
    primaryMetrics: ['Efficiency +20%', 'Impact 95%', 'Verified Gain'],
  };
});

export const CLUSTER_95_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_95_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 95 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
