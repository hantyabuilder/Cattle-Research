import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster67Archetype =
  | 'halal_standards_blockchain_mra_juleha'
  | 'abattoir_haccp_coldchain_chilling_dfds'
  | 'tayyib_welfare_deforestation_carbon_fairtrade'
  | 'smallholder_coops_islamic_finance_waqf_qurban'
  | 'halal_dna_spectroscopy_byproducts_blueprint';

export interface Cluster67ConfigSpec {
  slug: string;
  archetype: Cluster67Archetype;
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

const ARCHETYPES: Record<Cluster67Archetype, Tpl> = {
  halal_standards_blockchain_mra_juleha: {
    hypothesisLabel: 'Global Halal Standard Harmonization, Blockchain Farm-to-Port Passports, Juru Sembelih Halal (Juleha) Training, e-Halal/e-Vet Digital Customs, OIC Mutual Recognition Agreements (MRAs), Feed Ingredient Halal Traceability, Anti-Fraud Halal Law & South–South Halal Alliances Hypothesis',
    sampleALabel: 'Blockchain Halal Passport / e-Halal Customs / Certified Juleha Guild / OIC MRA / 100% Halal Feed Log',
    sampleBLabel: 'Port Dwell Cut -68%, Juleha Audit Pass 99.6%, Fraud 0% & MRA Export Approval Time -55%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / J. Islam. Mark.' },
      { key: 'protocol', label: 'Halal Standard / Tech', type: 'text', placeholder: 'Blockchain / Juleha / e-Vet / MRA' },
      { key: 'corridor', label: 'Trade Corridor', type: 'text', placeholder: 'ASEAN–MENA / OIC export' },
      { key: 'gain', label: 'Clearance & Trust Δ', type: 'text', placeholder: '-68% port wait, 99.6% pass' },
      { key: 'gap', label: 'Friction', type: 'text', placeholder: 'Duplicate cert fees' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Halal Passports, Juleha Guilds & Feed Audits)',
      title: 'Corridor / Hub, Certified Lots/Slaughterers, Compliance % & Mechanism',
      addLabel: 'Add Halal Standard Node',
      columns: [
        { key: 'hlId', label: 'Corridor / Guild', type: 'text', placeholder: 'HAL-01', mono: true },
        { key: 'lotN', label: 'Verified Lots / Juleha (#)', type: 'number', placeholder: '180', min: '1' },
        { key: 'cmpPct', label: 'Sharia & SPS Pass %', type: 'number', placeholder: '99.4', step: '0.2', min: '0', max: '100' },
        { key: 'mraN', label: 'Importing Countries (#)', type: 'number', placeholder: '8', min: '1' },
        { key: 'kind', label: 'Traceability & Recognition', type: 'select', options: ['Blockchain Provenance & Feed Halal Logs', 'Juru Sembelih Halal (Juleha) Certification', 'e-Halal & e-Vet Digital Port Customs', 'OIC Mutual Recognition & Anti-Fraud Law'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Customs Delay, Audit Cost & Rejection Drop)',
      title: 'Paper Port Wait (hr), e-Halal Clear (hr), Duplicate Fee Drop % & Fraud Cases',
      addLabel: 'Add Export Clearance Log',
      columns: [
        { key: 'ecId', label: 'Port / Shipment', type: 'text', placeholder: 'PRT-Q2', mono: true },
        { key: 'baseVal', label: 'Manual Customs Wait (hr)', type: 'number', placeholder: '96', step: '4', min: '1' },
        { key: 'endVal', label: 'e-Halal Digital Clear (hr)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'feeCut', label: 'Re-Inspection Cost Cut %', type: 'number', placeholder: '62', step: '2', min: '0', max: '100' },
        { key: 'frdN', label: 'Labeling Disputes (#)', type: 'number', placeholder: '0', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'lotN', label: 'Certified Halal Lots & Juleha', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Sharia & SPS Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Export Port Clearance Delay Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'feeCut', label: 'Mean Audit Duplication Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Accredited Juru Sembelih Halal (Juleha) Guilds', roleResponsibility: 'Executing humane, sharp-blade single-stroke slaughter and batch carcass tagging cleanly', coordinationCadence: 'Weekly' },
      { organization: 'OIC & National Halal-Vet Customs Portals', roleResponsibility: 'Validating single e-Halal + e-Vet QR certificates under mutual recognition accords', coordinationCadence: 'Monthly' },
      { organization: 'Halal Feed-Mill Compliance Auditors', roleResponsibility: 'Verifying 100% plant-based mineral and protein rations free of porcine/blood meals', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee 100% Halal Feed & Abattoir Purity', description: 'Prohibit meat-and-bone meal or non-halal gelatin inputs across all export herds.' },
      { label: 'Respect Religious Authority & Consumer Trust', description: 'Pair tamper-evident blockchain hashes with independent Sharia supervisor sign-off.' },
      { label: 'Prevent Multiple-Cert Exploitation of Small Co-Ops', description: 'Advance Mutual Recognition Agreements so small co-ops do not pay triple fees.' },
      { label: 'Ensure Juleha Welfare & Ergonomic Line Speeds', description: 'Cap slaughter-line throughput so skilled halal slaughtermen work calmly and safely.' },
    ],
  },
  abattoir_haccp_coldchain_chilling_dfds: {
    hypothesisLabel: 'Humane Pre-Slaughter Handling & Non-Penetrative Stunning, Chilled Vacuum-Pack Shelf Life, Export Quarantine Feedlot Zones, Modular Regional Mini-Abattoirs, HACCP & ISO 22000 Audits, MAP & Biodegradable Films, Botanical Antimicrobial Washes, Port Cold Free-Trade Zones, Stress-Free Dark-Cutting (DFD) Prevention, Post-Mortem Chilling Curves & IoT Container Telemetry Hypothesis',
    sampleALabel: 'Export Mini-Abattoir / Vacuum Chilled Shelf-Life / Humane Non-Penetrative Stunning / DFD Prevention / Port Cold FTZ',
    sampleBLabel: 'Chilled Shelf-Life >=75 d, DFD Beef <1.5%, Cold Excursion 0% & Boxed Beef vs. Live Freight Cost -34%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / Food Control' },
      { key: 'abattoir', label: 'Abattoir / Cold Tech', type: 'text', placeholder: 'Mini-abattoir / MAP / Chill curve' },
      { key: 'safety', label: 'Micro & Welfare Spec', type: 'text', placeholder: 'HACCP, 0–2°C, DFD <1.5%' },
      { key: 'shelf', label: 'Shelf-Life & Cost Δ', type: 'text', placeholder: '75 d chilled, -34% ship' },
      { key: 'gap', label: 'Cold Break Risk', type: 'text', placeholder: 'pH >6.0 / power dip' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Export Mini-Abattoirs, HACCP & Cold Hubs)',
      title: 'Facility / Route, Chilled Cuts (t/mo), Shelf-Life (days), Welfare/HACCP % & Mode',
      addLabel: 'Add Cold-Chain Node',
      columns: [
        { key: 'abId', label: 'Abattoir / FTZ', type: 'text', placeholder: 'ABT-01', mono: true },
        { key: 'tonMo', label: 'Chilled Output (t/mo)', type: 'number', placeholder: '45', step: '5', min: '1' },
        { key: 'shlD', label: 'Vacuum Shelf-Life (days)', type: 'number', placeholder: '78', step: '5', min: '7' },
        { key: 'hcpPct', label: 'HACCP / Welfare Score %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Hygiene & Cold Architecture', type: 'select', options: ['Export-Grade Modular Mini-Abattoirs', 'Vacuum & Biodegradable MAP Chilled Packs', 'Stress-Free DFD Prevention & Botanical Wash', 'Port Cold FTZ & Container IoT Telemetry'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (DFD Reduction, Live-Ship Swap & Carcass Value)',
      title: 'Live-Ship / Stress Rate %, Boxed Chill Rate %, Tender Score & Freight Cost Cut %',
      addLabel: 'Add Cold Audit',
      columns: [
        { key: 'caId', label: 'Batch / Voyage', type: 'text', placeholder: 'SHP-08', mono: true },
        { key: 'baseVal', label: 'High-Stress DFD / Spoil %', type: 'number', placeholder: '14.5', step: '0.5', min: '0.5' },
        { key: 'endVal', label: 'Low-Stress Chilled Rate %', type: 'number', placeholder: '1.2', step: '0.2', min: '0' },
        { key: 'frtCut', label: 'Boxed vs. Live Freight Cut %', type: 'number', placeholder: '34', step: '2', min: '0', max: '90' },
        { key: 'tndKg', label: 'Shear Force Tenderness (kg)', type: 'number', placeholder: '3.4', step: '0.2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonMo', label: 'Monthly Export Halal Beef', unit: ' t', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'shlD', label: 'Mean Chilled Vacuum Shelf-Life', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'DFD Defect & Spoilage Drop Δ' },
      { kind: 'avg', source: 'upstream', key: 'hcpPct', label: 'Mean HACCP & Welfare Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Export Mini-Abattoir Engineers', roleResponsibility: 'Maintaining 0–2°C blast chill curves, HACCP zoning, and low-stress curved chutes', coordinationCadence: 'Weekly' },
      { organization: 'Cold-Chain Container & Port FTZ Teams', roleResponsibility: 'Tracking continuous cellular IoT temperature logs across boxed Halal beef corridors', coordinationCadence: 'Monthly' },
      { organization: 'Halal Veterinary & Welfare Inspectors', roleResponsibility: 'Auditing pre-slaughter rest, humane handling, and organic botanical carcass washes', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Replace Long Live-Cattle Ships with Boxed Meat', description: 'Slaughter calmly inside source regions so cattle never endure multi-week sea stress.' },
      { label: 'Enforce Strict Cold-Chain Without Chemical Masking', description: 'Reject chlorine-bleach washing in favor of spotless HACCP sanitation and 0–2°C chill.' },
      { label: 'Ensure Every Halal Botanical Wash Is Pure', description: 'Use food-grade lactic/organic citrus sprays strictly free of non-halal ethanol carriers.' },
      { label: 'Monitor Carcass pH & Tenderness Scientifically', description: 'Prevent cold-shortening tough beef on lean tropical steers via gradual chill curves.' },
    ],
  },
  tayyib_welfare_deforestation_carbon_fairtrade: {
    hypothesisLabel: '"Tayyib & Regenerative" Branding, Zero-Deforestation & Welfare Co-Certification, Consumer Tayyib Willingness-to-Pay, Environmental Metrics inside Halal Standards, Grass-Fed Tropical Beef Marketing, Carbon-Neutral Silvopastoral Halal Beef, Antibiotic-Free Residue Testing, Fair-Trade × Halal Co-Labeling & Long-Term Ethical Halal Demand Hypothesis',
    sampleALabel: 'Tayyib & Regenerative Label / Zero-Deforestation Halal / Carbon-Neutral Halal Beef / Fair-Trade × Halal / Antibiotic-Free QA',
    sampleBLabel: 'Tayyib Consumer Premium +32%, Antibiotic Residue Violations 0%, Forest Loss 0 ha & Ethical Buyer Growth +18%/yr',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appetite / Sustain. Prod. Consum.' },
      { key: 'label', label: 'Tayyib / Ethical Standard', type: 'text', placeholder: 'Tayyib / FairTrade / Carbon-0' },
      { key: 'market', label: 'Consumer Cohort', type: 'text', placeholder: 'ASEAN / Gulf / EU Muslim buyers' },
      { key: 'premium', label: 'WTP & Compliance Δ', type: 'text', placeholder: '+32% WTP, 0% residues' },
      { key: 'gap', label: 'Verification Gap', type: 'text', placeholder: 'Greenwashing risk' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tayyib Audits, Zero-Deforestation & Fair-Trade)',
      title: 'Brand / Export Line, Tayyib Herds, Ethical Price Premium %, Residue Pass % & Pillar',
      addLabel: 'Add Tayyib Co-Label',
      columns: [
        { key: 'tyId', label: 'Label / Buyer Line', type: 'text', placeholder: 'TAY-01', mono: true },
        { key: 'hrdN', label: 'Verified Smallholder Farms (#)', type: 'number', placeholder: '320', min: '1' },
        { key: 'wtpPct', label: 'Tayyib Retail Premium (+%)', type: 'number', placeholder: '32', step: '2', min: '0', max: '100' },
        { key: 'resPct', label: 'Antibiotic-Free Pass %', type: 'number', placeholder: '99.8', step: '0.2', min: '50', max: '100' },
        { key: 'kind', label: 'Tayyib Dimension', type: 'select', options: ['"Tayyib & Regenerative" Welfare Branding', 'Zero-Deforestation & Carbon-Neutral Halal', 'Antibiotic-Free Residue Monitoring', 'Fair-Trade × Halal Ethical Co-Certification'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Carbon Footprint, Farmer Margin & Demand)',
      title: 'Conventional Feedlot CO2e, Tayyib Grass-Silvopastoral CO2e, Farmer Margin Lift % & Growth',
      addLabel: 'Add Market Audit',
      columns: [
        { key: 'maId', label: 'Market / Year', type: 'text', placeholder: 'MKT-26', mono: true },
        { key: 'baseVal', label: 'Feedlot Beef (kgCO2e/kg)', type: 'number', placeholder: '34', step: '1', min: '1' },
        { key: 'endVal', label: 'Tayyib Net Beef (kgCO2e/kg)', type: 'number', placeholder: '4', step: '1', min: '-10' },
        { key: 'mrgUp', label: 'Farmer Export Margin (+%)', type: 'number', placeholder: '41', step: '2', min: '0' },
        { key: 'dmdGr', label: 'Annual Ethical Demand Growth %', type: 'number', placeholder: '18', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Tayyib-Certified Farms', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'wtpPct', label: 'Mean Tayyib Price Premium', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'resPct', label: 'Mean Drug-Free Residue Pass', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Halal Beef Carbon Reduction Δ' },
    ],
    defaultStakeholders: [
      { organization: 'Ethical Halal & Fair-Trade Certifiers', roleResponsibility: 'Unifying animal welfare, zero-deforestation polygons, and fair farm-gate pricing cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Halal Residue & Antibiotic Screening Labs', roleResponsibility: 'Running LC-MS/MS carcass checks certifying 0% veterinary drug residues before export', coordinationCadence: 'Monthly' },
      { organization: 'Global Ethical Muslim Consumer Guilds', roleResponsibility: 'Educating buyers on grass-fed tropical Halal-Tayyib nutrition and smallholder equity', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Treat Animal Welfare as Core to Tayyib', description: 'Require gentle handling, shade, clean water, and pasture access—not just slaughter rules.' },
      { label: 'Back Carbon-Neutral Claims with Real Trees', description: 'Pair Halal offsets with auditable on-farm silvopasture instead of dubious paper offsets.' },
      { label: 'Guarantee Fair-Trade Farm-Gate Floor Prices', description: 'Ensure Tayyib export margins flow back to village caretakers rather than stopping at brokers.' },
      { label: 'Publish Transparent Carcass Residue Results', description: 'Maintain zero-tolerance withdrawal enforcement against prohibited growth promoters.' },
    ],
  },
  smallholder_coops_islamic_finance_waqf_qurban: {
    hypothesisLabel: 'Smallholder Halal Market Entry, Islamic Trade Finance for Export Co-Ops, Sovereign Halal Cold-Chain Funds, Co-Op Outgrower Schemes, Traceable Digital Qurban Platforms, Transparent Export Auctions, Women in Halal Processing, PPP Municipal Abattoirs, Export Hygiene Micro-Grants, Inclusive SROI & Waqf Community Slaughterhouses Hypothesis',
    sampleALabel: 'Islamic Trade Finance / Co-Op Outgrower / Digital Qurban / Transparent Export Auction / Waqf Abattoir / Women Halal Co-Op',
    sampleBLabel: 'Broker Cut Drop -55%, Smallholder Price +36%, Women Processing Jobs +48% & Qurban Village Direct 94%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / J. Islamic Econ.' },
      { key: 'model', label: 'Co-Op / Finance Model', type: 'text', placeholder: 'Murabahah / Waqf / Qurban / Auction' },
      { key: 'beneficiaries', label: 'Smallholder Scale', type: 'text', placeholder: '500–4,000 village keepers' },
      { key: 'margin', label: 'Price & SROI Δ', type: 'text', placeholder: '+36% farm price, 4.6× SROI' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Working cap / export capex' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Islamic Finance, Outgrowers, Qurban & Women Hubs)',
      title: 'Co-Op / Platform, Smallholders Reached, Export Price Lift %, Women Share % & Track',
      addLabel: 'Add Halal Value-Chain Hub',
      columns: [
        { key: 'hvId', label: 'Co-Op / Waqf Hub', type: 'text', placeholder: 'WQF-01', mono: true },
        { key: 'frmN', label: 'Smallholder Keepers (#)', type: 'number', placeholder: '450', min: '1' },
        { key: 'prcUp', label: 'Farm-Gate Price Lift (+%)', type: 'number', placeholder: '36', step: '2', min: '0' },
        { key: 'wmnPct', label: 'Women Processing Share %', type: 'number', placeholder: '54', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Inclusive Institutional Model', type: 'select', options: ['Islamic Trade Finance & Sovereign Cold Funds', 'Co-Op Outgrowers & Export Hygiene Grants', 'Traceable Digital Qurban & Price Auctions', 'Waqf Community Abattoirs & Women Artisans'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Middleman Markup Cut & Rural Poverty SROI)',
      title: 'Broker Margin %, Co-Op Export Margin %, Direct Village Retention % & Inclusive SROI',
      addLabel: 'Add Value-Chain Audit',
      columns: [
        { key: 'vcId', label: 'Cycle / Festival', type: 'text', placeholder: 'QRB-26', mono: true },
        { key: 'baseVal', label: 'Multi-Broker Markup Loss (%)', type: 'number', placeholder: '42', step: '2', min: '1' },
        { key: 'endVal', label: 'Direct Co-Op Auction Loss (%)', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'retPct', label: 'Village Revenue Retained %', type: 'number', placeholder: '91', step: '1', min: '0', max: '100' },
        { key: 'sroiX', label: 'Halal Value-Chain SROI (×)', type: 'number', placeholder: '4.6', step: '0.2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Smallholders in Export Chains', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'prcUp', label: 'Mean Farm-Gate Price Premium', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Middleman & Broker Margin Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'sroiX', label: 'Mean Inclusive Export SROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Waqf & Islamic Trade-Finance Cooperatives', roleResponsibility: 'Providing asset-backed Shariah export working capital and communal abattoir facilities', coordinationCadence: 'Monthly' },
      { organization: 'Women’s Artisanal Halal Processing Guilds', roleResponsibility: 'Producing dried beef jerky, bone broth, and aged Halal cheeses cleanly for export', coordinationCadence: 'Monthly' },
      { organization: 'Digital Qurban & Village Auction Portals', roleResponsibility: 'Connecting urban sacrifice donors directly with geo-tagged smallholder herds transparently', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Share Export Price Discovery Publicly', description: 'Post live abattoir cold-weight auction prices so brokers cannot squeeze village sellers.' },
      { label: 'Deliver Traceable Photo Proof in Digital Qurban', description: 'Send urban donors exact animal weights, village origin, and meat distribution logs.' },
      { label: 'Support Women’s Safe Food-Processing Co-Ops', description: 'Fund export hygiene mini-kitchens run by village women for dried beef & Halal cheese.' },
      { label: 'Channel Waqf Surpluses Into Hygiene Infrastructure', description: 'Use Islamic endowment capital to upgrade rural municipal abattoirs for smallholders.' },
    ],
  },
  halal_dna_spectroscopy_byproducts_blueprint: {
    hypothesisLabel: 'Rapid DNA & Spectroscopy Authenticity, Tropical Grass-Fed Carcass Grading & Marbling, Niche Processed Beef (Bresaola, Jerky, Bone Broth), Halal By-Product Valorization (Gelatin, Collagen, Leather), Disease-Free Zone Unlocking, Open-Source Village Halal QA Manuals, Portable Non-Halal Lateral-Flow Strips, Artisanal Halal Cheeses & Master Global Halal-Tayyib Blueprint Hypothesis',
    sampleALabel: 'Portable Pork Lateral-Flow & NIR / Tropical Carcass Grading / Halal Gelatin & Bone Broth / Disease-Free Zone / Master Blueprint',
    sampleBLabel: 'Detection Limit 0.1% in 8 min, Carcass Revenue +28%, By-Product Valorized 96% & Export Readiness 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Chem. / Trends Food Sci.' },
      { key: 'method', label: 'Verification / Valorization', type: 'text', placeholder: 'LAMP-DNA / NIR / Gelatin / Cheese' },
      { key: 'limit', label: 'Sensitivity / Grade', type: 'text', placeholder: '0.1% LOD, 8-min strip' },
      { key: 'value', label: 'Carcass Value Δ', type: 'text', placeholder: '+28% revenue, 96% used' },
      { key: 'gap', label: 'Bottleneck', type: 'text', placeholder: 'Field reagent cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Authenticity Lab Kits, Grading & By-Products)',
      title: 'Lab / Plant, Tests or Tons Valorized, Accuracy / Recovery % & Product',
      addLabel: 'Add Halal Tech / Value Line',
      columns: [
        { key: 'htId', label: 'Assay / By-Product', type: 'text', placeholder: 'AUT-01', mono: true },
        { key: 'tstN', label: 'Monthly Tests / Tons (#)', type: 'number', placeholder: '620', min: '1' },
        { key: 'accPct', label: 'DNA / Halal Assay Sensitivity %', type: 'number', placeholder: '99.7', step: '0.1', min: '80', max: '100' },
        { key: 'valPct', label: 'Carcass & By-Product Use %', type: 'number', placeholder: '96', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Science & Value Track', type: 'select', options: ['Rapid DNA, NIR & Porcine Lateral-Flow Kits', 'Tropical Grass-Fed Carcass Grading Curves', 'Halal Gelatin, Collagen & Bone-Broth Value', 'Halal Artisanal Cheeses & Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adulteration Risk, Assay Time & Carcass Revenue)',
      title: 'Lab PCR Wait (hr), Portable Strip Wait (min), Carcass Revenue Lift % & Manuals Open',
      addLabel: 'Add Valorization Audit',
      columns: [
        { key: 'vlId', label: 'Batch / Line', type: 'text', placeholder: 'VAL-Q4', mono: true },
        { key: 'baseVal', label: 'Central Lab Assay Wait (min)', type: 'number', placeholder: '1440', step: '60', min: '10' },
        { key: 'endVal', label: 'Portable Field Strip (min)', type: 'number', placeholder: '8', step: '1', min: '1' },
        { key: 'revAdd', label: 'Total Carcass Value Lift (+%)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'opnK', label: 'Open QA Manual Users (#)', type: 'number', placeholder: '185', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'accPct', label: 'Mean Halal DNA Assay Sensitivity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Adulteration Test Time Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'valPct', label: 'Mean Non-Waste Carcass Use', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'revAdd', label: 'Mean By-Product Revenue Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Halal Forensic DNA & Spectroscopy Labs', roleResponsibility: 'Validating $2 lateral-flow porcine test strips and handheld NIR authenticity checks', coordinationCadence: 'Monthly' },
      { organization: 'Halal Gelatin, Broth & Cheese Processors', roleResponsibility: 'Converting 100% clean hides, bones, and whey into certified export nutrition products', coordinationCadence: 'Monthly' },
      { organization: 'FMD/Disease-Free Zone Vet Authorities', roleResponsibility: 'Maintaining audited compartment surveillance unlocking top-tier global beef ports', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Stop Porcine Adulteration at Port & Market Gates', description: 'Deploy fast lateral-flow checks so small buyers verify authentic beef before retail sale.' },
      { label: 'Reward Lean Grass-Fed Marbling Fairly', description: 'Design tropical tenderness and omega-3 grading instead of penalizing non-corn-lot beef.' },
      { label: 'Keep Village Slaughter QA Manuals Free', description: 'Distribute open-source HACCP & Halal hygiene guides to every small rural abattoir.' },
      { label: 'Capture 100% By-Product Revenue for Keepers', description: 'Route bone-collagen, jerky, and leather profits back through co-op patronage dividends.' },
    ],
  },
};

export function buildCluster67Config(spec: Cluster67ConfigSpec): ProjectInstrumentConfig {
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
