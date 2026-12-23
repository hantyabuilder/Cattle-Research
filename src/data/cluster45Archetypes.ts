import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster45Archetype =
  | 'milking_parlor_handling_auto'
  | 'feeding_watering_barn_auto'
  | 'manure_compost_biogas_auto'
  | 'sensors_plc_firmware_solar'
  | 'economics_safety_maintenance';

export interface Cluster45ConfigSpec {
  slug: string;
  archetype: Cluster45Archetype;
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

const ARCHETYPES: Record<Cluster45Archetype, Tpl> = {
  milking_parlor_handling_auto: {
    hypothesisLabel: 'Milking Parlors, Udder Wash, Chutes, Herringbone, Rails, Hoof Tables & Divert Hypothesis',
    sampleALabel: 'Parlor / Meter / Udder Wash / Chute / Herringbone / Divert / Rail / Hoof Table',
    sampleBLabel: 'Throughput (cows/hr), Hygiene/SCC Cut %, Injury/Strain Cut % & Payback Years',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosyst. Eng.' },
      { key: 'system', label: 'System / Stall', type: 'text', placeholder: 'Parlor / Chute / Rail' },
      { key: 'herd', label: 'Scale', type: 'text', placeholder: '20–60 cows' },
      { key: 'gain', label: 'Efficiency', type: 'text', placeholder: '32 cows/hr, -45% SCC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'CapEx / power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Parlor & Handling Units)',
      title: 'Sites/Stalls, CapEx $, Cows/hr Capacity & Track Log',
      addLabel: 'Add Unit Site',
      columns: [
        { key: 'unitId', label: 'Site / Unit', type: 'text', placeholder: 'PRL-01', mono: true },
        { key: 'cowsN', label: 'Cows Served', type: 'number', placeholder: '40', min: '1' },
        { key: 'capexUsd', label: 'CapEx ($/u)', type: 'number', placeholder: '1800', step: '50', min: '0' },
        { key: 'rateHr', label: 'Cows / hr', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'kind', label: 'Module', type: 'select', options: ['Milking Parlor / Herringbone', 'Milk Meter / Divert / CIP', 'Udder Wash / Hoof Bath', 'Chute / Hoof Table / Rail'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Hygiene & Speed)',
      title: 'Time/SCC Cut, Hygiene Pass % & Payback Years',
      addLabel: 'Add Audit Run',
      columns: [
        { key: 'runId', label: 'Month / Wave', type: 'text', placeholder: 'M03', mono: true },
        { key: 'baseVal', label: 'Manual Baseline', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Auto Metric', type: 'number', placeholder: '52', step: '1', min: '0' },
        { key: 'passPct', label: 'Hygiene / Se %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yr)', type: 'number', placeholder: '2.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowsN', label: 'Cows Served', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'rateHr', label: 'Mean Throughput', unit: ' /hr', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Time / SCC Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Hygiene Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Dairy Co-Op Parlors', roleResponsibility: 'Operating shared stalls, CIP washes, and daily mastitis divert checks', coordinationCadence: 'Daily' },
      { organization: 'Local Stainless Fabricators', roleResponsibility: 'Welding food-grade herringbone frames, rails, and restraint chutes', coordinationCadence: 'Quarterly' },
      { organization: 'Extension Veterinarians', roleResponsibility: 'Hoof-trim clinics, safe chute restraint protocols, and milk-quality tests', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Calm Low-Stress Handling', description: 'Quiet pneumatic gates and rubber flooring minimize cow fear and bruising.' },
      { label: 'Food-Grade Contact Surfaces', description: 'Mandate 304 stainless or certified polymers on milk and carcass paths.' },
      { label: 'Operator Ergonomic Heights', description: 'Size parlor pits and hoists preventing chronic worker spinal injuries.' },
      { label: 'Zero Contaminated Milk Diversion', description: 'Auto conductivity valves safeguard consumer bulk-tank purity honestly.' },
    ],
  },
  feeding_watering_barn_auto: {
    hypothesisLabel: 'Feed Dispensers, Carts, Conveyors, Water Valves, Calf Stations, Mixer & Brush Hypothesis',
    sampleALabel: 'Gravity Hopper / Solar Cart / Conveyor / Valve / Calf Station / Mixer / RFID / Brush / Bedding',
    sampleBLabel: 'Labor Time Cut %, Uniformity/Temp %, Cost $/u & Milk/ADG Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Eng. Agric.' },
      { key: 'device', label: 'Device', type: 'text', placeholder: 'Cart / Feeder / Valve' },
      { key: 'scale', label: 'Barn Scale', type: 'text', placeholder: '10–80 head' },
      { key: 'gain', label: 'Time & Intake', type: 'text', placeholder: '-48% hr, +1.1 L/d' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Jamming / dust' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barn Machines)',
      title: 'Units Built, Unit Cost $, Daily Load kg/L & Track Log',
      addLabel: 'Add Barn Unit',
      columns: [
        { key: 'buId', label: 'Unit / Barn', type: 'text', placeholder: 'FED-01', mono: true },
        { key: 'headN', label: 'Head Served', type: 'number', placeholder: '32', min: '1' },
        { key: 'costUsd', label: 'Cost ($/u)', type: 'number', placeholder: '420', step: '20', min: '0' },
        { key: 'loadKg', label: 'Load (kg/day)', type: 'number', placeholder: '650', step: '25', min: '0' },
        { key: 'kind', label: 'Category', type: 'select', options: ['Feed Hopper / Cart / Conveyor', 'Calf Station / RFID Feeder', 'Silage Mixer / Bedding', 'Water Valve / Cow Brush / Mist'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Labor & Herd Effect)',
      title: 'Labor Cut, Uniformity/Clean % & Milk/ADG Gain',
      addLabel: 'Add Trial Week',
      columns: [
        { key: 'wkId', label: 'Week / Trial', type: 'text', placeholder: 'W06', mono: true },
        { key: 'baseVal', label: 'Manual Min/d', type: 'number', placeholder: '140', step: '5', min: '0' },
        { key: 'endVal', label: 'Auto Min/d', type: 'number', placeholder: '62', step: '5', min: '0' },
        { key: 'unifPct', label: 'Uniform / Clean %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Milk Lift (+L/d)', type: 'number', placeholder: '1.1', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Head Served', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Unit Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Feeding Time Δ' },
      { kind: 'avg', source: 'downstream', key: 'unifPct', label: 'Mean Uniformity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Zero-Grazing Dairy Farmers', roleResponsibility: 'Daily hopper loading, trough flush checks, and milk fat logs', coordinationCadence: 'Daily' },
      { organization: 'Rural Agricultural Workshops', roleResponsibility: 'Assembling conveyors, solar carts, and spare bearing replacements', coordinationCadence: 'Monthly' },
      { organization: 'Livestock Nutritionists', roleResponsibility: 'Calibrating RFID concentrate drops and 6× daily rumen-safe timers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Fail-Safe Manual Override', description: 'Every auto feeder or valve allows quick hand operation during power cuts.' },
      { label: 'Clean Drinking Water Guarantee', description: 'Flush valves eliminate stagnant algae rather than hiding soiled troughs.' },
      { label: 'No Pinch-Point Guards Missing', description: 'Shield belts, augers, and swinging cow brushes inside animal reach zones.' },
      { label: 'Maintain Equal Bunk Access', description: 'Prevent dominant cows from hogging timed RFID or gravity feed drops.' },
    ],
  },
  manure_compost_biogas_auto: {
    hypothesisLabel: 'Alley Scrapers, Screw Press, BSF Trays, Biogas Timers, Windrow & Dosing Hypothesis',
    sampleALabel: 'Alley Scraper / Screw Press / BSF Tray / Biogas Timer / Windrow Turner / pH-Temp Doser',
    sampleBLabel: 'Labor/Cycle Cut %, Gas/Yield Gain %, Dry Solids DM % & Energy kWh/day',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Tech.' },
      { key: 'proc', label: 'Process Unit', type: 'text', placeholder: 'Press / Turner / Doser' },
      { key: 'tons', label: 'Throughput', type: 'text', placeholder: '0.5–10 t/day' },
      { key: 'gain', label: 'Output Gain', type: 'text', placeholder: '+24% gas, 68% DM' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Corrosion / grit' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Waste-Handling Units)',
      title: 'Daily Manure t, Unit Cost $, Power kWh/d & Track Log',
      addLabel: 'Add Processing Unit',
      columns: [
        { key: 'mpId', label: 'Plant / Barn', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'tDay', label: 'Manure (t/d)', type: 'number', placeholder: '2.5', step: '0.2', min: '0' },
        { key: 'costUsd', label: 'Cost ($/u)', type: 'number', placeholder: '950', step: '50', min: '0' },
        { key: 'kwhD', label: 'Power (kWh/d)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['Alley Scraper / Dewater Press', 'BSF Auto Harvest Trays', 'Biogas Stirrer / pH-Temp Doser', 'Solar Windrow Turner'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Circular Output)',
      title: 'Cycle/Labor Cut, Gas/Compost Yield & Purity/DM %',
      addLabel: 'Add Batch Check',
      columns: [
        { key: 'btId', label: 'Batch / Mo', type: 'text', placeholder: 'B2026-1', mono: true },
        { key: 'baseVal', label: 'Baseline Hr/d', type: 'number', placeholder: '6.0', step: '0.2', min: '0' },
        { key: 'endVal', label: 'Auto Hr/d', type: 'number', placeholder: '1.8', step: '0.2', min: '0' },
        { key: 'dmPct', label: 'DM / Purity %', type: 'number', placeholder: '72', step: '1', min: '0', max: '100' },
        { key: 'gasAdd', label: 'Gas / Output +%', type: 'number', placeholder: '22', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tDay', label: 'Manure Handled', unit: ' t/d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste Labor Δ' },
      { kind: 'avg', source: 'downstream', key: 'dmPct', label: 'Mean DM / Purity', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'gasAdd', label: 'Mean Output Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biogas & Compost Operators', roleResponsibility: 'Running timed stirrers, windrow aerators, and safe gas-relief traps', coordinationCadence: 'Daily' },
      { organization: 'BSF Insectary Micro-Firms', roleResponsibility: 'Monitoring self-harvest tray humidity, larvae grades, and frass output', coordinationCadence: 'Weekly' },
      { organization: 'Environmental Inspectors', roleResponsibility: 'Checking zero raw slurry leaks and thermophilic pathogen kill logs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Gas Leak & Flame Safeguards', description: 'Install water-trap arresters and vent alarms on automated digesters.' },
      { label: 'Thermophilic Pathogen Kill', description: 'Hold compost rows >=55 °C verifying safe pathogen-free organic exports.' },
      { label: 'Odor-Controlled Neighbors', description: 'Regular scraping and covered stirrers prevent village air/water nuisance.' },
      { label: 'Non-Corrosive Fasteners', description: 'Use stainless hardware resisting aggressive ammonia and sulfide vapors.' },
    ],
  },
  sensors_plc_firmware_solar: {
    hypothesisLabel: 'Open PLCs, Gates, BCS Cameras, Alarms, Firmware, Solar Trackers & Deterrents Hypothesis',
    sampleALabel: 'PLC / Gate / BCS Cam / Cold Alarm / Rain Ctrl / Draft Gate / Firmware / Tracker / Deterrent',
    sampleBLabel: 'BOM Cost $/u, Accuracy/Uptime %, Power Gain/Save % & Alert Latency (s)',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron.' },
      { key: 'ctrl', label: 'Controller / App', type: 'text', placeholder: 'PLC / Cam / Solar' },
      { key: 'nodes', label: 'Deployments', type: 'text', placeholder: '5–50 barns' },
      { key: 'gain', label: 'Precision / kWh', type: 'text', placeholder: '96% up, +28% PV' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Surge / moisture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nodes & BOM)',
      title: 'Units Deployed, BOM Cost $, Voltage/W & Track Log',
      addLabel: 'Add Control Node',
      columns: [
        { key: 'ndId', label: 'Node / Barn', type: 'text', placeholder: 'PLC-01', mono: true },
        { key: 'unitsN', label: 'Units (n)', type: 'number', placeholder: '12', min: '1' },
        { key: 'bomUsd', label: 'BOM ($/u)', type: 'number', placeholder: '85', step: '5', min: '0' },
        { key: 'wattW', label: 'Load / PV (W)', type: 'number', placeholder: '25', step: '5', min: '0' },
        { key: 'kind', label: 'Stack', type: 'select', options: ['Open PLC / Firmware / PCB', 'Solar Gate / Rain / Tracker', 'BCS Cam / Draft Gate', 'Cold Alarm / Predator Light'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Field Reliability)',
      title: 'Energy/Loss Cut, Uptime/Accuracy % & Response Time',
      addLabel: 'Add Field Test',
      columns: [
        { key: 'ftId', label: 'Site / Mo', type: 'text', placeholder: 'S1-M4', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Controlled Loss/Cost', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'upPct', label: 'Uptime / Acc. %', type: 'number', placeholder: '96.5', step: '0.5', min: '0', max: '100' },
        { key: 'latSec', label: 'Alert / Sort (s)', type: 'number', placeholder: '12', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'unitsN', label: 'Nodes Deployed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bomUsd', label: 'Mean BOM Cost', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Cost Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime / Acc.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Hardware Maker Labs', roleResponsibility: 'Publishing KiCad PCBs, watchdog firmware, and surge-protection enclosures', coordinationCadence: 'Monthly' },
      { organization: 'Local Vocational Tech Schools', roleResponsibility: 'Training rural youth electricians to solder, calibrate, and swap sensors', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Op Cold-Room Managers', roleResponsibility: 'Responding to GSM temperature relays and logging storm-stow trackers', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'No Vendor Lock-In Code', description: 'Release firmware and schematics openly so co-ops own and repair controllers.' },
      { label: 'IP65 Tropical Surge Safety', description: 'Seal PCBs against ammonia, dust, monsoon humidity, and lightning surges.' },
      { label: 'Non-Lethal Wildlife Deterrence', description: 'Light/sound predator alarms protect livestock without poisoning wildlife.' },
      { label: 'Farmer Data Privacy Controls', description: 'Keep local camera/yield telemetry owned by farm families offline-first.' },
    ],
  },
  economics_safety_maintenance: {
    hypothesisLabel: 'Robotic Threshold, Labor, Tech Readiness, Energy, Safety, Women, Parts, Vans & Roadmap Hypothesis',
    sampleALabel: 'AMS Model / Labor Study / Tech Audit / Safety Guard / Women / Parts / Van / App / Roadmap',
    sampleBLabel: 'Labor Hr/100 L Cut %, Uptime/Safety Pass %, IRR/ROI & Utilization %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / Safety' },
      { key: 'topic', label: 'Assessment', type: 'text', placeholder: 'ROI / Safety / Parts / Vans' },
      { key: 'farms', label: 'Farms / Units', type: 'text', placeholder: '20–150 farms' },
      { key: 'gain', label: 'Headline KPI', type: 'text', placeholder: '-52% hr, 96% up' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Parts / skills' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Co-Ops & Audits)',
      title: 'Farms Audited, Cost/Fee $, Uptime/Safety % & Track Log',
      addLabel: 'Add Farm Cluster',
      columns: [
        { key: 'clId', label: 'Cluster / Co-Op', type: 'text', placeholder: 'AUT-01', mono: true },
        { key: 'farmsN', label: 'Farms (n)', type: 'number', placeholder: '35', min: '1' },
        { key: 'feeUsd', label: 'Cost/Fee ($)', type: 'number', placeholder: '120', step: '5', min: '0' },
        { key: 'safePct', label: 'Safety / Up %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Scope', type: 'select', options: ['AMS / Harvest / Labor ROI', 'Safety / Materials / Energy', 'Women / Ergonomics', 'Parts / Vans / App / Roadmap'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Productivity & Equity)',
      title: 'Hr/100 L or Downtime Cut, Utilization % & ROI ×',
      addLabel: 'Add Phase Wave',
      columns: [
        { key: 'phId', label: 'Phase / Yr', type: 'text', placeholder: 'P2-26', mono: true },
        { key: 'baseVal', label: 'Stage 0 Hr/Cost', type: 'number', placeholder: '4.8', step: '0.2', min: '0' },
        { key: 'endVal', label: 'Phased Hr/Cost', type: 'number', placeholder: '2.1', step: '0.2', min: '0' },
        { key: 'utilPct', label: 'Utilization %', type: 'number', placeholder: '76', step: '1', min: '0', max: '100' },
        { key: 'roiX', label: 'Net ROI (×)', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Farms Evaluated', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Labor / Downtime Δ' },
      { kind: 'avg', source: 'downstream', key: 'utilPct', label: 'Mean Utilization', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Net ROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women Dairy Farmer Groups', roleResponsibility: 'Co-designing light ergonomic tool handles and tracking daily time saved', coordinationCadence: 'Monthly' },
      { organization: 'Mobile Service Van Crews', roleResponsibility: '4-hour remote repair calls, standardized belt/seal kits, and uptime logs', coordinationCadence: 'Weekly' },
      { organization: 'Cooperative Machinery Boards', roleResponsibility: 'Fair booking queues, safety interlock checks, and phased CapEx budgets', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Mandatory E-Stops & Guards', description: 'Zero tolerance for unguarded PTO shafts, choppers, or bare wiring.' },
      { label: 'Gender-Inclusive Machine Design', description: 'Test handle heights and controls directly with women farm operators.' },
      { label: 'Right-to-Repair Standards', description: 'Standardize off-the-shelf bearings and seals blocking orphan junkyards.' },
      { label: 'No Premature Robot Debt', description: 'Recommend phased low-debt tools over high-risk imported loans blindly.' },
    ],
  },
};

export function buildCluster45Config(spec: Cluster45ConfigSpec): ProjectInstrumentConfig {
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
