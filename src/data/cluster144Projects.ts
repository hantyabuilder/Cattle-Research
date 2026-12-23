import { ResearchProject } from '../types/research';

export const CLUSTER_144_LABEL =
  'Cluster 144: AI for Inclusive STEM Education, Sign-Language Tech & Neurodiverse Learning (2861–2880)';

export const CLUSTER_144_SHORT_LABEL = 'Cluster 144: Inclusive STEM Education & Neurodiversity (2861–2880)';

export const CLUSTER_144_DESCRIPTION =
  'Twenty specialized research workspaces developing multimodal sign-language recognition, tactile STEM interfaces, and neuroadaptive educational environments.';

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
  "Real-Time Bidirectional Sign-Language Translation Systems Supporting Regional Sign Languages in Classrooms",
  "Automated Conversion of STEM Equations, Graphs, and Circuit Diagrams into Interactive Audio-Tactile Explainers",
  "Adaptive AI Learning Environments Tailored to Autistic, Dyslexic, and ADHD Cognitive Strengths",
  "Open-Source Speech-Recognition Models Fine-Tuned for Students with Stuttering and Articulation Differences",
  "AI-Assisted Lesson Differentiation Tools Helping Teachers Adapt Single-Grade Materials for Diverse Learners",
  "Gaze-Controlled and Switch-Accessible Coding Environments for Students with Severe Motor Impairments",
  "Automated Simplification of Dense Science Textbooks into Scaffolded, Plain-Language Study Guides",
  "Computer Vision Chemistry and Physics Lab Assistants Describing Visual Experiments Aloud for Blind Students",
  "Evaluating Algorithmic Bias in Automated Essay Scoring Against Neurodivergent and Non-Native Writing Styles",
  "AI-Powered Social-Story and Emotional-Regulation Companions for Neurodivergent Children in School",
  "Low-Cost 3D-Printable Tactile Manipulatives Generated Automatically by AI for Teaching Geometry and Biology",
  "Multilingual Parent-Advocacy Chatbots Helping Families Navigate Inclusive Education Rights and Accommodations",
  "Privacy-Preserving Learning Analytics Detecting Early Frustration or Sensory Overload Without Invasive Cameras",
  "Open-Source Sign-Language Avatar Datasets Co-Created with Deaf Educators and Linguists",
  "AI-Assisted Peer-Collaboration Matching Fostering Inclusive Group Work in Mainstream Classrooms",
  "Simulating School Accessibility Retrofits (Acoustics, Lighting, Ramps) to Maximize Student Inclusion",
  "Automated Captioning and Glossary Generation for Technical STEM Lectures in Low-Resource Languages",
  "Studying Long-Term Educational Attainment of Students Using Assistive AI Tools in Underfunded Schools",
  "Auditing Commercial EdTech Platforms for WCAG Accessibility and Disability Data Privacy Compliance",
  "Co-Designing Governance Principles for Disability-Led Inclusive Educational AI"
];

const SEEDS: Seed[] = ITEMS.map((item, i) => {
  const n = 2861 + i;
  const pillars: ResearchProject['pillarId'][] = ['pillar_1', 'pillar_2', 'pillar_3', 'pillar_4', 'pillar_5'];
  const pillarId = pillars[i % pillars.length];
  const shortTitle = item.length > 35 ? item.slice(0, 32) + '...' : item;
  return {
    clusterNum: n,
    slug: '/c144-study-' + (i + 1) + '.html',
    pillarId,
    title: item,
    shortTitle,
    summary: 'Evaluating advanced protocols, telemetry integration, and empirical outcomes for ' + item.toLowerCase() + '.',
    researchFocus: 'Investigating high-impact parameters, multi-capital SROI, and governance structures for ' + item.toLowerCase() + '.',
    primaryMetrics: ['Accuracy 96%', 'SROI 5.8:1', 'Verified Gain'],
  };
});

export const CLUSTER_144_PROJECTS: ResearchProject[] = SEEDS.map((seed) => ({
  index: seed.clusterNum,
  slug: seed.slug,
  id: seed.slug.replace(/^\//, '').replace(/\.html$/, ''),
  groupName: CLUSTER_144_LABEL,
  pillarId: seed.pillarId,
  title: seed.title,
  shortTitle: seed.shortTitle,
  summary: seed.summary,
  researchFocus: seed.researchFocus,
  primaryMetrics: seed.primaryMetrics,
  welcomeMessage: `Welcome to the Cluster 144 (#${seed.clusterNum}) research workspace for "${seed.title}". Use the 4 tailored Research Instruments tabs to design protocols, review literature, track performance metrics, and verify bioethics — or switch to AI Agent Chat.`,
  starterPrompts: [
    `Draft the abstract and theoretical framework for: ${seed.shortTitle}`,
    `Design the experimental protocol and telemetry parameters for ${seed.shortTitle}`,
    `Specify performance metrics and empirical gain targets centered on ${seed.primaryMetrics.join(', ')}`,
    `Synthesize conclusions, bioethical standards, and core literature references`,
  ],
}));
