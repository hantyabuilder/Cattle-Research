import { ResearchProject } from '../types/research';

export const CLUSTER_148_LABEL =
  'Cluster 148: AI for Urban Heat Mitigation, Passive Cooling & Climate-Adaptive Cities (2941–2960)';

export const CLUSTER_148_SHORT_LABEL = 'Cluster 148: Urban Heat Mitigation & Passive Cooling (2941–2960)';

export const CLUSTER_148_DESCRIPTION =
  'Twenty specialized research workspaces designing microclimate sensors, passive bioclimatic cooling, urban canopy modeling, and thermal justice digital twins.';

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
  "High-Resolution Street-Level Urban Heat Island Mapping Fusing Satellite Thermal Data and Mobile Sensors",
  "AI-Optimized Placement of Cool Pavements, Reflective Roofs, and Mist-Cooling Shelters in Vulnerable Wards",
  "Predictive Modeling of Indoor Heat-Stress Mortality in Informal Tin-Roof Settlements During Heatwaves",
  "Generative Design of Low-Cost, Passive-Cooling Roof Retrofits Using Local Bamboo, Clay, and Reflective Coatings",
  "AI-Driven Dynamic Operation of Public Cooling Centers Matched to Real-Time Neighborhood Vulnerability",
  "Simulating Urban Tree-Canopy Growth and Evapotranspiration Cooling Over 20-Year Climate Scenarios",
  "Geospatial AI Mapping of Outdoor Worker Heat-Exposure Hotspots (Markets, Construction, Transit Hubs)",
  "Machine Learning Optimization of District Cooling and Thermal-Energy Storage for Tropical Cities",
  "Automated Auditing of Municipal Building Codes to Mandate Passive Ventilation and Solar Shading",
  "Early Warning SMS Alerts Delivering Hyper-Local Heat-Health Protection Advice to Elderly and Pregnant Residents",
  "Computer Vision Identification of Heat-Trapping Asphalt Parking Lots Suitable for Green Pocket-Park Conversion",
  "Evaluating Energy-Poverty Trade-Offs: Cooling Access vs. Electricity Affordability in Low-Income Households",
  "Open-Source Urban Microclimate Digital Twins Helping Secondary Cities Plan Heat-Resilient Zoning",
  "AI-Assisted Urban Wind-Corridor Modeling to Preserve Sea-Breeze Ventilation in Coastal Megacities",
  "Predictive Maintenance of Public Drinking-Water Fountains and Shade Structures During Peak Summer Heat",
  "Studying Labor Productivity Losses from Extreme Urban Heat Using Anonymized Mobility and Economic Data",
  "AI-Driven Parametric Heat-Wave Insurance Payouts Triggered by Neighborhood Wet-Bulb Temperature Thresholds",
  "Multilingual Community Engagement Tools Co-Designing Neighborhood Cooling Action Plans with Residents",
  "Auditing Green-Infrastructure Investments to Prevent Heat-Adaptation Gentrification",
  "Policy Frameworks for Declaring Urban Heat a Public Health Priority Backed by Open Climate AI"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2941 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c148-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_148_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_148_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 148 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
