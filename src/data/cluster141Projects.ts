import { ResearchProject } from '../types/research';

export const CLUSTER_141_LABEL =
  'Cluster 141: AI for Coastal Ecosystems, Seagrass Carbon & Saltwater Agriculture (2801–2820)';

export const CLUSTER_141_SHORT_LABEL = 'Cluster 141: Coastal Ecosystems & Blue Carbon (2801–2820)';

export const CLUSTER_141_DESCRIPTION =
  'Twenty specialized research workspaces advancing blue carbon accounting, seagrass restoration, halophyte crop breeding, and coastal resilience instruments.';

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
  "Hyperspectral Drone and Satellite Mapping of Seagrass Meadow Biomass for Blue Carbon Accounting",
  "AI-Driven Breeding and Selection of Halophyte (Salt-Tolerant) Crops for Salinized Coastal Farmlands",
  "Predictive Modeling of Coastal Aquifer Salinization Under Compounding Sea-Level Rise and Groundwater Pumping",
  "Computer Vision Monitoring of Oyster, Mussel, and Seaweed Reefs as Living Coastal Breakwaters",
  "AI-Optimized Solar-Thermal Desalination Units for Off-Grid Coastal Villages and Small Islands",
  "Automated Detection of Coastal Sand Dune Erosion and Illegal Beach Mining via Multi-Temporal LiDAR",
  "Machine Learning Optimization of Integrated Multi-Trophic Aquaculture (IMTA) to Eliminate Nutrient Pollution",
  "Early Warning Systems for Coastal Storm-Surge Flooding Integrating Tide Gauges, Wind Fields, and Bathymetry AI",
  "AI-Assisted Soil Remediation Protocols Using Gypsum and Biochar to Reclaim Tsunami-Affected Soils",
  "Acoustic Monitoring of Estuarine Fish Spawning Aggregations to Guide Seasonal Fishing Closures",
  "Geospatial AI Mapping of Abandoned Coastal Salt Pans Suitable for Mangrove or Solar-Salt Rehabilitation",
  "Predictive Modeling of Harmful Algal Bloom Toxin Accumulation in Coastal Shellfish Farms",
  "Open-Source Coastal Resilience Digital Twins for Low-Lying Delta Municipalities",
  "AI-Driven Valuation of Coastal Wetland Storm-Protection Services for Municipal Green Insurance",
  "Computer Vision Grading of Harvested Seaweed (Eucheuma, Gracilaria) Moisture and Purity for Fair Pricing",
  "Simulating Managed Coastal Retreat and Community Relocation Pathways Using Agent-Based Models",
  "Edge-AI Solar Salinity and Water-Level Buoys Transmitting Real-Time Estuary Health Data via LoRaWAN",
  "Auditing Coastal Reclamation and Port Expansion Projects for Unreported Mangrove and Seagrass Loss",
  "Multilingual Voice Assistants Advising Coastal Farmers on Brackish-Water Crop and Fish Rotation",
  "Governance Frameworks for Community-Led Coastal Commons and Blue-Carbon Benefit Sharing"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2801 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c141-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_141_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_141_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 141 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
