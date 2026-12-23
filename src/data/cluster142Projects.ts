import { ResearchProject } from '../types/research';

export const CLUSTER_142_LABEL =
  'Cluster 142: AI for Heritage Food Systems, Seed Sovereignty & Culinary Biodiversity (2821–2840)';

export const CLUSTER_142_SHORT_LABEL = 'Cluster 142: Heritage Food Systems & Seed Sovereignty (2821–2840)';

export const CLUSTER_142_DESCRIPTION =
  'Twenty specialized research workspaces investigating heirloom seed archiving, indigenous edible plants, fermentation biology, and food system sovereignty.';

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
  "Computer Vision Phenotyping and Seed-Morphology Archiving for Endangered Heirloom Rice and Tuber Varieties",
  "Knowledge Graphs Linking Indigenous Wild Edible Plants, Nutritional Profiles, and Seasonal Harvesting Calendars",
  "AI-Assisted Optimization of Traditional Fermentation Starters (Ragi, Koji, Sourdough) for Small Producers",
  "Predictive Modeling of Climate-Niche Shifts for Underutilized Indigenous Crops (Sorghum, Millet, Taro, Sago)",
  "Open-Source Community Seed-Bank Management Systems Enhanced by Germination-Forecasting AI",
  "Natural Language Processing for Digitizing and Indexing Traditional Culinary Recipes and Preservation Methods",
  "AI-Driven Nutritional Analysis of Forgotten Indigenous Greens and Forest Fruits to Combat Micronutrient Deficiencies",
  "Automated Detection of Genetic Erosion and Monoculture Homogenization in Regional Agricultural Landscapes",
  "Supply-Chain Matchmaking Connecting Smallholder Heirloom-Crop Growers with School Feeding Programs",
  "Machine Learning Optimization of Solar-Powered Food Dehydration to Preserve Seasonal Harvest Surpluses",
  "Auditing Intellectual Property Claims and Biopiracy Risks Over Traditional Fermented Food Microbes",
  "AI-Assisted Formulation of Gluten-Free, Nutrient-Dense Flours from Local Roots, Pulses, and Bananas",
  "Multilingual Storytelling Chatbots Preserving Elder Farmers' Oral Histories on Crop Diversity",
  "Simulating Regional Food-System Resilience When Diversified Heirloom Crops Replace Imported Grains",
  "Computer Vision Quality Sorting of Heirloom Beans, Grains, and Tubers for Small-Scale Seed Cooperatives",
  "Evaluating Cultural and Ecological Co-Benefits of Geographical Indication (GI) Certification via NLP",
  "Open-Source Datasets of Indigenous Crop Traits Built Co-Operatively with Farmer Breeding Networks",
  "AI-Powered Menu-Planning Tools Helping Public Hospitals Source Seasonal Regional Biodiversity",
  "Predictive Modeling of Pest and Disease Resistance Across Genetically Diverse Landrace Crops",
  "Governance Charters for Farmer-Controlled Seed-Data Commons and Open-Source Plant Breeding"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2821 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c142-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_142_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_142_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 142 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
