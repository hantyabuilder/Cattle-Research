import { ResearchProject } from '../types/research';

export const CLUSTER_93_LABEL =
  'Cluster 93: Blockchain Traceability & Ethical Markets (4601–4650)';

export const CLUSTER_93_SHORT_LABEL = 'Cluster 93: Blockchain Traceability & Ethical Markets (4601–4650)';

export const CLUSTER_93_DESCRIPTION =
  'Fifty specialized workspaces exploring blockchain supply chain provenance, carbon-neutral dairy certification, and consumer willingness-to-pay premiums. with rigorous academic and field instruments.';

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
  const n = 4601 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  return {
    clusterNum: n,
    slug: '/c93-study-' + (i + 1) + '.html',
    pillarId,
    title: 'Advanced Research Study ' + (i + 1) + ' on Blockchain Traceability & Ethical Markets for Sustainable Cattle Systems',
    shortTitle: 'Blockchain Traceability & Ethical Markets Study ' + (i + 1),
    summary: 'Evaluating advanced protocols and empirical outcomes for blockchain traceability & ethical markets node ' + n + '.',
    researchFocus: 'Investigating high-impact parameters, telemetry data, and optimization metrics for blockchain supply chain provenance, carbon-neutral dairy certification, and consumer willingness-to-pay premiums..',
    primaryMetrics: ['Efficiency +20%', 'Impact 95%', 'Verified Gain'],
  };
});

export const CLUSTER_93_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_93_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 93 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
