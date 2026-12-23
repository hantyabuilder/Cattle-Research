import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster37Archetype =
  | 'grazing_polyculture_yield'
  | 'forage_trees_silvopasture'
  | 'soil_water_conservation'
  | 'seed_preservation_pests'
  | 'tools_ecology_manual';

export interface Cluster37ConfigSpec {
  slug: string;
  archetype: Cluster37Archetype;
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

const ARCHETYPES: Record<Cluster37Archetype, Tpl> = {
  grazing_polyculture_yield: {
    hypothesisLabel: 'Mob Grazing, Polyculture, Cutting Interval, Quality & Diet Hypothesis',
    sampleALabel: 'Mob / Polyculture / Cover Mix / Napier Cut / Maturation / Agroforest / Frost / C4–C3',
    sampleBLabel: 'DM Yield t/ha/yr, Crude Protein %, Digestibility % & Urea Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Grass Forage Sci.' },
      { key: 'species', label: 'Forage / System', type: 'text', placeholder: 'Brachiaria + Centro.' },
      { key: 'regime', label: 'Cut / Rest', type: 'text', placeholder: '45 d / 15 cm' },
      { key: 'yield', label: 'DM & CP', type: 'text', placeholder: '18 t/ha, 14% CP' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dry slump' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Plots & Swards)',
      title: 'Paddocks, Area (ha), Rest/Cut Days & Forage Mix Log',
      addLabel: 'Add Pasture Plot',
      columns: [
        { key: 'plId', label: 'Plot / Sward', type: 'text', placeholder: 'PAS-01', mono: true },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '4.5', step: '0.5', min: '0.1' },
        { key: 'restD', label: 'Rest / Cut (d)', type: 'number', placeholder: '42', min: '7' },
        { key: 'legPct', label: 'Legume Share %', type: 'number', placeholder: '30', min: '0', max: '100' },
        { key: 'kind', label: 'System', type: 'select', options: ['Mob / Holistic Grazing', 'Grass-Legume / Cover Mix', 'Napier / Cut-and-Carry', 'Frost / C4–C3 / Orchard'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Yield & Nutrition)',
      title: 'Baseline vs. Improved DM, Crude Protein % & Urea Cut',
      addLabel: 'Add Harvest Log',
      columns: [
        { key: 'hvId', label: 'Season / Yr', type: 'text', placeholder: 'DRY-26', mono: true },
        { key: 'baseDm', label: 'Control DM (t/ha)', type: 'number', placeholder: '10.5', step: '0.5', min: '0' },
        { key: 'newDm', label: 'Trial DM (t/ha)', type: 'number', placeholder: '16.8', step: '0.5', min: '0' },
        { key: 'cpPct', label: 'Crude Protein %', type: 'number', placeholder: '14.5', step: '0.5', min: '0', max: '35' },
        { key: 'ivdPct', label: 'IVDMD / Util. %', type: 'number', placeholder: '66', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Total Plot Area', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'cpPct', label: 'Mean Crude Protein', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseDm', nextKey: 'newDm', label: 'DM Yield Δ' },
      { kind: 'avg', source: 'downstream', key: 'ivdPct', label: 'Mean Digestibility', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Pasture Agronomists', roleResponsibility: 'Plate-meter DM cuts, botanical transects, and CP/NDF lab assays', coordinationCadence: 'Monthly' },
      { organization: 'Smallholder Grazing Co-Ops', roleResponsibility: 'Paddock fencing, cut-height compliance, and dry-season fodder logs', coordinationCadence: 'Weekly' },
      { organization: 'Dairy/Beef Nutritionists', roleResponsibility: 'Balancing grass-legume rations to replace imported protein meals', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Synthetic Herbicide Drift', description: 'Targeted grazing and dense mixes protect bees and farm streams.' },
      { label: 'No Overgrazing Below Residual Floor', description: 'Paddock exits respect stubble floors safeguarding root reserves.' },
      { label: 'Farmer-Accessible Species Choice', description: 'Selected grasses persist reliably without fragile imported inputs.' },
      { label: 'Balanced Animal Welfare', description: 'Shade, clean water, and adequate bite intake stay guaranteed daily.' },
    ],
  },
  forage_trees_silvopasture: {
    hypothesisLabel: 'Indigofera, Timber Alleys, Windbreaks, Tannin Browse, Shade & Living Fence Hypothesis',
    sampleALabel: 'Indigofera / Teak Alley / Windbreak / Tannin Shrub / Canopy Shade / Pigeon Pea / Living Fence',
    sampleBLabel: 'Leaf DM t/ha, Crude Protein %, FEC Parasite Cut % & Wind/Shade Benefit',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agroforest. Syst.' },
      { key: 'tree', label: 'Tree / Shrub', type: 'text', placeholder: 'Indigofera / Calliandra' },
      { key: 'spacing', label: 'Row / Shade %', type: 'text', placeholder: '4 m / 35% PAR' },
      { key: 'gain', label: 'Yield & CP', type: 'text', placeholder: '24% CP, -52% FEC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Browse loss' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Alleys & Hedges)',
      title: 'Tree Density, Canopy Shade %, Hedge Length & Species Log',
      addLabel: 'Add Tree Block',
      columns: [
        { key: 'tbId', label: 'Block / Fence', type: 'text', placeholder: 'AGF-01', mono: true },
        { key: 'stN', label: 'Trees / km (#)', type: 'number', placeholder: '600', min: '1' },
        { key: 'shdPct', label: 'Shade / PAR %', type: 'number', placeholder: '35', min: '0', max: '100' },
        { key: 'yrAge', label: 'Age (yrs)', type: 'number', placeholder: '3', step: '0.5', min: '0.5' },
        { key: 'kind', label: 'Role', type: 'select', options: ['Indigofera / Pigeon Pea', 'Timber / Plantation Shade', 'Tannin Browse Shrub', 'Windbreak / Living Fence'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Protein & Ecology)',
      title: 'Soy/Worm/Wind Cut, Leaf DM t/ha & Tree Survival %',
      addLabel: 'Add Coppice Log',
      columns: [
        { key: 'cpId', label: 'Cut / Yr', type: 'text', placeholder: 'CUT-04', mono: true },
        { key: 'baseVal', label: 'Baseline Cost/FEC', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Browse Cost/FEC', type: 'number', placeholder: '46', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Coppice Surv. %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'cpVal', label: 'Leaf CP %', type: 'number', placeholder: '24', step: '0.5', min: '0', max: '40' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'stN', label: 'Trees / Stems Planted', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'cpVal', label: 'Mean Leaf CP', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cost / Parasite Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agroforestry Extensionists', roleResponsibility: 'Tree spacing, grafting vigor, and anti-bark-stripping fencing guidance', coordinationCadence: 'Quarterly' },
      { organization: 'Village Tree Nurseries', roleResponsibility: 'Propagating adapted Indigofera, Moringa, Gliricidia, and timber stock', coordinationCadence: 'Seasonal' },
      { organization: 'Veterinary Parasitologists', roleResponsibility: 'Tracking FEC egg reductions safely alongside tannin shrub diets', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Non-Invasive Tree Selection', description: 'Prefer native or sterile non-spreading lines protecting wild parks.' },
      { label: 'Balanced Tannin Dosing', description: 'Cap browse share safely preventing excess tannin appetite drops.' },
      { label: 'Human Food Synergy First', description: 'Dual-purpose pigeon pea and Moringa nourish families alongside herds.' },
      { label: 'No Old-Growth Clearing', description: 'Timber alleys restore bare land — never swap natural forests.' },
    ],
  },
  soil_water_conservation: {
    hypothesisLabel: 'P Cycling, Biochar, Halophytes, Vetiver, Compaction, Bunds, Swales & SOC Hypothesis',
    sampleALabel: 'Rock P / Biochar / Saline / AMF / Vetiver / Daikon / Bunds / Swales / Earthworm / SOC',
    sampleBLabel: 'SOC +t/ha, Erosion/Penetration Cut %, Water Retention +% & P/N Availability',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Soil Till. Res.' },
      { key: 'prac', label: 'Soil Practice', type: 'text', placeholder: 'Biochar / Vetiver / Bund' },
      { key: 'soil', label: 'Texture / pH', type: 'text', placeholder: 'Clay pH 4.8 / Saline' },
      { key: 'gain', label: 'Soil Delta', type: 'text', placeholder: '+1.2 t SOC, -78% silt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Labor / slope' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Amendments & Earthworks)',
      title: 'Treated Area (ha), Rate/Slope, Input Type & Site Log',
      addLabel: 'Add Soil Block',
      columns: [
        { key: 'sbId', label: 'Block / Slope', type: 'text', placeholder: 'SOL-01', mono: true },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '6', step: '0.5', min: '0.1' },
        { key: 'rateVal', label: 'Rate (t/ha) or °', type: 'number', placeholder: '5', step: '0.5', min: '0' },
        { key: 'phVal', label: 'pH / EC', type: 'number', placeholder: '5.1', step: '0.1', min: '3' },
        { key: 'kind', label: 'Intervention', type: 'select', options: ['Rock P / AMF / N-Fix', 'Biochar / Compost Tea', 'Vetiver / Swale / Bund', 'Halophyte / Daikon / SOC'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Soil Health Gains)',
      title: 'Erosion/Compaction/Runoff Cut, SOC +t/ha & Infiltration ×',
      addLabel: 'Add Core Assay',
      columns: [
        { key: 'caId', label: 'Year / Wave', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/kPa', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Restored Loss/kPa', type: 'number', placeholder: '28', step: '0.5', min: '0' },
        { key: 'socVal', label: 'SOC (t/ha)', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'infVal', label: 'Infil. (mm/hr)', type: 'number', placeholder: '48', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Area Restored', unit: ' ha', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'socVal', label: 'Mean SOC Stock', unit: ' t/ha', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Loss / Stress Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'infVal', label: 'Mean Infiltration', unit: ' mm/h', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Soil Physics & Carbon Labs', roleResponsibility: 'Stratified SOC cores, bulk density, available P, and earthworm counts', coordinationCadence: 'Annual' },
      { organization: 'Watershed Village Crews', roleResponsibility: 'Digging contour bunds, planting vetiver strips, and maintaining swales', coordinationCadence: 'Seasonal' },
      { organization: 'Agricultural Extension Agents', roleResponsibility: 'A-frame slope layout, biochar charging, and compost tea demos', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Honest Texture-Specific SOC', description: 'Report sandy vs. clay carbon ceilings without inflating credit claims.' },
      { label: 'Downstream Stream Protection', description: 'Vetiver hedges keep manure silt strictly out of village drinking wells.' },
      { label: 'Labor-Light Earthworks', description: 'Prefer biological daikon drilling and grazing over heavy diesel plowing.' },
      { label: 'Open Soil Lab Sharing', description: 'Return core test results clearly to farmers within 14 days.' },
    ],
  },
  seed_preservation_pests: {
    hypothesisLabel: 'Seed Dormancy, Overseeding, Drone Seeding, Haylage, Silage, IPM & Germplasm Hypothesis',
    sampleALabel: 'Dormancy / Overseed / Drone / Haylage / Seed Co-Op / Silage / IPM / Germplasm',
    sampleBLabel: 'Germination %, Spoilage/Pest Cut %, pH Target & Establishment %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Seed Sci. / Crop Prot.' },
      { key: 'method', label: 'Protocol', type: 'text', placeholder: 'Smoke-H2O / Haylage / IPM' },
      { key: 'species', label: 'Cultivar / Pest', type: 'text', placeholder: 'Brachiaria / Spittlebug' },
      { key: 'gain', label: 'Outcome', type: 'text', placeholder: '78% germ, <6% spoil' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Rain / shelf' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Seed Lots & Silos)',
      title: 'Batches/Plots, Volume (kg/t), Cost $/ha & Protocol Log',
      addLabel: 'Add Lot / Trial',
      columns: [
        { key: 'ltId', label: 'Batch / Site', type: 'text', placeholder: 'SD-01', mono: true },
        { key: 'qtyN', label: 'Mass (kg / bales)', type: 'number', placeholder: '120', min: '1' },
        { key: 'costUsd', label: 'Cost ($/ha or t)', type: 'number', placeholder: '28', step: '1', min: '0' },
        { key: 'grpPct', label: 'Women Share %', type: 'number', placeholder: '65', min: '0', max: '100' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Seed Dormancy / Germplasm', 'Overseed / Drone / Women Co-Op', 'Haylage / Additive-Free Silage', 'Agro-Eco Pest IPM'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Survival & Spoilage)',
      title: 'Spoilage/Pest Cut, Germ./Estab. % & Silage pH / Cost',
      addLabel: 'Add Quality Assay',
      columns: [
        { key: 'qaId', label: 'Lot / Yr', type: 'text', placeholder: 'LOT-26', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/Pest', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Protocol Loss/Pest', type: 'number', placeholder: '20', step: '0.5', min: '0' },
        { key: 'grmPct', label: 'Germ. / Pass %', type: 'number', placeholder: '79', step: '0.5', min: '0', max: '100' },
        { key: 'phVal', label: 'pH / Moist %', type: 'number', placeholder: '4.1', step: '0.1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'qtyN', label: 'Total Seed / Bales', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean $/ha or t', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Spoil / Pest Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'grmPct', label: 'Mean Germ. / Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women Forage Seed Collectives', roleResponsibility: 'Cleaning, purity testing, sealing, and marketing certified seed packs', coordinationCadence: 'Seasonal' },
      { organization: 'Biocontrol & Seed Labs', roleResponsibility: 'Dormancy priming, Metarhizium IPM cultures, and SNP germplasm vaults', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Dairy Co-Ops', roleResponsibility: 'Shared round-baler use, additive-free pit sealing, and pH spot checks', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Chemical-Free Pest & Silage Rules', description: 'Favor biocontrol fungi and natural lactic fermentation over harsh toxins.' },
      { label: 'Fair Germplasm Benefit Sharing', description: 'Document wild native forage rights keeping open farmer seed sovereignty.' },
      { label: 'Plastic Wrap Recovery Plan', description: 'Collect used baleage film for recycling rather than open burning.' },
      { label: 'Safe Women Seed Revenue', description: 'Pay seed-group members transparently into individual accounts.' },
    ],
  },
  tools_ecology_manual: {
    hypothesisLabel: 'Probes, Chaff/Bale Tools, Burn vs. Mulch, Pollinators, Grazing App & Manual Hypothesis',
    sampleALabel: 'Burn vs. Mulch / Probe / Chaff Press / Pollinators / Wedge App / Irrig. vs. Rain / Manual',
    sampleBLabel: 'Water/PM2.5/Waste Cut %, Biodiversity Lift, Tool Cost $ & Utilization %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Eng. / Comput. Ag.' },
      { key: 'tool', label: 'Tool / Trade-Off', type: 'text', placeholder: 'Probe / Wedge / Mulch' },
      { key: 'scale', label: 'Farms / Plots', type: 'text', placeholder: '20–300 farms' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '-42% H2O, +26% util.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Maint. / power' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Tools & Ecological Plots)',
      title: 'Units/Farms, Cost $/unit, Adoption % & Track Log',
      addLabel: 'Add Tool / Plot',
      columns: [
        { key: 'tlId', label: 'Unit / Site', type: 'text', placeholder: 'TL-01', mono: true },
        { key: 'untN', label: 'Farms / Units', type: 'number', placeholder: '40', min: '1' },
        { key: 'costUsd', label: 'Cost ($/unit)', type: 'number', placeholder: '65', step: '1', min: '0' },
        { key: 'adpPct', label: 'Adoption %', type: 'number', placeholder: '86', min: '0', max: '100' },
        { key: 'kind', label: 'Module', type: 'select', options: ['Moisture Probe / Wedge App', 'Chaff / Bale Compactor', 'Pollinators / Mulch vs. Burn', 'Irrig. Audit / Master Manual'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Efficiency & Nature)',
      title: 'Water/Smoke/Waste Cut, Util. / Biodiv. % & Fuel Savings',
      addLabel: 'Add Season Audit',
      columns: [
        { key: 'saId', label: 'Season / Yr', type: 'text', placeholder: 'Y2026', mono: true },
        { key: 'baseVal', label: 'Baseline Loss/H2O', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Managed Loss/H2O', type: 'number', placeholder: '58', step: '0.5', min: '0' },
        { key: 'utlPct', label: 'Pasture Util. %', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'bioIdx', label: 'Bee / Spp Richness', type: 'number', placeholder: '18', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'untN', label: 'Farms / Units', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'costUsd', label: 'Mean Cost $/unit', unit: ' $', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'H2O / Smoke Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'utlPct', label: 'Mean Utilization', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Source Hardware & App Builders', roleResponsibility: 'Low-cost probes, grazing-wedge code, and illustrated manual plates', coordinationCadence: 'Quarterly' },
      { organization: 'Field Ecologists & Beekeepers', roleResponsibility: 'Pollinator richness surveys, prescribed-burn PM2.5, and watershed caps', coordinationCadence: 'Seasonal' },
      { organization: 'Farmer Training Schools', roleResponsibility: 'Hands-on testing of mechanical presses and pasture wedge cards', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Open Smoke Burning', description: 'Mulching safeguards village children’s lungs alongside savanna soils.' },
      { label: 'Right-to-Repair Designs', description: 'Mechanical cutters and probes use off-the-shelf village bolts and parts.' },
      { label: 'Aquifer-First Irrigation Limits', description: 'Dry-season forage pumps never draw down household drinking wells.' },
      { label: 'Free Visual Manuals', description: 'Illustrated pasture playbooks remain royalty-free in local languages.' },
    ],
  },
};

export function buildCluster37Config(spec: Cluster37ConfigSpec): ProjectInstrumentConfig {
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
