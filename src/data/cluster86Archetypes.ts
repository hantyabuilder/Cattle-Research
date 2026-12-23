import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster86Archetype =
  | 'telemetry_credit_scoring_biometric_collateral_credit_unions'
  | 'cashless_escrow_auctions_payg_solar_supply_chain_finance'
  | 'parametric_insurtech_biometric_fraud_disaster_transfers'
  | 'rural_inclusion_women_savings_ussd_literacy_graduations'
  | 'fintech_ethics_fairness_privacy_sroi_master_blueprint';

export interface Cluster86ConfigSpec {
  slug: string;
  archetype: Cluster86Archetype;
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

const ARCHETYPES: Record<Cluster86Archetype, Tpl> = {
  telemetry_credit_scoring_biometric_collateral_credit_unions: {
    hypothesisLabel: 'Alternative Credit Scoring via Milk Delivery & Herd Telemetry, Biometric Muzzle Livestock-as-Collateral Registries, Digital Co-Op Accounting Loan Access, Automated Input-Credit Feed/Vet Vouchers, Seasonal Gestation Grace-Period Loans, Hay/Silage Warehouse-Receipt Financing, Shariah Debt-Free Cattle Crowdfunding, Co-Op Digital Credit Unions (KSP Digital), Herd-Valuation Calculators & Digitized Community Guarantee Circles (Tanggung Renteng) Hypothesis',
    sampleALabel: 'Milk-Telemetry Credit Score / Biometric Muzzle Collateral / KSP Digital Credit Union / Shariah Crowdfund / Silage Warehouse Loan',
    sampleBLabel: 'Bank Loan Approval x3.1, Default Rate <=1.8%, Interest Cut -48% & 100% Cashless Input Integrity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Financ. Rev. / World Dev.' },
      { key: 'tool', label: 'Digital Credit / Collateral Tool', type: 'text', placeholder: 'Milk credit score / Muzzle ID / Shariah / KSP' },
      { key: 'risk', label: 'Underwriting & Repayment Metric', type: 'text', placeholder: 'AUC / NPL % / Grace months / Loan size' },
      { key: 'gain', label: 'Access & Cost Δ', type: 'text', placeholder: 'Approval x3.1, NPL 1.6%, Rate -48%' },
      { key: 'gap', label: 'Rural Banking Friction', type: 'text', placeholder: 'Zero land titles & mismatched monthly EMIs' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Telemetry Scoring, Muzzle Collateral, Grace Loans, Shariah & KSP Digital)',
      title: 'Product / Co-Op ID, Smallholders Banked (#), Disbursed Portfolio ($k), Default NPL % & Model',
      addLabel: 'Add Rural Livestock Credit Product',
      columns: [
        { key: 'crId', label: 'FinTech / Co-Op ID', type: 'text', placeholder: 'FIN-C01', mono: true },
        { key: 'frmN', label: 'Landless & Smallholder Borrowers (#)', type: 'number', placeholder: '1250', min: '10' },
        { key: 'volK', label: 'Livestock Credit / Shariah Capital ($k)', type: 'number', placeholder: '920', step: '20', min: '10' },
        { key: 'nplPct', label: 'Non-Performing Loan (NPL) Default Rate %', type: 'number', placeholder: '1.6', step: '0.2', min: '0', max: '50' },
        { key: 'kind', label: 'Credit & Collateral Innovation Track', type: 'select', options: ['Milk-Telemetry Scoring & Co-Op Accounting Apps', 'Biometric Muzzle Collateral & Herd Valuation', 'Gestation Grace-Period, Silage-Receipt & Vouchers', 'Shariah Cattle FinTech, KSP Digital & Tanggung Renteng'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Loan-Shark Interest Replacement, Bank Approval Surge & Asset Growth)',
      title: 'Informal Loan-Shark Rate %/Yr, FinTech APR %/Yr, First-Time Banked % & Repayment On-Time %',
      addLabel: 'Add Smallholder Credit Impact Audit',
      columns: [
        { key: 'baId', label: 'Co-Op Cluster ID', type: 'text', placeholder: 'KSP-01', mono: true },
        { key: 'baseVal', label: 'Informal Broker / Loan-Shark Annual Rate %', type: 'number', placeholder: '72', step: '2', min: '12' },
        { key: 'endVal', label: 'Telemetry-Scored Co-Op / Shariah Rate %', type: 'number', placeholder: '11', step: '1', min: '0' },
        { key: 'newPct', label: 'Unbanked Farmers Newly Approved %', type: 'number', placeholder: '78', step: '2', min: '0', max: '100' },
        { key: 'repPct', label: 'On-Time Loan / Mudarabah Settlement %', type: 'number', placeholder: '98.4', step: '0.2', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Smallholders Accessing Formal Livestock Capital', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Effective Borrowing Cost Reduction vs. Loan Sharks Δ' },
      { kind: 'avg', source: 'upstream', key: 'nplPct', label: 'Mean Portfolio Default (NPL) Rate', unit: '%', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'repPct', label: 'Mean On-Time Repayment & Profit Share', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Dairy Co-Ops & KSP Digital Credit Unions', roleResponsibility: 'Sharing verified daily milk-liter & fat records cleanly with local lenders', coordinationCadence: 'Monthly' },
      { organization: 'Shariah Finance Boards & Rural FinTech Underwriters', roleResponsibility: 'Structuring gestation-aligned grace periods and asset-backed mudarabah contracts', coordinationCadence: 'Quarterly' },
      { organization: 'Biometric Registry & Certified Agro-Vet Stores', roleResponsibility: 'Binding digital muzzle IDs and ear-tags cleanly to cashless feed-vet input vouchers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Align Repayment Calendars With Cattle Calving & Lactation Cash Flows', description: 'Never force monthly cash repayments during dry pre-calving months that trigger distress sales.' },
      { label: 'Prevent Automated Credit Algorithms From Blacklisting Drought Victims', description: 'Separate climate shocks from borrower character through transparent weather overrides.' },
      { label: 'Keep Digital Co-Op Accounting Member-Owned Rather Than Lender-Captured', description: 'Farmers must retain portable ownership of their own credit history across competing banks.' },
      { label: 'Eliminate Hidden Fees & Predatory Compound Penalties in Mobile Lending', description: 'Display crystal-clear total repayment costs in simple local-language voice/SMS prompts.' },
    ],
  },
  cashless_escrow_auctions_payg_solar_supply_chain_finance: {
    hypothesisLabel: 'Mobile-Money Cattle Escrow Eliminating Payment Delays, Pay-As-You-Go Solar Chillers & Biogas Micro-Payments, Cashless Bulk-Milk Payout Savings, P2P Impact Lending to Co-Ops, Blended-Finance Bank De-Risking, Digital Cattle Auctions with Instant Settlement, Village Milk-Processor Supply-Chain Finance, Open-Source Co-Op Banking Software, Multi-Currency Impact Fund Hedging & Open-Banking APIs to National Ag-Banks Hypothesis',
    sampleALabel: 'Mobile Cattle Escrow / PAYG Solar Chiller / Instant Digital Auction / Blended-Finance Facility / Open-Banking Co-Op API',
    sampleBLabel: 'Payment Delay 0 Days, Cash-Handling Cost -78%, Working Capital x3.4 & Solar Capex Barrier -85%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Rural Stud. / Electron. Commer. Res.' },
      { key: 'rail', label: 'Payment / Escrow / Capital Rail', type: 'text', placeholder: 'Mobile escrow / PAYG solar / Auction / Blended' },
      { key: 'kpi', label: 'Settlement & Liquidity KPI', type: 'text', placeholder: 'T+0 settle / Cost -% / Leverage ratio' },
      { key: 'gain', label: 'Velocity & Cost Δ', type: 'text', placeholder: 'Delay -100%, Cash cost -78%, Cap x3.4' },
      { key: 'gap', label: 'Payment Friction', type: 'text', placeholder: '45-day buyer IOUs & cash-transit theft' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cattle Escrows, PAYG Solar Chillers, Instant Auctions & Blended-Finance Rails)',
      title: 'Platform / Hub ID, Transactions/Units (#), Digital Volume ($k), Fee/Cost Cut % & Track',
      addLabel: 'Add Cashless & Capital Rail',
      columns: [
        { key: 'pyId', label: 'Platform / Rail ID', type: 'text', placeholder: 'PAY-01', mono: true },
        { key: 'txN', label: 'Cashless Livestock Payouts / PAYG Units (#)', type: 'number', placeholder: '4800', min: '10' },
        { key: 'volK', label: 'Annual Settled Value or Blended Pool ($k)', type: 'number', placeholder: '2400', step: '50', min: '10' },
        { key: 'cstCut', label: 'Cash-Handling & Transaction Cost Cut %', type: 'number', placeholder: '78', step: '2', min: '5', max: '99' },
        { key: 'kind', label: 'Digital Payments & Capital Mobilization Track', type: 'select', options: ['Mobile Cattle Escrow & Instant Digital Auctions', 'PAYG Solar Chillers, Biogas & Cashless Milk Payouts', 'Village Processor Supply-Chain & P2P Impact Lending', 'Blended-Finance Risk Facilities, Hedging & Open APIs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Settlement Wait Time Drop, Commercial Bank Crowding-In & Broker Spread Cut)',
      title: 'Baseline Payout Wait (Days), Instant Rail Wait (Days), Private Capital Mobilized (x) & Fraud %',
      addLabel: 'Add Settlement Speed & Leverage Audit',
      columns: [
        { key: 'stId', label: 'Market / Co-Op Hub', type: 'text', placeholder: 'STL-01', mono: true },
        { key: 'baseVal', label: 'Baseline Buyer / Auction Payout Delay (Days)', type: 'number', placeholder: '28', step: '2', min: '1' },
        { key: 'endVal', label: 'Mobile Escrow / Instant Rail Delay (Days)', type: 'number', placeholder: '0.2', step: '0.1', min: '0' },
        { key: 'levX', label: 'Blended-Finance Private Capital Multiplier (x)', type: 'number', placeholder: '4.5', step: '0.2', min: '1' },
        { key: 'frdPct', label: 'Verified Zero-Fraud Clean Settlement Rate %', type: 'number', placeholder: '99.7', step: '0.1', min: '80', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volK', label: 'Digital Livestock Value & Capital Settled ($k)', unit: 'k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Farmer Payout Wait-Time Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'cstCut', label: 'Mean Transaction & Cash-Handling Cost Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'levX', label: 'Mean Blended-Finance Commercial Leverage', unit: 'x', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Mobile Money Operators & Rural Payment Switches', roleResponsibility: 'Running instant escrow release upon verified cattle weighbridge & veterinary handoff', coordinationCadence: 'Monthly' },
      { organization: 'PAYG Clean-Tech Vendors & Milk Co-Ops', roleResponsibility: 'Deducting solar chiller & biogas micro-installments automatically from clean milk liters', coordinationCadence: 'Monthly' },
      { organization: 'National Agricultural Banks & Impact Hedge Funds', roleResponsibility: 'Deploying open-banking APIs and first-loss blended guarantees into rural dairy unions', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Farmers Receive Payment Simultaneously With Cattle Handover', description: 'Escrow smart-locks must never release animal ownership papers before funds clear to farmer.' },
      { label: 'Protect PAYG Solar Hardware Owners From Harsh Remote Lockouts in Droughts', description: 'Allow flexible seasonal micro-payment pauses during verified drought or disease dips.' },
      { label: 'Keep Open-Source Co-Op Banking Software Free From Vendor Lock-In Fees', description: 'Publish core co-op ledger standards so village unions can switch tech providers freely.' },
      { label: 'Absorb FX Currency Volatility at Impact-Fund Level, Never Passing It to Farmers', description: 'Price smallholder livestock loans strictly in local currency using blended FX hedging.' },
    ],
  },
  parametric_insurtech_biometric_fraud_disaster_transfers: {
    hypothesisLabel: 'Parametric Weather-Index Wallet Micro-Insurance, Automated Satellite Drought/Flood Cash Transfers, Blockchain Carbon-Credit Farmer Wallets, Dynamic Biosecurity/Low-Emission Interest Discounts, Regulatory Sandboxes for InsurTech/Leasing, Timestamped GPS-Biometric Fraud Prevention, Instant Insurance Payouts Preventing Distress Sales & Transparent Donor Grant-Tracking Wallets Hypothesis',
    sampleALabel: 'Parametric Wallet Insurance / Satellite Disaster Trigger / GPS-Biometric Claim Verification / Eco-Interest Discount / Grant Wallet',
    sampleBLabel: 'Claim Payout <=72h, Fraud Cut -94%, Distress Herd Sales -86% & Grant Overhead <3%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Geneva Pap. Risk Insur. / Clim. Dev.' },
      { key: 'ins', label: 'InsurTech / Carbon / Grant Mechanism', type: 'text', placeholder: 'Parametric / Satellite cash / GPS claim / Carbon' },
      { key: 'check', label: 'Trigger & Verification Signal', type: 'text', placeholder: 'NDVI-CHIRPS / Muzzle GPS / Biosecurity audit' },
      { key: 'gain', label: 'Speed & Fraud Cut Δ', type: 'text', placeholder: 'Payout <72h, Fraud -94%, Distress -86%' },
      { key: 'gap', label: 'Insurance Trust Gap', type: 'text', placeholder: '6-month claim delays & fake-death moral hazard' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Parametric Triggers, Biometric Claims, Carbon Wallets & Eco-Rate Discounts)',
      title: 'Policy / Wallet ID, Covered Herds (#), Payout / Carbon / Grant ($k), Eco-Discount (bps) & Track',
      addLabel: 'Add InsurTech & Verified Wallet Track',
      columns: [
        { key: 'inId', label: 'Program / Policy ID', type: 'text', placeholder: 'INS-01', mono: true },
        { key: 'hrdN', label: 'Protected Smallholder Herds & Wallets (#)', type: 'number', placeholder: '3400', min: '20' },
        { key: 'payK', label: 'Parametric Payouts / Carbon / Grants Settled ($k)', type: 'number', placeholder: '680', step: '20', min: '5' },
        { key: 'bpsD', label: 'Verified Low-Emission/Biosecure Rate Cut (bps)', type: 'number', placeholder: '250', step: '25', min: '0' },
        { key: 'kind', label: 'InsurTech, Trigger & Green-Wallet Track', type: 'select', options: ['Parametric Weather Wallet & Satellite Relief', 'GPS-Biometric Fraud Guard & Distress Prevention', 'Blockchain Carbon-Credit & Donor Grant Wallets', 'Dynamic Biosecurity Interest & InsurTech Sandbox'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Claim Settlement Speedup, Ghost-Claim Elimination & Distress Sale Drop)',
      title: 'Baseline Claim Days, Automated Payout Days, Distress Sale Cut % & Donor Traceability %',
      addLabel: 'Add InsurTech Speed & Integrity Audit',
      columns: [
        { key: 'clId', label: 'Province / Sandbox', type: 'text', placeholder: 'SBX-01', mono: true },
        { key: 'baseVal', label: 'Manual Paper Insurance Claim Wait (Days)', type: 'number', placeholder: '115', step: '5', min: '5' },
        { key: 'endVal', label: 'Satellite/Biometric Automated Payout Wait (Days)', type: 'number', placeholder: '2.5', step: '0.5', min: '0' },
        { key: 'dstCut', label: 'Post-Epidemic/Drought Distress Cattle Sale Cut %', type: 'number', placeholder: '86', step: '2', min: '10', max: '100' },
        { key: 'trcOk', label: 'End-to-End Farmer Carbon/Grant Dollar Receipt %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Herds Shielded by Digital InsurTech & Wallets', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Insurance & Disaster Relief Payout Wait Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'dstCut', label: 'Mean Post-Crisis Distress Herd Liquidation Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'trcOk', label: 'Mean Verified Dollar Delivery to Farmers', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Central Bank FinTech Sandboxes & Micro-Insurers', roleResponsibility: 'Approving parametric satellite triggers and livestock muzzle-ID claim settlements', coordinationCadence: 'Quarterly' },
      { organization: 'Earth-Observation & Humanitarian Relief Agencies', roleResponsibility: 'Streaming flood/drought triggers straight into verified farmer mobile money wallets', coordinationCadence: 'Monthly' },
      { organization: 'Carbon MRV Registries & Philanthropic Donors', roleResponsibility: 'Auditing direct farmer receipt of methane-reduction & grazing carbon payouts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Audit Satellite Basis Risk Annually So No Stricken Village Goes Unpaid', description: 'Combine remote-sensing indices with rapid local vet verification overrides during blind spots.' },
      { label: 'Pass >=85% of Carbon Credit Sales Directly to Herd & Soil Stewards', description: 'Publish smart-contract splits preventing broker intermediaries from skimming rural carbon income.' },
      { label: 'Never Punish Illiterate Farmers With Rigid GPS Claim App Rejection', description: 'Authorize trained village agents to submit free biometric claims when phones lack signal.' },
      { label: 'Protect Disaster Cash Transfers From Automatic Bank Loan Garnishment', description: 'Emergency feed relief must buy hay and medicine first, never auto-swept by debt collectors.' },
    ],
  },
  rural_inclusion_women_savings_ussd_literacy_graduations: {
    hypothesisLabel: 'Women-Focused Nutrition-Ringfenced Mobile Savings, Bundled Credit-Insurance-Extension Apps, Digital Financial Literacy Against Debt, Rural FinTech Agents for Elderly Herders, Micro-Pension & Healthcare Auto-Deductions, Offline USSD/SMS Pastoralist Banking, Digital Price Feeds Lifting Repayment, Feed-Reserve Behavioral Savings Nudges, Landless Caretaker Graduation to Ownership, Migrant Cattle Remittances & Telecom Zero-Rated Apps Hypothesis',
    sampleALabel: 'Women’s Nutrition Savings / Offline USSD Pastoral Banking / Rural FinTech Agent / Landless Ownership Graduation / Zero-Rated App',
    sampleBLabel: 'Women Savings +64%, Offline USSD Reach 94%, Landless Graduation +42% & Over-Indebtedness -71%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gend. Technol. Dev. / Inf. Technol. Dev.' },
      { key: 'inc', label: 'Inclusion & Literacy Channel', type: 'text', placeholder: 'Women wallet / USSD / Agent / Caretaker ledger' },
      { key: 'reach', label: 'Access & Behavioral Indicator', type: 'text', placeholder: 'Zero-data % / Child diet / Dry reserve / Own' },
      { key: 'gain', label: 'Inclusion & Wealth Δ', type: 'text', placeholder: 'Savings +64%, Debt -71%, Graduate +42%' },
      { key: 'gap', label: 'Exclusion Barrier', type: 'text', placeholder: '2G feature phones, illiteracy & spouse diversion' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Women’s Wallets, Offline USSD, FinTech Agents, Caretakers & Migrant Channels)',
      title: 'Channel / Cohort ID, Marginal Herders Reached (#), Ringfenced Savings ($k), Graduate % & Track',
      addLabel: 'Add Rural Financial Inclusion Program',
      columns: [
        { key: 'incId', label: 'Cohort / Channel ID', type: 'text', placeholder: 'INC-01', mono: true },
        { key: 'usrN', label: 'Women, Elderly & Pastoral Users Reached (#)', type: 'number', placeholder: '2800', min: '20' },
        { key: 'savK', label: 'Ringfenced Nutrition/Health/Feed Savings ($k)', type: 'number', placeholder: '410', step: '10', min: '5' },
        { key: 'grdPct', label: 'Landless Caretakers Graduating to Herd Owners %', type: 'number', placeholder: '42', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Last-Mile Human & Digital Inclusion Track', type: 'select', options: ['Women’s Nutrition Savings, Micro-Pension & Health', 'Offline USSD/SMS Pastoralist & Zero-Rated Telecom', 'Rural FinTech Agents & Debt-Prevention Literacy', 'Caretaker Ownership Records, Feed Nudges & Remit'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Over-Indebtedness Drop, Offline USSD Reach & Women Income Control)',
      title: 'Baseline Unbanked/Debt-Distress %, Post-Program Rate %, USSD Reach % & Women Control %',
      addLabel: 'Add Rural Financial Inclusion Audit',
      columns: [
        { key: 'inId', label: 'District / Tribe ID', type: 'text', placeholder: 'DST-01', mono: true },
        { key: 'baseVal', label: 'Baseline Excluded / Over-Indebted Herders %', type: 'number', placeholder: '68', step: '2', min: '10' },
        { key: 'endVal', label: 'Post-Agent & USSD Inclusion Distress Rate %', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'usdOk', label: 'Zero-Internet 2G USSD & Voice Banking Success %', type: 'number', placeholder: '94', step: '1', min: '40', max: '100' },
        { key: 'wmnPct', label: 'Milk Income Ring-Fenced by Women for Nutrition %', type: 'number', placeholder: '82', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'usrN', label: 'Excluded Herders & Women Digitally Included', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Rural Exclusion & Over-Indebtedness Drop Δ' },
      { kind: 'avg', source: 'downstream', key: 'usdOk', label: 'Mean Offline 2G USSD/SMS Banking Reliability', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'wmnPct', label: 'Mean Women-Controlled Household Dairy Savings', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Telecom Operators & National Dairy Federations', roleResponsibility: 'Whitelisting zero-rated USSD menus and SMS market-price alerts in dead zones', coordinationCadence: 'Quarterly' },
      { organization: 'Women’s Dairy Self-Help & Village Agent Guilds', roleResponsibility: 'Helping elderly & semi-literate keepers use voice-guided savings & pension pockets', coordinationCadence: 'Monthly' },
      { organization: 'Migrant Worker & Landless Caretaker Associations', roleResponsibility: 'Verifying digital calf-sharing & remittance trails converting caretaking labor into ownership', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Design Every Essential Banking Feature for Basic 2G Feature Phones First', description: 'Never lock impoverished pastoralists out behind expensive smartphone apps or mobile data.' },
      { label: 'Protect Women’s Mobile Dairy Wallets With Private PIN & Family Diplomacy Support', description: 'Empower mothers to ring-fence milk earnings safely for child milk, eggs, and schooling.' },
      { label: 'Audit Rural FinTech Agents So Elders Never Pay Unofficial Cash Commissions', description: 'Enforce transparent posted fee charts and audio transaction receipts for every deposit.' },
      { label: 'Use Digital Price Transparency to Break Predatory Middleman Information Gaps', description: 'Broadcast fair daily liveweight cattle & milk prices freely to every farmer phone.' },
    ],
  },
  fintech_ethics_fairness_privacy_sroi_master_blueprint: {
    hypothesisLabel: 'Algorithmic Bias & Fairness Audits in Rural Lending, Cybersecurity & Fraud Consumer Protection, Farmer Data Privacy & Monetization Consent Governance, SROI of Digital Financial Inclusion on Herd Growth, Interoperability of National Digital IDs & Livestock Registries, Banked vs. Unbanked Village Wealth Accumulation, Smallholder Cost-per-Liter Margin Dashboards, Anti-Predatory Digital Interest Caps, Global FinTech Innovation Challenges & Master Rural Livestock FinTech Blueprint Hypothesis',
    sampleALabel: 'Algorithmic Fairness Audit / Farmer Data Consent / Smallholder Margin Dashboard / Digital Inclusion SROI / Master FinTech Blueprint',
    sampleBLabel: 'Subgroup Bias Parity >=97%, Predatory APR 0%, Herd Wealth +54% & SROI 4.6:1',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dev. Econ. / AI Ethics' },
      { key: 'gov', label: 'FinTech Ethics, Dashboard & SROI Track', type: 'text', placeholder: 'Bias audit / Consent / Margin app / SROI / ID' },
      { key: 'metric', label: 'Fairness, Privacy & Wealth Metric', type: 'text', placeholder: 'Disparate impact / Opt-in % / Cost/L / SROI' },
      { key: 'gain', label: 'Protection & Wealth Δ', type: 'text', placeholder: 'Parity 97%, Cost/L -18%, Wealth +54%' },
      { key: 'gap', label: 'Digital Governance Threat', type: 'text', placeholder: 'Hidden gender bias & predatory 120% FinTech loans' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fairness Audits, Data Privacy, Margin Dashboards, National IDs & SROI)',
      title: 'Audit / System ID, Co-Ops Protected (#), Inclusion SROI (x:1), Herd Wealth Gain % & Track',
      addLabel: 'Add FinTech Governance & SROI Study',
      columns: [
        { key: 'fgId', label: 'System / Audit ID', type: 'text', placeholder: 'GOV-F01', mono: true },
        { key: 'copN', label: 'Co-Ops & Digital Portfolios Audited (#)', type: 'number', placeholder: '85', min: '5' },
        { key: 'sroiX', label: 'Digital Inclusion Social Return (SROI x:1)', type: 'number', placeholder: '4.6', step: '0.2', min: '0.5' },
        { key: 'wlthPct', label: 'Banked vs. Unbanked Village Herd Wealth Gain %', type: 'number', placeholder: '54', step: '2', min: '0', max: '150' },
        { key: 'kind', label: 'FinTech Governance, Analytics & Synthesis', type: 'select', options: ['Algorithmic Bias Audits & Anti-Predatory Rate Caps', 'Cybersecurity, Consumer Fraud Guard & Data Consent', 'National ID Interoperability & Cost/Liter Dashboards', 'Digital Inclusion SROI & Master FinTech Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Subgroup Bias & Predatory APR Elimination, Privacy & Margin Mastery)',
      title: 'Unfair/Predatory Lending %, Post-Audit Rate %, Demographic Fairness % & Consent Compliance %',
      addLabel: 'Add FinTech Fairness & Wealth Audit',
      columns: [
        { key: 'auId', label: 'Regulator / Region', type: 'text', placeholder: 'REG-01', mono: true },
        { key: 'baseVal', label: 'Baseline Predatory/Biased Credit Exclusion %', type: 'number', placeholder: '44', step: '2', min: '5' },
        { key: 'endVal', label: 'Post-Audit Fair & Capped Residual Exclusion %', type: 'number', placeholder: '3', step: '1', min: '0' },
        { key: 'prtyOk', label: 'Gender/Smallholder Algorithmic Fairness Parity %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
        { key: 'cnsOk', label: 'Informed Farmer Data-Consent & Security Score %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'copN', label: 'Rural Co-Ops & Lending Engines Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Biased & Predatory Digital Lending Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sroiX', label: 'Mean Digital Financial Inclusion SROI', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'prtyOk', label: 'Mean Algorithmic Credit Fairness Parity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Financial Consumer Protection & FinTech Regulators', roleResponsibility: 'Enforcing plain-language APR caps, cybersecurity audits, and zero-harassment collection', coordinationCadence: 'Quarterly' },
      { organization: 'Farmer Data Trusts & Cooperative Federations', roleResponsibility: 'Vetoing unauthorized resale of farm telemetry and licensing consent dividends back to villages', coordinationCadence: 'Monthly' },
      { organization: 'National Digital ID & Ag-Development Finance Teams', roleResponsibility: 'Connecting single KYC rails cleanly to smallholder cost-per-liter profit dashboards', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Outlaw Predatory >30% APR Digital Micro-Loans Disguised as Daily Fees', description: 'Protect rural cattle keepers from instant smartphone debt traps and shame-calling apps.' },
      { label: 'Require Explicit Revocable Consent Before Monetizing Farm Telemetry Data', description: 'Smallholders own their milk, grazing, and credit records and share in any analytics revenue.' },
      { label: 'Test Every Credit-Scoring Model for Hidden Gender, Age, or Remote-Village Bias', description: 'Mandate independent fairness audits before deploying automated rural underwriting.' },
      { label: 'Equip Farmers With Simple Cost-per-Liter Tools Alongside Every Loan Offer', description: 'Responsible FinTech teaches unit profitability first rather than pushing blind leverage.' },
    ],
  },
};

export function buildCluster86Config(spec: Cluster86ConfigSpec): ProjectInstrumentConfig {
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
