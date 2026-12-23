import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster61Archetype =
  | 'south_south_germplasm_seaweed_ai'
  | 'crossborder_disease_vaccines_smuggling'
  | 'halal_welfare_ephyto_cold_corridors'
  | 'gcf_debt_swaps_blended_zakat_endowments'
  | 'sovereignty_c40_lca_diplomacy_blueprint';

export interface Cluster61ConfigSpec {
  slug: string;
  archetype: Cluster61Archetype;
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

const ARCHETYPES: Record<Cluster61Archetype, Tpl> = {
  south_south_germplasm_seaweed_ai: {
    hypothesisLabel: 'South–South Dairy Exchange, Germplasm Treaties, Methane Additives, Vet Consortia, Youth Fellowships, Tropical Seaweed, Multilingual Libraries, Co-Op Twinning, Frugal Sensors & Open Vet-AI Hypothesis',
    sampleALabel: 'South–South Hub / Germplasm ABS / Open Methane Feed / Vet Consortium / Youth Fellow / Asparagopsis / Open Sensors / Vet-AI',
    sampleBLabel: 'Partner Nations #, Open-Source Access 100%, Adoption +48% & Methane / Cost Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Glob. Food Secur. / FAO' },
      { key: 'exchange', label: 'South–South Pillar', type: 'text', placeholder: 'Germplasm / Seaweed / Sensors / AI' },
      { key: 'partners', label: 'Partner Scope', type: 'text', placeholder: '5–18 tropical states' },
      { key: 'outcome', label: 'Transfer Δ', type: 'text', placeholder: '+48% adopt, -55% CH4' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Paywalls / biopiracy' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (South–South Nodes & Open Commons)',
      title: 'Alliance / Hub, Partner Countries, Open-Source % & Exchange Track',
      addLabel: 'Add Partner Hub',
      columns: [
        { key: 'ssId', label: 'Alliance / Node', type: 'text', placeholder: 'SSC-01', mono: true },
        { key: 'natN', label: 'Partner Countries (#)', type: 'number', placeholder: '8', min: '1' },
        { key: 'felN', label: 'Fellows / Co-Ops (#)', type: 'number', placeholder: '65', min: '1' },
        { key: 'opnPct', label: 'Open / ABS Compliance %', type: 'number', placeholder: '100', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Cooperation Track', type: 'select', options: ['South–South Co-Op Twinning / Youth Fellows', 'Germplasm ABS / Anti-Biopiracy Commons', 'Tropical Asparagopsis & Open Methane Feeds', 'Vet Universities / Frugal Sensors / Vet-AI'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Regional Adoption & Sovereignty)',
      title: 'Northern Cost/Paywall, Southern Open Cost, Adoption Lift % & Yield/CH4 Gain',
      addLabel: 'Add Exchange Audit',
      columns: [
        { key: 'eaId', label: 'Cycle / Year', type: 'text', placeholder: 'SSC-Y2', mono: true },
        { key: 'baseVal', label: 'Proprietary Import Cost ($)', type: 'number', placeholder: '420', step: '10', min: '1' },
        { key: 'endVal', label: 'South–South Open Cost ($)', type: 'number', placeholder: '48', step: '5', min: '0' },
        { key: 'adpPct', label: 'Regional Adoption %', type: 'number', placeholder: '74', step: '1', min: '0', max: '100' },
        { key: 'ch4Cut', label: 'Methane / Yield Gain (%)', type: 'number', placeholder: '38', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'natN', label: 'Partner Nations Linked', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'felN', label: 'Co-Ops & Fellows Active', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Proprietary Tech Cost Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'opnPct', label: 'Open-Commons & ABS Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Global South Livestock Research Consortia', roleResponsibility: 'Sharing heat-resilient straws, Asparagopsis sea-farming methods, and open Vet-AI datasets', coordinationCadence: 'Quarterly' },
      { organization: 'Farmer Cooperative Twinning Networks', roleResponsibility: 'Hosting 6-month farmer fellowships and Gujarat/Kenya-style co-op peer mentorship', coordinationCadence: 'Quarterly' },
      { organization: 'Indigenous Genetic Commons Trustees', roleResponsibility: 'Enforcing Nagoya-protocol ABS charters preventing foreign patent grabs on Bali/Zebu DNA', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Block Biopiracy on Tropical Cattle DNA', description: 'Register native Bali, Madura, and Zebu alleles in defensive open genetic commons.' },
      { label: 'Translate Science Past English Paywalls', description: 'Publish practical field handbooks free across 12+ Global South languages.' },
      { label: 'Treat Farmers as Co-Researchers', description: 'Embed village keepers directly inside regional center-of-excellence governance.' },
      { label: 'Keep Frugal Sensors Open Hardware', description: 'Share PCB schematics and TinyML weights so local labs build $18 monitors.' },
    ],
  },
  crossborder_disease_vaccines_smuggling: {
    hypothesisLabel: 'Cross-Border FMD Taskforces, Archipelagic Vaccine/LN2 Reserves, Vector Early Warning, Humanitarian LEGS Teams, Regional Epi Academies & Legal Quarantine Corridors Hypothesis',
    sampleALabel: 'Border FMD Control / Island Vaccine Vault / Vector Radar / LEGS Disaster Team / Epi Academy / Quarantine Corridor',
    sampleBLabel: 'Outbreak/Smuggling Cut %, Deploy Response <24 hr, Seroprotection >85% & Vaccine Spoil 0%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Transbound. Emerg. Dis.' },
      { key: 'hazard', label: 'Pathogen / Corridor', type: 'text', placeholder: 'FMD / LSD / Border / Disaster' },
      { key: 'buffer', label: 'Shield Protocol', type: 'text', placeholder: '5M reserve / 24h deploy' },
      { key: 'impact', label: 'Containment Δ', type: 'text', placeholder: '-88% cases, <24h alert' },
      { key: 'gap', label: 'Vulnerability', type: 'text', placeholder: 'Smuggling / power outage' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Border Buffers & Vaccine Reserves)',
      title: 'Corridor / Hub, Doses/Herds Protected, Sero/Response % & Biosecurity Track',
      addLabel: 'Add Biosecurity Node',
      columns: [
        { key: 'bsId', label: 'Corridor / Vault', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'dosK', label: 'Reserve Doses / Head (k)', type: 'number', placeholder: '850', step: '50', min: '1' },
        { key: 'serPct', label: 'Seroprotection / Pass %', type: 'number', placeholder: '89', step: '1', min: '0', max: '100' },
        { key: 'resHr', label: 'Deploy / Lab Turn (hr)', type: 'number', placeholder: '16', step: '2', min: '1' },
        { key: 'kind', label: 'Shield Layer', type: 'select', options: ['Synchronized Cross-Border FMD Taskforce', 'Archipelagic Vaccine & LN2 Vaults', 'Vector Bio-Radar & Regional Epi Labs', 'LEGS Disaster Teams / Legal Quarantine'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Outbreak Suppression & Spoilage)',
      title: 'Unchecked Outbreaks, Shielded Rate, Smuggling/Mort Cut % & Saved Herd $M',
      addLabel: 'Add Surveillance Audit',
      columns: [
        { key: 'saId', label: 'Quarter / Wave', type: 'text', placeholder: 'EPI-Q3', mono: true },
        { key: 'baseVal', label: 'Baseline Outbreaks/Loss', type: 'number', placeholder: '120', step: '5', min: '1' },
        { key: 'endVal', label: 'Coordinated Corridor', type: 'number', placeholder: '14', step: '2', min: '0' },
        { key: 'splZero', label: 'Cold-Chain Pass %', type: 'number', placeholder: '99.5', step: '0.5', min: '0', max: '100' },
        { key: 'savM', label: 'Herd Loss Averted ($M)', type: 'number', placeholder: '18.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'dosK', label: 'Strategic Doses & Herds', unit: ' k', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'serPct', label: 'Mean Herd Seroprotection', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Outbreak & Smuggling Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'savM', label: 'Herd Capital Protected', unit: ' $M', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Border Veterinary Quarantine Services', roleResponsibility: 'Operating fast transparent e-quarantine gates that remove smuggling incentives cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Regional Reference BSL-2 Epi Labs', roleResponsibility: 'Running <12-hr FMD/LSD serotyping and training national epidemiologists jointly', coordinationCadence: 'Quarterly' },
      { organization: 'LEGS Disaster Response Brigades', roleResponsibility: 'Mobilizing island vet boats, emergency feed pellets, and solar vaccine coolers in 12 hr', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Share Outbreak Data Early Without Blame', description: 'Reward transparent cross-border epidemic alerts rather than punitive trade blacklists.' },
      { label: 'Replace Harsh Bans with Legal Quarantine', description: 'Offer low-fee vetted crossing corridors eliminating black-market cattle smuggling.' },
      { label: 'Evacuate & Feed Disaster Herds Promptly', description: 'Protect rural families’ living wealth alongside human rescue during eruptions/floods.' },
      { label: 'Guarantee Cold-Chain Integrity Across Islands', description: 'Pair solar eutectic vaccine banks with LN2 straws on remote outer ports.' },
    ],
  },
  halal_welfare_ephyto_cold_corridors: {
    hypothesisLabel: 'Harmonized Halal Trade, Maritime Cold-Chain Corridors, Regional Satellite Drought Apps, Humane Trade-Bloc Welfare, Digital e-Phyto/e-Vet Customs, Climate Grazing Visas & El Niño Clearinghouses Hypothesis',
    sampleALabel: 'Harmonized Halal / Maritime Reefers / Drought Satellites / Humane Trade Charter / e-Vet Customs / Climate Migration Pass / El Niño Fodder',
    sampleBLabel: 'Port Delay & Shrink Cut %, Spoilage <1%, Welfare Mort <0.1% & Cross-Border Trade +$M',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Marit. Econ. / Food Control' },
      { key: 'corridor', label: 'Trade / Early Warn', type: 'text', placeholder: 'Halal / Reefer / e-Vet / El Niño' },
      { key: 'route', label: 'Corridor Scope', type: 'text', placeholder: 'ASEAN / Indian Ocean ports' },
      { key: 'gain', label: 'Clearance / Welfare Δ', type: 'text', placeholder: '-72% wait, <1% spoil' },
      { key: 'gap', label: 'Bottleneck', type: 'text', placeholder: 'Paper audits / live ships' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cold Ports, e-Customs & Fodder Swaps)',
      title: 'Port / Corridor, Volume kt or Ships, Digital/Welfare Pass % & Track',
      addLabel: 'Add Corridor Node',
      columns: [
        { key: 'trId', label: 'Port / Border Gate', type: 'text', placeholder: 'PRT-01', mono: true },
        { key: 'volKt', label: 'Chilled / Fodder (kt/y)', type: 'number', placeholder: '45', step: '5', min: '1' },
        { key: 'digPct', label: 'e-Vet / Halal / Welfare %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'ledD', label: 'Forecast / Hold Lead (d)', type: 'number', placeholder: '60', step: '5', min: '0' },
        { key: 'kind', label: 'Logistics Layer', type: 'select', options: ['Maritime Solar Reefers (Chilled vs. Live)', 'Harmonized Halal & e-Vet Digital Customs', 'Humane Trade-Bloc Transport & Grazing Visas', 'Satellite Drought Monitor & El Niño Clearinghouse'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Customs Delay, Spoilage & Welfare)',
      title: 'Paper/Live Shrink %, Digital/Reefer Loss %, Trade +$M & Mortality <0.1%',
      addLabel: 'Add Shipment Audit',
      columns: [
        { key: 'saId', label: 'Voyage / Season', type: 'text', placeholder: 'SHP-08', mono: true },
        { key: 'baseVal', label: 'Baseline Paper/Live Loss %', type: 'number', placeholder: '18', step: '1', min: '1' },
        { key: 'endVal', label: 'Chilled / e-Vet Loss %', type: 'number', placeholder: '0.9', step: '0.1', min: '0' },
        { key: 'halPass', label: 'Mutual Halal / Humane %', type: 'number', placeholder: '99.5', step: '0.5', min: '0', max: '100' },
        { key: 'trdM', label: 'Trade Unlocked (+$M)', type: 'number', placeholder: '24', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volKt', label: 'Corridor Flow Secured', unit: ' kt/y', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'digPct', label: 'e-Vet & Welfare Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Spoilage & Shrink Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'trdM', label: 'Regional Trade Unlocked', unit: ' $M', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Maritime Reefer & Port Customs Authorities', roleResponsibility: 'Deploying XML e-Phyto/e-Vet pre-clearance and solar chilled port containers cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Mutual-Recognition Halal Accreditation Councils', roleResponsibility: 'Standardizing unified regional Halal slaughter and cold-chain digital inspection passes', coordinationCadence: 'Quarterly' },
      { organization: 'Regional Climate & El Niño Clearinghouses', roleResponsibility: 'Matching wet-delta rice-straw & hay stocks 60 days ahead of island droughts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Ship Chilled Beef Over Exhausted Live Herds', description: 'Replace multi-day open-deck sea voyages with regional abattoirs and solar reefers.' },
      { label: 'Enforce Humane Border Rest & Water Laws', description: 'Protect animals crossing legal land corridors with shaded rest hubs and vet checks.' },
      { label: 'Respect Transborder Climate Herder Dignity', description: 'Issue peaceful seasonal drought grazing passes instead of border violence.' },
      { label: 'Eliminate Port Spoilage Through Digital Trust', description: 'Stop needless duplicate border lab delays rotting perishable milk and meat.' },
    ],
  },
  gcf_debt_swaps_blended_zakat_endowments: {
    hypothesisLabel: 'Bilateral Dairy Partnerships, Green Climate Fund, Philanthropic First-Loss Coalitions, Sovereign Debt-for-Nature Swaps, MDB Blended Cold Finance, Ethical Feed Treaties, Zakat/Waqf Matching & Multi-Country Endowments Hypothesis',
    sampleALabel: 'Bilateral Dairy Pact / GCF Smallholder / First-Loss Guarantee / Debt-for-Nature Swap / MDB Cold Blended / Ethical Mill BIT / Zakat-Waqf 1:1 / Regional Endowment',
    sampleBLabel: 'Private Capital Crowd 6×, Loan Interest -5%, Overhead <6% & Self-Sufficiency Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Clim. Policy / World Dev.' },
      { key: 'vehicle', label: 'Climate / Social Finance', type: 'text', placeholder: 'GCF / Debt Swap / Waqf / MDB' },
      { key: 'volume', label: 'Facility Size', type: 'text', placeholder: '$10M–$150M blended' },
      { key: 'leverage', label: 'Crowd / Rate Δ', type: 'text', placeholder: '6× crowd, -5% APR' },
      { key: 'gap', label: 'Friction', type: 'text', placeholder: 'FX risk / red tape' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Blended Facilities, Swaps & Waqf Matches)',
      title: 'Facility ID, Capital Pool $M, Crowd Ratio / Co-Op Share % & Instrument',
      addLabel: 'Add Finance Facility',
      columns: [
        { key: 'fnId', label: 'Facility / Swap', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'capM', label: 'Capital Mobilized ($M)', type: 'number', placeholder: '32', step: '2', min: '0.5' },
        { key: 'crdX', label: 'Leverage / Match (×)', type: 'number', placeholder: '5.5', step: '0.5', min: '1' },
        { key: 'rurPct', label: 'Rural Smallholder Share %', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Financial Instrument', type: 'select', options: ['GCF Readiness / First-Loss Guarantees', 'Sovereign Debt-for-Nature Rangelands', 'MDB Blended Rural Cold-Chain & Feed Mills', 'Zakat-Waqf 1:1 Match / Perpetual Endowments'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Interest Cost, Overhead & Graduation)',
      title: 'Market APR/Overh. %, Blended APR/Overh. %, Graduation/Trust % & Hubs Built',
      addLabel: 'Add Facility Audit',
      columns: [
        { key: 'faId', label: 'Portfolio / Yr', type: 'text', placeholder: 'PRT-Y3', mono: true },
        { key: 'baseVal', label: 'Baseline Loan Rate / Gap %', type: 'number', placeholder: '16', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Blended Concessional %', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'grdPct', label: 'Repayment / Grad. %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'hubN', label: 'Cold Hubs / Mills Built (#)', type: 'number', placeholder: '45', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Blended & Swap Capital', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'crdX', label: 'Mean Private Leverage Ratio', unit: '×', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Rural Financing Cost Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'hubN', label: 'Rural Hubs & Mills Built', unit: '', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'GCF, MDB & Philanthropic Guarantee Trusts', roleResponsibility: 'Providing catalytic first-loss tranches lowering rural dairy chiller loans to 4% APR', coordinationCadence: 'Quarterly' },
      { organization: 'National Debt-for-Nature Treasury Teams', roleResponsibility: 'Converting external sovereign debt service cleanly into 20-yr village pasture funds', coordinationCadence: 'Annual' },
      { organization: 'Zakat, Waqf & Regional Endowment Boards', roleResponsibility: 'Matching faith-based cattle grants 1:1 while capping central overhead under 6%', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Cap Intermediary Overhead Under 6%', description: 'Keep GCF and regional research endowment dollars flowing straight to rural villages.' },
      { label: 'De-Risk Co-Ops Without Debt Traps', description: 'Pair concessional loans with guaranteed cold-chain off-take and climate insurance.' },
      { label: 'Honor Zakat & Waqf Ring-Fenced Integrity', description: 'Route faith-matched pools solely to genuine impoverished families cleanly.' },
      { label: 'Ensure Domestic Currency Hedging', description: 'Protect rural cooperative feed mills against sudden USD exchange rate spikes.' },
    ],
  },
  sovereignty_c40_lca_diplomacy_blueprint: {
    hypothesisLabel: 'Transboundary Watershed Pacts, NBSAP 30×30 Synergies, Anti-Dumping Shields, Grain Embargo Resilience, Carbon Links, Farmer Climate Voice, Operation Flood, C40 Cities, Tropical LCA, Sovereignty Trade-Offs, Science Diplomacy, Peacebuilding, Southern Metrics & Master Blueprint Hypothesis',
    sampleALabel: 'Anti-Dumping / Grain Shield / Farmer Voice / C40 Cities / Tropical LCA / Sovereignty >=70% / Methane Diplomacy / Peacebuilding / Southern Metrics / Master',
    sampleBLabel: 'Domestic Food Floor >=70%, Tropical LCA Bias Cut 42%, City Eco-Spend +15% & Post-Conflict Trust +48%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Peasant Stud. / Nat. Food' },
      { key: 'arena', label: 'Diplomacy / Sovereignty', type: 'text', placeholder: 'C40 / LCA / Peace / Anti-Dump' },
      { key: 'scope', label: 'Scale', type: 'text', placeholder: 'City / Basin / Multi-State' },
      { key: 'shift', label: 'Policy / Metric Δ', type: 'text', placeholder: '≥70% local, -42% LCA bias' },
      { key: 'gap', label: 'Tension', type: 'text', placeholder: 'Northern bias / dumping' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Sovereignty Charters, C40 & Science Diplomacy)',
      title: 'Coalition / City, States/Cities Linked, Local Sovereignty % & Arena',
      addLabel: 'Add Diplomatic Accord',
      columns: [
        { key: 'dpId', label: 'Accord / Coalition', type: 'text', placeholder: 'DIP-01', mono: true },
        { key: 'entN', label: 'Cities / States / Basins (#)', type: 'number', placeholder: '14', min: '1' },
        { key: 'locPct', label: 'Domestic Food Floor %', type: 'number', placeholder: '78', step: '1', min: '0', max: '100' },
        { key: 'ecvHa', label: '30×30 / Peace Ha (k)', type: 'number', placeholder: '240', step: '10', min: '0' },
        { key: 'kind', label: 'Diplomatic Arena', type: 'select', options: ['Anti-Dumping & Grain-Embargo Resilience', 'Tropical LCA & IPCC Science Diplomacy', 'C40 City Procurement & Eco-Labels', 'Peacebuilding / Southern Metrics / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Policy Equity, LCA Bias & Peace)',
      title: 'Import/Northern Bias %, Circular Southern Outcome %, Trust Gain & Value',
      addLabel: 'Add Policy Review',
      columns: [
        { key: 'prId', label: 'COP / Review Yr', type: 'text', placeholder: 'COP-Y3', mono: true },
        { key: 'baseVal', label: 'Baseline Import/LCA Bias', type: 'number', placeholder: '68', step: '1', min: '1' },
        { key: 'endVal', label: 'Sovereign Circular Rate', type: 'number', placeholder: '24', step: '1', min: '0' },
        { key: 'trsAdd', label: 'Peace / Trust Gain (%)', type: 'number', placeholder: '48', step: '1', min: '0', max: '100' },
        { key: 'savM', label: 'Domestic Value Retained ($M)', type: 'number', placeholder: '65', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'entN', label: 'States, Cities & Basins Allied', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'locPct', label: 'Mean Local Food Sovereignty', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Import Shock & LCA Bias Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'savM', label: 'Domestic Rural Wealth Kept', unit: ' $M', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Smallholder Farmer Federations', roleResponsibility: 'Presenting tropical circular cattle data directly inside COP, WTO, and trade hearings', coordinationCadence: 'Quarterly' },
      { organization: 'C40 Municipal Food Procurement Councils', roleResponsibility: 'Steering urban school and hospital milk tenders toward zero-deforest smallholder hubs', coordinationCadence: 'Quarterly' },
      { organization: 'Post-Conflict Pastoral & Watershed Mediators', roleResponsibility: 'Governing shared border cattle dips, solar wells, and chillers across divided towns', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Put Local Child Milk Ahead of Luxury Exports', description: 'Protect domestic food sovereignty before prioritizing distant export carcasses.' },
      { label: 'Challenge Biased Feedlot Carbon Defaults', description: 'Use true empirical tropical silvopasture & bio-slurry factors in LCA models.' },
      { label: 'Defend Villages Against Subsidized Dumping', description: 'Enforce fair border rules stopping dumped Northern surplus powder crushing co-ops.' },
      { label: 'Use Livestock Commons as Bridges for Peace', description: 'Co-govern border water, vaccines, and shared chillers equitably across communities.' },
    ],
  },
};

export function buildCluster61Config(spec: Cluster61ConfigSpec): ProjectInstrumentConfig {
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
