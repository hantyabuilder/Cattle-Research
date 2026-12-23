import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster82Archetype =
  | 'genomic_characterization_biobanks_island_sanctuaries'
  | 'heat_drought_parasite_fiber_tolerance_traits'
  | 'cbbp_bull_rotation_heifer_subsidies_muzzle_herdbook'
  | 'heritage_beef_quality_gi_branding_halal_exports'
  | 'germplasm_sovereignty_policy_sroi_master_blueprint';

export interface Cluster82ConfigSpec {
  slug: string;
  archetype: Cluster82Archetype;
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

const ARCHETYPES: Record<Cluster82Archetype, Tpl> = {
  genomic_characterization_biobanks_island_sanctuaries: {
    hypothesisLabel: 'Purebred Bali Cattle (Bos javanicus) Genomics, Sumba Ongole Open-Nucleus Breeding, Aceh/Pesisir/Sumbawa Diversity & Resistance, Cryopreservation Semen/Embryo Biobanks, Nusa Penida & Sapudi Island Genetic Sanctuaries, Biometric Muzzle Herd-Books, Island Inbreeding F-Coefficient Control, OPU-IVF Multiplication, Disease-Free Island Biosecurity & Hair-Follicle Purity DNA Audits Hypothesis',
    sampleALabel: 'Purebred Bali / Sumba Ongole / Aceh-Pesisir-Sumbawa Genomics / LN2 Cryo-Biobank / Nusa Penida & Sapudi Island Sanctuaries',
    sampleBLabel: 'Breed Purity >=96%, Inbreeding F <3%, Cryo-Bank Coverage 100% Archipelagic Breeds & Island Biosecurity Zero Breaches',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Genet. / Trop. Anim. Health' },
      { key: 'breed', label: 'Indonesian / Tropical Native Breed', type: 'text', placeholder: 'Bali / Madura / PO / Aceh / Pesisir / Sumbawa' },
      { key: 'tool', label: 'Genomic / Biobank / Sanctuary Method', type: 'text', placeholder: '50K SNP / LN2 cryo / Hair DNA / Island sanctuary' },
      { key: 'finding', label: 'Purity & Diversity Δ', type: 'text', placeholder: 'Purity >=96%, He 0.34, F <3%' },
      { key: 'gap', label: 'Genetic Threat', type: 'text', placeholder: 'Unplanned exotic semen dilution & drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Genomic Panels, Cryo-Straws, Island Sanctuaries & Open-Nucleus Bulls)',
      title: 'Breed / Island ID, Purebred Animals Genotyped (#), Breed Purity %, Inbreeding F % & Program',
      addLabel: 'Add Native Breed Conservation Cohort',
      columns: [
        { key: 'nbId', label: 'Breed / Sanctuary ID', type: 'text', placeholder: 'GEN-8201', mono: true },
        { key: 'anmN', label: 'Purebred Native Cattle Sampled/Banked (#)', type: 'number', placeholder: '650', min: '10' },
        { key: 'purPct', label: 'Genomic Breed Purity (SNP/Hair) %', type: 'number', placeholder: '96.5', step: '0.5', min: '50', max: '100' },
        { key: 'inbF', label: 'Population Inbreeding Coefficient (%)', type: 'number', placeholder: '2.4', step: '0.2', min: '0', max: '25' },
        { key: 'kind', label: 'Germplasm Preservation Pathway', type: 'select', options: ['Bali, Sumba Ongole & Island Sanctuaries (Nusa Penida/Sapudi)', 'Aceh, Pesisir & Sumbawa Diversity + Open-Access Atlas', 'LN2 Semen/Embryo Cryo-Biobanks & OPU-IVF Multiplication', 'Muzzle Herd-Book, Hair-Follicle DNA & Biosecurity Islands'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Exotic Genetic Dilution Cut, Effective Population Size Ne & Biosecurity)',
      title: 'Baseline Introgression %, Sanctuary Purity %, Effective Ne Retention % & Cryo-Viability %',
      addLabel: 'Add Germplasm Integrity Metric',
      columns: [
        { key: 'gnId', label: 'Island / Population', type: 'text', placeholder: 'POP-01', mono: true },
        { key: 'baseVal', label: 'Baseline Unchecked Exotic Introgression %', type: 'number', placeholder: '34', step: '2', min: '1' },
        { key: 'endVal', label: 'Protected Sanctuary Crossbred Leakage %', type: 'number', placeholder: '2.5', step: '0.5', min: '0' },
        { key: 'neOk', label: 'Target Effective Population Size (Ne >=100) %', type: 'number', placeholder: '98', step: '1', min: '20', max: '100' },
        { key: 'cryOk', label: 'Cryo-Thaw Semen/Embryo Viability %', type: 'number', placeholder: '88', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'anmN', label: 'Indigenous Purebred Cattle Genotyped/Banked', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Exotic Crossbreeding Genetic Dilution Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'purPct', label: 'Mean Genomic Native Breed Purity', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'inbF', label: 'Mean Sanctuary Inbreeding Coefficient (F)', unit: '%', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Island Sanctuary Farmers (Nusa Penida / Sapudi / Sumba)', roleResponsibility: 'Enforcing strict purebred-only island entry laws & rotating village nucleus bulls', coordinationCadence: 'Monthly' },
      { organization: 'National Animal Germplasm Biobanks & Universities', roleResponsibility: 'Cryopreserving 500+ diverse native bull straws/breed & mapping open genomic atlases', coordinationCadence: 'Quarterly' },
      { organization: 'Port Veterinary Quarantine Officers', roleResponsibility: 'Intercepting uncertified exotic live cattle or semen straws at native island ports', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Unregulated Exotic AI Semen Dumping on Adapted Native Herds', description: 'Protect rural farmers from mismatched crossbred cows that die under local drought and ticks.' },
      { label: 'Keep Native Cattle Breeders Sovereign Over Island Germplasm Data', description: 'Reject biopiracy patents claiming private ownership of centuries-old Indonesian traits.' },
      { label: 'Eliminate Inbreeding Bottlenecks via Structured Sire-Rotation Maps', description: 'Rotate non-related bulls across isolated island hamlets every 24 months cleanly.' },
      { label: 'Prioritize Live In-Situ Village Conservation Ahead of Frozen Straws Alone', description: 'Maintain living, evolving grazing herds alongside national LN2 backup cryo-banks.' },
    ],
  },
  heat_drought_parasite_fiber_tolerance_traits: {
    hypothesisLabel: 'Madura Semi-Arid Heat & Fertility, Native Feed Conversion on High-Fiber Straw, Tick-Borne Hemoparasite & Jembrana Resistance Genes, Bos javanicus Tannin-Tolerant Rumen Microbiome, Maternal Calving Ease & Calf Survival, Drought Water-Restriction Tolerance, Epigenetic Altitude Adaptation, Native A2 Beta-Casein Milk Loci, Dual-Purpose Draft-Manure-Beef Roles & 2030–2050 Climate Warming Value Hypothesis',
    sampleALabel: 'Madura/Bali Heat & Fiber Efficiency / Tick-Jembrana Resistance / Tannin-Adapted Rumen / Unassisted Calving Ease / A2 Milk Protein',
    sampleBLabel: 'Calving Ease 98.5%, Calf Survival 94%, Straw FCR Advantage +24% & Low-Input GHG Intensity -22%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Livest. Sci. / BMC Genomics' },
      { key: 'trait', label: 'Adaptive Tropical Trait', type: 'text', placeholder: 'Heat / Jembrana / Tannin rumen / Calving / A2' },
      { key: 'compare', label: 'Native vs. Exotic Benchmark', type: 'text', placeholder: 'Bali vs. Simmental cross / Madura vs. Brahman' },
      { key: 'metric', label: 'Survival & Efficiency Δ', type: 'text', placeholder: 'Calving ease 98.5%, Surv 94%, Straw +24%' },
      { key: 'gap', label: 'Research Blind Spot', type: 'text', placeholder: 'Trials run on grain instead of straw' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Adaptive Phenotypes, Straw FCR, Rumen Tannin Microbes & 2050 Heat Projections)',
      title: 'Trait / Cohort ID, Animals Phenotyped (#), Native Calving Ease %, Straw Digest Gain +% & Focus',
      addLabel: 'Add Native Adaptive Trait Trial',
      columns: [
        { key: 'atId', label: 'Trait / Trial ID', type: 'text', placeholder: 'ADP-01', mono: true },
        { key: 'hdN', label: 'Cattle Phenotyped Across Climates (#)', type: 'number', placeholder: '320', min: '10' },
        { key: 'calvOk', label: 'Unassisted Native Calving Ease %', type: 'number', placeholder: '98.5', step: '0.5', min: '50', max: '100' },
        { key: 'fibUp', label: 'High-Fiber / Tannin Feed Conversion Edge (+%)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'kind', label: 'Adaptive Biology Focus', type: 'select', options: ['Heat Tolerance, Drought & 2050 Warming Value', 'High-Fiber Straw Efficiency & Tannin Rumen Microbes', 'Tick/Jembrana Disease Resistance & Epigenetics', 'Calving Ease, Survival, Draft Role & A2 Beta-Casein'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Dystocia/Mortality Drop, Parasite Resistance & Low-Input GHG Edge)',
      title: 'Exotic Cross Dystocia/Loss %, Native Residual Loss %, Calf Survival % & A2/Heat Locus Freq %',
      addLabel: 'Add Breed Resilience Comparison',
      columns: [
        { key: 'cmpId', label: 'Comparison ID', type: 'text', placeholder: 'CMP-01', mono: true },
        { key: 'baseVal', label: 'High-Input Exotic Cross Calving/Tick Loss %', type: 'number', placeholder: '22', step: '2', min: '1' },
        { key: 'endVal', label: 'Adapted Indigenous Breed Loss %', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Weaning Calf Survival Under Low Input %', type: 'number', placeholder: '94', step: '1', min: '50', max: '100' },
        { key: 'a2Pct', label: 'Heat-Tolerant / A2 Beta-Casein Allele Freq %', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Native vs. Crossbred Cattle Phenotyped', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Tick, Heat & Calving Mortality Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'calvOk', label: 'Mean Unassisted Indigenous Calving Ease', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Low-Input Calf Weaning Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rumen Microbiologists & Tropical Physiologists', roleResponsibility: 'Characterizing *Synergistes* & tannin-tolerant microbes inside grazing *Bos javanicus*', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder AI Technicians & Village Paravets', roleResponsibility: 'Tracking unassisted birth weights and calf survival across purebred vs. crossbred matings', coordinationCadence: 'Monthly' },
      { organization: 'Climate & Livestock Genetics Modelers', roleResponsibility: 'Projecting 2030–2050 THI zones showing rising economic superiority of native heat alleles', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Stop Using Large-Framed Exotic Bulls on Small Native First-Calf Heifers', description: 'Eliminate avoidable pelvic dystocia pain and maternal death caused by oversized fetuses.' },
      { label: 'Evaluate Cattle Breeds Under Realistic Smallholder Straw & Heat Conditions', description: 'End unfair comparisons conducted inside air-conditioned high-grain experiment barns.' },
      { label: 'Value Multi-Purpose Draft, Manure, & Longevity Alongside Daily Weight Gain', description: 'Recognize cows staying fertile 10+ lactations beat fast-burnout 3-year exotic heifers.' },
      { label: 'Honor Natural Disease Resistance Without Withholding Humane Veterinary Care', description: 'Treat sick animals promptly while selecting breeding stock naturally resilient to ticks.' },
    ],
  },
  cbbp_bull_rotation_heifer_subsidies_muzzle_herdbook: {
    hypothesisLabel: 'Community-Based Breeding Programs (CBBP) Rewarding Purebred Bull Keepers, Village Bull-Exchange Rotation Co-Ops, Heifer Retention Incentive Subsidies, Linear Type Scoring Guides, Regional BPTU-HPT Elite Sire Supply, Farmer-Participatory Trait Selection Indices, Mobile AI-Technician Genomic Selection Tools, Cooperative Native Weaner Floor-Price Hubs, Traditional Pastoralist Selection Wisdom & Silvopasture Native Herding Hypothesis',
    sampleALabel: 'Purebred Bull-Keeper CBBP / Village Rotational Bull Co-Op / Certified Native Heifer Bonus / Linear Type Score / Mobile AI Selection',
    sampleBLabel: 'Bull Genetic Gain +1.8%/yr, Purebred Heifer Retention +44%, Inbreeding Cut -72% & Farmer Breeding Income +36%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Front. Genet. / J. Anim. Breed. Genet.' },
      { key: 'inst', label: 'Breeding Institution / Tool', type: 'text', placeholder: 'CBBP bull bonus / Sire rotation / BPTU / Index' },
      { key: 'selection', label: 'Farmer-Chosen Trait Weights', type: 'text', placeholder: 'Fertility + Heat + Calm + Frame' },
      { key: 'gain', label: 'Genetic & Income Δ', type: 'text', placeholder: 'Gain +1.8%/yr, Retain +44%, Income +36%' },
      { key: 'gap', label: 'Village Bottleneck', type: 'text', placeholder: 'Best young bulls sold early for meat' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Village CBBP Hubs, Rotational Bulls, Heifer Subsidies & Linear Scoring)',
      title: 'CBBP / Co-Op ID, Participating Breeders (#), Certified Sires Active (#), Heifer Bonus % & Track',
      addLabel: 'Add Village CBBP Breeding Hub',
      columns: [
        { key: 'cbId', label: 'CBBP / Co-Op ID', type: 'text', placeholder: 'CBP-01', mono: true },
        { key: 'frmN', label: 'Smallholder Breeders in CBBP (#)', type: 'number', placeholder: '420', min: '10' },
        { key: 'sirN', label: 'Certified Purebred Bulls Rotated (#)', type: 'number', placeholder: '36', min: '2' },
        { key: 'hfrUp', label: 'Certified Native Heifer Retention Lift (+%)', type: 'number', placeholder: '44', step: '2', min: '0' },
        { key: 'kind', label: 'Community Breeding Architecture', type: 'select', options: ['CBBP Purebred Bull Rewards & Rotational Co-Ops', 'BPTU-HPT Elite Sires & Mobile AI Genomic Tools', 'Farmer Trait Indices, Linear Scoring & Past Wisdom', 'Certified Heifer Subsidies & Native Weaner Hubs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Premature Top-Bull Culling Drop, Breeding Income Lift & Index Fit)',
      title: 'Early-Slaughter Top Bulls %, Retained Elite Sires %, Farmer Breeding Income +% & Traditional Alignment %',
      addLabel: 'Add CBBP Genetic Progress Metric',
      columns: [
        { key: 'prId', label: 'Nucleus Village', type: 'text', placeholder: 'NCL-01', mono: true },
        { key: 'baseVal', label: 'Baseline Top Young Bulls Lost to Butcher %', type: 'number', placeholder: '68', step: '2', min: '5' },
        { key: 'endVal', label: 'Post-CBBP Top Young Bulls Lost %', type: 'number', placeholder: '14', step: '2', min: '0' },
        { key: 'incUp', label: 'Purebred Breeder Household Income Gain (+%)', type: 'number', placeholder: '36', step: '2', min: '0' },
        { key: 'tekOk', label: 'Farmer-Traditional Trait Alignment Score %', type: 'number', placeholder: '95', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Breeders Enrolled in Native CBBP Networks', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Top Young Native Bull Slaughter Loss Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'hfrUp', label: 'Mean Purebred Female Heifer Retention Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'incUp', label: 'Mean CBBP Breeder Income Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village CBBP Bull-Keeper Committees', roleResponsibility: 'Receiving monthly forage/fee stipends to keep top-ranked bulls off meat trucks', coordinationCadence: 'Monthly' },
      { organization: 'Regional Livestock Breeding Centers (BPTU-HPT)', roleResponsibility: 'Testing elite native sires transparently and sharing clean frozen semen back to villages', coordinationCadence: 'Quarterly' },
      { organization: 'Rural Youth Livestock Clubs & Field Scorers', roleResponsibility: 'Running linear type-scoring days and festive purebred heifer village contests', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Compensate Poor Farmers Keeping Top Bulls Out of the Slaughterhouse', description: 'Reverse negative selection by paying real breeding stipends for keeping elite bulls intact.' },
      { label: 'Co-Design Selection Indices Using Farmers’ Own Economic Priorities', description: 'Weight annual calving, docility, & tick health alongside frame size rather than weight alone.' },
      { label: 'Eliminate Counterfeit Purebred Ear-Tags in Cooperative Weaner Hubs', description: 'Enforce tamper-evident muzzle biometrics & hair DNA spot checks before paying premiums.' },
      { label: 'Ensure Fair Floor Prices for Purebred Calves Raised by Landless Keepers', description: 'Protect smallholder breeders from middleman discounts when native calves have smaller size.' },
    ],
  },
  heritage_beef_quality_gi_branding_halal_exports: {
    hypothesisLabel: 'Conservation-Through-Use Heritage Beef Niches, Grass-Fed Native Marbling/Tenderness/Flavor Profiles, Heritage Cultural & Karapan Sapi Madura Value, Geographical Indication (GI) Branding (Sapi Bali GI), Optimal Crossbreeding Ratios Holding Parasite Resistance, Micronutrient Beef Density (Fe, Zn, CLA), Certified Halal Grass-Fed Indigenous Regional Exports & Post-Outbreak Indigenous Herd Rebuilding Hypothesis',
    sampleALabel: 'Heritage Beef Conservation-Through-Use / Sapi Bali GI Branding / Native Fe-Zn-CLA Meat Density / Halal Grass-Fed Export / Herd Rebuilding',
    sampleBLabel: 'GI Price Premium +28%, Omega-3/CLA Lift +42%, Halal Grass-Fed Export Ready 100% & Native Rebuilding Recovery -40% Faster',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / J. Ethn. Foods' },
      { key: 'niche', label: 'Heritage Beef / GI / Cultural Model', type: 'text', placeholder: 'Sapi Bali GI / Karapan / CLA density / Halal' },
      { key: 'quality', label: 'Carcass, Nutrient & Cultural Metric', type: 'text', placeholder: 'WBSF tenderness / Fe-Zn / GI price' },
      { key: 'gain', label: 'Premium & Nutrition Δ', type: 'text', placeholder: 'Price +28%, CLA +42%, Iron 2.9 mg' },
      { key: 'gap', label: 'Market Distortion', type: 'text', placeholder: 'Live-weight commodity pricing ignores flavor' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (GI Heritage Beef Chains, Micronutrient Profiles, Cultural Events & Rebuilding)',
      title: 'GI / Chain ID, Farmers Linked (#), Farm-Gate Price Lift +%, Meat CLA/Fe Gain +% & Niche',
      addLabel: 'Add Heritage Beef & GI Niche',
      columns: [
        { key: 'giId', label: 'GI / Niche ID', type: 'text', placeholder: 'GI-8201', mono: true },
        { key: 'frmN', label: 'Certified Heritage Breeders Linked (#)', type: 'number', placeholder: '380', min: '10' },
        { key: 'prmPct', label: 'GI / Heritage Beef Farm-Gate Premium (+%)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'claUp', label: 'Grass-Fed Native Beef CLA / Fe-Zn Lift (+%)', type: 'number', placeholder: '42', step: '2', min: '0' },
        { key: 'kind', label: 'Conservation-Through-Use Pathway', type: 'select', options: ['Sapi Bali / Madura GI Branding & Flavor Quality', 'Grass-Fed Native Beef Fe, Zn & CLA Nutrition', 'Halal Regional Exports & Controlled Heterosis', 'Cultural Pride & Post-Outbreak Native Rebuilding'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Middleman Price Discount Drop, Eating Quality & Cultural Vitality)',
      title: 'Commodity Price Penalty %, GI Chain Residual Penalty %, Sensory Panel Score (1-10) & Outbreak Rebound Speed +%',
      addLabel: 'Add Heritage Market & Quality Audit',
      columns: [
        { key: 'mqId', label: 'Market / Brand ID', type: 'text', placeholder: 'BRN-01', mono: true },
        { key: 'baseVal', label: 'Commodity Live-Weight Price Penalty vs. Cross %', type: 'number', placeholder: '24', step: '2', min: '2' },
        { key: 'endVal', label: 'Certified GI Heritage Beef Penalty %', type: 'number', placeholder: '0', step: '1', min: '0' },
        { key: 'senV', label: 'Trained Sensory Flavor & Tenderness Score (/10)', type: 'number', placeholder: '8.4', step: '0.2', min: '1', max: '10' },
        { key: 'rebUp', label: 'Post-Outbreak Herd Rebuilding Advantage (+%)', type: 'number', placeholder: '40', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Heritage Native Breeders in GI Value Chains', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Small-Frame Native Breed Market Penalty Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'prmPct', label: 'Mean GI & Halal Heritage Price Premium', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'senV', label: 'Mean Native Grass-Fed Beef Sensory Score', unit: '/10', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional GI Producer Associations (MPIG Sapi Bali)', roleResponsibility: 'Certifying free-range island forage provenance & defending GI trademarks cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Halal Culinary Chefs & Boutique Beef Processors', roleResponsibility: 'Dry-aging pasture-raised native cuts to reward tender umami heritage flavor', coordinationCadence: 'Monthly' },
      { organization: 'Cultural Festival Stewards & Traditional Keepers', roleResponsibility: 'Maintaining humane welfare-audited *Karapan* & heritage cattle fairs elevating breed pride', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Ensure Every Cultural Heritage Cattle Festival Enforces Zero-Cruelty Standards', description: 'Celebrate speed, poise, and husbandry excellence strictly without whips or eye irritants.' },
      { label: 'Keep GI Heritage Price Premiums Flowing Directly to Village Breeders', description: 'Prevent urban restaurant middlemen from pocketing GI markups above smallholder cattle.' },
      { label: 'Rebuild Outbreak-Hit Districts with Locally Adapted Native Heifers First', description: 'Resist donor tendencies to ship unadapted foreign breeds after FMD/LSD losses.' },
      { label: 'Avoid Overgrazing Conservation Islands When Halal Export Demand Booms', description: 'Enforce strict island forage carrying caps alongside export quota growth.' },
    ],
  },
  germplasm_sovereignty_policy_sroi_master_blueprint: {
    hypothesisLabel: 'National Germplasm Sovereignty & Anti-Biopiracy Laws, Smallholder Switch-Back Socio-Economics, Youth Breeding Clubs & Contests, Philanthropic Nucleus Conservation Endowments, Local University-Village Co-Op R&D, Anti-Crossbreeding Educational Campaigns, NBSAP National Biodiversity Policy Integration, Native Genetic Improvement SROI & Master Indigenous Tropical Cattle Germplasm Conservation Blueprint Hypothesis',
    sampleALabel: 'Germplasm Anti-Biopiracy Law / Philanthropic Nucleus Endowment / NBSAP Policy Integration / Native Breed SROI / Master Germplasm Blueprint',
    sampleBLabel: 'Anti-Biopiracy Shield 100%, Indigenous Breeding SROI 5.1:1, Exotic-Failure Reversal +38% & 100% Master Germplasm Blueprint',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Conserv. Lett. / FAO SoW-AnGR' },
      { key: 'policy', label: 'Sovereignty / Endowment / NBSAP Pillar', type: 'text', placeholder: 'Nagoya AnGR / Nucleus endowment / NBSAP / SROI' },
      { key: 'partner', label: 'Coalition & Youth Link', type: 'text', placeholder: 'Univ–Co-op / Youth clubs / Ministry' },
      { key: 'impact', label: 'Policy & SROI Impact Δ', type: 'text', placeholder: 'SROI 5.1:1, Shield 100%, Switch-back +38%' },
      { key: 'gap', label: 'Policy Blind Spot', type: 'text', placeholder: 'Weight-biased subsidies starve native breeds' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Germplasm Laws, Nucleus Endowments, University-Co-Op R&D & SROI)',
      title: 'Policy / Trust ID, Herds Safeguarded (#), Breeding SROI (x:1), Policy Readiness % & Track',
      addLabel: 'Add Germplasm Policy & Endowment',
      columns: [
        { key: 'gpId', label: 'Law / Trust ID', type: 'text', placeholder: 'POL-8201', mono: true },
        { key: 'hdN', label: 'Nucleus & Village Native Cattle Guarded (#)', type: 'number', placeholder: '4500', min: '50' },
        { key: 'sroiX', label: 'Indigenous Genetic Investment SROI (x:1)', type: 'number', placeholder: '5.1', step: '0.2', min: '1' },
        { key: 'polOk', label: 'NBSAP & Anti-Biopiracy Law Compliance %', type: 'number', placeholder: '96', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Germplasm Policy & Synthesis Pillar', type: 'select', options: ['Anti-Biopiracy Sovereignty & NBSAP Integration', 'Philanthropic Nucleus Endowments & Genetic SROI', 'University-Co-Op R&D, Youth Clubs & Campaigns', 'Switch-Back Socio-Economics & Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Unplanned Crossbreeding Reversal, Youth Pride & Subsidy Fairness)',
      title: 'Perverse Exotic-Subsidy Bias %, Reformed Parity %, Youth Club Growth +% & Farmer Switch-Back %',
      addLabel: 'Add Native Germplasm Policy Metric',
      columns: [
        { key: 'plId', label: 'Province / Program', type: 'text', placeholder: 'PRV-01', mono: true },
        { key: 'baseVal', label: 'Baseline Livestock Budget Favoring Exotic Cross %', type: 'number', placeholder: '78', step: '2', min: '5' },
        { key: 'endVal', label: 'Reformed Budget Skew Against Native Stock %', type: 'number', placeholder: '10', step: '2', min: '0' },
        { key: 'ythUp', label: 'Youth Native Breeding Club Participation (+%)', type: 'number', placeholder: '58', step: '2', min: '0' },
        { key: 'swbPct', label: 'Farmers Switching Back to Purebred Native %', type: 'number', placeholder: '38', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Native Germplasm Cattle Secured by Policy', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Exotic-Bias Livestock Subsidy Distortion Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sroiX', label: 'Mean Indigenous Breeding SROI Multiple', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'polOk', label: 'Mean NBSAP & Anti-Biopiracy Readiness', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Biodiversity (NBSAP) & Nagoya Focal Points', roleResponsibility: 'Writing indigenous cattle into binding national biodiversity & anti-biopiracy statutes', coordinationCadence: 'Quarterly' },
      { organization: 'Philanthropic Germplasm Endowment Boards', roleResponsibility: 'Funding multi-decade open-nucleus herds buffered against short-term political cycles', coordinationCadence: 'Annual' },
      { organization: 'Regional Animal Science Faculties & Youth Clubs', roleResponsibility: 'Running joint village SNP audits, judging contests, and farmer-led breeding field schools', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Stop Measuring National Livestock Success Solely by Imported Exotic Tonnage', description: 'Reward fertility, resilience, & low-input family wealth ahead of fragile imported body weight.' },
      { label: 'Enforce Prior Informed Consent for Every Archipelagic Cattle Sample', description: 'Ensure host islands and village breeders share benefits from any genomic discovery.' },
      { label: 'Inspire Rural Youth Pride Around Native Archipelagic Breeds', description: 'Frame Bali, Madura, Aceh, and Ongole cattle as irreplaceable living national treasures.' },
      { label: 'Share Open Phenotypic & Genomic Tools Freely Across Global South Co-Ops', description: 'Keep native conservation databases open public goods rather than locked proprietary silos.' },
    ],
  },
};

export function buildCluster82Config(spec: Cluster82ConfigSpec): ProjectInstrumentConfig {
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
