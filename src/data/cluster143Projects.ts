import { ResearchProject } from '../types/research';

export const CLUSTER_143_LABEL =
  'Cluster 143: AI for Community Health Workers, Tele-Diagnostics & Rural Primary Care (2841–2860)';

export const CLUSTER_143_SHORT_LABEL = 'Cluster 143: Community Health & Tele-Diagnostics (2841–2860)';

export const CLUSTER_143_DESCRIPTION =
  'Twenty specialized research workspaces delivering offline-first triage, acoustic auscultation, mobile telemedicine, and rural health diagnostics.';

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
  "Offline-First Clinical Triage Assistants Guiding Village Health Cadres Through Pediatric Fever and Pneumonia",
  "Smartphone Computer Vision for Reading Dipstick Urinalysis and Blood-Glucose Strips Under Variable Lighting",
  "AI-Assisted Acoustic Auscultation: Detecting Wheezes and Crackles in Childhood Respiratory Infections",
  "Predictive Stock-Out Forecasting for Essential Obstetric and Pediatric Drugs in Remote Island Clinics",
  "Multilingual Voice-to-Structured-Note Tools Allowing Community Health Workers to Log Home Visits Hands-Free",
  "Geospatial AI Routing for Mobile Immunization Teams Reaching Zero-Dose Children in Scattered Settlements",
  "Automated Quality-Control Audits of Community Health Worker Diagnostic Accuracy Using Anonymized Logs",
  "AI-Driven Early Detection of Diabetic Foot Ulcers via Smartphone Thermal and RGB Imaging",
  "Culturally Grounded Conversational Agents Supporting Tuberculosis Patients Through Multi-Month DOTS Therapy",
  "Simulating Hub-and-Spoke Telemedicine Networks to Minimize Patient Travel Costs in Rural Districts",
  "Edge-AI Portable Hemoglobinometers for Non-Invasive Anemia Screening in Adolescent Girls and Pregnant Women",
  "Automated Translation of Specialist Tele-Consultation Advice into Plain-Language Care Plans for Families",
  "Predictive Modeling of Seasonal Malnutrition and Diarrheal Surges to Pre-Position Oral Rehydration Salts",
  "Open-Source Training Simulators Preparing Rural Health Volunteers for Obstetric and Trauma Emergencies",
  "Privacy-Preserving Longitudinal Maternal-Child Health Cards Synced Over Intermittent Cellular Connections",
  "Auditing Algorithmic Bias in Automated Symptom Checkers Across Rural Dialects and Cultural Idioms",
  "AI-Assisted Workload Balancing and Burnout Prevention for Overstretched Village Midwives",
  "Computer Vision Verification of Cold-Chain Vaccine Vial Monitors (VVMs) Prior to Rural Administration",
  "Evaluating Cost-Effectiveness and Health Equity Gains of AI-Augmented Community Health Programs",
  "Governance Standards for Accountable, Human-Supervised AI in Public Primary Healthcare"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2841 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c143-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_143_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_143_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 143 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
