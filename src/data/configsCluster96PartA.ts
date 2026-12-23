import { ProjectInstrumentConfig } from '../types/projectInstruments';
import { Cluster96ConfigSpec, buildCluster96Config } from './cluster96Archetypes';

const SPECS_A: Cluster96ConfigSpec[] = Array.from({ length: 25 }, (_, i) => {
  const n = 4751 + i;
  const archetypes: ('precision_robotics_autonomous_systems' | 'genomics_epigenetics_heat_tolerance' | 'rumen_microbiology_methane_mitigation' | 'blockchain_traceability_ethical_markets' | 'master_synthesis_planetary_horizons')[] = [
    'precision_robotics_autonomous_systems',
    'genomics_epigenetics_heat_tolerance',
    'rumen_microbiology_methane_mitigation',
    'blockchain_traceability_ethical_markets',
    'master_synthesis_planetary_horizons',
  ];
  const archetype = archetypes[i % archetypes.length];
  return {
    slug: '/c96-study-' + (i + 1) + '.html',
    archetype,
    gapHint: 'Conventional methods in grand research synthesis & one health lack precision telemetry and verified data.',
    questionHint: 'How does protocol ' + (i + 1) + ' optimize outcomes in grand research synthesis & one health?',
    hypothesisHint: 'Advanced implementation achieves +25% efficiency gain and robust operational stability.',
    sampleADefault: 'Baseline control cohort and standard operational monitoring across ' + n,
    sampleBDefault: 'Optimized telemetry, verified gain +25%, and sustainable performance',
  };
});

export const CONFIGS_CLUSTER96_PART_A: Record<string, ProjectInstrumentConfig> = Object.fromEntries(
  SPECS_A.map((s) => [s.slug, buildCluster96Config(s)])
);
