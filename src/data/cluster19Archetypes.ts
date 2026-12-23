import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster19Archetype =
  | 'island_water_energy'
  | 'coastal_arid_forage'
  | 'pastoral_commons_governance'
  | 'island_trade_welfare'
  | 'indigenous_health_climate';

export interface Cluster19ConfigSpec {
  slug: string;
  archetype: Cluster19Archetype;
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

const ARCHETYPES: Record<Cluster19Archetype, Tpl> = {
  island_water_energy: {
    hypothesisLabel: 'Island Water, Energy & Shelter Resilience Hypothesis',
    sampleALabel: 'PV-RO / Cistern / Windmill / Biogas-Solar Hub / Cyclone Shelter',
    sampleBLabel: 'Unit $/m³ or $/kWh, Dry Days Covered, Diesel Cut & Uptime %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Desalination 2024' },
      { key: 'system', label: 'Tech / Design', type: 'text', placeholder: 'PV-RO / Cistern / Wind' },
      { key: 'zone', label: 'Island / Zone', type: 'text', placeholder: 'Atoll / Savanna' },
      { key: 'metric', label: 'Output & Cost', type: 'text', placeholder: '$0.9/m³, 94% uptime' },
      { key: 'gap', label: 'O&M Gap', type: 'text', placeholder: 'Brine / spare parts' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Sizing)',
      title: 'Sites, Daily Output, Capex & Energy/Water Source Log',
      addLabel: 'Add Site / Unit',
      columns: [
        { key: 'siteId', label: 'Island / Unit', type: 'text', placeholder: 'ISL-01', mono: true },
        { key: 'herdsN', label: 'Head Served', type: 'number', placeholder: '120', min: '0' },
        { key: 'capVal', label: 'Cap. (m³ or kWh/d)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '14', step: '0.5', min: '0' },
        { key: 'source', label: 'System Type', type: 'select', options: ['PV-RO / Cistern', 'Wind / Rock Catch', 'Biogas-Solar Hub', 'Shelter / Shade'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Reliability & Savings)',
      title: 'Diesel/Loss/Evap Cut, Dry Days Added & Uptime %',
      addLabel: 'Add Season Log',
      columns: [
        { key: 'logId', label: 'Season / Yr', type: 'text', placeholder: 'DRY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'New Loss/Cost', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'daysAdd', label: 'Dry Days Covered', type: 'number', placeholder: '165', min: '0' },
        { key: 'uptimePct', label: 'Uptime (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'herdsN', label: 'Cattle Served', unit: ' hd', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capexK', label: 'Total Capex', unit: ' $k', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Diesel / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'uptimePct', label: 'Mean Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Island Village Cooperatives', roleResponsibility: 'Local operator training, filter cleaning, and modest user dues', coordinationCadence: 'Monthly' },
      { organization: 'Coastal Water & Energy Offices', roleResponsibility: 'Brine-disposal permits, borehole logs, and cyclone building codes', coordinationCadence: 'Quarterly' },
      { organization: 'Solar / Biogas Tech Suppliers', roleResponsibility: 'Modular spare-part kits and remote inverter diagnostics', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Safe Brine & Wood Protection', description: 'RO brine dispersed safely without salinizing aquifers or reefs.' },
      { label: 'Fair Dry-Season Water Access', description: 'Households with 1–3 cows pay capped lifeline watering rates.' },
      { label: 'Local Repair Sovereignty', description: 'Village techs trained before handover to prevent dead-donor hardware.' },
      { label: 'Cyclone Safety Priority', description: 'Reinforced shelters safeguard both caretakers and breeding cows.' },
    ],
  },
  coastal_arid_forage: {
    hypothesisLabel: 'Saline, Drought-Hardy & Local Island Forage Hypothesis',
    sampleALabel: 'Mangrove / Cactus / Copra / Seaweed / Silvopasture / Seed Plot',
    sampleBLabel: 'DM Yield, CP %, Water/Import Cut, EC Tolerance & ADG Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Grass Forage Sci.' },
      { key: 'forage', label: 'Feed / System', type: 'text', placeholder: 'Cactus / Copra / Silvo' },
      { key: 'soil', label: 'Soil / Climate', type: 'text', placeholder: 'Saline / Semi-arid' },
      { key: 'perf', label: 'Yield & ADG', type: 'text', placeholder: '14 t DM/ha, +180 g/d' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Aflatoxin / salt / seed' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Plots & Rations)',
      title: 'Hectares/Lots, DM Biomass, Crude Protein % & Feed Type Log',
      addLabel: 'Add Forage / Ration',
      columns: [
        { key: 'lotId', label: 'Plot / Ration', type: 'text', placeholder: 'FOR-01', mono: true },
        { key: 'haVal', label: 'Area (ha) / Lots', type: 'number', placeholder: '8', step: '0.5', min: '0' },
        { key: 'dmT', label: 'DM Yield (t/ha/y)', type: 'number', placeholder: '12.5', step: '0.5', min: '0' },
        { key: 'cpPct', label: 'CP (% DM)', type: 'number', placeholder: '14.5', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Feed Source', type: 'select', options: ['Mangrove / Saline', 'Cactus / Silvo', 'Copra / Seaweed', 'Seed / Solar Hay'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Savings & Performance)',
      title: 'Import/Cost/Water Cut, Daily Gain & Dry-Season Retention',
      addLabel: 'Add Trial Row',
      columns: [
        { key: 'trId', label: 'Cohort / Wave', type: 'text', placeholder: 'TR-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Use', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'New Cost/Use', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'adgG', label: 'ADG (g/day)', type: 'number', placeholder: '540', min: '0' },
        { key: 'survPct', label: 'Dry Surv. / Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haVal', label: 'Area / Lots Tested', unit: '', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Crude Protein', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Import Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adgG', label: 'Mean Daily Gain', unit: ' g/d', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Dryland & Coastal Seed Groups', roleResponsibility: 'Leucaena/Stylosanthes multiplication and fair village packet pricing', coordinationCadence: 'Quarterly' },
      { organization: 'Island Copra & Seaweed Coops', roleResponsibility: 'Clean drying, aflatoxin checks, and steady by-product supply', coordinationCadence: 'Monthly' },
      { organization: 'Forestry & Reef Rangers', roleResponsibility: 'Non-destructive mangrove trimming and dune/seagrass setbacks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Mangrove Clear-Cutting', description: 'Only rotational sustainable pruning permitted along protective belts.' },
      { label: 'Mycotoxin & Heavy-Metal Testing', description: 'Copra cake and seaweeds screened safely prior to animal rations.' },
      { label: 'No Invasive Weed Spread', description: 'Exotic drought shrubs vetted for local ecological containment.' },
      { label: 'Women’s Seed Income Share', description: 'Legume seed plots channel fair direct proceeds to village women.' },
    ],
  },
  pastoral_commons_governance: {
    hypothesisLabel: 'Pastoral Mobility, Customary Reserve & Conflict Hypothesis',
    sampleALabel: 'Mamar/Lar / Transhumance / Fencing / Fodder Bank / Reef Buffer',
    sampleBLabel: 'Biomass Gain %, Dispute Cut %, Erosion Drop & Compliance %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Rangeland Ecol.' },
      { key: 'inst', label: 'Governance Rule', type: 'text', placeholder: 'Mamar / Lar / Fence' },
      { key: 'scale', label: 'Area / HH', type: 'text', placeholder: '500 ha, 120 hh' },
      { key: 'result', label: 'Cover & Disputes', type: 'text', placeholder: '+38% grass, -65% clash' },
      { key: 'gap', label: 'Pressure', type: 'text', placeholder: 'Encroach / drought' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Commons & Zones)',
      title: 'Protected Hectares, Rest Days, Households & Governance Type',
      addLabel: 'Add Reserve / Zone',
      columns: [
        { key: 'znId', label: 'Reserve / Site', type: 'text', placeholder: 'COM-01', mono: true },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '320', min: '0' },
        { key: 'restD', label: 'Rest Days/yr', type: 'number', placeholder: '180', min: '0' },
        { key: 'hhN', label: 'Member HH', type: 'number', placeholder: '85', min: '0' },
        { key: 'rule', label: 'Mechanism', type: 'select', options: ['Mamar / Lar / Map', 'Solar Fence / Bank', 'Mediation / Levy', 'Reef / Bush Ctrl'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Ecology & Peace)',
      title: 'Erosion/Dispute/Shrub Cut, Biomass Gain & Rule Compliance %',
      addLabel: 'Add Audit Row',
      columns: [
        { key: 'auId', label: 'Season / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Clash/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Rule Clash/Loss', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'bioPct', label: 'Grass / Cover + %', type: 'number', placeholder: '36', step: '0.5' },
        { key: 'compPct', label: 'Compliance (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Commons Area', unit: ' ha', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Participating HH', unit: ' hh', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dispute / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'compPct', label: 'Mean Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Customary Elders (Adat/Mamar)', roleResponsibility: 'Seasonal opening/closing dates, corridor beacons, and peer sanctions', coordinationCadence: 'Seasonal' },
      { organization: 'Crop & Pastoral Committees', roleResponsibility: 'Stubble-exchange pacts, water queues, and mediation tables', coordinationCadence: 'Monthly' },
      { organization: 'Coastal & Watershed Councils', roleResponsibility: 'Reef/seagrass setbacks, erosion monitoring, and land-use zoning', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Recognize Customary Rights', description: 'Statutory zoning validates traditional pastoral routes rather than erasing them.' },
      { label: 'Inclusive Women’s Water Voice', description: 'Female dry-season caretakers hold voting seats on reserve committees.' },
      { label: 'Peaceful Non-Retaliatory Fines', description: 'Graduated transparent mediation rules prevent violent escalation.' },
      { label: 'Coral & Seagrass Protection', description: 'Beach setbacks keep coastal fisheries healthy for non-cattle families.' },
    ],
  },
  island_trade_welfare: {
    hypothesisLabel: 'Maritime Welfare, Cold-Ferry & Island Value-Add Hypothesis',
    sampleALabel: 'Live Ship / Chilled Ferry / Mini-Abattoir / E-Auction / Cheese Hub',
    sampleBLabel: 'Weight Shrink Cut, Local Value Added %, Mortality & Price Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Welfare 2024' },
      { key: 'chain', label: 'Channel', type: 'text', placeholder: 'Ship / Ferry / Abattoir' },
      { key: 'route', label: 'Island Route', type: 'text', placeholder: '18–72 hr sea leg' },
      { key: 'outcome', label: 'Shrink & Value', type: 'text', placeholder: '-65% shrink, +28% val' },
      { key: 'gap', label: 'Bottleneck', type: 'text', placeholder: 'Reefer / ban shock' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Voyages & Hubs)',
      title: 'Head/Litres Moved, Transit Hours, Unit Capex & Mode Log',
      addLabel: 'Add Route / Hub',
      columns: [
        { key: 'rtId', label: 'Route / Hub', type: 'text', placeholder: 'SEA-01', mono: true },
        { key: 'volN', label: 'Head / Lot Vol.', type: 'number', placeholder: '240', min: '0' },
        { key: 'hrsVal', label: 'Transit (hrs)', type: 'number', placeholder: '36', min: '0' },
        { key: 'costHd', label: 'Cost ($/head)', type: 'number', placeholder: '65', min: '0' },
        { key: 'mode', label: 'Channel', type: 'select', options: ['Live Ship Welfare', 'Chilled Ferry', 'Mini-Abat. / Cheese', 'E-Auction / Tourism'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Value & Welfare)',
      title: 'Shrink/Loss Cut, Mortality % & Island Margin Lift %',
      addLabel: 'Add Batch Result',
      columns: [
        { key: 'btId', label: 'Voyage / Month', type: 'text', placeholder: 'V0426', mono: true },
        { key: 'baseVal', label: 'Baseline Shrink/Loss', type: 'number', placeholder: '12', step: '0.2', min: '0' },
        { key: 'endVal', label: 'Post-SOP Shrink/Loss', type: 'number', placeholder: '4.2', step: '0.2', min: '0' },
        { key: 'pricePct', label: 'Farmer Value + %', type: 'number', placeholder: '24', step: '0.5' },
        { key: 'mortPct', label: 'Voyage Mort. (%)', type: 'number', placeholder: '0.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volN', label: 'Head / Lots Tracked', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costHd', label: 'Mean Logistics Cost', unit: ' $/hd', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Shrink / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'pricePct', label: 'Mean Value Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Maritime Regulators & Ports', roleResponsibility: 'Deck ventilation, anti-slip audits, and reefer-plug berth slots', coordinationCadence: 'Monthly' },
      { organization: 'Island Abattoir & Dairy Coops', roleResponsibility: 'Halal chilled slaughter, artisan cheese, and resort contracts', coordinationCadence: 'Monthly' },
      { organization: 'E-Auction & Weigh Operators', roleResponsibility: 'Calibrated portable load-bar scales and instant buyer settlements', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strict Voyage Welfare Floors', description: 'Live cattle receive potable water, bedding, and low-heat decks.' },
      { label: 'Retain Value on Islands', description: 'Cold-chain shift keeps hide, offal, and butcher jobs inside villages.' },
      { label: 'Transparent Weight Pricing', description: 'Digital scale slips end speculative eyeball deductions.' },
      { label: 'Zero Sudden Shock Abandonment', description: 'Export-policy transitions pair buffer buys with chilled-meat ramps.' },
    ],
  },
  indigenous_health_climate: {
    hypothesisLabel: 'Indigenous Genetics, Island Biosecurity & Climate Outlook Hypothesis',
    sampleALabel: 'Bali/Madura/Ongole Nucleus / Quarantine Port / Telemed / Herbal / CMIP6',
    sampleBLabel: 'Purity/Survival %, Intercept/Diag %, Outbreak Cut & THI Adaptation ROI',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Trop. Anim. Health' },
      { key: 'focus', label: 'Focus', type: 'text', placeholder: 'Bali / Quarantine / Telemed' },
      { key: 'island', label: 'Ecosystem', type: 'text', placeholder: 'Coastal / Arid / Outer' },
      { key: 'metric', label: 'Key Metric', type: 'text', placeholder: '96% pure, -75% boat trip' },
      { key: 'gap', label: 'Vulnerability', type: 'text', placeholder: 'Inbreeding / THI / tick' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Herds & Networks)',
      title: 'Animals/Cases Screened, Coverage %, Cost/Head & Track Log',
      addLabel: 'Add Herd / Post',
      columns: [
        { key: 'idCode', label: 'Island / Post', type: 'text', placeholder: 'GEN-01', mono: true },
        { key: 'hdN', label: 'Head / Cases (n)', type: 'number', placeholder: '180', min: '0' },
        { key: 'covPct', label: 'Screen / Purity %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'costHd', label: 'Cost ($/head)', type: 'number', placeholder: '11', step: '0.5', min: '0' },
        { key: 'track', label: 'Program', type: 'select', options: ['Native Genetics', 'Port Quarantine', 'Telemed / Herbal', 'CMIP6 / Parasite'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Protection & Adaptation)',
      title: 'Risk/Boat/EPG Cut, Survival/Accuracy % & Adaptation ROI',
      addLabel: 'Add Cohort Row',
      columns: [
        { key: 'wvId', label: 'Wave / Horizon', type: 'text', placeholder: 'W2026', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/EPG', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Prog Risk/EPG', type: 'number', placeholder: '26', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Surv. / Diag. Acc. %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Benefit / Cost (×)', type: 'number', placeholder: '3.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Animals / Cases', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'covPct', label: 'Mean Screen / Purity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / EPG Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Program BCR', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Indigenous Breed Custodians', roleResponsibility: 'Pure-line bull rings, cultural festivals, and herd registries', coordinationCadence: 'Quarterly' },
      { organization: 'Island Port Quarantine Officers', roleResponsibility: 'Pre-embarkation PCR, ferry washdowns, and tick sweeps', coordinationCadence: 'Monthly' },
      { organization: 'Remote Telemedicine Vets', roleResponsibility: 'Offline-queued triage, herbal boundary checks, and THI alerts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Community Genetic Sovereignty', description: 'Indigenous breed records benefit outer-island custodians equitably.' },
      { label: 'Red-Flag Vet Referral Rules', description: 'Herbal remedies escalate severe fever or outbreaks promptly to vets.' },
      { label: 'Proactive Climate Planning', description: 'CMIP6 heat projections shared openly in village planning meetings.' },
      { label: 'Zero Stigmatizing Quarantine', description: 'Holding-pen fees subsidized fairly for small 1–3 head traders.' },
    ],
  },
};

export function buildCluster19Config(spec: Cluster19ConfigSpec): ProjectInstrumentConfig {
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
