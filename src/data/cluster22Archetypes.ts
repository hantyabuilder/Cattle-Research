import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster22Archetype =
  | 'biogas_microgrid_power'
  | 'solar_thermal_cooling'
  | 'rural_mechanization_tools'
  | 'energy_sensors_safety'
  | 'energy_policy_esco';

export interface Cluster22ConfigSpec {
  slug: string;
  archetype: Cluster22Archetype;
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

const ARCHETYPES: Record<Cluster22Archetype, Tpl> = {
  biogas_microgrid_power: {
    hypothesisLabel: 'Biogas Power, Bio-CNG & Hybrid Microgrid Hypothesis',
    sampleALabel: 'Village Microgrid / Hydro-Biogas / Bio-CNG / Gasifier / Zero-Diesel',
    sampleBLabel: 'LCOE $/kWh, Diesel/CO2 Cut, EROI/CHP Eff. & Uptime %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Sustain. Rev.' },
      { key: 'arch', label: 'Power System', type: 'text', placeholder: 'Microgrid / Bio-CNG / CHP' },
      { key: 'scale', label: 'Capacity', type: 'text', placeholder: '10–250 kW' },
      { key: 'metric', label: 'LCOE & Cut', type: 'text', placeholder: '$0.19/kWh, -84% diesel' },
      { key: 'gap', label: 'O&M Limit', type: 'text', placeholder: 'H2S / spare parts' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Generation & Sizing)',
      title: 'kW Capacity, Daily kWh/m³, Capex $k & Prime Mover Log',
      addLabel: 'Add Power Plant',
      columns: [
        { key: 'plId', label: 'Plant / Site', type: 'text', placeholder: 'PWR-01', mono: true },
        { key: 'kwCap', label: 'Capacity (kW)', type: 'number', placeholder: '25', step: '0.5', min: '0' },
        { key: 'kwhDay', label: 'Output (kWh/d)', type: 'number', placeholder: '180', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'mode', label: 'Tech', type: 'select', options: ['Biogas Microgrid', 'Hydro / Wind Hybrid', 'Bio-CNG / Turbine', 'Gasifier / Pyrolysis'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Economics & Reliability)',
      title: 'Diesel/Fuel Cut, LCOE $/kWh & Annual Uptime %',
      addLabel: 'Add Dispatch Row',
      columns: [
        { key: 'dpId', label: 'Quarter / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Diesel/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Hybrid Fuel/Cost', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'lcoeUsd', label: 'LCOE ($/kWh)', type: 'number', placeholder: '0.19', step: '0.01', min: '0' },
        { key: 'upPct', label: 'Uptime (%)', type: 'number', placeholder: '95.5', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kwCap', label: 'Total Capacity', unit: ' kW', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'capexK', label: 'Total Capex', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Diesel / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Energy Committees', roleResponsibility: 'Prepaid meter billing, feedstock logs, and spare-part escrow', coordinationCadence: 'Monthly' },
      { organization: 'Biogas & Solar EPC Builders', roleResponsibility: 'H2S scrubbers, gas-holder safety valves, and technician training', coordinationCadence: 'Quarterly' },
      { organization: 'Rural Utility & Grid Regulators', roleResponsibility: 'Safety standards, interconnection codes, and tariff approvals', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Strict Gas-Explosion Safety', description: 'Flame arrestors, pressure reliefs, and ventilated engine sheds mandatory.' },
      { label: 'Fair Lifeline Electricity', description: 'Low-income village households guaranteed affordable evening lighting.' },
      { label: 'Honest Physics Benchmarks', description: 'Speculative low-output tech compared transparently against solar PV.' },
      { label: 'Funded O&M Reserve', description: 'Small per-kWh reserve avoids stranded generators after year 3.' },
    ],
  },
  solar_thermal_cooling: {
    hypothesisLabel: 'Solar Cold-Chain, Drying & Water Pumping Hypothesis',
    sampleALabel: 'Ice-Battery Chiller / Absorption / PCM Box / Solar Pump / Vaccine Fridge',
    sampleBLabel: 'Spoilage/Diesel/LPG Cut, Hold Hours <4°C & Payback Yrs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Solar Energy 2024' },
      { key: 'unit', label: 'Cooling / Pump', type: 'text', placeholder: 'Ice / PCM / SDD / Abs.' },
      { key: 'cap', label: 'Size', type: 'text', placeholder: '50–2,000 L or m³/d' },
      { key: 'perf', label: 'Hold & Cut', type: 'text', placeholder: '18 hr <4°C, -80% diesel' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Monsoon / capex' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Units & Capacity)',
      title: 'Units Deployed, Daily Litres/m³, PV Watts & Type Log',
      addLabel: 'Add Solar / Cold Unit',
      columns: [
        { key: 'unId', label: 'Unit / Hub', type: 'text', placeholder: 'SOL-01', mono: true },
        { key: 'unitsN', label: 'Units (n)', type: 'number', placeholder: '4', min: '0' },
        { key: 'capVal', label: 'Vol. (L or m³/d)', type: 'number', placeholder: '500', min: '0' },
        { key: 'capexUsd', label: 'Unit Capex ($)', type: 'number', placeholder: '3200', min: '0' },
        { key: 'kind', label: 'Tech', type: 'select', options: ['Ice / PCM / SDD', 'Absorption / Pod', 'Solar Thermal / Dry', 'Solar Pump / Mist'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cold Hold & Savings)',
      title: 'Spoilage/Fuel/Water Cut, Hold Hours & Payback Yrs',
      addLabel: 'Add Field Test',
      columns: [
        { key: 'tstId', label: 'Test / Season', type: 'text', placeholder: 'MON-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Fuel', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Solar Unit Loss', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'holdHr', label: 'Hold <4°C / Flow h', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.1', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'unitsN', label: 'Units Deployed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capexUsd', label: 'Mean Unit Capex', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Fuel Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'holdHr', label: 'Mean Hold / Run Hrs', unit: ' h', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Milk Hubs & Vet Clinics', roleResponsibility: 'Temp probe logs, CIP washes, and vaccine cold compliance', coordinationCadence: 'Monthly' },
      { organization: 'Off-Grid Solar Vendors', roleResponsibility: 'Warranty support, PCM plates, and zero-battery SDD commissioning', coordinationCadence: 'Quarterly' },
      { organization: 'Rural Financing Partners', roleResponsibility: 'Milk-deduction leases smoothing upfront solar equipment capex', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Lead-Acid Dumping', description: 'Thermal ice-banks and PCM minimize toxic rural battery waste.' },
      { label: 'Food-Grade Refrigerants', description: 'PCM packs and tank walls verified safe for drinking milk contact.' },
      { label: 'Reliable Vaccine Protection', description: 'Remote clinic fridges prioritize uninterrupted +2–8°C holdover.' },
      { label: 'Monsoon Stress Transparency', description: 'Sizing specs tested under 3 cloudy rainy days, not sunny brochures.' },
    ],
  },
  rural_mechanization_tools: {
    hypothesisLabel: 'Appropriate Mechanization, E-Cart & Open-CAD Hypothesis',
    sampleALabel: 'Chaff Cutter / Solar Milker / Mixer / Wrapper / E-Cart / Chute / Roaster',
    sampleBLabel: 'Labor Hours Cut, Import Cost Drop %, Energy/Unit & Safety Pass',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosyst. Eng.' },
      { key: 'tool', label: 'Machine', type: 'text', placeholder: 'Milker / Cutter / E-Cart' },
      { key: 'power', label: 'Power Source', type: 'text', placeholder: '24V PV / Biogas / LFP' },
      { key: 'gain', label: 'Labor & Cost', type: 'text', placeholder: '-1.8 hr/d, -42% import' },
      { key: 'gap', label: 'Repair Gap', type: 'text', placeholder: 'Blades / local steel' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Builds & Specs)',
      title: 'Prototypes/Builds, Power W, Unit Cost & Fabrication Track Log',
      addLabel: 'Add Machine Build',
      columns: [
        { key: 'mcId', label: 'Tool / Batch', type: 'text', placeholder: 'MEC-01', mono: true },
        { key: 'qtyN', label: 'Units Built', type: 'number', placeholder: '10', min: '0' },
        { key: 'wattsV', label: 'Power (W)', type: 'number', placeholder: '750', min: '0' },
        { key: 'costUsd', label: 'Cost ($/unit)', type: 'number', placeholder: '340', min: '0' },
        { key: 'cat', label: 'Tool Class', type: 'select', options: ['Feed / Silage Tool', 'Milker / Chute / Meter', 'E-Cart / E-Tractor', 'Press / Open CAD'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Drudgery & Savings)',
      title: 'Labor/Fuel/Import Cut, Throughput & Ergonomic Safety %',
      addLabel: 'Add Field Trial',
      columns: [
        { key: 'trId', label: 'Farm / Co-op', type: 'text', placeholder: 'FM-01', mono: true },
        { key: 'baseVal', label: 'Manual Hr/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Tool Hr/Cost', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'safePct', label: 'Safety / Quality %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'payMo', label: 'Payback (mo)', type: 'number', placeholder: '14', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'qtyN', label: 'Total Units Built', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Unit Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Labor / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'payMo', label: 'Mean Payback', unit: ' mo', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Village Welding & Fab Shops', roleResponsibility: 'Local steel cutting, blade guards, and fast spare-part turnaround', coordinationCadence: 'Monthly' },
      { organization: 'Women & Youth Farm Groups', roleResponsibility: 'Ergonomic grip testing, weight limits, and shared coop booking', coordinationCadence: 'Monthly' },
      { organization: 'Open-Hardware Engineers', roleResponsibility: 'CC-BY CAD drawings, BOM cost cuts, and PCB firmware updates', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Mandatory Finger & Belt Guards', description: 'Chaff cutters and presses include emergency stops preventing injuries.' },
      { label: 'Right-to-Repair Openness', description: 'Non-proprietary bolts, belts, and CAD files empower local shops.' },
      { label: 'Gentle Udder & Hoof Welfare', description: 'Vacuum pulsators and chutes tuned to calm cow physiology.' },
      { label: 'Ergonomic Women’s Design', description: 'Lightweight frames usable safely without heavy lifting barriers.' },
    ],
  },
  energy_sensors_safety: {
    hypothesisLabel: 'Gas Scrubbing, MBR, Sensor & Operational Safety Hypothesis',
    sampleALabel: 'H2S Scrubber / MBR / Leak SOP / Acoustic Sensor / Fence Alarm / Piezo',
    sampleBLabel: 'H2S/COD/Leak/Failure Cut, Detection Lead Time & Unit Cost',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Process Safety' },
      { key: 'sys', label: 'Safety / Sensor', type: 'text', placeholder: 'Scrubber / MBR / Sensor' },
      { key: 'target', label: 'Target Hazard', type: 'text', placeholder: 'H2S / Leak / Souring' },
      { key: 'gain', label: 'Cut & Lead', type: 'text', placeholder: '<50 ppm, 4 d lead' },
      { key: 'gap', label: 'Field Limit', type: 'text', placeholder: 'Humidity / drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Monitoring & Kits)',
      title: 'Sites Audited, Sensors/Units, Unit Cost & Hazard Class Log',
      addLabel: 'Add Safety / Sensor Site',
      columns: [
        { key: 'stId', label: 'Site / Kit', type: 'text', placeholder: 'SAF-01', mono: true },
        { key: 'kitsN', label: 'Sites / Kits (n)', type: 'number', placeholder: '16', min: '0' },
        { key: 'costUsd', label: 'Cost ($/unit)', type: 'number', placeholder: '45', step: '1', min: '0' },
        { key: 'chkMo', label: 'Cycles / Mo', type: 'number', placeholder: '30', min: '1' },
        { key: 'haz', label: 'Focus', type: 'select', options: ['H2S / Leak / Safety', 'MBR / Separator', 'Acoustic / Fence IOT', 'Piezo / Energy Audit'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Hazard Cut & Lead)',
      title: 'Leak/H2S/Failure/COD Cut, Pass Rate % & Alert Lead Days',
      addLabel: 'Add Audit Result',
      columns: [
        { key: 'auId', label: 'Wave / Test', type: 'text', placeholder: 'T03', mono: true },
        { key: 'baseVal', label: 'Baseline Hazard/Fail', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Kit Hazard/Fail', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Pass / Reuse (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'leadD', label: 'Lead / Alert (d or h)', type: 'number', placeholder: '4', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kitsN', label: 'Total Sites / Kits', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Unit Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Hazard / Fail Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Safety / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biogas & Dairy Safety Inspectors', roleResponsibility: 'Leak audits, flame-arrestor checks, and kitchen ventilation sign-off', coordinationCadence: 'Quarterly' },
      { organization: 'Open-IoT Hardware Groups', roleResponsibility: 'Low-power acoustic/LoRa firmware and weatherproof sensor enclosures', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Operators', roleResponsibility: 'Weekly scrubber-media swaps and slurry separator upkeep', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Zero Fatal Kitchen Risks', description: 'Every household digester receives flame arrestors and leak checklists.' },
      { label: 'Honest Feasibility Audits', description: 'Weak energy-harvest ideas flagged clearly so budgets prioritize PV/biogas.' },
      { label: 'Safe Water Discharge', description: 'MBR/separator effluent meets local reuse and stream norms.' },
      { label: 'Low-Cost Sensor Equity', description: 'Village cooperatives own sensor logs with zero recurring cloud lock-in.' },
    ],
  },
  energy_policy_esco: {
    hypothesisLabel: 'Village Energy Equity, FIT Policy & Tech-Capacity Hypothesis',
    sampleALabel: 'FIT Tariff / ESCO / Subsidy / Tech Training / Biogas Equity / Roadmap',
    sampleBLabel: 'Uptake ×, IRR/Fiscal BCR, Poorest Household Share & Payback Yrs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Energy Policy 2024' },
      { key: 'model', label: 'Policy / Business', type: 'text', placeholder: 'FIT / ESCO / Subsidy' },
      { key: 'region', label: 'Target Scale', type: 'text', placeholder: 'District / National' },
      { key: 'result', label: 'IRR & Access', type: 'text', placeholder: '12% IRR, 85% poor hh' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Elite capture / lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Programs & Budgets)',
      title: 'Villages/Coops, Public/Capex $k, Subsidy % & Model Log',
      addLabel: 'Add Policy / ESCO',
      columns: [
        { key: 'pId', label: 'Program / Zone', type: 'text', placeholder: 'POL-01', mono: true },
        { key: 'vilN', label: 'Villages / Coops', type: 'number', placeholder: '20', min: '0' },
        { key: 'budK', label: 'Capital ($k)', type: 'number', placeholder: '250', min: '0' },
        { key: 'subPct', label: 'Subsidy (% cap)', type: 'number', placeholder: '30', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Instrument', type: 'select', options: ['FIT / Subsidy Policy', 'Village Biogas ESCO', 'Equity / Coop Hours', 'Tech Skills / Roadmap'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Equity & Returns)',
      title: 'Lag/Diesel/Gap Cut, Poor-HH Access % & IRR / BCR',
      addLabel: 'Add Outcome Row',
      columns: [
        { key: 'ocId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Gap/Lag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Policy Gap', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'eqPct', label: 'Access / Collect %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'irrVal', label: 'IRR (%) / BCR ×', type: 'number', placeholder: '13.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vilN', label: 'Villages / Coops', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'budK', label: 'Total Capital', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Gap / Lag Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'eqPct', label: 'Mean Access / Collect', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Energy & Rural Ministries', roleResponsibility: 'FIT tiers, VAT waivers on solar chillers, and village grid charters', coordinationCadence: 'Quarterly' },
      { organization: 'Village ESCO & Tech Guilds', roleResponsibility: 'Meter collections, technician retainers, and preventive spares', coordinationCadence: 'Monthly' },
      { organization: 'Landless Neighbor Councils', roleResponsibility: 'Cow-less gas quotas and bio-slurry swap governance checks', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Anti-Elite Biogas Capture', description: 'Publicly subsidized pipes reserve gas shares for cow-less neighbors.' },
      { label: 'Lean Exit-Ready Subsidies', description: 'Policy grants taper off once commercial chiller demand matures.' },
      { label: 'Local Tech Livelihoods', description: 'Training budgets build permanent paid rural repair careers.' },
      { label: 'Transparent Tariff Audits', description: 'Village ESCO books posted openly at cooperative milk hubs.' },
    ],
  },
};

export function buildCluster22Config(spec: Cluster22ConfigSpec): ProjectInstrumentConfig {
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
