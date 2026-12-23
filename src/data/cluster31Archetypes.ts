import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster31Archetype =
  | 'system_dynamics_herds'
  | 'agent_based_adoption'
  | 'econometric_policy_eval'
  | 'bioecon_climate_opt'
  | 'open_iam_toolkits';

export interface Cluster31ConfigSpec {
  slug: string;
  archetype: Cluster31Archetype;
  gapHint: string;
  questionHint: string;
  hypothesisHint: string;
  sampleADefault: string;
  sampleBDefault: string;
}

interface Tpl {
  hypothesisLabel: string;
  sampleALabel: string;
  sampleBLabel: string;
  literatureColumns: [InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef];
  upstream: { kicker: string; title: string; addLabel: string; columns: [InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef] };
  downstream: { kicker: string; title: string; addLabel: string; columns: [InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef, InstrumentColumnDef] };
  summaryMetrics: [MetricAggregation, MetricAggregation, MetricAggregation, MetricAggregation];
  defaultStakeholders: ProjectInstrumentConfig['defaultStakeholders'];
  defaultEthics: ProjectInstrumentConfig['defaultEthics'];
}

const ARCHETYPES: Record<Cluster31Archetype, Tpl> = {
  system_dynamics_herds: {
    hypothesisLabel: 'System Dynamics, Feedback Loop & Long-Horizon Shock Hypothesis',
    sampleALabel: 'Herd Growth / 10k-ha Nutrient / Aid Debt / Weed Control / Microgrid / Urban',
    sampleBLabel: 'Horizon Years, Stabilization %, Key Leverage Elasticities & R² Fit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / SD' },
      { key: 'struct', label: 'Core Feedback', type: 'text', placeholder: 'Stock-flow / loop' },
      { key: 'hor', label: 'Horizon', type: 'text', placeholder: '10–30 yrs' },
      { key: 'result', label: 'Finding', type: 'text', placeholder: '-45% default, 90% recyc.' },
      { key: 'gap', label: 'Assumption', type: 'text', placeholder: 'Linear response' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Stocks & Scenarios)',
      title: 'Scenario Runs, Horizon (yrs), State Vars & Calibration Log',
      addLabel: 'Add SD Scenario',
      columns: [
        { key: 'sdId', label: 'Scenario', type: 'text', placeholder: 'SD-01', mono: true },
        { key: 'horYr', label: 'Horizon (yrs)', type: 'number', placeholder: '20', min: '1' },
        { key: 'varN', label: 'State Vars (#)', type: 'number', placeholder: '18', min: '1' },
        { key: 'runN', label: 'Monte Carlo #', type: 'number', placeholder: '500', min: '1' },
        { key: 'kind', label: 'System', type: 'select', options: ['Herd / Debt-Trap', 'Nutrient / Weed Loop', 'Biogas Microgrid', 'Urban Food Shock'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Dynamics & Outcomes)',
      title: 'Risk/Gap/Diesel Cut, Validation R² % & Buffer/Target Level',
      addLabel: 'Add Output Run',
      columns: [
        { key: 'rnId', label: 'Policy / Year', type: 'text', placeholder: 'POL-B', mono: true },
        { key: 'baseVal', label: 'BAU Gap/Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Policy Gap/Risk', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'fitPct', label: 'Hist. Fit (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'levVal', label: 'Target / Buffer', type: 'number', placeholder: '14', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'horYr', label: 'Mean Horizon', unit: ' yr', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'runN', label: 'Sim Runs Total', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Gap / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'fitPct', label: 'Mean Hist. Fit', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'System-Dynamics Modeler Group', roleResponsibility: 'Causal-loop workshops, unit checks, and historical backcasting', coordinationCadence: 'Quarterly' },
      { organization: 'Ministry Strategy Planners', roleResponsibility: 'Scenario framing, subsidy levers, and emergency buffer stress-tests', coordinationCadence: 'Quarterly' },
      { organization: 'Field Farm & Co-Op Advisors', roleResponsibility: 'Sanity-checking biological lag times and behavioral feedbacks', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Black-Box Policy Advice', description: 'Every causal loop diagram shared transparently with non-modelers.' },
      { label: 'Expose Uncertainty Envelopes', description: 'Plots display P10–P90 Monte Carlo bands, never false single lines.' },
      { label: 'Test Unintended Rebounds', description: 'Models explicitly track herd rebound risks after efficiency gains.' },
      { label: 'Open-License Codebase', description: 'Equations and parameter tables posted freely for replication.' },
    ],
  },
  agent_based_adoption: {
    hypothesisLabel: 'Agent-Based Adoption, Disease, Migration, Norms & Market Hypothesis',
    sampleALabel: 'CH4 Additive / FMD Market / El Niño / FFS / Broker / Norm / EUDR / Co-Op',
    sampleBLabel: 'Tipping Adoption %, Spread/Loss Cut %, Convergence % & Agent Count',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., JASSS / Prev. Vet.' },
      { key: 'abm', label: 'Agent Rule', type: 'text', placeholder: 'Social / Market / Herd' },
      { key: 'nAg', label: 'Pop. Size', type: 'text', placeholder: '500–20,000 agents' },
      { key: 'gain', label: 'Tipping / Cut', type: 'text', placeholder: '72% adopt, R0 -58%' },
      { key: 'gap', label: 'Calibration', type: 'text', placeholder: 'Network weights' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Agents & Networks)',
      title: 'Agent Pop., Network Degree, Replicates & Domain Log',
      addLabel: 'Add ABM World',
      columns: [
        { key: 'abId', label: 'World / Run', type: 'text', placeholder: 'ABM-01', mono: true },
        { key: 'agtN', label: 'Agents (n)', type: 'number', placeholder: '2000', min: '10' },
        { key: 'repN', label: 'Replicates (#)', type: 'number', placeholder: '100', min: '1' },
        { key: 'stepN', label: 'Steps (d/mo)', type: 'number', placeholder: '365', min: '1' },
        { key: 'kind', label: 'Behavior', type: 'select', options: ['Additive / FFS / EUDR', 'FMD / Norms / Co-Op', 'El Niño Migration', 'Broker vs. Auction'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Emergence & Tipping)',
      title: 'Spread/Loss/Spread Cut, Adopt/Pass % & Tipping Threshold',
      addLabel: 'Add Experiment',
      columns: [
        { key: 'exId', label: 'Treatment', type: 'text', placeholder: 'TIP-25', mono: true },
        { key: 'baseVal', label: 'Null Loss/Cases', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Intervention Val', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'adpPct', label: 'Adopt / Comply %', type: 'number', placeholder: '76', step: '0.5', min: '0', max: '100' },
        { key: 'tipVal', label: 'Tipping (%/$)', type: 'number', placeholder: '22', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'agtN', label: 'Agents Simulated', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'repN', label: 'Replicates Total', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Case Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adpPct', label: 'Mean Adopt / Comply', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'ABM & Complexity Scientists', roleResponsibility: 'ODD protocol documentation, stochastic replicates, and sensitivity sweeps', coordinationCadence: 'Monthly' },
      { organization: 'Behavioral & Extension Teams', roleResponsibility: 'Calibrating real social-norm, peer-trust, and auction rules from field', coordinationCadence: 'Quarterly' },
      { organization: 'Disease & Market Regulators', roleResponsibility: 'Testing market-closure timing and non-exclusionary EUDR rules', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Honor Heterogeneous Smallholders', description: 'Agents represent diverse wealth/land statuses, never cloned averages.' },
      { label: 'Avoid Exclusion Traps', description: 'EUDR/auction simulations flag poor farmer drop-out risks explicitly.' },
      { label: 'Full ODD Reproducibility', description: 'Agent decision rules published cleanly following ODD standards.' },
      { label: 'Participatory Validation', description: 'Outputs checked with village leaders before driving policies.' },
    ],
  },
  econometric_policy_eval: {
    hypothesisLabel: 'Econometric, Game Theory, Macro, Elasticity & WTP Hypothesis',
    sampleALabel: 'Youth Exit / Pricing / Macro / Cold-vs-Road / Stunting / Tariff / WTP',
    sampleBLabel: 'Causal Elasticity, BCR ×, Stat Significance, Welfare Δ & Sample N',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Am. J. Agric. Econ.' },
      { key: 'idStr', label: 'ID Strategy', type: 'text', placeholder: 'IV / DiD / CGE / DCE' },
      { key: 'data', label: 'Panel / N', type: 'text', placeholder: '5–20 yrs / N=2k' },
      { key: 'eff', label: 'Effect / Elast.', type: 'text', placeholder: 'BCR 2.8×, +11% p<0.01' },
      { key: 'gap', label: 'Threat', type: 'text', placeholder: 'Endogeneity / spill' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Datasets & Specifications)',
      title: 'Obs. Sample, Panel Years, Estimators & Domain Log',
      addLabel: 'Add Model Spec',
      columns: [
        { key: 'spId', label: 'Spec / Table', type: 'text', placeholder: 'MOD-01', mono: true },
        { key: 'obsN', label: 'Obs. (N)', type: 'number', placeholder: '3200', min: '1' },
        { key: 'yrN', label: 'Panel Yrs', type: 'number', placeholder: '10', min: '1' },
        { key: 'ctrlN', label: 'Controls (#)', type: 'number', placeholder: '14', min: '0' },
        { key: 'kind', label: 'Method', type: 'select', options: ['Panel IV / DiD', 'Game Theory / CGE', 'Choice / WTP', 'Endowment / SROI'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Effects & Robustness)',
      title: 'Gap/Price/Cost Cut, R² / Power % & BCR × / Elasticity',
      addLabel: 'Add Estimate Row',
      columns: [
        { key: 'esId', label: 'Outcome / Arm', type: 'text', placeholder: 'EST-A', mono: true },
        { key: 'baseVal', label: 'Control / Ref', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated / Policy', type: 'number', placeholder: '72', step: '0.5', min: '0' },
        { key: 'pwrPct', label: 'Robust / R² %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: 'BCR / SROI (×)', type: 'number', placeholder: '2.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'obsN', label: 'Total Obs. (N)', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'yrN', label: 'Mean Panel Yrs', unit: ' yr', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Effect Shift Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcrX', label: 'Mean BCR / SROI', unit: ' ×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Agricultural Economists', roleResponsibility: 'Pre-registered identification strategies, placebo checks, and cluster SEs', coordinationCadence: 'Monthly' },
      { organization: 'Treasury & Trade Analysts', roleResponsibility: 'Tariff CPI pass-through, fiscal subsidy shifts, and SROI comparisons', coordinationCadence: 'Quarterly' },
      { organization: 'Household Survey Teams', roleResponsibility: 'De-identified longitudinal income, stunting, and WTP data collection', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'No Correlation-as-Causation', description: 'Non-experimental estimates clearly state identification limits.' },
      { label: 'Hypothetical-Bias Checks in WTP', description: 'Choice surveys apply cheap-talk scripts preventing inflated premiums.' },
      { label: 'Report Null Results Honestly', description: 'Zero p-hacking; ineffective tariffs or subsidies reported transparently.' },
      { label: 'De-Identified Microdata', description: 'Survey panels strip personal IDs before open replication archives.' },
    ],
  },
  bioecon_climate_opt: {
    hypothesisLabel: 'Bio-Economic Optimization, Climate, Water, Soil & Genetics Hypothesis',
    sampleALabel: 'Self-Suff. / Water Basin / Slaughter DP / Tree C / Genetics / Heat / VCM',
    sampleBLabel: 'Net Margin/NPV +%, GHG/Water/Loss Cut %, Opt. Target & Sensitivity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Clim. Change / Sci.' },
      { key: 'mod', label: 'Core Engine', type: 'text', placeholder: 'DP / RothC / CMIP6 / p-Med' },
      { key: 'scen', label: 'Scenarios', type: 'text', placeholder: 'SSP2-4.5 / $30–80' },
      { key: 'gain', label: 'Key Result', type: 'text', placeholder: '+$64/hd, -42% L/kg' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Param drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Optimization & Scenarios)',
      title: 'Regions/Breeds, Climate Paths, Iterations & Engine Log',
      addLabel: 'Add Bio-Econ Run',
      columns: [
        { key: 'beId', label: 'Region / Run', type: 'text', placeholder: 'OPT-01', mono: true },
        { key: 'regN', label: 'Sites / Breeds', type: 'number', placeholder: '12', min: '1' },
        { key: 'scenN', label: 'Scenarios (#)', type: 'number', placeholder: '6', min: '1' },
        { key: 'horYr', label: 'Horizon (yrs)', type: 'number', placeholder: '30', min: '1' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['DP / Forage / Hub Opt.', 'Water / SOC / Heat / Mine', 'Genetics / Rare Breed', 'Biorefinery / VCM / Vax'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Efficiency & Risk)',
      title: 'Loss/Water/GHG Cut, Feasibility % & IRR / Net $/hd',
      addLabel: 'Add Optimal Point',
      columns: [
        { key: 'opId', label: 'Regime', type: 'text', placeholder: 'OPT-B', mono: true },
        { key: 'baseVal', label: 'BAU Cost/Loss/H2O', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Optimal Val', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'feasPct', label: 'Feasible / Ne Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'irrVal', label: 'IRR % / +$/hd', type: 'number', placeholder: '24', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'scenN', label: 'Scenarios Run', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'horYr', label: 'Mean Horizon', unit: ' yr', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'feasPct', label: 'Mean Feasibility', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biophysical & Climate Labs', roleResponsibility: 'CMIP6 bias correction, RothC soil inputs, and genetic ΔF formulas', coordinationCadence: 'Quarterly' },
      { organization: 'Operations & Ag-Eng Teams', roleResponsibility: 'DP/MIP hub solvers, slaughter timing curves, and vaccine allocations', coordinationCadence: 'Monthly' },
      { organization: 'Carbon & Green Finance Desks', roleResponsibility: 'VCM price stress-tests, MRV fee realism, and bankable IRR floors', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Realistic Tropical Parameters', description: 'Temperate temperate-cow curves never copied blindly onto tropical herds.' },
      { label: 'Include Transaction/MRV Fees', description: 'Carbon and bio-refinery IRRs deduct full auditing overhead honestly.' },
      { label: 'Protect Biodiversity Baselines', description: 'Tree/mining models avoid native grassland or peat displacement.' },
      { label: 'Triage Equity in Vaccines', description: 'Epidemic allocation models protect poor smallholder herds explicitly.' },
    ],
  },
  open_iam_toolkits: {
    hypothesisLabel: 'Open-Source Modeling Toolkit & Master Tropical IAM Hypothesis',
    sampleALabel: 'Open SD Policy Toolkit / Master Tropical Livestock & Land IAM',
    sampleBLabel: 'Modules Coupled, Analyst Time Cut %, Net-Zero/BCR Path & Open License',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Environ. Model. Softw.' },
      { key: 'stack', label: 'Open Engine', type: 'text', placeholder: 'Python / PySD / IAM' },
      { key: 'mods', label: 'Sectors', type: 'text', placeholder: 'Herd+Land+Econ+Health' },
      { key: 'gain', label: 'Adoption', type: 'text', placeholder: '-70% build time, MIT' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Data upkeep' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Modules & Releases)',
      title: 'Coupled Modules, Partner Agencies, Tests Passed & License Log',
      addLabel: 'Add IAM Module',
      columns: [
        { key: 'mdId', label: 'Module / Pkg', type: 'text', placeholder: 'IAM-01', mono: true },
        { key: 'modN', label: 'Sub-Models (#)', type: 'number', placeholder: '12', min: '1' },
        { key: 'orgN', label: 'Agencies (#)', type: 'number', placeholder: '8', min: '0' },
        { key: 'tstPct', label: 'Tests Pass %', type: 'number', placeholder: '96', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['Open SD Toolkit', 'Coupled Land–Climate', 'Economy–Nutrition', 'Master IAM Core'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Policy Speed & Net-Zero)',
      title: 'Cost/Time/GHG Cut, Replicability % & 2050 BCR ×',
      addLabel: 'Add Pathway Run',
      columns: [
        { key: 'pwId', label: 'Pathway', type: 'text', placeholder: 'NZ-2050', mono: true },
        { key: 'baseVal', label: 'Consultant Cost/GHG', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Open IAM Val', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'repPct', label: 'Replicable (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: '2050 BCR (×)', type: 'number', placeholder: '3.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'modN', label: 'Total Sub-Models', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'orgN', label: 'Partner Agencies', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / GHG Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcrX', label: 'Mean 2050 BCR', unit: ' ×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'National Policy Analytics Units', roleResponsibility: 'Running open notebooks, local parameter swaps, and cabinet briefs', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Science Software Maintainers', roleResponsibility: 'Unit testing, semantic versioning, and reproducible Docker builds', coordinationCadence: 'Monthly' },
      { organization: 'Cross-Sector Advisory Council', roleResponsibility: 'Co-reviewing climate, nutrition, water, and equity IAM trade-offs', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Public-Good Open License', description: 'Zero proprietary lock-in; ministries audit and fork every line freely.' },
      { label: 'Honest Model Limits Banner', description: 'Dashboards surface key assumptions alongside every 2050 chart.' },
      { label: 'Local Analyst Capacity First', description: 'Toolkits ship with local-language tutorials eliminating foreign reliance.' },
      { label: 'Equitable Trade-Off Transparency', description: 'Winners, losers, and transition costs shown openly across farm tiers.' },
    ],
  },
};

export function buildCluster31Config(spec: Cluster31ConfigSpec): ProjectInstrumentConfig {
  const tpl = ARCHETYPES[spec.archetype];
  return {
    slug: spec.slug,
    problemLabels: {
      gapPlaceholder: spec.gapHint,
      questionPlaceholder: spec.questionHint,
      hypothesisLabel: tpl.hypothesisLabel,
      hypothesisPlaceholder: spec.hypothesisHint,
      sampleALabel: tpl.sampleALabel,
      sampleADefault: spec.sampleADefault,
      sampleBLabel: tpl.sampleBLabel,
      sampleBDefault: spec.sampleBDefault,
    },
    literatureColumns: tpl.literatureColumns,
    upstream: tpl.upstream,
    downstream: tpl.downstream,
    summaryMetrics: tpl.summaryMetrics,
    defaultStakeholders: tpl.defaultStakeholders,
    defaultEthics: tpl.defaultEthics,
  };
}
