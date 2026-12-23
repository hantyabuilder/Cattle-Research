import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster64Archetype =
  | 'open_repos_translation_preprints_graylit'
  | 'citizen_science_apps_disease_carbon'
  | 'open_hardware_cad_erp_farm_in_box'
  | 'par_grants_peer_video_radio_tele_vet'
  | 'ip_commons_sdg_dashboards_manifesto';

export interface Cluster64ConfigSpec {
  slug: string;
  archetype: Cluster64Archetype;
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

const ARCHETYPES: Record<Cluster64Archetype, Tpl> = {
  open_repos_translation_preprints_graylit: {
    hypothesisLabel: 'Global Open Repositories, Farmer–Vet Wikis, AI Village Translators, Open Preprints, University FAIR Barriers, Offline School Tablets, Policy Briefs, Gray-Literature OCR & Perpetual DPG Hypothesis',
    sampleALabel: 'Open Repo / Co-Authored Wiki / AI Dialect Translator / Open Preprint / FAIR Data / Offline School Tablets / Gray-Lit OCR / DPG',
    sampleBLabel: 'Documents/Studies 100% Open, Translation BLEU >48, Publication Lag -11 mo & Zero-Data School Reach',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Res. Policy / PLoS One' },
      { key: 'platform', label: 'Open Knowledge Tech', type: 'text', placeholder: 'Wiki / Preprint / Kiwix / AI' },
      { key: 'corpus', label: 'Corpus Scope', type: 'text', placeholder: '10k–25k docs, 15 langs' },
      { key: 'speed', label: 'Access / Lag Δ', type: 'text', placeholder: '-11 mo lag, +74% FAIR' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Paywalls / jargon' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Open Archives, Translations & Offline Bundles)',
      title: 'Archive / Bundle, Docs & Languages Released, Open Access % & Track',
      addLabel: 'Add Knowledge Asset',
      columns: [
        { key: 'oaId', label: 'Repo / Archive', type: 'text', placeholder: 'REP-01', mono: true },
        { key: 'docK', label: 'Docs / Items (k)', type: 'number', placeholder: '12.5', step: '0.5', min: '0.1' },
        { key: 'lngN', label: 'Languages Covered (#)', type: 'number', placeholder: '12', min: '1' },
        { key: 'opnPct', label: 'CC-BY / FAIR Pass %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Digital Public Good', type: 'select', options: ['Global Open Repository & Gray-Lit OCR', 'AI Village Translation & Open Preprints', 'Farmer-Vet Wikis & Policy Briefs', 'Offline School Tablets / Perpetual DPG'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Access Delay, Comprehension & Reuse)',
      title: 'Paywall Delay (mo), Open Release (mo), Village Quiz/Quality % & Downloads',
      addLabel: 'Add Impact Metric',
      columns: [
        { key: 'imId', label: 'Cohort / Year', type: 'text', placeholder: 'OPN-Y2', mono: true },
        { key: 'baseVal', label: 'Paywall / Print Lag (mo)', type: 'number', placeholder: '14', step: '1', min: '1' },
        { key: 'endVal', label: 'Open Commons Lag (mo)', type: 'number', placeholder: '0.5', step: '0.5', min: '0' },
        { key: 'qltPct', label: 'Verify / Quiz Gain %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'dlK', label: 'Field Downloads (k)', type: 'number', placeholder: '145', step: '10', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'docK', label: 'Open Knowledge Assets', unit: ' k', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'opnPct', label: 'Mean CC-BY & FAIR Rate', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Knowledge Access Delay Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'dlK', label: 'Field Practitioners Reached', unit: ' k', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Science Librarians & Translators', roleResponsibility: 'Running OCR gray-literature rescues and AI-assisted dialect science digests cleanly', coordinationCadence: 'Monthly' },
      { organization: 'University & NGO FAIR Data Stewards', roleResponsibility: 'Converting siloed trial spreadsheets and theses into perpetual CC-BY public goods', coordinationCadence: 'Quarterly' },
      { organization: 'Rural School & Co-Op Tech Teams', roleResponsibility: 'Pre-loading offline Kiwix agricultural bundles onto zero-internet village tablets', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Keep All Public-Grant Science Open', description: 'Require immediate CC-BY preprint and dataset release on foundation research.' },
      { label: 'Translate Out of Academic Jargon', description: 'Pair every scientific paper with plain local audio and visual field summaries.' },
      { label: 'Respect Community Authorship on Wikis', description: 'Credit practical village farmer innovations cleanly alongside credentialed vets.' },
      { label: 'Steward Digital Goods Beyond Single Grants', description: 'Mirror code, CAD, and repositories within multi-institution DPG foundations.' },
    ],
  },
  citizen_science_apps_disease_carbon: {
    hypothesisLabel: 'Farmer Climate & Health Apps, Rancher Soil & Dung-Beetle Protocols, Citizen Outbreak Alerts, Open By-Product GIS Atlases, Global Heat-Stress Mapping & Interoperable Climate-Registry Data Hypothesis',
    sampleALabel: 'Citizen Health App / Soil-Beetle Protocol / Crowd Outbreak Alerts / Open GIS Feed Atlas / Global THI Pins / JSON-LD Climate MRV',
    sampleBLabel: 'Citizen Accuracy >=91%, Outbreak Lead -14 d, Soil Correlation r=0.88 & MRV Cost Cut 70%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Citizen Sci. / Remote Sens.' },
      { key: 'protocol', label: 'Citizen Protocol', type: 'text', placeholder: 'Outbreak / Soil / GIS / MRV' },
      { key: 'crowd', label: 'Participant Base', type: 'text', placeholder: '1,200–15,000 keepers' },
      { key: 'fidelity', label: 'Scientific Validity', type: 'text', placeholder: '91% acc, r=0.88 soil' },
      { key: 'gap', label: 'Challenge', type: 'text', placeholder: 'Drop-off / data privacy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Citizen-Science Networks & Open GIS)',
      title: 'Campaign / App, Active Farmers, Validation r/Accuracy % & Domain',
      addLabel: 'Add Citizen Network',
      columns: [
        { key: 'csId', label: 'Campaign / Region', type: 'text', placeholder: 'CIT-01', mono: true },
        { key: 'frmN', label: 'Citizen Keepers (#)', type: 'number', placeholder: '1200', min: '1' },
        { key: 'obsK', label: 'Verified Logs (k)', type: 'number', placeholder: '28', step: '2', min: '0.5' },
        { key: 'accPct', label: 'Lab Match / Acc. %', type: 'number', placeholder: '91', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Citizen Track', type: 'select', options: ['Farmer Climate, Heat & Herd Health Apps', 'Rancher Soil-Carbon & Dung-Beetle Kits', 'Citizen Outbreak Alert Networks', 'Open Feed GIS & JSON-LD Carbon MRV'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Early Warning & MRV Efficiency)',
      title: 'Lab/Survey Cost or Delay, Citizen Model Rate, Active Retention % & MRV Cut',
      addLabel: 'Add Validation Audit',
      columns: [
        { key: 'vaId', label: 'Quarter / Survey', type: 'text', placeholder: 'VAL-Q3', mono: true },
        { key: 'baseVal', label: 'Conventional Cost/Wait', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: 'Citizen-Science Rate', type: 'number', placeholder: '26', step: '1', min: '0' },
        { key: 'retPct', label: '12-Mo Keeper Retain %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'mrvCut', label: 'MRV / Outbreak Lead (d or %)', type: 'number', placeholder: '70', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Citizen-Scientist Keepers', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'obsK', label: 'Verified Field Observations', unit: ' k', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Survey Cost & Delay Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'accPct', label: 'Mean Validation Accuracy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Citizen-Scientist Pastoralist & Dairy Keepers', roleResponsibility: 'Logging rainfall, THI heat pins, dung-beetle burial, and early outbreak blisters', coordinationCadence: 'Weekly' },
      { organization: 'Open Geospatial & JSON-LD Developers', roleResponsibility: 'Connecting offline phone schemas smoothly into by-product GIS & carbon registries', coordinationCadence: 'Monthly' },
      { organization: 'District Veterinary & Soil Laboratories', roleResponsibility: 'Validating crowd blister photos within 24 hr and calibrating 5-min soil shovel scores', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Return Actionable Alerts Back to Contributors', description: 'Ensure farmers logging data immediately receive custom weather and disease advice.' },
      { label: 'Protect Farm Coordinates Against Misuse', description: 'Fuzz GPS pins publicly while sharing exact outbreak coordinates only with vets.' },
      { label: 'Use Interoperable JSON-LD Open Schemas', description: 'Prevent vendor silos so village app data links cleanly with any registry.' },
      { label: 'Credit Citizen Keepers in Published Atlases', description: 'Acknowledge participating cooperatives fairly across every dataset release.' },
    ],
  },
  open_hardware_cad_erp_farm_in_box: {
    hypothesisLabel: 'Open-Source Hardware Mfg, Modular Farm-in-a-Box Playbooks, Frugal Engineering Hackathons, 3D-Printable CAD Parts, Financial Herd Templates, Co-Op Open-Source ERP, University Capstones & Open Ration Software Hypothesis',
    sampleALabel: 'CERN-OHL Agritech / Farm-in-a-Box / Hackathon Protos / 3D CAD Parts / Finance Model / Co-Op Open ERP / University Capstones / Open Ration App',
    sampleBLabel: 'Import Price & Setup Cut 55–60%, Co-Op ERP Fee $0, Spare-Part Fix <4 hr & Feed Cost -18%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., HardwareX / Comput. Electron.' },
      { key: 'artifact', label: 'Open Tool / Kit', type: 'text', placeholder: 'CAD / ERP / Playbook / Ration' },
      { key: 'license', label: 'License / Stack', type: 'text', placeholder: 'CERN-OHL / AGPL / CC-BY' },
      { key: 'savings', label: 'Cost / Speed Δ', type: 'text', placeholder: '-55% price, $0 ERP, <4h fix' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Local QA / maintenance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Open CAD, ERP & Playbook Deployments)',
      title: 'Project / Hub, Shops/Co-Ops Adopting, Cost/Time Savings % & Tool Track',
      addLabel: 'Add Open Tool Rollout',
      columns: [
        { key: 'ohId', label: 'Tool / FabLab', type: 'text', placeholder: 'OHW-01', mono: true },
        { key: 'adpN', label: 'Co-Ops / Shops (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'savPct', label: 'Import / SaaS Cost Cut %', type: 'number', placeholder: '62', step: '1', min: '0', max: '100' },
        { key: 'prtN', label: 'CAD / Module Releases (#)', type: 'number', placeholder: '48', min: '1' },
        { key: 'kind', label: 'Open Commons', type: 'select', options: ['Open Hardware & 3D CAD Barn Spares', 'Modular Farm-in-a-Box NGO Playbooks', 'Open-Source Co-Op ERP & Ration Software', 'Frugal Hackathons & Student Capstones'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Repair Speed, Margins & Reliability)',
      title: 'Imported Tool/SaaS Cost, Open Build Cost, Production Uptime % & Feed/Milk Gain',
      addLabel: 'Add Deployment Audit',
      columns: [
        { key: 'daId', label: 'Co-Op / Build', type: 'text', placeholder: 'BLD-05', mono: true },
        { key: 'baseVal', label: 'Proprietary Cost ($/unit)', type: 'number', placeholder: '480', step: '20', min: '1' },
        { key: 'endVal', label: 'Local Open Build ($/unit)', type: 'number', placeholder: '145', step: '10', min: '0' },
        { key: 'upPct', label: 'Audit / Reliability %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'mlkAdd', label: 'Setup Speed / Margin (+%)', type: 'number', placeholder: '42', step: '2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'adpN', label: 'Co-Ops & Workshops Building', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'prtN', label: 'Open CAD & Software Modules', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Equipment & Software Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'upPct', label: 'Mean Field Reliability', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Provincial Metalshops & 3D Maker Spaces', roleResponsibility: 'Fabricating CERN-OHL milk chillers, silage blades, and 3D-printed gaskets locally', coordinationCadence: 'Monthly' },
      { organization: 'Open-Source Tech Volunteer Maintainers', roleResponsibility: 'Supporting $0-fee co-op milk accounting ERP and offline ration/sire mobile apps', coordinationCadence: 'Monthly' },
      { organization: 'University Engineering Capstone Labs', roleResponsibility: 'Co-prototyping village-requested chillers, sensors, and Farm-in-a-Box kits cleanly', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'License Hardware & Software Forever Open', description: 'Use CERN-OHL and AGPL/MIT terms so nobody locks out village fabricators.' },
      { label: 'Include Printable Safety & QA Checklists', description: 'Ship pressure-test and food-grade material checks beside every CAD file.' },
      { label: 'Eliminate Recurring SaaS Rent on Poor Co-Ops', description: 'Deliver offline-capable open ERP accounting with SMS farmer receipts.' },
      { label: 'Test Prototypes in Muddy Barns Not Just Labs', description: 'Validate university hackathon builds across real humid smallholder conditions.' },
    ],
  },
  par_grants_peer_video_radio_tele_vet: {
    hypothesisLabel: 'Cross-Continent Peer Video, Participatory PAR Grants, Community Radio & Podcasts, Co-Op Mentorship Buddies, Farmer Micro-Badges, Pictogram Manuals, Living-Lab Field Days, Short-Form Youth Reels, Vet Tele-Mentoring & Cultural Localization Hypothesis',
    sampleALabel: 'Peer Video Loops / Farmer PAR Grants / Radio Podcasts / Buddy Co-Ops / Micro-Badges / Pictograms / Living Labs / Youth Reels / ECHO Vet',
    sampleBLabel: 'Farmer Adoption ×2.3, Startup Fail -68%, Pictogram Comprehension 96% & Clinical Survival Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Syst. / J. Agric. Educ.' },
      { key: 'pedagogy', label: 'Peer Learning Model', type: 'text', placeholder: 'PAR / Radio / Pictogram / ECHO' },
      { key: 'cohort', label: 'Community Reach', type: 'text', placeholder: '30–500 co-ops / schools' },
      { key: 'adoption', label: 'Practice Uptake Δ', type: 'text', placeholder: '2.3× adopt, -68% fail' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Blind copy-paste' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (PAR Cohorts, Media & Tele-Mentoring)',
      title: 'Program / Studio, Villages/Vets Reached, Comprehension/Pass % & Mode',
      addLabel: 'Add Learning Network',
      columns: [
        { key: 'plId', label: 'Lab / Network', type: 'text', placeholder: 'PAR-01', mono: true },
        { key: 'vilN', label: 'Farmers / Para-Vets (#)', type: 'number', placeholder: '480', min: '1' },
        { key: 'cmpPct', label: 'Comprehension / Surv. %', type: 'number', placeholder: '95', step: '0.5', min: '0', max: '100' },
        { key: 'bdgN', label: 'Badges / Pairs / Labs (#)', type: 'number', placeholder: '42', min: '1' },
        { key: 'kind', label: 'Co-Learning Channel', type: 'select', options: ['Farmer-Led PAR Grants & Living Labs', 'Peer Videos, Radio & 60s Youth Reels', 'Universal Pictograms & Localization Rules', 'Co-Op Mentors, Badges & ECHO Tele-Vet'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Startup Durability & Cultural Fit)',
      title: 'Top-Down Fail/Error %, Peer/Adapted Rate %, Income/Adoption Lift & Reach',
      addLabel: 'Add Extension Audit',
      columns: [
        { key: 'exId', label: 'Wave / Region', type: 'text', placeholder: 'EXT-Y2', mono: true },
        { key: 'baseVal', label: 'Top-Down Fail / Error %', type: 'number', placeholder: '46', step: '1', min: '1' },
        { key: 'endVal', label: 'PAR / Adapted Rate %', type: 'number', placeholder: '11', step: '1', min: '0' },
        { key: 'adpUp', label: 'Adoption Gain (+%)', type: 'number', placeholder: '58', step: '2', min: '0' },
        { key: 'ernUp', label: 'Para-Vet / Co-Op Gain (%)', type: 'number', placeholder: '34', step: '2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vilN', label: 'Farmers & Para-Vets Active', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Visual & Clinical Pass', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Startup Fail & Dosage Error Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adpUp', label: 'Mean Peer Practice Uptake', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Farmer-Led PAR & Living-Lab Councils', roleResponsibility: 'Co-designing field trials, testing visual pictograms, and hosting open mud-boot days', coordinationCadence: 'Monthly' },
      { organization: 'Community Radio & Youth Video Studios', roleResponsibility: 'Producing dawn call-in vet clinics and 60s dubbed farmer innovation reels', coordinationCadence: 'Monthly' },
      { organization: 'Global ECHO Tele-Vet Specialists', roleResponsibility: 'Running live weekly WhatsApp/Zoom mentoring rounds with remote island para-vets', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Adapt Every Blueprint to Local Culture', description: 'Customize barn geometry, social customs, and forage mixes instead of blind cloning.' },
      { label: 'Put Experiment Stipends in Farmer Hands', description: 'Pay village co-researchers fairly for hosting PAR trial plots and collecting data.' },
      { label: 'Design Pictograms for Zero-Literacy Access', description: 'Field-test dosing and safety diagrams with non-literate elders until errors drop >80%.' },
      { label: 'Credential Practical Village Mastery', description: 'Award portable micro-badges recognizing skilled self-taught dairy & biogas mechanics.' },
    ],
  },
  ip_commons_sdg_dashboards_manifesto: {
    hypothesisLabel: 'Global Benchmarking Dashboards, Replication Fidelity, Unified Philanthropy KPIs, Indigenous CARE Attribution, Open-Commons ROI, Donor Simulators, Alumni Networks, Open-Book Endowments, Grant Libraries, Knowledge Alliances, Open-Science Summits, Feed-Microbe Anti-Patent Commons, SDG Trackers, Post-Grant Legacy, Systems Philanthropy & Global Manifesto Hypothesis',
    sampleALabel: 'Global Benchmark / Replication Fidelity / Unified KPIs / CARE Attribution / Commons ROI 6.4× / Donor Simulator / Open-Book Endowment / Grant Library / Anti-Patent Microbes / SDG Live / Manifesto',
    sampleBLabel: 'Commons ROI 6.4×, Replication Fidelity 88%, CARE Compliance 100%, Grant Overhead Cut & 3,200 Blueprints Open',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Nat. Sustain.' },
      { key: 'commons', label: 'Governance / Manifesto', type: 'text', placeholder: 'CARE / Fidelity / KPI / DPG' },
      { key: 'scale', label: 'Global Scope', type: 'text', placeholder: '50–500 hubs / 3,200 plans' },
      { key: 'leverage', label: 'Impact / Cost Δ', type: 'text', placeholder: '6.4× ROI, 88% fidelity' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Post-grant drift / enclosure' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Global Alliances, Dashboards & Commons)',
      title: 'Alliance / Registry, Hubs Benchmarked, CARE/Open % & Commons Track',
      addLabel: 'Add Global Commons',
      columns: [
        { key: 'gcId', label: 'Alliance / Summit', type: 'text', placeholder: 'GLB-01', mono: true },
        { key: 'hubN', label: 'Circular Hubs / Grantees (#)', type: 'number', placeholder: '280', min: '1' },
        { key: 'fidPct', label: 'Fidelity / CARE / Open %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'endM', label: 'Endowment / Grants ($M)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'kind', label: 'Global Architecture', type: 'select', options: ['Global SDG Dashboards & Donor Simulators', 'Unified Foundation KPIs & Open Grant Library', 'CARE Indigenous Commons & Microbe Anti-Patent', 'Open-Book Endowments / Legacy / Manifesto'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Consulting Cost Saved & 10-Yr Legacy)',
      title: 'Proprietary Aid Cost/Fail, Commons Rate, ROI × & 10-Yr Commons Survival %',
      addLabel: 'Add Legacy Audit',
      columns: [
        { key: 'lgId', label: 'Portfolio / Decade', type: 'text', placeholder: 'DEC-10', mono: true },
        { key: 'baseVal', label: 'Proprietary Consult Cost ($/v)', type: 'number', placeholder: '64', step: '2', min: '1' },
        { key: 'endVal', label: 'Open-Commons Cost ($/v)', type: 'number', placeholder: '10', step: '1', min: '0' },
        { key: 'srvPct', label: '10-Yr Legacy Alive %', type: 'number', placeholder: '92', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Commons Multiplier (×)', type: 'number', placeholder: '6.4', step: '0.2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hubN', label: 'Global Hubs Benchmarked', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'fidPct', label: 'Mean Fidelity & CARE Score', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Proprietary Consulting Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Open-Commons ROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Global Philanthropic & Pastoralist Alliances', roleResponsibility: 'Harmonizing 12 open impact KPIs and seating pastoralists alongside endowment boards', coordinationCadence: 'Quarterly' },
      { organization: 'Open Feed-Microbe & Genetic Trustees', roleResponsibility: 'Defending probiotic rumen strains and rhizobia against exclusionary corporate patents', coordinationCadence: 'Annual' },
      { organization: 'Annual Open-Science Livestock Summits', roleResponsibility: 'Publishing open SDG progress, open-book ledgers, and winning proposal libraries', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Enforce CARE Principles on Pastoral Wisdom', description: 'Require Collective benefit, Authority to control, Responsibility, and Ethics always.' },
      { label: 'Keep Essential Climate Microbes Unpatented', description: 'Register public methane-cutting rumen bacteria and legume inoculants as commons.' },
      { label: 'Publish Failures Openly Alongside Wins', description: 'Share honest open-book lessons so the global community stops repeating costly errors.' },
      { label: 'Design Commons to Outlive Launch Grants', description: 'Anchor repositories, co-op ERP, and curricula within multi-stakeholder public trusts.' },
    ],
  },
};

export function buildCluster64Config(spec: Cluster64ConfigSpec): ProjectInstrumentConfig {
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
