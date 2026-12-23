import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster77Archetype =
  | 'cmt_scc_sensors_diagnostics_surveillance'
  | 'hygiene_sanitation_parlor_bedding_milking_tech'
  | 'herbal_probiotic_sdct_sealants_phage_immunity'
  | 'contagious_zoonotic_mycoplasma_heat_milk_quality'
  | 'scc_pricing_economics_extension_artisan_manual';

export interface Cluster77ConfigSpec {
  slug: string;
  archetype: Cluster77Archetype;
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

const ARCHETYPES: Record<Cluster77Archetype, Tpl> = {
  cmt_scc_sensors_diagnostics_surveillance: {
    hypothesisLabel: 'Cow-Side CMT Village Protocols, Automated Electrical Conductivity Sensors, Portable Digital SCC Counters, Bulk-Tank ATP Hygiene Swabs, Automated Mastitic Milk Diversion Valves, Smartphone CMT Paddle CV Apps & Regional Mastitis Pathogen Surveillance Maps Hypothesis',
    sampleALabel: 'Cow-Side CMT Protocol / Portable Digital SCC / Automated Conductivity Sensor / Bulk-Tank ATP Swab / Smartphone CMT CV App',
    sampleBLabel: 'Subclinical Detection <15 s, Bulk-Tank SCC <250k cells/mL, Pathogen Map Accuracy >=92% & Tank Contamination 0%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Prev. Vet. Med.' },
      { key: 'diag', label: 'Diagnostic / Sensor Tool', type: 'text', placeholder: 'CMT paddle / EC sensor / Portable SCC / ATP' },
      { key: 'cut', label: 'Clinical / Field Threshold', type: 'text', placeholder: '>=Score 1 / 250k SCC / <100 RLU' },
      { key: 'perf', label: 'Sensitivity & Speed Δ', type: 'text', placeholder: 'Sens 92%, <15s cow-side' },
      { key: 'gap', label: 'Field Constraint', type: 'text', placeholder: 'Subjective gel visual scoring' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (CMT Paddles, Portable SCC, EC Sensors, ATP Swabs & CV Apps)',
      title: 'Co-Op / Lab, Cows/Tanks Tested, Test Sensitivity %, Unit Screening Cost & Tool',
      addLabel: 'Add Udder Diagnostic Tool',
      columns: [
        { key: 'udId', label: 'Co-Op / Station', type: 'text', placeholder: 'UDD-01', mono: true },
        { key: 'cowN', label: 'Cows & Bulk Tanks Audited (#)', type: 'number', placeholder: '640', min: '1' },
        { key: 'senPct', label: 'Subclinical Infection Sensitivity %', type: 'number', placeholder: '92', step: '1', min: '50', max: '100' },
        { key: 'secTst', label: 'Cow-Side Turnaround Time (sec)', type: 'number', placeholder: '18', step: '2', min: '2' },
        { key: 'kind', label: 'Udder Surveillance Pillar', type: 'select', options: ['Cow-Side CMT & Smartphone Gel CV Apps', 'Portable Rural Digital SCC & Bulk-Tank ATP Swabs', 'Automated EC Sensors & Diversion Valves', 'Regional Mastitis Pathogen Surveillance Maps'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Bulk-Tank SCC Reduction & Early Triage Protection)',
      title: 'Baseline SCC (k cells/mL), Controlled SCC (k), Contamination Diverted % & Farmer Adoption %',
      addLabel: 'Add Bulk-Tank Quality Metric',
      columns: [
        { key: 'scId', label: 'Collection Tank', type: 'text', placeholder: 'TNK-01', mono: true },
        { key: 'baseVal', label: 'Baseline Bulk-Tank SCC (k cells/mL)', type: 'number', placeholder: '680', step: '20', min: '100' },
        { key: 'endVal', label: 'Post-Screening Bulk SCC (k cells/mL)', type: 'number', placeholder: '215', step: '10', min: '50' },
        { key: 'divOk', label: 'Mastitic Milk Diverted Pre-Tank %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
        { key: 'adpPct', label: 'Technician & Farmer Routine Use %', type: 'number', placeholder: '91', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows & Bulk Tanks Under Udder Screening', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Bulk-Tank Somatic Cell Count (SCC) Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'senPct', label: 'Mean Cow-Side Screening Sensitivity', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'divOk', label: 'Mean Pre-Tank Mastitic Milk Diversion', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Milk Collection Center QC Staff', roleResponsibility: 'Running daily portable digital SCC counts and bulk-tank ATP hygiene swab audits', coordinationCadence: 'Daily' },
      { organization: 'Village Milking & CMT Screening Techs', roleResponsibility: 'Testing quarter milk weekly via CMT paddle or smartphone viscosity CV app', coordinationCadence: 'Weekly' },
      { organization: 'Regional Veterinary Bacteriology Labs', roleResponsibility: 'Mapping seasonal *S. aureus*, *E. coli*, & *S. uberis* pathogen prevalence across districts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Share Cow-Side CMT & SCC Results Openly for Coaching, Not Shaming', description: 'Use high SCC flags immediately for milking coaching rather than punitive farmer expulsion.' },
      { label: 'Dispose of Diverted Mastitic Milk Safely Outside Calf Pens', description: 'Never feed antibiotic or high-pathogen mastitic dump milk to newborn replacement calves.' },
      { label: 'Calibrate Portable Digital SCC & EC Probes Monthly', description: 'Verify sensor thresholds against reference microscopy so farmers aren’t mis-penalized.' },
      { label: 'Keep Smartphone CMT Apps Open and Offline-Ready', description: 'Avoid paywall subscriptions trapping rural milk testers out of basic diagnostic guidance.' },
    ],
  },
  hygiene_sanitation_parlor_bedding_milking_tech: {
    hypothesisLabel: 'Individual Cloths vs. Paper Towels, Milking Vacuum & Pulsation Calibration, Solar Hot-Water Bucket Sanitation, Environmental Pathogens in Wet Bedding, Clean Manure-Separated Parlor Layouts, Post-Milking 30-Min Standing Feed, Full-Hand Ergonomic Milking, Shared Co-Op Machine Biosecurity, Compost-Bedded Pack Bacteria Rules, Biochar/Lime Bedding Conditioners, Solar Udder-Cloth Wash/Dry Stations, Community Milking Parlors, Dry-Cow Housing Hygiene, UV-C Liner Cabinets, Aluminum vs. Seamless Steel Cans & Heifer Acclimation Hypothesis',
    sampleALabel: 'Vacuum & Pulsation Calibration / Solar Hot-Water Sanitation / Biochar+Lime Bedding / Ergonomic Full-Hand Milking / Community Parlor',
    sampleBLabel: 'Teat Hyperkeratosis -72%, Bedding Coliforms -88%, Liner Biofilm -99% & Post-Milking Teat Closure 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Res. / Trop. Anim. Health Prod.' },
      { key: 'sop', label: 'Hygiene / Parlor Hardware', type: 'text', placeholder: 'Vacuum tune / Biochar-lime / Steel can / UV-C' },
      { key: 'target', label: 'Contamination Vector', type: 'text', placeholder: 'Wet bedding / Shared claw / Teat canal' },
      { key: 'drop', label: 'Pathogen & Trauma Δ', type: 'text', placeholder: 'Coliform -88%, Teat trauma -72%' },
      { key: 'gap', label: 'Smallholder Barrier', type: 'text', placeholder: 'Cold well water / Seamless vessel cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Parlor Ergonomics, Bedding Desiccants, Solar Wash & Steel Cans)',
      title: 'Village Barn / Parlor, Barns Upgraded, Sanitation Temp/Log Cut, Teat Score Pass % & Focus',
      addLabel: 'Add Hygiene & Parlor Intervention',
      columns: [
        { key: 'hyId', label: 'Barn / Parlor', type: 'text', placeholder: 'HYG-01', mono: true },
        { key: 'brnN', label: 'Smallholder Barns / Parlors Upgraded (#)', type: 'number', placeholder: '85', min: '1' },
        { key: 'logCut', label: 'Bedding & Liner Pathogen Cut %', type: 'number', placeholder: '88', step: '2', min: '0', max: '100' },
        { key: 'trtOk', label: 'Teat-End Integrity & Calm Ejection %', type: 'number', placeholder: '94', step: '2', min: '50', max: '100' },
        { key: 'kind', label: 'Hardware & Hygiene Track', type: 'select', options: ['Individual Cloths, Solar Wash & Seamless Steel Cans', 'Vacuum/Pulsation Tune, Full-Hand & Heifer Calm', 'Biochar/Lime Bedding, Dry-Cow & Parlor Separation', 'Shared Machine Biosecurity, UV-C & Village Parlors'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Teat Trauma Drop, Bedding Load & Milk TPC Count)',
      title: 'Baseline TPC / Clinical %, Hygienic End %, Post-Milk 30-Min Stand % & Biofilm Drop %',
      addLabel: 'Add Sanitation & Teat Outcome',
      columns: [
        { key: 'snId', label: 'Cohort / Month', type: 'text', placeholder: 'PAR-26', mono: true },
        { key: 'baseVal', label: 'Baseline Total Plate Count (k CFU/mL)', type: 'number', placeholder: '420', step: '20', min: '10' },
        { key: 'endVal', label: 'Post-Hygiene Total Plate Count (k CFU/mL)', type: 'number', placeholder: '38', step: '5', min: '1' },
        { key: 'stdPct', label: '30-Min Post-Milking Standing Compliance %', type: 'number', placeholder: '95', step: '2', min: '0', max: '100' },
        { key: 'ttrCut', label: 'Teat-End Hyperkeratosis & Trauma Cut %', type: 'number', placeholder: '72', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'brnN', label: 'Barns & Community Parlors Upgraded', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Raw Milk Bacterial Plate Count (TPC) Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'logCut', label: 'Mean Bedding & Liner Pathogen Reduction', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'ttrCut', label: 'Mean Teat-End Hyperkeratosis Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Community Hygienic Milking Parlor Guilds', roleResponsibility: 'Operating shared stainless-steel vacuum lines with solar 80°C CIP & UV-C cluster sanitation', coordinationCadence: 'Daily' },
      { organization: 'Dairy Mechanics & Pulsation Calibrators', roleResponsibility: 'Checking vacuum regulators (42–45 kPa) & worn rubber liners quarterly across village herds', coordinationCadence: 'Quarterly' },
      { organization: 'Compost-Bedded Pack & Biochar Stewards', roleResponsibility: 'Tilling dry biochar-hydrated-lime bedding twice daily eliminating wet fecal udder pools', coordinationCadence: 'Daily' },
    ],
    defaultEthics: [
      { label: 'Stop Using One Shared Dirty Rag Across Multiple Cows', description: 'Require individual solar-washed towels or single-use clean wipes stopping *S. aureus* spread.' },
      { label: 'End Painful Knuckling & Thumb-Stripping Hand Milking', description: 'Train calm full-hand gentle squeezing so cows release oxytocin completely without pain.' },
      { label: 'Phase Out Pitted Aluminum Cans via Co-Op Seamless Steel Swaps', description: 'Finance food-grade 304 stainless cans cleanly over milk-check installments.' },
      { label: 'Keep First-Calf Heifers Calm During Parlor Acclimation', description: 'Walk pregnant heifers through parlors quietly weeks pre-calving so fear never blocks letdown.' },
    ],
  },
  herbal_probiotic_sdct_sealants_phage_immunity: {
    hypothesisLabel: 'Herbal Post-Milking Teat Dips (Piper betle, Curcuma, Aloe), Probiotic Udder-Skin Teat Sprays, Selective Dry-Cow Therapy (-70% AMU), Vitamin E/Se/Zn Leukocyte Support, Summer Mastitis Fly Control, Bacteriophage & Endolysin Anti-MRSA Therapy, Bismuth-Subnitrate Teat Sealants, Genetic Udder-Depth/Low-SCC Selection, Herbal Udder-Edema Salves & Peak-Lactation Dietary Antioxidants Hypothesis',
    sampleALabel: 'Piper betle + Curcuma Teat Dip / Selective Dry-Cow Therapy (SDCT) / Bismuth Teat Sealant / Vit E-Se-Zn Defense / Anti-MRSA Phage',
    sampleBLabel: 'Dry-Cow Antibiotics -70%, New Intramammary Infections -66%, SCC Drop -48% & Zero Drug-Residue Milk',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vet. Microbiol. / J. Ethnopharmacol.' },
      { key: 'agent', label: 'Preventive / Non-ABX Agent', type: 'text', placeholder: 'Betel dip / SDCT+sealant / Vit E-Se / Phage' },
      { key: 'pathogen', label: 'Target Pathogen / Immune Axis', type: 'text', placeholder: 'MRSA / Strep / PMN leukocyte' },
      { key: 'effect', label: 'AMU & Cure Δ', type: 'text', placeholder: 'ABX -70%, New IMI -66%' },
      { key: 'gap', label: 'Protocol Hurdle', type: 'text', placeholder: 'Unsealed dry-period reinfections' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Herbal Dips, SDCT, Sealants, Phages & Immune Micronutrients)',
      title: 'Trial / Herd, Cows Managed, Antibiotic Cut %, New Infection Drop % & Strategy',
      addLabel: 'Add Preventive Udder Intervention',
      columns: [
        { key: 'prId', label: 'Herd / Trial', type: 'text', placeholder: 'SDC-01', mono: true },
        { key: 'cowN', label: 'Lactating & Dry Cows Enrolled (#)', type: 'number', placeholder: '320', min: '1' },
        { key: 'amuCut', label: 'Antibiotic Intramammary Tube Cut %', type: 'number', placeholder: '70', step: '2', min: '0', max: '100' },
        { key: 'imiCut', label: 'Post-Calving New Infection Drop %', type: 'number', placeholder: '66', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Antibiotic-Sparing Defense', type: 'select', options: ['Herbal Betel/Curcuma Dips, Salves & Probiotic Sprays', 'Selective Dry-Cow Therapy (SDCT) & Teat Sealants', 'Vit E/Se/Zn Immune Support & Peak Antioxidants', 'Bacteriophage/Endolysin, Fly Control & SCC Genetics'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Milk Residue Elimination, Cure Rate & Leukocyte Function)',
      title: 'Blanket ABX Rate, Controlled Residue/IMI %, Bacteriological Cure % & Zero-ABX Compliance %',
      addLabel: 'AddUdder Immunity & AMU Audit',
      columns: [
        { key: 'imId', label: 'Cohort / Dry-Off', type: 'text', placeholder: 'DRY-01', mono: true },
        { key: 'baseVal', label: 'Blanket Dry-Cow ABX Tubes (per 100 cows)', type: 'number', placeholder: '100', step: '5', min: '10' },
        { key: 'endVal', label: 'SDCT + Sealant ABX Tubes (per 100 cows)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'curPct', label: 'Clinical / Subclinical Cure Rate %', type: 'number', placeholder: '86', step: '2', min: '20', max: '100' },
        { key: 'resOk', label: 'Zero Antibiotic-Residue Milk Pass %', type: 'number', placeholder: '99.6', step: '0.2', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Protected Under Non-ABX Mastitis Plans', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Blanket Dry-Cow Antibiotic Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'imiCut', label: 'Mean New Dry-Period Infection Reduction', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'resOk', label: 'Mean Zero-Antibiotic-Residue Milk Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Veterinary Stewardship Officers', roleResponsibility: 'Running CMT-guided Selective Dry-Cow Therapy instead of blanket tube infusions', coordinationCadence: 'Monthly' },
      { organization: 'Botanical Pharmacy & Probiotic Producers', roleResponsibility: 'Standardizing *Piper betle*-turmeric post-dips and beneficial udder-skin *Lactobacillus* sprays', coordinationCadence: 'Monthly' },
      { organization: 'Dairy Genetics & Ration Advisors', roleResponsibility: 'Balancing Se, Vit E, & Zn in transition diets while selecting tight high-attached udders', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Reserve Antimicrobial Tubes Strictly for Culture/CMT-Positive Quarters', description: 'Apply internal bismuth sealants alone on healthy dry cows saving critical antibiotics.' },
      { label: 'Require Sterile Teat-End Alcohol Scrub Before Any Internal Sealant', description: 'Train technicians meticulously so poorly inserted sealants never trap fatal bacteria inside.' },
      { label: 'Test Herbal Post-Dips on Sensitive Teat Skin Prior to Rollout', description: 'Buffer essential oil dilutions cleanly with Aloe gel so teat skin stays supple and crack-free.' },
      { label: 'Provide Honest Pain Relief During Acute Udder Edema & Mastitis', description: 'Combine warm/herbal compresses and anti-inflammatories rather than ignoring cow distress.' },
    ],
  },
  contagious_zoonotic_mycoplasma_heat_milk_quality: {
    hypothesisLabel: 'Contagious S. aureus Segregation & Culling Rules, Heat Stress Suppressing Mammary Immunity, Psychrotrophic Growth Under Delayed Tropical Cooling, Zoonotic S. agalactiae & Enterotoxin Raw-Milk Risks, Mycoplasma bovis Heifer Import Screening, Gentle Handling & Oxytocin Milk Ejection, & High SCC Hurting Cheese Yield & UHT Shelf Life Hypothesis',
    sampleALabel: 'S. aureus Segregation / Delayed-Cooling Psychrotroph Guard / Mycoplasma Import Screen / Gentle Oxytocin Letdown / High-SCC Cheese Yield',
    sampleBLabel: 'Contagious S. aureus Spread -84%, Tropical Cooling <2 hr (TPC <50k), Cheese Yield +11% & Zero Enterotoxin Risk',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. Dairy J. / Foodborne Pathog. Dis.' },
      { key: 'risk', label: 'Contagious / Thermal / Food Risk', type: 'text', placeholder: 'S. aureus / M. bovis / Psychrotroph / Heat' },
      { key: 'control', label: 'Segregation / Cooling Control', type: 'text', placeholder: 'Milk-last order / <2h solar chill / PCR quarantine' },
      { key: 'gain', label: 'Spread & Quality Δ', type: 'text', placeholder: 'Spread -84%, Cheese +11%, Zero toxin' },
      { key: 'gap', label: 'Tropical Failure Mode', type: 'text', placeholder: '3-hr uncooled transport' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Segregation, Tropical Cooling Kinetics, Heat Shade & Letdown)',
      title: 'Cluster / Plant, Cows Screened, Cooling Time (min), Contagious Drop % & Control',
      addLabel: 'Add Contagious & Cooling Safeguard',
      columns: [
        { key: 'czId', label: 'Cluster / Plant', type: 'text', placeholder: 'CTZ-01', mono: true },
        { key: 'hrdN', label: 'Herds Under Biosecurity & Cooling (#)', type: 'number', placeholder: '75', min: '1' },
        { key: 'chlMin', label: 'Milking-to-4°C Chilling Time (min)', type: 'number', placeholder: '85', step: '5', min: '15' },
        { key: 'sprCut', label: 'Contagious S. aureus / M. bovis Cut %', type: 'number', placeholder: '84', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Milk Integrity & Disease Barrier', type: 'select', options: ['S. aureus Segregation & Mycoplasma Screening', 'Tropical <2-Hr Cooling & Psychrotroph Control', 'Heat-Stress Shade, Oxytocin & Gentle Letdown', 'S. agalactiae Zoonosis & Cheese/UHT Yield Guard'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Psychrotroph Drop, Cheese/UHT Stability & Zoonotic Safety)',
      title: 'Delayed-Cool / Infected Rate, Controlled Level, Cheese/UHT Gain +% & Zero-Toxin Pass %',
      addLabel: 'Add Processing & Zoonotic Audit',
      columns: [
        { key: 'zqId', label: 'Batch / Import', type: 'text', placeholder: 'CHT-01', mono: true },
        { key: 'baseVal', label: 'High-SCC / Warm-Delay Protease Loss %', type: 'number', placeholder: '19', step: '1', min: '1' },
        { key: 'endVal', label: 'Low-SCC Fast-Chilled Milk Loss %', type: 'number', placeholder: '3', step: '0.5', min: '0' },
        { key: 'chsUp', label: 'Artisanal Cheese Yield & UHT Life Gain (+%)', type: 'number', placeholder: '12', step: '1', min: '0' },
        { key: 'toxOk', label: 'Staph Enterotoxin & Strep Safety Pass %', type: 'number', placeholder: '100', step: '1', min: '70', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Herds Under Contagious & Cooling Protocols', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Protease Gelation & Cheese Loss Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sprCut', label: 'Mean Contagious Mastitis Transmission Cut', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'toxOk', label: 'Mean Enterotoxin & Zoonotic Milk Safety', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Milk-Order & Heifer Quarantine Vets', roleResponsibility: 'Enforcing chronic *S. aureus* "milk-last" segregation and *Mycoplasma* PCR import checks', coordinationCadence: 'Monthly' },
      { organization: 'Village Solar Cooling & Ice-Can Runners', roleResponsibility: 'Moving tropical morning milk into 4°C chilling within 90 minutes before psychrotroph bloom', coordinationCadence: 'Daily' },
      { organization: 'Artisanal Cheese & UHT Dairy Processors', roleResponsibility: 'Auditing SCC-linked casein yields and heat-stable enterotoxin elimination daily', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Milk Chronically Infected S. aureus Cows Strictly Last', description: 'Protect clean heifers from contagious cluster cross-contamination without instant premature slaughter.' },
      { label: 'Never Import Unscreened Replacement Heifers Without PCR Tests', description: 'Keep untreatable *Mycoplasma bovis* completely out of vulnerable village dairy cooperatives.' },
      { label: 'Ban Shouting, Hitting, or Electric Prods in Milking Stalls', description: 'Adrenaline blocks oxytocin letdown and causes incomplete udder emptying that breeds mastitis.' },
      { label: 'Always Pasteurize High-Risk Raw Herd Milk Prior to Urban Sale', description: 'Eliminate heat-labile *S. agalactiae* while keeping SCC low so *S. aureus* toxins never form.' },
    ],
  },
  scc_pricing_economics_extension_artisan_manual: {
    hypothesisLabel: 'Smallholder Subclinical Mastitis Losses, SCC Quality-Tier Pricing Bonuses, Open Illustrated Mastitis Field Guides, Co-Op Milk Quality Officers, Preventive vs. Clinical Mastitis ROI, Certified Village Milking Technicians, Farmer Teat-Dip Compliance Behavioral Drivers, Quality Bonuses vs. Penalties, Clean Milk × Artisanal Cheese/Yogurt Margins & Master Udder Health Elimination Manual Hypothesis',
    sampleALabel: 'SCC Quality-Tier Bonus / Co-Op Milk Quality Officer / Certified Village Milking Tech / Clean Milk × Cheese Margin / Master Udder Manual',
    sampleBLabel: 'Subclinical Milk Loss Cut -72%, Preventive ROI 5.4:1, Farmer Net Income +26% & Teat-Dip Compliance 91%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Prev. Vet. Med. / J. Dairy Sci.' },
      { key: 'driver', label: 'Incentive / Extension Model', type: 'text', placeholder: 'SCC bonus / Quality officer / Certified tech' },
      { key: 'region', label: 'Co-Op Setting', type: 'text', placeholder: 'Smallholder tropics / Artisan dairy' },
      { key: 'roi', label: 'ROI & Income Δ', type: 'text', placeholder: 'ROI 5.4:1, Farmer +26%, Comply 91%' },
      { key: 'gap', label: 'Compliance Barrier', type: 'text', placeholder: 'Punitive penalties kill trust' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (SCC Bonuses, Quality Officers, Certified Techs & Field Guides)',
      title: 'Co-Op, Farmers Coached, Bonus vs. Baseline Lift +%, Preventive ROI & Lever',
      addLabel: 'Add Milk-Quality Incentive Program',
      columns: [
        { key: 'mqId', label: 'Co-Op / Academy', type: 'text', placeholder: 'MQL-01', mono: true },
        { key: 'frmN', label: 'Smallholder Dairy Farmers Coached (#)', type: 'number', placeholder: '420', min: '1' },
        { key: 'incUp', label: 'Net Farmer Income & Cheese Margin (+%)', type: 'number', placeholder: '26', step: '2', min: '0' },
        { key: 'roi', label: 'Preventive vs. Clinical Mastitis ROI (x:1)', type: 'number', placeholder: '5.4', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'Behavioral & Economic Lever', type: 'select', options: ['SCC Tiered Quality Bonuses vs. Harsh Penalties', 'Co-Op Milk Quality Officers & Certified Techs', 'Farmer Teat-Dip Behavioral Coaching & Guides', 'Artisan Cheese Margins & Master Udder Manual'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Subclinical Milk Loss Cut, Dip Compliance & Artisan Value)',
      title: 'Baseline Subclinical Loss ($/cow/y), Controlled Loss, Teat-Dip Compliance % & Artisan Margin +%',
      addLabel: 'Add Quality Economics Audit',
      columns: [
        { key: 'ecId', label: 'Village / Tier', type: 'text', placeholder: 'INC-26', mono: true },
        { key: 'baseVal', label: 'Subclinical Mastitis Milk Loss ($/cow/yr)', type: 'number', placeholder: '260', step: '10', min: '10' },
        { key: 'endVal', label: 'Post-Intervention Loss ($/cow/yr)', type: 'number', placeholder: '68', step: '5', min: '0' },
        { key: 'cmpOk', label: 'Sustained Teat-Dip & Complete Milk %', type: 'number', placeholder: '91', step: '2', min: '0', max: '100' },
        { key: 'artUp', label: 'Clean-Milk Artisan Cheese Premium (+%)', type: 'number', placeholder: '34', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Dairy Farmers Receiving Quality Coaching', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Subclinical Mastitis Economic Loss Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'roi', label: 'Mean Preventive Udder Care ROI Ratio', unit: ':1', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'cmpOk', label: 'Mean Farmer Teat-Dipping Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Milk Quality Officers & Certified Techs', roleResponsibility: 'Conducting friendly barn-side CMT troubleshooting and certifying village parlor skills', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Pricing & Bonus Committees', roleResponsibility: 'Administering positive Grade-A SCC/TPC price premiums alongside free herbal dip refills', coordinationCadence: 'Monthly' },
      { organization: 'Artisan Creamery & Open-Guide Educators', roleResponsibility: 'Connecting low-SCC sweet milk directly to higher mozzarella/yogurt yields and profits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Favor Quality Bonuses + Coaching Over Destructive Dump Penalties', description: 'Harsh sudden fines drive poor farmers into illicit watered-milk hiding instead of hygiene fixes.' },
      { label: 'Keep Illustrated Mastitis Field Guides Multilingual & Free', description: 'Use crystal-clear drawings of quarter checks and teat dipping accessible without literacy barriers.' },
      { label: 'Certify Both Women and Men as Village Milking Technicians', description: 'Recognize the critical udder-care expertise women dairy workers already practice daily.' },
      { label: 'Share Artisan Cheese Clean-Milk Premiums Transparently', description: 'Pass higher curd yield gains fairly down to the spotless barns producing <200k SCC milk.' },
    ],
  },
};

export function buildCluster77Config(spec: Cluster77ConfigSpec): ProjectInstrumentConfig {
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
