import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster74Archetype =
  | 'urea_replacement_slurry_fertigation_horticulture'
  | 'pelleted_organomineral_coating_granulation_logistics'
  | 'soil_microbiome_soc_biochar_ultisol_water'
  | 'fertilizer_safety_qc_traceability_eutrophication'
  | 'coop_fertilizer_economics_subsidy_policy_roadmap';

export interface Cluster74ConfigSpec {
  slug: string;
  archetype: Cluster74Archetype;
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

const ARCHETYPES: Record<Cluster74Archetype, Tpl> = {
  urea_replacement_slurry_fertigation_horticulture: {
    hypothesisLabel: '100% Synthetic Urea Substitution in Rice, Foliar Vermicompost Tea & Fermented Urine, Mobile Bio-Slurry Tankers, Urine+Ash Potassium Recovery, Zero-Chemical Horticulture Estates, Crop Nutrient Density, Napier/Brachiaria Bio-Slurry Fertigation & No-Till Cover Crop Synergy Hypothesis',
    sampleALabel: '100% Bio-Slurry Rice / Foliar Urine+Tea Spray / Mobile Slurry Tanker / Zero-Chemical Dairy Estate / Napier Fertigation',
    sampleBLabel: 'Synthetic Urea Cut 100%, Rice/Forage Yield +14%, Crop Micronutrients +18% & Zero Synthetic N Runoff',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Field Crops Res. / Agron. Sustain. Dev.' },
      { key: 'input', label: 'Bio-Fertilizer Input', type: 'text', placeholder: 'Bio-slurry / Vermicompost tea / Urine+ash' },
      { key: 'crop', label: 'Target Crop / Forage', type: 'text', placeholder: 'Paddy rice / Napier / Horticulture' },
      { key: 'yield', label: 'Yield & Nutrient Δ', type: 'text', placeholder: '100% urea replaced, yield +14%' },
      { key: 'gap', label: 'Timing / Loss Risk', type: 'text', placeholder: 'NH3 volatilization if unburied' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (100% Slurry Substitution, Foliar Teas, Tankers & Fertigation)',
      title: 'Farm / Estate, Synthetic N Replaced %, Crop/Forage Yield, Micronutrient Lift +% & Track',
      addLabel: 'Add Bio-Slurry Crop Trial',
      columns: [
        { key: 'bfId', label: 'Estate / Paddy', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'subPct', label: 'Synthetic Urea/NPK Replaced %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'yldTha', label: 'Crop / Forage Yield (t/ha/yr)', type: 'number', placeholder: '7.4', step: '0.2', min: '0.5' },
        { key: 'nutUp', label: 'Crop Zn/Fe/Vitamin Density Gain (+%)', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'kind', label: 'Fossil-Free Replacement Model', type: 'select', options: ['100% Bio-Slurry Rice & Mobile Tanker Loops', 'Vermicompost Tea, Fermented Urine & Wood Ash K', 'Zero-Chemical Dairy-Anchored Horticulture Estates', 'Napier/Brachiaria Fertigation & No-Till Cover'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Chemical Elimination, N2O Cut & Input Savings)',
      title: 'Chemical Urea/NPK Dose, Organic Equivalent Cost, Yield Stability +% & Net Cash Saved %',
      addLabel: 'Add Agronomy & Cost Audit',
      columns: [
        { key: 'crId', label: 'Season / Crop', type: 'text', placeholder: 'RIC-26', mono: true },
        { key: 'baseVal', label: 'Baseline Chemical Urea/NPK (kg/ha)', type: 'number', placeholder: '280', step: '10', min: '10' },
        { key: 'endVal', label: 'Post-Transition Synthetic Applied (kg/ha)', type: 'number', placeholder: '0', step: '5', min: '0' },
        { key: 'yldStb', label: 'vs. Chemical Control Yield (+%)', type: 'number', placeholder: '14', step: '2', min: '-10' },
        { key: 'cstSav', label: 'Farmer Fertilizer Cash Savings %', type: 'number', placeholder: '68', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'subPct', label: 'Mean Synthetic Fertilizer Replaced', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Synthetic Urea & NPK Dose Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'nutUp', label: 'Mean Food-Crop Micronutrient Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'cstSav', label: 'Mean Crop Farmer Cash Cost Cut', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rice & Horticulture Bio-Slurry Tanker Crews', roleResponsibility: 'Injecting or incorporating liquid bio-slurry cleanly at split vegetative growth stages', coordinationCadence: 'Weekly' },
      { organization: 'Zero-Chemical Dairy Estate Agronomists', roleResponsibility: 'Matching aerated vermicompost tea, urine-ash K, and Napier fertigation to soil tests', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Vegetable & Cover-Crop Co-Ops', roleResponsibility: 'Combining no-till cover-crop mulch with precision cattle slurry eliminating synthetic N', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Incorporate Fresh Slurry Quickly to Curb Ammonia Loss', description: 'Apply bio-slurry into irrigated rows or shallow furrows rather than scorching dry midday topsoils.' },
      { label: 'Protect Crop Farmers During the 2-Season Soil Transition', description: 'Blend microbial inoculants and rock minerals early so yields never dip in Year 1.' },
      { label: 'Keep Mobile Slurry Tanker Fees Fair for Tail-End Smallholders', description: 'Route village tankers transparently rather than serving only wealthy roadside estates.' },
      { label: 'Screen Foliar Urine Sprays for Safe Fermentation Dilution', description: 'Standardize 1:10 dilution and anaerobic aging so food leaves stay odorless and hygienic.' },
    ],
  },
  pelleted_organomineral_coating_granulation_logistics: {
    hypothesisLabel: 'Pelleted Manure-Biochar-Rock Phosphate Fertilizers, Co-Op Village Granulation Plants, Tallows & Biochar Slow-Release N Coatings, Automated Solid-Liquid Separators, Rumen-Content Co-Composting, Solar Compost Drying/Sieving, Pellet Densification Shipping Logistics, Struvite P Precipitation & Open Enriched-Slurry Recipes Hypothesis',
    sampleALabel: 'Manure-Biochar-Rock P Pellet / Village Co-Op Granulator / Tallow-Char Slow-Release / Solar Drying Line / Lagoon Struvite',
    sampleBLabel: 'Pellet Bulk Density ×2.4, Shipping Radius ×4, Slow-Release N Match 94% & Odorless Bagged Output',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod. / Waste Manag.' },
      { key: 'form', label: 'Pellet / Coating Process', type: 'text', placeholder: 'Biochar-Rock P / Tallow coat / Struvite' },
      { key: 'phys', label: 'Density & Release Kinetics', type: 'text', placeholder: '680 kg/m3 / 60-day N release' },
      { key: 'gain', label: 'Transport & Plant Δ', type: 'text', placeholder: 'Freight -62%, N sync 94%' },
      { key: 'gap', label: 'Caking / Energy Barrier', type: 'text', placeholder: 'High drying fossil fuel cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Granulation, Separators, Solar Dryers, Struvite & Logistics)',
      title: 'Plant / Line, Pelleted Output, Moisture Target %, Transport Cost Cut % & Process',
      addLabel: 'Add Bio-Fertilizer Plant Line',
      columns: [
        { key: 'plId', label: 'Co-Op Plant', type: 'text', placeholder: 'GRN-01', mono: true },
        { key: 'tonYr', label: 'Bagged Organo-Mineral Output (t/yr)', type: 'number', placeholder: '650', min: '10' },
        { key: 'mstPct', label: 'Solar-Dried Pellet Moisture %', type: 'number', placeholder: '12', step: '1', min: '5', max: '35' },
        { key: 'shpCut', label: 'Pellet Shipping Cost Reduction %', type: 'number', placeholder: '62', step: '2', min: '0', max: '95' },
        { key: 'kind', label: 'Manufacturing Technology', type: 'select', options: ['Manure-Biochar-Rock P Pellets & Granulators', 'Tallow/Biochar Slow-Release & Struvite P', 'Solid-Liquid Separators & Solar Drying Lines', 'Rumen-Content Co-Compost & Open Recipes'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Leaching Drop, Freight Economy & Slow-Release Match)',
      title: 'Raw Manure Volume/Loss, Pelleted Loss/Cost, N-Release Match % & Bagged Value Margin +%',
      addLabel: 'Add Product & Logistics Audit',
      columns: [
        { key: 'lgId', label: 'Batch / Route', type: 'text', placeholder: 'PLT-01', mono: true },
        { key: 'baseVal', label: 'Raw Wet Dung Freight ($/t N eq)', type: 'number', placeholder: '185', step: '5', min: '10' },
        { key: 'endVal', label: 'Densified Pellet Freight ($/t N eq)', type: 'number', placeholder: '68', step: '4', min: '1' },
        { key: 'relOk', label: '60-Day Crop N-Release Match %', type: 'number', placeholder: '94', step: '1', min: '40', max: '100' },
        { key: 'mrgUp', label: 'Co-Op Bagged Fertilizer Margin (+%)', type: 'number', placeholder: '85', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tonYr', label: 'Bagged Bio-Fertilizer Capacity', unit: ' t/yr', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Nutrient Freight Cost Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'mstPct', label: 'Mean Solar-Dried Pellet Moisture', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'relOk', label: 'Mean Slow-Release N Synchronization', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Co-Op Granulation & Drying Teams', roleResponsibility: 'Operating solid-liquid screw presses, solar greenhouse tunnels, and rotary disc pelletizers', coordinationCadence: 'Weekly' },
      { organization: 'Slaughterhouse Rumen-Content Partners', roleResponsibility: 'Supplying clean fermented rumen fiber for sawdust co-composting zero-odor bags', coordinationCadence: 'Weekly' },
      { organization: 'Rural Plantation & Horticultural Distributors', roleResponsibility: 'Backhauling bagged organo-mineral pellets along empty milk/forage truck routes', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Power Pellet Drying Primarily with Solar Tunnels & Biogas', description: 'Avoid burning coal or diesel to dry manure pellets, keeping lifecycle energy net-negative.' },
      { label: 'Enforce Zero-Odor Dust Controls for Co-Op Plant Workers', description: 'Supply enclosed sieves, respirators, and automated bagging at village plants.' },
      { label: 'Publish Open-Source Enriched-Slurry & Pellet Ratios', description: 'Allow any cooperative nationwide to replicate proven biochar-rock-P blends royalty-free.' },
      { label: 'Verify Struvite & Compost Cleanliness Before Urban Bagging', description: 'Ensure mature thermophilic curing so potting bags contain zero weed seeds or fly larvae.' },
    ],
  },
  soil_microbiome_soc_biochar_ultisol_water: {
    hypothesisLabel: 'Long-Term Soil Microbiome & N-Fixation Restoration, Mycorrhizal P-Solubilization, Biochar Sandy-Soil CEC Boost, N2O Cuts vs. Ammonium Nitrate, Drought Yield Stability, Humic/Fulvic Extraction, Earthworm Recovery, Biochar-Manure SOC Credits, Azotobacter/Bacillus Inoculants, Acidic Ultisol pH Buffering, Lifecycle Energy vs. Haber-Bosch, SOC Saturation Plateaus, Plantation Restoration & 30% Irrigation Cut Hypothesis',
    sampleALabel: 'Soil Microbiome & N-Fixation / Biochar CEC & SOC Credits / Azotobacter + Mycorrhizae / Ultisol pH Buffer / -30% Irrigation',
    sampleBLabel: 'SOC +2.4 tC/ha/yr, Sandy CEC +65%, Earthworms ×3.8, N2O -54%, Irrigation -30% & Ultisol pH +1.1',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Soil Biol. Biochem. / Sci. Total Environ.' },
      { key: 'mech', label: 'Soil Biology / Carbon Lever', type: 'text', placeholder: 'AMF / Azotobacter / Biochar / Humic' },
      { key: 'soil', label: 'Soil Type & Regime', type: 'text', placeholder: 'Sandy / Acid Ultisol / Tea-Coffee' },
      { key: 'gain', label: 'CEC, SOC & Water Δ', type: 'text', placeholder: 'CEC +65%, Water -30%, pH +1.1' },
      { key: 'gap', label: 'SOC Plateau / Haber Gap', type: 'text', placeholder: 'Long-term C saturation curve' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Microbiome, Biochar CEC, Drought Water Retention & SOC Credits)',
      title: 'Site / Belt, SOC Sequestration Rate, Water Cut %, Earthworm / Microbe Lift × & Track',
      addLabel: 'Add Soil Regeneration Plot',
      columns: [
        { key: 'slId', label: 'Soil / Estate', type: 'text', placeholder: 'SOC-01', mono: true },
        { key: 'socT', label: 'Verified SOC Gain (tC/ha/yr)', type: 'number', placeholder: '2.4', step: '0.2', min: '0.1' },
        { key: 'watCut', label: 'Irrigation Frequency Cut %', type: 'number', placeholder: '30', step: '2', min: '0', max: '70' },
        { key: 'wrmX', label: 'Earthworm & N-Fixer Lift (x)', type: 'number', placeholder: '3.8', step: '0.2', min: '1' },
        { key: 'kind', label: 'Soil Fertility Mechanism', type: 'select', options: ['Microbiome, AMF P-Solubilization & Earthworms', 'Biochar-Manure CEC, SOC Credits & Plateaus', 'Acidic Ultisol pH, Drought & 30% Water Cut', 'Azotobacter/Bacillus, Humic & Haber-Bosch LCA'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (N2O Emission Drop, Ultisol Buffering & Drought Yield)',
      title: 'Synthetic Ammonium Nitrate N2O / Drop, Bio-Compost N2O, Drought Yield Hold % & Haber Energy Cut %',
      addLabel: 'Add Climate & Soil Audit',
      columns: [
        { key: 'sbId', label: 'Plot / Year', type: 'text', placeholder: 'ULT-26', mono: true },
        { key: 'baseVal', label: 'Synthetic Nitrate N2O (kg N2O-N/ha)', type: 'number', placeholder: '5.6', step: '0.2', min: '0.2' },
        { key: 'endVal', label: 'Bio-Compost N2O Flux (kg N2O-N/ha)', type: 'number', placeholder: '2.4', step: '0.2', min: '0' },
        { key: 'drtOk', label: 'Drought-Year Crop Yield Retention %', type: 'number', placeholder: '91', step: '2', min: '30', max: '110' },
        { key: 'hbrCut', label: 'Lifecycle Fossil Energy vs. Haber Cut %', type: 'number', placeholder: '79', step: '2', min: '0', max: '99' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'socT', label: 'Mean Biochar-Manure Soil Carbon Rate', unit: ' tC/ha', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Soil N2O Greenhouse Emission Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'watCut', label: 'Mean Field Irrigation Water Savings', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'hbrCut', label: 'Mean Lifecycle Fossil Energy Cut vs. Haber', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Soil Microbiology & Mycorrhizal Inoculant Labs', roleResponsibility: 'Culturing local *Azotobacter*, *Bacillus*, & AMF strains thriving inside matured dung compost', coordinationCadence: 'Monthly' },
      { organization: 'Degraded Tea, Coffee & Cacao Estates', roleResponsibility: 'Applying biochar-manure compost to buffer acidic Ultisols and rebuild deep topsoil porosity', coordinationCadence: 'Seasonal' },
      { organization: 'SOC Verification & Water-District Stewards', roleResponsibility: 'Measuring 30-cm soil carbon cores and verifying 30% dry-season irrigation water savings', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Avoid Over-Claiming Perpetual Soil Carbon Beyond Saturation', description: 'Model realistic 15–25 year SOC plateau curves honestly in farmer carbon-credit contracts.' },
      { label: 'Pair Biochar Only with Nutrient-Charged Manure or Slurry', description: 'Never dump raw uncharged char into poor soils where it temporarily locks up nitrogen.' },
      { label: 'Protect Native Forest Litter When Sourcing Inoculants', description: 'Propagate local *Azotobacter* starters cleanly in co-op tanks rather than stripping wild humus.' },
      { label: 'Reinvest Soil-Carbon Premiums Directly Back Into Farm Soil', description: 'Split verified biochar-compost credits fairly with smallholder dairy and crop stewards.' },
    ],
  },
  fertilizer_safety_qc_traceability_eutrophication: {
    hypothesisLabel: 'Certified Organic Heavy-Metal & Pathogen Elimination Standards, Commercial Compost Quality Labeling, Rapid Field Soil-Test Kits, River Eutrophication & Algal-Bloom Cuts, Standardized Village NPK Plant Assays, Thermophilic Weed-Seed Kill Temperatures, QR-Traceable Zero-Antibiotic Fertilizer, University Quality Labs & P-Runoff Environmental Audits Hypothesis',
    sampleALabel: 'Heavy-Metal & Pathogen QC / Rapid Field Soil Kit / Thermophilic Weed-Seed Kill / Zero-Antibiotic QR Bag / University QC Lab',
    sampleBLabel: 'Thermophilic 60°C 100% Weed/Pathogen Kill, River P Runoff -72%, Zero-Antibiotic QR 100% & Rapid NPK Test <15 min',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Environ. Pollut. / Chemosphere' },
      { key: 'std', label: 'Safety / Audit Standard', type: 'text', placeholder: '58–65°C kill / Metal limit / P audit' },
      { key: 'tool', label: 'Verification & Trace Tool', type: 'text', placeholder: 'Field soil kit / QR zero-ABX / Uni lab' },
      { key: 'outcome', label: 'Safety & Water Δ', type: 'text', placeholder: '100% weed kill, -72% algal bloom' },
      { key: 'gap', label: 'Abuse / Runoff Risk', type: 'text', placeholder: 'Uncomposted antibiotic dung / Over-P' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Thermophilic Curing, Lab/Field QC, QR Traceability & P Audits)',
      title: 'Batch / River Basin, Samples Certified, Thermophilic Core (°C), Weed/Pathogen Kill % & Focus',
      addLabel: 'Add Fertilizer QC Protocol',
      columns: [
        { key: 'qcId', label: 'Lab / Plant', type: 'text', placeholder: 'FQC-01', mono: true },
        { key: 'smpN', label: 'Fertilizer & Soil Batches Certified (#)', type: 'number', placeholder: '240', min: '1' },
        { key: 'tmpC', label: 'Thermophilic Curing Core Temp (°C)', type: 'number', placeholder: '62', step: '1', min: '40', max: '75' },
        { key: 'kilPct', label: 'Weed-Seed & Pathogen Inactivation %', type: 'number', placeholder: '100', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Quality & Safety Pillar', type: 'select', options: ['Organic Pathogen, Heavy Metal & Weed-Seed Kill', 'Standardized Labeling & Rapid Field Soil Kits', 'QR Zero-Antibiotic Trace & University QC Labs', 'River Eutrophication Cuts & Manure P-Runoff Audits'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (River Eutrophication Cut, Over-P Prevention & Farmer Trust)',
      title: 'Unregulated River P/Algae, Audited Organic Basin Loss, QR Trace % & Quick-Kit Match %',
      addLabel: 'Add Environmental & Lab Audit',
      columns: [
        { key: 'euId', label: 'Watershed / Batch', type: 'text', placeholder: 'WSH-01', mono: true },
        { key: 'baseVal', label: 'Baseline River P Loading (kg/ha/yr)', type: 'number', placeholder: '18.5', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Audited Bio-Fertilizer Runoff (kg/ha/yr)', type: 'number', placeholder: '4.8', step: '0.4', min: '0' },
        { key: 'qrPct', label: 'Zero-Antibiotic QR Lot Traceability %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
        { key: 'kitAcc', label: 'Rapid Soil Kit vs. Uni Lab Match %', type: 'number', placeholder: '92', step: '2', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Bio-Fertilizer Lots Certified', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Watershed Phosphorus & Algal Runoff Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'kilPct', label: 'Mean Weed-Seed & Pathogen Kill Rate', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'kitAcc', label: 'Mean Field Kit vs. University Lab Accuracy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Agricultural University QC Labs', roleResponsibility: 'Running quarterly ICP-MS heavy-metal, antibiotic-residue, and NPK calibration audits', coordinationCadence: 'Quarterly' },
      { organization: 'Village Compost Turners & QR Stewards', roleResponsibility: 'Logging 14-day >58°C core temperature probes before sealing QR-traceable zero-ABX bags', coordinationCadence: 'Weekly' },
      { organization: 'Watershed & Soil Extension Auditors', roleResponsibility: 'Enforcing crop-P ceilings so organic manure never overloads sandy river-basin soils', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Quarantine Manure from Antibiotic-Treated Hospital Cows', description: 'Keep treated-cow dung out of QR-certified food-crop fertilizer lots until full degradation.' },
      { label: 'Prevent Over-Application of High-Phosphorus Cattle Compost', description: 'Test soil P first; balance N needs with legume cover crops rather than over-dumping manure.' },
      { label: 'Enforce Honest Bagged NPK & Moisture Labels', description: 'Stop adulterating village compost bags with sand or undisclosed synthetic urea spikes.' },
      { label: 'Protect Watersheds Against Stockpile Rain Washout', description: 'Roof every village curing bay and berm rainwater runoff back into slurry ponds.' },
    ],
  },
  coop_fertilizer_economics_subsidy_policy_roadmap: {
    hypothesisLabel: 'Smallholder NPK Cost Savings, Straw-for-Manure Village Contracts, National Fertilizer Subsidy Reallocation Savings, Behavioral Nudges Shifting Away from Urea, Women-Led Urban Vermicompost Micro-Enterprises, Co-Op Fertilizer Registration Reform, Biogas+Biofertilizer Doubling Co-Op Revenue, Price-Spike Village Resilience, National Synthetic Phase-Out Policy & Master Circular Bio-Fertilizer Blueprint Hypothesis',
    sampleALabel: 'Straw-for-Manure Contract / Subsidy Reallocation / Biogas+Biofertilizer Co-Op / Women Vermicompost / Synthetic Phase-Out Plan',
    sampleBLabel: 'Dairy Co-Op Net Revenue ×2.1, State Subsidy Spend -45%, Village Fertilizer Self-Reliance 90% & NPK Cost -68%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Ecol. Econ.' },
      { key: 'policy', label: 'Economic / Policy Instrument', type: 'text', placeholder: 'Subsidy shift / Straw swap / Co-op reg' },
      { key: 'actor', label: 'Cooperative / State Actor', type: 'text', placeholder: 'Dairy co-op / Women enterprise / Ministry' },
      { key: 'impact', label: 'Fiscal & Income Δ', type: 'text', placeholder: 'Co-op rev x2.1, Subsidy -45%' },
      { key: 'gap', label: 'Adoption Friction', type: 'text', placeholder: 'Slow commercial compost licensing' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Co-Op Revenue Doubling, Straw Swaps, Women Firms & Subsidies)',
      title: 'Village / District, Crop-Livestock Farms, Co-Op Revenue Lift (x), Local Supply % & Lever',
      addLabel: 'Add Circular Economics Model',
      columns: [
        { key: 'ceId', label: 'District / Co-Op', type: 'text', placeholder: 'CFE-01', mono: true },
        { key: 'frmN', label: 'Linked Crop & Dairy Households (#)', type: 'number', placeholder: '580', min: '1' },
        { key: 'revX', label: 'Biogas + Biofertilizer Co-Op Revenue Lift (x)', type: 'number', placeholder: '2.1', step: '0.1', min: '1' },
        { key: 'slfPct', label: 'Village Fertilizer Self-Reliance %', type: 'number', placeholder: '90', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Economic & Policy Pillar', type: 'select', options: ['Straw-for-Manure Contracts & NPK Savings', 'Biogas+Biofertilizer Revenue & Women Vermicompost', 'Subsidy Reallocation, Urea Nudges & Reg Reform', 'Price-Spike Immunity & Synthetic Phase-Out Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (National Fiscal Savings, Price-Shock Defense & Reg Speed)',
      title: 'Chemical Import / Subsidy Cost, Circular Bio-Slurry Cost, Reg Wait Drop & Farmer Adoption %',
      addLabel: 'Add Fiscal & Policy Outcome',
      columns: [
        { key: 'fpId', label: 'Program / Shock', type: 'text', placeholder: 'POL-26', mono: true },
        { key: 'baseVal', label: 'Chemical Subsidy / NPK Cost ($/ha/yr)', type: 'number', placeholder: '240', step: '10', min: '10' },
        { key: 'endVal', label: 'Redirected Bio-Slurry Cost ($/ha/yr)', type: 'number', placeholder: '95', step: '5', min: '0' },
        { key: 'regDays', label: 'Co-Op Fertilizer Permit Speedup (+%)', type: 'number', placeholder: '75', step: '5', min: '0', max: '99' },
        { key: 'adpPct', label: 'Urea-Free Farmer Sustained Adoption %', type: 'number', placeholder: '86', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Crop-Livestock Households in Circular Trade', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'State & Farm Fertilizer Cost Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'revX', label: 'Mean Co-Op Biogas+Biofertilizer Lift', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'slfPct', label: 'Mean Village Nutrient Self-Reliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Crop & Dairy Village Exchange Boards', roleResponsibility: 'Enforcing fair seasonal rice-straw-for-compost-slurry contracts without cash middlemen', coordinationCadence: 'Seasonal' },
      { organization: 'Women Urban-Garden Vermicompost Enterprises', roleResponsibility: 'Turning separated dairy solids into premium 5-kg retail worm-castings pouches for cities', coordinationCadence: 'Monthly' },
      { organization: 'Agricultural Subsidy & Registration Ministries', roleResponsibility: 'Creating fast-track co-op bio-fertilizer permits and shifting urea subsidies toward bio-slurry', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Redirect Chemical Subsidies Without Punishing Poor Crop Farmers', description: 'Phase out synthetic urea via free bio-slurry delivery & yield guarantees during transition.' },
      { label: 'Simplify Co-Op Fertilizer Registration Away from Corporate Fees', description: 'Replace multi-year chemical-style testing fees with free university co-op safety certification.' },
      { label: 'Keep Straw-for-Manure Barter Terms Transparent and Fair', description: 'Ensure small rice tenants receive equal bio-slurry nutrients back for the crop residues they haul.' },
      { label: 'Insulate Village Food Supplies from Global Gas & Potash Shocks', description: 'Treat local cattle nutrient cycles as strategic sovereign rural food security infrastructure.' },
    ],
  },
};

export function buildCluster74Config(spec: Cluster74ConfigSpec): ProjectInstrumentConfig {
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
