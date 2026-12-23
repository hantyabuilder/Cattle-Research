import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster59Archetype =
  | 'flooring_mats_compost_sand_drainage'
  | 'laminitis_sara_minerals_poultices'
  | 'trimming_chutes_blocks_mobile_vans'
  | 'gait_vision_thermal_acoustic_sensors'
  | 'stockmanship_zoonosis_coops_manual';

export interface Cluster59ConfigSpec {
  slug: string;
  archetype: Cluster59Archetype;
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

const ARCHETYPES: Record<Cluster59Archetype, Tpl> = {
  flooring_mats_compost_sand_drainage: {
    hypothesisLabel: 'Rubber Mats vs. Compost Pack, Concrete Grooving, 2.5% Drains, Geo-Cell Pads, Sand Stalls, Biochar Bedding, Neck-Rails, Bamboo Slats, Walkways, Loafing Mounds, Tire Mats & Biogas Bedding Hypothesis',
    sampleALabel: 'Compost Pack / Diamond Grooving / Slope Drains / Geo-Cell Trough / River Sand / Biochar Bed / Stall Geometry / Slats / Mounds / Tire Mats',
    sampleBLabel: 'Lesion/Mud/Slip Cut %, Lying Time 12+ hr/d, Cleanliness/Friction PTV & Bedding Savings',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Appl. Anim. Behav.' },
      { key: 'surface', label: 'Flooring / Bed', type: 'text', placeholder: 'Sand / Compost Pack / Tire Mat' },
      { key: 'metric', label: 'Cow Metric', type: 'text', placeholder: 'Lie >12h / PTV >=55 / NH3 ↓' },
      { key: 'gain', label: 'Claw / Welfare Δ', type: 'text', placeholder: '-68% lesions, +2.4h lie' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Sand pit / monsoon mud' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Barns, Cubicles & Bedding Trials)',
      title: 'Barn / Pen, Cows Covered, Lying Time hr/d & Flooring Track',
      addLabel: 'Add Barn Surface',
      columns: [
        { key: 'brId', label: 'Barn / Stall', type: 'text', placeholder: 'FLR-01', mono: true },
        { key: 'cowN', label: 'Cows / Stalls (#)', type: 'number', placeholder: '48', min: '1' },
        { key: 'lieHr', label: 'Lying Time (hr/d)', type: 'number', placeholder: '12.6', step: '0.2', min: '4', max: '18' },
        { key: 'dryPct', label: 'Dry / Traction %', type: 'number', placeholder: '94', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Surface Design', type: 'select', options: ['Compost Pack / Sand Stalls / Biochar', 'Diamond Grooving / 2.5% Drains / Neck-Rail', 'Geo-Cell Trough / Walkways / Dry Mounds', 'Bamboo Slats / Tire Mats / Biogas Bedding'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Claw Lesions, Slips & Productivity)',
      title: 'Bare Concrete Lesion %, Comfort Stall Lesion %, Milk Lift & Bed Save',
      addLabel: 'Add Flooring Audit',
      columns: [
        { key: 'faId', label: 'Quarter / Pen', type: 'text', placeholder: 'Q3-P1', mono: true },
        { key: 'baseVal', label: 'Baseline Lesion/Mud %', type: 'number', placeholder: '38', step: '1', min: '1' },
        { key: 'endVal', label: 'Comfort Barn Rate %', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'mlkAdd', label: 'Milk Gain (+L/cow/d)', type: 'number', placeholder: '2.1', step: '0.2' },
        { key: 'lifeYr', label: 'Surface Life (yr)', type: 'number', placeholder: '10', step: '1', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows in Comfort Stalls', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'lieHr', label: 'Mean Daily Lying Time', unit: ' hr/d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lesion / Mud / Slip Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'mlkAdd', label: 'Mean Milk Yield Lift', unit: ' L/d', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Smallholder & Medium Dairy Keepers', roleResponsibility: 'Maintaining dry sloped drains, loose deep sand/compost beds, and upcycled tire mats', coordinationCadence: 'Weekly' },
      { organization: 'Rural Barn Builders & Masons', roleResponsibility: 'Cutting 2.5% floor grades, diamond traction grooves, and cow-sized neck-rail cubicles', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Welfare & Mastitis Labs', roleResponsibility: 'Verifying biogas-dried bedding pathogen kill and 12+ hr/day lying comfort', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Give Cows 12+ Hours Cushion Rest Daily', description: 'Never force dairy cows onto bare wet concrete without sand, compost, or rubber mats.' },
      { label: 'Size Stalls to True Frame Geometry', description: 'Adjust brisket boards and neck rails so cows rise and lie without hock sores.' },
      { label: 'Sanitize Reclaimed Manure Bedding', description: 'Hold biogas drying floors >=68°C before returning solid fiber beneath udders.' },
      { label: 'Prevent Traumatic Alley Slips', description: 'Maintain PTV >=55 friction along milking exits and parlor hold pens.' },
    ],
  },
  laminitis_sara_minerals_poultices: {
    hypothesisLabel: 'Zero-Grazing Laminitis, Herbal Footbaths, Biotin-Zn-Met, Acidosis LPS, Road Wear, Herbal Poultices, Heat Standing, Fe/S Antagonism, Probiotic Spray, Crowding, Monsoon Mud, SARA & Crossbred Hoof Hypothesis',
    sampleALabel: 'Laminitis Burden / Herbal Footbath / Biotin-Zn / Acidosis LPS / Road Wear / Poultice / Heat Standing / Fe-S / Spray / SARA / Bos indicus',
    sampleBLabel: 'Digital Dermatitis / Ulcer / Lameness Cut %, Copper 0 ppm, Antibiotic-Free Cure & Milk / Estrus Recovery',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vet. J. / Prev. Vet. Med.' },
      { key: 'etiology', label: 'Metabolic / Derm. Factor', type: 'text', placeholder: 'SARA / DD / Biotin / Zebu' },
      { key: 'herd', label: 'Herd Design', type: 'text', placeholder: '60–320 cows, 6–12 mo' },
      { key: 'effect', label: 'Clinical Δ', type: 'text', placeholder: '-72% DD, 0 Cu residue' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Acidosis / monsoon mud' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Clinical Herds & Nutrition/Topical Care)',
      title: 'Herd / Group, Cows Screened, Cu/ABX-Free Compliance % & Factor',
      addLabel: 'Add Clinical Herd',
      columns: [
        { key: 'clId', label: 'Herd / Group', type: 'text', placeholder: 'CLN-01', mono: true },
        { key: 'cowN', label: 'Cows Screened (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'curPct', label: 'Cure / Soundness %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'phVal', label: 'Rumen pH / Horn MPa', type: 'number', placeholder: '6.3', step: '0.1', min: '4' },
        { key: 'kind', label: 'Pathway', type: 'select', options: ['Herbal Footbaths / Poultices / Foot Spray', 'SARA Prevention / LPS / Biotin-Zn-Met', 'Fe-S Antagonism / Bull Ca:P / Zebu Horn', 'Heat Standing / Crowding / Monsoon / Roads'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Prevalence, Fertility & Milk Gain)',
      title: 'Pre-Care Lameness %, Post-Care Rate %, Milk Recovered & Antibiotic-Free',
      addLabel: 'Add Herd Outcome',
      columns: [
        { key: 'hoId', label: 'Season / Audit', type: 'text', placeholder: 'MON-02', mono: true },
        { key: 'baseVal', label: 'Baseline Lame/DD %', type: 'number', placeholder: '34', step: '1', min: '1' },
        { key: 'endVal', label: 'Post-Protocol %', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'abxFree', label: 'Cu / ABX-Free Pass %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'mlkRec', label: 'Saved Milk (+L/cow/d)', type: 'number', placeholder: '2.8', step: '0.2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Clinically Audited', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'curPct', label: 'Mean Lesion Cure / Sound', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lameness & Lesion Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'abxFree', label: 'Cu / Antibiotic-Free Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Nutritionists & Forage Advisors', roleResponsibility: 'Balancing >22% peNDF effective fiber, biotin-Zn-Met, and Fe-S trace chelates', coordinationCadence: 'Monthly' },
      { organization: 'Village Veterinary & Herbal Formulators', roleResponsibility: 'Mixing copper-free herbal baths, postbiotic mists, and turmeric-honey poultices', coordinationCadence: 'Monthly' },
      { organization: 'Crossbred Dairy Cattle Breeders', roleResponsibility: 'Selecting dark-hoof Bos indicus hardness and steep heel-depth genetics cleanly', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Eliminate Toxic Copper Footbaths', description: 'Protect biogas digesters and village paddy soils by using herbal organic baths.' },
      { label: 'Treat Sore Claws Without Milk Residues', description: 'Prefer targeted topical botanical poultices over systemic off-label antibiotics.' },
      { label: 'Prevent Concentrate Acidosis at the Bunk', description: 'Keep adequate physically effective grass fiber ahead of grain boosts.' },
      { label: 'Ease Holding-Pen Wait Crowding', description: 'Provide >=1.8 m2/cow and <45 min wait windows stopping twisted claw trauma.' },
    ],
  },
  trimming_chutes_blocks_mobile_vans: {
    hypothesisLabel: 'Village Para-Vet Trimming, Portable Chutes, Tool Disinfection, Claw Blocks, Pasture Rehab, Bi-Annual ROI, Youth Hoof Vans, NSAID Analgesia & Dry-Cow Paddocks Hypothesis',
    sampleALabel: 'Para-Vet Guild / Portable Chute / Knife Biosecurity / Hardwood Block / Pasture Rehab / 6-Mo ROI / Youth Van / NSAID / Dry-Cow Yard',
    sampleBLabel: 'Trim ROI 7.5×, Tool Pathogen 0%, Recovery Speed +38% & Youth Mobile Service Earnings',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bovine Pract. / Anim. Welf.' },
      { key: 'tool', label: 'Care Protocol', type: 'text', placeholder: '5-Step / Chute / Block / NSAID' },
      { key: 'scale', label: 'Farms / Cows', type: 'text', placeholder: '40–400 smallholders' },
      { key: 'gain', label: 'Recovery / ROI Δ', type: 'text', placeholder: '7.5× ROI, +38% heal' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Road access / casting' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Mobile Chutes, Trims & Pain Relief)',
      title: 'Team / Van, Cows Trimmed, Tool Disinfection % & Intervention Track',
      addLabel: 'Add Hoof Team / Van',
      columns: [
        { key: 'htId', label: 'Team / Van', type: 'text', placeholder: 'VAN-01', mono: true },
        { key: 'cowN', label: 'Cows Serviced / Mo', type: 'number', placeholder: '180', min: '1' },
        { key: 'disPct', label: '60s Knife Disinfect %', type: 'number', placeholder: '100', step: '1', min: '0', max: '100' },
        { key: 'tMin', label: 'Chute Time (min/cow)', type: 'number', placeholder: '14', step: '1', min: '3' },
        { key: 'kind', label: 'Service Model', type: 'select', options: ['Youth Mobile Van + Portable Crush', 'Village Para-Vet 5-Step Routine', 'Hardwood/Rubber Blocks + NSAIDs', 'Pasture Turnout / Dry-Cow Rehab'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Healing, Longevity & Farm ROI)',
      title: 'Pre-Service Severe Ulcers, Post-Service Rate, Heal Speed + & ROI ×',
      addLabel: 'Add Service Cycle',
      columns: [
        { key: 'scId', label: 'Cycle / 6-Mo', type: 'text', placeholder: 'CYC-02', mono: true },
        { key: 'baseVal', label: 'Baseline Severe Lame %', type: 'number', placeholder: '22', step: '1', min: '1' },
        { key: 'endVal', label: '6-Mo Maintained %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'hlPct', label: 'Block + NSAID Heal %', type: 'number', placeholder: '91', step: '0.5', min: '0', max: '100' },
        { key: 'roiX', label: 'Farmer ROI (×)', type: 'number', placeholder: '7.4', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Preventively Trimmed', unit: '/mo', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'disPct', label: 'Mean Knife Biosecurity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Severe Ulcer Reduction Δ' },
      { kind: 'avg', source: 'downstream', key: 'roiX', label: 'Mean Farmer Service ROI', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Trained Youth Mobile Hoof-Care Vans', roleResponsibility: 'Operating trailer chutes, 60s knife peracetic dips, and $1.80 hardwood claw blocks', coordinationCadence: 'Weekly' },
      { organization: 'Cooperative Para-Vet Mentors', roleResponsibility: 'Supervising Dutch 5-step trimming accuracy and ketoprofen/meloxicam pain relief', coordinationCadence: 'Monthly' },
      { organization: 'Dry-Cow & Lame Rehab Paddocks', roleResponsibility: 'Providing soft-loam close-up pastures and 4-hr turf turnout windows cleanly', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Risky Rope-Casting Trims', description: 'Use portable belly-sling crush chutes protecting cows and trimmers from falls.' },
      { label: 'Disinfect Trimming Knives Every Barn', description: 'Prevent carrying digital dermatitis Treponema between smallholder villages.' },
      { label: 'Provide NSAIDs During Ulcer Surgery', description: 'Pair therapeutic paring and claw blocking with single-dose pain analgesia.' },
      { label: 'Recondition Hooves Ahead of Calving', description: 'Give close-up dry cows 60 days off hard bare floors prior to calving.' },
    ],
  },
  gait_vision_thermal_acoustic_sensors: {
    hypothesisLabel: 'CV Exit Gait Cameras, Thermal Coronary Scans, Milk/Estrus Losses, Sire Heritability, Low-Waste Footbaths, Pain Score Apps & Acoustic Step Sensors Hypothesis',
    sampleALabel: 'Vision Gait Cam / Thermal Scan / Milk-Heat Loss / Sire Foot Proof / Split Footbath / Locomotion App / Acoustic Step AI',
    sampleBLabel: 'Pre-Limp Lead Days 14–18 d, Detection AUC >=0.91, Kappa >=0.85 & Solution / Cull Savings',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric.' },
      { key: 'sensor', label: 'Detection Tool', type: 'text', placeholder: 'CV Cam / FLIR / Acoustic / App' },
      { key: 'leadTime', label: 'Early Lead', type: 'text', placeholder: '12–18 days pre-limp' },
      { key: 'acc', label: 'AUC / Kappa', type: 'text', placeholder: 'AUC 0.93 / k 0.86' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Mud splash / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cameras, Thermal & Acoustic Lanes)',
      title: 'Parlor / Node, Cows Monitored, Detection AUC/Kappa & Sensor Track',
      addLabel: 'Add Gait Sensor Node',
      columns: [
        { key: 'gsId', label: 'Parlor / Lane', type: 'text', placeholder: 'SNS-01', mono: true },
        { key: 'cowN', label: 'Cows Tracked (#)', type: 'number', placeholder: '220', min: '1' },
        { key: 'aucV', label: 'Sensitivity / AUC (%)', type: 'number', placeholder: '92', step: '1', min: '50', max: '100' },
        { key: 'leadD', label: 'Lead Before Limp (d)', type: 'number', placeholder: '15', step: '1', min: '0' },
        { key: 'kind', label: 'Diagnostic Tech', type: 'select', options: ['Exit-Lane Computer Vision Gait Cam', 'Coronary-Band Infrared Thermal Scan', 'Sub-$40 Floor Acoustic Step Sensor', 'Mobile Locomotion App / Footbath / Sire'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Early Triage & Avoided Loss)',
      title: 'Late-Caught Ulcer Cost, Early-Triage Cost, Solution/Cull Cut % & Lactations',
      addLabel: 'Add Triage Impact',
      columns: [
        { key: 'tiId', label: 'Cohort / Yr', type: 'text', placeholder: 'TRG-01', mono: true },
        { key: 'baseVal', label: 'Late-Triage Loss ($/c)', type: 'number', placeholder: '195', step: '5', min: '1' },
        { key: 'endVal', label: 'Early-Alert Cost ($/c)', type: 'number', placeholder: '32', step: '5', min: '0' },
        { key: 'savPct', label: 'Solution / Cull Cut %', type: 'number', placeholder: '55', step: '1', min: '0', max: '100' },
        { key: 'lonAdd', label: 'Longevity (+Lact.)', type: 'number', placeholder: '1.5', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Monitored Daily', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'leadD', label: 'Mean Pre-Limp Lead Time', unit: ' days', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Lameness Cost Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'aucV', label: 'Mean Detection Accuracy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Precision Dairy Sensor Developers', roleResponsibility: 'Deploying sub-$40 floor contact acoustics and parlor-exit cameras cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Parlor Attendants', roleResponsibility: 'Acting on early 15-day gait alerts and running low-waste split walk-through footbaths', coordinationCadence: 'Weekly' },
      { organization: 'Dairy Genetics & Sire Analysts', roleResponsibility: 'Incorporating automated steep foot-angle and heel-depth EBVs into AI catalogs', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Keep Gait Diagnostics Frugal & Co-Op Owned', description: 'Deploy <$40 acoustics and free apps rather than pricey cloud lock-ins.' },
      { label: 'Turn Alerts Into Immediate Care Not Culling', description: 'Pair 15-day thermal/vision alerts with prompt trimming rather than quick sale.' },
      { label: 'Contain Footbath Chemical Runoff', description: 'Use split pre-wash baths cutting volume 55% and neutralizing waste cleanly.' },
      { label: 'Protect Keeper Privacy on Farm Video', description: 'Process exit-lane cow gait pose streams locally on edge devices.' },
    ],
  },
  stockmanship_zoonosis_coops_manual: {
    hypothesisLabel: 'Visual Hoof Charts, Hidden Lameness Culls, Handler Foot Zoonosis, Bulk Supply Buying, Gentle Stockmanship, Open Video Courses & Master Locomotion Manual Hypothesis',
    sampleALabel: 'Local Hoof Charts / Lameness Culls / Handler Boots / Co-Op Supply Pool / Calm Stockmanship / Open Video Course / Master Manual',
    sampleBLabel: 'Chronic Herd Lameness <5%, Rush/Injury Cut %, Supply Savings 34% & Handler Boot Safety 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / One Health' },
      { key: 'lever', label: 'Extension / People', type: 'text', placeholder: 'Charts / Boots / Calm / Manual' },
      { key: 'reach', label: 'Network Scope', type: 'text', placeholder: '15–120 villages / schools' },
      { key: 'gain', label: 'Safety / Herd Δ', type: 'text', placeholder: '<5% lame, 100% boots' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Habit inertia' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Keepers, Handlers & Schools)',
      title: 'Village / School, Keepers Reached, Boot/Calm Compliance % & Program',
      addLabel: 'Add Village / School',
      columns: [
        { key: 'skId', label: 'Co-Op / School', type: 'text', placeholder: 'MAN-01', mono: true },
        { key: 'kprN', label: 'Keepers / Students (#)', type: 'number', placeholder: '240', min: '1' },
        { key: 'cmpPct', label: 'Boots / Calm Compliance %', type: 'number', placeholder: '96', step: '1', min: '0', max: '100' },
        { key: 'savPct', label: 'Bulk Supply Save %', type: 'number', placeholder: '34', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Pillar', type: 'select', options: ['Visual Hoof Charts / Open Video Courses', 'Handler Boot Zoonosis One Health', 'Co-Op Bulk Bedding & Hoof Supply Pool', 'Calm Stockmanship / Longevity / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Herd Soundness & Handler Safety)',
      title: 'Pre-Program Lameness/Ulcer %, Target Soundness <5%, Handler Safety & Longevity',
      addLabel: 'Add District Benchmark',
      columns: [
        { key: 'dbId', label: 'District / Year', type: 'text', placeholder: 'DST-01', mono: true },
        { key: 'baseVal', label: 'Baseline Herd Lame %', type: 'number', placeholder: '28', step: '1', min: '1' },
        { key: 'endVal', label: 'Master Manual Herd %', type: 'number', placeholder: '4.2', step: '0.2', min: '0' },
        { key: 'botPct', label: 'Handler Foot-Safe %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'lonAdd', label: 'Cow Life (+Lact.)', type: 'number', placeholder: '1.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kprN', label: 'Farmers & Students Trained', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'cmpPct', label: 'Mean Safe Handling & Boots', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Herd Lameness Reduction Δ' },
      { kind: 'avg', source: 'downstream', key: 'botPct', label: 'Handler Foot-Safe Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Barefoot Handler One Health Advocates', roleResponsibility: 'Providing washable waterproof barn boots ending human Fusobacterium foot infections', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Bulk-Supply Committees', roleResponsibility: 'Pooling group orders for rubber mats, river sand, biotin, and hardwood claw blocks', coordinationCadence: 'Quarterly' },
      { organization: 'Vocational Vet Schools & Extensionists', roleResponsibility: 'Deploying open-source trimming video courses and laminated local-language wall charts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Human Feet Alongside Cow Feet', description: 'Equip barefoot rural slurry handlers with affordable washable rubber barn boots.' },
      { label: 'Practice Zero-Shouting Calm Herding', description: 'Let cows look down and place feet cleanly without panic rushing on wet alleys.' },
      { label: 'Stop Premature "Infertility" Culls', description: 'Check hind claws first whenever silent heat or low milk yield appears.' },
      { label: 'Keep Hoof Training Free for All Schools', description: 'Publish local-language wall posters and trimming courses open-source worldwide.' },
    ],
  },
};

export function buildCluster59Config(spec: Cluster59ConfigSpec): ProjectInstrumentConfig {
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
