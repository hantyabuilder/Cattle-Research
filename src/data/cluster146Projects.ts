import { ResearchProject } from '../types/research';

export const CLUSTER_146_LABEL =
  'Cluster 146: AI for Smallholder Agro-Processing, Value-Chain Upgrading & Rural Industry (2901–2920)';

export const CLUSTER_146_SHORT_LABEL = 'Cluster 146: Smallholder Agro-Processing & Rural Industry (2901–2920)';

export const CLUSTER_146_DESCRIPTION =
  'Twenty specialized research workspaces optimizing solar drying, cold-chain telemetry, decentralized agro-processing, and fair-pricing cooperative analytics.';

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
  "Edge-AI Optical Sorters Built with Low-Cost Cameras for Grading Coffee, Cacao, Cashew, and Grains",
  "Predictive Maintenance of Village-Scale Rice Hullers, Oil Presses, and Cassava Graters Using Vibration TinyML",
  "AI-Driven Solar-Hybrid Dryer Optimization to Standardize Moisture Content and Prevent Aflatoxin in Crops",
  "Automated Batch-Traceability and Quality-Certificate Generators for Smallholder Agro-Processing Cooperatives",
  "Machine Learning Optimization of Essential-Oil Steam Distillation (Citronella, Patchouli, Clove) for Yield and Purity",
  "Supply-Demand Pooling Engines Aggregating Small-Batch Processed Foods for Institutional and Export Buyers",
  "AI-Assisted Cold-Chain Sizing and Energy Management for Rural Fruit and Vegetable Packing Houses",
  "Computer Vision Inspection of Artisanal Palm-Sugar, Coconut-Oil, and Honey Bottling for Hygiene Compliance",
  "Predictive Modeling of Raw-Material Price Volatility to Help Rural Processors Hedge Procurement Costs",
  "Open-Source ERP and Inventory-Costing Assistants Tailored to Village-Owned Agro-Enterprises",
  "AI-Driven Valorization Pathways Turning Agro-Processing Byproducts (Bran, Husk, Pulp) into High-Value Goods",
  "Multilingual Voice-Controlled Equipment Operation and Food-Safety Checklists for Rural Factory Workers",
  "Simulating Cooperative Processing-Plant Ownership Models to Maximize Farmer Value-Retention",
  "Automated Shelf-Life and Packaging-Barrier Selection Calculators for Small-Scale Food Processors",
  "Geospatial AI Mapping of Rural Road Quality and Grid Reliability to Site New Agro-Processing Hubs",
  "Auditing Fair-Trade Supply Chains to Verify Whether Value-Added Processing Margins Reach Farmers",
  "AI-Assisted Energy Audits Identifying Waste-Heat Recovery Opportunities in Small Food-Drying Plants",
  "Open-Source Datasets of Spectral and Visual Quality Signatures for Tropical Agricultural Commodities",
  "Evaluating Rural Job Creation and Youth Retention Driven by Decentralized AI-Assisted Agro-Industries",
  "Policy Frameworks for Financing Rural Agro-Processing Cooperatives and Open-Hardware Machinery"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2901 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c146-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_146_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_146_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 146 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
