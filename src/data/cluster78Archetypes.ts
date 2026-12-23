import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster78Archetype =
  | 'ethnobotany_catalog_ip_benefit_conservation'
  | 'herbal_immunity_rumen_fcr_methane_feed'
  | 'botanical_anthelmintic_ectoparasite_coccidia_tick'
  | 'topical_mastitis_footrot_wound_respiratory_salves'
  | 'village_herbal_qc_women_coops_regulatory_cea';

export interface Cluster78ConfigSpec {
  slug: string;
  archetype: Cluster78Archetype;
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

const ARCHETYPES: Record<Cluster78Archetype, Tpl> = {
  ethnobotany_catalog_ip_benefit_conservation: {
    hypothesisLabel: 'Tropical Pastoralist Medicinal Plant Cataloging, Indigenous Ethnoveterinary IP & Benefit-Sharing, Open Illustrated Regional Pharmacopeias, Wild Medicinal Plant Conservation Status, Clinical Bridges Between Dukun Hewan Healers & Vets, Medicinal-Herb × Fodder-Tree Agroforestry, Ecological Bark/Root Harvest Rules & Global South Ethnopharmacology Networks Hypothesis',
    sampleALabel: 'Pastoralist Plant Pharmacopeia / Dukun Hewan-Vet Clinical Bridge / Biocultural IP & Nagoya Sharing / Herb × Fodder Agroforestry / Bark Harvest Rule',
    sampleBLabel: '120+ Validated Species, 100% Biocultural Prior Art, Sustainable Harvest 96% & Open Regional Pharmacopeias',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Ethnopharmacol. / Econ. Bot.' },
      { key: 'taxa', label: 'Plant Taxa & Guild', type: 'text', placeholder: 'Curcuma / Andrographis / Fodder-herb' },
      { key: 'wisdom', label: 'Indigenous / Ecological Use', type: 'text', placeholder: 'Dukun Hewan / Agroforestry / Bark rule' },
      { key: 'finding', label: 'Conservation & IP Δ', type: 'text', placeholder: '100% prior art, 96% sustainable' },
      { key: 'gap', label: 'Biopiracy / Harvest Risk', type: 'text', placeholder: 'Wild root overharvesting' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Botanical Surveys, Healer-Vet Bridges, Agroforestry & Conservation)',
      title: 'Region / Tribe, Species Validated, Agroforestry Cover %, Prior-Art Protection % & Focus',
      addLabel: 'Add Ethnovet Documentation & Bridge',
      columns: [
        { key: 'ebId', label: 'Basin / Guild', type: 'text', placeholder: 'ETH-01', mono: true },
        { key: 'sppN', label: 'Botanical Remedies Documented (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'agfPct', label: 'Cultivated Herb-Fodder Intercrop %', type: 'number', placeholder: '78', step: '2', min: '0', max: '100' },
        { key: 'ipPct', label: 'Nagoya & Community Prior-Art Guard %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'kind', label: 'Ethnobotanical Preservation Pillar', type: 'select', options: ['Pastoralist Cataloging & Open Pharmacopeias', 'Dukun Hewan + Veterinarian Clinical Bridges', 'Biocultural IP Commons & Global South Network', 'Wild Conservation, Bark Rules & Agroforestry'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Clinical Validation, Wild-Stock Regeneration & Healer Trust)',
      title: 'Wild Overharvest Risk %, Cultivated Sustainable Risk %, Scientific Validation % & Community Share %',
      addLabel: 'Add Conservation & Validation Audit',
      columns: [
        { key: 'cvId', label: 'Species / Zone', type: 'text', placeholder: 'CON-26', mono: true },
        { key: 'baseVal', label: 'Unmanaged Wild Ring-Barking Loss %', type: 'number', placeholder: '48', step: '2', min: '1' },
        { key: 'endVal', label: 'Cultivated & Pruning Harvest Loss %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'valPct', label: 'Vet-Co-Validated Botanical Efficacy %', type: 'number', placeholder: '84', step: '2', min: '20', max: '100' },
        { key: 'royOk', label: 'Community Benefit-Sharing Compliance %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sppN', label: 'Ethnoveterinary Remedies Documented', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Wild Medicinal Plant Overharvest Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'valPct', label: 'Mean Vet-Healer Co-Validation Rate', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'ipPct', label: 'Mean Biocultural IP Prior-Art Protection', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Traditional Pastoralist Healers (Dukun Hewan)', roleResponsibility: 'Sharing ancestral dosage formulations respectfully inside joint veterinary clinical trials', coordinationCadence: 'Monthly' },
      { organization: 'Botanical Conservation & Agroforestry Teams', roleResponsibility: 'Transitioning slow-growing wild roots/barks into shaded fodder-tree intercrops', coordinationCadence: 'Seasonal' },
      { organization: 'Open-Pharmacopeia & Nagoya Legal Custodians', roleResponsibility: 'Publishing multilingual illustrated guides while registering defensive community prior art', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Credit & Share Royalties Fairly with Traditional Knowledge Holders', description: 'Never publish village plant secrets commercially without binding Nagoya benefit-sharing deals.' },
      { label: 'Ban Destructive Whole-Root Digging & Ring-Barking in Forests', description: 'Shift high-demand livestock remedies swiftly onto cultivated co-op agroforestry plots.' },
      { label: 'Engage Dukun Hewan Healers as Co-Equal Research Partners', description: 'Bridge laboratory bioassays and ancestral observation without patronizing dismissal.' },
      { label: 'Release Farmer-Facing Dosage Guides Free in Local Languages', description: 'Keep lifesaving non-commercial village herbal manuals open-access everywhere.' },
    ],
  },
  herbal_immunity_rumen_fcr_methane_feed: {
    hypothesisLabel: 'Andrographis paniculata Immunostimulants, Jamu Ternak Rumen Boluses, Temulawak & Turmeric Mycotoxin Hepatoprotection, Moringa oleifera Galactagogue Meal, Anti-Methanogenic Tropical Herbs, Sauropus (Katuk) Milk Synthesis, Probiotic+Herbal Gut Synergies, Ginger Post-Partum Anti-Inflammatory, Herbal Enhancers of FMD Vaccine Titers, Post-Partum Anestrus Tonics, Residue-Free Meat/Milk Benefits, Mangosteen Pericarp Heat-Stress Antioxidants & Phytogenic Feedlot FCR Gains Hypothesis',
    sampleALabel: 'Andrographis Immunostimulant / Jamu Ternak Rumen Bolus / Temulawak Hepatoprotection / Katuk & Moringa Milk / Anti-Methanogenic Herbs',
    sampleBLabel: 'FCR Improved +11%, Milk +14%, Enteric CH4 -19%, FMD Vaccine Titers +28% & Zero Chemical Residues',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Nutr. / Livest. Sci.' },
      { key: 'herb', label: 'Phytogenic / Jamu Bioactive', type: 'text', placeholder: 'Sambiloto / Temulawak / Katuk / Mangosteen' },
      { key: 'axis', label: 'Physiological Target', type: 'text', placeholder: 'Rumen VFA / Liver / Vaccine titer / Milk' },
      { key: 'gain', label: 'Production & CH4 Δ', type: 'text', placeholder: 'Milk +14%, FCR +11%, CH4 -19%' },
      { key: 'gap', label: 'Variability Risk', type: 'text', placeholder: 'Active alkaloid/curcumin dose drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Jamu Boluses, Galactagogues, Immunomodulators & Feedlots)',
      title: 'Trial / Herd, Animals Tested, Production/FCR Gain +%, Enteric CH4 Cut % & Mechanism',
      addLabel: 'Add Phytogenic Nutrition Trial',
      columns: [
        { key: 'phId', label: 'Trial / Ration', type: 'text', placeholder: 'JMU-01', mono: true },
        { key: 'cowN', label: 'Dairy & Beef Cattle on Trial (#)', type: 'number', placeholder: '180', min: '1' },
        { key: 'prdUp', label: 'Milk / ADG / FCR Performance (+%)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'ch4Cut', label: 'In-Vitro / Herd CH4 Cut %', type: 'number', placeholder: '19', step: '1', min: '0', max: '60' },
        { key: 'kind', label: 'Phytogenic Bioactive Track', type: 'select', options: ['Andrographis, FMD Vaccine Boost & Anestrus Tonics', 'Jamu Ternak Bolus, Probiotics & Feedlot FCR', 'Temulawak/Turmeric Liver, Ginger & Mangosteen', 'Moringa, Katuk Milk Synthesis & CH4 Herbs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Residue-Free Output, Immune Titers & Toxicity Safety)',
      title: 'Control Risk / Gap, Herbal Outcome, Residue-Free Pass % & Immune/Liver Biomarker +%',
      addLabel: 'Add Bioactive Efficacy Audit',
      columns: [
        { key: 'bmId', label: 'Cohort / Assay', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'baseVal', label: 'Control Anestrus / Stress / Enzyme Loss %', type: 'number', placeholder: '34', step: '2', min: '1' },
        { key: 'endVal', label: 'Herbal-Supplemented Disorder %', type: 'number', placeholder: '11', step: '1', min: '0' },
        { key: 'resOk', label: 'Synthetic Drug-Residue-Free Pass %', type: 'number', placeholder: '100', step: '2', min: '50', max: '100' },
        { key: 'ttrUp', label: 'FMD Vaccine Titer / Antioxidant Gain (+%)', type: 'number', placeholder: '28', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cattle Evaluated on Phytogenic Feeds', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'prdUp', label: 'Mean Milk, FCR & ADG Feed Gain', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Liver, Stress & Anestrus Disorder Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'ttrUp', label: 'Mean Vaccine Titer & Immune Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Phytochemistry & Rumen Labs', roleResponsibility: 'Quantifying in-vitro CH4 suppression, VFA balance, and liver AST/ALT recovery', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Jamu Ternak Bolus Makers', roleResponsibility: 'Compressing standardized dried ginger, turmeric, & molasses boluses safely', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Vaccine & Transition-Cow Vets', roleResponsibility: 'Pairing *Andrographis* immune tonics with FMD immunization and fresh-cow care', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Calibrate Active Herb Doses to Prevent Rumen Flora Suppression', description: 'Excessive essential oils or tannins can choke cellulolytic microbes and depress intake.' },
      { label: 'Keep Herbal Galactagogues Supported by Real Energy & Water', description: 'Never use *Katuk* or *Moringa* supplements as excuses to underfeed lactating dairy cows.' },
      { label: 'Screen Dried Herbs & Turmerics Cleanly Against Mold Aflatoxins', description: 'Dry herbal roots inside clean solar tunnels so medicinal powders never poison livers.' },
      { label: 'Verify Zero Bitter Off-Flavors Transferring Into Fresh Milk', description: 'Dose strongly aromatic spices right after milking rather than just before parlor entry.' },
    ],
  },
  botanical_anthelmintic_ectoparasite_coccidia_tick: {
    hypothesisLabel: 'Condensed-Tannin Leaves (Leucaena, Calliandra, Manihot) Anthelmintics, Neem & Derris Ectoparasite Washes, Lemongrass & Kaffir-Lime Barn Fly Sprays, Botanical Acaricide Ear Tags, Areca catechu & Pumpkin-Seed Taenicides, Tinospora crispa (Brotowali) Hemoparasite Control, Melinis minutiflora Tick-Repellent Borders & Artemisia annua Calf Coccidiosis Control Hypothesis',
    sampleALabel: 'Condensed-Tannin Fodder Dewormer / Neem+Derris Tick Wash / Acaricide Ear Tag / Artemisia Calf Coccidia / Melinis Pasture Border',
    sampleBLabel: 'Fecal Egg Count -76%, Tick & Fly Load -84%, Calf Coccidia -88% & Zero Synthetic Pyrethroid Runoff',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vet. Parasitol. / Parasitol. Res.' },
      { key: 'bot', label: 'Botanical Antiparasitic', type: 'text', placeholder: 'Calliandra tannin / Neem / Artemisia / Melinis' },
      { key: 'parasite', label: 'Target Worm / Tick / Protozoa', type: 'text', placeholder: 'Haemonchus / Boophilus / Eimeria / Tapeworm' },
      { key: 'efficacy', label: 'Parasite Reduction Δ', type: 'text', placeholder: 'FEC -76%, Tick -84%, Coccidia -88%' },
      { key: 'gap', label: 'Safety / Resistance Guard', type: 'text', placeholder: 'Derris rotenone fish-pond caution' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tannin Fodder, Botanical Sprays, Tick Tags & Pasture Borders)',
      title: 'Herd / Paddock, Parasite Burden Cut %, Aquatic/Ruminant Safety %, Drug Saved % & Track',
      addLabel: 'Add Botanical Parasite Trial',
      columns: [
        { key: 'bpId', label: 'Herd / Plot', type: 'text', placeholder: 'PAR-01', mono: true },
        { key: 'hrdN', label: 'Grazing Herds & Calves Treated (#)', type: 'number', placeholder: '240', min: '1' },
        { key: 'parCut', label: 'Worm, Tick, Fly & Coccidia Cut %', type: 'number', placeholder: '82', step: '2', min: '0', max: '100' },
        { key: 'safPct', label: 'Dosage & Non-Target Ecotox Safety %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Botanical Parasite Control', type: 'select', options: ['Condensed Tannin Leaves & Areca/Pumpkin Worms', 'Neem, Derris, Fly Sprays & Botanical Tick Tags', 'Melinis minutiflora Borders & Brotowali Fever', 'Artemisia annua Calf Coccidiosis Control'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Egg/Oocyst Count Drop, Calf Survival & Chemical Savings)',
      title: 'Baseline FEC/Tick Burden, Botanical Post-Treat Burden, Chemical Cut % & Calf/Herd Gain +%',
      addLabel: 'Add Parasitology Audit',
      columns: [
        { key: 'ptId', label: 'Cohort / Parasite', type: 'text', placeholder: 'HEL-01', mono: true },
        { key: 'baseVal', label: 'Untreated Fecal Egg/Oocyst Count (EPG/OPG)', type: 'number', placeholder: '1450', step: '50', min: '50' },
        { key: 'endVal', label: 'Botanical Post-Treat Count (EPG/OPG)', type: 'number', placeholder: '290', step: '25', min: '0' },
        { key: 'chmCut', label: 'Synthetic Acaricide & Drench Cut %', type: 'number', placeholder: '78', step: '2', min: '0', max: '100' },
        { key: 'adgUp', label: 'Calf Growth & PCV Anemia Gain (+%)', type: 'number', placeholder: '19', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Cattle & Calves Under Botanical Parasite Care', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Gastrointestinal Worm & Coccidia Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'parCut', label: 'Mean Ectoparasite & Worm Burden Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'chmCut', label: 'Mean Synthetic Drench & Dip Substitution', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Parasitology & Pasture Labs', roleResponsibility: 'Monitoring fecal egg/oocyst counts, tick mortality, and botanical *Artemisia* artemisinin levels', coordinationCadence: 'Monthly' },
      { organization: 'Agroforestry & Border-Grass Farmers', roleResponsibility: 'Planting *Calliandra* tannin hedges and sticky tick-trapping *Melinis* pasture belts', coordinationCadence: 'Seasonal' },
      { organization: 'Co-Op Botanical Wash & Tag Workshops', roleResponsibility: 'Producing controlled neem-lemongrass barn sprays and slow-release botanical ear tags', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Keep Derris Rotenone Washes Strictly Away from Fish Streams', description: 'Apply *Derris* topical tick washes only on dry soil pads far from aquaculture ponds or creeks.' },
      { label: 'Enforce Safe Dose Ceilings on Areca Nut & Bitter Brotowali', description: 'Never exceed validated *Areca catechu* mg/kg tapeworm bounds risking cholinergic toxicity.' },
      { label: 'Treat Heavy Severe Anemia Cases Promptly with Rescue Care', description: 'Combine botanical maintenance with fast rescue iron/targeted care if calves become moribund.' },
      { label: 'Rotate Tannin & Artemisia Herbs to Prevent Parasite Adaptation', description: 'Pair botanical drenches cleanly with rotational paddock resting breaking larval cycles.' },
    ],
  },
  topical_mastitis_footrot_wound_respiratory_salves: {
    hypothesisLabel: 'Guava-Leaf (Psidium guajava) Neonatal Calf Anti-Diarrheals, Chromolaena odorata + Beeswax Wound Ointments, Clove/Citronella/Eucalyptus Bovine Respiratory Oils, Piper betle & Mangosteen Mastitis Extracts, Aloe vera & Papaya Latex Foot-Rot Salves, Botanical Bloat-Relief Oils/Mint/Ginger & Off-Grid Island Ethnovet First-Aid Kits Hypothesis',
    sampleALabel: 'Psidium Guava Calf Diarrhea / Chromolaena Wound Salve / Aloe+Papaya Foot-Rot Balm / Clove-Eucalyptus Respiratory Oil / Bloat-Relief Formula',
    sampleBLabel: 'Calf Diarrhea Recovery <=36 hr, Wound Healing -40% Days, Foot-Rot Cure 89%, Respiratory Relief +38% & Bloat Resolved <45 min',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., BMC Vet. Res. / J. Herb. Med.' },
      { key: 'remedy', label: 'Herbal First-Aid Remedy', type: 'text', placeholder: 'Guava leaf / Chromolaena / Aloe-papaya / Mint-oil' },
      { key: 'indication', label: 'Acute Clinical Indication', type: 'text', placeholder: 'Calf scours / Hoof rot / Wound / Bloat / BRD' },
      { key: 'cure', label: 'Recovery Speed Δ', type: 'text', placeholder: 'Scours <36h, Hoof 89%, Wound -40%d' },
      { key: 'gap', label: 'Emergency Escalation', type: 'text', placeholder: 'Dehydration / Systemic sepsis triage' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Calf Scours, Foot-Rot Salves, Respiratory Oils & Bloat Relief)',
      title: 'Clinic / Island, Cases Treated, Clinical Cure Rate %, Drug-Cost Cut % & Indication',
      addLabel: 'Add Herbal Clinical First-Aid Kit',
      columns: [
        { key: 'faId', label: 'Island / Clinic', type: 'text', placeholder: 'AID-01', mono: true },
        { key: 'casN', label: 'Acute Cases Treated in Field (#)', type: 'number', placeholder: '310', min: '1' },
        { key: 'curPct', label: 'Clinical Recovery Without ABX %', type: 'number', placeholder: '89', step: '2', min: '30', max: '100' },
        { key: 'cstCut', label: 'First-Aid Medicine Cost Savings %', type: 'number', placeholder: '74', step: '2', min: '0', max: '99' },
        { key: 'kind', label: 'Clinical Ethnovet Kit Focus', type: 'select', options: ['Psidium Guava Calf Anti-Diarrheals & Bloat Oils', 'Chromolaena Wound & Aloe-Papaya Foot-Rot Salves', 'Piper betle/Mangosteen Mastitis & Resp Oils', 'Remote Off-Grid Island First-Aid Boxes'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Recovery Speed, Calf Mortality Cut & Toxicity Safety)',
      title: 'Untreated / Slow Days, Botanical Recovery Hrs/Days, Calf/Hoof Survival % & Island Access %',
      addLabel: 'Add Clinical Field Outcome',
      columns: [
        { key: 'clId', label: 'Condition / Site', type: 'text', placeholder: 'CLN-01', mono: true },
        { key: 'baseVal', label: 'Unassisted Calf Scours / Hoof Recovery (days)', type: 'number', placeholder: '8.5', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Botanical + Electrolyte Recovery (days)', type: 'number', placeholder: '3.0', step: '0.2', min: '0.5' },
        { key: 'srvPct', label: 'Calf & Off-Grid Herd Survival %', type: 'number', placeholder: '96', step: '1', min: '50', max: '100' },
        { key: 'redFlag', label: 'Correct Red-Flag Vet Escalation %', type: 'number', placeholder: '98', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'casN', label: 'Acute Rural Clinical Cases Managed', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Calf Diarrhea & Wound Healing Time Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'curPct', label: 'Mean Antibiotic-Free Clinical Cure', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cstCut', label: 'Mean First-Aid Medicine Cost Savings', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Off-Grid Island Community Animal Health Workers', roleResponsibility: 'Stocking sealed guava-tannin, bloat-oil, & wound-beeswax kits in island barangays', coordinationCadence: 'Monthly' },
      { organization: 'Beeswax, Papaya & Medicinal Herb Crafters', roleResponsibility: 'Preparing clean sterile *Chromolaena* antiseptics and *Aloe*-papain hoof-rot pastes', coordinationCadence: 'Monthly' },
      { organization: 'District Veterinary Escalation Surgeons', roleResponsibility: 'Reviewing red-flag severe septicemia or trocar-bloat alerts beyond herbal relief', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Pair Guava-Leaf Scours Remedies Always with Oral Electrolytes', description: 'Tannin slows watery loss, but fluids and salts actually save dehydrated neonatal calves.' },
      { label: 'Train Strict Red-Flag Escalation for Severe Pneumonia & Bloat', description: 'Never delay life-saving emergency trocar or veterinary antibiotics when herbal oils fail.' },
      { label: 'Keep External Wound & Foot-Rot Salves Hygienically Sealed', description: 'Prevent dirty bare-finger dipping inside shared jars from introducing tetanus spores.' },
      { label: 'Protect Off-Grid Island Herds with Clear Pictorial Dosing Spoons', description: 'Eliminate confusing milliliter math by issuing color-coded local dosing scoops.' },
    ],
  },
  village_herbal_qc_women_coops_regulatory_cea: {
    hypothesisLabel: 'Co-Op Medicinal Herb Gardens, Village Herbal QC & Standardization, Smallholder Pharma Drug-Cost Savings, Women-Led Standardized Herbal Cattle Tonic Enterprises, Ruminant Herbal Toxicity & Safe Dosage Bounds, Solar Herbal Drying/Grinding Workshops, University-Village Herbal Validation Micro-Grants, Liquid vs. Powdered Tropical Shelf-Life, Standardized Herbal Vet Registration Pathways, Co-Op Herbal Quality Seals, Consumer WTP for Herbal-Fed Beef/Dairy, Phytotherapy vs. Pharma Village CEA, Youth Herbal Cultivation Workshops & Master Ethnoveterinary Blueprint Hypothesis',
    sampleALabel: 'Co-Op Herb Garden & Solar Grinder / Women Herbal Tonic Enterprise / Toxicity & Shelf-Life QC / Regulatory Herbal Path / Village CEA',
    sampleBLabel: 'Smallholder Drug Spend -64%, Women Co-Op Margin +95%, Powdered Shelf Life 12 Mo, Consumer WTP +18% & CEA 3.9:1',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Phytomedicine / J. Rural Stud.' },
      { key: 'enterprise', label: 'QC / Enterprise / Policy Pillar', type: 'text', placeholder: 'Solar mill / Women tonic / Reg tier / CEA' },
      { key: 'metric', label: 'Standardization / Economic Benchmark', type: 'text', placeholder: 'Moist <10%, 12-mo shelf, WTP +18%' },
      { key: 'impact', label: 'Cost & Margin Δ', type: 'text', placeholder: 'Drug -64%, Women +95%, CEA 3.9:1' },
      { key: 'gap', label: 'Regulatory / Stability Gap', type: 'text', placeholder: 'Fermentation of liquid tonics in heat' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Solar Drying, Village QC Seals, Women Firms & Youth Plots)',
      title: 'Co-Op Plant, Farmers / Women Engaged, Powder Shelf Life (mo), Drug Cost Cut % & Track',
      addLabel: 'Add Village Herbal Enterprise & QC',
      columns: [
        { key: 'hqId', label: 'Co-Op / Workshop', type: 'text', placeholder: 'HRB-01', mono: true },
        { key: 'frmN', label: 'Farmers, Women & Youth Engaged (#)', type: 'number', placeholder: '280', min: '1' },
        { key: 'shlMo', label: 'Solar-Dried Sealed Powder Shelf Life (mo)', type: 'number', placeholder: '12', step: '1', min: '1' },
        { key: 'drgCut', label: 'Smallholder Vet Pharma Spend Cut %', type: 'number', placeholder: '64', step: '2', min: '0', max: '99' },
        { key: 'kind', label: 'Quality & Enterprise Track', type: 'select', options: ['Co-Op Herb Gardens, Solar Mills & Youth Workshops', 'Village Herbal QC, Toxicity Bounds & Shelf-Life', 'Women Standardized Tonic Firms & Quality Seals', 'Uni Validation Micro-Grants, Reg Tiers & CEA'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cost-Effectiveness Ratio, Women Margins & Consumer WTP)',
      title: 'Imported Pharma Cost ($/cow/y), Herbal CEA Cost, Women Enterprise Lift +% & Herbal-Fed WTP +%',
      addLabel: 'Add Economic & Regulatory Audit',
      columns: [
        { key: 'ceId', label: 'District / Seal', type: 'text', placeholder: 'CEA-26', mono: true },
        { key: 'baseVal', label: 'Conventional Imported Vet Drug Cost ($/cow/yr)', type: 'number', placeholder: '48', step: '2', min: '2' },
        { key: 'endVal', label: 'Validated Village Phytotherapy Cost ($/cow/yr)', type: 'number', placeholder: '17', step: '1', min: '1' },
        { key: 'wmnUp', label: 'Women Herbal Enterprise Margin Lift (+%)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'wtpUp', label: 'Consumer "Herbal-Fed" Beef/Milk WTP (+%)', type: 'number', placeholder: '18', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Village Growers, Women & Youth in Phytotherapy', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Smallholder Veterinary Drug Cost Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'shlMo', label: 'Mean Tropical Sealed Powder Shelf Life', unit: ' mo', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'wmnUp', label: 'Mean Women Herbal Tonic Margin Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women-Led Village Herbal Processing Co-Ops', roleResponsibility: 'Running solar dryers, stainless spice mills, and moisture-barrier sealed tonic packaging', coordinationCadence: 'Monthly' },
      { organization: 'University-Village Micro-Grant Phytochemists', roleResponsibility: 'Validating active marker stability, microbial limits, and toxicity LD50 safety bounds', coordinationCadence: 'Quarterly' },
      { organization: 'National Vet-Drug & Quality-Seal Regulators', roleResponsibility: 'Creating tiered botanical registration pathways avoiding heavy synthetic-molecule hurdles', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Favor Dry Vacuum-Sealed Powders Over Unpreserved Tropical Liquids', description: 'Raw water decoctions ferment and grow mycotoxins quickly in warm village barns.' },
      { label: 'Publish Explicit Upper Toxicity Thresholds on Every Herbal Packet', description: 'List exact weight-banded spoon doses and pregnancy contraindications clearly.' },
      { label: 'Never Make Unproven Miracle Cures Against Viral Outbreaks Like FMD', description: 'Position herbs honestly as supportive immunity & care—never substituting emergency vaccines.' },
      { label: 'Protect Women Herbal Co-Ops Against Predatory Wholesale Brokers', description: 'Build direct cooperative buyer seals connecting herbal processors straight to regional dairies.' },
    ],
  },
};

export function buildCluster78Config(spec: Cluster78ConfigSpec): ProjectInstrumentConfig {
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
