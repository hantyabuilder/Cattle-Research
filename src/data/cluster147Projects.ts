import { ResearchProject } from '../types/research';

export const CLUSTER_147_LABEL =
  'Cluster 147: AI for Public-Interest Journalism, Local Accountability & Civic Memory (2921–2940)';

export const CLUSTER_147_SHORT_LABEL = 'Cluster 147: Public-Interest Journalism & Civic Memory (2921–2940)';

export const CLUSTER_147_DESCRIPTION =
  'Twenty specialized research workspaces supporting algorithmic investigative journalism, municipal budget auditing, and decentralized civic archives.';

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
  "Automated Tracking of Municipal Council Votes, Attendance, and Campaign Promises Using Public Transcripts",
  "Local, Privacy-Preserving Document-Analysis Suites Helping Regional Reporters Investigate Land and Mining Permits",
  "AI-Assisted Cross-Referencing of Public Official Wealth Disclosures Against Corporate and Property Registries",
  "Automated Generation of Data-Driven Visual Stories from Open Government Health, Education, and Budget Datasets",
  "Preserving Endangered Local News Archives: OCR, Semantic Tagging, and Digital Restoration for Regional Papers",
  "Detecting Coordinated Disinformation and Astro-Turfing Targeting Local Environmental and Labor Movements",
  "Multilingual Audio-to-Text Pipelines Turning Long Public Hearings into Searchable Citizen Summaries",
  "AI-Powered Collaboration Platforms Connecting Grassroots Citizen Journalists with Investigative Editors",
  "Measuring News Deserts: Geospatial Mapping of Communities Lacking Independent Local Journalism",
  "Automated Fact-Checking Overlays Verifying Infrastructure Spending Claims Against Satellite Construction Progress",
  "Studying the Impact of Generative AI Search Overviews on Local Newsroom Traffic and Revenue Sustainability",
  "Open-Source Provenance Verification Tools Authenticating Citizen-Recorded Videos of Public Protests and Disasters",
  "AI-Assisted Translation of Investigative Reports Across Regional Languages to Maximize Public Accountability",
  "Privacy-Preserving Tip-Line Triage Systems Protecting Whistleblowers Submitting Sensitive Evidence",
  "Evaluating Algorithmic Bias in Social Media Platforms That Suppress Local Civic News in Favor of Sensationalism",
  "AI-Driven Grant-Discovery and Reader-Membership Analytics for Non-Profit Community Newsrooms",
  "Automated Detection of Plagiarized Press Releases Disguised as Independent Local News (\"Churnalism\")",
  "Simulating Public-Interest Media Funding Models (Civic Vouchers, Public Trusts, Co-Ops) Using Agent-Based AI",
  "Open-Source Style-Guide and Ethical-Disclosure Checkers for AI-Assisted Newsrooms",
  "Governance Charters for Protecting Journalistic Independence and Public Trust in the AI Era"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2921 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c147-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_147_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_147_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 147 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
