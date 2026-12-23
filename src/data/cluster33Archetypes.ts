import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster33Archetype =
  | 'estate_master_land_ecology'
  | 'manure_energy_water_infra'
  | 'feed_parlor_processing_tech'
  | 'endowment_governance_finance'
  | 'community_workforce_audit';

export interface Cluster33ConfigSpec {
  slug: string;
  archetype: Cluster33Archetype;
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

const ARCHETYPES: Record<Cluster33Archetype, Tpl> = {
  estate_master_land_ecology: {
    hypothesisLabel: 'Estate Scale, Nutrient Balance, SOC & Biodiversity Hypothesis',
    sampleALabel: '1k–10k ha Layout / AU:ha Ratio / Rotation SOC / Corridor / LER / Master Blueprint',
    sampleBLabel: 'SOC +tC/ha, N Recycle %, Waste Cut %, Species + % & LER Ratio',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Ecosyst. Env.' },
      { key: 'scale', label: 'Estate Scale', type: 'text', placeholder: '500–10,000 ha' },
      { key: 'system', label: 'Integration', type: 'text', placeholder: 'Crop+Cattle+Forest' },
      { key: 'gain', label: 'Key Gain', type: 'text', placeholder: '+2.4 tC/ha, LER 1.5' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Runoff / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Estate Parcels & Loops)',
      title: 'Zones/Blocks, Area (ha), Head Capacity & Integration Log',
      addLabel: 'Add Estate Block',
      columns: [
        { key: 'blId', label: 'Block / Site', type: 'text', placeholder: 'EST-01', mono: true },
        { key: 'haVal', label: 'Area (ha)', type: 'number', placeholder: '1000', min: '0' },
        { key: 'hdN', label: 'Cattle (hd)', type: 'number', placeholder: '1500', min: '0' },
        { key: 'bufPct', label: 'Buffer / Wild %', type: 'number', placeholder: '15', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['1k–10k ha Layout', 'Nutrient / SOC / Micro', 'Corridor / Belt / LER', 'Satellite / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Ecology & Yield)',
      title: 'Waste/GHG/Runoff Cut, Circularity % & SOC / LER Gain',
      addLabel: 'Add Annual Audit',
      columns: [
        { key: 'auId', label: 'Year / Cycle', type: 'text', placeholder: 'YR-05', mono: true },
        { key: 'baseVal', label: 'Conv. Loss/CO2', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Estate Loss/CO2', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'cirPct', label: 'Recycle / Pass %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'socVal', label: 'SOC tC / LER', type: 'number', placeholder: '2.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haVal', label: 'Total Estate ha', unit: ' ha', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Cattle Capacity', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / CO2 Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cirPct', label: 'Mean Circularity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Estate Agronomy & Ecology Leads', roleResponsibility: 'Rotation scheduling, SOC coring, corridor mowing, and NDVI watches', coordinationCadence: 'Monthly' },
      { organization: 'Environmental Regulators', roleResponsibility: 'EIA compliance, zero-runoff piezometers, and biodiversity audits', coordinationCadence: 'Quarterly' },
      { organization: 'Neighboring Village Councils', roleResponsibility: 'Buffer firebreaks, water protection checks, and shared fodder edges', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Forest or Peat Clearing', description: 'Estates reclaim degraded non-forest land protecting intact ecosystems.' },
      { label: 'Dedicated Wildlife Corridors', description: '15%+ perimeter and riparian strips preserve native pollinators and birds.' },
      { label: 'Strict Zero-Runoff Design', description: '100-yr storm retention ponds safeguard every downstream community stream.' },
      { label: 'Honest Deep-Soil Verification', description: 'Carbon claims rely on multi-year 30–100 cm physical soil cores.' },
    ],
  },
  manure_energy_water_infra: {
    hypothesisLabel: 'Lagoons, Biochar, Slurry, Microgrids, Water & Bio-Methane Hypothesis',
    sampleALabel: 'Lagoon / Pipeline / Biochar / Reservoir / Microgrid / Co-Digestion / CNG',
    sampleBLabel: 'CH4/Diesel/Runoff Cut %, Reuse %, LCOE $/kWh & Payback Yrs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Technol.' },
      { key: 'tech', label: 'Infra Module', type: 'text', placeholder: 'Lagoon / Microgrid / CNG' },
      { key: 'size', label: 'Scale', type: 'text', placeholder: '500–10k head eq.' },
      { key: 'gain', label: 'Perf. & Pay', type: 'text', placeholder: '-90% CH4, 3.8 yr' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Sludge / capex' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Energy & Water Assets)',
      title: 'Units Built, Capacity (kW/m³), Capex $k & Asset Log',
      addLabel: 'Add Infra Module',
      columns: [
        { key: 'inId', label: 'Asset / Hub', type: 'text', placeholder: 'INF-01', mono: true },
        { key: 'capVal', label: 'Cap. (kW / m³)', type: 'number', placeholder: '500', min: '0' },
        { key: 'capK', label: 'Capex ($k)', type: 'number', placeholder: '420', min: '0' },
        { key: 'opPct', label: 'Reuse / Cap. %', type: 'number', placeholder: '92', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Utility', type: 'select', options: ['Lagoon / Co-Dig. / Bio-CNG', 'Biochar / Compost / Bed', 'Slurry Pipe / Fertigation', 'Water / Microgrid / Backup'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Emissions & Uptime)',
      title: 'Diesel/CH4/NH3 Cut, Uptime % & Payback Yrs',
      addLabel: 'Add Ops Log',
      columns: [
        { key: 'opId', label: 'Year / Site', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Fuel/GHG', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Estate Fuel/GHG', type: 'number', placeholder: '16', step: '0.5', min: '0' },
        { key: 'upPct', label: 'Uptime / Pass %', type: 'number', placeholder: '99', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.8', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capK', label: 'Total Capex ($k)', unit: ' $k', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'opPct', label: 'Mean Reuse / Cap.', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fuel / GHG Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biogas & Civil Engineers', roleResponsibility: 'Digester balancing, liner integrity, pipe flushing, and backup N+1 tests', coordinationCadence: 'Monthly' },
      { organization: 'Hydrology & Fish Ops Team', roleResponsibility: 'Cistern reserves, lagoon polishing, and safe effluent pond discharge', coordinationCadence: 'Monthly' },
      { organization: 'Grid & Fleet Managers', roleResponsibility: 'Noon solar dispatch, heat recovery, and CNG dispenser safety logs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Aquifer Depletion', description: 'Rainwater vaults and recycling spare neighboring village drinking wells.' },
      { label: 'Safe Gas & Flare Guards', description: 'Automated pressure relief and H2S scrubbing prevent toxic exposures.' },
      { label: 'Odor-Controlled Operations', description: 'Covered lagoons and aerated bays protect upwind schools and homes.' },
      { label: 'Circular Pathogen Kill', description: 'Bedding and compost achieve validated thermophilic safety temperatures.' },
    ],
  },
  feed_parlor_processing_tech: {
    hypothesisLabel: 'Feed Mill, Barn Pods, Parlor, UHT, Diagnostics & Handling Hypothesis',
    sampleALabel: '5k Feed Mill / Barn Pod / 2k Parlor / UHT / Vet Lab / ERP / Handling',
    sampleBLabel: 'Cost/Labor/Loss Cut %, HACCP/Spread Pass %, Throughput & Payback Yrs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Biosyst.' },
      { key: 'mod', label: 'Facility', type: 'text', placeholder: 'Feed Mill / UHT / Lab' },
      { key: 'cap', label: 'Throughput', type: 'text', placeholder: '2,000 hd / 40k L/d' },
      { key: 'gain', label: 'Efficiency', type: 'text', placeholder: '-24% cost, 98% pass' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Downtime / biosec.' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Plants & Tech)',
      title: 'Lines/Pods Built, Daily Capacity, Capex $k & Track Log',
      addLabel: 'Add Facility Unit',
      columns: [
        { key: 'fcId', label: 'Unit / Line', type: 'text', placeholder: 'FAC-01', mono: true },
        { key: 'capN', label: 'Cap. (hd/t/kL)', type: 'number', placeholder: '2000', min: '0' },
        { key: 'capK', label: 'Capex ($k)', type: 'number', placeholder: '380', min: '0' },
        { key: 'utilPct', label: 'Utiliz. (%)', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'System', type: 'select', options: ['Feed Mill / Zero-Import', 'Barn Pod / Auto Handling', 'UHT / Parlor / ERP', 'On-Farm Vet Lab'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Output)',
      title: 'Cost/Delay/Injury Cut, HACCP/Biosec. % & Payback Yrs',
      addLabel: 'Add Ops Audit',
      columns: [
        { key: 'adId', label: 'Quarter / Yr', type: 'text', placeholder: 'Q4-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Time', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Modern Cost/Time', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'safPct', label: 'HACCP / Biosec. %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.5', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capK', label: 'Facility Capex ($k)', unit: ' $k', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'utilPct', label: 'Mean Utilization', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Time Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean HACCP / Safe', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Operations & Plant Engineers', roleResponsibility: 'Preventive maintenance, ERP sensor calibration, and CIP sanitation logs', coordinationCadence: 'Weekly' },
      { organization: 'Veterinary & Quality Labs', roleResponsibility: 'Pod isolation enforcement, rapid mastitis PCR, and UHT sterility tests', coordinationCadence: 'Daily' },
      { organization: 'Equipment Safety Trainers', roleResponsibility: 'Low-stress cattle lane training and ergonomic worker rotation checks', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Welfare-First Automation', description: 'Robotics and lanes lower cow bruising and cortisol, never speed over care.' },
      { label: 'Worker-Augmenting Design', description: 'Automation removes painful heavy lifting while preserving skilled jobs.' },
      { label: 'Food-Safety Zero Compromise', description: 'Humanitarian UHT milk passes identical HACCP tests as retail brands.' },
      { label: 'Modular Disease Containment', description: 'Pod layouts avoid catastrophic mass culling during local outbreaks.' },
    ],
  },
  endowment_governance_finance: {
    hypothesisLabel: 'Legal Rings, Land Trusts, CapEx/OpEx, Carbon SPV & Solvency Hypothesis',
    sampleALabel: 'Charity-Land Ring / Endowment / CapEx Phasing / Carbon SPV / Board / Solvency',
    sampleBLabel: 'Self-Fund %, Solvency %, MRV/Admin Cut %, Real IRR % & Meals/yr',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Mgmt. / Fin.' },
      { key: 'str', label: 'Legal / Fin. Arch', type: 'text', placeholder: 'Trust / SPV / Phased' },
      { key: 'size', label: 'Corpus ($M)', type: 'text', placeholder: '$5M–$150M' },
      { key: 'gain', label: 'Solvency', type: 'text', placeholder: '96% 50-yr, 8% real' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Commodity cycle' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Funds & Trusts)',
      title: 'Entities Modeled, Capital $M, Horizon (yrs) & Structure Log',
      addLabel: 'Add Fund / Trust',
      columns: [
        { key: 'trId', label: 'Entity / SPV', type: 'text', placeholder: 'TRST-01', mono: true },
        { key: 'capM', label: 'Capital ($M)', type: 'number', placeholder: '20', step: '0.5', min: '0' },
        { key: 'horYr', label: 'Horizon (yrs)', type: 'number', placeholder: '50', min: '1' },
        { key: 'resMo', label: 'Reserve (mo)', type: 'number', placeholder: '12', min: '1' },
        { key: 'kind', label: 'Model', type: 'select', options: ['Charity–Land Ring', 'Perpetual Endowment', 'Phased CapEx / Carbon', 'Multi-Gen Board'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Resilience & Return)',
      title: 'Overhead/MRV Cut, Solvency/Lock % & Real IRR %',
      addLabel: 'Add Stress Test',
      columns: [
        { key: 'stId', label: 'Scenario', type: 'text', placeholder: 'SHOCK-2', mono: true },
        { key: 'baseVal', label: 'Grant-Dep. Gap/Fee', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Endowed Gap/Fee', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'solPct', label: 'Solvency / Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'irrPct', label: 'Real IRR (%)', type: 'number', placeholder: '7.8', step: '0.2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Total Capital ($M)', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'resMo', label: 'Mean Reserve', unit: ' mo', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Gap / Fee Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'solPct', label: 'Mean Solvency', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Land-Trust & Endowment Trustees', roleResponsibility: 'Asset-lock deed protection, staggered terms, and fiduciary reserve caps', coordinationCadence: 'Quarterly' },
      { organization: 'Independent External Auditors', roleResponsibility: 'Annual separated charity/enterprise books and carbon registry sign-offs', coordinationCadence: 'Annual' },
      { organization: 'Beneficiary School & Clinic Boards', roleResponsibility: 'Verifying steady on-time milk/beef pack delivery through down years', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Inalienable Land-Trust Lock', description: 'Endowment deeds prohibit speculative land sales by future boards.' },
      { label: 'Ring-Fenced Humanitarian Duty', description: 'Operating debt cannot foreclose charitable nutrition distribution lines.' },
      { label: 'Staggered Non-Family Boards', description: 'Independent seats, youth slots, and conflict disclosures block capture.' },
      { label: 'Realistic Phased Expansion', description: 'Forage and water always precede full cattle debt purchases.' },
    ],
  },
  community_workforce_audit: {
    hypothesisLabel: 'Outgrowers, Social License, Living Wages, Academies & Multiplier Hypothesis',
    sampleALabel: 'Nucleus-Plasma / Social License / Portal / Academy / Housing / Multiplier / Clone',
    sampleBLabel: 'Farms/Grads Reached, Turnover/Complaint Cut %, GDP Multiplier × & Trust',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Rural St.' },
      { key: 'prog', label: 'Social Program', type: 'text', placeholder: 'Outgrower / Academy / Wage' },
      { key: 'scale', label: 'Reach', type: 'text', placeholder: '200–5,000 HH' },
      { key: 'gain', label: 'Multiplier', type: 'text', placeholder: '2.4× GDP, -55% turn.' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Land / elite risk' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (People & Partners)',
      title: 'Outgrowers/Workers, Grads/yr, Wage Index & Track Log',
      addLabel: 'Add Social Cohort',
      columns: [
        { key: 'scId', label: 'Program / Site', type: 'text', placeholder: 'SOC-01', mono: true },
        { key: 'hhN', label: 'HH / Workers', type: 'number', placeholder: '450', min: '0' },
        { key: 'grdN', label: 'Grads / yr', type: 'number', placeholder: '180', min: '0' },
        { key: 'locPct', label: 'Local Share %', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Outgrower / Nucleus', 'Social License / Portal', 'Academy / Replicability', 'Housing / Multiplier'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Dignity & GDP)',
      title: 'Turnover/Complaint Cut, Trust/Pass % & Multiplier ×',
      addLabel: 'Add Impact Wave',
      columns: [
        { key: 'imId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Turn', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Estate Risk/Turn', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'truPct', label: 'Trust / Pass %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'mulX', label: 'GDP Mult. (×)', type: 'number', placeholder: '2.5', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'HH / Workers Total', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'grdN', label: 'Grads / Year', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Turnover / Clash Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'mulX', label: 'Mean GDP Mult.', unit: ' ×', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Outgrower Village Associations', roleResponsibility: 'Guaranteed milk/calf offtake, fair compost access, and feedback boxes', coordinationCadence: 'Monthly' },
      { organization: 'Estate Worker & Safety Unions', roleResponsibility: 'Living-wage scales, cool housing upkeep, pensions, and career ladders', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Portal Independent Auditors', roleResponsibility: 'Publishing live meals donated, wages paid, and regional multiplier data', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Displacement of Smallholders', description: 'Estates expand partnerships via outgrowers rather than buying out neighbors.' },
      { label: 'Guaranteed Living Wages & Homes', description: 'Full-time benefits, cooling cottages, and school access for rural hands.' },
      { label: 'Live Public Transparency', description: 'Open portals disclose real meals shipped, audits, and environmental misses.' },
      { label: 'Consent-Based Replication', description: 'Global cloning kits adapt respectfully to local law and land tenure.' },
    ],
  },
};

export function buildCluster33Config(spec: Cluster33ConfigSpec): ProjectInstrumentConfig {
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
