import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster79Archetype =
  | 'digital_census_gps_satellite_nomadic_backyard'
  | 'interoperability_ml_cleaning_ontology_open_api'
  | 'predictive_dashboards_inflation_feed_drought_ipcc'
  | 'privacy_trusts_blockchain_cyber_open_licensing'
  | 'statistician_capacity_open_r_python_policy_blueprint';

export interface Cluster79ConfigSpec {
  slug: string;
  archetype: Cluster79Archetype;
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

const ARCHETYPES: Record<Cluster79Archetype, Tpl> = {
  digital_census_gps_satellite_nomadic_backyard: {
    hypothesisLabel: 'Mobile GPS & Biometric National Cattle Censuses, Satellite Herd & Pasture Estimation, Continuous Digital Panels vs. Decadal Censuses, Nomadic Pastoralist Sampling Stats, Student Citizen-Science Field Audits, Offline GPS Geofenced Photo Surveys, Inclusive Backyard/Informal Herd Counting & 10,000-Farm Decade Longitudinal Cohorts Hypothesis',
    sampleALabel: 'Mobile GPS+Biometric Census / Satellite Herd & Pasture / Continuous Digital Panel / Nomadic Sampling / Backyard Inclusive Count',
    sampleBLabel: 'Census Under-Reporting Cut -88%, Cost Per Farm -64%, Nomadic/Backyard Inclusion >=96% & Offline Sync 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Remote Sens. Environ. / Agric. Syst.' },
      { key: 'method', label: 'Census / Sampling Architecture', type: 'text', placeholder: 'GPS biometric / Satellite / Panel / Nomadic' },
      { key: 'scope', label: 'Coverage & Geography', type: 'text', placeholder: 'Backyard / Pastoral / Island / 10k Cohort' },
      { key: 'gain', label: 'Accuracy & Cost Δ', type: 'text', placeholder: 'Under-count -88%, Cost -64%, 96% inc' },
      { key: 'gap', label: 'Enumeration Blindspot', type: 'text', placeholder: 'Missing mobile & 1-cow backyard herds' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (GPS/Biometric Censuses, Satellite Herd Counts & Offline Enumerators)',
      title: 'Province / Cohort, Herds Enumerated, Undercount Cut %, Unit Cost Savings % & Mode',
      addLabel: 'Add Census & Enumeration Architecture',
      columns: [
        { key: 'cnId', label: 'Census / Basin', type: 'text', placeholder: 'CNS-01', mono: true },
        { key: 'hrdN', label: 'Farms & Backyard Herds Enumerated (#)', type: 'number', placeholder: '10000', min: '10' },
        { key: 'incPct', label: 'Nomadic & Backyard Inclusion Rate %', type: 'number', placeholder: '96', step: '1', min: '40', max: '100' },
        { key: 'cstCut', label: 'Cost Cut vs. Decadal Paper Census %', type: 'number', placeholder: '64', step: '2', min: '0', max: '95' },
        { key: 'kind', label: 'Enumeration Methodology', type: 'select', options: ['Mobile GPS Biometric & Offline Photo Sync', 'Satellite Herd & Pasture Under-Reporting Fix', 'Continuous Digital Panels & 10k Long Cohorts', 'Nomadic Sampling, Backyard & Student Audits'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Under-Reporting Closure, Sync Reliability & Lag Cut)',
      title: 'Legacy Undercount / Lag %, Digital Survey Error %, Geofence Audit Match % & Report Lag (days)',
      addLabel: 'Add Census Quality Metric',
      columns: [
        { key: 'cqId', label: 'Region / Round', type: 'text', placeholder: 'REG-26', mono: true },
        { key: 'baseVal', label: 'Legacy Paper Census Undercount %', type: 'number', placeholder: '34', step: '2', min: '1' },
        { key: 'endVal', label: 'GPS + Satellite Verified Error %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'geoOk', label: 'Student & Geofence Audit Match %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
        { key: 'lagD', label: 'Survey-to-Publication Lag (days)', type: 'number', placeholder: '14', step: '2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Herds & Backyard Keepers Enumerated', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'National Cattle Census Undercount Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'incPct', label: 'Mean Nomadic & Backyard Inclusion Rate', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cstCut', label: 'Mean Digital Panel Cost Cut vs. Decadal', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Agricultural Statistics Bureaus', roleResponsibility: 'Replacing bloated 10-year paper counts with agile continuous digital smallholder panels', coordinationCadence: 'Quarterly' },
      { organization: 'Geospatial Satellite & Pastoralist Surveyors', roleResponsibility: 'Calibrating orbital herd/pasture maps with nomadic transect sampling cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Agricultural University Student Enumerators', roleResponsibility: 'Running geofenced photo-verified citizen-science village backyard herd audits', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Count Landless and Single-Cow Backyard Keepers Equally', description: 'Avoid minimum-herd thresholds that make poor women dairy keepers invisible in budgets.' },
      { label: 'Ensure Census Counts Never Double as Unannounced Tax Audits', description: 'Separate statistical privacy strictly from tax enforcement so pastoralists report honestly.' },
      { label: 'Keep Offline Island Enumerator Apps Lightweight and Low-Bandwidth', description: 'Compress photo/GPS sync bundles so rural tablets upload smoothly over 2G links.' },
      { label: 'Protect Nomadic Pastoral Mobility Routes Inside Spatial Statistics', description: 'Aggregate seasonal coordinates rather than exposing vulnerable dry-season camp spots.' },
    ],
  },
  interoperability_ml_cleaning_ontology_open_api: {
    hypothesisLabel: 'Co-Op to National Statistics Interoperability, ML Survey Cleaning & Imputation, Standardized National Dairy KPIs, Open Anonymized Tropical Herd APIs, Geospatial Climate-Soil-Forage-Health Cubes, Standardized Global Tropical Ontology/Metadata, Veterinary Lab Streams in One Health Warehouses, Sub-National QA Scorecards & Gender-Disaggregated Data Gaps Hypothesis',
    sampleALabel: 'Co-Op to Bureau Interop / ML Survey Imputation / Climate-Forage-Health Data Cube / Global Tropical Cattle Ontology / Open Herd API',
    sampleBLabel: 'Data Cleaning Lag -82%, Sub-National QA Score 95%, Open API Adoption ×8 & Gender Disaggregation 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric. / Sci. Data' },
      { key: 'std', label: 'Schema / Pipeline Standard', type: 'text', placeholder: 'SDMX / GeoTIFF Cube / OWL Ontology / REST' },
      { key: 'layer', label: 'Data Streams United', type: 'text', placeholder: 'Co-op + Vet lab + Climate + Gender' },
      { key: 'metric', label: 'Quality & Speed Δ', type: 'text', placeholder: 'Clean lag -82%, QA 95%, Gender 100%' },
      { key: 'gap', label: 'Legacy Bottleneck', type: 'text', placeholder: 'PDF tables & siloed spreadsheets' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Interoperability Pipes, Data Cubes, Ontologies & Vet Lab Warehouses)',
      title: 'Pipeline / API, Records Harmonized, QA Scorecard Pass %, Cleaning Time Cut % & Track',
      addLabel: 'Add Data Pipeline & Standard',
      columns: [
        { key: 'dpId', label: 'Hub / API', type: 'text', placeholder: 'INT-01', mono: true },
        { key: 'recN', label: 'Records Harmonized & Cleaned (k)', type: 'number', placeholder: '850', min: '1' },
        { key: 'qaPct', label: 'Sub-National QA Scorecard Pass %', type: 'number', placeholder: '95', step: '1', min: '50', max: '100' },
        { key: 'clnCut', label: 'ML Automated Survey Cleaning Speedup %', type: 'number', placeholder: '82', step: '2', min: '0', max: '99' },
        { key: 'kind', label: 'Statistical Engineering Pillar', type: 'select', options: ['Co-Op & Vet Lab Interoperability Warehouses', 'ML Survey Cleaning & Gender-Disaggregated Audits', 'Climate-Soil-Forage-Health Geospatial Cubes', 'Global Tropical Cattle Ontologies & Open APIs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Missing-Data Repair, Ontology Match & Gender Visibility)',
      title: 'Raw Missing/PDF Error %, Post-ML Imputed Error %, Gender Data Completeness % & API Uptime %',
      addLabel: 'Add Interoperability Audit',
      columns: [
        { key: 'ioId', label: 'Dataset / Bureau', type: 'text', placeholder: 'API-01', mono: true },
        { key: 'baseVal', label: 'Siloed PDF/Spreadsheet Missing Error %', type: 'number', placeholder: '28', step: '2', min: '1' },
        { key: 'endVal', label: 'Harmonized & Imputed Residual Error %', type: 'number', placeholder: '3', step: '0.5', min: '0' },
        { key: 'gndOk', label: 'Gender-Disaggregated Field Completeness %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'upPct', label: 'Open Anonymized API Availability %', type: 'number', placeholder: '99.5', step: '0.5', min: '80', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'recN', label: 'Livestock Records Harmonized (Thousands)', unit: 'k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Survey Missingness & Format Error Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'qaPct', label: 'Mean Sub-National Report QA Score', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'gndOk', label: 'Mean Gender-Disaggregated Coverage', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op ERP & Ministry Data Engineers', roleResponsibility: 'Deploying automated JSON/SDMX pipes moving co-op weighings into national stats daily', coordinationCadence: 'Monthly' },
      { organization: 'One Health Veterinary Lab Warehouses', roleResponsibility: 'Linking PCR/serology streams cleanly alongside herd census denominators safely', coordinationCadence: 'Monthly' },
      { organization: 'Global Tropical Ontology & Gender Specialists', roleResponsibility: 'Enforcing shared breed/ration metadata dictionaries and women-owner statistical fields', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Mandate Sex-Disaggregated Herd & Labor Counts Across All Surveys', description: 'Stop assuming every household head owns the cows when rural women provide daily dairy care.' },
      { label: 'Audit ML Imputation Models Against Village Reality Quarterly', description: 'Flag synthetic statistical fills explicitly so policymakers never mistake guesses for measurements.' },
      { label: 'Publish Clear Open Ontology Dictionaries Alongside Every Dataset', description: 'Ensure tropical *Bos indicus* breed names and dry-matter units mean the same everywhere.' },
      { label: 'Expose Sub-National Data Quality Scorecards Transparently', description: 'Reward provincial bureaus that report honest messy gaps rather than fabricating smooth lines.' },
    ],
  },
  predictive_dashboards_inflation_feed_drought_ipcc: {
    hypothesisLabel: 'Real-Time National Milk Output/Price Dashboards, Cattle Telemetry Food-Inflation Early Warnings, Spatio-Temporal Herd Demographic Trends, Abattoir Condemnation Epidemic Anomaly Detection, Crowd-Sourced SMS/WhatsApp Market Prices, Predictive Beef/Milk Supply-Demand Balance Sheets, Decadal Genetic/Management Yield Trajectories, Automated IPCC Tier 2/3 GHG Calculators, Rainfall+Density Feed-Deficit Indices, Underserved Cold-Chain Maps, Satellite Drought Mortality Models & Global Tropical vs. Temperate Dairy Benchmarks Hypothesis',
    sampleALabel: 'Real-Time Output & Price Dashboard / Abattoir Epidemic Anomaly Detector / Automated IPCC Tier 2-3 GHG Engine / Feed-Deficit Early Warning / Cold-Chain Gap Map',
    sampleBLabel: 'Outbreak Lead +12 Days, Food-Inflation Warning 6 Wk Ahead, Cold-Chain Blindspots Mapped 100% & IPCC Tier-2/3 Error -68%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Environ. Model. Softw.' },
      { key: 'model', label: 'Predictive / Anomaly Engine', type: 'text', placeholder: 'Inflation EWS / Abattoir anomaly / IPCC T3' },
      { key: 'signal', label: 'Real-Time Input Telemetry', type: 'text', placeholder: 'WhatsApp price / NDVI rain / Condemn logs' },
      { key: 'gain', label: 'Lead Time & Accuracy Δ', type: 'text', placeholder: '+12d epidemic lead, 6wk price warn' },
      { key: 'gap', label: 'Latency Risk', type: 'text', placeholder: 'Stale annual slaughter tallies' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Live Price/Output Dashboards, Anomaly Alerts, IPCC T2/T3 & Gap Maps)',
      title: 'Dashboard / Model, Districts Covered, Early-Warning Lead (days), Forecast Accuracy % & Track',
      addLabel: 'Add Predictive Analytics Engine',
      columns: [
        { key: 'anId', label: 'System / Region', type: 'text', placeholder: 'PRD-01', mono: true },
        { key: 'dstN', label: 'Districts & Markets Monitored (#)', type: 'number', placeholder: '185', min: '1' },
        { key: 'ledD', label: 'Epidemic / Drought / Inflation Lead (days)', type: 'number', placeholder: '24', step: '2', min: '1' },
        { key: 'accPct', label: 'Forecast & Anomaly Detection Accuracy %', type: 'number', placeholder: '91', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Predictive Intelligence Pillar', type: 'select', options: ['Milk Output, WhatsApp Prices & Food-Inflation EWS', 'Abattoir Epidemic Anomalies & Supply-Demand Sheets', 'Automated IPCC Tier 2/3 GHG & Tropical Benchmarks', 'Feed-Deficit Indices, Drought Losses & Cold Maps'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Middleman Price Spread Cut, Tier-1 vs. Tier-3 Error & Cold Targeting)',
      title: 'Opaque Spread / Tier-1 Error %, Predictive/Open Result %, Drought Relief Speedup +% & Shortage Cut %',
      addLabel: 'Add Forecasting & Policy Outcome',
      columns: [
        { key: 'foId', label: 'Metric / Shock', type: 'text', placeholder: 'EWS-26', mono: true },
        { key: 'baseVal', label: 'Baseline Market Spread / GHG Tier-1 Error %', type: 'number', placeholder: '38', step: '2', min: '1' },
        { key: 'endVal', label: 'Open-Telemetry Spread / IPCC Tier-3 Error %', type: 'number', placeholder: '11', step: '1', min: '0' },
        { key: 'drtSpd', label: 'Pre-Emptive Drought & Cold-Hub Response (+%)', type: 'number', placeholder: '65', step: '5', min: '0' },
        { key: 'shtCut', label: 'Seasonal Beef/Milk Shortage Volatility Cut %', type: 'number', placeholder: '54', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'dstN', label: 'Districts & Live Cattle Markets Monitored', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Market Price Spread & GHG Accounting Error Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'ledD', label: 'Mean Early-Warning Lead Time', unit: ' d', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'accPct', label: 'Mean Predictive Model Precision', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Market Price Reporters & Co-Op Clerks', roleResponsibility: 'Texting live farm-gate milk & liveweight cattle quotes weekly via zero-data WhatsApp/SMS', coordinationCadence: 'Weekly' },
      { organization: 'Abattoir Meat Inspectors & Epidemiologists', roleResponsibility: 'Streaming daily liver-fluke/lung condemnation anomalies for automated early outbreak detection', coordinationCadence: 'Daily' },
      { organization: 'National Climate Inventory & Cold-Chain Planners', roleResponsibility: 'Running automated IPCC Tier 2/3 calculators and siting new solar chillers in blindspots', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Publish Live SMS Market Prices Free to Break Trader Information Monopolies', description: 'Ensure remote village sellers see identical live auction-floor quotes as city middlemen.' },
      { label: 'Trigger Early Fodder Aid Ahead of Predicted Drought Mortality Spikes', description: 'Never use satellite drought mortality models passively as post-crisis academic counting.' },
      { label: 'Replace Flawed IPCC Tier-1 Defaults with Real Tropical Ration Inventories', description: 'Stop over-penalizing improved local dairy cattle using inaccurate static emission factors.' },
      { label: 'Keep Global Tropical vs. Temperate Dairy Benchmarks Ecologically Fair', description: 'Compare heat-stressed dual-purpose tropical systems fairly on whole ecosystem efficiency.' },
    ],
  },
  privacy_trusts_blockchain_cyber_open_licensing: {
    hypothesisLabel: 'Privacy-Preserving Open Statistical Aggregation, Anti-Predatory Ethical Co-Op Data-Sharing Rules, Blockchain National Livestock Subsidy Audit Trails, Independent Multi-Stakeholder Supply-Chain Data Trusts, Cross-Border Trade/Disease Harmonization, Creative Commons Open Research Licensing, National Cattle Registry Cybersecurity & Disaster Backups & Public Data Cutting Market Asymmetry Hypothesis',
    sampleALabel: 'Differential-Privacy Open Aggregation / Blockchain Subsidy Audit Trail / Independent Supply Data Trust / Registry Cyber-DR Backup / CC-BY Open Data',
    sampleBLabel: 'Zero Household Re-Identification, Subsidy Leakage Cut -90%, Cyber Recovery <2 hr & Open CC-BY Reuse ×6',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gov. Inf. Q. / Comput. Secur.' },
      { key: 'guard', label: 'Privacy / Audit / Cyber Shield', type: 'text', placeholder: 'K-anon + DP / Subsidy audit / Immutable DR' },
      { key: 'rule', label: 'Governance & License Rule', type: 'text', placeholder: 'Co-op data trust / CC-BY / Cross-border MOU' },
      { key: 'impact', label: 'Security & Fairness Δ', type: 'text', placeholder: '0 re-ID, Leak -90%, DR <2h' },
      { key: 'gap', label: 'Abuse Threat', type: 'text', placeholder: 'Predatory price squeezing / Ransomware' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Privacy Aggregation, Subsidy Trails, Data Trusts & Cyber DR)',
      title: 'Registry / Trust, Datasets Secured, Re-ID Leak Rate %, DR Recovery (hr) & Control',
      addLabel: 'Add Data Security & Trust Control',
      columns: [
        { key: 'scId', label: 'Registry / Trust', type: 'text', placeholder: 'SEC-01', mono: true },
        { key: 'datN', label: 'National Datasets & Subsidies Audited (#)', type: 'number', placeholder: '64', min: '1' },
        { key: 'prvOk', label: 'Privacy & Anti-Predatory Guard Pass %', type: 'number', placeholder: '100', step: '2', min: '50', max: '100' },
        { key: 'drHr', label: 'Registry Cyber-Disaster Recovery (hr)', type: 'number', placeholder: '1.5', step: '0.5', min: '0.5' },
        { key: 'kind', label: 'Trust, Security & Licensing Pillar', type: 'select', options: ['Privacy-Preserving Open Livestock Aggregation', 'Anti-Predatory Co-Op Rules & Data Trusts', 'Blockchain Subsidy Trails & Cross-Border Trade', 'CC-BY Open Licensing & National Registry Cyber DR'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Subsidy Ghost-Claim Cut, Trader Spread Cut & Open Reuse)',
      title: 'Opaque Leakage / Asymmetry %, Protected Outcome %, CC-BY Open Share % & Cross-Border Sync %',
      addLabel: 'Add Governance & Integrity Metric',
      columns: [
        { key: 'trId', label: 'Program / Border', type: 'text', placeholder: 'TRD-26', mono: true },
        { key: 'baseVal', label: 'Pre-Audit Subsidy Leakage / Spread Gap %', type: 'number', placeholder: '29', step: '2', min: '1' },
        { key: 'endVal', label: 'Protected & Open-Audited Residual %', type: 'number', placeholder: '3', step: '1', min: '0' },
        { key: 'ccPct', label: 'Public-Funded Data Under CC-BY Open License %', type: 'number', placeholder: '95', step: '5', min: '0', max: '100' },
        { key: 'xbrOk', label: 'Cross-Border Trade & Disease Harmony %', type: 'number', placeholder: '90', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'datN', label: 'Livestock Registries & Trusts Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Subsidy Leakage & Price Asymmetry Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'drHr', label: 'Mean National Registry Disaster Recovery', unit: ' hr', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'ccPct', label: 'Mean CC-BY Open Public Data Share', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Statistical Privacy & Cryptography Teams', roleResponsibility: 'Enforcing k-anonymity & differential privacy before releasing farm-tier public tables', coordinationCadence: 'Quarterly' },
      { organization: 'Independent Supply-Chain Data Trust Stewards', roleResponsibility: 'Blocking dominant processors from weaponizing village cost data to squeeze milk margins', coordinationCadence: 'Monthly' },
      { organization: 'Ministry Registry Cybersecurity & Backup Leads', roleResponsibility: 'Testing immutable multi-region disaster recovery drills across national cattle ID servers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Strip Farm GPS Coordinates & Names Before Public Data Releases', description: 'Guarantee statistical openness never leaks individual family wealth or grazing locations.' },
      { label: 'Prohibit Buyers from Using Shared Co-Op Data to Squeeze Farm Prices', description: 'Embed anti-predatory pricing clauses inside every multi-stakeholder data-trust charter.' },
      { label: 'Default Taxpayer-Funded Livestock Research Datasets to CC-BY', description: 'Stop public university grants from locking foundational tropical herd datasets behind paywalls.' },
      { label: 'Audit National Subsidy Disbursements Publicly Against Ghost Herds', description: 'Trace every calf/vaccine grant transparently down to verified district totals.' },
    ],
  },
  statistician_capacity_open_r_python_policy_blueprint: {
    hypothesisLabel: 'Accurate Data Attracting Sovereign & Agribusiness Capital, Inter-Ministry (Ag & Trade) Data Governance, Open Data Portals Sparking Agritech Startups, Visual Policymaker Data Storytelling Portals, Livestock Data vs. Rural Poverty Correlation, Interactive Policy Simulation Dashboards, Training Agricultural Statisticians in ML/GIS, Open R & Python Tropical Herd Packages, Automated Quarterly Dairy/Beef Policy Briefs, Philanthropic Co-Financing Open Ag-Data Infra & Master National Livestock Data Infrastructure Blueprint Hypothesis',
    sampleALabel: 'Interactive Policy Sim Dashboard / Open R & Python Tropical Herd Suite / Agricultural Statistician ML-GIS Training / Auto Policy Brief Engine / Master Data Blueprint',
    sampleBLabel: 'Ministry Brief Lag Cut -85%, Statistician ML/GIS Mastery 92%, Local Startup API Reuse ×5 & Capital Flows +38%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Econ. / J. Open Source Softw.' },
      { key: 'tool', label: 'Analytics / Capacity / Policy Engine', type: 'text', placeholder: 'R/Python pkg / Sim portal / Brief generator' },
      { key: 'audience', label: 'Decision-Maker Served', type: 'text', placeholder: 'Ag/Trade ministries / Statisticians / Startups' },
      { key: 'outcome', label: 'Speed & Investment Δ', type: 'text', placeholder: 'Lag -85%, Startups x5, Capital +38%' },
      { key: 'gap', label: 'Capacity Void', type: 'text', placeholder: 'Manual copy-paste Excel silos' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Open R/Python Tools, Policy Simulators, ML/GIS Training & Auto-Briefs)',
      title: 'Bureau / Cohort, Statisticians & Startups Enabled, Brief/Model Speedup %, Open Tools & Focus',
      addLabel: 'Add Statistical Capacity & Policy Tool',
      columns: [
        { key: 'stId', label: 'Ministry / Lab', type: 'text', placeholder: 'CAP-01', mono: true },
        { key: 'usrN', label: 'Statisticians, Analysts & Startups Enabled (#)', type: 'number', placeholder: '340', min: '1' },
        { key: 'spdCut', label: 'Quarterly Policy Brief & Analysis Time Cut %', type: 'number', placeholder: '85', step: '2', min: '0', max: '99' },
        { key: 'sklPct', label: 'Statistician ML, GIS & Open-Code Mastery %', type: 'number', placeholder: '92', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Decision-Support & Capacity Pillar', type: 'select', options: ['Open R & Python Tropical Herd Packages', 'ML/GIS Statistician Upskilling & Philanthropy Infra', 'Inter-Ministry Governance & Auto Quarterly Briefs', 'Interactive Policy Sims, Storytelling & Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Ag-Trade Harmony, Startup Innovation & Poverty-Data Insight)',
      title: 'Siloed Policy Error / Delay, Evidence-Driven Delay, Sovereign/Startup Capital +% & Ministry Adoption %',
      addLabel: 'Add Policy Intelligence Impact',
      columns: [
        { key: 'plId', label: 'Corridor / Quarter', type: 'text', placeholder: 'POL-26', mono: true },
        { key: 'baseVal', label: 'Manual Siloed Import/Policy Decision Lag (days)', type: 'number', placeholder: '90', step: '5', min: '5' },
        { key: 'endVal', label: 'Live Simulator + Auto-Brief Decision Lag (days)', type: 'number', placeholder: '12', step: '2', min: '1' },
        { key: 'capUp', label: 'Sovereign & Local Startup Investment Lift (+%)', type: 'number', placeholder: '38', step: '2', min: '0' },
        { key: 'minOk', label: 'Joint Ag & Trade Ministry Dashboard Use %', type: 'number', placeholder: '94', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'usrN', label: 'Statisticians & Agritech Builders Enabled', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Livestock Policy Decision Lag Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'spdCut', label: 'Mean Automated Brief & Reporting Speedup', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'capUp', label: 'Mean Capital & Startup Leverage Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Joint Agriculture & Trade Data Taskforces', roleResponsibility: 'Aligning domestic dairy/beef census estimates smoothly with import-quota policy triggers', coordinationCadence: 'Monthly' },
      { organization: 'Open R / Python Livestock Package Maintainers', roleResponsibility: 'Publishing clean CRAN/PyPI tropical herd-dynamics, feed-gap, & SROI packages under MIT', coordinationCadence: 'Quarterly' },
      { organization: 'Philanthropic Open Ag-Data Coalitions', roleResponsibility: 'Co-financing enduring public-interest dashboards, training fellowships, & rural APIs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Explain Uncertainty Bands Plainly in Policymaker Simulators', description: 'Show confidence intervals visibly so ministers grasp sampling bounds honestly.' },
      { label: 'Design Visual Data Storytelling Around Smallholder Poverty Reduction', description: 'Measure success in rural household income stability alongside aggregate national tons.' },
      { label: 'Train Domestic Civil-Service Statisticians Rather Than Hiring Foreign Consultants', description: 'Build permanent in-country ML, GIS, & open-code skills inside agriculture ministries.' },
      { label: 'Keep Foundational National Statistics Infrastructure Open and Vendor-Free', description: 'Ensure public cattle portals empower local startups equitably rather than one monopoly.' },
    ],
  },
};

export function buildCluster79Config(spec: Cluster79ConfigSpec): ProjectInstrumentConfig {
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
