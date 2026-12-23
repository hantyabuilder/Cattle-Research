import { ProjectInstrumentConfig } from '../types/projectInstruments';
import { Cluster93ConfigSpec, buildCluster93Config } from './cluster93Archetypes';

const SPECS_A: Cluster93ConfigSpec[] = Array.from({ length: 25 }, (_, i) => {
  const n = 4601 + i;
  const archetypes: ('precision_robotics_autonomous_systems' | 'genomics_epigenetics_heat_tolerance' | 'rumen_microbiology_methane_mitigation' | 'blockchain_traceability_ethical_markets' | 'master_synthesis_planetary_horizons')[] = [
    'precision_robotics_autonomous_systems',
    'genomics_epigenetics_heat_tolerance',
    'rumen_microbiology_methane_mitigation',
    'blockchain_traceability_ethical_markets',
    'master_synthesis_planetary_horizons',
  ];
  const archetype = archetypes[i % archetypes.length];
  return {
    slug: '/c93-study-' + (i + 1) + '.html',
    archetype,
    gapHint: 'Conventional methods in blockchain traceability & ethical markets lack precision telemetry and verified data.',
    questionHint: 'How does protocol ' + (i + 1) + ' optimize outcomes in blockchain traceability & ethical markets?',
    hypothesisHint: 'Advanced implementation achieves +25% efficiency gain and robust operational stability.',
    sampleADefault: 'Baseline control cohort and standard operational monitoring across ' + n,
    sampleBDefault: 'Optimized telemetry, verified gain +25%, and sustainable performance',
  };
});

export const CONFIGS_CLUSTER93_PART_A: Record<string, ProjectInstrumentConfig> = Object.fromEntries(
  SPECS_A.map((s) => [s.slug, buildCluster93Config(s)])
);
