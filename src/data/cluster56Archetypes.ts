import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster56Archetype =
  | 'poverty_gaduhan_savings_inclusion'
  | 'women_youth_ergonomics_childcare'
  | 'coops_bumdes_zakat_remittances'
  | 'land_security_circular_nutrition_health'
  | 'governance_policy_endowment_renaissance';

export interface Cluster56ConfigSpec {
  slug: string;
  archetype: Cluster56Archetype;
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

const ARCHETYPES: Record<Cluster56Archetype, Tpl> = {
  poverty_gaduhan_savings_inclusion: {
    hypothesisLabel: 'Dairy MPI Drop, Gaduhan Contracts, Savings Inclusion, Zero-Exclusion, Inheritance, Anti-Usury & Inflation Shield Hypothesis',
    sampleALabel: 'MPI Co-Op / Fair Gaduhan / Milk Savings / Vulnerable HH / Asset Transfer / Anti-Usury / Recession Shield / Inflation',
    sampleBLabel: 'MPI/Debt/Markup Cut %, Banked/Graduation %, Household Net +$% & Agency / Stay Rate',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / J. Dev.' },
      { key: 'program', label: 'Justice / Asset Model', type: 'text', placeholder: 'Gaduhan / Savings / Anti-Debt' },
      { key: 'panel', label: 'Panel Scope', type: 'text', placeholder: '180–1,200 HH, 3–10 yr' },
      { key: 'gain', label: 'Resilience Δ', type: 'text', placeholder: '-58% MPI, +36% net' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Exclusion / drought' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Households & Asset Contracts)',
      title: 'Households Enrolled, Asset Value $, Included Vulnerable % & Track',
      addLabel: 'Add Household Cohort',
      columns: [
        { key: 'hhId', label: 'Village / Cohort', type: 'text', placeholder: 'RES-01', mono: true },
        { key: 'famN', label: 'Households (n)', type: 'number', placeholder: '160', min: '1' },
        { key: 'astUsd', label: 'Asset / Net ($/hh)', type: 'number', placeholder: '950', step: '50', min: '0' },
        { key: 'incPct', label: 'Vulnerable / Women %', type: 'number', placeholder: '68', min: '0', max: '100' },
        { key: 'kind', label: 'Pathway', type: 'select', options: ['Dairy MPI / Co-Op Savings / Margin', 'Fair Gaduhan / Anti-Usury Asset', 'Elderly / Disabled / Female-Head', 'Inheritance / Recession / Inflation'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Poverty & Dignity Outcomes)',
      title: 'MPI/Debt/Markup Cut, Graduation/Banked % & Net Lift +%',
      addLabel: 'Add Panel Follow-Up',
      columns: [
        { key: 'pfId', label: 'Year / Round', type: 'text', placeholder: 'YR-03', mono: true },
        { key: 'baseVal', label: 'Baseline Poverty/Debt', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Program Cohort', type: 'number', placeholder: '42', step: '1', min: '0' },
        { key: 'grdPct', label: 'Graduated / Banked %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'netAdd', label: 'Income / Agency +%', type: 'number', placeholder: '44', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'famN', label: 'Households Logged', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'incPct', label: 'Mean Vulnerable Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'MPI / Debt / Markup Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'grdPct', label: 'Mean Graduation / Banked', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Landless Caretakers & Vulnerable Households', roleResponsibility: 'Co-signing transparent 50:50 gaduhan asset paths and doorstep milk-savings books', coordinationCadence: 'Monthly' },
      { organization: 'Village Dairy & Savings Co-Ops', roleResponsibility: 'Replacing 10%-monthly usury debt with direct 10-day milk-check bank transfers', coordinationCadence: 'Monthly' },
      { organization: 'Rural Social Justice Observers', roleResponsibility: 'Auditing zero exclusion of elderly, disabled, and female-headed families cleanly', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'End Predatory Usury & Feudal Deals', description: 'Put every gaduhan calf-split contract in plain written signed language.' },
      { label: 'Include Elderly, Disabled & Widows', description: 'Design accessible low troughs and doorstep forage help leaving nobody behind.' },
      { label: 'Measure Dignity Alongside Cash', description: 'Track psychological agency and community respect, not income lines alone.' },
      { label: 'Shield Vulnerable Homes from Inflation', description: 'Anchor local grass, manure, and milk loops against global price shocks.' },
    ],
  },
  women_youth_ergonomics_childcare: {
    hypothesisLabel: 'Women Time Diaries, Farm Worker Safety, Biogas Lungs, Youth Grants, Childcare, Youth Para-Vets & Gender Extension Hypothesis',
    sampleALabel: 'Time Diary / Worker Safety / Biogas Lungs / Youth Grant / Co-Op Creche / Para-Vet / Mobile Wallet / Ergonomic Tools',
    sampleBLabel: 'Drudgery/PM2.5/Strain Cut %, Women Agency/Board %, Youth Stay 90% & Wage Lift',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Gend. Dev. / JRS' },
      { key: 'focus', label: 'Gender / Youth / Erg.', type: 'text', placeholder: 'Time-use / Creche / Biogas' },
      { key: 'sample', label: 'Cohort Size', type: 'text', placeholder: '80–600 keepers' },
      { key: 'gain', label: 'Empowerment Δ', type: 'text', placeholder: '-2.2 hr/d, -78% PM2.5' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Patriarchy / childcare' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Women, Workers & Youth)',
      title: 'Participants, Hours/Day Saved or Grant $, Safe/Joint % & Track',
      addLabel: 'Add Empowerment Cohort',
      columns: [
        { key: 'wyId', label: 'Co-Op / Village', type: 'text', placeholder: 'WYN-01', mono: true },
        { key: 'perN', label: 'Women / Youth / Workers', type: 'number', placeholder: '110', min: '1' },
        { key: 'savHr', label: 'Time Freed (hr/d)', type: 'number', placeholder: '2.1', step: '0.2', min: '0' },
        { key: 'jntPct', label: 'Women Control / Safe %', type: 'number', placeholder: '84', min: '0', max: '100' },
        { key: 'kind', label: 'Program', type: 'select', options: ['Women Time / Childcare / Mobile Pay', 'Biogas Lungs / Ergonomic Tools', 'Youth Grants / Para-Vet Training', 'Farm Worker Safety / Gender Dialog'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Health, Voice & Youth Stay)',
      title: 'Strain/Smoke/Injury Cut, Stay/Placement % & Agency/Wage +%',
      addLabel: 'Add Well-Being Check',
      columns: [
        { key: 'wbId', label: 'Wave / Yr', type: 'text', placeholder: 'W2026', mono: true },
        { key: 'baseVal', label: 'Baseline Drudgery/PM', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Transformed Metric', type: 'number', placeholder: '29', step: '1', min: '0' },
        { key: 'styPct', label: 'Youth Stay / Safe %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'wgeAdd', label: 'Wage / Agency +%', type: 'number', placeholder: '38', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'perN', label: 'Women, Youth & Workers', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'savHr', label: 'Mean Daily Time Saved', unit: ' hr/d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drudgery / PM2.5 / Inj. Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'styPct', label: 'Mean Youth / Safety Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Dairy Women’s Circles', roleResponsibility: 'Co-managing creches, direct e-wallet milk payouts, and biogas kitchen rollouts', coordinationCadence: 'Monthly' },
      { organization: 'Rural Youth Agri-Preneur Networks', roleResponsibility: 'Running forage chopping contracting, para-vet routes, and modern mini-creameries', coordinationCadence: 'Monthly' },
      { organization: 'Medium-Farm Worker Representatives', roleResponsibility: 'Verifying fair written contracts, PPE boots/masks, and safe shift schedules', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Pay Caretakers Directly to Their Accounts', description: 'Protect women’s rightful control over dairy earnings they labor to produce.' },
      { label: 'Provide Childcare at Co-Op Workplaces', description: 'Enable mothers to lead dairy plants and co-op boards safely.' },
      { label: 'Zero Exploitation of Hired Herdsmen', description: 'Enforce fair living wages, safety boots, and rest days on every farm.' },
      { label: 'Create Dignified Youth Rural Futures', description: 'Support out-of-school teens with accredited practical para-vet trades.' },
    ],
  },
  coops_bumdes_zakat_remittances: {
    hypothesisLabel: 'Rural Jobs Multiplier, Patronage Dividends, 3-Gen Heifers, Road Equality, Solidarity Funds, BUMDes, Zakat & Remittances Hypothesis',
    sampleALabel: 'Job Engine / Dividend / 3-Gen Mobility / Road Gini / Solidarity Fund / BUMDes / Zakat-Waqf / Audit / Remittance / 25-Yr',
    sampleBLabel: 'Leak/Failure/Gini Cut %, Survival/Trust 25-Yr %, Dividend/IRR % & Jobs per 100 Cows',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ann. Public Coop. Econ.' },
      { key: 'inst', label: 'Co-Op / Finance', type: 'text', placeholder: 'BUMDes / Waqf / Audit / 25y' },
      { key: 'horizon', label: 'Horizon', type: 'text', placeholder: '3–25 yr / 40 co-ops' },
      { key: 'gain', label: 'Institution Δ', type: 'text', placeholder: '0% leak, 2.8× jobs' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Capture / elite drift' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cooperative & Social Finance)',
      title: 'Co-Ops/Hubs, Capital Pool $k, Audit Pass % & Institutional Track',
      addLabel: 'Add Enterprise / Trust',
      columns: [
        { key: 'ceId', label: 'Co-Op / Waqf', type: 'text', placeholder: 'ENT-01', mono: true },
        { key: 'memN', label: 'Members / Heirs', type: 'number', placeholder: '380', min: '1' },
        { key: 'capK', label: 'Fund Pool ($k)', type: 'number', placeholder: '140', step: '10', min: '0' },
        { key: 'audPct', label: 'Governance Audit %', type: 'number', placeholder: '98', min: '0', max: '100' },
        { key: 'kind', label: 'Institution', type: 'select', options: ['Co-Op Dividends / Job Multipliers', 'BUMDes Pacts / Solidarity Pools', 'Zakat-Waqf / Migrant Remittance', 'Anti-Fraud Audits / Peer Twins / 25-Yr'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Institutional Durability)',
      title: 'Leak/Failure/Gini Cut, Survival/Trust % & Patronage/IRR +%',
      addLabel: 'Add Governance Audit',
      columns: [
        { key: 'gaId', label: 'Year / Gen', type: 'text', placeholder: 'YR-10', mono: true },
        { key: 'baseVal', label: 'Baseline Fail/Leak', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Audited Co-Op', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'srvPct', label: 'Survival / Trust %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'divAdd', label: 'Dividend / IRR (%)', type: 'number', placeholder: '19', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'memN', label: 'Members & Beneficiaries', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capK', label: 'Social Capital Logged', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Failure / Leak Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean 25-Yr Trust / Surv.', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Independent Dairy Co-Op Assemblies', roleResponsibility: 'Enforcing open SMS milk books, patronage dividends, and peer mentorship exchanges', coordinationCadence: 'Monthly' },
      { organization: 'Village BUMDes & Waqf Boards', roleResponsibility: 'Funding shared chilling infrastructure and rotating charitable breeding cows cleanly', coordinationCadence: 'Quarterly' },
      { organization: 'Migrant Worker Family Associations', roleResponsibility: 'Auditing safe diaspora investments into hometown dairy processing shares', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Shield Co-Ops from Partisan Capture', description: 'Separate village public shed ownership clearly from independent farmer management.' },
      { label: 'Publish Every Ledger Openly', description: 'Deliver automatic SMS liter-balance checks stopping quiet board embezzlement.' },
      { label: 'Honor Zakat & Waqf Asset Integrity', description: 'Ring-fence religious social-finance herds perpetually for poor families.' },
      { label: 'Pair Struggling Co-Ops with Peers', description: 'Spread hard-won governance craft village-to-village before startups falter.' },
    ],
  },
  land_security_circular_nutrition_health: {
    hypothesisLabel: 'Home Milk Clinics, Caretaker Status, School Stimulus, Village Budgets, Diet Diversity, Biogas Cohesion, Tenure & Education Hypothesis',
    sampleALabel: 'Home Milk / Status / School LM3 / Village Budget / HDDS Diet / Biogas Cohesion / Forest Tenure / Schooling / Zero Debt',
    sampleBLabel: 'Clinic/Fert.-Debt/Stunt Cut %, School/Cohesion/Tenure %, LM3 Multiplier & HDDS / SOC Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Ecol. Soc.' },
      { key: 'domain', label: 'Nutrition / Commons', type: 'text', placeholder: 'School LM3 / Tenure / Biogas' },
      { key: 'cohort', label: 'Village Cohort', type: 'text', placeholder: '12–60 villages, 5–12 yr' },
      { key: 'gain', label: 'Outcome Δ', type: 'text', placeholder: '2.4× LM3, 0% evict' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Tenure / budget' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nutrition, Land & Village Commons)',
      title: 'Families/Kids Reached, Local Stimulus $k or Title Yr & Track',
      addLabel: 'Add Village Commons',
      columns: [
        { key: 'vcId', label: 'Village / Parish', type: 'text', placeholder: 'COM-01', mono: true },
        { key: 'kidN', label: 'Kids / Families (n)', type: 'number', placeholder: '420', min: '1' },
        { key: 'locK', label: 'Local Spend / Save ($k)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'usePct', label: 'Utilization / Title %', type: 'number', placeholder: '94', min: '0', max: '100' },
        { key: 'kind', label: 'Commons Pillar', type: 'select', options: ['Home Milk / Diet Diversity / Clinics', 'School-Milk LM3 / Village Budgets', 'Social-Forestry Tenure / Heritage Grazing', 'Zero-Fertilizer Debt / Biogas Cohesion'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Health, Tenure & Schooling)',
      title: 'Clinic/Fertilizer-Loan/Stunt Cut, Grad/Cohesion % & LM3 ×',
      addLabel: 'Add Longitudinal Audit',
      columns: [
        { key: 'lnId', label: 'Year / Wave', type: 'text', placeholder: 'YR-05', mono: true },
        { key: 'baseVal', label: 'Baseline Bill/Debt/Stunt', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Village Program', type: 'number', placeholder: '41', step: '1', min: '0' },
        { key: 'grdPct', label: 'School / Tenure / Trust %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'lm3X', label: 'Local Multiplier (×)', type: 'number', placeholder: '2.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kidN', label: 'Children & Families Reached', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'locK', label: 'Village Circulated Value', unit: ' $k', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Clinic / Loan / Stunt Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'lm3X', label: 'Mean Local Multiplier', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Parent–School Milk Committees', roleResponsibility: 'Routing neighborhood co-op fresh milk straight to village elementary kitchens', coordinationCadence: 'Monthly' },
      { organization: 'Social Forestry & Village Budget Councils', roleResponsibility: 'Securing 35-year community pasture leases and funding communal chillers by vote', coordinationCadence: 'Quarterly' },
      { organization: 'Village Mothers & Health Cadres', roleResponsibility: 'Tracking household milk retention, child HAZ growth, and diverse family meals', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Keep First Liters for Village Children', description: 'Encourage household milk retention ahead of distress market cash-outs.' },
      { label: 'Protect Long-Term Community Land Titles', description: 'Guarantee 35-year forestry tenure before asking squatters to plant trees.' },
      { label: 'Vote Public Village Budgets Openly', description: 'Let dairy households choose shared barn drains, bores, and chillers directly.' },
      { label: 'Celebrate Ancestral Stewardship Wisdom', description: 'Honor indigenous grazing traditions alongside regenerative pasture science.' },
    ],
  },
  governance_policy_endowment_renaissance: {
    hypothesisLabel: 'Steward Awards, Worker Social Security, Village Endowments, Beyond-GDP Prosperity, Grassroots Policy, Playbooks & Blueprint Hypothesis',
    sampleALabel: 'Steward Awards / Social Security / Village Endowment / Beyond-GDP / Grassroots Law / Open Playbook / Justice Finance / Master',
    sampleBLabel: 'MPI/Leak/Carbon Cut %, Worker/Justice 100%, Soil +45% & Holistic Dignity Score',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use / Nat. Sustain.' },
      { key: 'pillar', label: 'System Architecture', type: 'text', placeholder: 'Endowment / Beyond-GDP / Law' },
      { key: 'scale', label: 'Scope', type: 'text', placeholder: '20–500 villages' },
      { key: 'gain', label: 'Renaissance Δ', type: 'text', placeholder: '-65% MPI, +45% SOC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Elite capture' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Systemic Architecture)',
      title: 'Villages/Workers Covered, Endowment $k/y, Fair Gate % & Track',
      addLabel: 'Add System Compact',
      columns: [
        { key: 'srId', label: 'District / Trust', type: 'text', placeholder: 'REN-01', mono: true },
        { key: 'vilN', label: 'Villages / Workers', type: 'number', placeholder: '85', min: '1' },
        { key: 'endK', label: 'Endowment / Law ($k/y)', type: 'number', placeholder: '180', step: '10', min: '0' },
        { key: 'jusPct', label: 'Justice / Fair Gate %', type: 'number', placeholder: '100', min: '0', max: '100' },
        { key: 'kind', label: 'Pillar', type: 'select', options: ['Worker Social Security / Justice Finance', 'Perpetual Village Endowments', 'Beyond-GDP Scorecards / Steward Awards', 'Grassroots Policy / Open Kit / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Rural Renaissance Metrics)',
      title: 'MPI/Carbon/Conflict Cut, Dignity/Open % & Soil/Trust Lift +%',
      addLabel: 'Add Renaissance Audit',
      columns: [
        { key: 'rnId', label: 'Cycle / Horizon', type: 'text', placeholder: 'H2030', mono: true },
        { key: 'baseVal', label: 'Baseline Poverty/Leak', type: 'number', placeholder: '100', step: '1', min: '0' },
        { key: 'endVal', label: 'Renaissance Village', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'digPct', label: 'Dignity / Justice %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'socAdd', label: 'Soil / Well-Being +%', type: 'number', placeholder: '46', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'vilN', label: 'Villages & Workers Protected', unit: '', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'endK', label: 'Perpetual Civic Flows', unit: ' $k/y', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Poverty / Emission Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'digPct', label: 'Mean Dignity & Justice', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Grassroots Smallholder Federations', roleResponsibility: 'Presenting verified village evidence directly to national tariff and social security panels', coordinationCadence: 'Quarterly' },
      { organization: 'Perpetual Village Endowment Boards', roleResponsibility: 'Investing circular estate golden-shares into local clinics, schools, and youth scholarships', coordinationCadence: 'Annual' },
      { organization: 'Justice-First Climate Investors', roleResponsibility: 'Enforcing tenure, fair-wage, and women-agency gates ahead of carbon credits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Never Displace Smallholders for Carbon', description: 'Require ironclad land tenure and justice gates in every climate investment.' },
      { label: 'Integrate Informal Workers in Pensions', description: 'Match micro-pensions painlessly through cooperative milk and abattoir checks.' },
      { label: 'Measure Thriving Beyond Milk Liters', description: 'Value child height, healthy soil, civic trust, and farmer dignity equally.' },
      { label: 'Share All Transformation Playbooks Free', description: 'Keep open-source village bylaws, biogas specs, and school-milk tools public.' },
    ],
  },
};

export function buildCluster56Config(spec: Cluster56ConfigSpec): ProjectInstrumentConfig {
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
