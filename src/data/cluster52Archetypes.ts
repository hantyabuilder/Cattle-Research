import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster52Archetype =
  | 'mineral_mapping_boluses_chelates'
  | 'mycotoxin_binders_drying_enzymes'
  | 'plant_toxins_cyanide_mimosine_alkaloids'
  | 'heavy_metals_fluoride_pfas_plastics'
  | 'qa_labs_antidotes_labels_charter';

export interface Cluster52ConfigSpec {
  slug: string;
  archetype: Cluster52Archetype;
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

const ARCHETYPES: Record<Cluster52Archetype, Tpl> = {
  mineral_mapping_boluses_chelates: {
    hypothesisLabel: 'Mineral Mapping, Boluses, Marine Blocks, Peat Cu-Mo, Chelates, Se-Yeast, Ca:P, Rock P, Goiter, WMD, MgO & Lime Hypothesis',
    sampleALabel: 'Mineral Map / Rumen Bolus / Marine Block / Cu-Mo / Chelate / Se-Yeast / Ca:P / Goiter / WMD / MgO / Lime',
    sampleBLabel: 'Deficiency Cut %, Fertility/CR1 +%, Cost Cut % & Hoof/RP/Mortality Drop',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Anim. Sci.' },
      { key: 'min', label: 'Element / Premix', type: 'text', placeholder: 'Cu / Zn / Se / Ca:P / Mg' },
      { key: 'herd', label: 'Herds (n)', type: 'text', placeholder: '40–300 cows' },
      { key: 'gain', label: 'Health & Fert.', type: 'text', placeholder: '+12% CR1, -60% RP' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Fe/Mo lock' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mineral Cohorts)',
      title: 'Herds/Samples, Target Element, Cost $/yr & Track Log',
      addLabel: 'Add Mineral Cohort',
      columns: [
        { key: 'mnId', label: 'District / Arm', type: 'text', placeholder: 'MIN-01', mono: true },
        { key: 'headN', label: 'Cattle (n)', type: 'number', placeholder: '60', min: '1' },
        { key: 'costYr', label: 'Cost ($/hd/y)', type: 'number', placeholder: '9', step: '0.5', min: '0' },
        { key: 'defPct', label: 'Baseline Defic. %', type: 'number', placeholder: '46', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['District Map / Bolus / Marine Block', 'Peat Cu-Mo / Acid Fe / Soil Lime', 'Chelated Zn-Cu / Se-Yeast / Ca:P', 'Goiter / WMD / MgO / Rock P'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Status & Fertility)',
      title: 'Deficiency/Symptom Cut, Status Pass % & CR1 Lift +%',
      addLabel: 'Add Assay Wave',
      columns: [
        { key: 'awId', label: 'Day / Season', type: 'text', placeholder: 'D120', mono: true },
        { key: 'baseVal', label: 'Baseline Issue %', type: 'number', placeholder: '44', step: '1', min: '0' },
        { key: 'endVal', label: 'Treated Issue %', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'okPct', label: 'Mineral Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'crLift', label: 'CR1 / Milk (+%)', type: 'number', placeholder: '12', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Cattle Assayed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costYr', label: 'Mean Cost/hd/yr', unit: ' $', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Deficiency Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'okPct', label: 'Mean Mineral Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Soil & Blood Labs', roleResponsibility: 'Running ICP-OES forage/serum panels guiding district mineral mixes', coordinationCadence: 'Seasonal' },
      { organization: 'Co-Op Mineral Mixers', roleResponsibility: 'Pressing area-specific marine blocks and defluorinated Ca:P supplements', coordinationCadence: 'Monthly' },
      { organization: 'Rangeland & Highland Vets', roleResponsibility: 'Dosing 6-month Cu/Co/Se boluses and Vit E-Se newborn calf shots', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Ban Un-Defluorinated Rock Phosphate', description: 'Screen cheap mineral rocks keeping toxic fluorine out of cattle bones.' },
      { label: 'Prevent Starving Goiter & WMD Calves', description: 'Proactively dose iodine and Se-Vit E in depleted mountain valleys.' },
      { label: 'True Local Soil Evidence Only', description: 'Replace one-size imported premixes with mapped local soil chemistry.' },
      { label: 'Zero Bone-Chewing Botulism', description: 'Supply loose phosphorus licks and clear pasture carrion in dry rangelands.' },
    ],
  },
  mycotoxin_binders_drying_enzymes: {
    hypothesisLabel: 'Mycotoxin Surveys, Clay/Biochar Binders, Liver Herbs, Test Strips, Solar Dryers, Enzymes & Longevity Hypothesis',
    sampleALabel: 'Mycotoxin Survey / Clay-Biochar / Liver Herbs / Strip / Solar Dryer / Enzyme / Chronic Drag',
    sampleBLabel: 'AFB1/AFM1 Cut %, Moisture <13%, Cost $/day & Consumer Milk Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Toxins / J. Dairy' },
      { key: 'agent', label: 'Toxin / Binder', type: 'text', placeholder: 'AFB1 / Biochar / Dryer' },
      { key: 'lots', label: 'Samples / Cows', type: 'text', placeholder: '40–300 lots' },
      { key: 'gain', label: 'Detox Gain', type: 'text', placeholder: '-82% AFM1, <13% H2O' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Humidity / rain' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Feed Lots & Mitigation)',
      title: 'Feed Lots/Cows, Baseline AFB1 ppb, Cost $/d & Track Log',
      addLabel: 'Add Mitigation Arm',
      columns: [
        { key: 'mtId', label: 'Mill / Arm', type: 'text', placeholder: 'MYC-01', mono: true },
        { key: 'lotsN', label: 'Lots / Cows', type: 'number', placeholder: '80', min: '1' },
        { key: 'basePpb', label: 'Raw AFB1 (ppb)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'costUsd', label: 'Cost ($/c or t)', type: 'number', placeholder: '0.04', step: '0.01', min: '0' },
        { key: 'kind', label: 'Control', type: 'select', options: ['Bentonite / Activated Biochar', 'Solar Grain Dryer / Color Strip', 'Bio-Enzyme / Herbal Liver', 'Survey / Chronic Longevity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Milk Carryover & Safety)',
      title: 'AFM1/Toxin Cut, Safe Milk Pass % & Milk Yield Lift',
      addLabel: 'Add Elisa / HPLC Batch',
      columns: [
        { key: 'elId', label: 'Batch / Mo', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Control AFM1 (ppb)', type: 'number', placeholder: '0.95', step: '0.05', min: '0' },
        { key: 'endVal', label: 'Bound AFM1 (ppb)', type: 'number', placeholder: '0.16', step: '0.02', min: '0' },
        { key: 'safPct', label: 'Below Limit Pass %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Milk Lift (+L/d)', type: 'number', placeholder: '1.2', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'lotsN', label: 'Lots / Cows Tested', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Milk AFM1 Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Below Limit', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'mlkAdd', label: 'Mean Yield Lift', unit: ' L/d', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Feed Mill Buyers', roleResponsibility: 'Running 5-min colorimetric gate strips rejecting damp moldy corn loads', coordinationCadence: 'Daily' },
      { organization: 'Solar Dryer & Biochar Teams', roleResponsibility: 'Drying harvest grain <13% H2O and grinding acid-washed clay/biochar binders', coordinationCadence: 'Weekly' },
      { organization: 'Dairy Quality Regulators', roleResponsibility: 'Auditing raw milk AFM1 compliance protecting infants and school programs', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Selling Moldy Feed to Smallholders', description: 'Enforce transparent gate-strip rejections halting rotten grain dumping.' },
      { label: 'Protect Infants From Milk AFM1', description: 'Keep lactating cow aflatoxin strictly below <0.5 ppb child safety caps.' },
      { label: 'Verify Binders Dont Steal Vitamins', description: 'Test clay/biochar doses confirming trace mineral absorption stays intact.' },
      { label: 'Prevent Mycotoxins at Drying', description: 'Fix post-harvest drying moisture first rather than masking spoiled grain.' },
    ],
  },
  plant_toxins_cyanide_mimosine_alkaloids: {
    hypothesisLabel: 'Grass Nitrates, Cassava/Sorghum HCN, Leucaena Mimosine, Gossypol, Alkaloids, PEG Tannins & Sulfur Hypothesis',
    sampleALabel: 'Post-Drought NO3 / HCN Detox / Mimosine / Gossypol / Lantana-Crotalaria / PEG-Clay / Sulfur Caps',
    sampleBLabel: 'Toxin PPM Drop %, Mortality/PEM Cut %, Safe Max Inclusion % & Cattle ADG g/d',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci.' },
      { key: 'toxin', label: 'Phytotoxin', type: 'text', placeholder: 'HCN / NO3 / Mimosine' },
      { key: 'diet', label: 'Detox Step', type: 'text', placeholder: 'Wilt / Ensile / S. jonesii' },
      { key: 'gain', label: 'Safety Margin', type: 'text', placeholder: '-88% HCN, 0% PEM' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dry hunger' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Phytotoxin Screening)',
      title: 'Batches/Cattle, Raw Toxin ppm, Max Safe DM % & Track',
      addLabel: 'Add Detox Protocol',
      columns: [
        { key: 'pxId', label: 'Feed / Farm', type: 'text', placeholder: 'PHY-01', mono: true },
        { key: 'headN', label: 'Cattle (n)', type: 'number', placeholder: '45', min: '1' },
        { key: 'rawPpm', label: 'Raw Toxin (ppm)', type: 'number', placeholder: '680', step: '20', min: '0' },
        { key: 'maxDm', label: 'Safe Cap (% DM)', type: 'number', placeholder: '25', min: '0', max: '100' },
        { key: 'kind', label: 'Hazard', type: 'select', options: ['Grass Nitrate / Sulfur PEM', 'Cassava / Sorghum HCN', 'Leucaena Mimosine / Browse PEG', 'Bull Gossypol / Lantana Weed'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Detox & Herd Safety)',
      title: 'Toxin PPM Cut, Clinical Pass % & Gain ADG g/d',
      addLabel: 'Add Detox Check',
      columns: [
        { key: 'dcId', label: 'Trial / Hr', type: 'text', placeholder: 'WILT-24', mono: true },
        { key: 'baseVal', label: 'Pre-Detox ppm/%', type: 'number', placeholder: '680', step: '10', min: '0' },
        { key: 'endVal', label: 'Post-Detox ppm/%', type: 'number', placeholder: '75', step: '5', min: '0' },
        { key: 'safPct', label: 'Survival / Motil. %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'adgG', label: 'ADG (g/day)', type: 'number', placeholder: '690', step: '15', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Cattle Protected', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Phytotoxin Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Survival / Ok', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'adgG', label: 'Mean ADG', unit: ' g/d', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Toxicology Advisors', roleResponsibility: 'Teaching 24-hr sun-wilting, afternoon nitrate cuts, and S. jonesii dosing', coordinationCadence: 'Seasonal' },
      { organization: 'Dryland & Cassava Farmers', roleResponsibility: 'Grubbing toxic dryland weeds and capping fresh cassava/cottonseed rates', coordinationCadence: 'Monthly' },
      { organization: 'Artificial Insemination Bull Hubs', roleResponsibility: 'Auditing gossypol caps protecting breeding bull semen quality year-round', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Clear Toxic Weeds Before Hungry Droughts', description: 'Help farmers eradicate Lantana/Crotalaria ahead of dry-season scarcity.' },
      { label: 'Mandatory Wilt Labels on Cassava Leaf', description: 'Never feed fresh wilted-free cassava or drought-stressed sorghum blindly.' },
      { label: 'Protect Breeding Bull Fertility', description: 'Hold cottonseed gossypol strictly safe preserving community herd calving.' },
      { label: 'Cap Co-Product Dietary Sulfur', description: 'Monitor DDGS/molasses water+feed total sulfur stopping brain blindness.' },
    ],
  },
  heavy_metals_fluoride_pfas_plastics: {
    hypothesisLabel: 'Mining Metals, Residues, Fluoride, Microplastics, Dioxins, Radioisotopes, Food Waste, Magnets, Phytoremediation, Salinity, Litter & PFAS Hypothesis',
    sampleALabel: 'Mining Metals / Pesticides / Fluoride / Microplastic / Dioxin / Radio / Magnet / Phytorem. / Salinity / Litter / PFAS',
    sampleBLabel: 'Contaminant/Residue Cut %, Buffer Distance km/m, Milk Compliance % & Safe Disposal Rate',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sci. Total Environ.' },
      { key: 'contam', label: 'Contaminant', type: 'text', placeholder: 'Cd / F / PFAS / Dioxin' },
      { key: 'sites', label: 'Zones Tested', type: 'text', placeholder: '3–25 zones' },
      { key: 'gain', label: 'Shield Result', type: 'text', placeholder: '-82% F, 0% milk TEQ' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Soil legacy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Environmental Monitoring)',
      title: 'Sites/Herds, Contaminant Level, Safe Buffer & Track Log',
      addLabel: 'Add Sentinel Zone',
      columns: [
        { key: 'envId', label: 'Zone / Well', type: 'text', placeholder: 'ENV-01', mono: true },
        { key: 'herdsN', label: 'Farms / Samples', type: 'number', placeholder: '40', min: '1' },
        { key: 'bufKm', label: 'Buffer / Depth', type: 'number', placeholder: '2.5', step: '0.5', min: '0' },
        { key: 'cmpPct', label: 'Milk / MRL Pass %', type: 'number', placeholder: '96', min: '0', max: '100' },
        { key: 'kind', label: 'Exposure', type: 'select', options: ['Mining Metals / Phytoremediation', 'Volcanic Fluoride / Coastal Salinity', 'Pesticide / Litter Drugs / PFAS', 'Dioxin / Plastics / Radio / Magnets'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Risk Elimination)',
      title: 'Hazard/Residue Cut, Safe Pass % & Herd Health Gain',
      addLabel: 'Add Mitigation Audit',
      columns: [
        { key: 'maId', label: 'Audit Cycle', type: 'text', placeholder: 'A2026', mono: true },
        { key: 'baseVal', label: 'Exposed Level', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Mitigated Level', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'pasPct', label: 'Safe Spec Pass %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'costU', label: 'Mitigation ($/u)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'herdsN', label: 'Farms / Samples', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Milk / MRL Pass', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Hazard Exposure Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'pasPct', label: 'Mean Safe Spec Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental Health Labs', roleResponsibility: 'Running ICP-MS heavy metals, GC-MS dioxins/PFAS, and coastal TDS wells', coordinationCadence: 'Quarterly' },
      { organization: 'Peri-Urban Food-Waste Processors', roleResponsibility: 'Operating magnetic chutes, de-packers, and thermal sterilization lines', coordinationCadence: 'Weekly' },
      { organization: 'Village Herd Protection Teams', roleResponsibility: 'Administering $2.50 rumen magnets and planting metal-trapping willow strips', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Grazing Near Open Plastic Burning', description: 'Enforce strict setback bans blocking dioxins from concentrating in cow fat.' },
      { label: 'Zero Unfiltered Mining Runoff', description: 'Intercept toxic Cd/Pb/As streams using non-edible phytoremediation hedges.' },
      { label: 'Open Citizen Contamination Data', description: 'Publish heavy-metal and radioisotope baselines openly near power/mine sites.' },
      { label: 'Keep Hardware Out of Urban Herds', description: 'Provide low-cost rumen magnets saving street-foraging cows from fatal wires.' },
    ],
  },
  qa_labs_antidotes_labels_charter: {
    hypothesisLabel: 'Field Guides, Mill Cross-Contam, Small Mill QA, NIR Apps, Co-Op Labs, Antidote Kits, School Milk, Bag Labels & Charter Hypothesis',
    sampleALabel: 'Field Guide / Mill Flush / Mill QA / Pocket NIR / Co-Op Lab / Antidote Kit / School Metal / Bag Label / Charter',
    sampleBLabel: 'Turnaround/Fraud Cut %, Label/Milk Pass 100%, Save % & Cost $/sample',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Ctrl / J. AOAC' },
      { key: 'system', label: 'QA / Safety Tool', type: 'text', placeholder: 'NIR / Co-Op Lab / Antidote' },
      { key: 'scope', label: 'Mills / Teams', type: 'text', placeholder: '10–120 mills' },
      { key: 'gain', label: 'Safety Gain', type: 'text', placeholder: '-80% fraud, 100% milk ok' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Calibration' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (QA Labs & Kits)',
      title: 'Mills/Schools/Teams, Samples/yr, Cost $/test & Track',
      addLabel: 'Add QA Hub',
      columns: [
        { key: 'qaId', label: 'Hub / Mill', type: 'text', placeholder: 'QA-01', mono: true },
        { key: 'entN', label: 'Mills / Teams', type: 'number', placeholder: '28', min: '1' },
        { key: 'smpY', label: 'Tests / Kits (#)', type: 'number', placeholder: '450', min: '1' },
        { key: 'costT', label: 'Cost ($/test)', type: 'number', placeholder: '3.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['Co-Op Feed Lab / Pocket NIR', 'Mill Flush / Bag QA Labels', 'School-Milk Metal Guardrails', 'Field Guides / Antidotes / Charter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Verification & Lives)',
      title: 'Fraud/TAT Cut, Safety Compliance % & Antidote Save %',
      addLabel: 'Add Audit Wave',
      columns: [
        { key: 'awId', label: 'Quarter', type: 'text', placeholder: 'Q4-26', mono: true },
        { key: 'baseVal', label: 'Baseline Fraud/TAT', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Audited Fraud/TAT', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'cmpPct', label: 'Compliance / Save %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'trustAdd', label: 'Mill/Milk Trust (+%)', type: 'number', placeholder: '34', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpY', label: 'Tests / Kits Logged', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costT', label: 'Mean Cost / Test', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fraud / Delay Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cmpPct', label: 'Mean Pass / Save %', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Mini Feed Labs', roleResponsibility: 'Running 8-second NIR scans, Brix/ash checks, and clean-bag QR labels', coordinationCadence: 'Weekly' },
      { organization: 'School Nutrition Auditors', roleResponsibility: 'Enforcing quarterly Pb/Cd/As/AFM1 screening protecting school-milk cartons', coordinationCadence: 'Quarterly' },
      { organization: 'Village Emergency Para-Vets', roleResponsibility: 'Carrying ready-dosed thiosulfate and methylene blue poison antidote vials', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Adulterated Feed Fraud', description: 'Expose illegal rice-hull fillers and fake urea-protein spikes protecting farms.' },
      { label: 'Protect School-Milk Infant Purity', description: 'Require 100% heavy-metal and AFM1 clearance on children’s dairy contracts.' },
      { label: 'Prevent Medicated-Feed Mill Spills', description: 'Enforce strict batch flushing keeping ionophores safely off non-target pens.' },
      { label: 'Free Offline Poison Field Guides', description: 'Distribute visual toxin handbooks open-access to every rural livestock advisor.' },
    ],
  },
};

export function buildCluster52Config(spec: Cluster52ConfigSpec): ProjectInstrumentConfig {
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
