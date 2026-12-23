import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster87Archetype =
  | 'archipelagic_maritime_quarantine_ports_movement_permits_nlits'
  | 'penside_diagnostics_portable_pcr_genomic_antigen_banks'
  | 'ring_vaccination_epidemic_models_wildlife_vector_biosecurity'
  | 'participatory_surveillance_indemnity_rumor_community_charters'
  | 'eradication_economics_export_zones_carcass_woah_master_blueprint';

export interface Cluster87ConfigSpec {
  slug: string;
  archetype: Cluster87Archetype;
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

const ARCHETYPES: Record<Cluster87Archetype, Tpl> = {
  archipelagic_maritime_quarantine_ports_movement_permits_nlits: {
    hypothesisLabel: 'Archipelagic Maritime Quarantine Corridors, Digital Highway-Checkpoint Movement Permits, Cross-Border Smuggling Epidemiology, 14-Day Inter-Island Port Quarantine Feedlots, Eid al-Adha Surge Amplification Audits, Festival Pre-Movement Vaccination Mandates, Standardized Truck & Vessel Disinfection Stations, National Livestock Identification & Traceability (NLITS), Dead-Animal Biosecure Pickup & Forged Health-Certificate Enforcement Hypothesis',
    sampleALabel: 'Archipelagic Maritime Quarantine / Digital Movement Permit / 14-Day Port Hold / NLITS Traceability / Truck-Ship Disinfection',
    sampleBLabel: 'Island Incursion Risk -93%, Contact-Trace Speed <4h, Festival Surge Spike -84% & Zero Illegal Dumping',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Prev. Vet. Med. / Transbound. Emerg. Dis.' },
      { key: 'ctrl', label: 'Border / Maritime Quarantine Gate', type: 'text', placeholder: 'Maritime corridor / Port lot / NLITS / Check' },
      { key: 'path', label: 'Transboundary Pathogen & Vector', type: 'text', placeholder: 'FMD / LSD / Truck-vessel / Smuggling' },
      { key: 'gain', label: 'Containment & Trace Δ', type: 'text', placeholder: 'Incursion -93%, Trace <4h, Forgery -96%' },
      { key: 'gap', label: 'Quarantine Vulnerability', type: 'text', placeholder: 'Nighttime wooden-boat smuggling & fake PDFs' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Maritime Corridors, 14-Day Port Lots, NLITS Traceability & Disinfection)',
      title: 'Port / Corridor ID, Cattle Screened (#/yr), Trace Speed (Hrs), Smuggle/Wash Compliance % & Track',
      addLabel: 'Add Quarantine Corridor & Gate',
      columns: [
        { key: 'qrId', label: 'Port / Corridor ID', type: 'text', placeholder: 'QRT-M01', mono: true },
        { key: 'hdN', label: 'Inter-Island / Trade Cattle Screened (#/yr)', type: 'number', placeholder: '18500', min: '50' },
        { key: 'trcH', label: 'NLITS Contact-Trace Back Latency (Hrs)', type: 'number', placeholder: '3.5', step: '0.5', min: '0.5' },
        { key: 'cmpPct', label: 'Truck/Vessel Wash & Cert Verification %', type: 'number', placeholder: '97', step: '1', min: '20', max: '100' },
        { key: 'kind', label: 'Movement & Border Biosecurity Track', type: 'select', options: ['Maritime Quarantine & 14-Day Port Holding Lots', 'Digital Movement Permits, NLITS & Anti-Forgery', 'Truck/Vessel Disinfection & Dead-Animal Collection', 'Festival (Eid al-Adha) Surge Rules & Smuggling Fix'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Island Outbreak Incursion Drop, Festival Spike Control & River Biosecurity)',
      title: 'Unchecked Outbreak Risk %, Post-Quarantine Risk %, Forged Cert Drop % & Free-Zone Integrity %',
      addLabel: 'Add Maritime & Movement Biosecurity Audit',
      columns: [
        { key: 'isId', label: 'Island / Strait ID', type: 'text', placeholder: 'ISL-01', mono: true },
        { key: 'baseVal', label: 'Baseline FMD/LSD Inter-Island Incursion Rate %', type: 'number', placeholder: '42', step: '2', min: '2' },
        { key: 'endVal', label: '14-Day Port & NLITS Residual Incursion Rate %', type: 'number', placeholder: '2.8', step: '0.5', min: '0' },
        { key: 'frgCut', label: 'QR-Verified Certificate Forgery Reduction %', type: 'number', placeholder: '96', step: '1', min: '10', max: '100' },
        { key: 'dmpOk', label: 'Safe Carcass Pickup Eliminating River Dumping %', type: 'number', placeholder: '98', step: '1', min: '30', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Trade Cattle Screened via Quarantine Gates', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Inter-Island Transboundary Disease Incursion Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'trcH', label: 'Mean NLITS Contact-Tracing Speed', unit: ' h', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'frgCut', label: 'Mean Health-Certificate Forgery Reduction', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Archipelagic Agricultural Quarantine & Port Authorities', roleResponsibility: 'Enforcing 14-day biosecure holding feedlots and full vessel deck disinfection', coordinationCadence: 'Weekly' },
      { organization: 'Highway Police, Customs & NLITS Digital Teams', roleResponsibility: 'Scanning QR health permits at checkpoints and blocking untagged night cattle trucks', coordinationCadence: 'Daily' },
      { organization: 'Festival Livestock Traders & Village Slaughter Guilds', roleResponsibility: 'Securing pre-movement 21-day vaccination cleanly ahead of Qurban surge demand', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Guarantee Shade, Clean Water & Fresh Fodder Inside 14-Day Port Quarantine Pens', description: 'Quarantine holding feedlots must protect animal welfare cleanly rather than starve transit herds.' },
      { label: 'Criminalize Forged Veterinary Certificates Without Harassing Small Honest Drovers', description: 'Offer rapid free mobile digital permit verification at every rural livestock market.' },
      { label: 'Provide Free Biosecure Dead-Animal Collection So Poor Farmers Never Dump in Rivers', description: 'Never fine desperate villagers without giving zero-cost municipal carcass pickup.' },
      { label: 'Keep Maritime Quarantine Lanes Open for Humane Legal Trade to Starve Smugglers', description: 'Excessive red tape fuels midnight boats; fast, transparent ports defeat smuggling naturally.' },
    ],
  },
  penside_diagnostics_portable_pcr_genomic_antigen_banks: {
    hypothesisLabel: 'Rapid Pen-Side FMD Serotyping Lateral-Flow Tests, Cold-Chain Integrity & Thermostable Vaccines, Genomic Sequencing Viral Lineage Tracking, Cross-Border Drug & Vaccine Registration Harmonization, Outage-Proof Liquid Nitrogen & Vaccine Stockpiles, Tropical Mass-Vaccination Immunity Persistence, Low-Cost Portable District PCR Labs, Regional Strain-Matched Antigen Banks, Post-Outbreak Sentinel Animal Testing & Eco-Friendly Virucidal Disinfectants Hypothesis',
    sampleALabel: 'Pen-Side FMD Serotyping / Thermostable Cold Chain / Portable District PCR / Regional Antigen Bank / Post-Outbreak Sentinels',
    sampleBLabel: 'Serotype ID <15 Min, Vaccine Potency 96%, Herd Immunity >=85% at 6 Mo & Zero Residual Soil Toxicity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vaccine / J. Virol. Methods / Viruses' },
      { key: 'tool', label: 'Diagnostic / Vaccine Cold-Chain Tool', type: 'text', placeholder: 'Lateral-flow / Thermostable / Portable PCR' },
      { key: 'strain', label: 'Serotype / Stability Target', type: 'text', placeholder: 'FMD O-A-Asia1 / LSDV / 37°C 7-day / Potency' },
      { key: 'gain', label: 'Speed & Potency Δ', type: 'text', placeholder: '<15 min ID, Sensitivity 96%, Potency kept' },
      { key: 'gap', label: 'Field Lab Limit', type: 'text', placeholder: 'Cold-chain blackouts & mismatched strains' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pen-Side Lateral Flow, Portable PCR, Thermostable Vaccines & Antigen Banks)',
      title: 'Lab / Bank ID, Doses or Assays (#k), Field Turnaround (Hrs), Potency/Accuracy % & Track',
      addLabel: 'Add Diagnostic & Vaccine Cold-Chain Node',
      columns: [
        { key: 'dxId', label: 'Lab / Bank ID', type: 'text', placeholder: 'DXB-01', mono: true },
        { key: 'qtyK', label: 'Tests Run or Thermostable/Bank Doses (k)', type: 'number', placeholder: '240', min: '1' },
        { key: 'trnH', label: 'Field Result / Antigen Deployment Time (Hrs)', type: 'number', placeholder: '1.5', step: '0.5', min: '0.2' },
        { key: 'accPct', label: 'Diagnostic Sensitivity or Cold-Chain Potency %', type: 'number', placeholder: '96', step: '1', min: '60', max: '100' },
        { key: 'kind', label: 'Diagnostics, Cold Chain & Vaccine Bank Track', type: 'select', options: ['Pen-Side Lateral Flow & Portable District PCR', 'Thermostable Vaccines & Outage-Proof LN2 Banks', 'Genomic Viral Lineage & Regional Antigen Banks', 'Sentinel Re-Opening Tests & Eco Virucides'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Diagnostic Delay Drop, Tropical Herd Immunity Hold & Disinfectant Safety)',
      title: 'Baseline Lab Wait (Days), Pen-Side/District Wait (Days), 6-Mo Seroprotection % & Eco-Safety %',
      addLabel: 'Add Diagnostic & Immunity Persistence Audit',
      columns: [
        { key: 'imId', label: 'District / Border Zone', type: 'text', placeholder: 'LAB-01', mono: true },
        { key: 'baseVal', label: 'Baseline Central-Lab Serotype Confirm Wait (Days)', type: 'number', placeholder: '14', step: '1', min: '1' },
        { key: 'endVal', label: 'Pen-Side & District PCR Confirm Wait (Days)', type: 'number', placeholder: '0.2', step: '0.1', min: '0' },
        { key: 'serOk', label: '6-Month Post-Vax Protective Antibody Titer %', type: 'number', placeholder: '86', step: '2', min: '30', max: '100' },
        { key: 'ecoOk', label: 'Botanical Virucide Soil/Microbe Safe Pass %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'qtyK', label: 'Field Assays & Protected Antigen Doses (k)', unit: 'k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'FMD/LSD Serotype Confirmation Time Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'accPct', label: 'Mean Assay Sensitivity & Cold-Chain Potency', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'serOk', label: 'Mean 6-Month Tropical Herd Immunity Hold', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District Veterinary Diagnostic & Portable PCR Labs', roleResponsibility: 'Deploying isothermal/portable PCR and FMD serotyping strips directly to village clusters', coordinationCadence: 'Monthly' },
      { organization: 'ASEAN / Regional Vaccine Antigen Bank Consortia', roleResponsibility: 'Harmonizing emergency vaccine registration and holding strain-matched stocks with solar LN2 backup', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Co-Op Cold-Chain & Sentinel Monitoring Teams', roleResponsibility: 'Logging vaccine bottle thermal tags and testing sentinel calves cleanly prior to ban lifting', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Match Vaccine Serotypes Strictly via Live Sequencing Before Mass Campaigns', description: 'Deploying mismatched FMD strains wastes farmer trust and leaves herds vulnerable.' },
      { label: 'Replace Harsh Formalin/Glutaraldehyde Flooding With Biodegradable Virucides', description: 'Protect farm workers, soil microbes, and village wells during emergency truck spraying.' },
      { label: 'Share Regional Pathogen Genomic Sequences Rapidly Without Trade Stigma Penalties', description: 'Open global sequence sharing lets neighbors vaccinate early instead of hiding outbreaks.' },
      { label: 'Treat Sentinel Unvaccinated Test Calves Humanely With Instant Pain-Free Vet Care', description: 'Pair sentinel serology protocols with strict veterinary protection and safe isolation.' },
    ],
  },
  ring_vaccination_epidemic_models_wildlife_vector_biosecurity: {
    hypothesisLabel: 'Spatial Ring-Vaccination Buffer Modeling, Wildlife-Livestock Interface Spillover Guards, Vector-Proof LSD Screens & Insecticide Nets, Biosecurity Audits for Live Animal Markets, Open-Access Epidemic Vaccine-Allocation Simulators, Climate-Driven Bluetongue/RVF Vector Shifts, Tick & Hemoparasite Vector Control, Quarantine-Pen & Barn Hygiene Morbidity Drops, Mass Disinfection Ecological Audits & Climate-Anomaly Early Warning Networks Hypothesis',
    sampleALabel: 'Spatial Ring-Vaccination Model / Vector-Proof LSD Quarantine Nets / Live Market Biosecurity Audit / Climate-Disease Early Warning',
    sampleBLabel: 'Outbreak Radius Contained -78%, Vector Bites -91%, Market Amplification -84% & Climate Lead +42 Days',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Epidemics / Vet. Parasitol. / Lancet Planet.' },
      { key: 'epi', label: 'Spatial / Vector / Market Intervention', type: 'text', placeholder: 'Ring vax / Vector net / Live market / Climate AI' },
      { key: 'vector', label: 'Epidemic & Vector Parameter', type: 'text', placeholder: 'Reff / Culicoides / Stomoxys / NDVI-ENSO' },
      { key: 'gain', label: 'Containment & Bite Drop Δ', type: 'text', placeholder: 'Reff <0.6, Bites -91%, Market -84%' },
      { key: 'gap', label: 'Ecological Spread Gap', type: 'text', placeholder: 'Crowded live markets & warming highland vectors' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Ring Vaccination Buffers, Vector-Proof Nets, Market Audits & Climate Warnings)',
      title: 'Zone / Hub ID, Radius/Farms Buffered (#), Bite/Vector Cut %, Lead Time (Days) & Model',
      addLabel: 'Add Spatial Epidemic & Vector Guard',
      columns: [
        { key: 'spId', label: 'Ring / Market ID', type: 'text', placeholder: 'EPI-01', mono: true },
        { key: 'frmN', label: 'Ring-Vaccinated Farms or Live Markets (#)', type: 'number', placeholder: '450', min: '5' },
        { key: 'vecCut', label: 'Stable-Fly / Culicoides / Tick Vector Cut %', type: 'number', placeholder: '91', step: '2', min: '10', max: '100' },
        { key: 'leadD', label: 'Climate-Disease Outbreak Early Lead (Days)', type: 'number', placeholder: '42', step: '3', min: '0' },
        { key: 'kind', label: 'Spatial Epidemiology, Vector & Market Track', type: 'select', options: ['Spatial Ring-Vaccination & Open Epidemic Simulators', 'LSD Vector-Proof Screens, Tick & Wildlife Buffers', 'Live-Animal Market & Quarantine-Pen Biosecurity', 'Climate Vector Shifts & Global Anomaly Early Warnings'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Secondary Spread Radius Cut, Market Amplification Drop & Reff Suppression)',
      title: 'Uncontrolled Outbreak Reff, Post-Buffer Reff, Market Biosecurity % & Endemic Morbidity Cut %',
      addLabel: 'Add Outbreak Containment & Reff Audit',
      columns: [
        { key: 'rfId', label: 'Epidemic Cluster', type: 'text', placeholder: 'CLU-01', mono: true },
        { key: 'baseVal', label: 'Baseline Effective Reproduction Number (Reff ×10)', type: 'number', placeholder: '34', step: '2', min: '5' },
        { key: 'endVal', label: 'Ring-Vax & Market-Lock Post-Buffer (Reff ×10)', type: 'number', placeholder: '6', step: '1', min: '1' },
        { key: 'mktOk', label: 'Live-Market & Barn Quarantine Hygiene Pass %', type: 'number', placeholder: '92', step: '2', min: '20', max: '100' },
        { key: 'mrbCut', label: 'Endemic Calf & Vector Morbidity Drop %', type: 'number', placeholder: '74', step: '2', min: '10', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms & Live Markets Under Spatial Guard', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Epidemic Reproduction Rate (Reff) Suppression Δ' },
      { kind: 'avg', source: 'upstream', key: 'vecCut', label: 'Mean Vector Bite & Tick Burden Reduction', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'mktOk', label: 'Mean Live-Market & Quarantine Hygiene Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Spatial Modeling & Meteorological Teams', roleResponsibility: 'Linking ENSO rain/temperature anomalies directly to RVF/LSD ring-vaccination alerts', coordinationCadence: 'Monthly' },
      { organization: 'Municipal Live-Animal Market & Abattoir Operators', roleResponsibility: 'Enforcing rest-day empty washdowns, species separation, and quarantine perimeter pens', coordinationCadence: 'Weekly' },
      { organization: 'Wildlife-Park Border Communities & Vector Ecologists', roleResponsibility: 'Maintaining clean buffer strips and insecticide-treated pen screens protecting cattle & wild ungulates', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Wild Native Bovids & Forest Ungulates Through Clean Buffer Vaccination', description: 'Immunize domestic border herds thoroughly rather than culling endangered wildlife.' },
      { label: 'Design Open-Access Epidemic Simulators So Rural Vet Chiefs Optimize Scarce Doses', description: 'Avoid central hoarding; prioritize urgent ring corridors transparently with open models.' },
      { label: 'Use Target-Specific Barn Nets Rather Than Broad Aerial Insecticide Fogging', description: 'Keep bees, dung beetles, and aquatic insects safe while blocking LSD biting flies.' },
      { label: 'Audit Disinfection Effluent Runoff Strictly Before Sprays Enter Village Creeks', description: 'Neutralize chlorine/virucide wash basins cleanly rather than poisoning rural fishponds.' },
    ],
  },
  participatory_surveillance_indemnity_rumor_community_charters: {
    hypothesisLabel: 'Participatory Herder Sentinel Surveillance, Fair Outbreak Indemnity Compensation, Mobile Rapid-Containment Vet Units, Farmer Quarantine Compliance Drivers, Community Village Biosecurity Charters (Desa Tangguh Penyakit Ternak), Border Customs & Officer Training Curricula, Social-Media Rumor Monitoring Against Panic, Risk-Based Trade Hub Sampling, Quarantined Community Psychosocial-Financial Recovery & Religious Leader Quarantine Advocacy Hypothesis',
    sampleALabel: 'Participatory Village Sentinels / Fair Outbreak Indemnity / Desa Tangguh Charter / Social Rumor Countering / Religious-Leader Trust',
    sampleBLabel: 'Outbreak Report Lag -84%, Farmer Quarantine Compliance 94%, Panic Market Crash -78% & Recovery Score 92%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Soc. Sci. Med. / Front. Vet. Sci.' },
      { key: 'soc', label: 'Community / Trust / Comms Lever', type: 'text', placeholder: 'Participatory sentinel / Indemnity / Desa charter' },
      { key: 'beh', label: 'Compliance & Reporting Metric', type: 'text', placeholder: 'Report hrs / Trust score / Rumor dispel time' },
      { key: 'gain', label: 'Speed & Compliance Δ', type: 'text', placeholder: 'Report -84%, Comply 94%, Panic -78%' },
      { key: 'gap', label: 'Social Biosecurity Barrier', type: 'text', placeholder: 'Fear of uncompensated culling & TikTok hoaxes' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Village Sentinels, Fair Indemnity, Mobile Units, Rumor Guards & Customs Training)',
      title: 'Village / Unit ID, Sentinels/Officers (#), Report Lead Drop %, Indemnity Fair % & Track',
      addLabel: 'Add Community Biosecurity & Trust Hub',
      columns: [
        { key: 'cmId', label: 'Village / Hub ID', type: 'text', placeholder: 'DTP-01', mono: true },
        { key: 'senN', label: 'Trained Herder Sentinels & Customs Staff (#)', type: 'number', placeholder: '320', min: '10' },
        { key: 'indPct', label: 'Fair Market Indemnity Payout Coverage %', type: 'number', placeholder: '90', step: '5', min: '20', max: '100' },
        { key: 'cmpPct', label: 'Voluntary Village Quarantine Compliance %', type: 'number', placeholder: '94', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Participatory Surveillance & Social Trust Track', type: 'select', options: ['Participatory Sentinels & Desa Tangguh Charters', 'Fair Indemnity & Quarantine Psychosocial Recovery', 'Mobile Rapid-Containment Units & Risk Sampling', 'Social Rumor Counters, Elders & Customs Training'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Outbreak Reporting Delay Cut, Illegal Cattle Hiding Drop & Panic Mitigation)',
      title: 'Baseline Report Delay (Days), Sentinel Delay (Days), Hidden-Outbreak Cut % & Recovery Index %',
      addLabel: 'Add Social Biosecurity & Compliance Audit',
      columns: [
        { key: 'scId', label: 'Regency / Border', type: 'text', placeholder: 'SOC-01', mono: true },
        { key: 'baseVal', label: 'Baseline Silent-Hiding Outbreak Report Delay (Days)', type: 'number', placeholder: '22', step: '2', min: '2' },
        { key: 'endVal', label: 'Indemnity + Sentinel Outbreak Report Delay (Days)', type: 'number', placeholder: '2.5', step: '0.5', min: '0' },
        { key: 'pncCut', label: 'Rumor-Induced Beef/Milk Market Crash Cut %', type: 'number', placeholder: '78', step: '2', min: '10', max: '100' },
        { key: 'recOk', label: 'Quarantined Family Livelihood Recovery Score %', type: 'number', placeholder: '92', step: '2', min: '30', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'senN', label: 'Herder Sentinels & Border Officers Mobilized', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Village Outbreak Reporting Delay Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Community Quarantine Compliance', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'recOk', label: 'Mean Quarantined Household Recovery Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Desa Tangguh Penyakit Ternak Village Committees', roleResponsibility: 'Operating community entry footbaths, flagging fever early, and welcoming mobile vet vans', coordinationCadence: 'Weekly' },
      { organization: 'Local Religious, Traditional & Women’s Leaders', roleResponsibility: 'Disseminating calm science-backed quarantine sermons and countering panic hoaxes', coordinationCadence: 'Monthly' },
      { organization: 'Border Customs & Risk-Based Surveillance Trainers', roleResponsibility: 'Drilling inspectors on humane inspection and targeted sampling at high-traffic trade hubs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Immediate Fair Market Indemnity Before Expecting Farmer Reporting', description: 'Uncompensated culling threats drive sick cattle straight onto night smuggling trucks.' },
      { label: 'Support Quarantined Families With Emergency Food, Feed & Counseling Aid', description: 'Lockdowns impose severe mental and economic strain on innocent caretakers.' },
      { label: 'Correct Social-Media Outbreak Rumors With Empathetic Local-Language Facts', description: 'Clarify transparently that FMD/LSD do not infect pasteurized milk or properly cooked beef.' },
      { label: 'Empower Herders as Respected Disease-Detecting Partners, Not Blamed Suspects', description: 'Community ownership stops epidemics far faster than top-down police roadblocks alone.' },
    ],
  },
  eradication_economics_export_zones_carcass_woah_master_blueprint: {
    hypothesisLabel: 'Eradication vs. Endemic Control Cost-Benefit, Regional Cross-Border Telemetry Taskforces, Emergency Culling & Groundwater-Safe Carcass Rendering SOPs, Movement-Ban Processed-Meat Alternatives, Private Feedlot Buffer-Zone Vaccine Co-Financing, High-Value Disease-Free Export Zone Economics, International WOAH/FAO Aid Mechanisms, Cattle-Human Zoonotic Pandemic Preparedness, Catastrophic Epidemic Public-Private Insurance Pools & Master Transboundary Biosecurity Blueprint Hypothesis',
    sampleALabel: 'Eradication Cost-Benefit / Disease-Free Export Zone / Regional Cross-Border Taskforce / Catastrophic Epidemic Pool / Master Biosecurity Blueprint',
    sampleBLabel: 'Eradication BCR 5.4:1, Export Beef Premium +42%, Cross-Border Alert <12h & Aquifer-Safe Rendering 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Rev. Sci. Tech. WOAH / Food Secur.' },
      { key: 'pol', label: 'Macro Biosecurity / Export / Aid Lever', type: 'text', placeholder: 'Eradication BCR / Free zone / WOAH / Pool' },
      { key: 'metric', label: 'Macroeconomic & Zoonotic Metric', type: 'text', placeholder: 'BCR / Export $/kg / Alert hrs / Pool size' },
      { key: 'gain', label: 'Macro Benefit & Safety Δ', type: 'text', placeholder: 'BCR 5.4:1, Export +42%, Alert <12h' },
      { key: 'gap', label: 'Regional Policy Gap', type: 'text', placeholder: 'Unfunded border zones & unsafe burial trenches' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Eradication BCR, Export Free Zones, Cross-Border Taskforces & Insurance Pools)',
      title: 'Zone / Pact ID, Protected Herd (k head), Eradication BCR (x:1), Export Value + % & Track',
      addLabel: 'Add Regional Biosecurity & Export Compact',
      columns: [
        { key: 'mpId', label: 'Compact / Zone ID', type: 'text', placeholder: 'WOAH-01', mono: true },
        { key: 'hrdK', label: 'Regional Cattle Herd Protected (k head)', type: 'number', placeholder: '850', min: '10' },
        { key: 'bcrX', label: 'Eradication vs. Endemic Net BCR (x:1)', type: 'number', placeholder: '5.4', step: '0.2', min: '0.5' },
        { key: 'expPct', label: 'Disease-Free Zone Beef Export Value Gain %', type: 'number', placeholder: '42', step: '2', min: '0', max: '150' },
        { key: 'kind', label: 'Macro Biosecurity, Trade & Preparedness Track', type: 'select', options: ['Eradication Economics & Disease-Free Export Zones', 'Cross-Border Taskforces & WOAH/FAO Rapid Aid', 'Feedlot Buffer Vaccines, Meat Alts & Catastrophe Pool', 'Safe Rendering, Zoonotic Guard & Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Macro Epidemic Loss Cut, Cross-Border Alert Speed & Groundwater Safety)',
      title: 'Uncontrolled Epidemic Loss % GDP, Post-Blueprint Loss %, Border Sync % & Safe Carcass %',
      addLabel: 'Add Macro Biosecurity & Rendering Audit',
      columns: [
        { key: 'mcId', label: 'Corridor / Basin', type: 'text', placeholder: 'REG-B01', mono: true },
        { key: 'baseVal', label: 'Baseline Unchecked Outbreak Meat/Milk Loss %', type: 'number', placeholder: '36', step: '2', min: '5' },
        { key: 'endVal', label: 'Taskforce + Vaccination + Pool Net Loss %', type: 'number', placeholder: '3.5', step: '0.5', min: '0' },
        { key: 'sncOk', label: 'Cross-Border Veterinary Telemetry Sync %', type: 'number', placeholder: '95', step: '1', min: '30', max: '100' },
        { key: 'crkOk', label: 'Lined Rendering / Deep Burial Groundwater Pass %', type: 'number', placeholder: '100', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdK', label: 'Regional Cattle Protected Under Compacts (k)', unit: 'k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Catastrophic Epidemic Protein & Income Loss Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'bcrX', label: 'Mean Eradication vs. Endemic Benefit-Cost Ratio', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'crkOk', label: 'Mean Groundwater-Safe Carcass Disposal Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Cross-Border Veterinary & WOAH/FAO Teams', roleResponsibility: 'Sharing live transboundary outbreak telemetry and mobilizing emergency antigen reserves', coordinationCadence: 'Monthly' },
      { organization: 'Commercial Feedlot Consortia & Catastrophe Re-Insurers', roleResponsibility: 'Co-financing smallholder border buffer vaccination and public-private epidemic risk pools', coordinationCadence: 'Quarterly' },
      { organization: 'Environmental Hydrology & One Health Pandemic Units', roleResponsibility: 'Certifying lined thermal carcass rendering and monitoring dense cattle-human zoonotic interfaces', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Reject Mass Slaughter Unless Strictly Necessary & Scientifically Warranted', description: 'Prioritize targeted ring vaccination, safe meat processing, and quarantine over cruel mass culls.' },
      { label: 'Line Emergency Burial or Rendering Sites Imperviously Above Water Tables', description: 'Never pollute rural village drinking wells during emergency carcass disposal.' },
      { label: 'Ensure Export Disease-Free Zone Premiums Trickle Fairly to Small Breeders', description: 'Prevent large corporate feedlots from monopolizing export premiums over buffer-zone villages.' },
      { label: 'Treat Neighboring Countries as Shared Biosecurity Allies, Never Trade Scapegoats', description: 'Cross-border pathogens require joint vaccination aid rather than punitive border walls.' },
    ],
  },
};

export function buildCluster87Config(spec: Cluster87ConfigSpec): ProjectInstrumentConfig {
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
