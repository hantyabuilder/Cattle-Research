import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster42Archetype =
  | 'silage_inoculant_fermentation'
  | 'waste_byproduct_bioprocessing'
  | 'silo_hardware_preservation'
  | 'toxin_safety_ch4_lca'
  | 'feed_banks_qa_blueprint';

export interface Cluster42ConfigSpec {
  slug: string;
  archetype: Cluster42Archetype;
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

const ARCHETYPES: Record<Cluster42Archetype, Tpl> = {
  silage_inoculant_fermentation: {
    hypothesisLabel: 'LAB Inoculant, FTMR, Legume Sugar, Co-Ensiling, Tapai, N Retention & Burning Hypothesis',
    sampleALabel: 'LAB / FTMR / Molasses / Co-Ensile / Tapai / Straw No-Burn / N Retention / Aerobic Acids',
    sampleBLabel: 'Target pH, Lactic %, DM/Spoil Loss Cut % & Ammonia-N %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Grass Forage / JDS' },
      { key: 'strain', label: 'Additive / Mix', type: 'text', placeholder: 'LAB / Molasses / Tapai' },
      { key: 'dmPct', label: 'Init. DM %', type: 'text', placeholder: '22–38% DM' },
      { key: 'gain', label: 'Ferment pH', type: 'text', placeholder: 'pH 3.9, -68% mold' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Effluent / air' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Batches & Additives)',
      title: 'Mini-Silos, Fresh Mass (kg), DM %, Inoculant Dose & Log',
      addLabel: 'Add Silo Batch',
      columns: [
        { key: 'sbId', label: 'Batch / Arm', type: 'text', placeholder: 'SIL-01', mono: true },
        { key: 'kgMass', label: 'Mass (kg)', type: 'number', placeholder: '120', min: '1' },
        { key: 'dmPct', label: 'Init. DM %', type: 'number', placeholder: '28', step: '1', min: '10', max: '90' },
        { key: 'costUsd', label: 'Add. Cost $/t', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'Track', type: 'select', options: ['LAB / Tapai Inoculant', 'FTMR / Co-Ensile / Sugar', 'Aerobic Acid / N Retention', 'No-Burn Rice Straw Aid'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Acid Quality & Loss)',
      title: 'Baseline vs. Inoculated Loss %, Final pH & Aerobic Hrs',
      addLabel: 'Add Opening Assay',
      columns: [
        { key: 'opId', label: 'Day / Opening', type: 'text', placeholder: 'D045', mono: true },
        { key: 'baseVal', label: 'Control Loss %', type: 'number', placeholder: '19', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Loss %', type: 'number', placeholder: '5.5', step: '0.5', min: '0' },
        { key: 'phVal', label: 'Final pH', type: 'number', placeholder: '3.9', step: '0.1', min: '3', max: '8' },
        { key: 'aerH', label: 'Aerobic Stable (h)', type: 'number', placeholder: '78', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kgMass', label: 'Total Mass Ensiled', unit: ' kg', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'phVal', label: 'Mean Final pH', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'DM / Spoil Loss Δ' },
      { kind: 'avg', source: 'downstream', key: 'aerH', label: 'Mean Stable Hrs', unit: ' h', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Microbiology / Feed Labs', roleResponsibility: 'Isolating safe Tapai/LAB cultures, organic acid curves, and NH3-N checks', coordinationCadence: 'Monthly' },
      { organization: 'Village Silage Operators', roleResponsibility: 'Wilting checks, uniform mixing, tight sealing, and opening logs', coordinationCadence: 'Weekly' },
      { organization: 'Clean-Air Rice Cooperatives', roleResponsibility: 'Distributing inoculant vouchers replacing smoky post-harvest field burning', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Food-Grade Indigenous Microbes', description: 'Use safe GRAS LAB/yeast isolates honoring local Tapai biodiversity.' },
      { label: 'End Open Field Straw Haze', description: 'Prioritize baling rice straw protecting village children’s respiratory health.' },
      { label: 'Zero Unmanaged Acid Runoff', description: 'Wilt wet grass or capture effluent guarding nearby fish ponds and creeks.' },
      { label: 'Honest Shelf-Stability Tests', description: 'Report aerobic heating hours clearly under real 32 °C tropical humidity.' },
    ],
  },
  waste_byproduct_bioprocessing: {
    hypothesisLabel: 'PKC, Straw, Pineapple, Cocoa, Coffee, Okara, Sago, Banana, Brewery, Mango, Blood, Veggie & Sisal Hypothesis',
    sampleALabel: 'PKC / Rice Straw / Pineapple / Cocoa / Coffee / Okara / Sago / Banana / Brewery / Mango / Veggie / Sisal',
    sampleBLabel: 'CP +%, IVDMD/FCR Gain, Feed Cost Cut % & Waste Diverted',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Tech.' },
      { key: 'waste', label: 'Feedstock', type: 'text', placeholder: 'Okara / PKC / Cocoa' },
      { key: 'proc', label: 'Bioprocess', type: 'text', placeholder: 'SSF / Yeast / Ensile' },
      { key: 'gain', label: 'Upgrade', type: 'text', placeholder: '+8% CP, -42% cost' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Toxin / wet' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Waste Intake & Upgrade)',
      title: 'Feedstock Tonnes, Init. Moisture %, CP % & Track Log',
      addLabel: 'Add Waste Stream',
      columns: [
        { key: 'wsId', label: 'Stream / Batch', type: 'text', placeholder: 'WST-01', mono: true },
        { key: 'tonN', label: 'Mass (t/mo)', type: 'number', placeholder: '18', step: '0.5', min: '0.1' },
        { key: 'cpPct', label: 'Final CP %', type: 'number', placeholder: '21', step: '0.5', min: '0', max: '90' },
        { key: 'costUsd', label: 'Process ($/t)', type: 'number', placeholder: '24', step: '1', min: '0' },
        { key: 'kind', label: 'Source', type: 'select', options: ['Palm / Cocoa / Sago / Sisal', 'Pineapple / Banana / Mango / Nut', 'Okara / Coffee / Brewery / Veggie', 'Straw / Blood / Hyacinth / FCR'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Digestibility & Margin)',
      title: 'Raw vs. Fermented Cost/FCR, IVDMD % & ADG',
      addLabel: 'Add Feeding Trial',
      columns: [
        { key: 'ftId', label: 'Trial / Diet', type: 'text', placeholder: 'D01', mono: true },
        { key: 'baseVal', label: 'Control Cost/FCR', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Waste-Fed Cost/FCR', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'ivdPct', label: 'IVDMD (%)', type: 'number', placeholder: '68', step: '0.5', min: '0', max: '100' },
        { key: 'adgKg', label: 'ADG (kg/day)', type: 'number', placeholder: '1.05', step: '0.05', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonN', label: 'Waste Diverted', unit: ' t/mo', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Final CP', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / FCR Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'ivdPct', label: 'Mean IVDMD', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agro-Industry & Wet Markets', roleResponsibility: 'Clean source separation of peels, okara, spent grain, and shells pre-rot', coordinationCadence: 'Weekly' },
      { organization: 'Animal Feed Biotech Labs', roleResponsibility: 'Screening fungal SSF, HCN, theobromine, caffeine, and heavy metals', coordinationCadence: 'Monthly' },
      { organization: 'Beef/Dairy Finishing Co-Ops', roleResponsibility: 'Weighing intake, FCR, ADG, and milk flavor across waste-fed herds', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Strict Heavy-Metal & Pathogen Screens', description: 'Verify hyacinth, blood, litter, and market wastes safe before any cow eats.' },
      { label: 'Never Use Toxic Mold Fungi', description: 'Confirm non-mycotoxigenic Aspergillus/Trichoderma strains for all SSF.' },
      { label: 'Fair Tipping-Fee Sharing', description: 'Avoid paying factories to take clean feed while guarding smallholder margins.' },
      { label: 'Complete Cyanide Detox Checks', description: 'Hold bitter cassava peel silos closed until HCN verifies <25 ppm.' },
    ],
  },
  silo_hardware_preservation: {
    hypothesisLabel: 'Vacuum Drum, Biogas Chamber, Trench/Bunker, Effluent, Sensor, Mobile Hub, Wilter, Cover & Pit Hypothesis',
    sampleALabel: 'Vacuum Drum / Biogas Heat / Trench vs Bunker / Sensor / Mobile Unit / Wilter / Cover / Flood Pit',
    sampleBLabel: 'Mold/Effluent/Loss Cut %, Density kg DM/m3, Cost $/t & Durability Years',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosyst. Eng.' },
      { key: 'unit', label: 'Silo / Tech', type: 'text', placeholder: 'Drum / Sensor / Pit / Wilter' },
      { key: 'cap', label: 'Capacity', type: 'text', placeholder: '0.1–50 tonnes' },
      { key: 'gain', label: 'Loss Cut', type: 'text', placeholder: '<4% mold, 640 kg/m3' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Flood / UV' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Silos & Hardware)',
      title: 'Units Built, Capacity (t), Compaction kg/m3 & Cost Log',
      addLabel: 'Add Silo / Tech',
      columns: [
        { key: 'shId', label: 'Unit / Site', type: 'text', placeholder: 'SLH-01', mono: true },
        { key: 'capT', label: 'Cap. (tonnes)', type: 'number', placeholder: '12', step: '0.5', min: '0.1' },
        { key: 'denKg', label: 'Density (kg/m3)', type: 'number', placeholder: '620', min: '100' },
        { key: 'costUsd', label: 'Cost ($/t cap.)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'kind', label: 'Design', type: 'select', options: ['Vacuum Drum / Bags / Cover', 'Trench / Bunker / Flood Pit', 'Biogas Heat / Effluent Drain', 'Sensor Probe / Mobile / Wilter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Loss & Durability)',
      title: 'Spoil/Effluent/Plastic Cut, Recovery % & Life Years',
      addLabel: 'Add Site Audit',
      columns: [
        { key: 'saId', label: 'Season / Yr', type: 'text', placeholder: 'MON-26', mono: true },
        { key: 'baseVal', label: 'Control Spoil %', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Built Spoil %', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'recPct', label: 'DM Recovery %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'yrLife', label: 'Service Life (yr)', type: 'number', placeholder: '10', step: '1', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capT', label: 'Storage Capacity', unit: ' t', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'denKg', label: 'Mean Density', unit: ' kg/m3', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Spoil / Leak Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'recPct', label: 'Mean DM Recovery', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Construction Crews', roleResponsibility: 'Flood-raised aprons, drainage pipes, rodent guards, and sealing tests', coordinationCadence: 'Seasonal' },
      { organization: 'Mobile Chop-Pack Teams', roleResponsibility: 'Bringing PTO choppers and drum packers directly to tiny clustered farms', coordinationCadence: 'Monthly' },
      { organization: 'Open-Hardware Sensor Builders', roleResponsibility: 'Installing CO2/temp/pH lance probes with offline SMS leak alerts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Cut Single-Use Silage Plastic', description: 'Favor reusable blue drums and UV tarps over annual thrown thin films.' },
      { label: 'Zero Stream Effluent Dumping', description: 'Collect acidic grass juice cleanly for diluted pasture bio-fertilizer.' },
      { label: 'Flood & Cyclone Proofing', description: 'Site communal feed reserves above 20-year monsoon floodwater lines.' },
      { label: 'Safe Pit-Entry Ventilation', description: 'Post fatal CO2/NO2 silo-gas warnings on all deep bunker/trench walls.' },
    ],
  },
  toxin_safety_ch4_lca: {
    hypothesisLabel: 'Mycotoxin Detox, Cyanide Kinetics, Fermented Seaweed CH4, Residue CH4 & Carbon LCA Hypothesis',
    sampleALabel: 'LAB Mycotoxin / Cassava HCN / Seaweed CH4 / Residue CH4 / Waste vs. Corn LCA',
    sampleBLabel: 'Toxin/HCN/CH4/CO2e Cut %, Safety Pass %, Shelf Mo & Land Spared',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Toxins / J. Clean. Prod.' },
      { key: 'target', label: 'Toxin / GHG', type: 'text', placeholder: 'AFB1 / HCN / CH4 / CO2e' },
      { key: 'assay', label: 'Method', type: 'text', placeholder: 'HPLC / Chamber / LCA' },
      { key: 'gain', label: 'Cut %', type: 'text', placeholder: '-92% HCN, -38% CO2e' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Active loss' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Assays & Chambers)',
      title: 'Samples Tested, Baseline ppm/g, Shelf Mo & Track Log',
      addLabel: 'Add Safety / LCA Lot',
      columns: [
        { key: 'lxId', label: 'Lot / Study', type: 'text', placeholder: 'SAF-01', mono: true },
        { key: 'smpN', label: 'Samples (n)', type: 'number', placeholder: '40', min: '1' },
        { key: 'basePpm', label: 'Init. Risk (ppm/g)', type: 'number', placeholder: '320', step: '5', min: '0' },
        { key: 'shfMo', label: 'Shelf Hold (mo)', type: 'number', placeholder: '6', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['AFB1 / ZEA LAB Detox', 'Cassava HCN Kinetics', 'Seaweed / Residue CH4', 'Local Waste vs. Corn LCA'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Detox & GHG Savings)',
      title: 'Baseline vs. Final Risk/CH4/CO2e & Safe Pass %',
      addLabel: 'Add Lab Result',
      columns: [
        { key: 'lrId', label: 'Arm / Day', type: 'text', placeholder: 'D021', mono: true },
        { key: 'baseVal', label: 'Raw / Corn Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Fermented Risk', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'safPct', label: 'Safe Spec Pass %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'lndHa', label: 'Cost Saved ($/t)', type: 'number', placeholder: '42', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Samples Verified', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'shfMo', label: 'Mean Shelf Hold', unit: ' mo', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Toxin / GHG Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Safe Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Food-Toxin & Milk Safety Labs', roleResponsibility: 'HPLC/ELISA AFB1, ZEA, HCN, and bromoform residue testing on feeds', coordinationCadence: 'Monthly' },
      { organization: 'Rumen GHG Researchers', roleResponsibility: 'In-vitro gas, GreenFeed, and cradle-to-bunk LCA carbon accounting', coordinationCadence: 'Quarterly' },
      { organization: 'Feed-Bank Quality Boards', roleResponsibility: 'Locking suspect lots out of dairy herds until lab release clears', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Zero Unverified Toxic Releases', description: 'Never release fermented cassava or moldy corn without lab threshold proof.' },
      { label: 'Transparent Seaweed Halogen Limits', description: 'Monitor milk iodine and bromoform ensuring human dairy safety stays intact.' },
      { label: 'Conservative LCA Boundaries', description: 'Disclose transport diesel and plastic wraps honestly in carbon totals.' },
      { label: 'Open Milk-Safety Alerts', description: 'Notify cooperative farmers rapidly if AFB1/ZEA lots exceed safe caps.' },
    ],
  },
  feed_banks_qa_blueprint: {
    hypothesisLabel: 'Baling Biz, Feed Banks, Grade Charts, Cert. Labels, Spoilage Manual, Biogas-Silage & Master Hypothesis',
    sampleALabel: 'Baling Micro-Biz / Feed Bank / Grade Chart / Co-Op Label / Manual / Biogas-Silage / Master Plan',
    sampleBLabel: 'Net Margin $/t, Import/Loss Cut %, Grade-A % & Price Stability',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agribus. / Dev.' },
      { key: 'model', label: 'Enterprise / Std.', type: 'text', placeholder: 'Feed Bank / Label / Hub' },
      { key: 'scale', label: 'Tonnes / Yr', type: 'text', placeholder: '100–5,000 t/yr' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '+18% price, -38% imp.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Haul / trust' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Hubs & Certified Lots)',
      title: 'Tonnes Traded, Grade-A %, Unit Margin $/t & Track Log',
      addLabel: 'Add Hub / Co-Op',
      columns: [
        { key: 'hbId', label: 'Hub / Zone', type: 'text', placeholder: 'FBK-01', mono: true },
        { key: 'tonYr', label: 'Volume (t/yr)', type: 'number', placeholder: '450', min: '1' },
        { key: 'mgnUsd', label: 'Margin ($/t)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'grdPct', label: 'Grade-A Share %', type: 'number', placeholder: '84', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Baling / Feed Bank Biz', 'Grade Chart / Cert. Label', 'Spoilage Guide / Biogas-Hub', 'Master Bioprocess Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Stability & Self-Reliance)',
      title: 'Import/Volatility/Loss Cut, Repeat % & Payback Mo',
      addLabel: 'Add Annual Review',
      columns: [
        { key: 'rvId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Imp./Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Local Bank Imp./Loss', type: 'number', placeholder: '48', step: '0.5', min: '0' },
        { key: 'repPct', label: 'Buyer Repeat %', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'pbMo', label: 'Payback (mo)', type: 'number', placeholder: '15', step: '1', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonYr', label: 'Volume Traded', unit: ' t/yr', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'grdPct', label: 'Mean Grade-A', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Import / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'repPct', label: 'Mean Repeat Buy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Youth Silage Micro-Enterprises', roleResponsibility: 'Baling, lot grading, vacuum sealing, and regional dry-season trucking', coordinationCadence: 'Monthly' },
      { organization: 'Co-Op Quality Committees', roleResponsibility: 'Spot pH/moisture tests issuing honest Grade A–D lot labels', coordinationCadence: 'Monthly' },
      { organization: 'Biogas & Feed Engineers', roleResponsibility: 'Routing digester heat cleanly into SSF drying and hub curing rooms', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Honest Lot-Code Weight & DM', description: 'Price bales fairly on dry-matter basis, never hidden wet water weight.' },
      { label: 'No Spoiled-Feed Dumping', description: 'Discard moldy top layers openly preventing sick cows at buying farms.' },
      { label: 'Share Surplus Drought Pricing', description: 'Cap emergency bank markups preventing crisis profiteering in droughts.' },
      { label: 'Free Visual Field Guides', description: 'Publish troubleshooting posters openly in local farm dialects.' },
    ],
  },
};

export function buildCluster42Config(spec: Cluster42ConfigSpec): ProjectInstrumentConfig {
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
