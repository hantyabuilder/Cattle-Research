import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster27Archetype =
  | 'milk_routing_iot_spoilage'
  | 'solar_thermal_coldstorage'
  | 'live_transport_welfare_abattoir'
  | 'fleet_decarbonization_rail'
  | 'logistics_business_policy';

export interface Cluster27ConfigSpec {
  slug: string;
  archetype: Cluster27Archetype;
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

const ARCHETYPES: Record<Cluster27Archetype, Tpl> = {
  milk_routing_iot_spoilage: {
    hypothesisLabel: 'Milk Routing, IoT Tracking, Hygiene & Spoilage Hypothesis',
    sampleALabel: 'GIS Route / IoT Temp / Monsoon AI / Can Wash / Kinetics / In-Valve Sensor',
    sampleBLabel: 'Pickup Time/Spoilage Cut %, TPC Log Drop, Alert Speed & Unit Cost',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. Dairy J.' },
      { key: 'method', label: 'Cold / Route Tool', type: 'text', placeholder: 'GIS / IoT / CIP / Sensor' },
      { key: 'window', label: 'Transit Window', type: 'text', placeholder: '0–4 hr / 50 km' },
      { key: 'gain', label: 'Spoil & TPC Δ', type: 'text', placeholder: '-65% spoil, -1.5 log' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Road / GSM gaps' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Routes & Nodes)',
      title: 'Routes/Hubs Audited, Daily Liters, Distance km & Tech Log',
      addLabel: 'Add Route / Sensor',
      columns: [
        { key: 'rtId', label: 'Route / Hub', type: 'text', placeholder: 'RTE-01', mono: true },
        { key: 'litDay', label: 'Volume (L/d)', type: 'number', placeholder: '1800', min: '0' },
        { key: 'kmVal', label: 'Dist. (km)', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'costUsd', label: 'Cost ($/kit)', type: 'number', placeholder: '38', min: '0' },
        { key: 'kind', label: 'System', type: 'select', options: ['GIS / Flood Route', 'IoT / Valve / Logger', 'Tanker / Can CIP', 'Kinetics / LN2'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Quality & Speed)',
      title: 'Delay/Spoil/TPC Cut, Temp Pass % & Alert Time Min',
      addLabel: 'Add Transit Audit',
      columns: [
        { key: 'auId', label: 'Run / Batch', type: 'text', placeholder: 'M01', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Time', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Optimized Loss/Time', type: 'number', placeholder: '36', step: '0.5', min: '0' },
        { key: 'okPct', label: 'Temp Pass (%)', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'tpcDrop', label: 'TPC Drop (log)', type: 'number', placeholder: '1.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'litDay', label: 'Total Daily Vol.', unit: ' L', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'kmVal', label: 'Mean Route km', unit: ' km', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Delay Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'okPct', label: 'Mean Temp Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Milk Collection Cooperatives', roleResponsibility: 'Can CIP washing, valve tests, and punctual pickup slot compliance', coordinationCadence: 'Daily' },
      { organization: 'Cold-Chain Tech Builders', roleResponsibility: 'LoRa/GSM loggers, flood detour alerts, and LN2 boil-off checks', coordinationCadence: 'Monthly' },
      { organization: 'Food Safety Inspectors', roleResponsibility: 'TPC microbial testing and tamper-evident retail logger audits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Adulteration Tolerated', description: 'Inline probes protect honest farmers from tainted shared tanker loads.' },
      { label: 'Transparent Test Slips', description: 'Rejected cans receive printed pH/TPC proof preventing unfair penalties.' },
      { label: 'Driver Safety First', description: 'Monsoon routing alerts steer trucks away from flash-flood washes.' },
      { label: 'Affordable Village Gear', description: 'Loggers and CIP rigs stay repairable locally without cloud lock-in.' },
    ],
  },
  solar_thermal_coldstorage: {
    hypothesisLabel: 'Thermal Cooling, PCM, Reefers & Zero-Loss Storage Hypothesis',
    sampleALabel: 'PCM Box / Biogas Abs. / Reefer / Solar Ice / Evap / Chill Tunnel / Relief',
    sampleBLabel: 'Hold Hrs <4–5°C, Spoilage Cut %, Diesel Cut % & TCO Payback',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Therm. Eng.' },
      { key: 'unit', label: 'Cooling Tech', type: 'text', placeholder: 'PCM / Abs. / Evap / Ice' },
      { key: 'cap', label: 'Size', type: 'text', placeholder: '40 L–20 ft pod' },
      { key: 'perf', label: 'Hold & Cut', type: 'text', placeholder: '18 hr <4°C, -80% diesel' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'RH / cloud days' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Thermal Units)',
      title: 'Units Deployed, Capacity (L/kg), Capex $k & Tech Class Log',
      addLabel: 'Add Cold Unit',
      columns: [
        { key: 'cuId', label: 'Unit / Hub', type: 'text', placeholder: 'CLD-01', mono: true },
        { key: 'qtyN', label: 'Units (n)', type: 'number', placeholder: '4', min: '0' },
        { key: 'capVal', label: 'Size (L or t)', type: 'number', placeholder: '500', min: '0' },
        { key: 'capexK', label: 'Capex ($k)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'tech', label: 'Tech', type: 'select', options: ['PCM / Bio-Foam / Evap', 'Biogas Abs. / Desiccant', 'Reefer / Chill Tunnel', 'Ice Kiosk / Relief'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cold Hold & Savings)',
      title: 'Spoilage/Diesel Cut, Hold Hrs & Utilization %',
      addLabel: 'Add Field Test',
      columns: [
        { key: 'tsId', label: 'Trial / Season', type: 'text', placeholder: 'DRY-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Fuel', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Unit Loss/Fuel', type: 'number', placeholder: '20', step: '0.5', min: '0' },
        { key: 'holdH', label: 'Hold <5°C (hr)', type: 'number', placeholder: '18', step: '0.5', min: '0' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '2.8', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'qtyN', label: 'Units Deployed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'capexK', label: 'Mean Capex', unit: ' $k', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Fuel Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'holdH', label: 'Mean Cold Hold', unit: ' h', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cold-Hub Operators', roleResponsibility: 'Daily temp checks, evaporator defrosts, and locker slot rentals', coordinationCadence: 'Weekly' },
      { organization: 'Thermal & Solar Engineers', roleResponsibility: 'PCM phase calibration, insulation audits, and desiccant wheel upkeep', coordinationCadence: 'Quarterly' },
      { organization: 'Multi-Sector Users (Fish/Dairy)', roleResponsibility: 'Shared ice off-take smoothing hub utilization across seasons', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Low-GWP Refrigerants Only', description: 'Zero high-global-warming HFCs; natural ammonia/water or propane preferred.' },
      { label: 'No Empty White Elephants', description: 'Hubs sized around verified multi-crop/fish/dairy loads from day one.' },
      { label: '3-Day Cloud Autonomy', description: 'Cold rooms hold safe temperatures through tropical monsoon blackouts.' },
      { label: 'Fair Micro-Vendor Access', description: 'Market locker fees priced affordably for small family butchers.' },
    ],
  },
  live_transport_welfare_abattoir: {
    hypothesisLabel: 'Live Transport, Vessel Air, Waystations & Micro-Abattoir Hypothesis',
    sampleALabel: 'Shrink/Bruise / Double-Deck / Vessel / Electrolytes / Night Haul / Abattoir',
    sampleBLabel: 'Shrink/DFD/Bruise/Mort. Cut %, pH24 Pass % & Retrofit $/head',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / Animals' },
      { key: 'mode', label: 'Transport / Hub', type: 'text', placeholder: 'Truck / Boat / Micro-Ab.' },
      { key: 'dur', label: 'Route Hours', type: 'text', placeholder: '6–72 hr' },
      { key: 'gain', label: 'Shrink & Bruise', type: 'text', placeholder: '-58% shrink, -64% DFD' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Road / port wait' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Trips & Plants)',
      title: 'Loads/Trips Audited, Head Count, Hours & Retrofit $/hd Log',
      addLabel: 'Add Trip / Plant',
      columns: [
        { key: 'trId', label: 'Trip / Hub', type: 'text', placeholder: 'TRK-01', mono: true },
        { key: 'hdN', label: 'Head (n)', type: 'number', placeholder: '240', min: '0' },
        { key: 'hrVal', label: 'Duration (hrs)', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'costHd', label: 'Retrofit ($/hd)', type: 'number', placeholder: '6.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['Truck / Mats / Night', 'Vessel / Biosecurity', 'Waystation / Scale', 'Micro-Abattoir / DFD'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Welfare & Yield)',
      title: 'Shrink/Bruise/DFD Cut, pH24 Pass % & Net $/hd Saved',
      addLabel: 'Add Arrival Audit',
      columns: [
        { key: 'arId', label: 'Batch / Month', type: 'text', placeholder: 'B02', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Trim', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Upgraded Loss/Trim', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'phPct', label: 'pH24 / Safe (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'saveUsd', label: 'Saved ($/hd)', type: 'number', placeholder: '18', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Total Head Audited', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'saveUsd', label: 'Mean Saved $/hd', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Trim Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'phPct', label: 'Mean pH24 / Safe', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Haulers & Ship Captains', roleResponsibility: 'Anti-slip mats, night departure windows, and forced-air deck logs', coordinationCadence: 'Monthly' },
      { organization: 'District Abattoir Managers', roleResponsibility: 'Bruise trim weighing, chill-tunnel logs, and halal welfare audits', coordinationCadence: 'Monthly' },
      { organization: 'Quarantine & Port Vets', roleResponsibility: 'Waystation health checks, washdown bays, and voyage mortality logs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Chilled Over Live Where Feasible', description: 'Local slaughter cuts animal sea stress and keeps offal jobs local.' },
      { label: 'Humane Density & Headroom', description: 'Double-deck trucks never crowd horns or trap animals under low ceilings.' },
      { label: 'Mandatory Rest & Water', description: 'Long overland routes pause every 8–10 hours at shaded waystations.' },
      { label: 'Verified Weight Receipts', description: 'Portable scales end unfair eyeballed pricing for rural smallholders.' },
    ],
  },
  fleet_decarbonization_rail: {
    hypothesisLabel: 'Electric Trikes, EV Fleets, Bio-CNG Tankers & Rail Freight Hypothesis',
    sampleALabel: 'E-Trike / EV Fleet / Bio-CNG / Rail Freight / Grid-Interactive Battery',
    sampleBLabel: 'CO2e Cut %, Fuel Cost Cut %, Range/Load & 10-Yr TCO Saving',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Transp. Res. D' },
      { key: 'mode', label: 'Vehicle / Fuel', type: 'text', placeholder: 'E-Trike / Bio-CNG / Rail' },
      { key: 'route', label: 'Route Class', type: 'text', placeholder: 'Urban / Regional / Rail' },
      { key: 'gain', label: 'CO2 & Cost', type: 'text', placeholder: '-78% CO2, -32% TCO' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Charger / steep grade' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fleets & Energy)',
      title: 'Vehicles/Cars, Daily km, Capex $k & Clean-Fuel Track Log',
      addLabel: 'Add Clean Fleet',
      columns: [
        { key: 'flId', label: 'Fleet / Line', type: 'text', placeholder: 'FLT-01', mono: true },
        { key: 'vehN', label: 'Vehicles (n)', type: 'number', placeholder: '8', min: '0' },
        { key: 'kmDay', label: 'Range / km/d', type: 'number', placeholder: '120', min: '0' },
        { key: 'capK', label: 'Capex ($k)', type: 'number', placeholder: '95', min: '0' },
        { key: 'fuel', label: 'Power', type: 'select', options: ['E-Trike / Urban EV', 'Bio-CNG Tanker', 'Reefer Rail', 'Solar-Grid Battery'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (GHG & TCO)',
      title: 'CO2e/Fuel Cut, Uptime % & Payback Yrs',
      addLabel: 'Add Fleet Year',
      columns: [
        { key: 'yrId', label: 'Year / Quarter', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Diesel Cost/CO2', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Clean Fleet Val', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'upPct', label: 'Uptime (%)', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'payYr', label: 'Payback (yrs)', type: 'number', placeholder: '3.6', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vehN', label: 'Total Vehicles', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capK', label: 'Total Capex', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'CO2 / Fuel Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Uptime', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Fleet Cooperatives', roleResponsibility: 'Noon solar charging, driver routing, and battery-health tracking', coordinationCadence: 'Monthly' },
      { organization: 'Biogas & Rail Operators', roleResponsibility: 'Bio-CNG dispenser uptime and scheduled reefer rail slots', coordinationCadence: 'Quarterly' },
      { organization: 'Green Transport Lenders', roleResponsibility: '10-yr TCO leases capturing avoided diesel and carbon credits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Full Well-to-Wheel GHG', description: 'Grid electricity mix counted honestly when scoring EV dairy savings.' },
      { label: 'Safe Battery End-of-Life', description: 'LFP packs contracted into certified recycling, never rural dumping.' },
      { label: 'Clean Urban Lane Air', description: 'Zero-exhaust morning trikes cut particulate fumes in school alleys.' },
      { label: 'Realistic Hill-Grade Testing', description: 'Payload and climb torque tested on real mountain milk roads.' },
    ],
  },
  logistics_business_policy: {
    hypothesisLabel: 'CaaS Leasing, Blockchain, PPP, Toll Policy & Simulation Hypothesis',
    sampleALabel: 'CaaS / Export Hash / Shared Backhaul / PPP Terminal / Toll Lane / TCO',
    sampleBLabel: 'Freight/Wait/Reject Cut %, Utilization %, Fiscal BCR & Payback',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Supply Chain Mgmt.' },
      { key: 'model', label: 'Model / Policy', type: 'text', placeholder: 'CaaS / PPP / Toll / Sim' },
      { key: 'scale', label: 'Scale', type: 'text', placeholder: 'District / National' },
      { key: 'result', label: 'Cost & BCR', type: 'text', placeholder: '-28% freight, BCR 2.6×' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Monopoly / lag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Models & Hubs)',
      title: 'Hubs/Coops Covered, Capital $k, Utilization % & Instrument Log',
      addLabel: 'Add Business / Policy',
      columns: [
        { key: 'bmId', label: 'Model / Zone', type: 'text', placeholder: 'LOG-01', mono: true },
        { key: 'hubN', label: 'Hubs / Coops', type: 'number', placeholder: '18', min: '0' },
        { key: 'capK', label: 'Capital ($k)', type: 'number', placeholder: '320', min: '0' },
        { key: 'utilPct', label: 'Utiliz. (%)', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['CaaS / Market Lockers', 'Shared Freight / Sim', 'Blockchain / Telemetry', 'PPP / Toll / TCO'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Margins & Access)',
      title: 'Wait/Loss/Freight Cut, Smallholder Pass % & IRR / BCR',
      addLabel: 'Add Economic Row',
      columns: [
        { key: 'ecId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/Wait', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Upgraded Cost/Wait', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Smallholder Access %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: 'IRR % / BCR ×', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hubN', label: 'Hubs / Coops', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capK', label: 'Capital Modeled', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Wait Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Smallholder Access', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Transport & Maritime Ministries', roleResponsibility: 'Perishable ferry priority lanes, toll rebates, and open PPP charters', coordinationCadence: 'Quarterly' },
      { organization: 'CaaS & Terminal Operators', roleResponsibility: 'SLA chiller uptime, transparent per-liter fees, and open-dock access', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Market Vendors', roleResponsibility: 'Co-designing locker sizes, backhaul bookings, and fair billing cycles', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Anti-Monopoly Terminal Access', description: 'PPP hubs reserve open slots and fair fees for tiny village coops.' },
      { label: 'Zero Empty-Promise Blockchain', description: 'Ledger fees justified strictly by verified export premium gains.' },
      { label: 'Open Planning Simulators', description: 'National supply-chain models published free for public scrutiny.' },
      { label: 'Driver Fatigue Protection', description: 'Insurance telemetry rewards safe rest breaks rather than rushed speeds.' },
    ],
  },
};

export function buildCluster27Config(spec: Cluster27ConfigSpec): ProjectInstrumentConfig {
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
