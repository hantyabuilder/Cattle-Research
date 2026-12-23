import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster66Archetype =
  | 'biogas_scrubbing_biocng_upgrading'
  | 'village_piped_grids_smart_meters_utilities'
  | 'digester_reactors_codigestion_pretreatment'
  | 'thermal_chillers_dryers_heat_recovery'
  | 'biogas_safety_finance_policy_blueprint';

export interface Cluster66ConfigSpec {
  slug: string;
  archetype: Cluster66Archetype;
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

const ARCHETYPES: Record<Cluster66Archetype, Tpl> = {
  biogas_scrubbing_biocng_upgrading: {
    hypothesisLabel: 'Water-Scrubbing 95% Biomethane Towers, Pyrolysis-Biochar H2S Filters, Village Bio-CNG Tractor Bottling, Co-Op PSA Micro-Units, Biological Micro-Aeration Desulfurization, Cryogenic vs. Membrane Feedlots, Regional Bus Bio-CNG, Bio-Methanol/H2, Siloxane Moisture Traps, Electronic Gas Analyzers, Biochar-Coupled Bio-CNG & Bio-SNG Pipeline Injection Hypothesis',
    sampleALabel: 'Water Scrubber / Biochar H2S Filter / PSA Micro-Unit / Tractor Bio-CNG / Membrane Skids / Siloxane Trap',
    sampleBLabel: 'CH4 Purity >=95–97%, H2S <30 ppm, Diesel Fuel Cut 65% & Bio-CNG Payback <=3.4 yr',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Energy / Bioresour. Technol.' },
      { key: 'tech', label: 'Upgrading / Scrub Tech', type: 'text', placeholder: 'Water / PSA / Biochar / Membrane' },
      { key: 'capacity', label: 'Flow Scale', type: 'text', placeholder: '30–250 Nm3/hr raw gas' },
      { key: 'purity', label: 'CH4 & H2S Spec', type: 'text', placeholder: '96% CH4, <30 ppm H2S' },
      { key: 'gap', label: 'Bottleneck', type: 'text', placeholder: 'CapEx / compressor power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Biogas Upgrading & Desulfurization Units)',
      title: 'Plant / Hub, Upgraded Flow, CH4 Purity %, H2S Drop & Upgrading Tech',
      addLabel: 'Add Upgrading Plant',
      columns: [
        { key: 'upId', label: 'Hub / Unit', type: 'text', placeholder: 'UPG-01', mono: true },
        { key: 'nm3Hr', label: 'Raw Flow (Nm3/hr)', type: 'number', placeholder: '65', step: '5', min: '1' },
        { key: 'ch4Pct', label: 'Outlet CH4 Purity %', type: 'number', placeholder: '96.2', step: '0.2', min: '50', max: '100' },
        { key: 'h2sPpm', label: 'Outlet H2S (ppm)', type: 'number', placeholder: '22', step: '2', min: '0' },
        { key: 'kind', label: 'Upgrading Track', type: 'select', options: ['Water-Scrubbing & PSA Co-Op Towers', 'Biochar & Biological Micro-Aeration H2S', 'Bio-CNG Bottling for Tractors & Buses', 'Membrane, Bio-Methanol & Bio-SNG Grid'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fossil Fuel Replacement & Engine Life)',
      title: 'Diesel/LPG Cost, Bio-CNG Cost, Engine Valve Hours & Carbon Abatement ($ or tCO2e)',
      addLabel: 'Add Upgrading Audit',
      columns: [
        { key: 'auId', label: 'Fleet / Co-Op', type: 'text', placeholder: 'FLT-Y1', mono: true },
        { key: 'baseVal', label: 'Fossil Diesel / LPG ($/MJ eq)', type: 'number', placeholder: '1.35', step: '0.05', min: '0.1' },
        { key: 'endVal', label: 'Village Bio-CNG ($/MJ eq)', type: 'number', placeholder: '0.48', step: '0.05', min: '0.05' },
        { key: 'payYr', label: 'Simple Payback (yr)', type: 'number', placeholder: '3.2', step: '0.2', min: '0.5' },
        { key: 'co2T', label: 'Annual Net Abated (tCO2e)', type: 'number', placeholder: '480', step: '20' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'ch4Pct', label: 'Mean Biomethane Purity', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'h2sPpm', label: 'Mean Treated H2S Level', unit: ' ppm', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Transport Fuel Cost Reduction Δ' },
      { kind: 'sum', source: 'downstream', key: 'co2T', label: 'Verified Fossil Fuel CO2e Cut', unit: ' t', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Bio-CNG Technicians & Operators', roleResponsibility: 'Operating water scrubbers, swapping biochar H2S beds, and filling farm tractor cylinders', coordinationCadence: 'Weekly' },
      { organization: 'Rural Bus & Farm Fleet Associations', roleResponsibility: 'Signing long-term Bio-CNG off-take pacts replacing imported diesel cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Regional Gas & Carbon Verifiers', roleResponsibility: 'Calibrating portable CH4/H2S analyzers and auditing Bio-CNG fuel substitution credits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Worker Health from Raw H2S Scrubbing', description: 'Enforce portable gas meters and fresh-air blowers before servicing biochar filters.' },
      { label: 'Keep Bio-CNG Tractors Affordable for Smallholders', description: 'Share discounted Bio-CNG tilling rates with co-op manure suppliers first.' },
      { label: 'Prevent Methane Slip in Upgrading Off-Gas', description: 'Design closed-loop tail-gas oxidation so CH4 slip stays below 1%.' },
      { label: 'Publish Open Scrubbing CAD Specifications', description: 'Release provincial metalshop drawings for water scrubbers and moisture traps free.' },
    ],
  },
  village_piped_grids_smart_meters_utilities: {
    hypothesisLabel: '100+ Home Community Piped-Biogas Grids, Pay-As-You-Go Smart Valves, Polymer Corrosion-Free Pipes, Women’s Cooking Time & Lung Health Gains, Village-Owned Energy Enterprises, Non-Cattle Equity Access, Supplier Revenue-Sharing Contracts & Stove Connection Micro-Grants Hypothesis',
    sampleALabel: '100-Home Village Gas Grid / PAYG Smart Valve / HDPE Polymer Lines / Village Biogas Utility / Non-Cattle Equity Connection',
    sampleBLabel: 'Household Cooking Cost -65%, Women Time Saved 1.8 hr/d, Indoor PM2.5 -91% & Non-Cattle Access 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Energy Sustain. Dev. / World Dev.' },
      { key: 'utility', label: 'Village Utility Model', type: 'text', placeholder: '100-home grid / PAYG / Equity' },
      { key: 'reach', label: 'Connections', type: 'text', placeholder: '80–250 village kitchens' },
      { key: 'health', label: 'Time & Smoke Δ', type: 'text', placeholder: '-91% PM2.5, +1.8 hr/d' },
      { key: 'gap', label: 'Governance Risk', type: 'text', placeholder: 'Non-payment / line sag' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Piped Village Grids & PAYG Meters)',
      title: 'Village Grid, Connected Kitchens, Women Time Saved, Low-Income Share % & Model',
      addLabel: 'Add Village Utility',
      columns: [
        { key: 'vgId', label: 'Village Utility', type: 'text', placeholder: 'VLG-01', mono: true },
        { key: 'homN', label: 'Connected Homes (#)', type: 'number', placeholder: '125', min: '1' },
        { key: 'hrsD', label: 'Women Time Saved (hr/d)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
        { key: 'eqPct', label: 'Non-Cattle Homes Share %', type: 'number', placeholder: '42', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Utility Design', type: 'select', options: ['100+ Home Piped Biogas & HDPE Lines', 'PAYG Smart Valves & Billing Ledger', 'Village-Owned Utility & Manure Revenue Pact', 'Stove Micro-Grants & Clean-Air Equity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Smoke Reduction, Reliability & Collection)',
      title: 'Firewood/LPG PM2.5, Biogas Kitchen PM2.5, Bill Collection % & Monthly Save ($)',
      addLabel: 'Add Kitchen Audit',
      columns: [
        { key: 'kaId', label: 'Cluster / Quarter', type: 'text', placeholder: 'KIT-Q3', mono: true },
        { key: 'baseVal', label: 'Wood/Dung Stove PM2.5 (µg/m3)', type: 'number', placeholder: '380', step: '10', min: '1' },
        { key: 'endVal', label: 'Biogas Kitchen PM2.5 (µg/m3)', type: 'number', placeholder: '32', step: '2', min: '0' },
        { key: 'colPct', label: 'PAYG / Tariff Collection %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'savMo', label: 'Household Monthly Save ($)', type: 'number', placeholder: '18', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'homN', label: 'Kitchens on Clean Biogas Grids', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Kitchen Smoke PM2.5 Drop Δ' },
      { kind: 'avg', source: 'upstream', key: 'hrsD', label: 'Mean Women Time Freed Daily', unit: ' hr', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'colPct', label: 'Mean Utility Tariff Collection', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Women’s Clean-Cooking Associations', roleResponsibility: 'Managing stove micro-grants, pressure safety checks, and neighborhood tariff fairness', coordinationCadence: 'Monthly' },
      { organization: 'Village Biogas Enterprise Boards (BUMDes/Co-Op)', roleResponsibility: 'Balancing PAYG gas meters, paying farmers per ton of wet manure, and line repairs', coordinationCadence: 'Monthly' },
      { organization: 'Rural Health & Clean-Air Nurses', roleResponsibility: 'Monitoring maternal/child respiratory drop and kitchen CO/PM2.5 baselines', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Poor Non-Cattle Homes Access', description: 'Use stove micro-grants and subsidized lifelines so landless elders cook cleanly too.' },
      { label: 'Pay Manure Suppliers Fairly & Promptly', description: 'Contract transparent per-ton manure or slurry credits keeping feedstock steady year-round.' },
      { label: 'Protect Underground HDPE Pipes & Condensate Traps', description: 'Install durable polymer joints and water-drainage sumps so mountain lines stay open.' },
      { label: 'Place Women in Utility Governance Leadership', description: 'Seat daily household fuel users directly on village biogas pricing committees.' },
    ],
  },
  digester_reactors_codigestion_pretreatment: {
    hypothesisLabel: 'Solar Digester Heating Jackets, Manure-Paunch Co-Digestion Ratios, Containerized Modular Digesters, Solid-Liquid Ammonia Stripping, Trace Element (Fe/Ni/Co) Stability, Floating-Drum vs. Fixed-Dome vs. HDPE Lagoons, Ultrasonic Lignin Pre-Treatment, Pathogen Elimination, Thermophilic vs. Mesophilic Microbiomes, Antibiotic Digester Inhibition, Remote pH/Gas Telemetry & Slurry Water-Recycling Hypothesis',
    sampleALabel: 'Solar Heating Jacket / Ultrasonic Pretreat / Container Digester / Trace Fe-Ni-Co / Thermophilic AD / Slurry Water Loop',
    sampleBLabel: 'Biogas Yield +38%, HRT Cut -40%, Pathogen Kill >99.9% & Freshwater Makeup Cut 80%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Technol. / Waste Manag.' },
      { key: 'reactor', label: 'Digester / Pre-Treat', type: 'text', placeholder: 'Solar jacket / Paunch / HDPE / Loop' },
      { key: 'condition', label: 'Operating Regime', type: 'text', placeholder: '37°C / 55°C, C:N 25:1, Fe-Ni' },
      { key: 'yield', label: 'Methane & Kill Δ', type: 'text', placeholder: '+38% CH4, >99.9% path.' },
      { key: 'gap', label: 'Inhibitor', type: 'text', placeholder: 'VFA shock / antibiotics' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Modular Digesters, Pre-Treat & Telemetry)',
      title: 'Reactor / Co-Op, Specific CH4 Yield, HRT (days), Freshwater Cut % & Design',
      addLabel: 'Add Digester System',
      columns: [
        { key: 'dgId', label: 'Reactor / Site', type: 'text', placeholder: 'DIG-01', mono: true },
        { key: 'ch4L', label: 'Methane (L/kg VS)', type: 'number', placeholder: '315', step: '5', min: '50' },
        { key: 'hrtD', label: 'Retention HRT (days)', type: 'number', placeholder: '22', step: '1', min: '5' },
        { key: 'h2oCut', label: 'Liquid Recycle Cut %', type: 'number', placeholder: '78', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Reactor Architecture', type: 'select', options: ['Solar-Heated Highland & Container Digesters', 'Paunch Co-Digestion & Ultrasonic Pretreat', 'Trace Fe-Ni-Co & Antibiotic Shock Defense', 'HDPE Lagoons, Telemetry & Water Loops'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Pathogen Destruction & Yield Gain)',
      title: 'Baseline Reactor Rate, Optimized Rate, Pathogen Log Cut & Bio-Fertilizer Recovery %',
      addLabel: 'Add Reactor Log',
      columns: [
        { key: 'rlId', label: 'Run / Season', type: 'text', placeholder: 'RUN-55C', mono: true },
        { key: 'baseVal', label: 'Unheated / Raw Gas (m3/d)', type: 'number', placeholder: '85', step: '5', min: '1' },
        { key: 'endVal', label: 'Pre-Treated / Heated (m3/d)', type: 'number', placeholder: '124', step: '5', min: '1' },
        { key: 'pthLog', label: 'Pathogen Kill (log10 CFU)', type: 'number', placeholder: '3.8', step: '0.2', min: '0' },
        { key: 'nRecPct', label: 'Ammonia / Solid N Capture %', type: 'number', placeholder: '88', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'ch4L', label: 'Mean Specific CH4 Yield', unit: ' L/kg', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Daily Biogas Output Gain Δ' },
      { kind: 'avg', source: 'downstream', key: 'pthLog', label: 'Mean Pathogen Log Reduction', unit: ' log', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'h2oCut', label: 'Mean Effluent Water Recycled', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Anaerobic Bioprocess & Telemetry Engineers', roleResponsibility: 'Deploying automated pH/temp alerts, trace-element dosing, and ultrasonic lignocellulose tips', coordinationCadence: 'Monthly' },
      { organization: 'Abattoir & Dairy Co-Digestion Partners', roleResponsibility: 'Balancing slaughterhouse paunch, whey, and manure C:N ratios without antibiotic shock', coordinationCadence: 'Monthly' },
      { organization: 'Bio-Fertilizer & Sanitation Labs', roleResponsibility: 'Auditing thermophilic pathogen kill and liquid-solid digestate ammonia stripping', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Exclude Antibiotic-Laden Flush from Digesters', description: 'Divert acute medicated hospital pen waste cleanly so methanogen consortia never crash.' },
      { label: 'Recycle Digester Liquid to Conserve Water', description: 'Use separated bio-slurry supernatant for barn flushing to cut groundwater pumping.' },
      { label: 'Verify Pathogen Kill Before Crop Application', description: 'Hold thermophilic residence or secondary maturation before spreading on leafy greens.' },
      { label: 'Match Digester Geometry to Earthquake Risk', description: 'Select flexible HDPE or geotextile bags over brittle brick domes in seismic zones.' },
    ],
  },
  thermal_chillers_dryers_heat_recovery: {
    hypothesisLabel: 'Off-Grid Biogas Absorption Milk Chillers, Load-Sharing Dairy Biogas Gensets, Engine Waste-Heat Milk Pasteurizers, Biogas Grain & Forage Mycotoxin Dryers, Portable School/Clinic Biogas Cylinders, Greenhouse Exhaust CO2 Fertilization & Solar-PV + Biogas Hybrid Dairy Estates Hypothesis',
    sampleALabel: 'Biogas Absorption Chiller / Genset Exhaust Pasteurizer / Biogas Corn Dryer / Greenhouse CO2 Loop / 100% Solar–Biogas Estate',
    sampleBLabel: 'Milk 4°C Spoilage 0%, Pasteurizer Gas Saved 62%, Corn Aflatoxin -92% & Grid Independence 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Energy / J. Clean. Prod.' },
      { key: 'thermal', label: 'Thermal / CHP Coupling', type: 'text', placeholder: 'Absorption / Exhaust / Dryer' },
      { key: 'load', label: 'Plant Duty', type: 'text', placeholder: '500–5k L/d, 4t corn' },
      { key: 'saving', label: 'Energy & Spoilage Δ', type: 'text', placeholder: '-62% fuel, -92% afla.' },
      { key: 'gap', label: 'Integration Issue', type: 'text', placeholder: 'Load matching / soot' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Biogas Thermal CHP & Solar Hybrids)',
      title: 'Plant / Estate, Dairy/Grain Capacity, Energy Self-Reliance % & Coupling',
      addLabel: 'Add Thermal Node',
      columns: [
        { key: 'thId', label: 'Dairy / Dryer Hub', type: 'text', placeholder: 'CHP-01', mono: true },
        { key: 'capU', label: 'Milk / Grain Output (L or kg/d)', type: 'number', placeholder: '2400', step: '100', min: '50' },
        { key: 'copE', label: 'System Efficiency / COP (%)', type: 'number', placeholder: '78', step: '2', min: '20', max: '100' },
        { key: 'selfPct', label: 'Solar–Biogas Self-Power %', type: 'number', placeholder: '99', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Thermal-Electric Mode', type: 'select', options: ['Biogas Absorption Milk Cooling Hubs', 'Exhaust Heat Exchanger Pasteurizers', 'Biogas Mycotoxin Corn & Forage Dryers', '100% Solar-Biogas Estates & Greenhouse CO2'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Spoilage Cut, Mycotoxins & Diesel Saved)',
      title: 'Grid/Sun-Dry Loss %, Biogas-Thermal Loss %, Fuel Saved % & Net Payback (yr)',
      addLabel: 'Add Plant Audit',
      columns: [
        { key: 'paId', label: 'Season / Hub', type: 'text', placeholder: 'WET-02', mono: true },
        { key: 'baseVal', label: 'Grid-Outage / Mold Loss (%)', type: 'number', placeholder: '26', step: '1', min: '1' },
        { key: 'endVal', label: 'Biogas CHP Loss (%)', type: 'number', placeholder: '1.8', step: '0.2', min: '0' },
        { key: 'fulCut', label: 'Boiler / Diesel Saved (%)', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
        { key: 'payYr', label: 'Retrofit Payback (yr)', type: 'number', placeholder: '2.9', step: '0.2', min: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capU', label: 'Off-Grid Milk & Grain Capacity', unit: ' u/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'selfPct', label: 'Mean Clean Energy Independence', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Milk Spoilage & Aflatoxin Drop Δ' },
      { kind: 'avg', source: 'downstream', key: 'fulCut', label: 'Mean Fossil Fuel Displacement', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative Creamery & Feed-Mill Engineers', roleResponsibility: 'Routing biogas generator exhaust smoothly through stainless pasteurizer & dryer coils', coordinationCadence: 'Monthly' },
      { organization: 'Rural Health Clinics & Schools', roleResponsibility: 'Receiving portable compressed biogas cylinders cleanly for off-grid sterilizing & kitchens', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Food-Safety & Mycotoxin Testers', roleResponsibility: 'Checking 4°C cold-tank curves, pasteurizer temps, and <10 ppb aflatoxin silage/corn', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Scrub Exhaust Before Greenhouse CO2 Enrichment', description: 'Strip CO, NOx, and residual H2S thoroughly before piping flue CO2 onto vegetable crops.' },
      { label: 'Protect Creamery Milk From Exhaust Leaks', description: 'Use double-wall food-grade heat exchangers between genset exhaust and pasteurizers.' },
      { label: 'Keep Portable School Cylinders Safety-Certified', description: 'Hydro-test lightweight cylinders and fit brass relief valves before clinic delivery.' },
      { label: 'Capture Monsoon Harvests Before Mold Strikes', description: 'Prioritize co-op member wet maize loads in biogas batch dryers during heavy rains.' },
    ],
  },
  biogas_safety_finance_policy_blueprint: {
    hypothesisLabel: 'Carbon-Credit Biomethane Methodology, Biogas Safety & Odorization Standards, Centralized vs. Decentralized GHG Cost, Disaster-Resilient Geotextile Bags, Blended-Finance Biogas CapEx, Feed-In Tariffs & Renewable Gas Mandates, Operator Certification, Open CAD Upgrading Blueprints, Explosion Risk Mapping, Optical Gas Imaging (OGI) Methane Audits & Master Village Biogas Utility Blueprint Hypothesis',
    sampleALabel: 'Flame Arrestor & OGI Leak Audit / Geotextile Seismic Bag / Blended CapEx / Gas Feed-In Tariff / Master Village Utility',
    sampleBLabel: 'Fugitive CH4 Leaks <0.8%, Safety Incidents 0, Abatement Cost -$14/tCO2e & Master Blueprint Open',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Energy Policy / Process Saf.' },
      { key: 'instrument', label: 'Safety / Policy / CAD', type: 'text', placeholder: 'OGI leak / Blended / FiT / Geotextile' },
      { key: 'coverage', label: 'Audit Scope', type: 'text', placeholder: '25 plants / national tariff' },
      { key: 'result', label: 'Safety & Cost Δ', type: 'text', placeholder: '<0.8% slip, -$14/tCO2e' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Upfront CapEx / O&M drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Blended Finance, OGI Audits & Operator Labs)',
      title: 'Utility / Region, Audited Plants, Fugitive Leak %, Certified Techs & Focus',
      addLabel: 'Add Safety & Policy Hub',
      columns: [
        { key: 'spId', label: 'Program / Audit', type: 'text', placeholder: 'OGI-01', mono: true },
        { key: 'pltN', label: 'Plants / Villages (#)', type: 'number', placeholder: '32', min: '1' },
        { key: 'slpPct', label: 'Measured Methane Slip %', type: 'number', placeholder: '0.7', step: '0.1', min: '0', max: '25' },
        { key: 'tchN', label: 'Certified Operators (#)', type: 'number', placeholder: '64', min: '1' },
        { key: 'kind', label: 'Utility Pillar', type: 'select', options: ['OGI Methane Leak & Explosion Risk Audits', 'Flame Arrestors, Odorization & Seismic Bags', 'Blended Finance & Gas Feed-In Tariffs', 'Open CAD Upgrading & Master Utility Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Abatement Cost & CapEx Hurdle Reduction)',
      title: 'Commercial CapEx Rate/Slip, Blended/Open-CAD Rate, Safety Pass % & SROI',
      addLabel: 'Add Utility Economics',
      columns: [
        { key: 'ueId', label: 'Wave / Grid', type: 'text', placeholder: 'FIN-Y2', mono: true },
        { key: 'baseVal', label: 'Commercial Debt / Unaudited Leak', type: 'number', placeholder: '14.5', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Blended Concessional / Audited', type: 'number', placeholder: '4.2', step: '0.5', min: '0' },
        { key: 'safPct', label: 'Safety Compliance Pass %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'sroiX', label: 'Clean-Energy SROI (×)', type: 'number', placeholder: '4.8', step: '0.2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'pltN', label: 'Village Energy Plants Audited', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'slpPct', label: 'Mean Fugitive Methane Slip', unit: '%', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'CapEx Finance & Leak Burden Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Safety & Arrestor Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Certified Village Biogas Plant Operators', roleResponsibility: 'Executing weekly water-trap, flame-arrestor, mercaptan odorization, and seal checks', coordinationCadence: 'Weekly' },
      { organization: 'Optical Gas Imaging (OGI) & Safety Inspectors', roleResponsibility: 'Conducting infrared camera leak sweeps and explosion-zone mapping across dense grids', coordinationCadence: 'Quarterly' },
      { organization: 'Green Energy Banks & Tariff Regulators', roleResponsibility: 'Structuring first-loss blended CapEx loans and fair rural biomethane feed-in tariffs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Odorize Scrubbed Pure Biomethane Always', description: 'Add safe sulfur-free odorants whenever upgrading removes natural H2S smell.' },
      { label: 'Verify Zero Methane Slip Before Issuing Credits', description: 'Require annual OGI infrared leak checks so climate credits never mask leaky domes.' },
      { label: 'Certify Rural Youth as Paid Biogas Mechanics', description: 'Prevent orphan digester shutdowns by funding local operator apprenticeships.' },
      { label: 'Release Modular Upgrading CAD Openly', description: 'Publish full engineering drawings and safety checklists under CERN-OHL.' },
    ],
  },
};

export function buildCluster66Config(spec: Cluster66ConfigSpec): ProjectInstrumentConfig {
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
