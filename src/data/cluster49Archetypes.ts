import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster49Archetype =
  | 'slopes_silvo_watershed_erosion'
  | 'cold_stress_housing_health_hygiene'
  | 'highland_forage_minerals_toxins'
  | 'mountain_energy_transport_dairy'
  | 'volcanic_risk_tenure_pes_blueprint';

export interface Cluster49ConfigSpec {
  slug: string;
  archetype: Cluster49Archetype;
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

const ARCHETYPES: Record<Cluster49Archetype, Tpl> = {
  slopes_silvo_watershed_erosion: {
    hypothesisLabel: 'Contour Fodder, Landslide Silvopasture, Buffers, Cloud-Forest, Trails, Springs & Carbon Hypothesis',
    sampleALabel: 'Contour Strip / Silvopasture / Headwater Buffer / Trails / Coffee Tiers / Reed Bed / Highland SOC',
    sampleBLabel: 'Erosion/Slip/Runoff Cut %, Root/SOC Gain t/ha, E. coli/NO3 Drop & Watershed Health',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Catena / Mt. Res.' },
      { key: 'slope', label: 'Slope / Elev.', type: 'text', placeholder: '18–35°, 1,600 m' },
      { key: 'practice', label: 'Bio-Engineering', type: 'text', placeholder: 'Vetiver / Alnus / Buffer' },
      { key: 'gain', label: 'Soil / Water Δ', type: 'text', placeholder: '-72% eros., +1.8 tC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Ashfall / slope' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mountain Catchments)',
      title: 'Catchment ha, Slope °, Elevation m & Practice Log',
      addLabel: 'Add Slope Plot',
      columns: [
        { key: 'slId', label: 'Plot / Spring', type: 'text', placeholder: 'HLD-01', mono: true },
        { key: 'areaHa', label: 'Area (ha)', type: 'number', placeholder: '6.5', step: '0.5', min: '0.1' },
        { key: 'slopeDeg', label: 'Slope (°)', type: 'number', placeholder: '24', min: '0', max: '75' },
        { key: 'elevM', label: 'Elevation (m)', type: 'number', placeholder: '1550', step: '50', min: '200' },
        { key: 'kind', label: 'Measure', type: 'select', options: ['Contour Strips / Silvopasture', 'Headwater / Reed Buffers', 'Trail Check / Nitrate Trap', 'Cloud-Forest / Coffee / SOC'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Erosion & Water Purity)',
      title: 'Soil Loss/Runoff Cut, SOC +t/ha/y & Stream Quality %',
      addLabel: 'Add Monsoon Check',
      columns: [
        { key: 'mcId', label: 'Season / Yr', type: 'text', placeholder: 'M2026', mono: true },
        { key: 'baseVal', label: 'Bare Erosion/NO3', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Buffered Loss/NO3', type: 'number', placeholder: '24', step: '1', min: '0' },
        { key: 'socAdd', label: 'SOC (+t/ha/y)', type: 'number', placeholder: '2.1', step: '0.1' },
        { key: 'watPct', label: 'Clean Water Pass %', type: 'number', placeholder: '94', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'areaHa', label: 'Slope Area Protected', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'slopeDeg', label: 'Mean Slope', unit: '°', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Erosion / Runoff Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'socAdd', label: 'Mean Highland SOC', unit: ' t/ha', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Highland Terrace Dairy Co-Ops', roleResponsibility: 'Planting contour Calliandra/vetiver edges and paved hoof trails cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Mountain Forestry & Park Boards', roleResponsibility: 'Managing cloud-forest buffers, spring recharge zones, and fire belts', coordinationCadence: 'Quarterly' },
      { organization: 'Downstream City Water Labs', roleResponsibility: 'Sampling headwater E. coli, turbidity, and porous volcanic nitrate levels', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Raw Slurry in Headwaters', description: 'Require reed-bed or vegetative filtration protecting downstream city taps.' },
      { label: 'Landslide-First Slope Thresholds', description: 'Keep zero-grazing tree cover on extreme cliffs exceeding 35° slopes.' },
      { label: 'Preserve Native Cloud Forest', description: 'Enforce strict no-clearing perimeters around volcanic park springs.' },
      { label: 'Fair Upstream Stewardship Credit', description: 'Ensure lowland water users compensate highland herders for clean rivers.' },
    ],
  },
  cold_stress_housing_health_hygiene: {
    hypothesisLabel: 'Cold-Night BRD, Rocky Hooves, Windbreaks, Cold Hutches, Fasciola, Roads, Altitude, Warm Packs & Herbs Hypothesis',
    sampleALabel: 'Cold Night / Rocky Hoof / Windbreak / Solar Hutch / Fasciola / Checkpoints / Compost Pack / Herbs',
    sampleBLabel: 'BRD/Lame/Fluke/Mort. Cut %, Warmth +°C, Abx Cut % & Milk/ADG Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Prev. Vet. Med.' },
      { key: 'hazard', label: 'Mountain Stress', type: 'text', placeholder: 'Cold / Rock / Fluke' },
      { key: 'herd', label: 'Animals (n)', type: 'text', placeholder: '40–300 head' },
      { key: 'gain', label: 'Health Gain', type: 'text', placeholder: '-58% BRD, -48% lame' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Mist / damp' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mountain Barns & Herds)',
      title: 'Animals Monitored, Night Low °C, Cost $/hd & Track Log',
      addLabel: 'Add Mountain Barn',
      columns: [
        { key: 'mbId', label: 'Barn / Village', type: 'text', placeholder: 'CLD-01', mono: true },
        { key: 'headN', label: 'Cattle (n)', type: 'number', placeholder: '45', min: '1' },
        { key: 'lowC', label: 'Night Low (°C)', type: 'number', placeholder: '9.5', step: '0.5' },
        { key: 'costUsd', label: 'Cost ($/hd)', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'kind', label: 'Measure', type: 'select', options: ['Cold Hutch / Compost Pack / Wind', 'Rocky Hoof / Altitude Gases', 'Fasciola Fluke / Road Check', 'Highland Herbal Lung Care'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cold & Health Resilience)',
      title: 'Disease/Lame Cut, Healthy/Survive % & Yield Lift',
      addLabel: 'Add Clinical Audit',
      columns: [
        { key: 'caId', label: 'Wave / Season', type: 'text', placeholder: 'W-COOL', mono: true },
        { key: 'baseVal', label: 'Baseline Cases %', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Protected Cases %', type: 'number', placeholder: '11', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Healthy / Survive %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Milk Lift (+L/d)', type: 'number', placeholder: '1.3', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Highland Cattle', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'lowC', label: 'Mean Night Low', unit: ' °C', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Morbidity Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Healthy / Surv.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Highland Dairy Families', roleResponsibility: 'Aerating warm compost bedding, closing wind screens, and logging calf warmth', coordinationCadence: 'Daily' },
      { organization: 'Mountain Para-Vets', roleResponsibility: 'Single-road checkpoint washes, Fasciola snail checks, and basalt hoof trims', coordinationCadence: 'Weekly' },
      { organization: 'Local Botanical Collectors', roleResponsibility: 'Standardizing mountain thyme/ginger cough infusions safely with vet triage', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Newborn Cold Deaths', description: 'Insulate high-altitude calf pens shielding newborns below 12 °C nights.' },
      { label: 'Acclimatize Lowland Stock Gently', description: 'Gradually step elevation avoiding fatal pulmonary brisket strain.' },
      { label: 'Protect Hooves on Sharp Basalt', description: 'Line rocky paths preventing chronic lameness in mountain cattle.' },
      { label: 'Single-Road Biosecurity Hygiene', description: 'Respect disinfecting gates protecting isolated valleys from outbreaks.' },
    ],
  },
  highland_forage_minerals_toxins: {
    hypothesisLabel: 'Volcanic Minerals, Veg Wastes, Frost Clovers, Ash Fluoride, Hay Drying, Seed Banks & Bamboo Hypothesis',
    sampleALabel: 'Ash Minerals / Cabbage-Carrot-Potato / Frost Clover / Vent Fluoride / Hay Shed / Seed / Bamboo',
    sampleBLabel: 'Feed Cost/Mold Cut %, Forage CP/DM %, Ash Toxin Removal % & Carrying Calculator Accuracy',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci.' },
      { key: 'feed', label: 'Forage / Toxin', type: 'text', placeholder: 'Andisol / Clover / F-Ash' },
      { key: 'elev', label: 'Altitude', type: 'text', placeholder: '1,200–2,200 m' },
      { key: 'gain', label: 'Nutrition / Safe', type: 'text', placeholder: '19% CP, -84% ash F' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Mist / sulfur' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mountain Feeds & Assays)',
      title: 'Tonnage t/y, Forage CP %, Cost $/t & Altitude Log',
      addLabel: 'Add Feed Batch',
      columns: [
        { key: 'fdId', label: 'Batch / Zone', type: 'text', placeholder: 'FOR-01', mono: true },
        { key: 'tonsY', label: 'Supply (t/yr)', type: 'number', placeholder: '32', step: '2', min: '0' },
        { key: 'cpPct', label: 'CP (%)', type: 'number', placeholder: '17.5', step: '0.5', min: '0', max: '100' },
        { key: 'costT', label: 'Cost ($/t)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Ash Minerals / Vent Fluoride', 'Horticulture Waste / Bamboo', 'Frost Clover / Seed Bank', 'Solar Hay Shed / Slope Calc.'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Quality & Detox)',
      title: 'Cost/Mold/Toxin Cut, Dry-Season Cover % & Milk Lift',
      addLabel: 'Add Lab / Trial Check',
      columns: [
        { key: 'ltId', label: 'Season / Lot', type: 'text', placeholder: 'DRY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Toxin', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Managed Cost/Toxin', type: 'number', placeholder: '42', step: '1', min: '0' },
        { key: 'safPct', label: 'Safety / Survive %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Milk Lift (+L/d)', type: 'number', placeholder: '1.4', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonsY', label: 'Highland Feed Logged', unit: ' t/y', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Forage CP', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Toxin Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Safety / Cover', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Highland Horti-Dairy Groups', roleResponsibility: 'Routing fresh pesticide-screened cabbage/carrot culls and solar-drying hay', coordinationCadence: 'Daily' },
      { organization: 'Volcanic Soil & Toxicology Labs', roleResponsibility: 'Mapping ashfall fluoride vents and andisol Cu/Zn/Se forage gaps', coordinationCadence: 'Seasonal' },
      { organization: 'Mountain Forage Seed Keepers', roleResponsibility: 'Maintaining frost-hardy clover, oat, and highland bamboo emergency plots', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Wash Volcanic Ash & Check Vent Zones', description: 'Test fluoride and sulfur near craters blocking painful bone fluorosis.' },
      { label: 'Screen Horti-Waste Pesticides', description: 'Verify cabbage/potato leaves respect spray-withdrawal intervals cleanly.' },
      { label: 'No Flatland Over-Stocking Formulas', description: 'Discount carrying capacity fairly for steep slopes protecting alpine turf.' },
      { label: 'Avoid Sprouted Green Potato Solanine', description: 'Cook or cap spoiled potato culls safely avoiding cattle digestive poisoning.' },
    ],
  },
  mountain_energy_transport_dairy: {
    hypothesisLabel: 'Gravity Water, Cold Biogas, Cableways, Fog Nets, Micro-Hydro, Cheese, Backpacks, Solar Fence & Logistics Hypothesis',
    sampleALabel: 'Gravity Spring / Cold Biogas / Cableway / Fog Net / Micro-Hydro / Cheese / Backpack / Pasteurizer / Truck',
    sampleBLabel: 'Labor/Reject/Cost Cut %, Off-Grid Uptime %, Output (kWh/L/kg) & Margin ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Energy / Dairy' },
      { key: 'tech', label: 'Mountain System', type: 'text', placeholder: 'Micro-Hydro / Cableway' },
      { key: 'scale', label: 'Village Scale', type: 'text', placeholder: '10–80 farms' },
      { key: 'gain', label: 'Utility / Margin', type: 'text', placeholder: '0 diesel, 2.8× cheese' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cloud / floods' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mountain Infrastructure)',
      title: 'Sites/Units, CapEx $, Capacity L/kWh & Track Log',
      addLabel: 'Add Mountain Asset',
      columns: [
        { key: 'maId', label: 'Site / Hub', type: 'text', placeholder: 'MNT-01', mono: true },
        { key: 'farmsN', label: 'Farms Served', type: 'number', placeholder: '30', min: '1' },
        { key: 'capUsd', label: 'CapEx ($/u)', type: 'number', placeholder: '1400', step: '50', min: '0' },
        { key: 'outVal', label: 'Output (L or kWh/d)', type: 'number', placeholder: '450', step: '25', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['Gravity Spring / Fog Net / Slurry', 'Cold Biogas / Micro-Hydro / Fence', 'Cableway / Backpack / Bulk Truck', 'Mountain Cheese / Mini-Pasteurizer'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cold-Chain & Value)',
      title: 'Cost/Spoil/Haul Cut, Off-Grid Uptime % & Margin ×',
      addLabel: 'Add Operations Log',
      columns: [
        { key: 'opId', label: 'Quarter', type: 'text', placeholder: 'Q2-26', mono: true },
        { key: 'baseVal', label: 'Baseline Reject/Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Modernized Metric', type: 'number', placeholder: '32', step: '1', min: '0' },
        { key: 'upPct', label: 'Uptime / Pass %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'mgnX', label: 'Value / ROI (×)', type: 'number', placeholder: '2.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Mountain Farms', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capUsd', label: 'Mean Unit CapEx', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Haul / Spoil Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Mountain Dairy Cooperatives', roleResponsibility: 'Operating micro-hydro chillers, zip cableways, and artisanal cheese caves', coordinationCadence: 'Daily' },
      { organization: 'Rural Civil & Hydro Engineers', roleResponsibility: 'Sizing gravity spring break-tanks, mist fog-nets, and stream turbines', coordinationCadence: 'Quarterly' },
      { organization: 'Hairpin-Corridor Bulk Haulers', roleResponsibility: 'Scheduling insulated small-tanker runs keeping milk <=6 °C to city gates', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Share Ecological Stream Flow', description: 'Return non-polluted micro-hydro water preserving downstream aquatic fish.' },
      { label: 'Ergonomic Mountain Load Limits', description: 'Replace dangerous steep head-carry milk cans with cableways and packs.' },
      { label: 'Fair Mountain Milk Solids Pricing', description: 'Reward cool-climate high-butterfat mountain milk honestly.' },
      { label: 'Zero Raw Cheese Pathogens', description: 'Enforce clean pasteurizer/aging checks protecting mountain dairy craft.' },
    ],
  },
  volcanic_risk_tenure_pes_blueprint: {
    hypothesisLabel: 'Crossbred Fit, Seismic Barns, Volcano Evac, Pine Concessions, Governance, Eco-Stays, Land, Alerts, PES & Blueprint Hypothesis',
    sampleALabel: 'Crossbred / Seismic Barn / Volcano Evac / Pine Lease / Water Pact / Eco-Stay / Fragment / SMS / PES / Master',
    sampleBLabel: 'Loss/Conflict/Eros. Cut %, Evac/Pass %, Household Net +$% & Springs/Hectares Protected',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Pol. / Nat. Haz.' },
      { key: 'pillar', label: 'Governance / Risk', type: 'text', placeholder: 'Evac / PES / Seismic / Pine' },
      { key: 'scope', label: 'Mountain Sites', type: 'text', placeholder: '4–40 villages' },
      { key: 'gain', label: 'Resilience Δ', type: 'text', placeholder: '95% evac, +$480 PES' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Tenure / hazard' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mountain Communities)',
      title: 'Households/Herds, Hazard/PES $/hh, Compliance % & Log',
      addLabel: 'Add Village Compact',
      columns: [
        { key: 'vcId', label: 'District / Ring', type: 'text', placeholder: 'VLC-01', mono: true },
        { key: 'hhN', label: 'Households', type: 'number', placeholder: '140', min: '1' },
        { key: 'pesUsd', label: 'PES / Net ($/hh)', type: 'number', placeholder: '320', step: '20', min: '0' },
        { key: 'cmpPct', label: 'Ready / Pass %', type: 'number', placeholder: '92', min: '0', max: '100' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['Seismic Barn / Volcano Evac / SMS', 'Pine Concession / Land Pooling', 'Watershed Pact / Spring PES', 'Crossbred / Dual-Purpose / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Resilience & Livelihoods)',
      title: 'Loss/Conflict Cut, Survival/Reach % & Net Income +%',
      addLabel: 'Add Drill / Year Audit',
      columns: [
        { key: 'daId', label: 'Year / Drill', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Loss', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Protected Risk/Loss', type: 'number', placeholder: '26', step: '1', min: '0' },
        { key: 'srvPct', label: 'Survival / Reach %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'netAdd', label: 'Income Lift (+%)', type: 'number', placeholder: '42', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Mountain Families', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'pesUsd', label: 'Mean PES / Net Gain', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Hazard / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Ready / Survive', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Volcano & Landslide Watch Centers', roleResponsibility: 'Triggering rain-tilt and ashfall SMS alerts freeing herd evacuation corridors', coordinationCadence: 'Daily' },
      { organization: 'Forestry & Municipal Water Funds', roleResponsibility: 'Issuing legal pine-forage concessions and direct spring-protection PES', coordinationCadence: 'Quarterly' },
      { organization: 'Highland Dairy Women & Youth', roleResponsibility: 'Running mountain eco-stays, cooperative plot pools, and seismic bamboo sheds', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Forced Hazard Evac Abandonment', description: 'Always evacuate foundation cattle alongside families ending panic distress sales.' },
      { label: 'Protect Landless Mountain Foragers', description: 'Guarantee legal forestry understory access stopping criminalization.' },
      { label: 'Ban Unreinforced Masonry Barns', description: 'Design flexible bamboo-timber joints resisting deadly volcano quakes.' },
      { label: 'Transparent Urban-to-Highland PES', description: 'Route downstream water levies straight to mountain households protecting springs.' },
    ],
  },
};

export function buildCluster49Config(spec: Cluster49ConfigSpec): ProjectInstrumentConfig {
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
