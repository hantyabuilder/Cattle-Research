import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster51Archetype =
  | 'anticipatory_vouchers_destocking_pools'
  | 'mobile_vets_quarantine_zoonotic'
  | 'emergency_dairy_fodder_water_hubs'
  | 'restocking_revolving_refugee_salinity'
  | 'legs_coordination_gender_aap_master';

export interface Cluster51ConfigSpec {
  slug: string;
  archetype: Cluster51Archetype;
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

const ARCHETYPES: Record<Cluster51Archetype, Tpl> = {
  anticipatory_vouchers_destocking_pools: {
    hypothesisLabel: 'Feed Vouchers, Early Destocking, Risk Pools, NDVI Triggers, Savings & Anticipatory ROI Hypothesis',
    sampleALabel: 'QR Feed Vouchers / Early Destock / Risk Pool / NDVI Trigger / Market Support / Savings / BCR',
    sampleBLabel: 'Lead-Time Weeks/Days, Core Herd Survival %, Cost Cut % & Anticipatory BCR ×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Disasters / Food Sec.' },
      { key: 'trigger', label: 'Mechanism', type: 'text', placeholder: 'NDVI / Voucher / Destock' },
      { key: 'households', label: 'Households', type: 'text', placeholder: '300–5,000 hh' },
      { key: 'gain', label: 'Protection ROI', type: 'text', placeholder: '3.4× BCR, 91% core kept' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'False trigger' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Triggers & Payouts)',
      title: 'Households Reached, Lead Days/Wks, Grant $/hh & Log',
      addLabel: 'Add Crisis Cohort',
      columns: [
        { key: 'trId', label: 'Zone / Event', type: 'text', placeholder: 'ELN-01', mono: true },
        { key: 'hhN', label: 'Households', type: 'number', placeholder: '450', min: '1' },
        { key: 'leadWk', label: 'Early Lead (wk)', type: 'number', placeholder: '6', step: '0.5', min: '0' },
        { key: 'costHh', label: 'Cost ($/hh)', type: 'number', placeholder: '85', step: '5', min: '0' },
        { key: 'kind', label: 'Instrument', type: 'select', options: ['QR Feed / Market Vouchers', 'Early Commercial Destocking', 'Satellite NDVI Anticipatory', 'Cyclone Risk Pool / Savings'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Asset Survival & ROI)',
      title: 'Cost/Loss Cut, Core Herd Survival % & BCR ×',
      addLabel: 'Add Post-Crisis Audit',
      columns: [
        { key: 'pcId', label: 'Event / Yr', type: 'text', placeholder: 'D2026', mono: true },
        { key: 'baseVal', label: 'Late-Aid Cost/Loss', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Early-Action Cost', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'srvPct', label: 'Core Herd Kept %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'bcrX', label: 'Net BCR (×)', type: 'number', placeholder: '3.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Families Protected', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'leadWk', label: 'Mean Early Lead', unit: ' wk', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Relief Cost / Loss Δ' },
      { kind: 'avg', source: 'downstream', key: 'bcrX', label: 'Mean Net BCR', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Meteorology & NDVI Forecast Hubs', roleResponsibility: 'Issuing pre-agreed El Niño drought and cyclone trigger alerts 6+ weeks out', coordinationCadence: 'Weekly' },
      { organization: 'Local Feed Shops & Traders', roleResponsibility: 'Honoring digital QR vouchers keeping commercial rural supply intact', coordinationCadence: 'Weekly' },
      { organization: 'Pastoralist Savings Committees', roleResponsibility: 'Verifying early-destock payouts and 3% milk-check crisis cushions', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Destructive Free-Bale Dumping', description: 'Pivot to QR merchant vouchers swiftly protecting local rural hay sellers.' },
      { label: 'Fair Pre-Drought Destocking Prices', description: 'Pay honest floor values rather than exploiting desperate herders.' },
      { label: 'Protect Core Breeding Females', description: 'Target early payouts preserving pregnant and lactating foundation cows.' },
      { label: 'Act Early Before Starvation', description: 'Release anticipatory triggers ahead of visible herd ribs and agony.' },
    ],
  },
  mobile_vets_quarantine_zoonotic: {
    hypothesisLabel: 'Mobile Vets, Evac Zoonotics, Quarantine Corrals, Cold Vaccine Boxes, Drowning Disposal, Biosecurity & Kits Hypothesis',
    sampleALabel: 'Mobile Vet Van / Shelter Zoonotic / Evac Corral / Solar Cold Box / Drowning / Import Quarantine / Kits',
    sampleBLabel: 'Response Hours, Outbreak/Spill Spread %, Vaccine Potency % & Animal Save %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Transbound. Emerg.' },
      { key: 'unit', label: 'Field Unit', type: 'text', placeholder: 'Mobile Van / Corral / Cold' },
      { key: 'herds', label: 'Head Served', type: 'text', placeholder: '200–4,000 hd' },
      { key: 'gain', label: 'Biosecurity Δ', type: 'text', placeholder: '0% spread, <18h resp.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Road access' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Rapid Vet Deployment)',
      title: 'Animals Treated, Response Hr, Cold/Vax % & Log',
      addLabel: 'Add Relief Mission',
      columns: [
        { key: 'mvId', label: 'Zone / Mission', type: 'text', placeholder: 'VET-01', mono: true },
        { key: 'headN', label: 'Cattle Treated', type: 'number', placeholder: '320', min: '1' },
        { key: 'rspHr', label: 'Response (hr)', type: 'number', placeholder: '16', step: '1', min: '0' },
        { key: 'potPct', label: 'Cold / PCR %', type: 'number', placeholder: '98', min: '0', max: '100' },
        { key: 'kind', label: 'Operation', type: 'select', options: ['Mobile Flood / Quake Vet Van', 'Evac Corral / Shelter Zoonotic', 'Solar Vaccine Box / First-Aid Kit', 'Drowning / Import Quarantine'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Containment & Survival)',
      title: 'Outbreak/Well Risk Cut, Animal Save % & Cost $/head',
      addLabel: 'Add Camp Check',
      columns: [
        { key: 'ccId', label: 'Camp / Week', type: 'text', placeholder: 'C1-W2', mono: true },
        { key: 'baseVal', label: 'Unprotected Risk %', type: 'number', placeholder: '38', step: '1', min: '0' },
        { key: 'endVal', label: 'Managed Outb. %', type: 'number', placeholder: '2', step: '0.5', min: '0' },
        { key: 'savPct', label: 'Herd Saved %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'costHd', label: 'Cost ($/hd)', type: 'number', placeholder: '6.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Cattle Assisted', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'rspHr', label: 'Mean Response Time', unit: ' hr', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Outbreak Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'savPct', label: 'Mean Herd Saved', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Emergency Mobile Vet Teams', roleResponsibility: 'Deploying splints, electrolytes, solar vaccine cold boxes, and PCR checks', coordinationCadence: 'Daily' },
      { organization: 'Evacuation Camp Command', roleResponsibility: 'Enforcing separated village corrals, footbaths, and safe carcass windrows', coordinationCadence: 'Daily' },
      { organization: 'Village Preparedness Teams', roleResponsibility: 'Operating pre-stocked first-aid trunks until flooded bridges reopen', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'No Unscreened Relief Herd Imports', description: 'Require 21-day PCR quarantine protecting surviving local stock from plagues.' },
      { label: 'Safe Non-Polluting Carcass Disposal', description: 'Compost drowned carcasses above floodlines protecting refugee drinking wells.' },
      { label: 'Guard Against Camp Leptospirosis', description: 'Separate animal drains and boil milk protecting families inside dense shelters.' },
      { label: 'Treat Stranded Animals Inside 24 Hr', description: 'Prioritize rapid splints, pain relief, and clean water for injured flood stock.' },
    ],
  },
  emergency_dairy_fodder_water_hubs: {
    hypothesisLabel: 'UHT/Fresh Milk, Floating Rafts, Solar Water, Depots, Broken Roads, Wells, Dual Hubs & Refeeding Hypothesis',
    sampleALabel: 'UHT Biscuits / Fresh Camp Milk / Floating Raft / Solar Water / Silage Depot / Tanker Water / Dual Hub / Shed',
    sampleBLabel: 'Child MUAC/Hb Gain, Herd Survival %, Lead Hours/Delivery Reach % & Cost $/unit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Matern. Child Nutr.' },
      { key: 'ration', label: 'Asset / Ration', type: 'text', placeholder: 'UHT / Raft / Dual Hub' },
      { key: 'scale', label: 'Camp / Delta', type: 'text', placeholder: '500–8,000 reach' },
      { key: 'gain', label: 'Survival & Nutr.', type: 'text', placeholder: '95% evac, +Hb 1.1' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Broken roads' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Emergency Supplies)',
      title: 'Recipients/Herds, Lead Hr, Shelf/Flow & Cost Log',
      addLabel: 'Add Hub / Drop',
      columns: [
        { key: 'edId', label: 'Camp / Depot', type: 'text', placeholder: 'REL-01', mono: true },
        { key: 'rcpN', label: 'Children / Cows', type: 'number', placeholder: '500', min: '1' },
        { key: 'ledHr', label: 'Deploy (hr)', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'costU', label: 'Cost ($/u or d)', type: 'number', placeholder: '1.2', step: '0.2', min: '0' },
        { key: 'kind', label: 'Relief Line', type: 'select', options: ['UHT / Camp Fresh Milk', 'Floating Raft / Flat-Pack Shed', 'Hotspot Silage / Drought Reserve', 'Solar Water / Milk-Tanker Fleet / Dual Hub'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Nutrition & Reach)',
      title: 'Delay/Loss Cut, Delivery Reach % & Nutrition / Survival',
      addLabel: 'Add Field Audit',
      columns: [
        { key: 'faId', label: 'Week / Camp', type: 'text', placeholder: 'W04', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Delay', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Relieved Loss/Delay', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'rchPct', label: 'Reach / Survive %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'nutAdd', label: 'Hb / BCS (+Δ)', type: 'number', placeholder: '1.1', step: '0.1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'rcpN', label: 'Children / Cattle', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'ledHr', label: 'Mean Deploy Lead', unit: ' hr', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Delay / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'rchPct', label: 'Mean Reach / Survive', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Camp Child Nutrition Teams', roleResponsibility: 'Serving daily fresh co-op milk cups, UHT packs, and fortified whey biscuits', coordinationCadence: 'Daily' },
      { organization: 'Dairy Tanker & Skiff Fleets', roleResponsibility: 'Switching sanitized milk tankers to emergency water and crossing washed roads', coordinationCadence: 'Daily' },
      { organization: 'Dual Evac-Hub Wardens', roleResponsibility: 'Co-managing human emergency halls beside shaded fenced cattle paddocks', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Keep Families Together with Herds', description: 'Build dual human-cattle evac hubs ending fatal flood-refusal rescues.' },
      { label: 'Source Camp Milk from Local Co-Ops', description: 'Buy disaster child rations regionally rather than crushing local dairy farmers.' },
      { label: 'Gentle Drought Emaciation Refeeding', description: 'Step up molasses-hay gradually preventing fatal post-starvation bloat.' },
      { label: 'Transition Water Trucks to Solar Wells', description: 'Rehabilitate permanent boreholes rapidly rather than endless costly truck fuel.' },
    ],
  },
  restocking_revolving_refugee_salinity: {
    hypothesisLabel: 'Local Restocking, Nexus Heifers, Post-Flood Seeds, Cash-for-Work, Camp Silvo, Revolving & Tsunami Hypothesis',
    sampleALabel: 'Local Restock / Nexus Heifer / Post-Flood Seed / Cash-for-Work / Camp Silvo / Revolving / Tsunami / 5-Yr',
    sampleBLabel: 'Family Graduation %, Herd Multiplier ×, Salinity/Recovery Time Months & Durable Wealth +$',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Recover.' },
      { key: 'model', label: 'Recovery Lever', type: 'text', placeholder: 'Revolving / Nexus / Seed' },
      { key: 'hh', label: 'Households', type: 'text', placeholder: '100–1,200 hh' },
      { key: 'gain', label: 'Year-3/5 Gain', type: 'text', placeholder: '84% grad, 3× herd' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dropouts' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Recovery Cohorts)',
      title: 'Households, Grant $/hh, Native Resilience % & Log',
      addLabel: 'Add Recovery Cohort',
      columns: [
        { key: 'rcId', label: 'District / Cohort', type: 'text', placeholder: 'REC-01', mono: true },
        { key: 'hhN', label: 'Households', type: 'number', placeholder: '180', min: '1' },
        { key: 'grtUsd', label: 'Package ($/hh)', type: 'number', placeholder: '620', step: '20', min: '0' },
        { key: 'locPct', label: 'Local Breed / Seed %', type: 'number', placeholder: '95', min: '0', max: '100' },
        { key: 'kind', label: 'Pathway', type: 'select', options: ['Native Restock / Revolving 3-Yr', 'Aid-to-Heifer Nexus / 5-Yr Cash', 'Post-Flood Seeds / Tsunami Flush', 'Cash-for-Work / Camp Silvopasture'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Durable Self-Reliance)',
      title: 'Recovery Months Cut, Graduation/Survival % & Herd ×',
      addLabel: 'Add Multi-Year Follow-Up',
      columns: [
        { key: 'mfId', label: 'Year / Wave', type: 'text', placeholder: 'Y3-FUP', mono: true },
        { key: 'baseVal', label: 'Unassisted Recov. mo', type: 'number', placeholder: '36', step: '1', min: '0' },
        { key: 'endVal', label: 'Program Recov. mo', type: 'number', placeholder: '11', step: '1', min: '0' },
        { key: 'grdPct', label: 'Graduation / Survive %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'hrdX', label: 'Herd / Asset (×)', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Families Rebuilt', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'locPct', label: 'Mean Local Sourcing', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Recovery Time Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'grdPct', label: 'Mean Graduation %', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Revolving Village Herd Boards', roleResponsibility: 'Monitoring 3-year first-calf pass-ons and 5-year household wealth panels', coordinationCadence: 'Quarterly' },
      { organization: 'Post-Crisis Agronomists', roleResponsibility: 'Distributing 35-day sorghum-sudan kits and gypsum tsunami salt flushing', coordinationCadence: 'Monthly' },
      { organization: 'Host-Refugee Co-Op Stewards', roleResponsibility: 'Co-managing Acacia silvopasture rings and joint cyclone community barns', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Restock Adapted Hardy Breeds', description: 'Avoid fragile imported cattle that perish inside tough post-disaster villages.' },
      { label: 'Prevent Forced Distress Migration', description: 'Restore farm herd wealth quickly stopping families from fleeing into urban slums.' },
      { label: 'Include Host Communities Around Camps', description: 'Share perimeter silvopasture and water equally ending refugee-host friction.' },
      { label: 'Bridge Food Rations Alongside Heifers', description: 'Keep family food aid running until pregnant heifers calve and yield milk.' },
    ],
  },
  legs_coordination_gender_aap_master: {
    hypothesisLabel: 'Trauma, RDNA Drones, Conflict, LEGS, Women, Co-Ops, AAP, GIS Maps, Radio, Cohesion, Ethics & NDMA Hypothesis',
    sampleALabel: 'Epidemic Trauma / RDNA / Conflict / LEGS / Women / Recapitalize / AAP / GIS / Radio / Ethics / NDMA / Master',
    sampleBLabel: 'Response Delay Cut %, Women/Voice AAP %, Migration/Conflict Cut % & Dignity/Trust Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., LEGS / Sphere / ODI' },
      { key: 'pillar', label: 'Governance / AAP', type: 'text', placeholder: 'LEGS / AAP / Women / RDNA' },
      { key: 'crises', label: 'Deployments', type: 'text', placeholder: '5–40 crises' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '-70% lag, 94% AAP' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Ministry silos' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Humanitarian Standards)',
      title: 'Districts/Teams, Women/AAP %, Drone/Radio Reach % & Log',
      addLabel: 'Add Crisis Protocol',
      columns: [
        { key: 'hpId', label: 'Agency / Event', type: 'text', placeholder: 'LEG-01', mono: true },
        { key: 'teamN', label: 'Villages / Teams', type: 'number', placeholder: '32', min: '1' },
        { key: 'wmnPct', label: 'Women / AAP %', type: 'number', placeholder: '78', min: '0', max: '100' },
        { key: 'rchPct', label: 'Radio / Map Reach %', type: 'number', placeholder: '92', min: '0', max: '100' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['LEGS / NDMA–Vet Liaison / RDNA', 'Conflict-Sensitive / Cross-Border', 'Trauma / Women / AAP / Ethics', 'GIS / Radio / Co-Op Hub / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Speed, Peace & Dignity)',
      title: 'Delay/Conflict Cut, Grievance Resolve % & WHO-5 / Trust',
      addLabel: 'Add Crisis Audit',
      columns: [
        { key: 'auId', label: 'Crisis / Audit', type: 'text', placeholder: 'CR-26', mono: true },
        { key: 'baseVal', label: 'Baseline Delay/Inc.', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'LEGS Delay/Inc.', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'resPct', label: 'AAP Resolve / Pass %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'trsScr', label: 'Dignity / Peace (/100)', type: 'number', placeholder: '91', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'teamN', label: 'Villages / Teams', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'wmnPct', label: 'Mean Women / AAP', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Delay / Friction Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'resPct', label: 'Mean AAP Resolve', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Disaster & Vet EOCs', roleResponsibility: 'Sharing live drone RDNA maps, co-op chiller grants, and unified SOP triggers', coordinationCadence: 'Daily' },
      { organization: 'Women Herder & Faith Councils', roleResponsibility: 'Auditing direct mobile payouts, safe shelters, and anonymous AAP hotlines', coordinationCadence: 'Weekly' },
      { organization: 'Ethical Crisis Storytellers', roleResponsibility: 'Securing dignified informed consent showcasing local rescue agency over pity', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Zero Poverty-Porn Fundraising', description: 'Require full survivor consent and dignity honoring veterinary heroics.' },
      { label: 'Heal Epidemic Loss Grief Too', description: 'Pair livestock compensation with respectful farmer trauma support circles.' },
      { label: 'Include Pastoralist-Farmer Peace', description: 'Provide shared drought water points healing tensions rather than favoring one side.' },
      { label: 'Direct Women Caretaker Payouts', description: 'Verify female dairy owners receive vouchers cleanly regardless of household IDs.' },
    ],
  },
};

export function buildCluster51Config(spec: Cluster51ConfigSpec): ProjectInstrumentConfig {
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
