import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster58Archetype =
  | 'mine_spoils_biochar_heavy_metals'
  | 'pioneer_forages_legumes_saline_peat'
  | 'wetlands_embung_erosion_microbes'
  | 'community_trusts_tenure_mine_estates'
  | 'monitoring_fire_aquaculture_blueprint';

export interface Cluster58ConfigSpec {
  slug: string;
  archetype: Cluster58Archetype;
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

const ARCHETYPES: Record<Cluster58Archetype, Tpl> = {
  mine_spoils_biochar_heavy_metals: {
    hypothesisLabel: 'Coal Overburden, Tin-Tailing Biochar, SOC Cores, Metal Safety, Acid Oxisols, Spoil Minerals, Green Co-Compost & PSB Hypothesis',
    sampleALabel: 'Coal Spoil / Tin Biochar / SOC 60 cm / Metal Assay / Oxisol Mix / Trace Minerals / Co-Compost / PSB / Critical Economics',
    sampleBLabel: 'DTPA Metal Cut %, SOC +t/ha/yr, Food Safety 100% Pass & Soil pH / Available P Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Degrad. Dev.' },
      { key: 'spoil', label: 'Substrate / Mine', type: 'text', placeholder: 'Coal / Tin / Oxisol' },
      { key: 'amend', label: 'Biochar / Compost', type: 'text', placeholder: '20 t/ha biochar + dung' },
      { key: 'result', label: 'Immobilization / SOC', type: 'text', placeholder: '-82% Pb/Cd, +4.5 tCO2' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Metal rebound / cost' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Reclaimed Spoil Plots & Amendments)',
      title: 'Block ID, Hectares, Biochar-Manure Dose t/ha & Substrate Type',
      addLabel: 'Add Spoil Plot',
      columns: [
        { key: 'spId', label: 'Pit / Block', type: 'text', placeholder: 'PIT-01', mono: true },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '35', step: '5', min: '0.5' },
        { key: 'doseT', label: 'Biochar-Dung (t/ha)', type: 'number', placeholder: '25', step: '5', min: '0' },
        { key: 'phNow', label: 'Restored pH', type: 'number', placeholder: '6.2', step: '0.1', min: '2', max: '9' },
        { key: 'kind', label: 'Spoil Class', type: 'select', options: ['Coal Overburden / Compaction', 'Ex-Tin Tailings / Heavy Metals', 'Ultra-Acidic Oxisol / High-P Fix', 'Municipal Green + Manure Co-Compost'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Metal Safety & Soil Carbon)',
      title: 'Raw Spoil Metal/SOC, Amended Level, Meat/Milk Pass % & SOC Gain',
      addLabel: 'Add Soil & ICP-MS Assay',
      columns: [
        { key: 'msId', label: 'Core / Herd Lot', type: 'text', placeholder: 'ICP-03', mono: true },
        { key: 'baseVal', label: 'Baseline Metal/Acid Risk', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: 'Bioavailable Post-Fix', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'safPct', label: 'Milk / Beef Safe Pass %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'socYr', label: 'SOC (tCO2/ha/y)', type: 'number', placeholder: '4.6', step: '0.2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Reclaimed Spoil Area', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'phNow', label: 'Mean Restored Soil pH', unit: '', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Bioavailable Metal / Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'safPct', label: 'Food Heavy-Metal Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Mine Reclamation & Soil Labs', roleResponsibility: 'Running ICP-MS soil/forage/liver heavy-metal gating and 60-cm SOC core audits', coordinationCadence: 'Quarterly' },
      { organization: 'Post-Mining Cattle Cooperatives', roleResponsibility: 'Applying biochar-manure composts, trace mineral licks, and rotational paddocks', coordinationCadence: 'Monthly' },
      { organization: 'National Food & Drug Inspectors', roleResponsibility: 'Certifying milk and beef lots from reclaimed concessions meet zero-metal safety limits', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Hard-Gate Heavy Metal Food Safety', description: 'Prohibit grazing on excluder plots until forage and blood ICP-MS stay below LOD.' },
      { label: 'Correct Soil Trace Mineral Antagonisms', description: 'Provide tailored Cu, Zn, Co, and Se licks to grazing herds on spoils.' },
      { label: 'Use Bulk-Density-Corrected SOC Math', description: 'Measure true carbon accrual accurately without rocky mine bias.' },
      { label: 'Divert Urban Green Waste from Landfills', description: 'Co-compost municipal tree trimmings with dung to build deep new topsoil.' },
    ],
  },
  pioneer_forages_legumes_saline_peat: {
    hypothesisLabel: 'Pioneer Acid Grasses, Tree Silvopasture, Shrimp-Pond Forages, Peat Cut-Carry, Legume N-Fixation, Andropogon, Alang-Alang & Native Breeds Hypothesis',
    sampleALabel: 'Brachiaria/Paspalum / Legume Silvopasture / Shrimp-Pond Salt / Peat Buffer / Leucaena N / Andropogon / Imperata / Bali-Ongole',
    sampleBLabel: 'Dry Matter Yield t/ha/yr, Fixed N kg/ha, Survival 95% & Beef / Timber Return',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agrofor. Syst. / Trop. Grassl.' },
      { key: 'species', label: 'Forage / Breed', type: 'text', placeholder: 'Brachiaria / Leucaena / Ongole' },
      { key: 'stress', label: 'Marginal Stress', type: 'text', placeholder: 'pH 3.9 / EC / rocky / Imperata' },
      { key: 'yield', label: 'Biomass / N Δ', type: 'text', placeholder: '18 tDM/ha, 180 kg N' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Dry-season dieback' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Marginal Forage & Breed Trials)',
      title: 'Site, Area ha, Forage Yield tDM/ha/y & Marginal Stress Track',
      addLabel: 'Add Marginal Plot',
      columns: [
        { key: 'mfId', label: 'Plot / Breed', type: 'text', placeholder: 'MRG-01', mono: true },
        { key: 'haN', label: 'Area (ha)', type: 'number', placeholder: '28', step: '2', min: '0.5' },
        { key: 'dmY', label: 'Forage (tDM/ha/y)', type: 'number', placeholder: '16.5', step: '0.5', min: '0' },
        { key: 'srvPct', label: 'Sward / Herd Surv. %', type: 'number', placeholder: '93', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Terrain / System', type: 'select', options: ['Acidic Mine Brachiaria / Paspalum', 'Legume Silvopasture / Leucaena N', 'Brackish Shrimp-Pond / Peat Cut-Carry', 'Rocky Andropogon / Imperata / Bali-Ongole'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fertility & Carrying Capacity)',
      title: 'Barren Baseline, Restored Biomass/Beef, N-Fixation & Canopy Cool',
      addLabel: 'Add Sward Audit',
      columns: [
        { key: 'swId', label: 'Year / Season', type: 'text', placeholder: 'YR-03', mono: true },
        { key: 'baseVal', label: 'Barren Yield (tDM/ha)', type: 'number', placeholder: '2.1', step: '0.5', min: '0.1' },
        { key: 'endVal', label: 'Restored Yield (tDM/ha)', type: 'number', placeholder: '17.2', step: '0.5', min: '0' },
        { key: 'nFix', label: 'Tree N Fixed (kg/ha)', type: 'number', placeholder: '165', step: '10', min: '0' },
        { key: 'liveWt', label: 'Beef/Timber ($/ha/y)', type: 'number', placeholder: '1420', step: '50', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Marginal Forage Hectares', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'srvPct', label: 'Mean Stand & Breed Survival', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Forage Biomass Surge Δ' },
      { kind: 'avg', source: 'downstream', key: 'nFix', label: 'Mean Tree N Fixed', unit: ' kg/ha', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Tropical Forage & Silvopasture Breeders', roleResponsibility: 'Selecting Al-tolerant Brachiaria, salt paspalum, and high-N Leucaena cultivars', coordinationCadence: 'Quarterly' },
      { organization: 'Coastal & Peatland Buffer Farmers', roleResponsibility: 'Operating zero-drainage cut-and-carry reeds and shrimp-pond embankments cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Native Bali & Ongole Breed Stewards', roleResponsibility: 'Deploying hardy local cattle bred naturally for rocky slopes and rough scrub', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Never Drain Deep Peat for Grazing', description: 'Enforce strict wet cut-and-carry paludiculture buffers protecting peat carbon.' },
      { label: 'Favor Native Breeds Over Fragile Imports', description: 'Match Bali and Ongole heat-hardy genetics to rough marginal landscapes.' },
      { label: 'Avoid Invasive Legume Spread', description: 'Use sterile or managed-browse hedges outside protected native forest reserves.' },
      { label: 'Free Arable Plains for Human Crops', description: 'Grow intensive cattle feed on otherwise unproductive critical wastelands.' },
    ],
  },
  wetlands_embung_erosion_microbes: {
    hypothesisLabel: 'Manure AMD Wetlands, AMF Spoil Inoculation, Vetiver Slopes, Vermicompost WHC, Earthworms, Compaction, Drone Seed-Balls, Embung, Hoof Action, Aquifers, Windbreaks & Dung Beetles Hypothesis',
    sampleALabel: 'AMD Wetland / AMF Spoil / Vetiver Slope / Vermicompost / Earthworms / Compaction / Drone Seed-Ball / Pit Embung / Hoof-Dung / Beetles',
    sampleBLabel: 'Silt/Acid/MPa Cut %, Infiltration × / WHC +110%, Pit m3 Water & Macrofauna Surge',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Eng. / Geoderma' },
      { key: 'process', label: 'Eco-Engineering', type: 'text', placeholder: 'AMD Wetland / Vetiver / Drone' },
      { key: 'metrics', label: 'Bio-Physical Target', type: 'text', placeholder: 'pH 7.1 / <1.5 MPa / 3m root' },
      { key: 'gain', label: 'Recovery Δ', type: 'text', placeholder: '-95% Fe, -92% silt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Monsoon wash / drought' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Hydrology, Slopes & Soil Biology)',
      title: 'Site, Slope/Pit Area ha, Target Pass % & Bio-Engineering Track',
      addLabel: 'Add Eco-Engineering Site',
      columns: [
        { key: 'eeId', label: 'Watershed / Pit', type: 'text', placeholder: 'ECO-01', mono: true },
        { key: 'haN', label: 'Area Treated (ha)', type: 'number', placeholder: '45', step: '5', min: '0.5' },
        { key: 'tgtPct', label: 'Hydro/Bio Spec %', type: 'number', placeholder: '93', step: '1', min: '0', max: '100' },
        { key: 'infX', label: 'Infiltration / WHC (×)', type: 'number', placeholder: '2.8', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'Intervention', type: 'select', options: ['Manure AMD Wetlands / Mine-Pit Embung', 'Vetiver Terraces / Plateau Windbreaks', 'AMF / Vermicompost / Earthworms / Beetles', 'Compaction Rip / Drone Seed-Balls / Hooves'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Erosion, Acid & Soil Structure)',
      title: 'Raw Silt/Fe/MPa, Stabilized Measure, Soil Fauna Surge & Dry Days',
      addLabel: 'Add Hydrology/Soil Check',
      columns: [
        { key: 'hsId', label: 'Monsoon / Yr', type: 'text', placeholder: 'M2026', mono: true },
        { key: 'baseVal', label: 'Baseline Silt/Fe/MPa', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: 'Stabilized Output', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'bioX', label: 'Worms / AMF / Beetle ×', type: 'number', placeholder: '5.5', step: '0.5', min: '0' },
        { key: 'dryD', label: 'Dry-Season Water (d)', type: 'number', placeholder: '175', step: '5', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Eco-Engineered Area', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'infX', label: 'Mean Infiltration Multiplier', unit: '×', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Erosion / AMD / MPa Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'bioX', label: 'Mean Soil Fauna Surge', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Mine Hydrology & Vetiver Engineers', roleResponsibility: 'Building clay-buffered pit embung lakes, sulfate wetlands, and contour root walls', coordinationCadence: 'Monthly' },
      { organization: 'Soil Microbiology & Drone Teams', roleResponsibility: 'Inoculating barren spoils with AMF fungi, worm slurry, and clay seed-balls', coordinationCadence: 'Quarterly' },
      { organization: 'Ivermectin-Free Herd Caretakers', roleResponsibility: 'Protecting dung beetles and managing timed trampling bursts to heal crusts', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Using Dung-Toxic Pour-On Drugs', description: 'Protect soil-burying dung beetles by avoiding lingering ivermectin residues.' },
      { label: 'Buffer Pit Embung Lakes Before Grazing', description: 'Verify mine-lake pH stays 6.5–8.0 and metal-free ahead of cattle drinking.' },
      { label: 'Keep Slopes Safe with Unmanned Drones', description: 'Broadcast seed-balls aerially onto dangerous steep benches rather than tractors.' },
      { label: 'Use Zero Synthetic Herbicides Near Wells', description: 'Protect recovering post-mining aquifers strictly under organic grazing.' },
    ],
  },
  community_trusts_tenure_mine_estates: {
    hypothesisLabel: 'Mining Co-Op Transition, Philanthropic Land Transfers, Closure Bonds to Dairies, 50k-Ha Carbon, Portable Barns, Community Trusts, Indigenous Equity & Policy Incentives Hypothesis',
    sampleALabel: 'Post-Mine Co-Op / Legal Transfer / Closure Bond / 50k-Ha Carbon / Portable Barns / Community Trust / Indigenous FPIC / Incentives',
    sampleBLabel: 'Local Jobs / Stay %, Reclamation Bond ROI, Trust Protection Years & FPIC 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Resour. Policy / Land Use' },
      { key: 'gov', label: 'Tenure / Finance', type: 'text', placeholder: 'Trust / Closure Bond / FPIC' },
      { key: 'scale', label: 'Concession Ha', type: 'text', placeholder: '500–50,000 ha' },
      { key: 'outcome', label: 'Social / Carbon Δ', type: 'text', placeholder: '92% stay, 0 land grab' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Indemnity / elite take' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Concessions, Trusts & Closure Capital)',
      title: 'Concession ID, Hectares, Closure/Carbon $M & Governance Track',
      addLabel: 'Add Concession Pact',
      columns: [
        { key: 'ctId', label: 'Concession / Trust', type: 'text', placeholder: 'TRT-01', mono: true },
        { key: 'haN', label: 'Trust Area (ha)', type: 'number', placeholder: '1200', step: '50', min: '1' },
        { key: 'capM', label: 'Closure / Carbon ($M)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'fpic', label: 'FPIC / Local Equity %', type: 'number', placeholder: '100', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Institutional Model', type: 'select', options: ['Post-Mine Community Dairy Co-Ops', 'Escrow Closure Bonds → Dairy Estates', 'Perpetual Trusts / Portable Phased Barns', '50k-Ha Carbon / Indigenous FPIC / Policy'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Post-Closure Livelihoods & Carbon)',
      title: 'Pre-Closure Unemployment, Transition Jobs, Retention % & Carbon Value',
      addLabel: 'Add Transition Audit',
      columns: [
        { key: 'trId', label: 'Post-Closure Yr', type: 'text', placeholder: 'PC-03', mono: true },
        { key: 'baseVal', label: 'Baseline Idle/Ghost %', type: 'number', placeholder: '68', step: '1', min: '1' },
        { key: 'endVal', label: 'Post-Mine Unempl. %', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'stayPct', label: 'Local Town Stay %', type: 'number', placeholder: '93', step: '0.5', min: '0', max: '100' },
        { key: 'jobN', label: 'Steward Jobs (#)', type: 'number', placeholder: '340', step: '10', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Concession Land in Trusts', unit: ' ha', digits: 0 },
      { kind: 'sum', source: 'upstream', key: 'capM', label: 'Closure & Carbon Capital', unit: ' $M', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Post-Mine Joblessness Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'jobN', label: 'Regenerative Jobs Created', unit: '', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Indigenous & Ex-Mining Community Trusts', roleResponsibility: 'Holding non-speculative land titles and managing phased dairy/beef co-ops', coordinationCadence: 'Monthly' },
      { organization: 'Mining Reclamation & Escrow Regulators', roleResponsibility: 'Certifying ecological soil benchmarks to unlock closure bonds for village hubs', coordinationCadence: 'Quarterly' },
      { organization: 'Philanthropic Land-Transfer Counsel', roleResponsibility: 'Drafting legacy-liability shields transferring healed pits cleanly to farmers', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Indigenous FPIC First', description: 'Restore traditional community access ahead of outside commercial leases.' },
      { label: 'Lock Land Out of Real-Estate Speculation', description: 'Embed perpetual agricultural commons covenants in every reclaimed trust deed.' },
      { label: 'Shield Farmers from Legacy Toxic Suits', description: 'Keep historical mine-pollution legal liabilities strictly on original operators.' },
      { label: 'Retrain Local Pit Workers With Dignity', description: 'Transition heavy-equipment crews into skilled forage, biogas, and herd stewards.' },
    ],
  },
  monitoring_fire_aquaculture_blueprint: {
    hypothesisLabel: 'Biodiversity Return, Release Benchmarks, Canopy Cool, Drip Forage, Active vs. Abandon LCA, Demo Ranches, Wildfire Control, Aquaculture Basins, Mobile Labs, 20-Yr Stability & Blueprint Hypothesis',
    sampleALabel: 'Wildlife Return / Release Criteria / Canopy Cool / Pit Drip / Active vs. Abandon / Wildfire Fuel / Fish Basins / Mobile Soil Lab / 20-Yr / Master',
    sampleBLabel: 'Fire Fuel/Heat Cut %, 20-Yr Self-Sustaining 100%, Biodiversity Index & Net $/ha Return',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Restor. Ecol. / J. Environ. Manage.' },
      { key: 'system', label: 'Monitoring / Master', type: 'text', placeholder: 'Fire / Fish / 20y / XRF Lab' },
      { key: 'horizon', label: 'Chronosequence', type: 'text', placeholder: '5–20 yr / 25 sites' },
      { key: 'gain', label: 'Stability Δ', type: 'text', placeholder: '-78% fire, ×3.4 SOC' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Long-term governance' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Monitoring, Firebreaks & Integrated Basins)',
      title: 'Site ID, Hectares, Benchmark Pass % & Ecosystem Track',
      addLabel: 'Add Monitoring Site',
      columns: [
        { key: 'mnId', label: 'Site / Lab', type: 'text', placeholder: 'MON-01', mono: true },
        { key: 'haN', label: 'Monitored (ha)', type: 'number', placeholder: '650', step: '25', min: '1' },
        { key: 'bmkPct', label: 'Benchmark Pass %', type: 'number', placeholder: '95', step: '1', min: '0', max: '100' },
        { key: 'bioUp', label: 'Species Richness +%', type: 'number', placeholder: '140', step: '5', min: '0' },
        { key: 'kind', label: 'Domain', type: 'select', options: ['Wildlife & 20-Yr Stability / Release Criteria', 'Grassland Firebreaks / Canopy Cooling', 'Mine-Lake Fish Basins / Pit Drip Fodder', 'Mobile XRF Labs / Demo Ranches / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Wildfire, Microclimate & 20-Yr Outcomes)',
      title: 'Abandoned Fuel/Temp, Restored Grazing Fuel/Temp, Self-Sustain % & Value',
      addLabel: 'Add Chronosequence Audit',
      columns: [
        { key: 'chId', label: 'Age / Year', type: 'text', placeholder: 'YR-20', mono: true },
        { key: 'baseVal', label: 'Abandoned Fire/Erosion', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: 'Active Cattle Commons', type: 'number', placeholder: '18', step: '1', min: '0' },
        { key: 'slfPct', label: '20-Yr Self-Sustaining %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'netHa', label: 'Multi-Use ($/ha/y)', type: 'number', placeholder: '1850', step: '50', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Verified Restored Commons', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'bmkPct', label: 'Mean Benchmark Pass Rate', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fire & Erosion Risk Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'slfPct', label: '20-Yr Ecosystem Persistence', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Restoration Ecologists & Wildlife Monitors', roleResponsibility: 'Tracking bird, bee, earthworm, and 20-year SOC recovery on grazed commons', coordinationCadence: 'Annual' },
      { organization: 'Mobile XRF Soil-Lab Crews', roleResponsibility: 'Delivering fast village-gate heavy-metal, pH, and NPK diagnostics to co-ops', coordinationCadence: 'Monthly' },
      { organization: 'Demo Ranch Educators & Fire Brigades', roleResponsibility: 'Coordinating living green firebreaks and training mining-town youth cohorts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Certify Outcomes by Soil Life Not Saplings', description: 'Demand infiltration, SOM, and heavy-metal safety before releasing mine bonds.' },
      { label: 'Manage Mosaic Grazing for Wildlife', description: 'Leave unmown flowering strips and pond reeds supporting pollinators and birds.' },
      { label: 'Publish All Reclamation Manuals Openly', description: 'Share critical-land blueprints free with universities, towns, and foundations.' },
      { label: 'Build Self-Sustaining Commons Beyond Subsidies', description: 'Aim for living soil and circular farms thriving 20+ years post-closure.' },
    ],
  },
};

export function buildCluster58Config(spec: Cluster58ConfigSpec): ProjectInstrumentConfig {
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
