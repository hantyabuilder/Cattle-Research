import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster83Archetype =
  | 'lignocellulose_fungi_fibrolytic_enzymes_pretreatment'
  | 'rumen_microbiome_protozoa_defaunation_biofilm_hydrogen'
  | 'nitrogen_bypass_amino_acids_sara_buffering_electrolytes'
  | 'invitro_nirs_acoustic_collars_rumen_simulation_models'
  | 'detoxification_marine_algae_molasses_yeast_blueprint';

export interface Cluster83ConfigSpec {
  slug: string;
  archetype: Cluster83Archetype;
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

const ARCHETYPES: Record<Cluster83Archetype, Tpl> = {
  lignocellulose_fungi_fibrolytic_enzymes_pretreatment: {
    hypothesisLabel: 'Novel Tropical Rumen Lignocellulolytic Fungi/Bacteria, Exogenous Fibrolytic Enzyme Cocktails (Cellulase/Xylanase), White-Rot Fungal Delignification of Oil Palm Fronds & Rice Straw, Sugarcane Bagasse Steam-Alkaline Pretreatment, Anaerobic Neocallimastix Rumen Fungi, Cocoa Pod/Coffee Husk Pellet Bioprocessing & Comparative Straw Digestibility Hypothesis',
    sampleALabel: 'Tropical Rumen Lignin Fungi / Exogenous Cellulase-Xylanase Cocktails / White-Rot Palm-Frond Bioprocessing / Bagasse-Cocoa-Coffee Pellets',
    sampleBLabel: 'NDF Digestibility +24% (Points), Lignin Breakdown +38%, Feed Cost/kg Gain -29% & Zero Chemical Alkali Runoff',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci. Technol. / Bioresour. Technol.' },
      { key: 'enzyme', label: 'Enzyme / Fungal Strain', type: 'text', placeholder: 'Neocallimastix / White-rot / Xylanase-cellulase' },
      { key: 'substrate', label: 'Tropical High-Fiber Substrate', type: 'text', placeholder: 'Oil palm frond / Rice straw / Bagasse / Cocoa pod' },
      { key: 'gain', label: 'NDF & Energy Δ', type: 'text', placeholder: 'NDFD +24%, Lignin -38%, ME +2.2 MJ/kg' },
      { key: 'gap', label: 'Bioprocess Bottleneck', type: 'text', placeholder: 'Enzyme heat inactivation & high lignin lock' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fungal Strains, Fibrolytic Cocktails, Palm Fronds, Bagasse & Pod Pellets)',
      title: 'Assay / Trial ID, Samples Screened (#), NDF Digest Gain +%, Lignin Breakdown % & Track',
      addLabel: 'Add Fiber-Enzyme & Bioprocess Trial',
      columns: [
        { key: 'feId', label: 'Strain / Trial ID', type: 'text', placeholder: 'ENZ-8301', mono: true },
        { key: 'smpN', label: 'Substrate / In-Vitro Batches Tested (#)', type: 'number', placeholder: '120', min: '5' },
        { key: 'ndfUp', label: '48-hr NDF Digestibility Gain (+% pts)', type: 'number', placeholder: '22', step: '1', min: '1', max: '60' },
        { key: 'ligCut', label: 'Lignin / ADF Structural Breakdown %', type: 'number', placeholder: '38', step: '2', min: '0', max: '90' },
        { key: 'kind', label: 'Enzymatic & Fungal Pre-Treatment Mode', type: 'select', options: ['Novel Rumen Fungi (Neocallimastix) & Bacteria', 'Exogenous Cellulase-Xylanase Feed Cocktails', 'White-Rot Palm Frond, Rice Straw & Bagasse', 'Cocoa Pod & Coffee Husk Bioprocessed Pellets'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Undigested Fiber Waste Cut, Daily Weight Gain Lift & Breed Parity)',
      title: 'Untreated Indigestible Fiber %, Bioprocessed Indigestible %, Cattle ADG Lift +% & Feed Cost Cut %',
      addLabel: 'Add Rumen Fiber Valorization Metric',
      columns: [
        { key: 'fvId', label: 'Ration / Breed Group', type: 'text', placeholder: 'FIB-01', mono: true },
        { key: 'baseVal', label: 'Untreated Straw/Frond Indigestible Fraction %', type: 'number', placeholder: '62', step: '2', min: '10' },
        { key: 'endVal', label: 'Enzymatic/Fungal Indigestible Fraction %', type: 'number', placeholder: '36', step: '2', min: '5' },
        { key: 'adgUp', label: 'Beef Gain or FCM Milk Response (+%)', type: 'number', placeholder: '31', step: '2', min: '0' },
        { key: 'cstCut', label: 'Concentrate Purchase Substitution Saving %', type: 'number', placeholder: '29', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'High-Fiber Bioprocess Batches Screened', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Indigestible Agro-Waste Fraction Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'ndfUp', label: 'Mean 48-hr NDF Digestibility Boost', unit: '% pts', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'adgUp', label: 'Mean Cattle Growth / Milk Yield Response', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Tropical Rumen Microbiology & Enzyme Labs', roleResponsibility: 'Isolating heat-tolerant native cellulases from wild & indigenous *Bos javanicus* rumens', coordinationCadence: 'Quarterly' },
      { organization: 'Palm, Sugar & Coffee Agro-Mill Co-Ops', roleResponsibility: 'Operating closed-loop solid-state fungal beds adjacent to bagasse, frond, & husk piles', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Feed-Mill Technicians', roleResponsibility: 'Pelleting fermented crop-waste rations at safe moisture without enzyme denaturing', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Screen Fungal Inoculants Strictly for Zero Mycotoxin Co-Production', description: 'Verify pure *Pleurotus* / white-rot strains and clean substrate sterilization every batch.' },
      { label: 'Replace Hazardous Caustic Soda Ammonia Treatments with Biological Enzymes', description: 'Eliminate skin burns and alkaline pond spills by using biological fungi and urea.' },
      { label: 'Keep Novel Tropical Rumen Enzyme Strains Open to National Farmers', description: 'Ensure public university fungal isolates license royalty-free to village feed co-ops.' },
      { label: 'Respect Fistulated Donor Animals with Strict Veterinary Pain Control', description: 'Use non-invasive slaughterhouse fluid or oral tube sampling ahead of surgery whenever possible.' },
    ],
  },
  rumen_microbiome_protozoa_defaunation_biofilm_hydrogen: {
    hypothesisLabel: 'Rumen Passage Kinetics & Particle Reduction, Rumen Protozoa vs. Methane Trade-Offs, VFA Acetate:Propionate:Butyrate Profiles, Essential Oil Propionate Shifting, Saponin-Rich Tropical Defaunation (Sapindus/Yucca), Biochar Microbial Biofilm Habitats, Nitrate-Sulfate Hydrogen Sinks, Lipid Biohydrogenation to CLA, Antibiotic Gut Recovery & Calf Rumen Transfaunation Hypothesis',
    sampleALabel: 'Rumen Protozoa Defaunation / Essential Oil & Saponin VFA Shift / Biochar Biofilm Habitat / Nitrate-Sulfate H2 Sink / Calf Transfaunation',
    sampleBLabel: 'Propionate Ratio +28%, Enteric CH4 -24%, Calf Rumen Flora Recovery -50% Faster & Beneficial Milk CLA +36%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Dairy Sci. / Front. Microbiol.' },
      { key: 'mod', label: 'Rumen Microbial Modulator', type: 'text', placeholder: 'Sapindus saponin / Biochar biofilm / Transfaunation' },
      { key: 'pathway', label: 'Metabolic Shift Tracked', type: 'text', placeholder: 'A:P ratio / Protozoa / H2 sink / Biohydrogenation' },
      { key: 'effect', label: 'VFA & Methane Δ', type: 'text', placeholder: 'Propionate +28%, CH4 -24%, CLA +36%' },
      { key: 'gap', label: 'Microbial Risk', type: 'text', placeholder: 'Transient adaptation & nitrite toxicity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (VFA Ratios, Saponin Defaunation, Biochar Biofilms & H2 Sinks)',
      title: 'Trial / Additive ID, Animals / Fermenters (#), Propionate Lift +%, Enteric CH4 Cut % & Mode',
      addLabel: 'Add Rumen Fermentation Modulation Trial',
      columns: [
        { key: 'rmId', label: 'Modulator / Trial ID', type: 'text', placeholder: 'MIC-01', mono: true },
        { key: 'aniN', label: 'In-Vivo / Rusitec Units Tested (#)', type: 'number', placeholder: '64', min: '4' },
        { key: 'prpUp', label: 'Glucogenic Propionate Molar Lift (+%)', type: 'number', placeholder: '26', step: '2', min: '0' },
        { key: 'ch4Cut', label: 'Enteric Methane Hydrogen-Sink Cut %', type: 'number', placeholder: '24', step: '2', min: '0', max: '80' },
        { key: 'kind', label: 'Rumen Microbiome Pathway', type: 'select', options: ['Protozoa, Sapindus Saponins & Essential Oils', 'Biochar Biofilm & Nitrate-Sulfate H2 Sinks', 'Lipid Biohydrogenation to CLA & Passage Kinetics', 'Calf Transfaunation & Post-Antibiotic Recovery'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Methane Energy Loss Drop, Microbial Protein & Microbiome Resilience)',
      title: 'Baseline CH4 Energy Loss %, Modulated Energy Loss %, Microbial Protein +% & Gut Recovery Speed +%',
      addLabel: 'Add Rumen Energetics & Flora Metric',
      columns: [
        { key: 'enId', label: 'Diet / Cohort', type: 'text', placeholder: 'VFA-01', mono: true },
        { key: 'baseVal', label: 'Baseline GE Lost as Enteric Methane %', type: 'number', placeholder: '7.4', step: '0.2', min: '2' },
        { key: 'endVal', label: 'Modulated GE Lost as Methane %', type: 'number', placeholder: '5.2', step: '0.2', min: '1' },
        { key: 'mcpUp', label: 'Microbial Crude Protein Flow Gain (+%)', type: 'number', placeholder: '22', step: '2', min: '0' },
        { key: 'recUp', label: 'Gut Dysbiosis Recovery Acceleration (+%)', type: 'number', placeholder: '48', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'aniN', label: 'In-Vivo Cattle & Fermenter Units Tested', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Gross Energy Lost as Enteric Methane Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'prpUp', label: 'Mean Glucogenic Propionate Molar Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'mcpUp', label: 'Mean Rumen Microbial Protein Synthesis Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Anaerobic Rumen Physiologists & Lipid Chemists', roleResponsibility: 'Quantifying GC-FID volatile fatty acids, biohydrogenation intermediates, & protozoa counts', coordinationCadence: 'Monthly' },
      { organization: 'Village Botantical Collectors & Biochar Makers', roleResponsibility: 'Supplying measured *Sapindus rarak* pericarp & clean wood-biochar fines', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Calf Rearers & Field Veterinarians', roleResponsibility: 'Administering fresh donor rumen fluid cleanly after scouring or essential antibiotic courses', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Step Up Dietary Nitrate Slowly Over 21 Days to Prevent Methemoglobinemia', description: 'Protect cattle strictly from acute nitrite poisoning when testing alternative H2 sinks.' },
      { label: 'Avoid Total Rumen Defaunation Where High-Starch Feedlots Risk Acidosis', description: 'Remember protozoa buffer rapid starch breakdown and preserve balanced rumen ecology.' },
      { label: 'Screen Donor Cows for FMD, TB, & Johne’s Before Calf Transfaunation', description: 'Never pass infectious pathogens orally from sick adult donors into vulnerable young calves.' },
      { label: 'Source Native Saponin Fruits Sustainably Without Stripping Forest Trees', description: 'Harvest fallen *Sapindus* fruit cleanly under community orchard agreements.' },
    ],
  },
  nitrogen_bypass_amino_acids_sara_buffering_electrolytes: {
    hypothesisLabel: 'Saliva Buffering & Rumen pH Under High-Tannin Browse, Urea-Salvage Nitrogen Recycling, Slow-Release Biuret/Coated Urea, Tannin-Protein Rumen-Bypass Amino Acids, Lipid-Encapsulated Methionine/Lysine, Megasphaera elsdenii Acidosis Probiotics, Precision peNDF Napier Chop Size, Post-Ruminal Cassava/Corn Starch Digestion, SARA Systemic Inflammation & Milk Fat Recovery, Cobalt/Sulfur Trace Microbes, Feeding Frequency (4x vs. 2x), Heat-Stress Motility Slowdown, Rumen Wall Keratinization & Dietary Electrolyte Balance Hypothesis',
    sampleALabel: 'Saliva pH Buffer / Urea-Salvage Recycling / Slow-Release Urea / Vegetable-Fat Bypass Lysine-Methionine / Megasphaera SARA Guard / Precision peNDF',
    sampleBLabel: 'Rumen pH >=6.15 Held, Ammonia Sync +34%, Milk Fat Depression Cut -82% & Microbial Protein +26%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Anim. Sci. / Anim. Nutr.' },
      { key: 'factor', label: 'Buffering / N-Sync / Bypass Focus', type: 'text', placeholder: 'Coated urea / Megasphaera / peNDF / Co-S' },
      { key: 'target', label: 'Physiological Target', type: 'text', placeholder: 'Rumen pH / NH3 peak / Bypass AA / Papillae' },
      { key: 'gain', label: 'pH & Nitrogen Sync Δ', type: 'text', placeholder: 'pH >=6.15, NH3 sync +34%, Fat +0.4%' },
      { key: 'gap', label: 'Tropical Feed Pitfall', type: 'text', placeholder: 'Uncoated urea spikes & cassava SARA' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Nitrogen Synchronization, Bypass AA, Acidosis Prevention & peNDF)',
      title: 'Ration / Trial ID, Cows/Steers Tested (#), N-Utilization Lift +%, Mean Rumen pH & Focus',
      addLabel: 'Add Rumen pH & N-Sync Protocol',
      columns: [
        { key: 'nsId', label: 'Protocol ID', type: 'text', placeholder: 'NSY-01', mono: true },
        { key: 'hdN', label: 'Dairy & Feedlot Cattle Tested (#)', type: 'number', placeholder: '48', min: '4' },
        { key: 'nUp', label: 'Nitrogen Retention / Salvage Efficiency (+%)', type: 'number', placeholder: '32', step: '2', min: '0' },
        { key: 'phV', label: 'Post-Feeding Minimum Rumen pH Held', type: 'number', placeholder: '6.2', step: '0.1', min: '4.5', max: '7.5' },
        { key: 'kind', label: 'Rumen N & pH Synchronization Mode', type: 'select', options: ['Urea-Salvage, Coated Urea & Co-S Microbial Balance', 'Tannin & Lipid-Encapsulated Bypass Met/Lys', 'peNDF Chop, Megasphaera, SARA & Keratin Care', 'Saliva, Electrolytes, 4x Feeding & Heat Motility'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Subacute Acidosis Hours Cut, Urinary N Waste Cut & Milk Fat Gain)',
      title: 'Baseline SARA Hrs (<5.8 pH), Balanced Hrs, Urinary N Cut % & Papillae Surface Lift +%',
      addLabel: 'Add Rumen Health & N-Efficiency Audit',
      columns: [
        { key: 'phId', label: 'Diet / Cohort', type: 'text', placeholder: 'SARA-01', mono: true },
        { key: 'baseVal', label: 'Baseline Daily Hours pH <5.8 / Urinary N Loss %', type: 'number', placeholder: '6.5', step: '0.5', min: '0.5' },
        { key: 'endVal', label: 'Synchronized Balanced Diet SARA Hours / Loss %', type: 'number', placeholder: '0.8', step: '0.2', min: '0' },
        { key: 'urnCut', label: 'Urinary Nitrogen & Ammonia Waste Cut %', type: 'number', placeholder: '31', step: '2', min: '0', max: '100' },
        { key: 'papUp', label: 'Milk Fat Recovery / Papillae Absorptive Gain (+%)', type: 'number', placeholder: '22', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Cattle Audited for Rumen pH & N Balance', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Subacute Ruminal Acidosis & N-Spike Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'phV', label: 'Mean Post-Feed Minimum Rumen pH', unit: ' pH', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'urnCut', label: 'Mean Urinary Nitrogen Waste Reduction', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Ruminant Amino-Acid & Mineral Formulators', roleResponsibility: 'Coating methionine, lysine, & slow-release urea safely with tropical palm/coconut fats', coordinationCadence: 'Quarterly' },
      { organization: 'Dairy Farm Chop-Length & TMR Operators', roleResponsibility: 'Calibrating 2–4 cm Napier chop length and 4x daily splits to hold steady rumen pH', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Herd Nutritionists', roleResponsibility: 'Preventing SARA laminitis, milk-fat depression, and liver abscesses in cassava/corn lots', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Never Push High-Grain Cassava/Corn Beyond Cattle’s Ruminal Buffering Limit', description: 'Keep adequate physically effective tropical grass fiber so cows never suffer chronic acidosis.' },
      { label: 'Formulate Slow-Release Urea Carefully to Prevent Acute Ammonia Toxicity', description: 'Mix uniformly with fermentable carbohydrate and strictly verify intake ceilings daily.' },
      { label: 'Support Rumen Papillae Adaptation Gradually Across Wet-Dry Seasonal Shifts', description: 'Step rations smoothly over 14 days whenever herds leave dry straw for lush young pastures.' },
      { label: 'Test Urine & Blood Trace Cobalt/Sulfur Before Blaming Poor Feed Intake', description: 'Recognize tiny trace mineral deficits cripple rumen microbial vitamin B12 and protein.' },
    ],
  },
  invitro_nirs_acoustic_collars_rumen_simulation_models: {
    hypothesisLabel: 'In-Vitro Gas Screening of 200 Local Crop Wastes, Low-Cost Acoustic Rumination Collars, Standardized NIRS Digestibility Equations, Open-Source Rumen Simulation Milk Models, Portable Village Rumen pH Meters, Visual Farmer Rumen-Science Guides, Water-Temperature & Mineral Effects, Grazing Exercise Motility & Collaborative University-Village Enzyme Trials Hypothesis',
    sampleALabel: 'In-Vitro Gas 200-Waste Screen / Acoustic Rumination Collar / Tropical NIRS Equations / Portable Village pH Meter / Open Rumen Simulator',
    sampleBLabel: 'In-Vitro-In-Vivo R2 >=0.91, NIRS Assay Cost -85%, Acoustic Chew Accuracy 96% & Open Model Adoption Across 35 Co-Ops',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Comput. Electron. Agric. / Anim. Prod. Sci.' },
      { key: 'diag', label: 'Assay / Sensor / Model Tool', type: 'text', placeholder: 'In-vitro gas / Acoustic collar / NIRS / Open sim' },
      { key: 'dataset', label: 'Calibration Corpus Size', type: 'text', placeholder: '200 crop wastes / 450 NIR spectra / 80 cows' },
      { key: 'acc', label: 'Prediction R2 & Cost Cut Δ', type: 'text', placeholder: 'R2 0.91, Cost -85%, Chew acc 96%' },
      { key: 'gap', label: 'Field Calibration Gap', type: 'text', placeholder: 'Temperate NIRS libraries fail tropical straw' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (200-Waste In-Vitro Gas, NIRS Libraries, Acoustic Collars & Open Models)',
      title: 'Tool / Trial ID, Samples or Cows Audited (#), Prediction R2 / Accuracy %, Cost Cut % & Track',
      addLabel: 'Add Rumen Diagnostic & Modeling Tool',
      columns: [
        { key: 'rdId', label: 'Assay / Tool ID', type: 'text', placeholder: 'DIG-01', mono: true },
        { key: 'cntN', label: 'Crop Wastes / Spectra / Collars Tested (#)', type: 'number', placeholder: '200', min: '10' },
        { key: 'accPct', label: 'Model R2 ×100 or Acoustic Chew Accuracy %', type: 'number', placeholder: '91', step: '1', min: '50', max: '100' },
        { key: 'cstCut', label: 'Assay Cost or Wait-Time Reduction %', type: 'number', placeholder: '85', step: '2', min: '10', max: '100' },
        { key: 'kind', label: 'Rumen Assay & Decision Tool Track', type: 'select', options: ['In-Vitro Gas 200-Waste Screen & Tropical NIRS', 'Acoustic Rumination Collars & Portable pH Meters', 'Open Rumen Milk Simulation & Water/Exercise Studies', 'Visual Farmer Rumen Guides & University-Village Trials'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Wet-Lab Bottleneck Cut, Village Co-Op Uptake & Ration Accuracy)',
      title: 'Legacy Lab Turnaround (Days), Field/NIRS Turnaround (Hrs), Farmer Rumen Literacy % & Milk Error Cut %',
      addLabel: 'Add Diagnostic Calibration Audit',
      columns: [
        { key: 'clId', label: 'Lab / Co-Op Node', type: 'text', placeholder: 'CAL-01', mono: true },
        { key: 'baseVal', label: 'Baseline Wet-Lab Digest Assay Delay (Days)', type: 'number', placeholder: '21', step: '1', min: '1' },
        { key: 'endVal', label: 'NIRS / In-Vitro Rapid Screen Delay (Days)', type: 'number', placeholder: '0.5', step: '0.5', min: '0' },
        { key: 'litOk', label: 'Farmer Visual Rumen Science Comprehension %', type: 'number', placeholder: '92', step: '2', min: '20', max: '100' },
        { key: 'errCut', label: 'Predicted vs. Actual Milk Yield Error Cut %', type: 'number', placeholder: '64', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'cntN', label: 'Tropical Wastes, Spectra & Sensors Calibrated', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Feed Digestibility Lab Turnaround Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'accPct', label: 'Mean Tropical NIRS / Acoustic Accuracy', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'litOk', label: 'Mean Farmer Visual Rumen Literacy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Regional Animal Nutrition NIRS Consortia', roleResponsibility: 'Sharing open-access NIR calibration curves for rice straw, palm fronds, & coffee husks', coordinationCadence: 'Quarterly' },
      { organization: 'Open-Hardware Acoustic & pH Toolmakers', roleResponsibility: 'Building <25 USD ear-tag/collar chewing counters & durable portable rumen pH probes', coordinationCadence: 'Quarterly' },
      { organization: 'Village Extension Visual-Aid Illustrators', roleResponsibility: 'Translating rumen bugs, pH balance, & fiber mat physics into clear barn-wall posters', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Share Tropical Forage NIRS Calibration Equations Openly Without Paywalls', description: 'Accelerate smallholder feed balancing across developing tropics by pooling spectra.' },
      { label: 'Use Oral Stomach-Tube pH Meters Gently Instead of Invasive Rumen Cannulas', description: 'Reserve surgical fistulation solely for narrow accredited foundational lab checks.' },
      { label: 'Present Rumen Fermentation Science in Respectful Visual Local Language', description: 'Empower farmers to feed their cattle’s beneficial rumen microbes rather than blind guessing.' },
      { label: 'Ensure Warm-Climate Water Access Matches Exercise & Grazing Walking Needs', description: 'Provide cool shaded water troughs along grazing lanes so motility stays brisk.' },
    ],
  },
  detoxification_marine_algae_molasses_yeast_blueprint: {
    hypothesisLabel: 'Enzymatic Detoxification of Rubber Seed & Kapok Cake Anti-Nutritional Factors, Fermented Enzyme-Rich Liquid Supplements, Multi-Nutrient Molasses-Yeast Rumen Blocks, Rumen Mycotoxin Biotransformation, Marine Macroalgae & Seagrass By-Product Digestibility, Microbial Crude Protein Amino Acid Profiles, Rumen-Synthesized B-Vitamin Bioavailability & Master Tropical Ruminant Digestive Physiology Blueprint Hypothesis',
    sampleALabel: 'Enzymatic Rubber/Kapok Detox / Molasses-Yeast Rumen Blocks / Mycotoxin Rumen Biotransformation / Coastal Macroalgae Feed / Master Rumen Blueprint',
    sampleBLabel: 'Anti-Nutrient Cyanide/Gossypol Cut -91%, Mycotoxin Degradation 84%, Dry-Season Microbial Protein +34% & 100% Blueprint Complete',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Toxins / J. Appl. Phycol.' },
      { key: 'feed', label: 'Byproduct / Detox / Yeast Input', type: 'text', placeholder: 'Rubber seed / Kapok / Molasses-yeast / Seaweed' },
      { key: 'toxin', label: 'Detox / Bioavailability Target', type: 'text', placeholder: 'HCN / Gossypol / Aflatoxin / B-vitamins' },
      { key: 'gain', label: 'Detox & MCP Δ', type: 'text', placeholder: 'Toxin -91%, Afla -84%, MCP +34%' },
      { key: 'gap', label: 'Byproduct Risk', type: 'text', placeholder: 'Cyanogenic glycosides & iodine excess' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Rubber/Kapok Detox, Mycotoxin Clearance, Seaweed Byproducts & Yeast Blocks)',
      title: 'Byproduct / Assay ID, Trials or Rations (#), Antinutrient/Toxin Cut %, MCP Gain +% & Track',
      addLabel: 'Add Detox & Rumen Bioavailability Protocol',
      columns: [
        { key: 'dxId', label: 'Byproduct / Assay ID', type: 'text', placeholder: 'DTX-01', mono: true },
        { key: 'trlN', label: 'Cattle / Fermenter Batches Tested (#)', type: 'number', placeholder: '72', min: '6' },
        { key: 'toxCut', label: 'Cyanide, Gossypol or Mycotoxin Reduction %', type: 'number', placeholder: '89', step: '2', min: '10', max: '100' },
        { key: 'mcpUp', label: 'Microbial Protein & B-Vitamin Yield (+%)', type: 'number', placeholder: '34', step: '2', min: '0' },
        { key: 'kind', label: 'Detox & Rumen Value-Add Pathway', type: 'select', options: ['Enzymatic Detox of Rubber Seed & Kapok Cake', 'Molasses-Yeast Blocks & Fermented Liquid Feeds', 'Healthy Rumen Mycotoxin & B-Vitamin Biology', 'Marine Macroalgae Byproducts & Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Aflatoxin Carryover Drop, Safe Meal Inclusion % & Protein Cost Saving)',
      title: 'Raw Cake Toxin Risk, Detoxed Residual Risk, Safe Concentrate Replacement % & Soy Saving %',
      addLabel: 'Add Toxin Clearance & Byproduct Metric',
      columns: [
        { key: 'txId', label: 'Seed Meal / Algae', type: 'text', placeholder: 'ML-01', mono: true },
        { key: 'baseVal', label: 'Raw Untreated Byproduct Antinutrient/Toxin Score', type: 'number', placeholder: '78', step: '2', min: '5' },
        { key: 'endVal', label: 'Enzymatic-Fermented Residual Score', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'incPct', label: 'Safe Ration Concentrate Replacement Share %', type: 'number', placeholder: '30', step: '2', min: '5', max: '60' },
        { key: 'soyCut', label: 'Imported Soybean Meal Import Cut %', type: 'number', placeholder: '46', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'trlN', label: 'Byproduct Detox & Algae Trials Evaluated', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Anti-Nutritional & Mycotoxin Hazard Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'mcpUp', label: 'Mean Microbial Protein & B-Vitamin Gain', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'soyCut', label: 'Mean Imported Soybean Meal Substitution', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rubber, Kapok & Coastal Seaweed Cooperatives', roleResponsibility: 'Pre-detoxifying seed cakes & washing marine byproducts cleanly for safe cattle protein', coordinationCadence: 'Monthly' },
      { organization: 'Veterinary Toxicology & Rumen Health Labs', roleResponsibility: 'Auditing residual HCN, gossypol, & aflatoxin M1 zero-carryover into village milk', coordinationCadence: 'Monthly' },
      { organization: 'Fermented Liquid Feed & Yeast Block Kitchens', roleResponsibility: 'Producing affordable molasses-urea-yeast blocks for dry-season rumen activation', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Zero Aflatoxin M1 Carryover into Dairy Milk Above Codex Limits', description: 'Reject moldy cakes before feeding and bolster healthy rumen microbial biotransformation.' },
      { label: 'Verify Complete Hydrocyanic Acid & Cyclopropenoid Clearance in Seed Cakes', description: 'Require batch rapid color-strip tests before distributing rubber/kapok meals to farmers.' },
      { label: 'Balance Coastal Seaweed Iodine & Salt Levels Strictly Inside Safe Caps', description: 'Rinse storm-cast algae cleanly to avoid subclinical iodine excess or sodium scour.' },
      { label: 'Unlock Local Byproduct Proteins to Replace Deforesting Imported Soy', description: 'Build regional circular protein self-reliance cleanly out of existing estate waste.' },
    ],
  },
};

export const buildCluster83Config = (spec: Cluster83ConfigSpec): ProjectInstrumentConfig => {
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
};
