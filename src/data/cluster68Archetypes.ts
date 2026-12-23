import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster68Archetype =
  | 'amu_mapping_rx_audits_stewardship_policy'
  | 'non_antibiotic_biologics_phages_probiotics_herbs'
  | 'diagnostics_sdct_colostrum_hygiene_barns'
  | 'manure_args_biogas_compost_wetland_fate'
  | 'amr_economics_education_onehealth_blueprint';

export interface Cluster68ConfigSpec {
  slug: string;
  archetype: Cluster68Archetype;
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

const ARCHETYPES: Record<Cluster68Archetype, Tpl> = {
  amu_mapping_rx_audits_stewardship_policy: {
    hypothesisLabel: 'Smallholder AMU Pattern Mapping, Veterinary Prescription Audits, One Health AMR Lab-Hospital Networks, Counterfeit Drug Integrity, Narrow-Spectrum Guidelines, Critically Important Antimicrobial Bans, Individual Digital Treatment Passports, Para-Vet Frontline Stewardship & Abattoir Pathogen Screening Hypothesis',
    sampleALabel: 'AMU Village Survey / Rx Audit / One Health AMR Network / Digital Cow Passport / Narrow-Spectrum Protocol / Ban on HPCIAs',
    sampleBLabel: 'Over-the-Counter Sales -78%, HPCIA Use 0%, Counterfeit Drugs <1% & AMU mg/PCU Cut -68%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Lancet Planet. / Prev. Vet. Med.' },
      { key: 'policy', label: 'Stewardship / Policy', type: 'text', placeholder: 'Rx audit / Digital Rx / HPCIA ban' },
      { key: 'cohort', label: 'Surveillance Scope', type: 'text', placeholder: '120 farms / 24 clinics' },
      { key: 'drop', label: 'AMU & Resistance Δ', type: 'text', placeholder: '-68% mg/PCU, 0% HPCIA' },
      { key: 'gap', label: 'Driver', type: 'text', placeholder: 'OTC agro-shop sales' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (AMU Logs, Digital Rx & One Health Labs)',
      title: 'District / Network, Farms/Clinics Audited, OTC/HPCIA Cut % & Governance Tool',
      addLabel: 'Add Stewardship Node',
      columns: [
        { key: 'amId', label: 'District / Clinic', type: 'text', placeholder: 'AMR-01', mono: true },
        { key: 'frmN', label: 'Farms / Shops Audited (#)', type: 'number', placeholder: '140', min: '1' },
        { key: 'rxPct', label: 'Verified Rx Compliance %', type: 'number', placeholder: '94', step: '1', min: '0', max: '100' },
        { key: 'hpcPct', label: 'HPCIA Drug Elimination %', type: 'number', placeholder: '99', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Stewardship Instrument', type: 'select', options: ['AMU Farm Mapping & OTC Prescription Audits', 'One Health Vet-Hospital AMR Labs & Screening', 'Digital Treatment Passports & Narrow-Spectrum Rules', 'Counterfeit Drug Integrity & Para-Vet Stewardship'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (mg/PCU Drop & Resistant Isolate Decline)',
      title: 'Baseline AMU (mg/PCU), Post-Stewardship AMU, Fake/Residue % & Susceptible Isolate %',
      addLabel: 'Add AMU Reduction Audit',
      columns: [
        { key: 'arId', label: 'Cohort / Year', type: 'text', placeholder: 'AMU-Y2', mono: true },
        { key: 'baseVal', label: 'Baseline AMU (mg/PCU)', type: 'number', placeholder: '118', step: '2', min: '1' },
        { key: 'endVal', label: 'Stewardship AMU (mg/PCU)', type: 'number', placeholder: '34', step: '2', min: '0' },
        { key: 'resPct', label: 'ESBL / MRSA Drop (%)', type: 'number', placeholder: '58', step: '2', min: '0', max: '100' },
        { key: 'pasPct', label: 'Milk & Carcass Residue Pass %', type: 'number', placeholder: '99.6', step: '0.2', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Farms & Vet Clinics Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Antibiotic Intensity (mg/PCU) Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'hpcPct', label: 'Human-Critical Drug Elimination', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'pasPct', label: 'Mean Clean Residue Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Frontline Para-Vets & District Vet Officers', roleResponsibility: 'Enforcing narrow-spectrum first-line rules and logging digital cow treatment passports', coordinationCadence: 'Weekly' },
      { organization: 'One Health AMR Hospital & Lab Network', roleResponsibility: 'Sharing ESBL/MRSA culture trends across village cattle swabs and rural clinic patients', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Pharmacy Regulators', roleResponsibility: 'Halting unlicensed over-the-counter antibiotic sales and verifying genuine cold-chain drugs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Reserve Critically Important Drugs for Humans', description: 'Ban colistin, fluoroquinolones, and 3rd/4th-gen cephalosporins in routine livestock use.' },
      { label: 'Never Deny Acute Sick Animals Pain Relief & Care', description: 'Ensure genuine emergency treatment under vet supervision while halting routine prophylaxis.' },
      { label: 'Guarantee Real Drug Supply Without Counterfeits', description: 'Audit rural agro-vet shelves so sub-potent counterfeit vials stop breeding resistance.' },
      { label: 'Enforce Milk Withdrawal Windows Strictly', description: 'Separate treated cows cleanly and reward clean milk rather than punishing honest reporting.' },
    ],
  },
  non_antibiotic_biologics_phages_probiotics_herbs: {
    hypothesisLabel: 'Bovine Mastitis Bacteriophage Cocktails, Calf Probiotics & Postbiotics, Phytogenic Essential-Oil Growth Alternatives, Herbal Dry-Cow Teat Sealants, Beta-Glucan & Yeast Calf Immunity, Beneficial Rumen Antimicrobial Peptides (AMPs), Ethnoveterinary Respiratory Herbs, Competitive Salmonella Exclusion & Toxin-Binding Clay-Biochar Hypothesis',
    sampleALabel: 'Mastitis Bacteriophage Cocktail / Multi-Strain Calf Probiotics / Oregano-Thymol / Internal Teat Sealant / Rumen AMPs / Herbal Respiratory Blend',
    sampleBLabel: 'Clinical Mastitis Cure >=76%, Calf Scours -74%, Salmonella Shedding -85% & Growth Parity Without AGPs',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Front. Microbiol.' },
      { key: 'biologic', label: 'Non-Drug Alternative', type: 'text', placeholder: 'Phage / Probiotic / Essential oil / AMP' },
      { key: 'pathogen', label: 'Target Pathogen', type: 'text', placeholder: 'S. aureus / E. coli / Salmonella' },
      { key: 'efficacy', label: 'Clinical & ADG Δ', type: 'text', placeholder: '76% cure, -74% scours' },
      { key: 'gap', label: 'Formulation Gap', type: 'text', placeholder: 'Heat / pH stability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Phages, Probiotics, Phytogenics & AMPs)',
      title: 'Trial / Co-Op, Cows/Calves Enrolled, Clinical Cure/Prevent % & Biologic Class',
      addLabel: 'Add Non-Drug Trial',
      columns: [
        { key: 'nbId', label: 'Trial / Cohort', type: 'text', placeholder: 'PHG-01', mono: true },
        { key: 'hdN', label: 'Enrolled Cows / Calves (#)', type: 'number', placeholder: '120', min: '1' },
        { key: 'curPct', label: 'Clinical Cure / Protect %', type: 'number', placeholder: '78', step: '1', min: '0', max: '100' },
        { key: 'shlD', label: 'Tropical Shelf Stability (d)', type: 'number', placeholder: '180', step: '10', min: '7' },
        { key: 'kind', label: 'Biologic / Herbal Mode', type: 'select', options: ['Mastitis Phages & Herbal Dry-Cow Sealants', 'Calf Probiotics, Postbiotics & Beta-Glucans', 'Oregano-Thymol, Herbs & Clay Toxin Binders', 'Rumen AMPs & Salmonella Competitive Exclusion'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Infection Drop, Zero Milk Discard & ADG Parity)',
      title: 'Untreated/AGP Sick Rate %, Biologic Sick Rate %, Drug Saved % & Milk/ADG Outcome',
      addLabel: 'Add Efficacy Audit',
      columns: [
        { key: 'eaId', label: 'Herd / Batch', type: 'text', placeholder: 'TRL-04', mono: true },
        { key: 'baseVal', label: 'Control Infection / Scour %', type: 'number', placeholder: '34', step: '1', min: '1' },
        { key: 'endVal', label: 'Biologic Protocol Rate %', type: 'number', placeholder: '8.5', step: '0.5', min: '0' },
        { key: 'abxCut', label: 'Antibiotic Doses Avoided %', type: 'number', placeholder: '82', step: '2', min: '0', max: '100' },
        { key: 'adgG', label: 'ADG / Milk Parity (% vs AGP)', type: 'number', placeholder: '102', step: '1', min: '50' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Cattle in Non-Drug Trials', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'curPct', label: 'Mean Clinical Cure & Protection', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Mastitis & Calf Scour Drop Δ' },
      { kind: 'avg', source: 'downstream', key: 'abxCut', label: 'Mean Antibiotic Doses Saved', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Microbiology & Phage Labs', roleResponsibility: 'Isolating tropical S. aureus phages, native rumen AMPs, and host-specific calf probiotics', coordinationCadence: 'Monthly' },
      { organization: 'Ethnoveterinary & Phytogenic Co-Ops', roleResponsibility: 'Standardizing thymol, oregano, betel, and internal bismuth/herbal dry-cow sealants', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Calf & Dairy Trial Keepers', roleResponsibility: 'Recording daily fecal scores, quarter CMT results, and weaning weights cleanly', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Validate Herbal Claims with Controlled Trials', description: 'Prove ethnoveterinary cures match or beat drugs statistically before replacing care.' },
      { label: 'Check Phage Host Range Against Resistance', description: 'Formulate multi-phage cocktails preventing bacterial receptor escape cleanly.' },
      { label: 'Eliminate Antibiotic Growth Promoters (AGPs)', description: 'Demonstrate phytogenics + probiotics deliver equal weight gain without drug feeds.' },
      { label: 'Keep Beneficial Biologics Open & Affordable', description: 'Avoid locking public tropical phage and probiotic strains behind monopoly fees.' },
    ],
  },
  diagnostics_sdct_colostrum_hygiene_barns: {
    hypothesisLabel: 'Cow-Side Bacterial vs. Non-Infectious Mastitis Tests, Hygiene-First Barn Bedding & Ventilation, Rapid Milk-Tank Residue Strips, Trace Mineral (Zn/Se/Cu) Immune Defense, Biosecurity Village Quarantines, Colostrum IgG Management, SCC-Guided Selective Dry-Cow Therapy (SDCT), Ozonated/Electrolyzed Sanitization, SARA Liver-Abscess Prevention, Vaccination-First Calendars, Genetic Innate Resistance, Low-Stress Low-Density Housing & Village Culture Incubators Hypothesis',
    sampleALabel: 'Cow-Side Mastitis Kit / Hygiene-First Barn / SCC Selective Dry-Cow / Colostrum Brix >22% / Ozonated Wash / Low-Cost Village Culture Lab',
    sampleBLabel: 'Infections Cut -62%, Dry-Cow Antibiotics -70%, Colostrum Failure <5% & Tank Drug Violations 0%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Vet. Rec.' },
      { key: 'protocol', label: 'Preventive / Diag Tool', type: 'text', placeholder: 'SDCT / Hygiene / Brix / EOW' },
      { key: 'threshold', label: 'Decision Gate', type: 'text', placeholder: 'SCC <200k / Brix >22% / 24h' },
      { key: 'reduction', label: 'AMU & Disease Δ', type: 'text', placeholder: '-70% dry abx, -62% infect.' },
      { key: 'gap', label: 'Adoption Hurdle', type: 'text', placeholder: 'Lab wait / clean bedding' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cow-Side Diagnostics, SDCT & Barn Hygiene)',
      title: 'Co-Op / Lab, Cows Screened, Targeted/Clean Pass % & Prevention Mode',
      addLabel: 'Add Preventive Protocol',
      columns: [
        { key: 'pvId', label: 'Hub / Herd', type: 'text', placeholder: 'PRV-01', mono: true },
        { key: 'cowN', label: 'Screened Cows / Calves (#)', type: 'number', placeholder: '280', min: '1' },
        { key: 'tgtPct', label: 'Culture / SDCT / Brix Pass %', type: 'number', placeholder: '91', step: '1', min: '0', max: '100' },
        { key: 'sccK', label: 'Bulk Milk SCC (×1,000/mL)', type: 'number', placeholder: '185', step: '10', min: '40' },
        { key: 'kind', label: 'Hygiene & Diagnostic Pillar', type: 'select', options: ['Cow-Side Mastitis & Village Culture Plates', 'SCC Selective Dry-Cow Therapy (SDCT)', 'Hygiene-First Bedding, EOW/Ozone & SARA', 'Colostrum Brix, Zn/Se Immunity & Vaccines'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Preventable Disease & Blanket Drug Drop)',
      title: 'Blanket/Dirty Rate %, Targeted/Clean Rate %, Lab Turnaround (hr) & Residue Rejection',
      addLabel: 'Add Prevention Audit',
      columns: [
        { key: 'paId', label: 'Quarter / Co-Op', type: 'text', placeholder: 'SDCT-Q3', mono: true },
        { key: 'baseVal', label: 'Blanket Drug / Dirty Infect %', type: 'number', placeholder: '100', step: '2', min: '1' },
        { key: 'endVal', label: 'SDCT / Hygiene-First Rate %', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'tatHr', label: 'Culture / Strip Turnaround (hr)', type: 'number', placeholder: '18', step: '2', min: '0.2' },
        { key: 'rejN', label: 'Milk Tank Antibiotic Fails (#)', type: 'number', placeholder: '0', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cowN', label: 'Cows Under Targeted Prevention', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Blanket Drug & Infection Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sccK', label: 'Mean Co-Op Bulk Milk SCC', unit: 'k', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'tgtPct', label: 'Mean Diagnostic & Brix Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Mini-Labs & Mastitis Testers', roleResponsibility: 'Running $120 egg-incubator selective culture plates and lateral-flow tank checks daily', coordinationCadence: 'Weekly' },
      { organization: 'Dairy Housing & Nutrition Advisors', roleResponsibility: 'Fixing wet manure bedding, SARA fiber buffers, and trace mineral immunity ahead of bugs', coordinationCadence: 'Monthly' },
      { organization: 'Village Vaccination & Quarantine Teams', roleResponsibility: 'Enforcing 14-day new-cow arrival quarantines and scheduled preventive vaccines', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Treating Non-Bacterial Mastitis Blindly', description: 'Test quarters cow-side so sterile inflammation never receives wasted antibiotics.' },
      { label: 'Fix Dirty Barns Before Blaming Microbes', description: 'Invest first in dry bedding, clean water, and shade instead of covering filth with drugs.' },
      { label: 'Protect Newborn Calves via Colostrum First', description: 'Measure Brix >22% and feed 4 L cleanly within 6 hr eliminating routine calf scours.' },
      { label: 'Never Punish Farmers Reporting Cleanly', description: 'Use co-op diagnostic subsidies so keepers test milk early without fear of bankruptcy.' },
    ],
  },
  manure_args_biogas_compost_wetland_fate: {
    hypothesisLabel: 'Manure-to-Soil-Crop ARG Dissemination, Anaerobic Biogas ARG Attenuation, Thermophilic Compost Resistant-Bacteria Kill, Soil Tetracycline/Sulfonamide Persistence, Constructed Wetland Pharmaceutical Removal & Copper-Sulfate Footbath Cross-Resistance Hypothesis',
    sampleALabel: 'Thermophilic Compost >60°C / Anaerobic Biogas ARG Kill / Reed-Bed Pharma Wetland / Copper-Free Hoof Wash',
    sampleBLabel: 'ARG Copies Cut -2.8 log, Tetracycline Half-Life -75%, Wetland Drug Removal >88% & Zero Heavy-Metal Co-Selection',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Environ. Sci. Technol. / Sci. Total' },
      { key: 'pathway', label: 'Fate / Treatment Tech', type: 'text', placeholder: 'AD / Compost 60°C / Wetland / Cu-free' },
      { key: 'target', label: 'ARG / Drug / Metal', type: 'text', placeholder: 'tetW, sul1, blaCTX-M, Cu' },
      { key: 'attenuation', label: 'Log Cut & Soil Fate', type: 'text', placeholder: '-2.8 log ARG, 88% wetland' },
      { key: 'gap', label: 'Persistence Risk', type: 'text', placeholder: 'Horizontal gene transfer' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Biogas, Compost & Wetland ARG Barriers)',
      title: 'Site / Plant, Slurry/Effluent Treated, ARG/Drug Log Cut & Containment Track',
      addLabel: 'Add Environmental Barrier',
      columns: [
        { key: 'evId', label: 'Plant / Wetland', type: 'text', placeholder: 'ARG-01', mono: true },
        { key: 'volM3', label: 'Treated Waste (t or m3/mo)', type: 'number', placeholder: '180', step: '10', min: '1' },
        { key: 'tmpC', label: 'Peak Core / HRT (°C or d)', type: 'number', placeholder: '62', step: '1', min: '1' },
        { key: 'rmvPct', label: 'Drug / ARG Removal %', type: 'number', placeholder: '92', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Environmental Intercept', type: 'select', options: ['Anaerobic Biogas ARG Attenuation', 'Thermophilic >60°C Compost Kill', 'Constructed Reed-Bed Pharma Wetlands', 'Soil Residue Persistence & Cu-Free Footbaths'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Soil-Crop ARG & Heavy-Metal Co-Selection)',
      title: 'Raw Manure ARG/Drug Load, Treated/Soil Load, Crop Carryover & Zinc/Herb Hoof Swap',
      addLabel: 'Add Fate Assay',
      columns: [
        { key: 'ftId', label: 'Plot / Effluent', type: 'text', placeholder: 'SOI-Q4', mono: true },
        { key: 'baseVal', label: 'Raw Slurry ARGs (log copies/g)', type: 'number', placeholder: '7.4', step: '0.2', min: '1' },
        { key: 'endVal', label: 'Treated Digestate/Compost (log)', type: 'number', placeholder: '4.5', step: '0.2', min: '0' },
        { key: 'crpDet', label: 'Edible Crop Residue Detect %', type: 'number', placeholder: '0.5', step: '0.5', min: '0', max: '100' },
        { key: 'cuCut', label: 'Copper Footbath Eliminated %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volM3', label: 'Waste Screened Through ARG Barriers', unit: ' u/mo', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'rmvPct', label: 'Mean Drug & ARG Attenuation', unit: '%', digits: 1 },
      { kind: 'mean_diff', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Manure ARG Concentration Drop', unit: ' log', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'crpDet', label: 'Mean Crop Drug Carryover Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental qPCR & Wetland Engineers', roleResponsibility: 'Monitoring tet/sul/blaCTX-M gene attenuation across biogas, compost piles, and reed beds', coordinationCadence: 'Quarterly' },
      { organization: 'Vegetable Growers & Organic Composters', roleResponsibility: 'Enforcing 14-day 60°C turning logs before spreading cattle manure onto salad crops', coordinationCadence: 'Monthly' },
      { organization: 'Hoof-Care & Footbath Innovators', roleResponsibility: 'Replacing copper-sulfate baths with organic acid + botanical hoof washes cleanly', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Spreading Fresh Medicated Dung on Crops', description: 'Require thermophilic composting or anaerobic biogas treatment before field spreading.' },
      { label: 'Phase Out Copper Sulfate Heavy-Metal Footbaths', description: 'Prevent soil copper buildup that co-selects multidrug-resistant bacteria in pastures.' },
      { label: 'Buffer Vegetable Creeks with Phragmites Wetlands', description: 'Filter dairy parlor antibiotic wash residues through reed beds prior to stream discharge.' },
      { label: 'Monitor Soil Microbiomes Long-Term', description: 'Track environmental resistance reservoirs across watersheds beside commercial feedlots.' },
    ],
  },
  amr_economics_education_onehealth_blueprint: {
    hypothesisLabel: 'Farmer Behavioral Nudges, "Raised Without Antibiotics" Market Premiums, Low-SCC Drug-Free Rebates, Farmer AMR Risk Perception, Veterinary Tele-Consultation AMU Cuts, Consumer Demand for Drug-Free Milk, Withdrawal-Warning Pictograms, Long-Term Antibiotic-Free Herd Profitability, Organic × AMR Synergy, Non-Antibiotic Mastitis Prize Funds & Master One Health AMR Blueprint Hypothesis',
    sampleALabel: 'Behavioral Nudge & Tele-Vet / Low-SCC Drug-Free Rebate / RWA Market Premium / Withdrawal Pictograms / Mastitis Prize Fund / Master Blueprint',
    sampleBLabel: 'Net Farm Profit +18% (Post-Transition), Withdrawal Violations 0%, Consumer WTP +24% & Drug-Free Milk Reach +',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Prev. Vet. Med.' },
      { key: 'driver', label: 'Economic / Behavioral Tool', type: 'text', placeholder: 'Rebate / RWA label / Tele-vet / Prize' },
      { key: 'sample', label: 'Study Base', type: 'text', placeholder: '200 herds / 800 shoppers' },
      { key: 'impact', label: 'Profit & AMU Δ', type: 'text', placeholder: '+18% profit, -72% drugs' },
      { key: 'gap', label: 'Transition Risk', type: 'text', placeholder: 'Year-1 transition dip' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (RWA Premiums, Low-SCC Rebates & Behavioral Nudges)',
      title: 'Co-Op / Fund, Enrolled Farms, Profit/Premium Lift %, Withdrawal Safe % & Mechanism',
      addLabel: 'Add Economic & Behavioral Hub',
      columns: [
        { key: 'ecId', label: 'Co-Op / Prize', type: 'text', placeholder: 'RWA-01', mono: true },
        { key: 'frmN', label: 'Transitioned Farms (#)', type: 'number', placeholder: '180', min: '1' },
        { key: 'prmPct', label: 'RWA / Low-SCC Price Lift (+%)', type: 'number', placeholder: '22', step: '2', min: '0', max: '100' },
        { key: 'picPct', label: 'Pictogram / Withdraw Compliance %', type: 'number', placeholder: '99.5', step: '0.5', min: '50', max: '100' },
        { key: 'kind', label: 'Behavioral & Market Lever', type: 'select', options: ['Raised-Without-Antibiotics Market Premiums', 'Low-SCC Drug-Free Co-Op Bonus Rebates', 'Tele-Vet Triage, Nudges & Visual Pictograms', 'Philanthropic Prize Funds & Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Multi-Year Farm Profit & Transition Viability)',
      title: 'Conventional Drug Spend ($/cow), Antibiotic-Free Spend ($/cow), Net Profit Lift % & Yield',
      addLabel: 'Add Transition Audit',
      columns: [
        { key: 'trId', label: 'Year / Cohort', type: 'text', placeholder: 'TRN-Y3', mono: true },
        { key: 'baseVal', label: 'Conventional Vet+Drug ($/cow/y)', type: 'number', placeholder: '68', step: '2', min: '1' },
        { key: 'endVal', label: 'Antibiotic-Free Care ($/cow/y)', type: 'number', placeholder: '21', step: '2', min: '0' },
        { key: 'prfUp', label: '3-Year Net Farm Profit (+%)', type: 'number', placeholder: '18', step: '2', min: '-20' },
        { key: 'mlkOk', label: 'Milk Yield Retained (% vs base)', type: 'number', placeholder: '104', step: '1', min: '70' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'frmN', label: 'Herds Transitioned Drug-Free', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Per-Cow Vet Drug Expense Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'prmPct', label: 'Mean RWA & Clean-Milk Bonus', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'prfUp', label: 'Mean 3-Yr Net Profitability Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dairy Co-Op Quality & Bonus Boards', roleResponsibility: 'Paying clean low-SCC drug-free milk premiums instead of relying solely on penalties', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Tele-Consultation Networks', roleResponsibility: 'Talking farmers out of panicked prophylactic injections via 10-min phone clinical triage', coordinationCadence: 'Weekly' },
      { organization: 'Global AMR Prize & Organic Alliances', roleResponsibility: 'Funding open-source non-antibiotic mastitis R&D and syncing national AMR plans', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Share Transition Risk with Smallholders', description: 'Provide Year-1 co-op indemnity buffers if mastitis flares during antibiotic phase-out.' },
      { label: 'Display Visual Withdrawal Signs in Every Barn', description: 'Use universal red-milk pictograms so low-literacy workers never mix medicated pails.' },
      { label: 'Treat Veterinary Tele-Advice as Public Good', description: 'Give co-op members free phone vet triage removing incentives to over-sell vials.' },
      { label: 'Keep Winning Prize Mastitis Cures Open-License', description: 'Require global philanthropic mastitis prize winners to license formulas affordably.' },
    ],
  },
};

export function buildCluster68Config(spec: Cluster68ConfigSpec): ProjectInstrumentConfig {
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
