import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster81Archetype =
  | 'karst_water_harvesting_solar_pumping_desalination'
  | 'drought_fodder_cactus_silvopasture_topsoil_terraces'
  | 'karst_aquifer_protection_slatted_barns_compost_packs'
  | 'karst_herd_adaptation_mineral_nutrition_ethnovet'
  | 'dryland_coops_fodder_corridors_insurance_blueprint';

export interface Cluster81ConfigSpec {
  slug: string;
  archetype: Cluster81Archetype;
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

const ARCHETYPES: Record<Cluster81Archetype, Tpl> = {
  karst_water_harvesting_solar_pumping_desalination: {
    hypothesisLabel: 'Rainwater-Harvesting Cisterns (Telaga & Bak Penampung), Solar Deep-Well Underground Karst River Pumping, Village Ferro-Cement Tanks, Fog-Catching Highland Nets, Solar Brackish Coastal Desalination, Open Hydrological Water-Budget Calculators & Community Spring-Allocation Rules Hypothesis',
    sampleALabel: 'Karst Rainwater Cisterns (Telaga) / Ferro-Cement Tanks / Solar Deep-Well Karst Pumps / Fog-Catching Nets / Solar Brackish Desalination',
    sampleBLabel: 'Dry-Season Water Autonomy >=90 Days, Village Tank Cost -42%, Pump Energy Diesel 0% & Household Spring Harmony 96%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Hydrogeol. J. / Agric. Water Manag.' },
      { key: 'system', label: 'Karst Water Infrastructure', type: 'text', placeholder: 'Telaga / Ferro-cement / Solar pump / Fog net' },
      { key: 'geo', label: 'Limestone Terrain', type: 'text', placeholder: 'Gunungkidul karst / Coastal limestone / Ridge' },
      { key: 'yield', label: 'Storage & Autonomy Δ', type: 'text', placeholder: '120 m3/tank, +95 days water, Diesel -100%' },
      { key: 'gap', label: 'Dryland Bottleneck', type: 'text', placeholder: 'Rapid sinkhole percolation & pump theft' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cistern Capacity, Underground River Pumps, Fog Nets & Spring Governance)',
      title: 'Site / Tank ID, Active Storage (m3), Dry-Season Autonomy (Days), Cost Saving % & Technology',
      addLabel: 'Add Karst Water System',
      columns: [
        { key: 'kwId', label: 'Site / Tank ID', type: 'text', placeholder: 'KRS-W01', mono: true },
        { key: 'volM3', label: 'Stored or Pumped Water Volume (m3/yr)', type: 'number', placeholder: '450', min: '10' },
        { key: 'daysOk', label: 'Dry-Season Herd Hydration Buffer (Days)', type: 'number', placeholder: '110', step: '5', min: '10' },
        { key: 'costCut', label: 'Tank/Energy Cost Cut vs. Diesel/Truck %', type: 'number', placeholder: '62', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Karst Water Engineering Track', type: 'select', options: ['Telaga Cisterns & Ferro-Cement Artisan Tanks', 'Solar Deep-Well Karst Underground River Pumps', 'Fog-Catching Nets & Gravity Drip Micro-Plots', 'Solar Desalination & Community Spring Rules'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Water Hauling Burden Cut, Spring Conflict Drop & Livestock Hydration)',
      title: 'Baseline Deficit Days, Post-System Deficit Days, Spring Equity Score % & Women Labor Saved %',
      addLabel: 'Add Dry-Season Hydration Audit',
      columns: [
        { key: 'hdId', label: 'Karst Village ID', type: 'text', placeholder: 'VLG-K01', mono: true },
        { key: 'baseVal', label: 'Baseline Severe Water-Trucking Days/Yr', type: 'number', placeholder: '95', step: '5', min: '5' },
        { key: 'endVal', label: 'Post-Infrastructure Water Deficit Days/Yr', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'eqOk', label: 'Household-vs-Herd Spring Equity Score %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
        { key: 'labCut', label: 'Household Water-Hauling Time Cut %', type: 'number', placeholder: '74', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'volM3', label: 'Karst Water Captured & Buffered (m3/yr)', unit: ' m3', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Severe Dry-Season Water Trucking Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'daysOk', label: 'Mean Dry-Season Herd Hydration Autonomy', unit: ' d', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'eqOk', label: 'Mean Community Spring Equity Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Mason Guilds & Water Committees', roleResponsibility: 'Building crack-resistant ferro-cement tanks & enforcing dry-season drinking-water priority', coordinationCadence: 'Monthly' },
      { organization: 'Karst Hydrogeologists & Solar Engineers', roleResponsibility: 'Sizing deep underground river solar boreholes without over-extracting cave ecosystems', coordinationCadence: 'Quarterly' },
      { organization: 'Women’s Water Savings & Herd Collectives', roleResponsibility: 'Managing revolving tank micro-loans and tracking household water-hauling relief', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Human Drinking Water Priority Ahead of Livestock Pumps', description: 'Lock community bylaws ensuring household cisterns fill first before barn irrigation.' },
      { label: 'Cap Deep Underground Karst Extraction Below Natural Recharge', description: 'Monitor cave spring baseflows continuously to protect subterranean aquatic fauna.' },
      { label: 'Train Local Village Artisans on Ferro-Cement Tank Repair', description: 'Keep construction skills and spare solar pump gaskets locally accessible forever.' },
      { label: 'Avoid Polythene Pond Liners That Tear and Shed Microplastics', description: 'Use lime-clay puddling, stone masonry, or durable ferro-cement cistern shells.' },
    ],
  },
  drought_fodder_cactus_silvopasture_topsoil_terraces: {
    hypothesisLabel: 'Deep-Rooted Karst Fodder Trees (Gliricidia, Leucaena, Moringa), Spineless Opuntia Cactus & Agave Hydration Feeds, Stone-Bund Topsoil Terraces, Biochar-Manure Artificial Topsoil Pockets, Tamarind & Acacia Shade Agroforestry, Multi-Species Calliandra/Indigofera/Brachiaria Banks, Zero-Grazing Cut-and-Carry Hill Stabilization, Controlled Bush-Fire Grazing & Re-Vegetated Karst SOC Hypothesis',
    sampleALabel: 'Gliricidia-Leucaena-Moringa Deep Browse / Spineless Opuntia-Agave Hydration / Stone-Bund Topsoil Terraces / Biochar Pocket Soils',
    sampleBLabel: 'Soil Erosion -84%, Dry-Season Green Moisture +65%, Tree Survival 91% & Karst SOC Gain +1.8 tC/ha/yr',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agrofor. Syst. / J. Arid Environ.' },
      { key: 'species', label: 'Deep-Rooted / Succulent Flora', type: 'text', placeholder: 'Gliricidia / Opuntia / Agave / Indigofera' },
      { key: 'soil', label: 'Rock-Pocket / Terrace Method', type: 'text', placeholder: 'Stone bund / Biochar-dung pit / Cut-carry' },
      { key: 'gain', label: 'Forage & Moisture Δ', type: 'text', placeholder: 'DM +9 t/ha, Moisture 85%, Erosion -84%' },
      { key: 'gap', label: 'Arid Limit', type: 'text', placeholder: 'Shallow <15 cm rock crevices & bushfires' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Deep-Rooted Browse, Spineless Cactus Hydration & Stone-Bund Soil Pockets)',
      title: 'Plot / Terrace ID, Hectares Stabilized, Dry-Season DM (t/ha), Bio-Water % & Track',
      addLabel: 'Add Karst Agroforestry & Soil Pocket Plot',
      columns: [
        { key: 'kpId', label: 'Plot / Slope ID', type: 'text', placeholder: 'KRS-F01', mono: true },
        { key: 'haN', label: 'Restored Rocky Karst Area (ha)', type: 'number', placeholder: '45', min: '1' },
        { key: 'dmHa', label: 'Edible Dry-Season Forage Yield (t DM/ha/yr)', type: 'number', placeholder: '11.4', step: '0.5', min: '1' },
        { key: 'h2oPct', label: 'Succulent / Green Hydration Moisture %', type: 'number', placeholder: '78', step: '2', min: '20', max: '95' },
        { key: 'kind', label: 'Karst Soil & Forage Strategy', type: 'select', options: ['Gliricidia, Leucaena, Moringa & Multi-Species Banks', 'Spineless Opuntia & Agave Emergency Hydration Feed', 'Stone-Bund Terraces & Biochar-Dung Topsoil Pockets', 'Tamarind/Acacia Shade, Cut-Carry & Bushfire Grazing'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Rocky Hill Erosion Drop, Wildfire Prevention & Soil Carbon Gain)',
      title: 'Bare-Hill Soil Loss (t/ha), Stabilized Loss (t/ha), SOC Gain (tC/ha/yr) & Tree Survival %',
      addLabel: 'Add Karst Erosion & SOC Audit',
      columns: [
        { key: 'erId', label: 'Slope / Transect', type: 'text', placeholder: 'TER-01', mono: true },
        { key: 'baseVal', label: 'Open-Grazed Limestone Erosion Loss (t/ha/yr)', type: 'number', placeholder: '34', step: '2', min: '2' },
        { key: 'endVal', label: 'Stone-Bund + Cut-Carry Soil Loss (t/ha/yr)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'socYr', label: 'Karst Silvopastoral SOC Accrual (tC/ha/yr)', type: 'number', placeholder: '1.8', step: '0.2', min: '0' },
        { key: 'srvPct', label: 'Two-Year Sapling Survival Rate %', type: 'number', placeholder: '91', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Rocky Karst Hills Re-Vegetated (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Karst Hilltop Soil Erosion Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'dmHa', label: 'Mean Dry-Season Edible Forage Yield', unit: ' t DM/ha', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'socYr', label: 'Mean Limestone Topsoil Carbon Accrual', unit: ' tC/ha/yr', digits: 2 },
    ],
    defaultStakeholders: [
      { organization: 'Karst Hillslope Farmer & Forest Groups', roleResponsibility: 'Stacking contour limestone bunds, planting *Gliricidia* stakes, and enforcing cut-carry bans', coordinationCadence: 'Monthly' },
      { organization: 'Dryland Forage & Geopark Botanists', roleResponsibility: 'Propagating spineless *Opuntia* pads, drought legumes, & native *Tamarind* shade belts', coordinationCadence: 'Quarterly' },
      { organization: 'Watershed Fire & Soil Conservation Monitors', roleResponsibility: 'Coordinating targeted dry-season edge grazing to break grassy bushfire fuels cleanly', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Stop Uncontrolled Free-Grazing on Steep Fractured Karst Hills', description: 'Transition hills cleanly to cut-and-carry contour fodder so thin topsoils never wash out.' },
      { label: 'Verify Zero Invasiveness Before Distributing Succulent Fodder Crops', description: 'Use strictly thornless cultivated *Opuntia* forage varieties managed inside fenced plots.' },
      { label: 'Protect Native Cave-Mouth and Cliff Flora During Terrace Clearing', description: 'Leave endemic karst cliff orchids and roost trees untouched when clearing stone bunds.' },
      { label: 'Reward Landless Gatherers for Maintaining Stone-Bund Terraces', description: 'Share pruned browse leaves and fuelwood fairly with village labor maintaining terraces.' },
    ],
  },
  karst_aquifer_protection_slatted_barns_compost_packs: {
    hypothesisLabel: 'Subsurface Cave-Spring Manure Contamination Protection, Fractured Bedrock Nitrate & Pathogen Filtration Modeling, Elevated Slatted-Floor Barns with Urine Tanks, Zero-Runoff Compost-Bedded Pack Barns, Low-Dilution Arid Karst Biogas Digesters, Leaf-Litter Dry-Dung Moisture Composting & Limestone vs. Bamboo Barn Microclimate Cooling Hypothesis',
    sampleALabel: 'Subsurface Cave-Spring Buffer / Fractured Bedrock Nitrate Guard / Elevated Urine-Tank Slatted Barn / Zero-Runoff Compost Pack / Low-Water Biogas',
    sampleBLabel: 'Cave-Spring E. coli -98%, Nitrate Leaching -92%, Biogas Dilution Water -60% & Zero Effluent Aquifer Pollution',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sci. Total Environ. / J. Contam. Hydrol.' },
      { key: 'hazard', label: 'Karst Aquifer & Barn Engineering', type: 'text', placeholder: 'Slatted urine tank / Compost pack / Dry biogas' },
      { key: 'tracer', label: 'Tracer & Microclimate Metric', type: 'text', placeholder: 'Dye trace / NO3 / E. coli / Barn THI' },
      { key: 'effect', label: 'Aquifer & Water Saving Δ', type: 'text', placeholder: 'E. coli -98%, NO3 -92%, Water -60%' },
      { key: 'gap', label: 'Karst Vulnerability', type: 'text', placeholder: 'Direct sinkhole conduit bypass flow' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Zero-Runoff Barns, Urine Tanks, Low-Water Biogas & Leaf Compost)',
      title: 'Barn / Spring ID, Cattle Protected (#), Dilution Water Saved %, Microclimate THI Drop & Design',
      addLabel: 'Add Aquifer-Safe Barn & Biogas Model',
      columns: [
        { key: 'kbId', label: 'Barn / Spring ID', type: 'text', placeholder: 'AQF-01', mono: true },
        { key: 'hdN', label: 'Cattle in Aquifer-Safe Housing (#)', type: 'number', placeholder: '180', min: '5' },
        { key: 'h2oCut', label: 'Barn Wash & Biogas Water Saved %', type: 'number', placeholder: '68', step: '2', min: '10', max: '100' },
        { key: 'thiDrp', label: 'Limestone/Bamboo Barn Peak THI Drop (units)', type: 'number', placeholder: '4.6', step: '0.2', min: '0' },
        { key: 'kind', label: 'Karst Aquifer Protection Engineering', type: 'select', options: ['Cave-Spring Zoning & Fractured Bedrock Risk Map', 'Elevated Slatted Barn + Sealed Urine Tanks', 'Zero-Runoff Compost-Bedded Pack & Leaf Compost', 'Minimal-Dilution Arid Biogas & Barn Cooling'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Cave-Spring Pathogen Elimination & Nitrate Filtration Compliance)',
      title: 'Unprotected E. coli / NO3 Index, Post-Design Index, Conduit Compliance % & Fertigation Capture %',
      addLabel: 'Add Cave-Spring Water Quality Audit',
      columns: [
        { key: 'spId', label: 'Cave Spring ID', type: 'text', placeholder: 'SPR-01', mono: true },
        { key: 'baseVal', label: 'Baseline Spring Nitrate/Coliform Risk Score', type: 'number', placeholder: '82', step: '2', min: '5' },
        { key: 'endVal', label: 'Sealed-Barn & Buffer Spring Risk Score', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'aqfOk', label: 'WHO Drinking-Spring Pathogen Compliance %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
        { key: 'nutPct', label: 'Urine & Slurry Captured for Sorghum Plot %', type: 'number', placeholder: '95', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Cattle in Karst Aquifer-Safe Barns', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cave-Spring Nitrate & Pathogen Risk Drop Δ' },
      { kind: 'avg', source: 'upstream', key: 'h2oCut', label: 'Mean Arid Barn & Biogas Water Savings', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'aqfOk', label: 'Mean Spring Water Microbial Safety', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Karst Speleology & Hydrogeology Survey', roleResponsibility: 'Dye-tracing sinkhole conduits to demarcate mandatory 100-m no-manure spring buffers', coordinationCadence: 'Quarterly' },
      { organization: 'Smallholder Barn Builders & Biogas Masons', roleResponsibility: 'Constructing sealed ferro-cement urine sumps & dry compost-bedded packs zero runoff', coordinationCadence: 'Monthly' },
      { organization: 'Rural Primary Health & Water Sanitarians', roleResponsibility: 'Testing village spring *E. coli* and nitrate levels monthly during rainy recharge', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Prohibit Raw Manure Piles Over Open Karst Sinkholes and Fissures', description: 'Direct conduit flow carries pathogens untouched into community cave drinking springs.' },
      { label: 'Preserve Natural Cave-Bat Roosts Adjacent to Livestock Corridors', description: 'Protect cave ecology cleanly instead of sealing caves or spraying indoor pesticides.' },
      { label: 'Capture 100% of Barn Urine for Dilute Sorghum & Pigeon Pea Fertigation', description: 'Turn former groundwater nitrate hazards cleanly into nitrogen-rich dryland crop yields.' },
      { label: 'Adopt Low-Water Compost Packs Rather Than Hose-Flushed Concrete Floors', description: 'Save scarce dryland water while keeping limestone cattle clean and dry-footed.' },
    ],
  },
  karst_herd_adaptation_mineral_nutrition_ethnovet: {
    hypothesisLabel: 'Alkaline-Limestone Forage Trace Mineral Deficiencies (P, Zn, Fe), Indigenous Madura & Ongole Limestone Drought Resilience, Sharp-Limestone Hoof Wear Adaptation, Urea-Molasses-Mineral Blocks (UMMB), High-Calcium Alkaline Water Adaptation Genetics, Arid Karst Herbal Anti-Parasitics & Goat-Cattle Mixed Herding Viability Hypothesis',
    sampleALabel: 'Madura/Ongole Karst Drought Herd / Limestone P-Zn-Fe Balance / Sharp-Rock Hoof Care / UMMB Dry Blocks / Arid Herbal Tonic',
    sampleBLabel: 'P/Zn Deficiency Resolved 94%, Dry-Season BCS Hold >=3.0, Hoof Lesion Drop -78% & Drought Calf Survival +28%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Trop. Anim. Health Prod. / Small Rumin. Res.' },
      { key: 'trait', label: 'Limestone Adaptation / Mineral Gap', type: 'text', placeholder: 'Alkaline P-Zn block / Hoof wear / UMMB / Madura' },
      { key: 'breed', label: 'Breed & Mixed System', type: 'text', placeholder: 'Madura / PO Ongole / Goat-Cattle mixed' },
      { key: 'gain', label: 'BCS, Hoof & Survival Δ', type: 'text', placeholder: 'BCS >=3.0, Hoof -78%, Survival +28%' },
      { key: 'gap', label: 'Karst Physiological Stress', type: 'text', placeholder: 'High Ca:P lockup & rocky hoof trauma' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Alkaline Mineral Correction, UMMB, Hoof Resilience & Mixed Herding)',
      title: 'Herd / Trial ID, Head Monitored, Mineral/UMMB Intake (g/d), BCS Hold (1-5) & Focus',
      addLabel: 'Add Karst Herd Adaptation Cohort',
      columns: [
        { key: 'khId', label: 'Herd / Cohort ID', type: 'text', placeholder: 'KRS-H01', mono: true },
        { key: 'hdN', label: 'Karst Cattle & Mixed Stock (#)', type: 'number', placeholder: '240', min: '10' },
        { key: 'umbG', label: 'Chelated P-Zn-Fe / UMMB Dose (g/hd/day)', type: 'number', placeholder: '320', step: '20', min: '20' },
        { key: 'bcsV', label: 'Late-Dry Mean Body Condition Score (1-5)', type: 'number', placeholder: '3.2', step: '0.1', min: '1.5', max: '5' },
        { key: 'kind', label: 'Karst Herd Physiology & Nutrition', type: 'select', options: ['Alkaline Forage P-Zn-Fe Deficit & UMMB Blocks', 'Madura/Ongole Drought & High-Ca Water Genetics', 'Sharp Limestone Hoof Wear & Arid Herbal Tonics', 'Goat-Cattle Mixed Browse & Fattening vs. Breeding'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Distress Weight Loss, Hoof Trauma Cut & Conception Recovery)',
      title: 'Dry-Season Weight/Hoof Loss %, Protected Rate %, Conception Rate % & Parasite Cut %',
      addLabel: 'Add Limestone Herd Resilience Metric',
      columns: [
        { key: 'hrId', label: 'Village Herd ID', type: 'text', placeholder: 'HRD-K01', mono: true },
        { key: 'baseVal', label: 'Unsupplemented Dry-Season Weight/Hoof Loss %', type: 'number', placeholder: '26', step: '2', min: '2' },
        { key: 'endVal', label: 'Mineral-UMMB-Herbal Residual Loss %', type: 'number', placeholder: '5', step: '1', min: '0' },
        { key: 'conPct', label: 'Annual Calving / Conception Rate %', type: 'number', placeholder: '82', step: '2', min: '20', max: '100' },
        { key: 'parCut', label: 'Arid Herbal Anti-Parasitic Egg Reduction %', type: 'number', placeholder: '74', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hdN', label: 'Karst Cattle & Mixed Stock Evaluated', unit: ' head', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dry-Season Body & Hoof Loss Reduction Δ' },
      { kind: 'avg', source: 'upstream', key: 'bcsV', label: 'Mean Late-Dry Body Condition Score', unit: ' BCS', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'conPct', label: 'Mean Karst Cow Conception Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Dryland Ruminant Mineral & Vet Teams', roleResponsibility: 'Formulating P-Zn-Fe buffered mineral blocks countering high-calcium alkaline limestone plants', coordinationCadence: 'Quarterly' },
      { organization: 'Indigenous Madura & Ongole Breeder Groups', roleResponsibility: 'Selecting heat-, limestone-, & alkaline-water tolerant native bulls and hooves', coordinationCadence: 'Quarterly' },
      { organization: 'Mixed Goat-Cattle Pastoralist Households', roleResponsibility: 'Optimizing thorny dryland scrub browsing by goats alongside grass-straw feeding for cattle', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Stop Extreme Dehydration & Starvation Suffering in Late Dry Season', description: 'Pair UMMB supplementation with stored water before cattle lose critical body condition.' },
      { label: 'Respect Indigenous Local Breeds Adapted to Harsh Limestone Heat', description: 'Avoid imposing fragile temperate dairy genetics on water-scarce rocky karst hills.' },
      { label: 'Treat Sharp-Limestone Hoof Bruising Promptly with Soft Straw Bedding', description: 'Provide trimmed rock-free resting pads inside night sheds so hooves heal daily.' },
      { label: 'Conserve Wild Arid Medicinal Shrubs via Cultivated Harvest Plots', description: 'Avoid over-harvesting wild dryland roots by planting medicinal herbs along farm borders.' },
    ],
  },
  dryland_coops_fodder_corridors_insurance_blueprint: {
    hypothesisLabel: 'Dry-Season Hay & Silage Banking Co-Ops, Satellite Soil-Moisture & Forage Alerts, Regional Lowland-Rice to Karst Fodder-Exchange Corridors, Mobile Vet & AI Units, Cooperative Bulk Feed Buying, Parametric Karst Rainfall Micro-Insurance, SROI of Water Infrastructure, Forest-Buffer Co-Management, Eco-Tourism Geopark Farms, Humanitarian Anticipatory Fodder Triggers & Master Karst Blueprint Hypothesis',
    sampleALabel: 'Hay-Silage Banking Co-Op / Lowland-to-Karst Fodder Corridor / Mobile Vet-AI Unit / Parametric Karst Drought Trigger / Master Karst Blueprint',
    sampleBLabel: 'Distress Cattle Sales -89%, Water Infra SROI 4.2:1, Anticipatory Aid Lead +45 Days & 100% Master Karst Readiness',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Clim. Risk Manag.' },
      { key: 'mech', label: 'Co-Op / Corridor / Trigger Mechanism', type: 'text', placeholder: 'Silage bank / Rice-straw corridor / Anticipatory' },
      { key: 'metric', label: 'Trigger & SROI Indicator', type: 'text', placeholder: 'NDVI + Soil moisture / SROI 4.2:1 / Roads' },
      { key: 'impact', label: 'Resilience & Distress Cut Δ', type: 'text', placeholder: 'Distress sale -89%, Feed cost -32%, +45d' },
      { key: 'gap', label: 'Dryland Isolation', type: 'text', placeholder: 'Predatory traders during drought panic' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Fodder Banks, Rice-Karst Corridors, Mobile AI & Anticipatory Triggers)',
      title: 'Hub / Corridor ID, Households Served (#), Stored Silage/Hay (t), Water SROI (x) & Program',
      addLabel: 'Add Karst Resilience Institution',
      columns: [
        { key: 'kcId', label: 'Hub / Blueprint ID', type: 'text', placeholder: 'KRS-C01', mono: true },
        { key: 'hhN', label: 'Karst Breeders & Villages Served (#)', type: 'number', placeholder: '620', min: '10' },
        { key: 'hayT', label: 'Dry-Season Banked Hay/Silage Reserve (t)', type: 'number', placeholder: '480', step: '20', min: '10' },
        { key: 'sroiX', label: 'Karst Water & Corridor SROI Ratio (x:1)', type: 'number', placeholder: '4.2', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'Karst Institutional & Policy Track', type: 'select', options: ['Dry-Season Silage Banks & Lowland-Karst Corridors', 'Satellite Soil-Moisture & Anticipatory Drought Aid', 'Mobile Vet/AI, Bulk Feed Buying & Geopark Farms', 'Forest Buffer Governance & Master Karst Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Distress Sale Elimination, Feed-Price Shock Cut & Early Action Lead)',
      title: 'Baseline Distress Sales %, Post-System Sales %, Anticipatory Lead (Days) & Heritage Continuity %',
      addLabel: 'Add Karst Drought Resilience Metric',
      columns: [
        { key: 'drId', label: 'District / Zone', type: 'text', placeholder: 'ZON-K01', mono: true },
        { key: 'baseVal', label: 'Pre-Co-Op Drought Distress Cattle Sale Rate %', type: 'number', placeholder: '38', step: '2', min: '5' },
        { key: 'endVal', label: 'Fodder-Bank & Trigger Distress Sale Rate %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'leadD', label: 'Satellite Anticipatory Action Lead Time (Days)', type: 'number', placeholder: '45', step: '5', min: '0' },
        { key: 'herOk', label: 'Intergenerational & TEK Knowledge Continuity %', type: 'number', placeholder: '93', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Karst Smallholder Households Buffered', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drought Distress Cattle Liquidation Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sroiX', label: 'Mean Water & Corridor SROI Multiple', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'leadD', label: 'Mean Anticipatory Drought Action Lead', unit: ' d', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Lowland Irrigated Rice & Karst Hill Federations', roleResponsibility: 'Operating win-win straw-baler exchanges moving surplus paddy straw cleanly to dry hills', coordinationCadence: 'Seasonal' },
      { organization: 'Meteorological & Humanitarian Anticipatory Teams', roleResponsibility: 'Releasing pre-arranged emergency water & mineral feed 45 days before peak drought', coordinationCadence: 'Monthly' },
      { organization: 'UNESCO Karst Geopark & Forest Buffer Councils', roleResponsibility: 'Harmonizing heritage pastoralism, eco-tourism, and karst conservation zones', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Trigger Emergency Fodder Aid Before Farmers Sell Breeding Cows Cheaply', description: 'Protect core family breeding herds from predatory drought-panic livestock buyers.' },
      { label: 'Pay Lowland Rice Farmers Fairly to Bale Rather Than Burn Paddy Straw', description: 'Stop lowland smoke haze while nourishing upland karst cattle cleanly.' },
      { label: 'Respect Traditional Karst Ecological Knowledge in Forest Buffer Rules', description: 'Co-design state forestry grazing zones alongside hereditary karst pastoral elders.' },
      { label: 'Center Youth Livelihood Dignity in Marginal Rocky Districts', description: 'Combine mobile vet careers, solar water engineering, & geopark tourism to keep youth home.' },
    ],
  },
};

export function buildCluster81Config(spec: Cluster81ConfigSpec): ProjectInstrumentConfig {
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
