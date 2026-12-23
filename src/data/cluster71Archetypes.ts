import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster71Archetype =
  | 'ergonomic_milking_tools_chutes_lifts'
  | 'zoonotic_respiratory_ppe_clean_water'
  | 'machinery_biogas_electrical_fire_safety'
  | 'heat_vectors_pregnant_elder_child_equity'
  | 'mental_health_insurance_childcare_charter';

export interface Cluster71ConfigSpec {
  slug: string;
  archetype: Cluster71Archetype;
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

const ARCHETYPES: Record<Cluster71Archetype, Tpl> = {
  ergonomic_milking_tools_chutes_lifts: {
    hypothesisLabel: 'Hand-Milking Lower-Back & Wrist Musculoskeletal Disorders, Ergonomic Stools/Pit Parlors/Bucket Carriers, Low-Stress Restraint Chutes, Labor-Saving Chaff Cutters & Feed Carts for Women, Ergonomic Napier Grass & Trench Tools, Slip-Resistant Flooring, Milk-Can Lifting Hubs, Mechanized Milkers for Aging Farmers, Ergonomic Hoof-Trimming Chutes, Lightweight Aluminum/Polymer Cans, Youth Ergonomic Career Appeal, Dual-Wheel Manure Wheelbarrows & Abattoir Carcass Exoskeletons Hypothesis',
    sampleALabel: 'Ergonomic Stools & Pit Parlors / Low-Stress Crush Chute / Women Chaff Cutters & Carts / Dual-Wheel Barrow / Lightweight Milk Can / Abattoir Lift-Assist',
    sampleBLabel: 'REBA/RULA Strain Score -58%, Lumbar/Wrist Pain -64%, Women Time Saved +1.8 hr/day & Crushing/Fall Incidents -85%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Ergon. / J. Agromedicine' },
      { key: 'tool', label: 'Ergonomic Design', type: 'text', placeholder: 'Pit parlor / Crush chute / Dual barrow / Exo' },
      { key: 'biomech', label: 'REBA & Spinal Load', type: 'text', placeholder: 'REBA 10->4, L5-S1 -48%' },
      { key: 'outcome', label: 'Pain & Time Δ', type: 'text', placeholder: '-64% strain, +1.8h saved' },
      { key: 'gap', label: 'Adoption Barrier', type: 'text', placeholder: 'Fabrication cost / barn width' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Ergonomic Tool & Barn Retrofit Deployments)',
      title: 'Co-Op / Barn, Farmers Equipped, Peak Load Drop %, Time Saved (hr/wk) & Track',
      addLabel: 'Add Ergonomic Retrofit',
      columns: [
        { key: 'erId', label: 'Village / Parlor', type: 'text', placeholder: 'ERG-01', mono: true },
        { key: 'frmN', label: 'Farmers Equipped (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'lodCut', label: 'Spinal / Wrist Load Cut %', type: 'number', placeholder: '58', step: '2', min: '5', max: '95' },
        { key: 'hrSav', label: 'Drudgery Time Saved (hr/wk)', type: 'number', placeholder: '11', step: '1', min: '0' },
        { key: 'kind', label: 'Ergonomic Upgrade Pillar', type: 'select', options: ['Milking Stools, Pit Parlors & Light Cans', 'Low-Stress Restraint & Hoof-Trim Chutes', 'Women Chaff Cutters, Carts & Dual Barrows', 'Slip-Proof Floors & Abattoir Lift-Assists'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Musculoskeletal Pain, Fall Cuts & Youth Retention)',
      title: 'Baseline MSD Rate %, Retrofit MSD Rate %, Workdays Saved & Youth/Elder Retention %',
      addLabel: 'Add Ergonomic Audit',
      columns: [
        { key: 'eaId', label: 'Cohort / Quarter', type: 'text', placeholder: 'QTR-04', mono: true },
        { key: 'baseVal', label: 'Baseline Back/Wrist Pain %', type: 'number', placeholder: '74', step: '2', min: '1' },
        { key: 'endVal', label: 'Post-Ergonomic Pain %', type: 'number', placeholder: '26', step: '2', min: '0' },
        { key: 'daySav', label: 'Sick / Injury Days Avoided (#)', type: 'number', placeholder: '140', step: '5', min: '0' },
        { key: 'retPct', label: 'Youth / Aging Career Continuation %', type: 'number', placeholder: '88', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farmers Using Ergonomic Upgrades', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Musculoskeletal Pain Incidence Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'lodCut', label: 'Mean Spinal & Wrist Load Drop', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'hrSav', label: 'Mean Weekly Drudgery Saved', unit: ' hr', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Ergonomists & Village Metal/Wood Fabricators', roleResponsibility: 'Building pit-parlor rails, headlock chutes, & dual-wheel barrows from local steel', coordinationCadence: 'Monthly' },
      { organization: 'Women Dairy Farmer Collectives', roleResponsibility: 'Co-designing handle heights, light polymer milk cans, and chaff-cutter feed carts', coordinationCadence: 'Monthly' },
      { organization: 'Youth Agritech Apprentices & Abattoir Stewards', roleResponsibility: 'Testing slip-resistant grooved concrete floors and overhead carcass rail assists', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Design Tools Specifically for Female Anthropometry', description: 'Size grip diameters, step heights, & barrow balances for women who do most milking.' },
      { label: 'Open-Source Local Chute & Cart Fabrication Drawings', description: 'Publish simple weld measurements free so village smiths build safe chutes affordably.' },
      { label: 'Never Sacrifice Cow Calmness for Mechanical Speed', description: 'Pad headlocks and groove barn floors so both cattle and handlers move calmly.' },
      { label: 'Subsidize Heavy-Lift Equipment for Elderly Keepers', description: 'Provide co-op vouchers for lightweight aluminum cans and bucket trolleys.' },
    ],
  },
  zoonotic_respiratory_ppe_clean_water: {
    hypothesisLabel: 'Village Zoonotic Exposure (Brucellosis, Leptospirosis, Ringworm), Tropical Barn PPE Kits, Barn Ammonia/Dust/Smoke Respiratory Health, Clean Biogas Stoves Ending Household Smoke, Para-Vet Needle-Stick & Sharps Safety, Disinfectant & Urea Chemical Burns, Acidic Silage/Ammonia Eye Splashes, Livestock-Market Handwashing Sanitation, Mobile Co-Op Farmer Health Clinics & Clean Barn Water Cutting Dermatitis Hypothesis',
    sampleALabel: 'Breathable Tropical Barn PPE / Clean Biogas Cookstove / Para-Vet Sharps Box / Barn Eye-Wash & Handwash Hub / Mobile Co-Op Clinic',
    sampleBLabel: 'Zoonotic Seroconversion -78%, Women PM2.5 Smoke -88%, Needle-Sticks -92% & Hand Dermatitis -74%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Occup. Environ. Med. / One Health' },
      { key: 'hazard', label: 'Bio / Chemical / Smoke Risk', type: 'text', placeholder: 'Brucella / NH3-PM2.5 / Sharps / Silage acid' },
      { key: 'protect', label: 'PPE / Clean Control', type: 'text', placeholder: 'Nitrile + boots / Biogas stove / Auto-retract' },
      { key: 'health', label: 'Exposure & Illness Δ', type: 'text', placeholder: '-78% zoonosis, -88% PM2.5' },
      { key: 'gap', label: 'Tropical Barrier', type: 'text', placeholder: 'Heat discomfort wearing rubber' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barn PPE, Clean Stoves, Sharps & Water Stations)',
      title: 'Village / Market, Workers Covered, Hazard Cut %, Mobile Screening & Mode',
      addLabel: 'Add Health Protection',
      columns: [
        { key: 'zhId', label: 'Hub / Co-Op', type: 'text', placeholder: 'ZOO-01', mono: true },
        { key: 'wrkN', label: 'Workers & Para-Vets Covered (#)', type: 'number', placeholder: '220', min: '1' },
        { key: 'ppePct', label: 'PPE / Safe Sharps / Wash Uptake %', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
        { key: 'pmCut', label: 'NH3 / Smoke / Pathogen Drop %', type: 'number', placeholder: '82', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Occupational Hygiene Pillar', type: 'select', options: ['Brucellosis/Lepto Guards & Tropical PPE', 'Clean Biogas Stoves & Barn NH3 Ventilation', 'Para-Vet Sharps Boxes & Urea/Silage Eye Wash', 'Market Handwash & Mobile Screening Clinics'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Zoonotic Cases, Respiratory Cough & Dermatitis)',
      title: 'Unprotected Illness/Sticks, Protected Rate, Clinic Referrals & Dermatitis Cut %',
      addLabel: 'Add Clinical Surveillance',
      columns: [
        { key: 'csId', label: 'District / Year', type: 'text', placeholder: 'CLN-26', mono: true },
        { key: 'baseVal', label: 'Baseline Illness / Needle-Stick Rate %', type: 'number', placeholder: '32', step: '1', min: '1' },
        { key: 'endVal', label: 'Protected Worker Rate %', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'derCut', label: 'Barn Skin Dermatitis Cut %', type: 'number', placeholder: '74', step: '2', min: '0', max: '100' },
        { key: 'scrN', label: 'Farmers Screened at Mobile Clinic (#)', type: 'number', placeholder: '185', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'wrkN', label: 'Farmers & Para-Vets Protected', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Zoonotic & Sharps Injury Rate Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'pmCut', label: 'Mean Smoke, NH3 & Hazard Drop', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'derCut', label: 'Mean Clean-Water Dermatitis Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Community Health Clinics & Para-Vet Guilds', roleResponsibility: 'Running quarterly co-op lung, Brucella, & vision checkups plus safe sharps disposal', coordinationCadence: 'Quarterly' },
      { organization: 'Biogas Clean-Cooking & Barn Hygiene Co-Ops', roleResponsibility: 'Fitting clean biogas burners and plumbed parlor eye-wash & soap sinks', coordinationCadence: 'Monthly' },
      { organization: 'Livestock Market Committees', roleResponsibility: 'Maintaining potable water taps, boot dips, & handwashing stations at trading yards', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Supply Breathable Tropical PPE Actually Wearable in Heat', description: 'Replace suffocating plastic suits with vented cotton-aprons, nitrile gloves, & face shields.' },
      { label: 'Ensure Free Post-Exposure Care for Village Para-Vets', description: 'Guarantee immediate clinic treatment and sharps containers for every field vaccinator.' },
      { label: 'Prioritize Women Kitchen Smoke Elimination via Biogas', description: 'Track women’s PM2.5 coughing relief as a headline dairy-digester health metric.' },
      { label: 'Provide Bilingual Safety Labels on Urea & Acid Silage Drums', description: 'Protect illiterate helpers from blinding splashes and toxic chlorine-ammonia mixing.' },
    ],
  },
  machinery_biogas_electrical_fire_safety: {
    hypothesisLabel: 'Safe Biogas H2S Digester Maintenance Protocols, Feed-Chopper Safety Guards & Emergency Shut-Offs, Feed-Mill & Parlor Noise-Induced Hearing Loss, Co-Op First-Aid & Trauma Kits, Illustrated Low-Literacy Machinery Pictograms, Solar LED Nighttime Barn Lighting, Wet-Parlor Electrical Shock Hazards, Bull & AI Behavioral Safety Checklists, Hay/Concentrate Fire Prevention & Motorcycle Milk-Can Traffic Safety Hypothesis',
    sampleALabel: 'Two-Person H2S Digester Entry / Chopper Hopper Guard & E-Stop / GFCI Wet-Parlor Wiring / Visual Safety Pictograms / LED Barn Light',
    sampleBLabel: 'Zero Confined-Space Fatalities, Chopper Amputations -95%, Wet Parlor Shock Events 0 & Night Falls -82%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Saf. Sci. / J. Agric. Saf. Health' },
      { key: 'system', label: 'Machine / Energy Hazard', type: 'text', placeholder: 'Digester H2S / Chopper / GFCI / Hay fire' },
      { key: 'guard', label: 'Engineering Control', type: 'text', placeholder: 'Blower + detector / Long chute + E-stop' },
      { key: 'safety', label: 'Injury & Outage Δ', type: 'text', placeholder: '0 deaths, -95% amputations' },
      { key: 'gap', label: 'Compliance Gap', type: 'text', placeholder: 'Bypassed machine guards' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Engineering Guards, H2S, GFCI, Lighting & Fire)',
      title: 'Co-Op / Plant, Machines/Sites Guarded, Guard Compliance %, Noise/Lux Fix & Pillar',
      addLabel: 'Add Safety Engineering',
      columns: [
        { key: 'msId', label: 'Plant / Barn', type: 'text', placeholder: 'SAF-01', mono: true },
        { key: 'sitN', label: 'Choppers / Parlors / Bikes Secured (#)', type: 'number', placeholder: '64', min: '1' },
        { key: 'cmpPct', label: 'Lockout / Guard / GFCI Pass %', type: 'number', placeholder: '94', step: '2', min: '0', max: '100' },
        { key: 'dBLux', label: 'Hearing Guard / Night Visibility +%', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Rural Engineering Safety', type: 'select', options: ['Biogas H2S Confined-Space & Hay Fire Rules', 'Feed Chopper Guards, E-Stops & Mill Hearing', 'Wet-Parlor GFCI Wiring & Solar LED Lighting', 'Pictograms, Trauma Kits & Milk-Bike Racks'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Trauma Cuts, Shock/Gas Incidents & First-Aid Response)',
      title: 'Pre-Audit Injuries/yr, Post-Guard Incidents/yr, Response (min) & Audit Pass %',
      addLabel: 'Add Safety Incident Log',
      columns: [
        { key: 'siId', label: 'Co-Op / Year', type: 'text', placeholder: 'YR-26', mono: true },
        { key: 'baseVal', label: 'Pre-Guard Severe Injuries / Falls (#)', type: 'number', placeholder: '28', step: '1', min: '1' },
        { key: 'endVal', label: 'Post-Safety Incidents (#)', type: 'number', placeholder: '2', step: '1', min: '0' },
        { key: 'rspMin', label: 'Trauma First-Aid Response (min)', type: 'number', placeholder: '6', step: '1', min: '1' },
        { key: 'picAcc', label: 'Pictogram Worker Comprehension %', type: 'number', placeholder: '95', step: '1', min: '40', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'sitN', label: 'Machines, Parlors & Digesters Secured', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Severe Machinery, Shock & Fall Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Guard, GFCI & Lockout Pass', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'picAcc', label: 'Mean Pictogram Safety Understanding', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Machine Shops & Rural Electricians', roleResponsibility: 'Retrofitting extended feed-hopper chutes, kick-bars, & waterproof GFCI breakers cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Biogas Technicians & Co-Op Fire Wardens', roleResponsibility: 'Enforcing outside-only dome desludging, portable H2S badges, & hay-loft extinguishers', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative First-Aid & Rider Safety Volunteers', roleResponsibility: 'Stocking bleeding/burn kits and fitting balanced low-center milk racks on motorcycles', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Forbid Lone Unventilated Entry into Biogas Pits', description: 'Require suction sludge pumps or external poles, H2S meters, and safety harnesses always.' },
      { label: 'Mandate Physical Chopper Guards at Local Welders', description: 'Prevent cheap unguarded blades from leaving rural workshops without dead-man bars.' },
      { label: 'Use Text-Free Illustrated Pictograms on Every Machine', description: 'Ensure seasonal and low-literacy workers grasp hand, gas, and shock warnings instantly.' },
      { label: 'Separate Waterproof Low-Voltage Solar Lights in Parlors', description: 'Eliminate tangled live AC wires hanging over wet concrete milking floors.' },
    ],
  },
  heat_vectors_pregnant_elder_child_equity: {
    hypothesisLabel: 'Tropical Sun Forage-Harvester Heat Stress & Dehydration, Pastoralist Child Labor vs. School-Compatible Herding Models, Accessible Barns for Elderly & Disabled Farmers, Shaded Pastoral Grazing Rest Stations, Gentle Stockmanship -80% Kicking/Goring, Pregnant Farmer Toxoplasmosis/Q-Fever/Heavy-Lift Guard, Vector-Borne Dengue/Malaria/Scrub Typhus in Forage Cutters & Fair Commercial Ranch Shift/Leave Standards Hypothesis',
    sampleALabel: 'Morning Shift Forage Hydration / School-Sync Herding / Elder-Accessible Barn / Shaded Grazing Oasis / Gentle Stockmanship / Maternal Farm Guard',
    sampleBLabel: 'Harvester Heat Syncope -85%, School Attendance +34%, Handler Kick/Gore -80% & Maternal Lift Strain 0%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Biometeorol. / Rural Sociol.' },
      { key: 'group', label: 'Vulnerable Group / Risk', type: 'text', placeholder: 'Forage cutters / Youth / Pregnant / Elders' },
      { key: 'measure', label: 'Equity & Safety Redesign', type: 'text', placeholder: 'Shade + oral salts / Low-stress calm / School sync' },
      { key: 'impact', label: 'Health & Equity Δ', type: 'text', placeholder: '-85% heat stress, -80% kicks, +34% school' },
      { key: 'gap', label: 'Structural Constraint', type: 'text', placeholder: 'Seasonal labor peaks' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Inclusive Heat, Stockmanship, Maternal & Youth Programs)',
      title: 'Community / Ranch, Vulnerable Workers Safeguarded, Gentle/Heat Score % & Track',
      addLabel: 'Add Equity Protection',
      columns: [
        { key: 'eqId', label: 'District / Ranch', type: 'text', placeholder: 'INC-01', mono: true },
        { key: 'benN', label: 'Protected Women, Youth & Elders (#)', type: 'number', placeholder: '190', min: '1' },
        { key: 'shdPct', label: 'Shade, Gentle-Handling & PPE Match %', type: 'number', placeholder: '91', step: '2', min: '0', max: '100' },
        { key: 'hrsLim', label: 'Compliant Safe Shift Cap (hr/wk)', type: 'number', placeholder: '42', step: '1', min: '10' },
        { key: 'kind', label: 'Inclusive Safety Focus', type: 'select', options: ['Heat Hydration, Vector Guards & Grazing Shade', 'Gentle Stockmanship (-80% Kicks & Gorings)', 'Pregnant Farmer Toxoplasmosis & Lift Guard', 'Child-School Sync & Elder/Disabled Barns'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Heat/Kick Incidents, School Hours & Fair Ranch Compliance)',
      title: 'Pre-Program Incidents/Misses, Protected Rate, School/Shift Gain % & Maternal Safety %',
      addLabel: 'Add Equity Audit',
      columns: [
        { key: 'eaId', label: 'Season / Cohort', type: 'text', placeholder: 'DRY-S1', mono: true },
        { key: 'baseVal', label: 'Baseline Heat/Kick/Vector Cases (#)', type: 'number', placeholder: '55', step: '2', min: '1' },
        { key: 'endVal', label: 'Protected Cohort Cases (#)', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'schUp', label: 'Pastoral Child School Attendance (+%)', type: 'number', placeholder: '34', step: '2', min: '0' },
        { key: 'matOk', label: 'Maternal Task Reallocation Match %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'benN', label: 'Women, Youth, Elders & Harvesters Covered', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Heat, Vector & Cattle-Kick Injury Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'schUp', label: 'Mean Pastoral School Attendance Gain', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'matOk', label: 'Mean Pregnant Worker Task-Safety Match', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Pastoralist Parent & Mobile-School Committees', roleResponsibility: 'Replacing full-day child herding with shared rotational adult watch and flex schooling', coordinationCadence: 'Monthly' },
      { organization: 'Low-Stress Stockmanship Trainers', roleResponsibility: 'Coaching calm flight-zone handling slashing panic kicking and crushing injuries 80%', coordinationCadence: 'Monthly' },
      { organization: 'Maternal Health Midwives & Disability Advocates', roleResponsibility: 'Reassigning calving-pen Q-fever/heavy-lift chores and widening elder barn walkways', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Shield Pregnant Farmers from Calving Fluids & Heavy Lifts', description: 'Rotate co-op duties so expectant mothers avoid Toxoplasma, Q-fever, & 40-kg cans.' },
      { label: 'Never Punish Pastoralist Families—Enable Schooling', description: 'Support shared village herder pools and solar troughs so boys and girls stay in school.' },
      { label: 'Schedule Forage Harvest Before 10 AM Solar Heat Peaks', description: 'Mandate shaded electrolyte rest stations and permethrin-treated long sleeves.' },
      { label: 'Adapt Barn Doors & Gates for Aging & Disabled Keepers', description: 'Install lever latches, smooth ramps, & waist-high feeders keeping elders independent.' },
    ],
  },
  mental_health_insurance_childcare_charter: {
    hypothesisLabel: 'Farmer Mental Health, Debt & Burnout, Co-Op Occupational Health Insurance & Accident Funds, Co-Op Shared-Labor Relief Pools When Sick/Injured, Post-Culling Psychological First Aid, Legal Protections & Social Security for Informal Ranch Hands, Participatory Gendered Ergonomic Audits, Co-Op Childcare Next to Milk Hubs, Occupational Health Upgrade Productivity ROI & Master Farmer Well-Being Charter Hypothesis',
    sampleALabel: 'Co-Op Accident Fund & Relief Labor Pool / Post-Culling Trauma Aid / Informal Hand Social Security / Hub Childcare Co-Op / Master Safety Charter',
    sampleBLabel: 'Farmer Burnout Distress -46%, Sick-Farm Milk Loss 0%, Childcare Time +3.2 hr/day & Health Upgrade ROI 3.8×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Soc. Sci. Med. / World Dev.' },
      { key: 'institution', label: 'Social Protection / Audit', type: 'text', placeholder: 'Relief pool / Health fund / Childcare / Charter' },
      { key: 'coverage', label: 'Beneficiaries & Governance', type: 'text', placeholder: 'Micro-dues + co-op / informal ranch hands' },
      { key: 'impact', label: 'Wellbeing & ROI Δ', type: 'text', placeholder: '-46% distress, 3.8× ROI' },
      { key: 'gap', label: 'Fiscal Challenge', type: 'text', placeholder: 'Informal payroll registration' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Social Security, Relief Pools, Childcare & Participatory Audits)',
      title: 'Co-Op / Region, Families/Hands Insured, Relief/Childcare Access % & Track',
      addLabel: 'Add Social Safety Net',
      columns: [
        { key: 'wbId', label: 'Co-Op / Guild', type: 'text', placeholder: 'WEL-01', mono: true },
        { key: 'mbrN', label: 'Members & Ranch Hands Covered (#)', type: 'number', placeholder: '340', min: '1' },
        { key: 'relPct', label: 'Sick Relief / Health Fund Active %', type: 'number', placeholder: '88', step: '2', min: '0', max: '100' },
        { key: 'payUsd', label: 'Co-Op Accident / Relief Reserve ($)', type: 'number', placeholder: '6500', step: '250', min: '0' },
        { key: 'kind', label: 'Farmer Wellbeing Pillar', type: 'select', options: ['Mental Health, Debt Relief & Culling Trauma Aid', 'Co-Op Accident Funds & Sick-Relief Labor Pools', 'Informal Ranch-Hand Law & Hub Childcare Co-Ops', 'Participatory Audits, ROI & Master Charter'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Burnout Drop, Continuity During Illness & Upgrade ROI)',
      title: 'Baseline Distress/Loss, Protected Score, Working-Mother Hours & Productivity ROI (×)',
      addLabel: 'Add Wellbeing Audit',
      columns: [
        { key: 'waId', label: 'Co-Op / Year', type: 'text', placeholder: 'WEL-Y2', mono: true },
        { key: 'baseVal', label: 'Pre-Safety Distress / Sick-Loss Index', type: 'number', placeholder: '72', step: '2', min: '1' },
        { key: 'endVal', label: 'Supported Community Index', type: 'number', placeholder: '38', step: '2', min: '0' },
        { key: 'chcHr', label: 'Mother Milk-Hub Work Hours Freed (/d)', type: 'number', placeholder: '3.2', step: '0.2', min: '0' },
        { key: 'roiX', label: 'Occupational Health Upgrade ROI (×)', type: 'number', placeholder: '3.8', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'mbrN', label: 'Farmers & Informal Hands Insured', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Burnout & Illness Income-Shock Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'chcHr', label: 'Mean Childcare Co-Op Time Freed', unit: ' hr/d', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Safety Upgrade Productivity ROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Peer-Support Counselors & Clergy Networks', roleResponsibility: 'Delivering post-outbreak culling psychological first aid and debt-stress counseling', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Co-Op Mutual Accident & Relief Boards', roleResponsibility: 'Dispatching trained relief milkers within 12 hr when a member falls sick or injured', coordinationCadence: 'Weekly' },
      { organization: 'Mothers’ Milk-Hub Childcare & Labor Advocates', roleResponsibility: 'Co-locating safe play-care beside chilling hubs and registering ranch hands for pensions', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Treat Farmer Mental Health Alongside Herd Health', description: 'Pair outbreak compensation checks automatically with confidential peer trauma check-ins.' },
      { label: 'Include Landless Informal Herders in Social Security', description: 'Extend co-op medical and accident coverage to hired ranch hands, not just herd owners.' },
      { label: 'Audit Safety Upgrades Separately with Women & Men', description: 'Run separate participatory walks so female fatigue and unpaid hazards are never overlooked.' },
      { label: 'Anchor Every Co-Op Budget Around Zero-Harm Farming', description: 'Treat ergonomic gear, childcare, & relief labor as high-ROI productivity infrastructure.' },
    ],
  },
};

export function buildCluster71Config(spec: Cluster71ConfigSpec): ProjectInstrumentConfig {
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
