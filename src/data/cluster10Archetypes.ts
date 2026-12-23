import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster10Archetype =
  | 'land_soil_reclamation'
  | 'water_harvesting_irrigation'
  | 'effluent_nitrate_control'
  | 'arid_saline_forage'
  | 'landscape_governance_plan';

export interface Cluster10ConfigSpec {
  slug: string;
  archetype: Cluster10Archetype;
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

const ARCHETYPES: Record<Cluster10Archetype, Tpl> = {
  land_soil_reclamation: {
    hypothesisLabel: 'Land Reclamation & Soil Recovery Hypothesis',
    sampleALabel: 'Degraded Site / Plot / Treatment Criteria',
    sampleBLabel: 'SOC, Erosion, Metal & Cover Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Degrad. Dev.' },
      { key: 'region', label: 'Land Type', type: 'text', placeholder: 'e.g., Tailings / Imperata' },
      { key: 'method', label: 'Rehab Method', type: 'text', placeholder: 'Biochar / Legume / Rest' },
      { key: 'gain', label: 'SOC, Cover & Cost', type: 'text', placeholder: '+1.6 t SOC/ha, +60% cov' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Multi-year persistence' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Site & Amendment)',
      title: 'Plot Area, Inputs, Stocking & Rehab Cost Log',
      addLabel: 'Add Rehab Plot',
      columns: [
        { key: 'plotId', label: 'Site / Plot ID', type: 'text', placeholder: 'LND-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'coverPct', label: 'Target Cover (%)', type: 'number', placeholder: '84', step: '0.5', min: '0', max: '100' },
        { key: 'costHa', label: 'Rehab Cost ($/ha)', type: 'number', placeholder: '210', step: '5', min: '0' },
        { key: 'phase', label: 'Stage', type: 'select', options: ['Baseline', 'Year 1', 'Year 2', 'Restored'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Soil & Ecosystem Gain)',
      title: 'SOC, Compaction, Erosion & Seed-Bank Recovery Log',
      addLabel: 'Add Assay Row',
      columns: [
        { key: 'smpId', label: 'Sample / Core ID', type: 'text', placeholder: 'SOL-01', mono: true },
        { key: 'baseVal', label: 'Degraded Base', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Restored Value', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'socGain', label: 'SOC / DM / pH', type: 'number', placeholder: '1.8', step: '0.1' },
        { key: 'safePct', label: 'Safety / Surv. %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Total Area Rehabbed', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'coverPct', label: 'Mean Ground Cover', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Erosion / Risk Δ' },
      { kind: 'avg', source: 'downstream', key: 'safePct', label: 'Mean Safety / Surv.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Soil & Reclamation Lab', roleResponsibility: 'Deep SOC cores, microbial biomass, pH, Al³⁺, and metal assays', coordinationCadence: 'Quarterly' },
      { organization: 'Village Landholding Groups', roleResponsibility: 'Seed-bank resting, rotational dwells, and contour grass upkeep', coordinationCadence: 'Monthly' },
      { organization: 'Forestry & Mining Regulator', roleResponsibility: 'Site closure compliance, peatland fire bans, and land-tenure sign-off', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Contaminant Clearance Gate', description: 'Post-mine and industrial fringe plots barred from grazing above Codex caps.' },
      { label: 'Zero Peat or Slope Fire Clearing', description: 'Biomass cleared via rolling, grazing, or pruning rather than burning.' },
      { label: 'Native Species Priority', description: 'Pioneer restoration avoids aggressive invasive weeds outside test containment.' },
      { label: 'Equitable Community Tenure', description: 'Reclaimed public commons remain accessible to local smallholder families.' },
    ],
  },
  water_harvesting_irrigation: {
    hypothesisLabel: 'Water-Harvesting & Irrigation Efficiency Hypothesis',
    sampleALabel: 'Pond / Drip / Fog / Desalination Site Criteria',
    sampleBLabel: 'Storage, Water Productivity & Payback Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Water Manag.' },
      { key: 'region', label: 'Climate / Zone', type: 'text', placeholder: 'e.g., Semi-Arid / Coastal' },
      { key: 'tech', label: 'Water Tech', type: 'text', placeholder: 'Embung / Sub-Drip / Fog' },
      { key: 'metric', label: 'Saving & Yield', type: 'text', placeholder: '-48% H2O, +35% DM' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Evap / maintenance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Sizing)',
      title: 'Storage, Flow Capacity, Capex & Energy Log',
      addLabel: 'Add Water Unit',
      columns: [
        { key: 'unitId', label: 'Pond / Kit ID', type: 'text', placeholder: 'H2O-01', mono: true },
        { key: 'capM3', label: 'Storage/Flow (m³)', type: 'number', placeholder: '2800', min: '0' },
        { key: 'capexUsd', label: 'Capex ($)', type: 'number', placeholder: '4200', step: '50', min: '0' },
        { key: 'dryDays', label: 'Dry Days Cov.', type: 'number', placeholder: '120', min: '0' },
        { key: 'costM3', label: 'Cost ($/m³)', type: 'number', placeholder: '0.45', step: '0.05', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Hydrology & Yield)',
      title: 'Water Saved, Forage/Herd Response & Payback Log',
      addLabel: 'Add Trial Row',
      columns: [
        { key: 'siteId', label: 'Plot / Village', type: 'text', placeholder: 'WTR-01', mono: true },
        { key: 'baseUse', label: 'Baseline Use/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newUse', label: 'Optimized Use/Loss', type: 'number', placeholder: '54', step: '0.5', min: '0' },
        { key: 'dmLift', label: 'DM / Surv. Gain %', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'paybackYr', label: 'Payback (yrs)', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM3', label: 'Total Capacity Modeled', unit: ' m³', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'dryDays', label: 'Mean Dry-Days Cov.', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseUse', nextKey: 'newUse', label: 'Water Use / Loss Δ' },
      { kind: 'avg', source: 'downstream', key: 'paybackYr', label: 'Mean Payback', unit: ' yrs', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Hydrology & Irrigation Engineers', roleResponsibility: 'Catchment sizing, liner seepage checks, solar pumping, and brine safety', coordinationCadence: 'Monthly' },
      { organization: 'Water-User Cattle Associations', roleResponsibility: 'Equitable trough access, pond desilting, and emitter clog maintenance', coordinationCadence: 'Weekly' },
      { organization: 'District Water Authority', roleResponsibility: 'Aquifer withdrawal caps, drought alerts, and spring-zone permits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Household Drinking Priority', description: 'Livestock water drawdowns never lower village potable wells.' },
      { label: 'Safe Desalination Brine Disposal', description: 'Coastal RO brine routed safely away from reefs and crop roots.' },
      { label: 'Equitable Dry-Season Rationing', description: 'All member households share pond access proportionally during droughts.' },
      { label: 'Drowning & Hygiene Fencing', description: 'Embung liners fenced with safe off-pond gravity drinking troughs.' },
    ],
  },
  effluent_nitrate_control: {
    hypothesisLabel: 'Water Quality, Filtration & Nutrient Capture Hypothesis',
    sampleALabel: 'Wetland / Filter / Feedlot Basin Criteria',
    sampleBLabel: 'BOD, Nitrate, Pathogen & Reuse Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Water Res. / Sci. Total' },
      { key: 'region', label: 'Setting', type: 'text', placeholder: 'e.g., Tropical Dairy Hub' },
      { key: 'system', label: 'Treatment System', type: 'text', placeholder: 'Wetland / Bio-Ret / Liner' },
      { key: 'rem', label: 'BOD / NO3 / P Cut', type: 'text', placeholder: '-84% BOD, -70% NO3' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Monsoon peak surge' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (System Loading)',
      title: 'Hydraulic Load, Media Area & Build Cost Log',
      addLabel: 'Add Filter Unit',
      columns: [
        { key: 'fltId', label: 'Basin / Bed ID', type: 'text', placeholder: 'EFF-01', mono: true },
        { key: 'flowM3d', label: 'Load (m³/day)', type: 'number', placeholder: '8.5', step: '0.5', min: '0' },
        { key: 'areaM2', label: 'Footprint (m²)', type: 'number', placeholder: '45', min: '0' },
        { key: 'costCow', label: 'Capex ($/cow)', type: 'number', placeholder: '62', step: '1', min: '0' },
        { key: 'reusePct', label: 'Water Reuse (%)', type: 'number', placeholder: '68', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Discharge Assays)',
      title: 'BOD, TSS, Nitrate & Pathogen Removal Log',
      addLabel: 'Add Sample Row',
      columns: [
        { key: 'smpId', label: 'Outfall / Well ID', type: 'text', placeholder: 'OUT-01', mono: true },
        { key: 'inVal', label: 'Influent Load', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'outVal', label: 'Effluent Load', type: 'number', placeholder: '16', step: '0.5', min: '0' },
        { key: 'npCut', label: 'N/P Cut (%)', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
        { key: 'whoPass', label: 'Safe Pass (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'flowM3d', label: 'Total Flow Treated', unit: ' m³/d', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'reusePct', label: 'Mean Water Reuse', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'inVal', nextKey: 'outVal', label: 'BOD / NO3 Drop Δ' },
      { kind: 'avg', source: 'downstream', key: 'whoPass', label: 'Mean Safety Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental Lab & Utility', roleResponsibility: 'Quarterly BOD/COD, NO3, PO4, E. coli, and helminth verification', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Barn / Feedlot Cluster', roleResponsibility: 'Solids screening, macrophyte harvesting, and channel desludging', coordinationCadence: 'Weekly' },
      { organization: 'Downstream Village Water Board', roleResponsibility: 'Independent river/well checks and shared canal safety sign-off', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strict Non-Edible Reuse Gate', description: 'Reclaimed municipal water used only on verified non-food forage cuts.' },
      { label: 'WHO Drinking-Water Protection', description: 'Down-gradient wells monitored against 50 mg/L nitrate safety limits.' },
      { label: 'Vector & Odor Control', description: 'Subsurface gravel beds prevent mosquito breeding and neighborhood odor.' },
      { label: 'Worker Pathogen Barrier PPE', description: 'Operators handling raw effluent use gloves, boots, and wash stations.' },
    ],
  },
  arid_saline_forage: {
    hypothesisLabel: 'Resilient Forage & Extreme-Climate Adaptation Hypothesis',
    sampleALabel: 'Cultivar / Raft / Terrace Plot Criteria',
    sampleBLabel: 'Salinity, Drought & Animal Safety Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Field Crops / Trop. Gr.' },
      { key: 'region', label: 'Stress Zone', type: 'text', placeholder: 'e.g., Arid / Tidal / Delta' },
      { key: 'crop', label: 'Forage / Design', type: 'text', placeholder: 'Opuntia / AMF / Floating' },
      { key: 'yield', label: 'DM & Stress Pass', type: 'text', placeholder: '14 t DM/ha @ EC 9' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Multi-season survival' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Stress Plot Trials)',
      title: 'Plot Design, Stress Index, Yield & Cost Log',
      addLabel: 'Add Stress Plot',
      columns: [
        { key: 'pltId', label: 'Cultivar / Raft ID', type: 'text', placeholder: 'RES-01', mono: true },
        { key: 'dmYield', label: 'DM Yield (t/ha)', type: 'number', placeholder: '13.5', step: '0.1', min: '0' },
        { key: 'survPct', label: 'Stress Survival %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'fertCut', label: 'Input / H2O Cut %', type: 'number', placeholder: '42', step: '0.5', min: '0', max: '100' },
        { key: 'costUnit', label: 'Cost ($/kg DM)', type: 'number', placeholder: '0.07', step: '0.01', min: '0' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Herd & Resilience)',
      title: 'Forage Safety, Cattle Drink Cut & Bill Saving Log',
      addLabel: 'Add Herd Row',
      columns: [
        { key: 'grpId', label: 'Herd / Trial ID', type: 'text', placeholder: 'HRD-01', mono: true },
        { key: 'baseVal', label: 'Control Stress/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Adapted Stress/Cost', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'safePct', label: 'Intake Safe (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'saveUsd', label: 'Bill Saved ($/cow)', type: 'number', placeholder: '28', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'dmYield', label: 'Mean DM Yield', unit: ' t/ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'survPct', label: 'Mean Stress Survival', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Stress / Cost Δ' },
      { kind: 'avg', source: 'downstream', key: 'safePct', label: 'Mean Intake Safety', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agronomy & Salinity Lab', roleResponsibility: 'Soil EC, mycorrhizal colonization, succulent moisture, and Na assays', coordinationCadence: 'Monthly' },
      { organization: 'Coastal / Arid / Delta Farmers', roleResponsibility: 'Raft/terrace maintenance, harvest rotation, and livestock health checks', coordinationCadence: 'Weekly' },
      { organization: 'Local Seed / Input Coops', roleResponsibility: 'Cladode, AMF-coated seed, and bamboo raft material supply', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Salt & Oxalate Safe Ceiling', description: 'Halophytic and Opuntia rations balanced with fiber and fresh water.' },
      { label: 'Non-Invasive Ecology Screen', description: 'Introduced dryland succulents cleared against wild spreading risk.' },
      { label: 'Flood-Safe Delta Mooring', description: 'Floating forage rafts keep river shipping channels unobstructed.' },
      { label: 'Smallholder Input Affordability', description: 'Locally propagated cuttings prevent dependency on imported hybrids.' },
    ],
  },
  landscape_governance_plan: {
    hypothesisLabel: 'Landscape Governance, Metrics & Master-Plan Hypothesis',
    sampleALabel: 'Watershed / Basin / Pillar Scope Criteria',
    sampleBLabel: 'MRV Cost, CO2e Lock & Macro BCR Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., FAO / UNCCD / IPCC' },
      { key: 'region', label: 'Basin / Country', type: 'text', placeholder: 'e.g., Tropical National' },
      { key: 'lever', label: 'Governance Lever', type: 'text', placeholder: 'Reserve / Zoning / 1M ha' },
      { key: 'target', label: 'Scale, C & BCR', type: 'text', placeholder: '1M ha, BCR 4.1×' },
      { key: 'gap', label: 'Study Gap', type: 'text', placeholder: 'Long-term MRV / equity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Basin & Capital Plan)',
      title: 'Phase, Hectares, Capital & Governance Log',
      addLabel: 'Add Phase / Basin',
      columns: [
        { key: 'phId', label: 'Phase / Basin ID', type: 'text', placeholder: 'PLN-01', mono: true },
        { key: 'areaK', label: 'Target Area (k ha)', type: 'number', placeholder: '120', min: '0' },
        { key: 'capM', label: 'Budget ($M)', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'mrvHa', label: 'MRV ($/ha/yr)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'complyPct', label: 'Comply / Pass (%)', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Macro Outcomes)',
      title: 'Deforestation/Risk Cut, Carbon Lock & BCR Log',
      addLabel: 'Add Milestone Row',
      columns: [
        { key: 'msId', label: 'Horizon / Basin', type: 'text', placeholder: '2040', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Managed Risk/Loss', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'equityPct', label: 'Smallholder Share %', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
        { key: 'bcr', label: 'Macro BCR / SROI', type: 'number', placeholder: '3.9', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaK', label: 'Total Target Area', unit: 'k ha', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Total Capital Plan', unit: ' $M', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcr', label: 'Mean Macro BCR', unit: '×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'National Land & Water Ministry', roleResponsibility: 'Eco-zoning enforcement, sovereign bonds, and restoration permits', coordinationCadence: 'Semi-annual' },
      { organization: 'Village Coops & Reserve Boards', roleResponsibility: 'Spring-zone patrols, drought-reserve rules, and equitable access', coordinationCadence: 'Monthly' },
      { organization: 'Donor & Impact MRV Consortium', roleResponsibility: 'Independent satellite verification, blended capital, and open dashboards', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'No Green-Grabbing Displacement', description: 'Critical-land restoration strengthens resident smallholder land rights.' },
      { label: 'Independent Satellite MRV', description: 'Vanity planting counts replaced by multi-year survival and SOC audits.' },
      { label: 'Equitable Drought Reserve Rules', description: 'Emergency pastures prioritize vulnerable low-asset households fairly.' },
      { label: 'Public 2050 Outcome Ledger', description: 'All budget flows and ecological KPIs published openly each year.' },
    ],
  },
};

export function buildCluster10Config(spec: Cluster10ConfigSpec): ProjectInstrumentConfig {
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
