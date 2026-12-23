import { ProjectInstrumentConfig } from '../types/projectInstruments';
import { Cluster91ConfigSpec, buildCluster91Config } from './cluster91Archetypes';

const SPECS_B: Cluster91ConfigSpec[] = Array.from({ length: 25 }, (_, i) => {
  const idx = i + 26;
  const n = 4501 + idx - 1;
  const archetypes: ('precision_robotics_autonomous_systems' | 'genomics_epigenetics_heat_tolerance' | 'rumen_microbiology_methane_mitigation' | 'blockchain_traceability_ethical_markets' | 'master_synthesis_planetary_horizons')[] = [
    'precision_robotics_autonomous_systems',
    'genomics_epigenetics_heat_tolerance',
    'rumen_microbiology_methane_mitigation',
    'blockchain_traceability_ethical_markets',
    'master_synthesis_planetary_horizons',
  ];
  const archetype = archetypes[i % archetypes.length];
  return {
    slug: '/c91-study-' + idx + '.html',
    archetype,
    gapHint: 'Advanced scaling in genomic breeding & heat tolerance requires robust long-term validation.',
    questionHint: 'What are the long-term systemic impacts of study protocol ' + idx + '?',
    hypothesisHint: 'Integrated deployment delivers lasting resilience, carbon safety, and SROI gains.',
    sampleADefault: 'Extended field trial cohort and multi-parameter telemetry audit across ' + n,
    sampleBDefault: 'Systemic resilience, verified SROI, and long-term stability',
  };
});

export const CONFIGS_CLUSTER91_PART_B: Record<string, ProjectInstrumentConfig> = Object.fromEntries(
  SPECS_B.map((s) => [s.slug, buildCluster91Config(s)])
);
