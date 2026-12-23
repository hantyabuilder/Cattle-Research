import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster29Archetype =
  | 'biomat_fiber_construction'
  | 'biopolymer_fuel_chemical'
  | 'water_soil_agroinputs'
  | 'biomedical_collagen_nutra'
  | 'artisan_hub_manuals';

export interface Cluster29ConfigSpec {
  slug: string;
  archetype: Cluster29Archetype;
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

const ARCHETYPES: Record<Cluster29Archetype, Tpl> = {
  biomat_fiber_construction: {
    hypothesisLabel: 'Fiber, Brick, Insulation, Asphalt & Concrete Biomaterial Hypothesis',
    sampleALabel: 'Paper / Bio-Brick / Pot / Hair Panel / Biochar Concrete / Bio-Asphalt',
    sampleBLabel: 'Strength MPa/NRC, Thermal λ/Room -°C, Petrochemical Cut % & Cost',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Constr. Build. Mater.' },
      { key: 'mat', label: 'Biomaterial', type: 'text', placeholder: 'Brick / Paper / Felt / Mix' },
      { key: 'ratio', label: 'Fiber Blend %', type: 'text', placeholder: '5–40% dung/hair' },
      { key: 'perf', label: 'Strength & CO2', type: 'text', placeholder: '5.6 MPa, -64% CO2' },
      { key: 'gap', label: 'Durability Gap', type: 'text', placeholder: 'Rain / mold / fire' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Formulations)',
      title: 'Batches Tested, Biomass Share %, Unit Cost $ & Product Log',
      addLabel: 'Add Material Batch',
      columns: [
        { key: 'btId', label: 'Batch / Mix', type: 'text', placeholder: 'MAT-01', mono: true },
        { key: 'smpN', label: 'Specimens (n)', type: 'number', placeholder: '18', min: '0' },
        { key: 'bioPct', label: 'By-Prod. (%)', type: 'number', placeholder: '30', step: '1', min: '0', max: '100' },
        { key: 'costUsd', label: 'Cost ($/u or m²)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'kind', label: 'Product', type: 'select', options: ['Paper / Tray / Pot', 'Bio-Brick / Board', 'Hair Panel / Twine', 'Concrete / Asphalt'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Mechanical & LCA)',
      title: 'Virgin/CO2 Cut, Standards Pass % & Strength/Thermal Index',
      addLabel: 'Add Lab Test',
      columns: [
        { key: 'tsId', label: 'Test / Blend', type: 'text', placeholder: 'MIX-B', mono: true },
        { key: 'baseVal', label: 'Ref CO2 / Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Bio-Mix CO2 / Cost', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'passPct', label: 'Std. Pass (%)', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'strVal', label: 'MPa / NRC / kPa', type: 'number', placeholder: '5.6', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Specimens Tested', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bioPct', label: 'Mean By-Prod. Share', unit: '%', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'CO2 / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'passPct', label: 'Mean Std. Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Materials & Civil Testing Labs', roleResponsibility: 'Compressive strength, fire/termite tests, and moisture cycles', coordinationCadence: 'Monthly' },
      { organization: 'Village Workshop Builders', roleResponsibility: 'Block presses, fiber pulpers, and sun-drying rack ergonomics', coordinationCadence: 'Monthly' },
      { organization: 'Green Housing Buyers', roleResponsibility: 'Building-code acceptance and low-carbon procurement specs', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Indoor Air & Mold Safety', description: 'Washed dried fibers verified free of odor, spores, and ammonia.' },
      { label: 'No Toxic Glues Added', description: 'Lime, clay, latex, or boron preferred over formaldehyde resins.' },
      { label: 'Honest Fire & Rain Ratings', description: 'Rural homes never use untested flammable insulation panels.' },
      { label: 'Circular End-of-Life', description: 'Plant pots, mulch, and twine compost harmlessly back into soil.' },
    ],
  },
  biopolymer_fuel_chemical: {
    hypothesisLabel: 'Bio-Plastics, SAF, H2, Methanol, Casein & Surfactant Hypothesis',
    sampleALabel: 'PHA / Tallow SAF / Keratin / H2 / Methanol / Casein / Bio-Lube / Whey',
    sampleBLabel: 'Conversion Yield %, Purity %, GHG Cut % & $/kg Parity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Green Chem. / Biores.' },
      { key: 'chem', label: 'Target Output', type: 'text', placeholder: 'PHA / SAF / H2 / Casein' },
      { key: 'feed', label: 'Feedstock', type: 'text', placeholder: 'VFA / Tallow / Whey' },
      { key: 'yld', label: 'Yield & Parity', type: 'text', placeholder: '48% CDW, -72% GHG' },
      { key: 'gap', label: 'Hurdle', type: 'text', placeholder: 'Solvent / scale capex' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Process Runs)',
      title: 'Feedstock kg/d, Reactor Yield %, Unit Cost $/kg & Track Log',
      addLabel: 'Add Reactor Run',
      columns: [
        { key: 'rnId', label: 'Run / Skid', type: 'text', placeholder: 'CHM-01', mono: true },
        { key: 'kgDay', label: 'Feed (kg/d)', type: 'number', placeholder: '250', min: '0' },
        { key: 'yldPct', label: 'Yield (%)', type: 'number', placeholder: '46', step: '0.5', min: '0', max: '100' },
        { key: 'costKg', label: 'Cost ($/kg or L)', type: 'number', placeholder: '2.8', step: '0.1', min: '0' },
        { key: 'kind', label: 'Pathway', type: 'select', options: ['PHA / Keratin / Casein', 'SAF / MeOH / Bio-Lube', 'H2 / Ethanol / Lactic', 'MCC / Surfactant'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (LCA & Performance)',
      title: 'Petro/GHG/BOD Cut, Biodegradability % & Margin %',
      addLabel: 'Add Assay Result',
      columns: [
        { key: 'asId', label: 'Batch / Wave', type: 'text', placeholder: 'B03', mono: true },
        { key: 'baseVal', label: 'Fossil GHG/BOD', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Bio-Output GHG', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'degPct', label: 'Biodeg. / Pure %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'mgnPct', label: 'Margin (%)', type: 'number', placeholder: '21', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'kgDay', label: 'Feed Processed', unit: ' kg/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'yldPct', label: 'Mean Yield', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'GHG / BOD Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'degPct', label: 'Mean Biodeg. / Pure', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biochemical Process Labs', roleResponsibility: 'Reactor optimization, green-solvent recovery, and ASTM testing', coordinationCadence: 'Monthly' },
      { organization: 'Dairy & Abattoir Suppliers', roleResponsibility: 'Uncontaminated tallow, whey permeate, and horn stream segregation', coordinationCadence: 'Monthly' },
      { organization: 'Industrial Off-Takers', roleResponsibility: 'Spec sheets for paint, fuel, polymer, and lubricant purchasers', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Green Solvent Extraction', description: 'Non-toxic extraction replaces chlorinated petrochemical solvents.' },
      { label: 'Food-First Milk Priority', description: 'Casein/whey products tap strictly surplus/rejected streams.' },
      { label: 'Zero Greenwashing Energy Balance', description: 'Full heating and electricity inputs scored inside GHG LCA.' },
      { label: 'Clear Biodegradation Window', description: 'Mulch/films tested in open soil, not just hot industrial kilns.' },
    ],
  },
  water_soil_agroinputs: {
    hypothesisLabel: 'Water Filtration, Biosorption, Struvite & Soil Bio-Input Hypothesis',
    sampleALabel: 'Activated Carbon / Bone Char / Struvite / Urine Spray / Digestate / Lime',
    sampleBLabel: 'Contaminant/F/Metal Cut %, BET m²/g, Recovery % & $/m³ Cost',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Water Res. / Sci. Tot.' },
      { key: 'media', label: 'Filter / Input', type: 'text', placeholder: 'Bone Char / Struvite / Tea' },
      { key: 'target', label: 'Target', type: 'text', placeholder: 'F- / Pb / P / Pests' },
      { key: 'perf', label: 'Removal / Gain', type: 'text', placeholder: 'F <1.5 mg/L, 84% P' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Regen / acceptance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Filters & Batches)',
      title: 'Column/Plot Runs, Media Dose, Unit Cost $ & Target Log',
      addLabel: 'Add Filter / Input',
      columns: [
        { key: 'inId', label: 'Batch / Column', type: 'text', placeholder: 'FLT-01', mono: true },
        { key: 'runN', label: 'Tests / Plots', type: 'number', placeholder: '14', min: '0' },
        { key: 'doseV', label: 'Dose (g/L or t/ha)', type: 'number', placeholder: '5', step: '0.5', min: '0' },
        { key: 'costUsd', label: 'Cost ($/kg or m³)', type: 'number', placeholder: '0.8', step: '0.1', min: '0' },
        { key: 'kind', label: 'Application', type: 'select', options: ['Water Char / Biosorp.', 'Struvite / Urea / Lime', 'Urine / Whey / Humic', 'Peat / Mushroom / Fish'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cleanup & Agronomy)',
      title: 'Fluoride/Metal/Pest/Peat Cut, Safe Pass % & Yield Gain %',
      addLabel: 'Add Assay Result',
      columns: [
        { key: 'rsId', label: 'Test / Site', type: 'text', placeholder: 'W02', mono: true },
        { key: 'baseVal', label: 'Raw Contaminant/Cost', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Treated Level/Cost', type: 'number', placeholder: '16', step: '0.5', min: '0' },
        { key: 'safPct', label: 'WHO / EC Safe %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'yldPct', label: 'Yield / Resp. + %', type: 'number', placeholder: '24', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'runN', label: 'Tests / Plots', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Unit Cost', unit: ' $', digits: 2 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Contam. / Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Mean Safe Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Environmental Chem. Labs', roleResponsibility: 'WHO fluoride, heavy-metal leach, and DO/ammonia pond safety checks', coordinationCadence: 'Monthly' },
      { organization: 'Village Water Committees', roleResponsibility: 'Filter cartridge swaps, disinfection backups, and cultural consent', coordinationCadence: 'Monthly' },
      { organization: 'Horticulture & Fish Farmers', roleResponsibility: 'Digestate salt testing, peat swaps, and organic pond fertilizing', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Cultural Consent on Bone Char', description: 'Communities approve raw-material sourcing transparently pre-build.' },
      { label: 'Safe Spent-Sorbent Disposal', description: 'Metal-loaded biomass locked safely out of crops and waterways.' },
      { label: 'Pathogen-Killed Manure Inputs', description: 'Urine/dung teas heated or fermented strictly before leaf/pond use.' },
      { label: 'WHO Drinking-Water Gate', description: 'Defluoridation filters paired with UV/chlorine protecting zero pathogens.' },
    ],
  },
  biomedical_collagen_nutra: {
    hypothesisLabel: 'Collagen, Bile Acid, Rennet, Plasma & Colostrum Recovery Hypothesis',
    sampleALabel: 'Hide Collagen / Surgical Suture / Bile Acid / Plasma / Rennet / Lactoferrin',
    sampleBLabel: 'Purity/Bloom/IMCU, Yield %, ISO/Halal Pass % & Value $/kg',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Biol. Macromol.' },
      { key: 'comp', label: 'Bio-Extract', type: 'text', placeholder: 'Collagen / Bile / IgG' },
      { key: 'grade', label: 'Target Grade', type: 'text', placeholder: 'Medical / Food / Aqua' },
      { key: 'perf', label: 'Purity & Value', type: 'text', placeholder: '94% pure, $48/kg' },
      { key: 'gap', label: 'QC Hurdle', type: 'text', placeholder: 'Cold-chain / ISO' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Batches & Purity)',
      title: 'Batches Extracted, Yield %, Purity % & Value $/kg Log',
      addLabel: 'Add Extract Batch',
      columns: [
        { key: 'exId', label: 'Batch / Lab', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'btN', label: 'Batches (n)', type: 'number', placeholder: '10', min: '0' },
        { key: 'yldPct', label: 'Yield (%)', type: 'number', placeholder: '18', step: '0.5', min: '0', max: '100' },
        { key: 'valKg', label: 'Value ($/kg)', type: 'number', placeholder: '45', step: '1', min: '0' },
        { key: 'kind', label: 'Stream', type: 'select', options: ['Collagen / Suture', 'Bile / Rennet', 'Blood Plasma Binder', 'Colostrum Lactoferrin'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Safety & Margin)',
      title: 'Waste/Import Cut, ISO/Halal Pass % & $/hd Carcass Lift',
      addLabel: 'Add QC Check',
      columns: [
        { key: 'qcId', label: 'QC Lot', type: 'text', placeholder: 'LOT-04', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Imp', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Valorized Loss/Imp', type: 'number', placeholder: '22', step: '0.5', min: '0' },
        { key: 'isoPct', label: 'ISO / Halal Pass %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'hdAdd', label: 'Added ($/hd)', type: 'number', placeholder: '26', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'btN', label: 'Batches Extracted', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'valKg', label: 'Mean Value $/kg', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / Import Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'isoPct', label: 'Mean ISO / Halal', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Biomedical & Pharma Partners', roleResponsibility: 'ISO-10993 safety assays, endotoxin removal, and sterile packaging', coordinationCadence: 'Quarterly' },
      { organization: 'Halal & Veterinary Authorities', roleResponsibility: 'BSE-free traceability, clean collection rooms, and halal sign-off', coordinationCadence: 'Quarterly' },
      { organization: 'Local Dairy & Abattoir Staff', roleResponsibility: 'Calf-first colostrum rules and cold-held bile/blood handling', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Calf-First Colostrum Mandate', description: 'Zero colostrum sold until newborn calves drink full 4 L protection.' },
      { label: 'Strict BSE & Sterility Gates', description: 'Medical extracts traced cleanly from verified healthy herds.' },
      { label: 'Halal Chain-of-Custody', description: 'Separate audited lines uphold religious dietary integrity fully.' },
      { label: 'Shared Value With Farmers', description: 'High-margin extracts pass fair bonus shares back to producers.' },
    ],
  },
  artisan_hub_manuals: {
    hypothesisLabel: 'Leather, Soap, Craft, Central Bio-Refinery & Open-SOP Hypothesis',
    sampleALabel: 'Veg-Tan Leather / Soap / Pet Chew / Horn Craft / Shared Hub / Manuals',
    sampleBLabel: 'Chrome/Waste Cut %, Diversion %, $/hd Added & IRR/Payback',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod.' },
      { key: 'hub', label: 'Enterprise / Hub', type: 'text', placeholder: 'Leather / Soap / Refinery' },
      { key: 'scale', label: 'Scale', type: 'text', placeholder: '5–100 hd/day' },
      { key: 'gain', label: 'Value & Cut', type: 'text', placeholder: '+$38/hd, 98% divert' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Aggregation / QC' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Micro-Enterprises)',
      title: 'Hubs/Workshops, Head/Day Pooled, Capex $k & Product Log',
      addLabel: 'Add Hub / Craft',
      columns: [
        { key: 'hbId', label: 'Hub / Guild', type: 'text', placeholder: 'REF-01', mono: true },
        { key: 'hdDay', label: 'Head / Day', type: 'number', placeholder: '30', min: '0' },
        { key: 'capK', label: 'Capex ($k)', type: 'number', placeholder: '65', min: '0' },
        { key: 'divPct', label: 'Diversion (%)', type: 'number', placeholder: '96', step: '1', min: '0', max: '100' },
        { key: 'track', label: 'Enterprise', type: 'select', options: ['Veg-Tan / Craft / Glaze', 'Soap / Pet Chew', 'Shared Hub / MFC', 'Open SOP / 100% BP'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Livelihoods & Returns)',
      title: 'Toxic/Waste Cut, Origin/Safety % & Added $/hd or IRR %',
      addLabel: 'Add Economic Row',
      columns: [
        { key: 'ecId', label: 'Quarter / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Waste/Tox', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Zero-Waste Val', type: 'number', placeholder: '12', step: '0.5', min: '0' },
        { key: 'safPct', label: 'Safety / Origin %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'irrPct', label: 'IRR (%) / +$/hd', type: 'number', placeholder: '22', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdDay', label: 'Total Head / Day', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'divPct', label: 'Mean Diversion', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / Tox Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'irrPct', label: 'Mean IRR / +$/hd', unit: '', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women & Youth Craft Guilds', roleResponsibility: 'Soap, bone-glaze, horn-comb, and leather workshop production', coordinationCadence: 'Monthly' },
      { organization: 'Municipal Abattoir Boards', roleResponsibility: 'Clean stream separation, effluent compliance, and shared pad leases', coordinationCadence: 'Quarterly' },
      { organization: 'Export & Fair-Trade Buyers', roleResponsibility: 'Verified by-product origin stamps and stable artisan price floors', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Chromium-VI Tanning', description: 'Mangrove/acacia bark replaces toxic heavy-metal tannery discharges.' },
      { label: '100% By-Product Provenance', description: 'Horn and bone crafts strictly source ethical food-chain residues.' },
      { label: 'Safe Small-Scale Workshop PPE', description: 'Open manuals highlight gloves, fume hoods, and heat-burn guards.' },
      { label: 'Royalty-Free Village Blueprints', description: 'Micro-factory SOPs remain open-access empowering rural youth.' },
    ],
  },
};

export function buildCluster29Config(spec: Cluster29ConfigSpec): ProjectInstrumentConfig {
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
