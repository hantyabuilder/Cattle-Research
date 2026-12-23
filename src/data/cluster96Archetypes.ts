import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster96Archetype =
  | 'precision_robotics_autonomous_systems'
  | 'genomics_epigenetics_heat_tolerance'
  | 'rumen_microbiology_methane_mitigation'
  | 'blockchain_traceability_ethical_markets'
  | 'master_synthesis_planetary_horizons';

export interface Cluster96ConfigSpec {
  slug: string;
  archetype: Cluster96Archetype;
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

const ARCHETYPES: Record<Cluster96Archetype, Tpl> = {
  precision_robotics_autonomous_systems: {
    hypothesisLabel: 'Cluster 96 Precision Robotics, Autonomous Feeders, Computer Vision Weight Estimation & Smart Herding Hypothesis',
    sampleALabel: 'Autonomous Feeder / Vision Weight / Drone Survey / Robotic Parlor / Smart Collar',
    sampleBLabel: 'Labor OPEX -55%, Weight Accuracy 98%, Uptime 99.8% & Efficiency +40%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric. / Precision Agric.' },
      { key: 'sys', label: 'Robotic & Automation Architecture', type: 'text', placeholder: 'Solar rover / Vision scale / Drone scan / Robotic arm' },
      { key: 'metric', label: 'Operational & Animal Metric', type: 'text', placeholder: 'Labor hours / Weight kg / Area ha / Throughput' },
      { key: 'gain', label: 'Automation Gain Δ', type: 'text', placeholder: 'Labor -55%, Accuracy +35%, Efficiency +40%' },
      { key: 'gap', label: 'Technical Friction', type: 'text', placeholder: 'Dust obstruction on optical lenses and battery degradation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Robotic Fleet, Autonomous Feeder & Sensor Telemetry)',
      title: 'Unit / Robot ID, Fleet Units (#), Daily Feed Distributed (kg), Battery Uptime % & Track',
      addLabel: 'Add Robotic & Autonomous Node',
      columns: [
        { key: 'rbId', label: 'Unit / Robot ID', type: 'text', placeholder: 'ROB-01', mono: true },
        { key: 'unitsN', label: 'Active Robotic Units (#)', type: 'number', placeholder: '12', min: '1' },
        { key: 'feedKg', label: 'Daily Autonomous Feed Distributed (kg/d)', type: 'number', placeholder: '2500', step: '50', min: '100' },
        { key: 'batPct', label: 'Average Battery Uptime %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Robotic & Autonomous Track', type: 'select', options: ['Autonomous Solar Feed Carts & Trough Fillers', 'Computer Vision Liveweight & Body Condition Estimators', 'Drone Multispectral Pasture Mapping & Biomass Scans', 'Robotic Milking Parlors & Autonomous Health Scanners'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Labor Savings, Weight Precision & Throughput Gains)',
      title: 'Baseline Labor Hours/Wk, Robotic Labor Hours/Wk, Weighing Error % & Daily Throughput',
      addLabel: 'Add Robotic Performance Audit',
      columns: [
        { key: 'prId', label: 'Paddock / Barn ID', type: 'text', placeholder: 'PRD-01', mono: true },
        { key: 'baseVal', label: 'Baseline Manual Labor Hours/Week', type: 'number', placeholder: '160', step: '5', min: '10' },
        { key: 'endVal', label: 'Automated Robotic Labor Hours/Week', type: 'number', placeholder: '45', step: '2', min: '5' },
        { key: 'errPct', label: 'Computer Vision Weight Error Rate %', type: 'number', placeholder: '1.8', step: '0.2', min: '0', max: '10' },
        { key: 'thruN', label: 'Daily Cow Processing Throughput (cows/hr)', type: 'number', placeholder: '120', step: '5', min: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'unitsN', label: 'Total Robotic & Autonomous Units Deployed', unit: ' units', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Manual Labor Hours Reduction Δ' },
      { kind: 'avg', source: 'downstream', key: 'errPct', label: 'Mean Computer Vision Weight Accuracy Error', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'batPct', label: 'Mean Autonomous System Battery Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agricultural Robotics & Automation Engineers', roleResponsibility: 'Designing ruggedized solar-powered autonomous rovers and optical weight sensors', coordinationCadence: 'Quarterly' },
      { organization: 'Farm Operations & Livestock Managers', roleResponsibility: 'Integrating robotic feeders and drone surveys into daily rotational grazing schedules', coordinationCadence: 'Monthly' },
      { organization: 'Software Telemetry & AI Developers', roleResponsibility: 'Maintaining edge-AI vision models and real-time cloud data synchronization dashboards', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Augment Human Farm Labor Rather Than Displacing Local Rural Workforce', description: 'Robots must eliminate tedious drudgery while elevating workers into skilled robotic technicians.' },
      { label: 'Maintain Absolute Failsafe Manual Overrides on All Autonomous Machinery', description: 'Ensure human operators can immediately halt any autonomous rover or feeder for animal safety.' },
      { label: 'Protect Livestock Welfare Above Autonomous Processing Speed', description: 'Never rush cattle through robotic stalls or automated sorting gates at the expense of calm handling.' },
      { label: 'Publish Open-Source Robot Firmware Specifications for Global Smallholder Access', description: 'Democratize precision ag-robotics blueprints so developing cooperatives can build affordable units.' },
    ],
  },
  genomics_epigenetics_heat_tolerance: {
    hypothesisLabel: 'Cluster 96 Genomic Selection, Epigenetic Adaptation, Heat Tolerance Markers & Disease Resistance Hypothesis',
    sampleALabel: 'Genomic SNP Panel / Epigenetic Heat Mark / Parasite Resistance / Milk Polymorphism / Horn Editing',
    sampleBLabel: 'Heat Tolerance +40%, Calving Rate +18%, Genetic Gain 2.4x & Parasite Resistance +50%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Genet. Sel. Evol.' },
      { key: 'gen', label: 'Genomic & Epigenetic Trait', type: 'text', placeholder: 'SNP chip / Heat tolerance / Tick resistance / Casein' },
      { key: 'param', label: 'Phenotypic Parameter', type: 'text', placeholder: 'Rectal temp / Milk yield / DMI / Survival rate' },
      { key: 'gain', label: 'Genetic Gain Δ', type: 'text', placeholder: 'Tolerance +40%, Gain 2.4x, Tick resistance +50%' },
      { key: 'gap', label: 'Genomic Gap', type: 'text', placeholder: 'Genotyping costs and complex polygenic trait predictability in tropics' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Genomic Profiling, Epigenetic Screening & Breeding Sire Selection)',
      title: 'Herd / Cohort ID, Animals Genotyped (#), SNP Density (k), Breeding Value Index & Track',
      addLabel: 'Add Genomic & Breeding Node',
      columns: [
        { key: 'gnId', label: 'Cohort ID', type: 'text', placeholder: 'GEN-01', mono: true },
        { key: 'animN', label: 'Animals Genotyped (#)', type: 'number', placeholder: '450', min: '10' },
        { key: 'snpK', label: 'Genomic SNP Chip Density (k)', type: 'number', placeholder: '50', step: '10', min: '10' },
        { key: 'bvIdx', label: 'Calculated Breeding Value Index (EBV)', type: 'number', placeholder: '128', step: '2', min: '80' },
        { key: 'kind', label: 'Genomic & Breeding Track', type: 'select', options: ['Genomic Selection for Tropical Heat Tolerance', 'Epigenetic Adaptation & Calves Prenatal Stress Memory', 'Tick & Parasite Resistance Genetic Marker Discovery', 'Milk Protein Polymorphism & Metabolic Efficiency'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Tolerance Gains, Fertility Boost & Disease Resistance)',
      title: 'Baseline Heat Stress Drop (units), Genomic Heat Drop, Baseline Calv % & Genomic Calv %',
      addLabel: 'Add Genomic Performance Audit',
      columns: [
        { key: 'trId', label: 'Sire Line / Breed', type: 'text', placeholder: 'SIR-01', mono: true },
        { key: 'baseVal', label: 'Conventional Herd Heat Respiration Rate (bpm)', type: 'number', placeholder: '85', step: '2', min: '30' },
        { key: 'endVal', label: 'Genomically Selected Heat Respiration Rate (bpm)', type: 'number', placeholder: '52', step: '2', min: '20' },
        { key: 'fertBst', label: 'Genomic Calving Rate Improvement %', type: 'number', placeholder: '18', step: '1', min: '0', max: '60' },
        { key: 'tickDrp', label: 'Tick Infestation Load Reduction %', type: 'number', placeholder: '58', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'animN', label: 'Total Animals Genotyped & Profiled', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Respiration Heat Stress Rate Improvement Δ' },
      { kind: 'avg', source: 'upstream', key: 'bvIdx', label: 'Mean Breeding Value Index (EBV)', unit: ' pts', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'fertBst', label: 'Mean Calving Rate Enhancement', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Animal Geneticists & Molecular Biologists', roleResponsibility: 'Sequencing DNA, calculating genomic breeding values, and identifying heat tolerance SNPs', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Breeding Cooperatives & Artificial Insemination Hubs', roleResponsibility: 'Distributing elite heat-tolerant semen straws to rural smallholder dairy farmers', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Epidemiologists & Field Recorders', roleResponsibility: 'Logging phenotypic heat stress, tick scores, and milk yield performance across cohorts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Protect Indigenous Dairy Breeds While Selectively Improving Climate Resilience', description: 'Honor and preserve foundational tropical cattle genetics rather than erasing native livestock heritage.' },
      { label: 'Ensure Transparent, Non-Discriminatory Access to Elite Genomic Sires for Smallholders', description: 'Prevent monopolistic breeding corporations from locking out grassroots dairy cooperatives.' },
      { label: 'Prioritize Animal Health, Longevity, and Well-Being Over Extreme Single-Trait Selection', description: 'Never breed for high milk output at the expense of cow structural soundness, fertility, and immunity.' },
      { label: 'Adhere to Strict Bioethical Standards in All Genomic and Marker-Assisted Research', description: 'Maintain transparent institutional animal care and use committee (IACUC) oversight on all trials.' },
    ],
  },
  rumen_microbiology_methane_mitigation: {
    hypothesisLabel: 'Cluster 96 Asparagopsis Seaweed, 3-NOP Inhibitors, Ruminal Methanogen Profiling & Methane Mitigation Hypothesis',
    sampleALabel: 'Asparagopsis Seaweed / 3-NOP Additive / Metagenomic Rumen / VFA Ratio Scan / Methanogen Drop',
    sampleBLabel: 'Methane Reduction -82%, Feed Efficiency +14%, VFA Propionate +22% & Archaeal Load -75%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Anim. Sci. / Anim. Feed Sci. Technol.' },
      { key: 'add', label: 'Methane Mitigating Additive', type: 'text', placeholder: 'Asparagopsis taxiformis / 3-NOP / Tannin extract' },
      { key: 'metric', label: 'Enteric Fermentation Metric', type: 'text', placeholder: 'CH4 g/kg DMI / Acetate:Propionate / Microbiome diversity' },
      { key: 'gain', label: 'Mitigation Gain Δ', type: 'text', placeholder: 'CH4 -82%, Propionate +22%, DMI stable' },
      { key: 'gap', label: 'Inhibitor Friction', type: 'text', placeholder: 'Bromoform stability in storage and palatability adjustment' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Seaweed Supplements, 3-NOP Dosing & Rumen Sampling)',
      title: 'Trial / Herd ID, Cows Dosed (#), Additive Dose Rate (g/day), Rumen pH & Track',
      addLabel: 'Add Methane Mitigation Node',
      columns: [
        { key: 'mhId', label: 'Trial ID', type: 'text', placeholder: 'MTH-01', mono: true },
        { key: 'cowsN', label: 'Cows Dosed (#)', type: 'number', placeholder: '80', min: '5' },
        { key: 'doseG', label: 'Daily Additive Dose (g/d per cow)', type: 'number', placeholder: '55', step: '5', min: '5' },
        { key: 'rumPh', label: 'Mean Rumen Fermentation pH', type: 'number', placeholder: '6.4', step: '0.1', min: '5.5', max: '7.5' },
        { key: 'kind', label: 'Methane & Ruminal Microbiology Track', type: 'select', options: ['Asparagopsis Seaweed Enteric Methane Suppression', '3-NOP (Bovaer) Feed Additive Dosage Optimization', 'Ruminal Archaeal Metagenomic Population Profiling', 'Volatile Fatty Acid (VFA) Shift & Propionate Enhancement'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Methane Flux Reductions & Feed Efficiency Boosts)',
      title: 'Baseline CH4 (g/kg DMI), Mitigated CH4 (g/kg DMI), Feed Efficiency Gain % & Archaeal Reduction %',
      addLabel: 'Add Methane Reduction Audit',
      columns: [
        { key: 'shId', label: 'Group / Pen ID', type: 'text', placeholder: 'PEN-01', mono: true },
        { key: 'baseVal', label: 'Baseline Enteric Methane (g/kg DMI)', type: 'number', placeholder: '22.4', step: '0.5', min: '10' },
        { key: 'endVal', label: 'Inhibitor-Treated Enteric Methane (g/kg DMI)', type: 'number', placeholder: '4.8', step: '0.2', min: '1' },
        { key: 'effBst', label: 'Feed Conversion Efficiency Gain %', type: 'number', placeholder: '14', step: '1', min: '0', max: '40' },
        { key: 'archDrp', label: 'Methanogenic Archaea Population Drop %', type: 'number', placeholder: '75', step: '2', min: '10', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowsN', label: 'Total Cows Enrolled in Methane Mitigation Trials', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Enteric Methane Emission Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'doseG', label: 'Mean Daily Additive Dosing Rate', unit: ' g/d', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'effBst', label: 'Mean Feed Conversion Efficiency Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminal Microbiologists & Animal Nutritionists', roleResponsibility: 'Analyzing volatile fatty acids, gas chromatography, and 16S rRNA rumen metagenomes', coordinationCadence: 'Quarterly' },
      { organization: 'Seaweed Cultivators & Additive Manufacturers', roleResponsibility: 'Producing stable, standardized *Asparagopsis* and 3-NOP feed premixes for dairy farms', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Farm Herd Managers', roleResponsibility: 'Administering precise daily feed additive doses through automated TMR mixing wagons', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Never Compromise Rumen Health or Animal Welfare When Reducing Enteric Methane', description: 'Ensure feed additives maintain optimal rumen pH, fiber digestion, and animal vitality.' },
      { label: 'Sustainably Harvest or Cultivate Seaweed Inhibitors Without Damaging Marine Ecosystems', description: 'Strictly utilize land-based aquaculture or certified regenerative marine kelp farms for seaweed inputs.' },
      { label: 'Share Methane Mitigation Protocols Openly With Global Smallholder Dairy Farmers', description: 'Democratize climate-smart feeding innovations so smallholders can participate in carbon markets.' },
      { label: 'Publish Transparent, Peer-Reviewed Emissions Reduction Data Without Greenwashing Inflation', description: 'Verify all enteric methane reductions using certified respiration chambers and SF6 tracer techniques.' },
    ],
  },
  blockchain_traceability_ethical_markets: {
    hypothesisLabel: 'Cluster 96 Blockchain Provenance, Carbon-Neutral Dairy Certification, Consumer Premium & Fair Trade Hypothesis',
    sampleALabel: 'Blockchain QR Trace / Carbon-Neutral Seal / Consumer Premium Survey / Fair Trade Ledger / Trust Portal',
    sampleBLabel: 'Traceability 100%, Consumer Premium +24%, Smallholder Income +35% & Trust Index 98%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Agric. Econ.' },
      { key: 'tech', label: 'Traceability & Market Mechanism', type: 'text', placeholder: 'Smart contract / QR audit / Choice experiment / Fair trade' },
      { key: 'metric', label: 'Market & Economic KPI', type: 'text', placeholder: 'Price premium % / Ledger speed / Adoption rate' },
      { key: 'gain', label: 'Market Gain Δ', type: 'text', placeholder: 'Premium +24%, Trust 98%, Income +35%' },
      { key: 'gap', label: 'Market Friction', type: 'text', placeholder: 'Smallholder smartphone literacy and internet connectivity in rural zones' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Blockchain Ledgers, Provenance QR Codes & Fair Trade Contracts)',
      title: 'Supply Chain ID, Batches Tracked (#), Smallholders Linked (#), Smart Contract Speed (s) & Track',
      addLabel: 'Add Supply Chain & Blockchain Node',
      columns: [
        { key: 'bcId', label: 'Supply Chain ID', type: 'text', placeholder: 'CHN-01', mono: true },
        { key: 'batchN', label: 'Monthly Milk Batches Tracked (#)', type: 'number', placeholder: '1200', step: '50', min: '50' },
        { key: 'farmN', label: 'Smallholder Farmers Linked (#)', type: 'number', placeholder: '320', min: '10' },
        { key: 'secSpd', label: 'Smart Contract Settlement Speed (s)', type: 'number', placeholder: '2.5', step: '0.5', min: '1' },
        { key: 'kind', label: 'Blockchain & Ethical Markets Track', type: 'select', options: ['Blockchain Supply Chain Provenance & QR Traceability', 'Carbon-Neutral Dairy Certification & Verifiable MRV', 'Consumer Willingness-to-Pay Premiums for Regenerative Milk', 'Transparent Smallholder Fair-Trade Revenue Splitters'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Consumer Premium Boost, Smallholder Income & Trust Gains)',
      title: 'Baseline Farm Gate Price ($/L), Blockchain Fair Price ($/L), Consumer Willingness Premium % & Transparency Score %',
      addLabel: 'Add Market and Traceability Audit',
      columns: [
        { key: 'mkId', label: 'Market / Region', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'baseVal', label: 'Conventional Farm Gate Milk Price ($/L)', type: 'number', placeholder: '0.45', step: '0.02', min: '0.10' },
        { key: 'endVal', label: 'Blockchain Fair Trade Farm Gate Price ($/L)', type: 'number', placeholder: '0.68', step: '0.02', min: '0.20' },
        { key: 'premPct', label: 'Consumer Willingness-to-Pay Premium %', type: 'number', placeholder: '24', step: '1', min: '0', max: '60' },
        { key: 'trustSc', label: 'Consumer Supply Chain Trust Index %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmN', label: 'Total Smallholder Farmers Linked to Blockchain', unit: ' farmers', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Smallholder Farm Gate Price Premium Δ' },
      { kind: 'avg', source: 'downstream', key: 'premPct', label: 'Mean Consumer Willingness-to-Pay Premium', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'trustSc', label: 'Mean Consumer Trust Index', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agricultural Economists & Supply Chain Analysts', roleResponsibility: 'Designing fair-trade smart contracts and conducting consumer choice experiments', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Dairy Cooperatives', roleResponsibility: 'Uploading daily milk collection weights and quality test results to decentralized ledgers', coordinationCadence: 'Monthly' },
      { organization: 'Ethical Retailers & Consumer Advocates', roleResponsibility: 'Displaying transparent QR provenance labels on dairy bottle packaging in supermarkets', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Ensure 100% of Consumer Price Premiums Reach the Smallholder Dairy Farmers', description: 'Smart contracts must eliminate predatory middlemen take rates and pay farmers directly.' },
      { label: 'Provide Accessible Offline-First Mobile Tools for Farmers With Low Digital Literacy', description: 'Ensure blockchain onboarding is simple and equitable for rural elders and smallholders.' },
      { label: 'Maintain Absolute Data Privacy Protecting Smallholder Farm Household Details', description: 'Anonymize personal household telemetry while preserving transparent supply chain provenance.' },
      { label: 'Publish Verifiable Ecological Audits Preventing Greenwashed Marketing Claims', description: 'Back every blockchain carbon-neutral claim with rigorous third-party soil and enteric MRV.' },
    ],
  },
  master_synthesis_planetary_horizons: {
    hypothesisLabel: 'Cluster 96 Grand Research Synthesis, Unified One Health Framework & Planetary Horizons Hypothesis',
    sampleALabel: 'Grand Synthesis / One Health Matrix / Planetary Boundary / Global Scaling / Horizon Forecast',
    sampleBLabel: 'Integration 100%, Planetary Safe, Zero Hunger & Global Roadmap Complete',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nature / Science / Lancet Planetary Health' },
      { key: 'dom', label: 'Planetary & One Health Domain', type: 'text', placeholder: 'Climate / Biodiversity / Nutrition / Economy / Policy' },
      { key: 'kpi', label: 'Global Impact Indicator', type: 'text', placeholder: 'Mt CO2e offset / Malnutrition drop / SROI / Policy score' },
      { key: 'gain', label: 'Synthesis Gain Δ', type: 'text', placeholder: 'Integration 100%, Safe operating space secured' },
      { key: 'gap', label: 'Global Scaling Gap', type: 'text', placeholder: 'International policy fragmentation and multi-ministry bureaucratic inertia' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Global Synthesis, Planetary Boundaries & Cross-Sector Integration)',
      title: 'Global Hub / Region ID, Networked Farms (#), Total Hectares (ha), Horizon Index & Track',
      addLabel: 'Add Grand Synthesis Node',
      columns: [
        { key: 'synId', label: 'Global Hub ID', type: 'text', placeholder: 'SYN-01', mono: true },
        { key: 'netFarms', label: 'Networked Circular Farms (#)', type: 'number', placeholder: '1000', min: '50' },
        { key: 'totHa', label: 'Total Regional Area (ha)', type: 'number', placeholder: '100000', step: '1000', min: '1000' },
        { key: 'horIdx', label: 'Planetary Horizon Readiness Index %', type: 'number', placeholder: '100', step: '0', min: '100', max: '100' },
        { key: 'kind', label: 'Grand Synthesis & Planetary Horizon Track', type: 'select', options: ['Grand Research Synthesis Across All 4,800 Pathways', 'Unified One Health Operational Framework (Human-Animal-Eco)', 'Planetary Boundary Integration (Climate, Nitrogen, Water, Soil)', 'Global Agro-Ecological Scaling & Zero-Hunger Manifesto'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Planetary Safety, Economic SROI & Global Scaling Success)',
      title: 'Baseline Deficit Score, Integrated Planetary Score, Global SROI Ratio (x:1) & Manifesto Readiness %',
      addLabel: 'Add Grand Synthesis Audit',
      columns: [
        { key: 'glbId', label: 'Continental Hub', type: 'text', placeholder: 'GLB-01', mono: true },
        { key: 'baseVal', label: 'Baseline Planetary Boundary Deficit Index', type: 'number', placeholder: '78.5', step: '1.0', min: '10' },
        { key: 'endVal', label: 'Integrated Circular Agro-Ecological Index', type: 'number', placeholder: '12.0', step: '0.5', min: '0' },
        { key: 'sroiX', label: 'Global Multi-Capital SROI Multiple (x:1)', type: 'number', placeholder: '6.2', step: '0.2', min: '1' },
        { key: 'manOk', label: 'Unified Manifesto Implementation Readiness %', type: 'number', placeholder: '100', step: '0', min: '100', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'totHa', label: 'Total Global Area Under Unified Planetary Stewardship', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Planetary Boundary Deficit Recovery Δ' },
      { kind: 'avg', source: 'downstream', key: 'sroiX', label: 'Mean Global Multi-Capital SROI Multiple', unit: 'x', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'netFarms', label: 'Total Networked Circular Farms Globally', unit: ' farms', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'International One Health & Planetary Health Commissions', roleResponsibility: 'Synthesizing cross-disciplinary research on human nutrition, animal welfare, and ecosystem stability', coordinationCadence: 'Quarterly' },
      { organization: 'Global Agricultural Ministries & FAO Policy Advisors', roleResponsibility: 'Integrating open-source circular agro-ecological blueprints into national agricultural policies', coordinationCadence: 'Quarterly' },
      { organization: 'Global Philanthropic Foundations & Research Consortia', roleResponsibility: 'Funding long-term planetary horizon research and open-access publishing', coordinationCadence: 'Annually' },
    ],
    defaultEthics: [
      { label: 'Unite Ecological Restoration, Animal Well-Being, and Human Nutrition Into One Indivisible Ethic', description: 'True sustainability heals the soil, honors the animal, and nourishes humanity simultaneously.' },
      { label: 'Democratize All Research Findings as a Universal Public Good for Humanity', description: 'Never patent life, basic agricultural code, or ecological blueprints; keep knowledge freely open.' },
      { label: 'Guard Planetary Boundaries With Rigorous Empirical Accountability and Transparency', description: 'Ensure global scaling efforts maintain absolute scientific integrity and verifiable MRV standards.' },
      { label: 'Dedicate All Systems to Eradicating Rural Poverty and Nourishing Future Generations', description: 'Every research pathway must ultimately serve the dignity, health, and flourishing of human communities.' },
    ],
  },
};

export function buildCluster96Config(spec: Cluster96ConfigSpec): ProjectInstrumentConfig {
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
