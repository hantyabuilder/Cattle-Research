import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster76Archetype =
  | 'waqf_zakat_heifer_sedekah_orphan_nutrition'
  | 'shariah_mudharabah_qardhul_sukuk_blended_finance'
  | 'ethical_qurban_zero_waste_halal_abattoir_ihsan'
  | 'pesantren_interfaith_land_trust_women_leadership'
  | 'faith_charity_audit_blockchain_diaspora_blueprint';

export interface Cluster76ConfigSpec {
  slug: string;
  archetype: Cluster76Archetype;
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

const ARCHETYPES: Record<Cluster76Archetype, Tpl> = {
  waqf_zakat_heifer_sedekah_orphan_nutrition: {
    hypothesisLabel: 'Perpetual Cattle Waqf Endowments for Orphan Milk, Productive Zakat Pregnant Heifers for Asnaf, Community Sedekah Susu Stunting Relief, Faith Revolving Grant SROI, Long-Term Heifer-Chain Poverty Graduation, Waqf Free Preventive Vet Clinics, Fasting-Month Protein Drives, Waqf Biogas Free Cooking Fuel for Poor Neighbors & Orphanage/Elderly Dairy Nutrition Hypothesis',
    sampleALabel: 'Perpetual Cattle Waqf / Productive Zakat Heifer Chain / Community Sedekah Susu / Waqf Free Vet Clinic / Orphanage Dairy Endowment',
    sampleBLabel: 'Poverty Graduation >=78%, Orphan Milk Coverage 100%, Endowment Principal 100% Preserved & SROI 4.2:1',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Islam. Middle East. Financ. / Voluntas' },
      { key: 'instr', label: 'Faith Endowment Instrument', type: 'text', placeholder: 'Cattle Waqf / Zakat Heifer / Sedekah Susu' },
      { key: 'target', label: 'Beneficiary Group', type: 'text', placeholder: 'Orphans / Asnaf families / Poor elders' },
      { key: 'impact', label: 'Graduation & Nutrition Δ', type: 'text', placeholder: '78% grad, SROI 4.2:1, 100% milk' },
      { key: 'gap', label: 'Endowment Drift', type: 'text', placeholder: 'Consumptive cash without herd asset' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cattle Waqf Herds, Zakat Heifer Chains, Free Clinics & Fuel)',
      title: 'Endowment / Mosque, Asnaf & Orphans Served, Principal Intact %, SROI Ratio & Track',
      addLabel: 'Add Productive Waqf & Zakat Program',
      columns: [
        { key: 'wqId', label: 'Waqf / Amil Hub', type: 'text', placeholder: 'WQF-01', mono: true },
        { key: 'benN', label: 'Asnaf Families & Orphans Nourished (#)', type: 'number', placeholder: '620', min: '1' },
        { key: 'capPct', label: 'Perpetual Waqf Capital Preserved %', type: 'number', placeholder: '100', step: '1', min: '50', max: '100' },
        { key: 'sroi', label: 'Revolving Faith-Grant SROI (x:1)', type: 'number', placeholder: '4.2', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'Philanthropic Social Track', type: 'select', options: ['Perpetual Cattle Waqf for Orphan & Elder Milk', 'Productive Zakat Heifer Chains & Poverty Exit', 'Sedekah Susu, Fasting Drives & Waqf Vet Clinics', 'Waqf Free Neighbor Biogas Fuel & Relief'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Asnaf Poverty Graduation, Milk Continuity & Asset Survival)',
      title: 'Baseline Ultra-Poor %, Post-Waqf Graduation %, Orphan Milk Regularity % & Herd Growth +% ',
      addLabel: 'Add Beneficiary Impact Metric',
      columns: [
        { key: 'bgId', label: 'Cohort / District', type: 'text', placeholder: 'ASN-26', mono: true },
        { key: 'baseVal', label: 'Pre-Asset Consumptive Aid Dependency %', type: 'number', placeholder: '88', step: '2', min: '5' },
        { key: 'endVal', label: '3-Yr Post-Heifer Aid Dependency %', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'mlkOk', label: 'Year-Round Orphan/Elder Dairy Reach %', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
        { key: 'hrdUp', label: 'Passed-On Offspring Herd Growth (+%)', type: 'number', placeholder: '64', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'benN', label: 'Asnaf & Orphans Served by Endowments', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Long-Term Aid Dependency Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'capPct', label: 'Mean Perpetual Endowment Capital Held', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'sroi', label: 'Mean Faith Revolving Grant SROI', unit: ':1', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Certified Nazir Waqf & Zakat Amil Boards', roleResponsibility: 'Safeguarding perpetual herd assets while routing net milk & calf surpluses strictly to beneficiaries', coordinationCadence: 'Quarterly' },
      { organization: 'Mosque, Church & Temple Nutrition Stewards', roleResponsibility: 'Distributing weekly fresh Sedekah Susu, elder care cartons, and fasting-month protein cleanly', coordinationCadence: 'Weekly' },
      { organization: 'Waqf Preventive Veterinary & Biogas Teams', roleResponsibility: 'Delivering free heifer vaccines, pregnancy checks, & piped cooking methane to poor neighbors', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Never Liquidate Perpetual Waqf Breeding Stock for Short Cash', description: 'Distribute sustainable milk yields, compost profits, and surplus offspring while keeping core capital forever.' },
      { label: 'Pair Zakat Heifer Transfers with 12-Month Vet & Feed Mentorship', description: 'Ensure indigent *asnaf* recipients succeed cleanly without suffering stressful calf loss.' },
      { label: 'Deliver Orphanage & Elder Milk Unconditionally Without Proselytism', description: 'Honor universal human compassion across every hungry neighborhood child and elder.' },
      { label: 'Pipe Surplus Waqf Farm Biogas to Poor Neighbors Free of Charge', description: 'Share clean household cooking fuel around the endowment estate with dignity.' },
    ],
  },
  shariah_mudharabah_qardhul_sukuk_blended_finance: {
    hypothesisLabel: 'Shariah-Compliant Mudharabah & Musyarakah Fattening Pools, Qardhul Hasan Interest-Free Microfinance, Waqf-Backed Low-Cost Cold-Chain Infrastructure, Faith-Aligned Halal Dairy ESG Funds, Blended Zakat-Commercial Capital Stacks, Cross-Border Islamic Pastoralist Finance, Endowment Capital Preservation vs. Impact, Waqf Solar Market Cold-Storage, Faith Literacy vs. Predatory Debt, Sukuk-Financed Dairy Self-Sufficiency & Public-Private-Waqf Abattoirs Hypothesis',
    sampleALabel: 'Mudharabah Fattening Pool / Qardhul Hasan Microfinance / Waqf Cold-Chain Lease / Green Dairy Sukuk / Blended Zakat-Commercial Stack',
    sampleBLabel: 'Predatory Loan-Shark Debt -86%, Repayment Rate >=97%, Co-Op Lease Fee -55% & Blended Capital Cost -48%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Pac.-Basin Financ. J. / J. Islam. Account.' },
      { key: 'struct', label: 'Islamic / Faith Finance Model', type: 'text', placeholder: 'Mudharabah / Qardhul Hasan / Sukuk' },
      { key: 'asset', label: 'Real-Economy Backing', type: 'text', placeholder: 'Fattening / Solar cold hub / Mini-abattoir' },
      { key: 'metric', label: 'Debt & Return Δ', type: 'text', placeholder: 'Loan-shark -86%, Repay 97%' },
      { key: 'gap', label: 'Risk Sharing', type: 'text', placeholder: 'Disease-loss liability allocation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mudharabah Pools, Qardhul Hasan, Sukuk & Blended Stacks)',
      title: 'Fund / Pool, Smallholders Financed, Repayment Rate %, Predatory Debt Cut % & Structure',
      addLabel: 'Add Faith-Aligned Capital Pool',
      columns: [
        { key: 'ffId', label: 'Sukuk / Pool', type: 'text', placeholder: 'SHF-01', mono: true },
        { key: 'frmN', label: 'Smallholders & Co-Ops Financed (#)', type: 'number', placeholder: '380', min: '1' },
        { key: 'repPct', label: 'Benevolent / Mudharabah Repayment %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
        { key: 'dbtCut', label: 'Predatory Moneylender Debt Cut %', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Social Finance Architecture', type: 'select', options: ['Mudharabah & Musyarakah Cattle Pools', 'Qardhul Hasan Interest-Free & Literacy Training', 'Waqf Cold-Chain, Solar Market Storage & PPWP', 'Halal Dairy ESG, Sukuk & Blended Zakat Stacks'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Capital Cost Reduction, Infrastructure Lease & Risk-Share Fairness)',
      title: 'Loan-Shark / Conventional Cost %, Faith Capital Cost %, Lease Discount % & Farmer Margin +%',
      addLabel: 'Add Financial Justice Audit',
      columns: [
        { key: 'fnId', label: 'Contract / Co-Op', type: 'text', placeholder: 'FIN-01', mono: true },
        { key: 'baseVal', label: 'Informal Loan-Shark / Lease Burden (% yr)', type: 'number', placeholder: '48', step: '2', min: '2' },
        { key: 'endVal', label: 'Qardhul / Waqf-Backed Burden (% yr)', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'lseCut', label: 'Waqf Cold-Chain & Abattoir Fee Cut %', type: 'number', placeholder: '55', step: '2', min: '0', max: '95' },
        { key: 'mrgUp', label: 'Smallholder Net Retained Profit (+%)', type: 'number', placeholder: '38', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farmers Freed via Interest-Free Capital', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Rural Financing Cost Burden Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'repPct', label: 'Mean Shariah Pool Repayment Integrity', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'mrgUp', label: 'Mean Farmer Retained Profit Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Shariah Microfinance & Baitul Maal Co-Ops', roleResponsibility: 'Originating interest-free Qardhul Hasan working loans and fair Mudharabah profit splits', coordinationCadence: 'Monthly' },
      { organization: 'Green Dairy Sukuk & Waqf Infrastructure Trusts', roleResponsibility: 'Financing shared solar village chillers, market cold rooms, & modern PPWP halal abattoirs', coordinationCadence: 'Quarterly' },
      { organization: 'Faith-Based Household Financial Counselors', roleResponsibility: 'Teaching debt-free farm bookkeeping alongside sermon-backed savings literacy', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Share Uninsured Natural Disaster Losses Under Genuine Mudharabah', description: 'Never saddle a smallholder with full debt if documented disease or flood kills cattle fairly.' },
      { label: 'Eliminate Hidden Administrative Fees Disguising High Interest', description: 'Keep Qardhul Hasan strictly zero-interest with transparent actual service-cost recovery only.' },
      { label: 'Anchor Halal ESG Dairy Funds on Measurable Methane & Welfare KPIs', description: 'Require grazing ecology, waste biogas, & fair wages alongside pork-free slaughter rules.' },
      { label: 'Lease Waqf Cold Hubs Preferentially to Landless & Women Co-Ops', description: 'Prevent wealthy cattle traders from capturing low-cost philanthropic market storage.' },
    ],
  },
  ethical_qurban_zero_waste_halal_abattoir_ihsan: {
    hypothesisLabel: 'Ethical Qurban (Eid al-Adha) Direct Smallholder Chains, Retort/Canned Qurban Beef Humanitarian Relief, Ihsan Animal Welfare Standards in Religious Slaughter & Transport, Local Qurban Village Economic Multipliers, Zero-Waste Qurban Hides/Bones/Offal Hubs & Disaster-Response Zakat Post-Flood Reserves Hypothesis',
    sampleALabel: 'Direct Smallholder Qurban Chain / Canned Retort Qurban Beef / Ihsan Welfare Slaughter / Zero-Waste Qurban Hub / Post-Flood Zakat Reserve',
    sampleBLabel: 'Village Smallholder Multiplier ×2.1, Meat Retort Shelf 24 Mo, Offal/Hide Valorization 98% & Ihsan Stress Score 96%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / J. Halal Stud.' },
      { key: 'practice', label: 'Ethical Qurban / Ihsan Practice', type: 'text', placeholder: 'Direct farm / Retort beef / Zero-waste / Ihsan' },
      { key: 'welfare', label: 'Welfare & Hygiene Protocol', type: 'text', placeholder: 'Rested pre-slaughter / Cold-pack / Byproducts' },
      { key: 'outcome', label: 'Value & Dignity Δ', type: 'text', placeholder: 'Mult x2.1, Waste -98%, 24-mo relief' },
      { key: 'gap', label: 'Seasonal Chokepoint', type: 'text', placeholder: 'Eid week overcrowding & hide spoilage' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Direct Qurban Sourcing, Retort Beef, Zero-Waste Hubs & Ihsan)',
      title: 'Hub / Campaign, Village Bulls Sourced, Byproduct Recovery %, Ihsan Compliance % & Track',
      addLabel: 'Add Ethical Qurban & Welfare Hub',
      columns: [
        { key: 'qbId', label: 'Qurban / Hub', type: 'text', placeholder: 'QRB-01', mono: true },
        { key: 'bulN', label: 'Direct Smallholder Qurban Cattle (#)', type: 'number', placeholder: '450', min: '1' },
        { key: 'bypPct', label: 'Hides, Bones, Rumen & Offal Saved %', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
        { key: 'ihsPct', label: 'Ihsan Transport & Slaughter Pass %', type: 'number', placeholder: '96', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Ethical Qurban & Relief Pillar', type: 'select', options: ['Direct Smallholder Sourcing & Village Multiplier', 'Retort-Pouched & Canned Year-Round Qurban Relief', 'Ihsan Low-Stress Handling, Transport & Slaughter', 'Zero-Waste Byproducts & Post-Flood Zakat Aid'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Spoilage/Middleman Cut, 24-Mo Humanitarian Reach & Village Gain)',
      title: 'Unregulated Broker/Waste %, Direct Ethical Loss %, Retort Relief Months & Village Cash Retain %',
      addLabel: 'Add Qurban & Relief Audit',
      columns: [
        { key: 'qaId', label: 'Campaign / Site', type: 'text', placeholder: 'EID-26', mono: true },
        { key: 'baseVal', label: 'Broker Spread & Offal Waste %', type: 'number', placeholder: '38', step: '2', min: '1' },
        { key: 'endVal', label: 'Audited Direct Zero-Waste Loss %', type: 'number', placeholder: '3', step: '1', min: '0' },
        { key: 'retMo', label: 'Retort Qurban Humanitarian Shelf Life (mo)', type: 'number', placeholder: '24', step: '2', min: '1' },
        { key: 'vilRet', label: 'Village Economy Retention Share %', type: 'number', placeholder: '88', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'bulN', label: 'Direct Smallholder Qurban Cattle Purchased', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Broker Extraction & Byproduct Waste Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'bypPct', label: 'Mean Hides, Bones & Offal Recovery', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'ihsPct', label: 'Mean Ihsan Animal Welfare Audit Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Direct Village Qurban Smallholder Co-Ops', roleResponsibility: 'Raising rested vaccinated bulls locally with full ear-tag donor traceability', coordinationCadence: 'Seasonal' },
      { organization: 'Halal Abattoir & Retort-Pouch Food Techs', roleResponsibility: 'Canning surplus seasonal Qurban beef cleanly for year-round disaster & famine relief', coordinationCadence: 'Seasonal' },
      { organization: 'Ihsan Animal Welfare & Tannery Guilds', roleResponsibility: 'Enforcing shaded trucks, calm handling, razor knives, & instant hide salting/composting', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Honor True Ihsan Kindness at Every Step of Transport & Slaughter', description: 'Ban cramped trucks, tail-twisting, dull blades, and slaughtering in sight of waiting cattle.' },
      { label: 'Process Hides, Bones, and Rumen Within 6 Hours for Community Value', description: 'Eliminate foul post-Eid creek dumping by salting hides and co-composting paunch waste.' },
      { label: 'Route Qurban Cattle Orders Directly to Rural Smallholders', description: 'Keep donor funds enriching village keepers rather than urban seasonal speculators.' },
      { label: 'Audit Retort-Pouched Humanitarian Beef for Zero-Spoilage Safety', description: 'Follow strict thermal sterilization curves so disaster rations last 24 months safely.' },
    ],
  },
  pesantren_interfaith_land_trust_women_leadership: {
    hypothesisLabel: 'Mosques, Churches & Temples as Philanthropic Hubs, Inter-Faith Food Security Coalitions, Khalifah / Creation-Care Grazing Theology, Hybrid Waqf-Commercial Dairy Law, Pesantren Circular Cattle Academies, Perpetual Religious Agricultural Land Trusts, Religious Leaders Promoting Biosecurity/Vaccines, Women’s Leadership in Faith Co-Ops, Multi-Religious Village Shared Infrastructure, Youth Fellowships on Faith Estates & Idle Endowment Silvopasture Restoration Hypothesis',
    sampleALabel: 'Mosque/Church/Temple Hub / Inter-Faith Coalition / Pesantren Circular Academy / Religious Land Trust / Idle Endowment Silvopasture',
    sampleBLabel: 'Idle Endowment Ha Restored +12.8 tCO2e, Vaccine Trust +46%, Women Board Share >=45% & Youth Fellowships 85% Retained',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Worldviews / Agric. Hum. Values' },
      { key: 'hub', label: 'Faith Institution / Land Trust', type: 'text', placeholder: 'Pesantren / Inter-faith / Land trust / Women' },
      { key: 'steward', label: 'Theological / Civic Principle', type: 'text', placeholder: 'Khalifah / Creation Care / Shared peace' },
      { key: 'impact', label: 'Trust, Land & Equity Δ', type: 'text', placeholder: 'Vax +46%, Women 45%, C +12.8t' },
      { key: 'gap', label: 'Institutional Hurdle', type: 'text', placeholder: 'Hybrid commercial-waqf law ambiguity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pesantren Academies, Land Trusts, Inter-Faith & Women Leadership)',
      title: 'Estate / Faith Hub, Idle Endowment Land Restored, Women Leadership %, Vaccine Trust +% & Track',
      addLabel: 'Add Faith Estate & Cohesion Program',
      columns: [
        { key: 'feId', label: 'Estate / Coalition', type: 'text', placeholder: 'PES-01', mono: true },
        { key: 'haRest', label: 'Idle Endowment Land Restored (ha)', type: 'number', placeholder: '85', min: '1' },
        { key: 'wmnPct', label: 'Women Board & Co-Op Leadership %', type: 'number', placeholder: '46', step: '2', min: '0', max: '100' },
        { key: 'vaxUp', label: 'Sermon-Backed Herd Vaccine Uptake (+%)', type: 'number', placeholder: '46', step: '2', min: '0' },
        { key: 'kind', label: 'Stewardship & Institution Pillar', type: 'select', options: ['Pesantren Circular Academies & Youth Fellowships', 'Perpetual Religious Land Trusts & Silvopasture', 'Inter-Faith Coalitions & Shared Infrastructure', 'Khalifah Creation Care, Hybrid Law & Women Lead'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Anti-Speculation Land Hold, Social Cohesion & Eco-Restoration)',
      title: 'Speculation / Conflict Risk %, Endowment Trust Hold %, Multi-Faith Cohesion % & Soil C Gain (tCO2e/ha)',
      addLabel: 'Add Stewardship & Cohesion Metric',
      columns: [
        { key: 'ltId', label: 'Trust / Village', type: 'text', placeholder: 'TR-26', mono: true },
        { key: 'baseVal', label: 'Pre-Trust Land Loss / Vaccine Refusal %', type: 'number', placeholder: '52', step: '2', min: '2' },
        { key: 'endVal', label: 'Protected Endowment Risk Rate %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'cohOk', label: 'Multi-Religious Shared Hub Harmony %', type: 'number', placeholder: '95', step: '2', min: '0', max: '100' },
        { key: 'cGain', label: 'Silvopasture Carbon Sequestration (tCO2e/ha/yr)', type: 'number', placeholder: '12.8', step: '0.4', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haRest', label: 'Idle Religious Lands Rebuilt as Silvopasture', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Land Speculation & Vaccine Hesitancy Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'wmnPct', label: 'Mean Women Leadership in Faith Dairy Co-Ops', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'cohOk', label: 'Mean Multi-Faith Infrastructure Harmony', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Pesantren & Religious Agro-Academy Directors', roleResponsibility: 'Training rural boarding students in silvopasture, biogas, veterinary hygiene, & leadership', coordinationCadence: 'Monthly' },
      { organization: 'Inter-Faith Rural Food Security Councils', roleResponsibility: 'Co-governing village solar chillers, grazing commons, & emergency barns across congregations', coordinationCadence: 'Quarterly' },
      { organization: 'Religious Women’s Cooperative Guilds', roleResponsibility: 'Championing equitable women governance seats inside faith-backed dairy cooperatives', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Lock Endowment Lands Permanently Against Urban Real-Estate Speculation', description: 'Enshrine inalienable agricultural conservation covenants in religious endowment deeds.' },
      { label: 'Ensure Shared Faith-Funded Chillers Welcome Neighboring Faith Minorities', description: 'Make community infrastructure genuinely open to every local dairy smallholder equally.' },
      { label: 'Recognize Women as Full Co-Op Stewards Under Faith Ethics', description: 'Embed gender dignity, equal training, and transparent income sharing in cooperative bylaws.' },
      { label: 'Teach Creation Care & Khalifah Environmental Ethics Weekly', description: 'Ground manure recycling, tree planting, and animal kindness in living spiritual stewardship.' },
    ],
  },
  faith_charity_audit_blockchain_diaspora_blueprint: {
    hypothesisLabel: 'Blockchain Religious Livestock Donation Ledgers, Faith Charity Anti-Corruption Audits, Micro-Waqf Biogas Crowdfunding, Tax-Deductibility & Cross-Border Grant Law, Religious Charity Sustainability Rules, Standardized Zakat/Waqf Impact Dashboards, Ethical Beneficiary Dignity Storytelling, Century-Old Endowment Longevity, Global Faith Social-Finance Climate Potential, Political-Interference-Proof Endowment Charters, Open-Source Waqf Templates, Diaspora Repeat-Giving Drivers & Master Faith-Based Social Finance Blueprint Hypothesis',
    sampleALabel: 'Transparent Donation Ledger / Anti-Corruption Waqf Audit / Micro-Waqf Biogas App / Open Agricultural Waqf Charter / Master Faith Blueprint',
    sampleBLabel: 'Charity Leakage 0%, Audit Trust 98%, Diaspora Repeat Giving +58%, Biogas Crowdfund ×2.4 & Political Capture Proof',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Volunt. Sect. Q. / J. Bus. Ethics' },
      { key: 'gov', label: 'Transparency / Charter Tool', type: 'text', placeholder: 'Blockchain ledger / Open template / Audit' },
      { key: 'scale', label: 'Institutional Scope', type: 'text', placeholder: 'Cross-border / Century-old / National' },
      { key: 'trust', label: 'Leakage & Giving Δ', type: 'text', placeholder: 'Leak 0%, Repeat +58%, Trust 98%' },
      { key: 'gap', label: 'Governance Threat', type: 'text', placeholder: 'Elite/political board capture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Transparent Ledgers, Open Legal Templates & Charter Immunity)',
      title: 'Agency / Fund, Verified Grants Audited, Audit Trace %, Repeat Giving Lift +% & Lever',
      addLabel: 'Add Faith Governance & Audit Tool',
      columns: [
        { key: 'faId', label: 'Amil / Foundation', type: 'text', placeholder: 'AUD-01', mono: true },
        { key: 'grnN', label: 'Livestock & Biogas Grants Audited (#)', type: 'number', placeholder: '520', min: '1' },
        { key: 'trcPct', label: 'Purchase-to-Plate Ledger Verification %', type: 'number', placeholder: '100', step: '2', min: '50', max: '100' },
        { key: 'repUp', label: 'Diaspora & Retail Repeat-Giving Lift (+%)', type: 'number', placeholder: '58', step: '2', min: '0' },
        { key: 'kind', label: 'Accountability & Scale Pillar', type: 'select', options: ['Donation Ledgers & Anti-Corruption Audits', 'Micro-Waqf Biogas Crowdfund & Sustainability Rules', 'Political-Proof Charters, Longevity & Open Templates', 'Tax/Cross-Border Law, Climate Potential & Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Leakage Elimination, Administrative Efficiency & Charter Independence)',
      title: 'Opaque Leakage / Overhead %, Audited Rate %, Independent Board Immunity % & Tax Relief Pass %',
      addLabel: 'Add Endowment Governance Outcome',
      columns: [
        { key: 'gvId', label: 'Trust / Corridor', type: 'text', placeholder: 'TR-01', mono: true },
        { key: 'baseVal', label: 'Pre-Audit Charity Leakage & Overhead %', type: 'number', placeholder: '22', step: '1', min: '1' },
        { key: 'endVal', label: 'Audited Open-Ledger Overhead & Leakage %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'indOk', label: 'Political-Interference Immunity Score %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
        { key: 'ecoOk', label: 'Environmental Rule Integration %', type: 'number', placeholder: '94', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'grnN', label: 'Faith Livestock Grants Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Charity Overhead & Leakage Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'repUp', label: 'Mean Diaspora & Retail Repeat-Giving Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'indOk', label: 'Mean Political-Proof Charter Immunity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Independent Public Accountants & Shariah Auditors', roleResponsibility: 'Running annual open audits verifying ear-tags, receipts, & climate-safe animal welfare', coordinationCadence: 'Quarterly' },
      { organization: 'Diaspora & Micro-Waqf Platform Stewards', roleResponsibility: 'Connecting overseas and urban donors cleanly to village digester & heifer endowments', coordinationCadence: 'Monthly' },
      { organization: 'Endowment Legal & Tax-Reform Counsel', roleResponsibility: 'Drafting open-source political-proof waqf charters and cross-border philanthropic treaties', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Beneficiary Dignity in All Faith Fundraising Photos', description: 'Require explicit consent and portray proud village partners rather than humiliating hardship.' },
      { label: 'Bar Politicians and Campaign Donors from Controlling Waqf Boards', description: 'Elect independent community elders, farmers, and transparent auditors into endowment seats.' },
      { label: 'Mandate Zero-Deforestation & Biogas Rules Inside Faith Grants', description: 'Require religious cattle charities to advance rather than harm local ecological health.' },
      { label: 'Release Open-Source Agricultural Waqf Deeds Royalty-Free', description: 'Empower any mosque, church, temple, or village to launch perpetual endowments fast.' },
    ],
  },
};

export function buildCluster76Config(spec: Cluster76ConfigSpec): ProjectInstrumentConfig {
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
