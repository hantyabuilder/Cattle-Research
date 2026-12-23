import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster14Archetype =
  | 'rumen_microbiome_assay'
  | 'biotech_diagnostic_strip'
  | 'vaccine_phage_therapeutics'
  | 'genetics_omics_biobank'
  | 'waste_biotech_roadmap';

export interface Cluster14ConfigSpec {
  slug: string;
  archetype: Cluster14Archetype;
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

const ARCHETYPES: Record<Cluster14Archetype, Tpl> = {
  rumen_microbiome_assay: {
    hypothesisLabel: 'Rumen Fermentation & Microbial Modulation Hypothesis',
    sampleALabel: 'Donor / Isolate / Enzyme / Dose / Diet Criteria',
    sampleBLabel: 'IVDMD, VFA, CH4, pH & Viability Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Front. Microbiol.' },
      { key: 'model', label: 'Assay / Animal', type: 'text', placeholder: 'Rusitec / In-Vivo' },
      { key: 'agent', label: 'Microbe / Additive', type: 'text', placeholder: 'Tannin / LAB / Biochar' },
      { key: 'effect', label: 'CH4 / VFA / IVDMD', type: 'text', placeholder: '-26% CH4, +9% IVDMD' },
      { key: 'gap', label: 'Translation Gap', type: 'text', placeholder: 'Ambient stability' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Strain / Dose Setup)',
      title: 'Treatment Arm, Replicates, Inclusion Dose & Viability',
      addLabel: 'Add Treatment Arm',
      columns: [
        { key: 'armId', label: 'Arm / Strain ID', type: 'text', placeholder: 'RUM-01', mono: true },
        { key: 'repN', label: 'Replicates (n)', type: 'number', placeholder: '6', min: '0' },
        { key: 'doseVal', label: 'Dose / % DM', type: 'number', placeholder: '1.5', step: '0.1', min: '0' },
        { key: 'costDose', label: 'Cost ($/dose or t)', type: 'number', placeholder: '0.18', step: '0.02', min: '0' },
        { key: 'assay', label: 'System', type: 'select', options: ['In-Vitro Gas', 'Rusitec', 'In-Vivo Trial', 'Solid-State'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fermentation Outcome)',
      title: 'Control vs. Treatment CH4/Loss, IVDMD/VFA & Stability',
      addLabel: 'Add Assay Row',
      columns: [
        { key: 'runId', label: 'Run / Sample ID', type: 'text', placeholder: 'SMP-01', mono: true },
        { key: 'baseVal', label: 'Control CH4/Loss', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Treated CH4/Loss', type: 'number', placeholder: '74', step: '0.5', min: '0' },
        { key: 'digPct', label: 'IVDMD / Bypass %', type: 'number', placeholder: '68', step: '0.5', min: '0', max: '100' },
        { key: 'stabPct', label: 'Viab. / VFA Kept %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'repN', label: 'Total Replicates', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costDose', label: 'Mean Unit Cost', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'CH4 / Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'stabPct', label: 'Viab. / VFA Kept', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rumen Microbiology Lab', roleResponsibility: 'Anaerobic culturing, 16S/shotgun sequencing, GC-VFA, and qPCR mcrA', coordinationCadence: 'Bi-weekly' },
      { organization: 'Tropical Animal Feed Partners', roleResponsibility: 'Scale-up silage/inoculant carriers, encapsulation, and shelf tests', coordinationCadence: 'Monthly' },
      { organization: 'IACUC & Biosafety Committee', roleResponsibility: 'Fistula/donor welfare, GMO yeast containment, and toxin checks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strict Fistula Welfare SOP', description: 'In-vitro screening exhaustively precedes minimal cannulated-donor trials.' },
      { label: 'Non-GMO Field Containment', description: 'Engineered detox yeasts held inside BSL containment pending approvals.' },
      { label: 'Host Safety Residue Gate', description: 'Nano-emulsions and toxins verified absent from retail milk/meat tissue.' },
      { label: 'Native Microbiome Stewardship', description: 'Indigenous rumen genetic strains cataloged under fair national ABS terms.' },
    ],
  },
  biotech_diagnostic_strip: {
    hypothesisLabel: 'Point-of-Care Diagnostic Accuracy & Speed Hypothesis',
    sampleALabel: 'Assay / Primer / Nanobody / Strip / VOC Criteria',
    sampleBLabel: 'Sensitivity, Specificity, LOD, Time & $/Test Criteria',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biosens. Bioelectron.' },
      { key: 'target', label: 'Target Analyte', type: 'text', placeholder: 'FMD / TB / AFM1 / P4' },
      { key: 'platform', label: 'Assay Platform', type: 'text', placeholder: 'LAMP / LFA / CRISPR' },
      { key: 'perf', label: 'Sens / Spec / Time', type: 'text', placeholder: '95%/98%, 20 min' },
      { key: 'gap', label: 'Field Gap', type: 'text', placeholder: 'Cold-free cost <$4' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Validation Panel)',
      title: 'Panel Size, Assay Time, LOD & Unit Cost Log',
      addLabel: 'Add Panel Batch',
      columns: [
        { key: 'panId', label: 'Batch / Target ID', type: 'text', placeholder: 'DX-01', mono: true },
        { key: 'samplesN', label: 'Samples (n)', type: 'number', placeholder: '120', min: '0' },
        { key: 'timeMin', label: 'Run Time (min)', type: 'number', placeholder: '20', min: '0' },
        { key: 'costUsd', label: 'Cost ($/test)', type: 'number', placeholder: '2.8', step: '0.2', min: '0' },
        { key: 'format', label: 'Format', type: 'select', options: ['LAMP', 'Lateral Flow', 'CRISPR Strip', 'VOC / E-Nose'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Accuracy vs. Gold Std)',
      title: 'Sensitivity, Specificity, Time Saved & Ambient Shelf',
      addLabel: 'Add Accuracy Row',
      columns: [
        { key: 'valId', label: 'Validation Set', type: 'text', placeholder: 'FLD-01', mono: true },
        { key: 'labHrs', label: 'Gold Lab Time (h)', type: 'number', placeholder: '72', step: '1', min: '0' },
        { key: 'pocHrs', label: 'Strip Time (h)', type: 'number', placeholder: '0.35', step: '0.05', min: '0' },
        { key: 'sensPct', label: 'Sensitivity (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'specPct', label: 'Specificity (%)', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'samplesN', label: 'Total Samples Tested', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Cost / Test', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'labHrs', nextKey: 'pocHrs', label: 'Turnaround Time Δ' },
      { kind: 'avg', source: 'downstream', key: 'sensPct', label: 'Mean Sensitivity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Molecular Diagnostics Lab', roleResponsibility: 'Primer/VHH design, RT-PCR gold standards, and LOD titration', coordinationCadence: 'Bi-weekly' },
      { organization: 'Provincial Vet Surveillance', roleResponsibility: 'Blinded field swabs, halal/toxin samples, and confirmatory audits', coordinationCadence: 'Monthly' },
      { organization: 'Regulatory IVD Authority', roleResponsibility: 'Emergency-use kits, quality lot checks, and cold-free stability', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Blinded Validation Integrity', description: 'Field testers blinded to PCR reference status to prevent bias.' },
      { label: 'False-Negative Safety Net', description: 'Positive or borderline zoonotic hits routed automatically to reference labs.' },
      { label: 'Affordability Ceiling', description: 'Strip engineering targets rural-clinic cost below $3.50/test.' },
      { label: 'Safe Bio-Waste Disposal', description: 'Used infectious swabs sterilized safely before field discard.' },
    ],
  },
  vaccine_phage_therapeutics: {
    hypothesisLabel: 'Biologic Efficacy, Safety & Cold-Free Stability Hypothesis',
    sampleALabel: 'Phage / Vaccine / Postbiotic / Synbiotic Spec',
    sampleBLabel: 'Log Kill, Protection %, Cold-Free Days & ABX Cut',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vaccine / Vet. Res.' },
      { key: 'target', label: 'Pathogen / Disease', type: 'text', placeholder: 'Mastitis / FMD / Scour' },
      { key: 'biologic', label: 'Biologic Type', type: 'text', placeholder: 'Phage / Oral / Lyoph.' },
      { key: 'metric', label: 'Efficacy / Stability', type: 'text', placeholder: '92% prot., 45d @37°C' },
      { key: 'gap', label: 'Field Gap', type: 'text', placeholder: 'No-cold-chain scale' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Formulation Cohort)',
      title: 'Trial Subjects, Dose Cost, Storage Temp & Shelf Days',
      addLabel: 'Add Formulation',
      columns: [
        { key: 'frmId', label: 'Formulation ID', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'subjN', label: 'Animals / Tests', type: 'number', placeholder: '32', min: '0' },
        { key: 'costDose', label: 'Dose Cost ($)', type: 'number', placeholder: '0.85', step: '0.05', min: '0' },
        { key: 'days37', label: 'Days @ 37°C', type: 'number', placeholder: '45', min: '0' },
        { key: 'type', label: 'Class', type: 'select', options: ['Phage / AMP', 'Oral / Thermo Vax', 'Post/Synbiotic', 'Gut-Axis Care'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Protection & ABX Cut)',
      title: 'Baseline vs. Treated Disease/ABX, Cure & Titer Log',
      addLabel: 'Add Efficacy Row',
      columns: [
        { key: 'effId', label: 'Challenge / Trial', type: 'text', placeholder: 'TRL-01', mono: true },
        { key: 'baseVal', label: 'Control Risk / ABX', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Treated Risk / ABX', type: 'number', placeholder: '24', step: '0.5', min: '0' },
        { key: 'protPct', label: 'Protection / Cure %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'potPct', label: 'Potency Kept (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'subjN', label: 'Total Trial Subjects', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'days37', label: 'Mean Days @ 37°C', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Disease / ABX Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'protPct', label: 'Mean Protection/Cure', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Veterinary Biologics Institute', roleResponsibility: 'BSL-3 FMD challenge surrogates, phage lytic purity, and GMP trials', coordinationCadence: 'Monthly' },
      { organization: 'Dairy & Calf Field Clinics', roleResponsibility: 'Blind intramammary/oral administration and safety observation logs', coordinationCadence: 'Weekly' },
      { organization: 'One Health AMR Task Force', roleResponsibility: 'Zero-withdrawal milk checks and antimicrobial stewardship audits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strict BSL Containment', description: 'Live viral vaccines and phage lysates handled strictly inside certified labs.' },
      { label: 'Zero Antibiotic Residue Goal', description: 'Therapeutic milk clears residue tests cleanly prior to human pooling.' },
      { label: 'Humane Clinical Endpoints', description: 'Supportive analgesia provided promptly in any severe disease trial.' },
      { label: 'Equitable Public-Good Licensing', description: 'Thermostable tropical formulas priced affordably for rural smallholders.' },
    ],
  },
  genetics_omics_biobank: {
    hypothesisLabel: 'Genomics, Proteomics & Conservation Biobank Hypothesis',
    sampleALabel: 'Breed Cohort / Tissue / Assay / Cryo Protocol',
    sampleBLabel: 'Heritability, DEPs/DEGs, Post-Thaw % & Cost/Line',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Genet. Sel. Evol.' },
      { key: 'breed', label: 'Breed / Cohort', type: 'text', placeholder: 'Bos indicus / Native' },
      { key: 'method', label: 'Omics / Tech', type: 'text', placeholder: 'CRISPR / GWAS / LC-MS' },
      { key: 'finding', label: 'Key Marker / h²', type: 'text', placeholder: 'h²=0.31, A2=92%' },
      { key: 'gap', label: 'Breeding Gap', type: 'text', placeholder: 'Local validation' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cohort & Banking)',
      title: 'Animals/Lines, Samples, Storage/Assay Cost & Marker',
      addLabel: 'Add Cohort / Line',
      columns: [
        { key: 'genId', label: 'Breed / Line ID', type: 'text', placeholder: 'GEN-01', mono: true },
        { key: 'headN', label: 'Samples / Head (n)', type: 'number', placeholder: '80', min: '0' },
        { key: 'h2Val', label: 'h² / Allele / Freq', type: 'number', placeholder: '0.32', step: '0.02', min: '0', max: '1' },
        { key: 'costUsd', label: 'Cost ($/sample/line)', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'type', label: 'Domain', type: 'select', options: ['CRISPR / MAS', 'Epigenetics / RNA', 'Colostrum / A2', 'Stem Biobank'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Phenotype & Conservation)',
      title: 'Baseline vs. Selected Trait, Thaw/Viability & Gain',
      addLabel: 'Add Omics Row',
      columns: [
        { key: 'resId', label: 'Locus / Trait ID', type: 'text', placeholder: 'LOC-01', mono: true },
        { key: 'baseVal', label: 'Unselected Risk/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'newVal', label: 'Selected Risk/Cost', type: 'number', placeholder: '62', step: '0.5', min: '0' },
        { key: 'viabPct', label: 'Thaw / Pass / A2 %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'gainPct', label: 'Resilience / Yield +%', type: 'number', placeholder: '16', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'headN', label: 'Total Samples / Head', unit: ' n', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'h2Val', label: 'Mean h² / Freq', unit: '', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'newVal', label: 'Risk / Stress Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'viabPct', label: 'Mean Viab. / A2 %', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'National Animal Genome Bank', roleResponsibility: 'LN2 vitrification backups, pedigree logs, and ABS compliance', coordinationCadence: 'Quarterly' },
      { organization: 'Proteomics & Sequencing Core', roleResponsibility: 'SNP arrays, RRBS methylation, RNA-seq, and colostrum LC-MS', coordinationCadence: 'Monthly' },
      { organization: 'Indigenous Breed Associations', roleResponsibility: 'Custodian farm sampling consent and adaptive phenotype scoring', coordinationCadence: 'Semi-annual' },
    ],
    defaultEthics: [
      { label: 'Nagoya / ABS Genetic Sovereignty', description: 'Native cattle DNA and cell lines require benefit-sharing agreements.' },
      { label: 'No Unethical Trait Extremes', description: 'Editing and selection exclude traits causing calving or joint distress.' },
      { label: 'Dual-Site Biobank Redundancy', description: 'Endangered breed cryo-lines mirrored at two separate LN2 hubs.' },
      { label: 'Open Breed Knowledge Back', description: 'A2 and tick-resistance profiles shared freely with breeder coops.' },
    ],
  },
  waste_biotech_roadmap: {
    hypothesisLabel: 'Environmental Biotech, Recovery & TRL-Scaling Hypothesis',
    sampleALabel: 'Bioprocess / Lagoon / MFC / Struvite / Roadmap Spec',
    sampleBLabel: 'Removal %, Recovery %, ARG Log Cut & TRL Cost Gate',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Bioresour. Technol.' },
      { key: 'feed', label: 'Stream / Domain', type: 'text', placeholder: 'Wastewater / Slurry / TRL' },
      { key: 'proc', label: 'Biotech Process', type: 'text', placeholder: 'Algae / Struvite / MFC' },
      { key: 'yield', label: 'Cut / Recovery / MW', type: 'text', placeholder: '-88% P, +0.9 g/L' },
      { key: 'gap', label: 'Scale-Up Gap', type: 'text', placeholder: 'Continuous field TRL' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Process / TRL Gate)',
      title: 'Scale Volume, HRT/Cycle, Cost & Target Recovery',
      addLabel: 'Add Process / Track',
      columns: [
        { key: 'prcId', label: 'Track / Reactor ID', type: 'text', placeholder: 'BTP-01', mono: true },
        { key: 'volL', label: 'Scale (L / m³)', type: 'number', placeholder: '500', min: '0' },
        { key: 'hrtD', label: 'HRT / Cycle (d)', type: 'number', placeholder: '5', step: '0.5', min: '0' },
        { key: 'costUnit', label: 'Cost ($/m³ or unit)', type: 'number', placeholder: '1.8', step: '0.1', min: '0' },
        { key: 'trl', label: 'TRL Stage', type: 'select', options: ['TRL 3–4 Lab', 'TRL 5–6 Pilot', 'TRL 7–8 Field', 'TRL 9 Village'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Removal & Valorization)',
      title: 'ARG/N/P/COD Reduction, Purity/Yield & BCR',
      addLabel: 'Add Trial Row',
      columns: [
        { key: 'outId', label: 'Batch / Milestone', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Influent Load / Risk', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Effluent Load / Risk', type: 'number', placeholder: '16', step: '0.5', min: '0' },
        { key: 'recovPct', label: 'Recovery / Purity %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'valUsd', label: 'Value / Impact ($)', type: 'number', placeholder: '1.4', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volL', label: 'Total Scale Modeled', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'hrtD', label: 'Mean HRT / Cycle', unit: ' d', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Load / ARG Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'recovPct', label: 'Mean Recovery/Purity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental Biotech Lab', roleResponsibility: 'Metaviromes, ARG qPCR, algae-bacteria reactors, and struvite purity', coordinationCadence: 'Bi-weekly' },
      { organization: 'Village Digester & Dairy Coops', roleResponsibility: 'Slurry feed access, sensor MFC powering, and field TRL pilots', coordinationCadence: 'Monthly' },
      { organization: 'Public Biotech Funding Council', roleResponsibility: 'TRL 4→9 stage-gates, biosafety permits, and cost-ceiling checks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'ARG Land-Application Gate', description: 'Digestate barred from raw veggie beds until ARG log reductions pass.' },
      { label: 'Heavy-Metal Struvite Check', description: 'Recovered P crystals certified free of Cd/Pb/Cu prior to crop use.' },
      { label: 'Non-Pathogenic Algal Strains', description: 'Wastewater reactors monitored to avoid toxic cyanobacteria blooms.' },
      { label: 'Open Smallholder TRL Focus', description: 'Public R&D prioritizes affordable, field-maintainable tropical tech.' },
    ],
  },
};

export function buildCluster14Config(spec: Cluster14ConfigSpec): ProjectInstrumentConfig {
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
