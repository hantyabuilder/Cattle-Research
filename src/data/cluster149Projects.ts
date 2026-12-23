import { ResearchProject } from '../types/research';

export const CLUSTER_149_LABEL =
  'Cluster 149: AI for Open-Source AI Governance, Model Auditing & Safety Commons (2961–2980)';

export const CLUSTER_149_SHORT_LABEL = 'Cluster 149: Open-Source AI Governance & Safety Commons (2961–2980)';

export const CLUSTER_149_DESCRIPTION =
  'Twenty specialized research workspaces pioneering bias auditing, algorithmic watermarking, open safety commons, and decentralized AI accountability.';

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
  "Standardized Cryptographic Model Cards Verifying Training-Data Provenance, Compute, and Safety Evaluations",
  "Automated Red-Teaming Suites Testing Open-Weight Models for Cyber, Bio, and Persuasion Dual-Use Risks",
  "Federated Safety Evaluation Networks Allowing Independent Labs to Audit Frontier Models Without Weight Leaks",
  "Open-Source Unlearning Algorithms Removing Hazardous Capabilities or Private PII from Pre-Trained Models",
  "Benchmarking Alignment Robustness Across Quantized and Distilled Variants of Open-Source LLMs",
  "Automated License and Attribution Trackers Enforcing Copyleft and Open-RAIL Clauses in Fine-Tuned Models",
  "Designing Public-Interest Bug-Bounty Platforms Incentivizing Discovery of Systemic AI Safety Flaws",
  "Studying the Diffusion of Safety Fine-Tuning Techniques Across the Global Open-Source AI Ecosystem",
  "Open-Source Interpretability Toolkits Mapping Safety-Critical Circuits in Compact Language Models",
  "Evaluating Trade-Offs Between Open-Source Transparency, Security Resilience, and Misuse Mitigation",
  "Automated Detection of Hidden Backdoors and Sleeper Agents in Community-Uploaded Model Checkpoints",
  "Governance Models for Multi-Stakeholder Stewardship of High-Capability Open-Weight Foundation Models",
  "Cross-Lingual Safety Alignment Benchmarks Measuring Guardrail Degradation in Underrepresented Languages",
  "AI-Assisted Incident Root-Cause Analysis Structuring Real-World Algorithmic Failures for Public Learning",
  "Designing Tiered Access APIs and Sandboxes for Safely Studying High-Risk AI Capabilities",
  "Auditing Environmental and Compute Footprints of Open-Source Fine-Tuning and Evaluation Pipelines",
  "Legal Frameworks Protecting Good-Faith Open-Source AI Auditors and Safety Researchers",
  "Simulating Ecosystem Dynamics of Open-Source vs. Closed-Source AI Innovation Under Varying Regulations",
  "Open-Source Governance Toolkits Helping Non-Profits Establish Internal AI Ethics and Safety Boards",
  "Blueprint for a Global Public-Interest AI Safety and Open-Science Verification Commons"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2961 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c149-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_149_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_149_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 149 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
