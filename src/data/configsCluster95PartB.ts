import { ProjectInstrumentConfig } from '../types/projectInstruments';
import { Cluster95ConfigSpec, buildCluster95Config } from './cluster95Archetypes';

const SPECS_B: Cluster95ConfigSpec[] = Array.from({ length: 25 }, (_, i) => {
  const idx = i + 26;
  const n = 4701 + idx - 1;
  const archetypes: ('precision_robotics_autonomous_systems' | 'genomics_epigenetics_heat_tolerance' | 'rumen_microbiology_methane_mitigation' | 'blockchain_traceability_ethical_markets' | 'master_synthesis_planetary_horizons')[] = [
    'precision_robotics_autonomous_systems',
    'genomics_epigenetics_heat_tolerance',
    'rumen_microbiology_methane_mitigation',
    'blockchain_traceability_ethical_markets',
    'master_synthesis_planetary_horizons',
  ];
  const archetype = archetypes[i % archetypes.length];
  return {
    slug: '/c95-study-' + idx + '.html',
    archetype,
    gapHint: 'Advanced scaling in climate resilience & carbon mrv requires robust long-term validation.',
    questionHint: 'What are the long-term systemic impacts of study protocol ' + idx + '?',
    hypothesisHint: 'Integrated deployment delivers lasting resilience, carbon safety, and SROI gains.',
    sampleADefault: 'Extended field trial cohort and multi-parameter telemetry audit across ' + n,
    sampleBDefault: 'Systemic resilience, verified SROI, and long-term stability',
  };
});

export const CONFIGS_CLUSTER95_PART_B: Record<string, ProjectInstrumentConfig> = Object.fromEntries(
  SPECS_B.map((s) => [s.slug, buildCluster95Config(s)])
);
