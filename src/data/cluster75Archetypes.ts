import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster75Archetype =
  | 'child_growth_cognition_equity_gut_health'
  | 'farm_to_school_coldchain_solar_packaging'
  | 'school_milk_qc_safety_aflatoxin_disaster'
  | 'youth_agri_literacy_curricula_vocational_minifarms'
  | 'school_milk_procurement_pppp_economics_playbook';

export interface Cluster75ConfigSpec {
  slug: string;
  archetype: Cluster75Archetype;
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

const ARCHETYPES: Record<Cluster75Archetype, Tpl> = {
  child_growth_cognition_equity_gut_health: {
    hypothesisLabel: 'Longitudinal Cognitive & Academic Gains, Toddler/Primary Stunting Elasticity, Fortified Local Yogurt/Cheese Snacks, Lactose-Friendly Kefir & Aged Cheese, School Attendance & Dropout Cuts, Maternal Education Pairing, Dental & Bone Mineral Density, Adolescent Girls’ Nutrition Equity, Probiotic Gut Microbiome Gains, Rural-Urban Protein Equity, Classroom Morning Focus & Anthropometric Dashboards Hypothesis',
    sampleALabel: 'Daily School Milk Cohort / Lactose-Friendly Kefir / Adolescent Girls Dairy / Maternal Nutrition + Milk / Gut Microbiome Cohort',
    sampleBLabel: 'Stunting -28%, Math/Reading +0.42 SD, Attendance +9.5%, Bone/BMD +8.4% & Lactose Tolerance 98%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Am. J. Clin. Nutr. / Lancet Child' },
      { key: 'food', label: 'Dairy School Format', type: 'text', placeholder: 'Fresh milk / Kefir / Fortified yogurt' },
      { key: 'cohort', label: 'Target Child Group', type: 'text', placeholder: 'Toddlers / Primary / Adolescent girls' },
      { key: 'outcome', label: 'Growth & Cognition Δ', type: 'text', placeholder: 'HAZ +0.38, Math +0.4 SD, Att +9%' },
      { key: 'gap', label: 'Tolerance / Confounder', type: 'text', placeholder: 'Lactase persistence / Sugary rivals' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (School Feeding Coverage, Lactose Formats & Growth Dashboards)',
      title: 'District / School, Children Reached, Daily Protein/Calcium Dose, Compliance % & Focus',
      addLabel: 'Add School Nutrition Cohort',
      columns: [
        { key: 'snId', label: 'School / District', type: 'text', placeholder: 'SCH-01', mono: true },
        { key: 'chdN', label: 'Students Receiving Daily Dairy (#)', type: 'number', placeholder: '1450', min: '10' },
        { key: 'mlDay', label: 'Fresh Milk / Kefir Serving (mL/day)', type: 'number', placeholder: '200', step: '25', min: '50' },
        { key: 'cmpPct', label: 'Tolerance & Daily Intake Compliance %', type: 'number', placeholder: '96', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Child Health Intervention', type: 'select', options: ['Cognitive, Attendance & Morning Classroom Focus', 'Stunting Elasticity, Bone Density & Gut Health', 'Lactose-Friendly Kefir, Cheese & Fortified Snacks', 'Maternal Literacy, Adolescent Girls & Equity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Stunting Reduction, Attendance & Cognitive Score Lift)',
      title: 'Baseline Stunting / Absence %, Post-Program Rate %, Cognitive Gain (+%) & BMD/Gut Gain %',
      addLabel: 'Add Anthropometric & Learning Outcome',
      columns: [
        { key: 'cgId', label: 'Cohort / Year', type: 'text', placeholder: 'GRW-26', mono: true },
        { key: 'baseVal', label: 'Baseline Stunting / Chronic Absence %', type: 'number', placeholder: '29', step: '1', min: '1' },
        { key: 'endVal', label: 'Post-Intervention Rate %', type: 'number', placeholder: '19', step: '1', min: '0' },
        { key: 'cogUp', label: 'Cognitive & Academic Score Gain (+%)', type: 'number', placeholder: '16', step: '1', min: '0' },
        { key: 'attUp', label: 'School Attendance Gain (+%)', type: 'number', placeholder: '9.5', step: '0.5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'chdN', label: 'Children Receiving Daily Local Dairy', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Childhood Stunting & Absence Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Tolerability & Daily Intake', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'cogUp', label: 'Mean Academic & Cognitive Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Public Health Pediatricians & Nutritionists', roleResponsibility: 'Tracking village height-for-age Z-scores, hemoglobin, and dental/bone mineral density', coordinationCadence: 'Quarterly' },
      { organization: 'Primary School Principals & Canteen Cooks', roleResponsibility: 'Integrating morning local milk, yogurt, and kefir breaks without displacing school lunches', coordinationCadence: 'Monthly' },
      { organization: 'Village Mothers & Adolescent Girls Groups', roleResponsibility: 'Co-designing home nutrition literacy and lactose-friendly fermented snack recipes', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Always Provide Lactose-Friendly Kefir, Yogurt, or Cheese Options', description: 'Never force plain milk onto lactose-intolerant children; offer zero-discomfort cultured dairy.' },
      { label: 'Keep Child Anthropometric Dashboards Strictly De-Identified', description: 'Publish aggregate village stunting progress without shaming individual children publicly.' },
      { label: 'Ban Unhealthy Ultra-Processed Sugary Milk Premixes', description: 'Serve unsweetened fresh pasteurized or lightly fruit-cultured dairy building lifelong taste.' },
      { label: 'Prioritize Underserved Rural Girls and Stunting Hotspots First', description: 'Target remote lagging sub-districts ahead of wealthy urban flagship schools.' },
    ],
  },
  farm_to_school_coldchain_solar_packaging: {
    hypothesisLabel: 'Decentralized Farm-to-School Fresh Milk Chains, School-Cluster Solar Chillers & Pasteurizers, Reusable Steel Cups Eliminating Cartons, Remote Island Cold-Chain Logistics, School Canteen+Manure Biogas Digesters, Biodegradable/Returnable Milk Packaging, Bio-Slurry School Gardens & Fresh vs. Imported Powder Cost Hypothesis',
    sampleALabel: 'Farm-to-School Direct Milk / School Solar Pasteurizer / Reusable Steel Cups / Remote Island Cold Chain / Canteen+Manure Biogas',
    sampleBLabel: 'Middleman Margin Cut -100%, Single-Use Carton Waste -98%, Local Farmer Share +34% & Cooking LPG Replaced 90%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Clean. Logist. Supply Chain' },
      { key: 'chain', label: 'School Supply Link', type: 'text', placeholder: 'Solar pasteurizer / Steel cup / Island route' },
      { key: 'scale', label: 'School Cluster Size', type: 'text', placeholder: '4–12 schools / 180 L/day' },
      { key: 'impact', label: 'Waste & Cost Δ', type: 'text', placeholder: 'Cartons -98%, Farmer +34%' },
      { key: 'gap', label: 'Cold-Chain Risk', type: 'text', placeholder: 'Cup washing hygiene / Power cut' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Solar Pasteurizers, Reusable Steel Cups, Canteen Biogas & Gardens)',
      title: 'School Cluster, Local Dairy Liters/Day, Waste Cut %, Biogas / Garden Link & Node',
      addLabel: 'Add Farm-to-School Supply Node',
      columns: [
        { key: 'fcId', label: 'Cluster Hub', type: 'text', placeholder: 'F2S-01', mono: true },
        { key: 'litDay', label: 'Direct Smallholder Milk Delivered (L/day)', type: 'number', placeholder: '220', min: '10' },
        { key: 'wstCut', label: 'Single-Use Carton Packaging Cut %', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
        { key: 'solUpt', label: 'Solar Chiller & Canteen Biogas Uptime %', type: 'number', placeholder: '99', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Supply & Circular School Node', type: 'select', options: ['Direct Farm-to-School & Cluster Solar Chillers', 'Reusable Steel Cups & Returnable Packaging', 'Remote Island Logistics vs. Imported Powder', 'School Canteen Biogas & Bio-Slurry Gardens'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Delivered Milk Cost vs. Imported Powder & Spoilage Drop)',
      title: 'Imported / Middleman Cost, Direct Local Cost, Farmer Price Share +% & Spoilage %',
      addLabel: 'Add Cold-Chain & Waste Audit',
      columns: [
        { key: 'ccId', label: 'Route / Cluster', type: 'text', placeholder: 'ISL-01', mono: true },
        { key: 'baseVal', label: 'Packaged / Middleman Cost ($/L)', type: 'number', placeholder: '1.18', step: '0.02', min: '0.1' },
        { key: 'endVal', label: 'Direct Solar + Steel Cup Cost ($/L)', type: 'number', placeholder: '0.72', step: '0.02', min: '0.1' },
        { key: 'frmUp', label: 'Smallholder Farm-Gate Price Lift (+%)', type: 'number', placeholder: '34', step: '2', min: '0' },
        { key: 'splPct', label: 'Delivery & Island Route Spoilage %', type: 'number', placeholder: '1.2', step: '0.2', min: '0', max: '30' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'litDay', label: 'Direct Smallholder Milk Into Schools', unit: ' L/d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Per-Liter School Delivery Cost Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'wstCut', label: 'Mean Single-Use Carton Elimination', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'frmUp', label: 'Mean Local Dairy Farmer Price Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'School-Cluster Dairy Co-Ops', roleResponsibility: 'Delivering morning raw milk <2 hr from barn directly into cluster solar batch pasteurizers', coordinationCadence: 'Daily' },
      { organization: 'School Sanitation & Steel-Cup Stewards', roleResponsibility: 'Operating 80°C solar hot-water cup sanitizers eliminating trash mountains on campus', coordinationCadence: 'Daily' },
      { organization: 'Island Ferry & Cold-Box Coordinators', roleResponsibility: 'Moving phase-change cold packs reliably across archipelagic coastal schools', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Guarantee 80°C Hot-Water Sanitization for Reusable Cups', description: 'Verify washing station temperatures daily so steel cups stay cleaner than disposable packs.' },
      { label: 'Pay Smallholder Co-Ops Weekly Without Bureaucratic Delay', description: 'Prevent school procurement lags from starving village families of dairy operating cash.' },
      { label: 'Keep School Canteen Biogas Safe from Student Access Zones', description: 'Fence digesters cleanly while integrating educational glass gauges into science classes.' },
      { label: 'Never Substitute Local Fresh Milk with Imported Milk Powder', description: 'Reserve UHT local milk solely for typhoon-isolated island routes lacking daily fresh ferries.' },
    ],
  },
  school_milk_qc_safety_aflatoxin_disaster: {
    hypothesisLabel: 'Non-Refrigerated Rural School Milk Hygiene, School-Nurse Rapid Purity Kits, Parent-Teacher Quality Committees, Zero-Tolerance Aflatoxin M1 & Heavy Metal Screening, Flood & Crisis Emergency School Milk Reserves & Shelf-Stable Disaster UHT Local Milk Hypothesis',
    sampleALabel: 'Non-Refrigerated Hygiene SOP / School-Nurse Purity Kit / Parent-Teacher QC Board / Aflatoxin M1 Zero-Tolerance / Flood UHT Reserve',
    sampleBLabel: 'Aflatoxin M1 & Adulteration 0%, Nurse Test <5 min, Parent Audit 100% & Flood Crisis Continuity 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Control / J. Food Prot.' },
      { key: 'hazard', label: 'School Milk Safety Hazard', type: 'text', placeholder: 'Spoilage / Aflatoxin M1 / Adulteration / Flood' },
      { key: 'control', label: 'Rapid Nurse / Crisis Shield', type: 'text', placeholder: 'Alcohol/lactometer / AFM1 strip / UHT buffer' },
      { key: 'pass', label: 'Safety Pass Δ', type: 'text', placeholder: '0% AFM1 violation, <5 min QC' },
      { key: 'gap', label: 'Rural Weakness', type: 'text', placeholder: 'Delayed off-grid boiling' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nurse Rapid Kits, AFM1 Screening, Parent QC & Flood Reserves)',
      title: 'School / Hub, Batches Screened, Rapid Test Time (min), Zero-Violation Pass % & Control',
      addLabel: 'Add School Milk Safety Protocol',
      columns: [
        { key: 'sqId', label: 'Hub / Nurse Post', type: 'text', placeholder: 'SQC-01', mono: true },
        { key: 'lotN', label: 'Morning School Milk Batches Screened (#)', type: 'number', placeholder: '360', min: '1' },
        { key: 'tstMin', label: 'School-Nurse Rapid Test Duration (min)', type: 'number', placeholder: '4.5', step: '0.5', min: '1' },
        { key: 'safPct', label: 'Zero-Aflatoxin & Purity Pass Rate %', type: 'number', placeholder: '99.4', step: '0.2', min: '50', max: '100' },
        { key: 'kind', label: 'School Food Safety Pillar', type: 'select', options: ['Non-Refrigerated School Hygiene & Boiling SOPs', 'School-Nurse Rapid Purity & Parent QC Boards', 'Zero-Tolerance Aflatoxin M1 & Heavy Metal Screen', 'Monsoon Flood Reserves & Local UHT Continuity'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Adulteration/Spoilage Elimination & Emergency Coverage)',
      title: 'Unmonitored Defect Rate %, Controlled Defect Rate %, Parent Oversight % & Crisis Continuity %',
      addLabel: 'Add School QC & Resilience Audit',
      columns: [
        { key: 'qsId', label: 'District / Crisis', type: 'text', placeholder: 'SAF-01', mono: true },
        { key: 'baseVal', label: 'Unscreened Spoilage / Quality Reject %', type: 'number', placeholder: '18', step: '1', min: '1' },
        { key: 'endVal', label: 'Nurse + Parent-Committee Reject %', type: 'number', placeholder: '0.6', step: '0.2', min: '0' },
        { key: 'ptaOk', label: 'Parent-Teacher Daily Log Oversight %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'emgOk', label: 'Flood / Crisis Milk Reserve Coverage %', type: 'number', placeholder: '98', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'lotN', label: 'Daily School Milk Lots Screened', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'School Milk Spoilage & Defect Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'safPct', label: 'Mean Zero-Aflatoxin & Purity Pass Rate', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'emgOk', label: 'Mean Flood & Crisis Milk Reserve Continuity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'School Nurses & Community Health Midwives', roleResponsibility: 'Running 4-minute alcohol stability, lactometer, & boiling-temp tests prior to bell', coordinationCadence: 'Daily' },
      { organization: 'Parent-Teacher Milk Quality Committees', roleResponsibility: 'Co-signing transparent delivery ledgers and auditing farm feed storage against mold', coordinationCadence: 'Weekly' },
      { organization: 'District Disaster Logistics & Local UHT Dairies', roleResponsibility: 'Maintaining rotating 30-day shelf-stable local UHT packs for monsoon flood cutoffs', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Enforce Strict Zero-Tolerance on Aflatoxin M1 in Child Feeds', description: 'Reject moldy silage at partner dairy barns rather than blending contaminated milk down.' },
      { label: 'Give School Nurses & Parents Independent Rejection Authority', description: 'Pay suppliers cleanly for safe milk while authorizing nurses to dump sour cans immediately.' },
      { label: 'Support Struggling Barns to Fix Hygiene Instead of Quietly Blacklisting', description: 'Send village milk-quality advisors within 24 hr whenever a batch fails nurse screening.' },
      { label: 'Sustain Local UHT Disaster Stocks from Domestic Smallholder Surplus', description: 'Never use crisis reserves as a backdoor excuse for permanent imported milk powder.' },
    ],
  },
  youth_agri_literacy_curricula_vocational_minifarms: {
    hypothesisLabel: 'Educational School Mini-Farms, Gamified Nutrition & Animal-Welfare Curricula, Youth 4-H Dairy Clubs, Farmer Hero Storybooks & Cartoons, Behavioral Nudges Over Sugary Drinks, Farm Visits Lifting Youth Farming Aspirations, Vocational Dairy/Vet/Agritech Tracks, Pesantren & Mission-School Hubs, School Cook Culinary Workshops, Teacher Nutrition-Ecology Modules, Youth Hygiene Ambassadors & Home Dietary Spillovers Hypothesis',
    sampleALabel: 'School Educational Mini-Farm / 4-H Youth Dairy Club / Vocational Dairy-Vet Track / Pesantren Hub / Sugary-Drink Milk Nudge',
    sampleBLabel: 'Sugary Drink Choice -64%, Youth Agri-Career Interest +48%, Home Milk Habits +42% & Cook Waste -50%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Nutr. Educ. Behav. / Agric. Educ.' },
      { key: 'ped', label: 'Youth Pedagogy / Hub', type: 'text', placeholder: 'Mini-farm / 4-H club / Vocational / Story' },
      { key: 'age', label: 'Student Cohort', type: 'text', placeholder: 'Primary / Adolescent / Vocational / Teacher' },
      { key: 'shift', label: 'Behavior & Career Δ', type: 'text', placeholder: 'Soda -64%, Career +48%, Home +42%' },
      { key: 'gap', label: 'Stigma / Drudgery', type: 'text', placeholder: 'Outdated view of farming poverty' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (School Mini-Farms, 4-H Clubs, Vocational Tracks & Storybooks)',
      title: 'School / Hub, Youth & Teachers Trained, Sugary-Drink Drop %, Agri-Career Lift +% & Track',
      addLabel: 'Add Youth Nutrition & Agri Program',
      columns: [
        { key: 'yeId', label: 'Academy / Club', type: 'text', placeholder: 'YTH-01', mono: true },
        { key: 'stuN', label: 'Students, Cooks & Teachers Engaged (#)', type: 'number', placeholder: '840', min: '10' },
        { key: 'sodCut', label: 'Sugary Drink Replacement by Milk %', type: 'number', placeholder: '64', step: '2', min: '0', max: '100' },
        { key: 'carUp', label: 'Youth Agri-Tech Career Interest Gain (+%)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'kind', label: 'Education & Hub Track', type: 'select', options: ['School Mini-Farms, Farm Visits & 4-H Clubs', 'Gamified Curricula, Storybooks & Sugary Nudges', 'Vocational Dairy/Vet Tracks & Pesantren Hubs', 'Teacher Modules, School Cooks & Home Spillovers'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Home Diet Spillover, Literacy Gain & Vocational Placement)',
      title: 'Baseline Knowledge / Soda Choice, Post-Program Score, Home Diet Spillover +% & Job/Club Retain %',
      addLabel: 'Add Education Impact Metric',
      columns: [
        { key: 'edId', label: 'School / Grade', type: 'text', placeholder: 'EDU-01', mono: true },
        { key: 'baseVal', label: 'Pre-Curriculum Poor Diet / Misconception %', type: 'number', placeholder: '62', step: '2', min: '5' },
        { key: 'endVal', label: 'Post-Curriculum Poor Choice Rate %', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'homUp', label: 'Household Family Milk/Nutrition Shift (+%)', type: 'number', placeholder: '42', step: '2', min: '0' },
        { key: 'jobPct', label: 'Vocational / Youth Ambassador Retention %', type: 'number', placeholder: '88', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'stuN', label: 'Students, Teachers & Cooks Engaged', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Unhealthy Child Drink & Nutrition Gap Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'carUp', label: 'Mean Youth Modern-Dairy Career Interest', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'homUp', label: 'Mean Home Household Nutrition Spillover', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Vocational High Schools & Pesantren Dairy Hubs', roleResponsibility: 'Running student-operated clean milking parlors, yogurt kitchens, and solar chillers', coordinationCadence: 'Monthly' },
      { organization: 'Children’s Illustrators & Science Teachers', roleResponsibility: 'Co-creating joyous comic books celebrating smallholder dairy farmers as nutrition heroes', coordinationCadence: 'Quarterly' },
      { organization: '4-H Youth Dairy Clubs & Hygiene Ambassadors', roleResponsibility: 'Leading handwashing, cup-cleaning, and anti-soda school snack campaigns peer-to-peer', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Keep School Mini-Farm Calf Care Strictly Humane & Educational', description: 'Never use school livestock projects as unpaid child farm labor; prioritize gentle husbandry.' },
      { label: 'Portray Smallholder Dairy Farmers with Modern Dignity', description: 'Reject condescending rural stereotypes in curricula; highlight applied biology and science.' },
      { label: 'Exclude Commercial Junk-Food Sponsorships from School Canteens', description: 'Protect nutrition education spaces cleanly from corporate sweetened-beverage branding.' },
      { label: 'Include Rural Girls Equally in Vocational Vet & Agritech Tracks', description: 'Reserve hands-on pasteurizer, lab, and AI-breeding scholarships equitably for female youth.' },
    ],
  },
  school_milk_procurement_pppp_economics_playbook: {
    hypothesisLabel: 'Local Government Procurement Economic Multipliers, Universal PPPP Co-Financing Models, School Milk Subsidies Stabilizing Farmer Income, Classroom Micro-Sponsorship Donor Apps, Commercial Solidarity Orphanage Milk Levies, Cross-Cultural School Milk Lessons (Thailand, Japan, India), Adult Workforce SROI, Open District Playbooks, Public Liters/Stunting Dashboards, 80% Domestic Milk Mandates, Ethical Child-Farmer Narratives & Master Farm-to-School Blueprint Hypothesis',
    sampleALabel: 'Local Procurement Multiplier / Universal PPPP Finance / 80% Domestic Milk Mandate / Solidarity Orphanage Levy / Open District Playbook',
    sampleBLabel: 'Local Economy Multiplier ×2.3, Adult Productivity SROI 4.8:1, Farmer Income Volatility -58% & >=80% Local Milk',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / World Dev.' },
      { key: 'model', label: 'Procurement / Finance Model', type: 'text', placeholder: 'PPPP / 80% Domestic / Solidarity levy' },
      { key: 'bench', label: 'Global / District Reference', type: 'text', placeholder: 'Thailand / Japan / India / District' },
      { key: 'return', label: 'Multiplier & SROI Δ', type: 'text', placeholder: 'Mult x2.3, SROI 4.8:1, Vol -58%' },
      { key: 'gap', label: 'Import / Audit Risk', type: 'text', placeholder: 'Powder lobbying / Leaky procurement' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Local Procurement Multipliers, PPPP Co-Financing & 80% Mandates)',
      title: 'District / Fund, Smallholder Milk Guaranteed %, Local Multiplier (x), Workforce SROI & Lever',
      addLabel: 'Add School Milk Policy & Finance',
      columns: [
        { key: 'spId', label: 'District / Scheme', type: 'text', placeholder: 'PRO-01', mono: true },
        { key: 'locPct', label: 'Domestic Fresh Milk Procurement Floor %', type: 'number', placeholder: '85', step: '5', min: '0', max: '100' },
        { key: 'mltX', label: 'Village Local Economy Multiplier (x)', type: 'number', placeholder: '2.3', step: '0.1', min: '1' },
        { key: 'sroi', label: 'Lifetime Adult Productivity SROI (x:1)', type: 'number', placeholder: '4.8', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'Policy & Co-Financing Track', type: 'select', options: ['Local Procurement Multipliers & 80% Mandates', 'PPPP Universal Finance & Solidarity Orphan Levies', 'Thailand/Japan/India Lessons & Workforce SROI', 'Open District Playbooks, Dashboards & Narratives'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Farmer Income Stabilization, Import Replacement & Playbook Scale)',
      title: 'Imported Powder Share %, Post-Mandate Import %, Farmer Income Volatility Cut % & Dashboard Open %',
      addLabel: 'Add Macroeconomic & Policy Audit',
      columns: [
        { key: 'peId', label: 'Region / Policy', type: 'text', placeholder: 'POL-26', mono: true },
        { key: 'baseVal', label: 'Baseline Imported Powder Share %', type: 'number', placeholder: '68', step: '2', min: '1' },
        { key: 'endVal', label: 'Mandated Local Fresh Milk Import Share %', type: 'number', placeholder: '12', step: '2', min: '0' },
        { key: 'volCut', label: 'Smallholder Year-Round Income Volatility Cut %', type: 'number', placeholder: '58', step: '2', min: '0', max: '100' },
        { key: 'opnOk', label: 'Public Liters & Stunting Dashboard %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'locPct', label: 'Mean Domestic Fresh Milk Mandate Share', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Imported Powder Dependency Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'mltX', label: 'Mean Rural Economy Procurement Multiplier', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'sroi', label: 'Mean Lifetime Workforce Productivity SROI', unit: ':1', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Provincial Education & Dairy Procurement Boards', roleResponsibility: 'Writing multi-year guaranteed off-take contracts enforcing >=80% domestic smallholder fresh milk', coordinationCadence: 'Quarterly' },
      { organization: 'PPPP Philanthropic & Commercial Solidarity Partners', roleResponsibility: 'Matching classroom micro-sponsorships and commercial dairy orphanage-milk solidarity levies', coordinationCadence: 'Monthly' },
      { organization: 'Open-Playbook Civic Dashboard Teams', roleResponsibility: 'Publishing real-time district liters delivered, village farm payments, & stunting drops openly', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Represent Children and Dairy Farmers with Equal Dignity in Campaigns', description: 'Reject pity-driven poverty imagery; showcase thriving partnerships nourishing healthy kids.' },
      { label: 'Lock Out Imported Powder Loopholes via Lot-Trace Audits', description: 'Verify milk origin down to co-op chilling tanks so traders cannot repackage cheap imports.' },
      { label: 'Ensure Classroom Sponsorship Apps Charge Zero Predatory Platform Fees', description: 'Pass 95%+ of micro-donor rupees/rupiah straight into fresh village school milk deliveries.' },
      { label: 'Share Open District Launch Playbooks Free Under CC-BY', description: 'Enable every rural municipality to copy Thailand/Japan/India success models cheaply.' },
    ],
  },
};

export function buildCluster75Config(spec: Cluster75ConfigSpec): ProjectInstrumentConfig {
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
