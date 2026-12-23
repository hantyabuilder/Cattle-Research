import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster69Archetype =
  | 'outcomes_bonds_blended_firstloss_capital'
  | 'carbon_forwards_insetting_biochar_soc_mrv'
  | 'waqf_sukuk_endowments_dual_entity_foundations'
  | 'fintech_pay_as_you_chill_crowdfunding_escrow'
  | 'sroi_tca_policy_school_alignment_blueprint';

export interface Cluster69ConfigSpec {
  slug: string;
  archetype: Cluster69Archetype;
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

const ARCHETYPES: Record<Cluster69Archetype, Tpl> = {
  outcomes_bonds_blended_firstloss_capital: {
    hypothesisLabel: 'Stunting-Outcome Philanthropy Contracts, Sovereign Green Livestock Bonds, Methane-Additive Development Impact Bonds (DIBs), Blended Bank Loan Guarantees, First-Loss Philanthropic Pools, Pay-for-Success Water Contracts, Biodiversity-Linked Rate Discounts, Parametric Disaster Herd Bonds, Tiered Capital Stacks, Credit-Guarantee Youth Loans, Contingent FMD Credit Lines & Standardized Co-Op Term Sheets Hypothesis',
    sampleALabel: 'Outcomes Contract / Sovereign Green Bond / Methane DIB / First-Loss Pool / Biodiversity Rate Discount / FMD Contingent Credit',
    sampleBLabel: 'Commercial Debt Mobilized 4.2×, Interest Spread Cut -420 bps, Stunting Drop Verified & Co-Op Default <1.2%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / J. Sustain. Finance' },
      { key: 'instrument', label: 'Outcome / Blended Tool', type: 'text', placeholder: 'DIB / First-Loss / Sukuk / Green Bond' },
      { key: 'capital', label: 'Capital Stack', type: 'text', placeholder: '20% grant + 80% private debt' },
      { key: 'leverage', label: 'Crowd-In & Spread Δ', type: 'text', placeholder: '4.2× crowd-in, -420 bps' },
      { key: 'gap', label: 'Structuring Risk', type: 'text', placeholder: 'Verification cost / FX' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (DIBs, Blended Guarantees & Capital Stacks)',
      title: 'Facility / Bond, Capital Raised ($M), Crowd-In Leverage ×, Spread Drop & Track',
      addLabel: 'Add Impact Facility',
      columns: [
        { key: 'bfId', label: 'Facility / Bond', type: 'text', placeholder: 'DIB-01', mono: true },
        { key: 'capM', label: 'Total Capital Mobilized ($M)', type: 'number', placeholder: '18.5', step: '0.5', min: '0.5' },
        { key: 'levX', label: 'Private Leverage Ratio (×)', type: 'number', placeholder: '4.2', step: '0.2', min: '1' },
        { key: 'defPct', label: 'Verified Co-Op Default %', type: 'number', placeholder: '1.1', step: '0.1', min: '0', max: '50' },
        { key: 'kind', label: 'Financial Structure', type: 'select', options: ['Outcomes Contracts & Methane-Abatement DIBs', 'Sovereign Green Bonds & Tiered Capital Stacks', 'First-Loss Pools & Youth Credit Guarantees', 'Biodiversity Loans, Water Pay-Success & FMD Lines'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Interest Burden Drop & Verified Social Outcomes)',
      title: 'Unblended Interest/Risk %, Blended Rate %, Outcome Pass % & Rural SROI (×)',
      addLabel: 'Add Facility Audit',
      columns: [
        { key: 'faId', label: 'Tranche / Year', type: 'text', placeholder: 'TRN-Y2', mono: true },
        { key: 'baseVal', label: 'Unblended Loan APR (%)', type: 'number', placeholder: '18.5', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Blended Concessional APR (%)', type: 'number', placeholder: '7.2', step: '0.2', min: '0' },
        { key: 'outPct', label: 'Outcome Trigger Achievement %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'sroiX', label: 'Verified Impact SROI (×)', type: 'number', placeholder: '5.1', step: '0.2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Blended Impact Capital Pool', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'levX', label: 'Mean Private Capital Leverage', unit: '×', digits: 1 },
      { kind: 'mean_diff', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Rural Co-Op Interest Rate Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'outPct', label: 'Mean Outcome Trigger Success', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'First-Loss Philanthropic & DFI Underwriters', roleResponsibility: 'Absorbing subordinated risk layers so domestic commercial banks lend cheaply to co-ops', coordinationCadence: 'Quarterly' },
      { organization: 'Independent Outcomes Verifiers (HAZ / CH4)', roleResponsibility: 'Auditing anthropometric stunting drops and greenhouse abatement triggers cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Rural Cooperative Treasury Teams', roleResponsibility: 'Negotiating fair standardized impact term-sheets and holding <1.5% repayment defaults', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Share Outcome Upside Fairly with Smallholders', description: 'Ensure farmer co-ops earn bonus payouts whenever verified stunting or CH4 cuts exceed targets.' },
      { label: 'Prevent Predatory FX Debt Inside Rural Co-Ops', description: 'Lend strictly in local currency or pair concessional debt with sovereign currency hedging.' },
      { label: 'Eliminate Collateral Traps for Landless Youth', description: 'Use 80% partial credit guarantees and milk-flow histories rather than land deeds.' },
      { label: 'Use Standardized Fair Co-Op Term Sheets', description: 'Ban opaque covenant traps in rural impact deals via open plain-language contracts.' },
    ],
  },
  carbon_forwards_insetting_biochar_soc_mrv: {
    hypothesisLabel: 'Carbon-Forward Biogas Pre-Financing, Results-Based Climate Finance (RBCF), Corporate Scope-3 Silvopastoral Insetting, Soil Organic Carbon Subsidies, Automated Satellite Carbon MRV, Biochar-Manure CDR Markets & Sovereign/Pension Regenerative Land Reclamation Hypothesis',
    sampleALabel: 'Carbon-Forward Biogas Contract / Scope-3 Insetting Fund / Satellite MRV / Biochar CDR Market / Pension Reclamation Fund',
    sampleBLabel: 'MRV Friction Cut -70%, Farmer Carbon Share >=72%, Biogas CapEx Pre-Financed 100% & Biochar CDR $135/t',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Clim. Policy / Nat. Clim. Chang.' },
      { key: 'mechanism', label: 'Climate Finance Rail', type: 'text', placeholder: 'Forward / RBCF / Insetting / CDR' },
      { key: 'mrv', label: 'Verification Method', type: 'text', placeholder: 'Satellite SAR + IoT meters' },
      { key: 'netToFarm', label: 'Farmer Payout & MRV Δ', type: 'text', placeholder: '72% share, -70% MRV fee' },
      { key: 'gap', label: 'Market Risk', type: 'text', placeholder: 'Price volatility / permanence' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Carbon Forwards, Scope-3 Insetting & Biochar CDR)',
      title: 'Program / Buyer, Abatement/CDR Volume, Farmer Share %, Price ($/t) & Rail',
      addLabel: 'Add Climate Contract',
      columns: [
        { key: 'cfId', label: 'Contract / Pool', type: 'text', placeholder: 'CDR-01', mono: true },
        { key: 'tCo2', label: 'Contracted Abatement (ktCO2e)', type: 'number', placeholder: '45', step: '5', min: '1' },
        { key: 'prcT', label: 'Unit Carbon Price ($/tCO2e)', type: 'number', placeholder: '42', step: '2', min: '5' },
        { key: 'frmPct', label: 'Direct Co-Op Revenue Share %', type: 'number', placeholder: '74', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Climate Finance Mechanism', type: 'select', options: ['Carbon-Forward Pre-Financing & RBCF', 'Corporate Scope-3 Silvopastoral Insetting', 'Biochar-Manure CDR & SOC Gain Subsidies', 'Automated Satellite MRV & Pension Land Funds'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (MRV Overhead Cut & Permanence Integrity)',
      title: 'Manual Soil/Audit Fee ($/t), Satellite MRV Fee ($/t), Co-Op Cash Unlocked & Permanence',
      addLabel: 'Add MRV Audit',
      columns: [
        { key: 'mrId', label: 'Batch / Registry', type: 'text', placeholder: 'MRV-26', mono: true },
        { key: 'baseVal', label: 'Manual MRV Overhead ($/tCO2e)', type: 'number', placeholder: '14.5', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Automated Sat-IoT MRV ($/tCO2e)', type: 'number', placeholder: '4.1', step: '0.2', min: '0.5' },
        { key: 'prePct', label: 'Upfront CapEx Pre-Financed %', type: 'number', placeholder: '85', step: '5', min: '0', max: '100' },
        { key: 'prmYr', label: 'Verified Permanence Horizon (y)', type: 'number', placeholder: '100', step: '10', min: '10' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tCo2', label: 'Contracted Climate Mitigation', unit: ' kt', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'frmPct', label: 'Mean Direct Smallholder Carbon Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Carbon MRV Transaction Cost Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'prcT', label: 'Mean Contracted Price per Ton', unit: ' $/t', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Corporate Scope-3 & Biochar CDR Buyers', roleResponsibility: 'Signing multi-year carbon-forward off-takes that pre-finance village biogas & kilns', coordinationCadence: 'Quarterly' },
      { organization: 'Automated Satellite & IoT MRV Providers', roleResponsibility: 'Replacing pricey field consultancies with SAR canopy, biochar weigh-scale, & gas-meter proofs', coordinationCadence: 'Monthly' },
      { organization: 'Sovereign & Pension Land-Restoration Funds', roleResponsibility: 'Deploying patient long-horizon equity across 5,000+ ha degraded post-mine/forest cattle trusts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee >=70% Carbon Value Reaches Villagers', description: 'Cap carbon broker and registry commissions strictly so rural stewards receive major cash.' },
      { label: 'Enforce High Permanence & Additionality Rigor', description: 'Back voluntary removals with solid 100-year biochar carbon or deep multi-strata roots.' },
      { label: 'Never Use Carbon Offsets to Excuse Fossil Fueling', description: 'Target genuine livestock methane abatement, biochar CDR, and Scope-3 agricultural insetting.' },
      { label: 'Share Satellite MRV Openly With Cooperatives', description: 'Let co-ops own and inspect their own carbon polygon claims across competing registries.' },
    ],
  },
  waqf_sukuk_endowments_dual_entity_foundations: {
    hypothesisLabel: 'Islamic Green Sukuk Agro-Waqf Estates, Self-Sustaining 100%-Reinvested Endowment Farms, Tax-Deductible Cross-Border DAFs, Multi-Donor Pooled Funds, Ethical Worker-Farmer Ownership Exits, Zakat/Tithe Philanthropic Matching, 50-Year Perpetual Research Endowments, Royalty-Based Herbal Vet Financing, Dual-Entity Charity+Enterprise Structures & Global Philanthropic Capital Gap Hypothesis',
    sampleALabel: 'Islamic Green Sukuk Waqf / Self-Sustaining Endowment Farm / Dual-Entity Structure / Worker-Owned Exit / 50-Yr Endowment Solvency',
    sampleBLabel: '50-Yr Perpetual Solvency 100%, Commercial Surplus Funded Aid +$1.8M/yr, Multi-Donor Overhead -55% & Matching ×3.2',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Manag. / Islam. Econ.' },
      { key: 'structure', label: 'Endowment / Legal Model', type: 'text', placeholder: 'Green Sukuk / Waqf / Dual-Entity' },
      { key: 'horizon', label: 'Solvency Horizon', type: 'text', placeholder: '25–50+ yr perpetual' },
      { key: 'surplus', label: 'Self-Funding Ratio', type: 'text', placeholder: '100% opex + $1.8M/y aid' },
      { key: 'gap', label: 'Governance Risk', type: 'text', placeholder: 'Mission drift / tax law' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Waqf Sukuk, Endowment Estates & Pooled Funds)',
      title: 'Trust / Foundation, Corpus ($M), Perpetual Yield %, Aid Reinvest % & Structure',
      addLabel: 'Add Endowment Trust',
      columns: [
        { key: 'etId', label: 'Foundation / Estate', type: 'text', placeholder: 'WQF-01', mono: true },
        { key: 'crpM', label: 'Endowment / Sukuk Corpus ($M)', type: 'number', placeholder: '12', step: '1', min: '0.5' },
        { key: 'yldPct', label: 'Net Operating Surplus Yield %', type: 'number', placeholder: '11.5', step: '0.5', min: '1', max: '40' },
        { key: 'rnvPct', label: 'Profits Routed to Free Aid %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'kind', label: 'Perpetual Capital Legal Form', type: 'select', options: ['Islamic Green Sukuk Agro-Waqf Estates', 'Dual-Entity Charity + Circular Social Enterprise', '50-Yr Perpetual Research Endowment Solvency', 'Zakat Matching, Pooled Funds & Farmer Exits'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Grant Overhead Cut & Multi-Decade Self-Reliance)',
      title: 'Annual Grant-Chasing Burn %, Perpetual Endowment Self-Coverage %, Matching × & Exit',
      addLabel: 'Add Solvency Stress Test',
      columns: [
        { key: 'ssId', label: 'Stress / Decade', type: 'text', placeholder: 'DEC-50', mono: true },
        { key: 'baseVal', label: 'Traditional NGO Fundraising Overhead %', type: 'number', placeholder: '34', step: '2', min: '1' },
        { key: 'endVal', label: 'Endowed / Pooled Overhead %', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'ownPct', label: 'Farmer-Worker Equity Exit %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'mtcX', label: 'Matching Gift Multiplier (×)', type: 'number', placeholder: '3.2', step: '0.2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'crpM', label: 'Perpetual Agro-Endowment Capital', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'yldPct', label: 'Mean Circular Estate Net Yield', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fundraising & Fragmentation Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'mtcX', label: 'Mean Philanthropic Match Multiplier', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Waqf & Dual-Entity Foundation Trustees', roleResponsibility: 'Ring-fencing charitable assets cleanly from commercial dairy/beef operating arms', coordinationCadence: 'Quarterly' },
      { organization: 'Community Zakat, Tithe & DAF Matching Coalitions', roleResponsibility: 'Pooling diaspora and local charitable giving via transparent audited multi-donor funds', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Op Worker & Farmer Succession Boards', roleResponsibility: 'Executing gradual 5–10 yr equity buy-ins transferring full donor-built farm ownership', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Ring-Fence Charitable Mission in Dual Entities', description: 'Lock perpetual bylaws so commercial surpluses can never be privatized away from poor villages.' },
      { label: 'Plan Fair Worker-Farmer Ownership Exits Day 1', description: 'Design transparent equity-transfer milestones rather than permanent NGO dependency.' },
      { label: 'Stress-Test 50-Year Endowments Against Inflation', description: 'Hold diverse liquid reserves alongside biological herd capital to survive feed shocks.' },
      { label: 'Match Local Generosity Instead of Crowding Out', description: 'Use global philanthropic funds to multiply local village Zakat and mutual-aid pools.' },
    ],
  },
  fintech_pay_as_you_chill_crowdfunding_escrow: {
    hypothesisLabel: 'Tokenized Retail Donor Certificates, Pay-As-You-Chill Solar FinTech Leasing, Co-Op Urban Citizen Equity Crowdfunding, Advance Market Commitments (AMCs) for Seaweed Additives, Venture Philanthropy for Open-Hardware Startups, Green Barn Mortgages, Smart-Contract IoT Milestone Escrows, Seasonal Liquidity Tools, Crowdfunding Regulation, Regional Agri-FinTech Accelerators, Milk-Log Credit Scoring & Co-Op Profit-Reserve Nudges Hypothesis',
    sampleALabel: 'Pay-As-You-Chill Solar Lease / Smart-Contract IoT Escrow / Milk-Log Credit Score / Citizen Equity Portal / Green Barn Mortgage',
    sampleBLabel: 'Upfront Chiller CapEx $0, Credit Access +310%, Escrow Audit Time -85% & Co-Op Reserve Savings +48%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Technol. Forecast. / World Dev.' },
      { key: 'fintech', label: 'Agri-FinTech Tool', type: 'text', placeholder: 'Pay-as-chill / Escrow / Milk-score' },
      { key: 'users', label: 'Rural Reach', type: 'text', placeholder: '350 farms / 24 co-ops' },
      { key: 'unlock', label: 'Access & Speed Δ', type: 'text', placeholder: '+310% credit, -85% audit' },
      { key: 'gap', label: 'Tech Risk', type: 'text', placeholder: 'Privacy / regulatory sandbox' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pay-As-You-Chill, Milk-Log Credit & Smart Escrows)',
      title: 'Platform / Co-Op, Smallholders Financed, Repay Rate %, Risk/Fee Cut % & Tool',
      addLabel: 'Add Agri-FinTech Pilot',
      columns: [
        { key: 'ftId', label: 'FinTech Rail', type: 'text', placeholder: 'FTK-01', mono: true },
        { key: 'frmN', label: 'Financed Farms / Co-Ops (#)', type: 'number', placeholder: '420', min: '1' },
        { key: 'rpyPct', label: 'On-Time Repay / Escrow Pass %', type: 'number', placeholder: '97.5', step: '0.5', min: '50', max: '100' },
        { key: 'resUp', label: 'Reserve Reinvestment Lift (+%)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'kind', label: 'FinTech Infrastructure', type: 'select', options: ['Pay-As-You-Chill & Green Barn Mortgages', 'Milk-Delivery Log Credit Scoring & Liquidity', 'Smart-Contract IoT Escrows & Donor Tokens', 'Urban Co-Op Crowdfunding, AMCs & Accelerators'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Loan Underwriting Speed & Collateral Barrier Cut)',
      title: 'Traditional Bank Wait/Fee, Milk-Log FinTech Wait/Fee, Seaweed AMC Scale & Fraud',
      addLabel: 'Add FinTech Audit',
      columns: [
        { key: 'fnId', label: 'Cohort / Wave', type: 'text', placeholder: 'FTK-Y2', mono: true },
        { key: 'baseVal', label: 'Paper Loan Wait / Due-Dilig (d)', type: 'number', placeholder: '65', step: '5', min: '1' },
        { key: 'endVal', label: 'Milk-Log / Smart Escrow (d)', type: 'number', placeholder: '3', step: '1', min: '0.5' },
        { key: 'incUp', label: 'Unbanked Farmer Inclusion (+%)', type: 'number', placeholder: '78', step: '2', min: '0' },
        { key: 'frdN', label: 'Escrow Disputes (#)', type: 'number', placeholder: '0', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Smallholders Unlocked via FinTech', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'rpyPct', label: 'Mean Lease & Escrow Repayment', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loan & Grant Disbursement Wait Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'resUp', label: 'Mean Co-Op Reserve Reinvestment Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agri-FinTech & Pay-As-You-Chill Operators', roleResponsibility: 'Linking daily digital milk-weighing logs to zero-collateral solar chiller & barn leases', coordinationCadence: 'Monthly' },
      { organization: 'Impact Crowdfunding & AMC Regulators', roleResponsibility: 'Enforcing investor-protection transparency and fair profit-share caps on co-op equity', coordinationCadence: 'Quarterly' },
      { organization: 'Co-Op Reserve-Fund Treasurers', roleResponsibility: 'Setting opt-out auto-savings nudges keeping 15% peak-season milk cash for dry droughts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Never Trap Keepers in Unpayable Smart Debt', description: 'Build automatic drought & outbreak repayment pauses into Pay-As-You-Chill leases.' },
      { label: 'Keep Donor Token & Escrow Proofs Privacy-Safe', description: 'Verify IoT sensor milestones publicly without exposing personal smallholder debts.' },
      { label: 'Use Milk-Log Credit Scoring to Include Women', description: 'Weight steady daily milk delivery over titled land deeds dominated by male heirs.' },
      { label: 'Mandate Open-Hardware Rights in Venture Grants', description: 'Ensure philanthropy-backed startups release core field designs under fair open terms.' },
    ],
  },
  sroi_tca_policy_school_alignment_blueprint: {
    hypothesisLabel: 'Revolving Dry-Season Hay Working Capital, Preventive Vaccination vs. Emergency Outbreak Cost-Benefit, True-Cost Accounting (TCA) vs. Factory Feedlots, Real-Time Financial Dashboards Cutting Due Diligence, National School-Feeding × Blended Dairy Alignment, Macroeconomic Rural Tax Spillovers & Master Innovative Green Finance Blueprint Hypothesis',
    sampleALabel: 'True-Cost Accounting Audit / Preventive Vaccine ROI / School-Feeding × Blended Dairy / Real-Time Donor Ledger / Master Finance Plan',
    sampleBLabel: 'Preventive Vaccine ROI 9.2×, Due-Diligence Cost -68%, Rural Tax Multiplier +2.4× & Master Capital Blueprint Ready',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Econ. / Food Policy' },
      { key: 'method', label: 'Macro / SROI / TCA Tool', type: 'text', placeholder: 'TCA / Preventive ROI / School-Dairy' },
      { key: 'scope', label: 'Evaluation Scale', type: 'text', placeholder: 'National budget / 50 co-ops' },
      { key: 'ratio', label: 'Fiscal & SROI Return', type: 'text', placeholder: '9.2× vax ROI, +2.4× rural tax' },
      { key: 'gap', label: 'Policy Blindspot', type: 'text', placeholder: 'Unpriced factory pollution' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (TCA Audits, School-Dairy Synergy & Live Ledgers)',
      title: 'Portfolio / Program, Capital Deployed ($M), SROI / Vaccine ROI ×, Overhead Cut % & Track',
      addLabel: 'Add Portfolio Audit',
      columns: [
        { key: 'pfId', label: 'Portfolio / Ministry', type: 'text', placeholder: 'TCA-01', mono: true },
        { key: 'depM', label: 'Aligned Public-Private Pool ($M)', type: 'number', placeholder: '32', step: '2', min: '1' },
        { key: 'roiX', label: 'Verified Social / Vaccine ROI (×)', type: 'number', placeholder: '7.4', step: '0.2', min: '1' },
        { key: 'ddCut', label: 'Donor Due-Diligence Cut %', type: 'number', placeholder: '68', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Macro & Accounting Track', type: 'select', options: ['True-Cost Accounting vs. Factory Feedlots', 'Preventive Vaccination vs. Crisis Outbreak ROI', 'National School Meals × Blended Dairy Finance', 'Live Donor Ledgers, Tax Spillover & Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Hidden Feedlot Costs vs. Circular Spillover)',
      title: 'Factory Feedlot / Crisis Outbreak Cost, Circular Regenerative Cost, Rural Tax Gain & Score',
      addLabel: 'Add Fiscal Comparison',
      columns: [
        { key: 'fcId', label: 'Region / Scenario', type: 'text', placeholder: 'REG-26', mono: true },
        { key: 'baseVal', label: 'Unpriced Feedlot / Crisis Cost ($/hd)', type: 'number', placeholder: '420', step: '10', min: '1' },
        { key: 'endVal', label: 'Preventive Circular Net Cost ($/hd)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'taxUp', label: 'Rural Local Tax Multiplier (×)', type: 'number', placeholder: '2.4', step: '0.1', min: '0.5' },
        { key: 'hayOk', label: 'Dry-Season Hay Facility Fill %', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'depM', label: 'Aligned Blended & Public Capital', unit: ' $M', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'roiX', label: 'Mean Social & Preventive ROI', unit: '×', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'True-Cost & Crisis Expense Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'ddCut', label: 'Mean Live-Ledger Audit Cost Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'True-Cost Accounting (TCA) Economists', roleResponsibility: 'Pricing nitrogen runoff, AMR, and diet-disease burdens cleanly on industrial feedlots', coordinationCadence: 'Quarterly' },
      { organization: 'School Feeding & Agricultural Treasuries', roleResponsibility: 'Pledging multi-year public school milk procurement contracts to underwrite co-op loans', coordinationCadence: 'Quarterly' },
      { organization: 'Real-Time Open Financial Ledger Teams', roleResponsibility: 'Streaming live milk-check, vaccine, and SROI dashboards slashing donor diligence drag', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Subsidizing Factory Polluters Over Villages', description: 'Apply True-Cost Accounting so hidden feedlot climate and AMR bills never skew aid.' },
      { label: 'Invest Pre-Emptively Ahead of Livestock Plagues', description: 'Shift disaster charities toward permanent vaccine and dry-season hay credit lines.' },
      { label: 'Anchor Private Loans on Public School Milk Orders', description: 'Use guaranteed school nutrition budgets to de-risk rural dairy expansion cheaply.' },
      { label: 'Share One Open Live Dashboard Across All Donors', description: 'Eliminate duplicate bespoke grant audits draining grassroots foundation teams.' },
    ],
  },
};

export function buildCluster69Config(spec: Cluster69ConfigSpec): ProjectInstrumentConfig {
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
