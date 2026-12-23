import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster18Archetype =
  | 'carbon_biodiversity_credit'
  | 'blended_impact_finance'
  | 'islamic_microfinance_leasing'
  | 'donor_ledger_endowment'
  | 'coop_credit_guarantee';

export interface Cluster18ConfigSpec {
  slug: string;
  archetype: Cluster18Archetype;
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

const ARCHETYPES: Record<Cluster18Archetype, Tpl> = {
  carbon_biodiversity_credit: {
    hypothesisLabel: 'Carbon / Biodiversity Issuance & MRV Efficiency Hypothesis',
    sampleALabel: 'Aggregated Farms / Ranches / Biochar Kilns / Corridor Ha',
    sampleBLabel: 'Net $/tCO2e, MRV Overhead %, Farmer Share & Co-Benefit Premium',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Clim. Policy 2024' },
      { key: 'registry', label: 'Protocol / Registry', type: 'text', placeholder: 'Verra / Puro / Gold Std' },
      { key: 'asset', label: 'Credit Asset', type: 'text', placeholder: 'CH4 / Soil / CDR / Bio.' },
      { key: 'economics', label: '$/t & MRV %', type: 'text', placeholder: '$28/t, 14% MRV' },
      { key: 'gap', label: 'Integrity Gap', type: 'text', placeholder: 'Permanence / share' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (MRV & Supply)',
      title: 'Units Pooled, Baseline tCO2e/yr, MRV Cost & Asset Type Log',
      addLabel: 'Add Carbon Cohort',
      columns: [
        { key: 'cohId', label: 'Project / Zone', type: 'text', placeholder: 'CRB-01', mono: true },
        { key: 'farmsN', label: 'Farms / Units', type: 'number', placeholder: '250', min: '0' },
        { key: 'baseT', label: 'Gross tCO2e/yr', type: 'number', placeholder: '1800', min: '0' },
        { key: 'mrvPct', label: 'MRV Cost (% rev)', type: 'number', placeholder: '14', step: '0.5', min: '0', max: '100' },
        { key: 'assetType', label: 'Credit Type', type: 'select', options: ['Enteric CH4', 'Soil / Silvo', 'Biogas / CDR', 'Biodiversity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Issuance & Payouts)',
      title: 'MRV Cost Reduction, Net Price $/t & Farmer Revenue Share',
      addLabel: 'Add Issuance Wave',
      columns: [
        { key: 'issId', label: 'Vintage / Wave', type: 'text', placeholder: 'V2026', mono: true },
        { key: 'baseCost', label: 'Manual MRV ($/t)', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'nextCost', label: 'Digital MRV ($/t)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
        { key: 'netPrice', label: 'Net Credit ($/t)', type: 'number', placeholder: '26', step: '0.5', min: '0' },
        { key: 'sharePct', label: 'Farmer Share (%)', type: 'number', placeholder: '72', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'farmsN', label: 'Pooled Farms / Units', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'baseT', label: 'Gross tCO2e / yr', unit: ' t', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseCost', nextKey: 'nextCost', label: 'MRV Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'sharePct', label: 'Mean Farmer Share', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Carbon Registry & VVB Auditors', roleResponsibility: 'Additionality, permanence, and sampling-error sign-off', coordinationCadence: 'Annual' },
      { organization: 'Dairy / Rangeland Aggregator', roleResponsibility: 'Smartphone/satellite MRV collection and farmer payout splits', coordinationCadence: 'Quarterly' },
      { organization: 'Corporate Offtake Buyers', roleResponsibility: 'Multi-year advance purchase commitments and co-benefit premiums', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Fair Farmer Revenue Split', description: 'At least 65–75% of net credit proceeds returned transparently to households.' },
      { label: 'Anti-Greenwashing Additionality', description: 'Conservative baselines prevent phantom abatement or double counting.' },
      { label: 'Free Prior Informed Consent', description: 'Simple local-language contracts clearly explain multi-year land/herd duties.' },
      { label: 'Smallholder Data Ownership', description: 'Farm polygons and weigh logs remain cooperative-controlled.' },
    ],
  },
  blended_impact_finance: {
    hypothesisLabel: 'Capital Mobilization & Outcome-Aligned Finance Hypothesis',
    sampleALabel: 'Facility / Impact Bond / Venture Fund / Debt-for-Nature Swap',
    sampleBLabel: 'Leverage ×, Net IRR, Outcome Cost & Capital Recycled',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. 2024' },
      { key: 'vehicle', label: 'Instrument', type: 'text', placeholder: 'DIB / Blended / AMC / Swap' },
      { key: 'tranche', label: 'Catalytic Layer', type: 'text', placeholder: 'First-loss / Guarantee' },
      { key: 'outcome', label: 'Leverage & IRR', type: 'text', placeholder: '4.2× lev., 9.5% IRR' },
      { key: 'gap', label: 'Scale Barrier', type: 'text', placeholder: 'FX / tenor risk' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Capital Stack)',
      title: 'Catalytic Grant, Senior Debt, Leverage Ratio & Structure Log',
      addLabel: 'Add Deal / Tranche',
      columns: [
        { key: 'dealId', label: 'Facility / Deal', type: 'text', placeholder: 'BLD-01', mono: true },
        { key: 'grantM', label: 'Catalytic ($M)', type: 'number', placeholder: '2.5', step: '0.1', min: '0' },
        { key: 'privM', label: 'Commercial ($M)', type: 'number', placeholder: '10', step: '0.5', min: '0' },
        { key: 'tenorYr', label: 'Tenor (yrs)', type: 'number', placeholder: '8', min: '1' },
        { key: 'kind', label: 'Vehicle', type: 'select', options: ['Blended Hub', 'RBF / DIB', 'AMC / Venture', 'Debt Swap / FX'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Impact & Returns)',
      title: 'Unit Cost / Risk Cut, Investor IRR & Leverage Realized',
      addLabel: 'Add Performance Row',
      columns: [
        { key: 'perfId', label: 'Review / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Verified Post-Deal', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'irrPct', label: 'Realized IRR (%)', type: 'number', placeholder: '9.2', step: '0.2' },
        { key: 'levX', label: 'Mobilization (×)', type: 'number', placeholder: '4.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'grantM', label: 'Catalytic Capital', unit: ' $M', digits: 1 },
      { kind: 'sum', source: 'upstream', key: 'privM', label: 'Mobilized Private', unit: ' $M', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'levX', label: 'Mean Leverage Ratio', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'DFIs & Commercial Banks', roleResponsibility: 'Senior debt, local-currency swaps, and portfolio covenants', coordinationCadence: 'Quarterly' },
      { organization: 'Philanthropic Anchor Donors', roleResponsibility: 'First-loss cushions, outcome payments, and open MEL budgets', coordinationCadence: 'Quarterly' },
      { organization: 'Independent Outcome Verifier', roleResponsibility: 'Auditing milk, stunting, CH4, or hub uptime prior to payouts', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'No Subsidized Private Windfalls', description: 'First-loss grants price risk tightly rather than inflating equity bonuses.' },
      { label: 'Verified Outcome Triggers', description: 'RBF/DIB disbursements depend strictly on blinded third-party audits.' },
      { label: 'FX-Protected Local Borrowers', description: 'Smallholder cooperatives repay in local currency shielded from FX shocks.' },
      { label: 'Audited ESG Covenants', description: 'Portfolios enforce zero-deforestation, animal welfare, and living income.' },
    ],
  },
  islamic_microfinance_leasing: {
    hypothesisLabel: 'Inclusive Risk-Sharing Microfinance & Leasing Hypothesis',
    sampleALabel: 'Sharia Contract / Revolving Heifer / Solar Lease / Women Cohort',
    sampleBLabel: 'PAR-30 Cut, Repayment %, Household Income Gain & Fee Transparency',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Islamic Econ.' },
      { key: 'contract', label: 'Model', type: 'text', placeholder: 'Mudharabah / Lease / Pass-on' },
      { key: 'target', label: 'Borrower Group', type: 'text', placeholder: 'Landless / Women / Dairy' },
      { key: 'metric', label: 'Repay & Gain', type: 'text', placeholder: '96% repay, +$48/mo' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Collateral / fees' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Portfolio & Terms)',
      title: 'Clients, Avg Ticket $, Tenor Months & Contract Type Log',
      addLabel: 'Add Portfolio Cohort',
      columns: [
        { key: 'portId', label: 'Cohort / Coop', type: 'text', placeholder: 'MFI-01', mono: true },
        { key: 'clientsN', label: 'Borrowers (n)', type: 'number', placeholder: '120', min: '0' },
        { key: 'ticketUsd', label: 'Avg Ticket ($)', type: 'number', placeholder: '650', min: '0' },
        { key: 'tenorMo', label: 'Tenor (mo)', type: 'number', placeholder: '24', min: '1' },
        { key: 'model', label: 'Product', type: 'select', options: ['Mudharabah / Waqf', 'Revolving Heifer', '0% Gear Lease', 'Grad. / Crowd'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Repayment & Wealth)',
      title: 'Default / PAR-30 Drop, Repayment % & Monthly Income Lift',
      addLabel: 'Add Cycle Outcome',
      columns: [
        { key: 'cycId', label: 'Cycle / Wave', type: 'text', placeholder: 'C2026', mono: true },
        { key: 'basePar', label: 'Control PAR-30 (%)', type: 'number', placeholder: '14', step: '0.5', min: '0', max: '100' },
        { key: 'nextPar', label: 'Model PAR-30 (%)', type: 'number', placeholder: '4.5', step: '0.5', min: '0', max: '100' },
        { key: 'repayPct', label: 'Repayment (%)', type: 'number', placeholder: '95.5', step: '0.5', min: '0', max: '100' },
        { key: 'incUsd', label: 'Income + ($/mo)', type: 'number', placeholder: '52', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'clientsN', label: 'Total Borrowers', unit: ' hh', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'ticketUsd', label: 'Mean Ticket Size', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'basePar', nextKey: 'nextPar', label: 'PAR-30 Default Δ' },
      { kind: 'avg', source: 'downstream', key: 'repayPct', label: 'Mean Repayment Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Cooperative / MFI Boards', roleResponsibility: 'Transparent profit-share sheets, grace periods, and savings governance', coordinationCadence: 'Monthly' },
      { organization: 'Women’s Village Savings Groups', roleResponsibility: 'Pass-on calf selection, peer mentoring, and landless inclusion', coordinationCadence: 'Monthly' },
      { organization: 'Sharia / Consumer Auditors', roleResponsibility: 'Fair fee-load ceilings and ethical contract compliance reviews', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Anti-Predatory Fee Transparency', description: 'Total all-in cost displayed simply in cash liters/dollars upfront.' },
      { label: 'Women’s Direct Asset Control', description: 'Accounts, mobile wallets, and calf titles registered in caretakers’ names.' },
      { label: 'Grace Periods for Biology', description: 'Zero forced repayments during 24-month non-lactating heifer rearing.' },
      { label: 'Distress-Safe Restructuring', description: 'Verified epidemic or drought shocks trigger reschedule, not asset seizure.' },
    ],
  },
  donor_ledger_endowment: {
    hypothesisLabel: 'Philanthropic Transparency, Endowment & Commons Hypothesis',
    sampleALabel: 'Ledger / Endowment / Tax Trust / Open Model / Dashboard',
    sampleBLabel: 'Fee Drag %, Audit Time Cut, Survival Yr & Multiplier Ratio',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Mgmt.' },
      { key: 'platform', label: 'Structure', type: 'text', placeholder: 'Endow / Ledger / DAF' },
      { key: 'scope', label: 'Funding Scale', type: 'text', placeholder: '$100k–$50M' },
      { key: 'result', label: 'Drag / Mult. / Keep', type: 'text', placeholder: '4% drag, 3.8× mult.' },
      { key: 'gap', label: 'Governance Risk', type: 'text', placeholder: 'Mission drift / AML' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Grants & Architecture)',
      title: 'Corpus/Grant Size, Admin Overhead %, Active Orgs & Mode Log',
      addLabel: 'Add Fund / Tool',
      columns: [
        { key: 'fndId', label: 'Fund / Tool', type: 'text', placeholder: 'PHL-01', mono: true },
        { key: 'sizeUsd', label: 'Pool ($k)', type: 'number', placeholder: '1200', min: '0' },
        { key: 'orgsN', label: 'Reusing Orgs / Hubs', type: 'number', placeholder: '24', min: '0' },
        { key: 'dragPct', label: 'Fee / Admin (%)', type: 'number', placeholder: '5.5', step: '0.2', min: '0', max: '100' },
        { key: 'kind', label: 'Model', type: 'select', options: ['Endowment / Exit', 'Token / Dashboard', 'Zakat / Waqf / Tax', 'Open R&D / Model'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accountability & Durability)',
      title: 'Reporting/Audit Cut, Donor Retention % & Multiplier Ratio',
      addLabel: 'Add Evaluation Row',
      columns: [
        { key: 'evId', label: 'Review Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseHrs', label: 'Baseline Audit/Drag', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endHrs', label: 'New Audit/Drag', type: 'number', placeholder: '32', step: '0.5', min: '0' },
        { key: 'keepPct', label: 'Donor / 5-yr Keep %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'multX', label: 'SROI / Multiplier ×', type: 'number', placeholder: '3.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sizeUsd', label: 'Total Fund Pool', unit: ' $k', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'dragPct', label: 'Mean Fee / Admin %', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseHrs', nextKey: 'endHrs', label: 'Overhead / Drag Δ' },
      { kind: 'avg', source: 'downstream', key: 'multX', label: 'Mean Multiplier / SROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Family Offices & Climate Funds', roleResponsibility: 'Endowment charters, multi-year core grants, and exit rules', coordinationCadence: 'Semi-annual' },
      { organization: 'Grassroots NGOs & Extension Labs', roleResponsibility: 'Field data streams, open formula sharing, and local stewardship', coordinationCadence: 'Quarterly' },
      { organization: 'External Tax & Impact Auditors', roleResponsibility: 'AML/FATF compliance, open ledger verification, and SROI checks', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Privacy-Safe Public Dashboards', description: 'Donors see verified herd/milk/CH4 stats without exposing household names.' },
      { label: 'Dignified Local Exit Rules', description: 'Multi-year phase-outs hand ownership to cooperatives before grant close.' },
      { label: 'Open-Source Non-Proprietary Tools', description: 'Financial models and MRV scripts released openly for peer foundations.' },
      { label: 'Strict AML / Anti-Leakage Controls', description: 'Cross-border philanthropic transfers pass documented audit trails.' },
    ],
  },
  coop_credit_guarantee: {
    hypothesisLabel: 'Cooperative Liquidity, Risk-Hedging & Resilience Hypothesis',
    sampleALabel: 'Escrow / Biometric Loan / Guarantee / Equity / Mutual / Rebate',
    sampleBLabel: 'APR / Delay / Dispute Drop, Credit Mobilized & Resilience Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Finance Rev.' },
      { key: 'tool', label: 'Mechanism', type: 'text', placeholder: 'Escrow / Guar. / Equity / Swap' },
      { key: 'scale', label: 'Coop Size', type: 'text', placeholder: '100–2,000 members' },
      { key: 'impact', label: 'APR / Delay / Claim', type: 'text', placeholder: '-4 pts APR, 2% claim' },
      { key: 'gap', label: 'Risk Limit', type: 'text', placeholder: 'Basis / moral hazard' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Coop & Credit Specs)',
      title: 'Members, Pool/Line $k, Coverage/Equity % & Instrument Log',
      addLabel: 'Add Coop Facility',
      columns: [
        { key: 'facId', label: 'Coop / Pool', type: 'text', placeholder: 'COP-01', mono: true },
        { key: 'memN', label: 'Members (n)', type: 'number', placeholder: '450', min: '0' },
        { key: 'lineK', label: 'Facility ($k)', type: 'number', placeholder: '500', min: '0' },
        { key: 'covPct', label: 'Guar. / Equity %', type: 'number', placeholder: '60', step: '1', min: '0', max: '100' },
        { key: 'mech', label: 'Mechanism', type: 'select', options: ['Collateral / Escrow', 'Guarantee / Equity', 'Weather / Epidemic', 'Rebate / Pension'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Liquidity & Protection)',
      title: 'Delay / Dispute / Shock Cut, Repayment % & Leverage / ROI',
      addLabel: 'Add Performance Row',
      columns: [
        { key: 'yrId', label: 'Season / Yr', type: 'text', placeholder: 'S2026', mono: true },
        { key: 'baseVal', label: 'Baseline Risk/Delay', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Tool Risk/Delay', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'repayPct', label: 'Retain / Repay (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Leverage / ROI (×)', type: 'number', placeholder: '3.2', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'memN', label: 'Members Covered', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'lineK', label: 'Total Facility Size', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Risk / Delay Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Leverage / ROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy & Beef Cooperatives', roleResponsibility: 'Patronage equity ledgers, escrow scans, and bulk hay reserves', coordinationCadence: 'Monthly' },
      { organization: 'Rural Banks & Insurers', roleResponsibility: 'Partial-guarantee credit lines and weather/epidemic triggers', coordinationCadence: 'Quarterly' },
      { organization: 'Digital ID / Fintech Partners', roleResponsibility: 'Muzzle biometrics, voice bookkeeping, and smart-contract splits', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'No Algorithmic Redlining', description: 'Credit-scoring models audited for gender, thin-file, and small-herd fairness.' },
      { label: 'One-Member One-Vote Equity', description: 'Patronage shares prevent outside capture of cooperative milk plants.' },
      { label: 'Instant Fair Settlement', description: 'Escrow smart contracts release farmer funds strictly upon weigh-ticket proof.' },
      { label: 'Voluntary Bundled Benefits', description: 'Health/pension deductions clearly opt-in and independently auditable.' },
    ],
  },
};

export function buildCluster18Config(spec: Cluster18ConfigSpec): ProjectInstrumentConfig {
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
