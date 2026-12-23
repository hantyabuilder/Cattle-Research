import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster28Archetype =
  | 'satellite_biomass_carbon'
  | 'drone_precision_sensing'
  | 'spatial_network_siting'
  | 'epidemiology_climate_risk'
  | 'tenure_open_webgis';

export interface Cluster28ConfigSpec {
  slug: string;
  archetype: Cluster28Archetype;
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

const ARCHETYPES: Record<Cluster28Archetype, Tpl> = {
  satellite_biomass_carbon: {
    hypothesisLabel: 'Satellite Biomass, Degradation, SOC & Savanna Mapping Hypothesis',
    sampleALabel: 'Carrying Cap / NDVI / Deforest / LiDAR / SAR / SMAP / SOC Baseline',
    sampleBLabel: 'Model R² / F1 %, RMSE tC/ha, Revisit/Lead Time & Cost $/ha',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Remote Sens. Env.' },
      { key: 'sensor', label: 'Sensor / Stack', type: 'text', placeholder: 'S1/S2 / LiDAR / SMAP' },
      { key: 'target', label: 'Target Variable', type: 'text', placeholder: 'AU/ha / SOC / Loss' },
      { key: 'acc', label: 'Accuracy', type: 'text', placeholder: 'R² 0.84, F1 0.91' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cloud / ground-truth' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (AOIs & Ground Truth)',
      title: 'Districts/AOIs, Area (ha), Ground Plots & Sensor Log',
      addLabel: 'Add AOI Layer',
      columns: [
        { key: 'aoId', label: 'AOI / Scene', type: 'text', placeholder: 'SAT-01', mono: true },
        { key: 'haK', label: 'Area (k ha)', type: 'number', placeholder: '25', step: '0.5', min: '0' },
        { key: 'gtN', label: 'Ground Plots', type: 'number', placeholder: '45', min: '0' },
        { key: 'resM', label: 'Res. (m)', type: 'number', placeholder: '10', min: '1' },
        { key: 'sns', label: 'Sensor', type: 'select', options: ['Sentinel-2 Optical', 'Sentinel-1 SAR', 'LiDAR / SMAP', 'Multi-Sensor Fusion'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accuracy & Cost)',
      title: 'Gap/Cost Cut, R² / F1 % & Lead Weeks',
      addLabel: 'Add Validation Row',
      columns: [
        { key: 'vlId', label: 'Epoch / Test', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Manual Cost/Gap', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Satellite Cost/Gap', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'f1Pct', label: 'F1 / Pass (%)', type: 'number', placeholder: '90', step: '0.5', min: '0', max: '100' },
        { key: 'r2Val', label: 'R² (0–1)', type: 'number', placeholder: '0.84', step: '0.02', min: '0', max: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haK', label: 'Total Area (k ha)', unit: ' k ha', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'gtN', label: 'Ground Plots', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Gap Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'f1Pct', label: 'Mean F1 / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Remote-Sensing Labs', roleResponsibility: 'Cloud-free SAR/optical compositing, LiDAR calibration, and accuracy matrices', coordinationCadence: 'Quarterly' },
      { organization: 'Field Agronomists & Herders', roleResponsibility: 'Quadrant grass clippings, soil cores, and weed ground-truthing', coordinationCadence: 'Seasonal' },
      { organization: 'Export & Restoration Auditors', roleResponsibility: 'Zero-deforestation polygon verification and SOC credit sign-offs', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Honest Ground-Truthing', description: 'Zero remote-only claims without stratified field calibration plots.' },
      { label: 'Fair Smallholder EUDR Compliance', description: 'Polygon mapping offered free so small coops keep export access.' },
      { label: 'Historic Biome Respect', description: 'Ancient native savannas protected from misplaced tree-planting drives.' },
      { label: 'Open Satellite Scripts', description: 'GEE/Python pipelines published free for local district agencies.' },
    ],
  },
  drone_precision_sensing: {
    hypothesisLabel: 'UAV Biomass, Hyperspectral, Thermal IR & Seed-Drop Hypothesis',
    sampleALabel: 'UAV 3D Biomass / Thermal Herd / Hyperspectral / Precision N / Seed Drone',
    sampleBLabel: 'RMSE/Recall %, Flight Time Min, Area ha/Flight & Input Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Precis. Agric.' },
      { key: 'uav', label: 'UAV Payload', type: 'text', placeholder: 'RGB / Thermal / Hyper' },
      { key: 'alt', label: 'Height / GSD', type: 'text', placeholder: '40–80 m / 3 cm' },
      { key: 'perf', label: 'Accuracy & Speed', type: 'text', placeholder: 'R² 0.86, 20 ha/flt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Wind / battery / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Flights & Payloads)',
      title: 'Flights Flown, Hectares Scanned, Cost $/flt & Payload Log',
      addLabel: 'Add UAV Mission',
      columns: [
        { key: 'flId', label: 'Mission / Site', type: 'text', placeholder: 'UAV-01', mono: true },
        { key: 'fltN', label: 'Flights (n)', type: 'number', placeholder: '12', min: '0' },
        { key: 'haFlt', label: 'Ha / Flight', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'costUsd', label: 'Cost ($/flt)', type: 'number', placeholder: '32', min: '0' },
        { key: 'pay', label: 'Payload', type: 'select', options: ['RGB / 3D SfM', 'Multispectral / Hyper', 'Thermal IR', 'Seed-Ball Dropper'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Precision & Savings)',
      title: 'Input/Time Cut, Recall/Establ. % & R² Fit',
      addLabel: 'Add Trial Check',
      columns: [
        { key: 'ckId', label: 'Block / Day', type: 'text', placeholder: 'P01', mono: true },
        { key: 'baseVal', label: 'Manual Hrs/Input', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'UAV Hrs/Input', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'recPct', label: 'Recall / Establ. %', type: 'number', placeholder: '89', step: '0.5', min: '0', max: '100' },
        { key: 'r2Val', label: 'R² / Match', type: 'number', placeholder: '0.85', step: '0.02', min: '0', max: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'fltN', label: 'Total Flights', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'haFlt', label: 'Mean ha / Flight', unit: ' ha', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Time / Input Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'recPct', label: 'Mean Recall / Est.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Licensed Drone Pilots', roleResponsibility: 'Safe flight envelopes, airspace permits, and battery logs', coordinationCadence: 'Monthly' },
      { organization: 'Forage & Restoration Teams', roleResponsibility: 'Clipping calibration, slurry prescription rates, and seed-ball checks', coordinationCadence: 'Seasonal' },
      { organization: 'Cooperative Youth Crews', roleResponsibility: 'Shared local UAV service teams earning affordable per-hectare fees', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Neighbor Privacy Respect', description: 'Flight paths stay strictly over consenting ranch polygons.' },
      { label: 'Low-Noise Wildlife Care', description: 'Altitude rules prevent frightening nesting birds or nervous calves.' },
      { label: 'Co-Op Shared Ownership', description: 'Affordable shared drones avoid locking farmers into pricey vendor fees.' },
      { label: 'Battery & Airspace Safety', description: 'Wind limits and return-to-home geofences logged every flight.' },
    ],
  },
  spatial_network_siting: {
    hypothesisLabel: 'Spatial Optimization, Siting, Coverage & Nutrient-Loop Hypothesis',
    sampleALabel: 'Estate Siting / 50 km Feeds / 30-Min Milk / Abattoir / Biogas / AI Routes',
    sampleBLabel: 'Haul km/Cost Cut %, Smallholder Coverage %, Sites Ranked & Fill Rate',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Ag.' },
      { key: 'algo', label: 'GIS Method', type: 'text', placeholder: 'MCDA / MCLP / Cost-Surf' },
      { key: 'radius', label: 'Catchment', type: 'text', placeholder: '30 min / 50 km' },
      { key: 'gain', label: 'Cut & Cover', type: 'text', placeholder: '92% cov, -28% km' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Seasonal road cut' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Networks & Layers)',
      title: 'Sites Evaluated, Farms Served, Input Layers & Model Log',
      addLabel: 'Add Siting Model',
      columns: [
        { key: 'mdId', label: 'Model / Zone', type: 'text', placeholder: 'SIT-01', mono: true },
        { key: 'sitN', label: 'Sites Scored', type: 'number', placeholder: '24', min: '0' },
        { key: 'frmN', label: 'Farms / Hubs', type: 'number', placeholder: '350', min: '0' },
        { key: 'lyrN', label: 'GIS Layers (#)', type: 'number', placeholder: '9', min: '1' },
        { key: 'goal', label: 'Target', type: 'select', options: ['Milk Hub / Abattoir', 'Feed / By-Product', 'Biogas / Solar / AI', 'Nutrient / Isolation'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Coverage & Savings)',
      title: 'Haul/Cost/Lag Cut, Target Coverage % & ROI Unlock ×',
      addLabel: 'Add Scenario Run',
      columns: [
        { key: 'scId', label: 'Scenario', type: 'text', placeholder: 'OPT-A', mono: true },
        { key: 'baseVal', label: 'Baseline km/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Optimal km/Cost', type: 'number', placeholder: '68', step: '0.5', min: '0' },
        { key: 'covPct', label: 'Coverage (%)', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: 'ROI / BCR (×)', type: 'number', placeholder: '2.7', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sitN', label: 'Sites Scored', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms Covered', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Haul / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'covPct', label: 'Mean Coverage', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Planning & Road Agencies', roleResponsibility: 'Bridge/road friction data, zoning rules, and land-bank clearances', coordinationCadence: 'Quarterly' },
      { organization: 'Agro-Mill & Cooperative Partners', roleResponsibility: 'By-product tonnage updates, pickup hours, and member locations', coordinationCadence: 'Quarterly' },
      { organization: 'GIS Operations Analysts', roleResponsibility: 'Network routing updates, MCDA sensitivity runs, and open map export', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Peat/Forest Siting', description: 'Hard exclusion masks block ecologically intact lands automatically.' },
      { label: 'Prioritize Underserved Hamlets', description: 'Coverage weights lift isolated poor farms, not just paved highways.' },
      { label: 'Transparent Layer Weights', description: 'MCDA scoring assumptions published openly preventing insider siting.' },
      { label: 'Seasonal Road Realism', description: 'Monsoon mud-road delays modeled alongside dry-season travel times.' },
    ],
  },
  epidemiology_climate_risk: {
    hypothesisLabel: 'Spatial Disease, THI, Flood, Fire, Salinity & Vector Risk Hypothesis',
    sampleALabel: 'FMD Corridor / 2050 THI / Flood / Wildfire / Cross-Border / Vectors',
    sampleBLabel: 'Risk AUC, Attack/Burn/Case Cut %, Lead Time & Buffer Width',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Prev. Vet. Med.' },
      { key: 'haz', label: 'Hazard / Vector', type: 'text', placeholder: 'FMD / THI / Flood / Fire' },
      { key: 'model', label: 'Model', type: 'text', placeholder: 'SDM / Kernel / CMIP6' },
      { key: 'acc', label: 'AUC & Cut', type: 'text', placeholder: 'AUC 0.88, -55% cases' },
      { key: 'gap', label: 'Uncertainty', type: 'text', placeholder: 'Under-reporting' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Hazards & Zones)',
      title: 'Hotspots/Ports Mapped, Farms at Risk, Buffer km & Horizon Log',
      addLabel: 'Add Risk Map',
      columns: [
        { key: 'hzId', label: 'Hazard / Zone', type: 'text', placeholder: 'RSK-01', mono: true },
        { key: 'hotN', label: 'Hotspots (#)', type: 'number', placeholder: '14', min: '0' },
        { key: 'frmN', label: 'Farms at Risk', type: 'number', placeholder: '420', min: '0' },
        { key: 'bufKm', label: 'Buffer (km)', type: 'number', placeholder: '10', step: '0.5', min: '0' },
        { key: 'type', label: 'Hazard', type: 'select', options: ['FMD / Border / Port', 'THI / Vector / Salinity', 'Flood / Drought', 'Fire / Conflict / Silt'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Risk Reduction)',
      title: 'Cases/Burn/Loss Cut, Model AUC % & Warning Lead',
      addLabel: 'Add Validation Run',
      columns: [
        { key: 'vrId', label: 'Scenario / Yr', type: 'text', placeholder: 'S2030', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Buffered Loss/Risk', type: 'number', placeholder: '40', step: '0.5', min: '0' },
        { key: 'aucPct', label: 'AUC / Pass (%)', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'leadV', label: 'Lead (d / wk / yr)', type: 'number', placeholder: '14', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hotN', label: 'Hotspots Mapped', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms Profiled', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'aucPct', label: 'Mean AUC / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Epi & Quarantine', roleResponsibility: 'Outbreak pin locations, ring-vax rings, and port checkpoint data', coordinationCadence: 'Weekly' },
      { organization: 'Climate & Disaster Agencies', roleResponsibility: 'CMIP6 projections, 100-yr flood DEMs, and fire-break coordination', coordinationCadence: 'Quarterly' },
      { organization: 'Edge-Village Communities', roleResponsibility: 'Early sighting alerts, grazing firebreaks, and voluntary relocation plans', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Forced Relocation Blindly', description: 'Flood/salt risk maps pair relocations with secure land and housing.' },
      { label: 'De-Stigmatized Outbreak Maps', description: 'Village FMD dots blurred safely avoiding market scapegoating.' },
      { label: 'Proactive Aid Over Fines', description: 'Hotspot maps trigger vaccines and shade kits, not punitive bans.' },
      { label: 'Clear Climate Uncertainty', description: '2030/2050 envelopes publish confidence intervals honestly.' },
    ],
  },
  tenure_open_webgis: {
    hypothesisLabel: 'Participatory Tenure, Open Web-GIS, Census & Geo-Intel Hypothesis',
    sampleALabel: 'Tenure / Open Web-GIS / Night-Lights / Milk-Stunt / GPS / Open Census',
    sampleBLabel: 'Active Users %, Dispute Cut %, Privacy Pass & Standardized Layers',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Policy' },
      { key: 'plat', label: 'Portal / Standard', type: 'text', placeholder: 'GeoParquet / Web-GIS' },
      { key: 'users', label: 'Users / Scale', type: 'text', placeholder: 'Coops / Ministries' },
      { key: 'impact', label: 'Gain', type: 'text', placeholder: '-58% disputes, 85% active' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Privacy / digital gap' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Portals & Standards)',
      title: 'Villages/Agencies, Layers Published, Ha/km Mapped & Track Log',
      addLabel: 'Add Portal / Layer',
      columns: [
        { key: 'ptId', label: 'Portal / Std', type: 'text', placeholder: 'WEB-01', mono: true },
        { key: 'vilN', label: 'Villages / Orgs', type: 'number', placeholder: '35', min: '0' },
        { key: 'lyrN', label: 'Layers (#)', type: 'number', placeholder: '16', min: '0' },
        { key: 'haK', label: 'Mapped (k ha)', type: 'number', placeholder: '45', step: '0.5', min: '0' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Tenure / GPS Routes', 'Web-GIS / Census Std', 'Night-Light / Stunting', 'Master Geo-Intel'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adoption & Equity)',
      title: 'Dispute/Lag Cut, Active/Pass % & Trust Score',
      addLabel: 'Add Adoption Check',
      columns: [
        { key: 'adId', label: 'Wave / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Lag/Conflict', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Open-GIS Lag/Conflict', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'actPct', label: 'Active / Pass (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'truScr', label: 'Trust (0–100)', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vilN', label: 'Villages / Orgs', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'lyrN', label: 'Layers Published', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lag / Conflict Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'actPct', label: 'Mean Active / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Customary & Pastoralist Councils', roleResponsibility: 'Consenting GPS route walks, sacred-site redactions, and boundary sign-off', coordinationCadence: 'Quarterly' },
      { organization: 'National Statistics & GIS Bureaus', roleResponsibility: 'GeoParquet hex-grid standards, API feeds, and census updates', coordinationCadence: 'Semi-annual' },
      { organization: 'Cooperative Map Stewards', roleResponsibility: 'Offline mobile syncs and local decision training using open layers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Community Control Over Tenure', description: 'Sacred sites and sensitive waterholes stay masked without consent.' },
      { label: 'Hex-Grid Privacy Shield', description: 'National census maps aggregate to safe hexes hiding solo farms.' },
      { label: 'Zero Proprietary Lock-In', description: 'Built on QGIS/Leaflet/GeoParquet remaining free forever.' },
      { label: 'No Green-Grabbing Exposure', description: 'Mapping protects local pastoral claims rather than attracting speculators.' },
    ],
  },
};

export function buildCluster28Config(spec: Cluster28ConfigSpec): ProjectInstrumentConfig {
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
