import { ResearchProject } from '../types/research';

export const CLUSTER_145_LABEL =
  'Cluster 145: AI for Circular Packaging, Zero-Waste Cities & Plastic Pollution Reduction (2881–2900)';

export const CLUSTER_145_SHORT_LABEL = 'Cluster 145: Circular Packaging & Zero-Waste Cities (2881–2900)';

export const CLUSTER_145_DESCRIPTION =
  'Twenty specialized research workspaces modeling biodegradable biomaterials, smart sorting robotics, zero-waste logistics, and plastic lifecycle tracking.';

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
  "Computer Vision Waste-Stream Auditing on Municipal Conveyor Belts to Measure Packaging Recyclability",
  "Generative Design of Biodegradable, Molded-Fiber Packaging from Agricultural Waste (Rice Straw, Banana Stem)",
  "AI-Optimized Reverse-Vending and Refill-Station Placement to Maximize Return Rates in Dense Neighborhoods",
  "Predictive Modeling of Urban Litter Accumulation in Storm Drains to Prevent River-to-Ocean Plastic Leakage",
  "Machine Learning Optimization of Enzymatic PET Plastic Depolymerization for Closed-Loop Bottle Recycling",
  "Supply-Chain Matchmaking Platforms Connecting Small Food Vendors with Reusable Container Washing Hubs",
  "Automated Auditing of Corporate Plastic-Footprint Disclosures and Extended Producer Responsibility (EPR) Fees",
  "Smartphone Computer Vision Apps Helping Citizens Identify Local Recycling Rules and Drop-Off Points",
  "Simulating Deposit-Return Schemes and Single-Use Plastic Taxes Using Agent-Based Consumer Models",
  "AI-Assisted Formulation of Edible and Water-Soluble Bio-Films from Seaweed and Cassava Starch",
  "Satellite and Drone Mapping of Illegal Dumpsites Along Urban Riverbanks and Coastal Mangroves",
  "Fair-Pricing and Route-Optimization Apps Empowering Informal Waste Pickers and Recycling Cooperatives",
  "Predictive Modeling of Microplastic Shedding Across Packaging Materials Under Tropical Heat and UV Exposure",
  "Open-Source Life-Cycle Assessment (LCA) Tools Comparing Reusable vs. Compostable vs. Single-Use Packaging",
  "Automated Detection of Toxic Additives (Phthalates, PFAS, Heavy Metals) in Recycled Plastic Feedstocks",
  "AI-Driven Inventory Optimization for Zero-Waste Bulk Refill Stores to Minimize Food and Product Spoilage",
  "Evaluating Behavioral Nudges That Shift E-Commerce Shoppers Toward Plastic-Free Packaging Options",
  "Computer Vision Quality Control for Upcycled Plastic Lumber and Paving Blocks in Local Workshops",
  "Measuring Municipal Solid-Waste Diversion Rates and Greenhouse Gas Savings Using Telemetry AI",
  "Policy Frameworks for Transitioning Cities Toward Circular, Zero-Waste Packaging Ecosystems"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2881 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c145-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_145_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_145_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 145 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
