import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster80Archetype =
  | 'civilizational_vision_reciprocity_planetary_boundaries'
  | 'bioregional_commons_land_trusts_zero_waste_ecovillages'
  | 'intergenerational_education_arts_apprenticeship_healing'
  | 'post_fossil_cooperative_commonwealth_trade_ai_stewards'
  | 'centennial_manifesto_unified_theory_legacy_governance';

export interface Cluster80ConfigSpec {
  slug: string;
  archetype: Cluster80Archetype;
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

const ARCHETYPES: Record<Cluster80Archetype, Tpl> = {
  civilizational_vision_reciprocity_planetary_boundaries: {
    hypothesisLabel: '21st-Century Regenerative Cattle-Crop Civilization, Reciprocal Human-Animal-Land Stewardship Philosophy, Centuries-Old Agro-Pastoral History, Planetary Boundaries Positive Ruminant Services, Indigenous Cosmologies × Systems Ecology, Biotech Evolutionary-Integrity Ethics, Sacred Ecological Groves in Working Landscapes & 100-Year Topsoil Restoration Hypothesis',
    sampleALabel: 'Regenerative Cattle-Crop Civilization / Reciprocal Stewardship Philosophy / Positive Ruminant Planetary Boundaries / 100-Yr Topsoil Rebuild / Sacred Ecological Groves',
    sampleBLabel: 'Topsoil Depth +15 cm/Century, Net Biosphere Integrity +, Sacred Grove Cover >=15% & Evolutionary Biodiversity Preserved',
    literatureColumns: [
      { key: 'authorYear', label: 'Thinker / Year', type: 'text', placeholder: 'e.g., Ecol. Soc. / Nat. Sustain. / Robin Kimmerer' },
      { key: 'lens', label: 'Philosophical / Ecological Lens', type: 'text', placeholder: 'Reciprocity / Planetary Bounds / Indigenous' },
      { key: 'horizon', label: 'Civilizational Timeframe', type: 'text', placeholder: 'Century-old / 100-year soil / Evolutionary' },
      { key: 'service', label: 'Biosphere & Soil Δ', type: 'text', placeholder: 'Topsoil +15cm, Groves >=15%, Net +' },
      { key: 'gap', label: 'Modern Reductionism', type: 'text', placeholder: 'Extractive factory commodification' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Century Soil Horizons, Sacred Groves & Planetary Stewardship)',
      title: 'Bioregion / Archive, Landscape Restored, Soil Horizon Gain (tC/ha), Biodiversity % & Lens',
      addLabel: 'Add Civilizational & Soil Horizon Model',
      columns: [
        { key: 'cvId', label: 'Bioregion / Study', type: 'text', placeholder: 'CIV-01', mono: true },
        { key: 'haN', label: 'Working Regenerative Watershed (k ha)', type: 'number', placeholder: '120', min: '1' },
        { key: 'socYr', label: '100-Yr Target Topsoil C Gain (tC/ha)', type: 'number', placeholder: '65', step: '5', min: '5' },
        { key: 'grvPct', label: 'Protected Sacred & Biodiversity Grove %', type: 'number', placeholder: '18', step: '1', min: '5', max: '60' },
        { key: 'kind', label: 'Ecological Philosophy & Horizon', type: 'select', options: ['21st-Century Cattle-Crop Reciprocity & History', 'Planetary Boundaries Positive Ruminant Services', 'Indigenous Cosmologies & Sacred Working Groves', '100-Yr Topsoil Rebuild & Biotech Evolutionary Ethics'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Planetary Boundary Safe Space & Centuries-Scale Continuity)',
      title: 'Extractive Loss Index, Regenerative Index, Evolutionary Integrity % & Cultural Stewardship %',
      addLabel: 'Add Century-Scale Integrity Audit',
      columns: [
        { key: 'plId', label: 'Boundary / Tradition', type: 'text', placeholder: 'BND-01', mono: true },
        { key: 'baseVal', label: 'Extractive Industrial Overshoot Score', type: 'number', placeholder: '84', step: '2', min: '5' },
        { key: 'endVal', label: 'Regenerative Agro-Pastoral Pressure Score', type: 'number', placeholder: '22', step: '2', min: '0' },
        { key: 'evoOk', label: 'Genetic & Biodiversity Integrity Held %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
        { key: 'recOk', label: 'Reciprocal Care Ethic Alignment %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Bioregional Watersheds Modeled (k ha)', unit: 'k ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Planetary Boundary Ecological Pressure Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'socYr', label: 'Mean 100-Yr Topsoil Carbon Restoration', unit: ' tC/ha', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'evoOk', label: 'Mean Biodiversity & Evolutionary Integrity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Indigenous Elders & Historical Agrarian Scholars', roleResponsibility: 'Synthesizing centuries-old *subak*, *satoyama*, & pastoral commons endurance lessons', coordinationCadence: 'Quarterly' },
      { organization: 'Systems Ecologists & Soil Pedologists', roleResponsibility: 'Mapping 100-year planetary-boundary soil, water, & ruminant biodiversity envelopes', coordinationCadence: 'Quarterly' },
      { organization: 'Bioethics & Sacred-Grove Custodians', roleResponsibility: 'Protecting non-negotiable evolutionary diversity and sacred forest sanctuaries inside pastures', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Treat Land, Soil, and Cattle as Kin and Covenant, Never Mere Factories', description: 'Center moral reciprocity and humility ahead of short-term extraction metrics.' },
      { label: 'Preserve Wild Sacred Groves Inside Every Productive Pasture Mosaic', description: 'Reserve >=15% undisturbed native forest & riparian refuge inside working landscapes.' },
      { label: 'Respect Evolutionary Limits in Livestock Biotechnology', description: 'Reject painful hyper-productive gene-edits that sacrifice animal vigor and biodiversity.' },
      { label: 'Plan Agriculture on a Minimum 100-Year Topsoil & Aquifer Horizon', description: 'Judge every practice by whether soil depth and water quality rise across four generations.' },
    ],
  },
  bioregional_commons_land_trusts_zero_waste_ecovillages: {
    hypothesisLabel: 'Post-Industrial Circular Bio-Regions, Intergenerational Land/Water/Gene Justice, Aesthetic Pasture-Forest-Village Landscapes, Decentralized Village Crisis Resilience, Feedlot-to-Commons Transition Pathways, Archipelago/Savanna Bioregional Sovereignty, Multi-Century Anti-Speculation Trusts, Low-Entropy Solar Infrastructure, Participatory Bioregional Democracies, Inalienable Seed/Breed/Soil Commons, Modular Dairy-Anchored Eco-Villages, Biodiversity Rewilding × Heritage Grazing, Continental River-Basin Hydrological Healing & Zero-Waste Cities + Greenbelts Hypothesis',
    sampleALabel: 'Post-Industrial Circular Bio-Region / Multi-Century Land Trust / Dairy-Anchored Eco-Village / Continental River Healing / Zero-Waste City Greenbelt',
    sampleBLabel: 'Bioregional Food Sovereignty >=85%, River Baseflow Restored +45%, Land Speculation 0% & Urban-Greenbelt Waste Cycled 92%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Landsc. Urban Plan. / Commons J.' },
      { key: 'commons', label: 'Bioregional / Commons Architecture', type: 'text', placeholder: 'Land trust / Eco-village / Greenbelt / Basin' },
      { key: 'scale', label: 'Spatial & Temporal Scale', type: 'text', placeholder: 'Archipelago / Continental basin / 300-yr trust' },
      { key: 'gain', label: 'Hydrology & Sovereignty Δ', type: 'text', placeholder: 'Sov 85%, Baseflow +45%, Waste -92%' },
      { key: 'gap', label: 'Enclosure Threat', type: 'text', placeholder: 'Real-estate sprawl & factory feedlots' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Bioregional Circularity, River Basins, Land Trusts & Eco-Villages)',
      title: 'Bioregion / Greenbelt, Communities Linked, Food Sovereignty %, Urban Waste Cycled % & Model',
      addLabel: 'Add Bioregional Commons Architecture',
      columns: [
        { key: 'brId', label: 'Bio-Region / Trust', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'comN', label: 'Eco-Villages & Watersheds Linked (#)', type: 'number', placeholder: '48', min: '1' },
        { key: 'sovPct', label: 'Bioregional Nutrient & Food Sovereignty %', type: 'number', placeholder: '86', step: '2', min: '20', max: '100' },
        { key: 'wstPct', label: 'Zero-Waste Greenbelt Nutrient Cycling %', type: 'number', placeholder: '92', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Bioregional Design Track', type: 'select', options: ['Post-Industrial Circular Bio-Regions & Greenbelts', 'Multi-Century Land, Seed & Breed Commons Trusts', 'Feedlot-to-Commons & Rewilding Heritage Grazing', 'Eco-Village Modules & River-Basin Hydrology'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (River Hydrology Recovery, Speculation Immunity & Crisis Shock Buffer)',
      title: 'Degraded Runoff / Import Risk, Restored Rate, Dry-Season River Flow +% & Trust Permanence %',
      addLabel: 'Add Bioregional Resilience Metric',
      columns: [
        { key: 'bgId', label: 'Basin / Belt', type: 'text', placeholder: 'WSH-01', mono: true },
        { key: 'baseVal', label: 'Industrial Fragility / Storm Runoff Index', type: 'number', placeholder: '72', step: '2', min: '5' },
        { key: 'endVal', label: 'Bioregional Commons Residual Index', type: 'number', placeholder: '14', step: '2', min: '0' },
        { key: 'flwUp', label: 'Continental Dry-Season Baseflow Gain (+%)', type: 'number', placeholder: '45', step: '2', min: '0' },
        { key: 'trnOk', label: 'Anti-Speculation Trust Permanence %', type: 'number', placeholder: '100', step: '5', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'comN', label: 'Circular Eco-Villages & Watersheds', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Bioregional Systemic Fragility Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sovPct', label: 'Mean Bioregional Food Sovereignty', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'flwUp', label: 'Mean River-Basin Baseflow Restoration', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Watershed Bioregional Citizen Assemblies', roleResponsibility: 'Co-governing city greenbelts, pasture commons, and river-basin restoration democratically', coordinationCadence: 'Quarterly' },
      { organization: 'Multi-Century Land, Seed & Breed Trusts', roleResponsibility: 'Holding heritage cattle genetics and soils inalienably outside corporate speculation', coordinationCadence: 'Annual' },
      { organization: 'Eco-Village Builders & Rewilding Ecologists', roleResponsibility: 'Integrating heritage grazing corridors cleanly with urban zero-waste compost loops', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Soil, Native Breeds, and Seeds as Inalienable Commons', description: 'Ensure no future generation loses birthright access to fertile land and hardy genetics.' },
      { label: 'Replace Concrete Feedlots with Participatory Grazing Commons', description: 'Phase out concentrated feedlot suffering by scaling cooperative silvopastoral village sheds.' },
      { label: 'Design Every Peri-Urban Greenbelt to Nourish Cities Without Waste', description: 'Cycle municipal organic waste safely back into local forage, biogas, and milk.' },
      { label: 'Balance Aesthetic Village Beauty Alongside Ecological Productivity', description: 'Craft tree-lined pastures, clean streams, and dignified rural homes people cherish living in.' },
    ],
  },
  intergenerational_education_arts_apprenticeship_healing: {
    hypothesisLabel: 'Healing Urban-Rural Cultural & Economic Divides, Youth Ecological Literacy & Practical Stewardship, Meaningful Work & Human Flourishing, Open Civilizational Survival/Farming Archives, Agrarian Gratitude Music/Arts/Festivals, Contemplative Ecology & Ethical Leadership, Intergenerational Husbandry/Cheesemaking Apprenticeships, Nature-Connected Agrarian Healing & Storytelling/Film/Literature Renaissance Hypothesis',
    sampleALabel: 'Urban-Rural Healing / Youth Ecological Stewardship / Intergenerational Cheese & Herd Apprenticeship / Agrarian Arts & Festivals / Survival Wisdom Archive',
    sampleBLabel: 'Youth Ecological Stewardship +64%, Master-Apprentice Lineage 100%, Mental/Nature Wellbeing +48% & Urban-Rural Solidarity +56%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Hum. Values / J. Environ. Psychol.' },
      { key: 'path', label: 'Cultural / Educational Pathway', type: 'text', placeholder: 'Apprenticeship / Agrarian arts / Healing / Archive' },
      { key: 'group', label: 'Generations Bridged', type: 'text', placeholder: 'Elders–Youth / Urban–Rural / Stewards' },
      { key: 'outcome', label: 'Flourishing & Craft Δ', type: 'text', placeholder: 'Flourish +48%, Youth +64%, Lineage 100%' },
      { key: 'gap', label: 'Cultural Estrangement', type: 'text', placeholder: 'Urban alienation & craft extinction' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Apprenticeships, Ecological Literacy, Arts Festivals & Archives)',
      title: 'Guild / Festival, Apprentices & Youth Enrolled, Flourishing Lift +%, Lineage Hold % & Track',
      addLabel: 'Add Cultural & Apprenticeship Program',
      columns: [
        { key: 'clId', label: 'Guild / Archive', type: 'text', placeholder: 'CLT-01', mono: true },
        { key: 'pplN', label: 'Apprentices, Elders & Citizens Engaged (#)', type: 'number', placeholder: '950', min: '10' },
        { key: 'flrUp', label: 'Meaningful Work & Nature Healing Lift (+%)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'linPct', label: 'Intergenerational Craft Lineage Retained %', type: 'number', placeholder: '94', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Human & Cultural Renewal Pillar', type: 'select', options: ['Urban-Rural Healing & Meaningful Flourishing', 'Youth Ecological Literacy & Master Apprenticeships', 'Agrarian Arts, Music, Film & Gratitude Festivals', 'Contemplative Ecology & Open Survival Archives'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Rural Alienation Cut, Craft Survival & Solidarity Rise)',
      title: 'Urban-Rural Estrangement %, Post-Program Disconnect %, Youth Eco-Literacy +% & Cultural Archive Open %',
      addLabel: 'Add Cultural & Wellbeing Audit',
      columns: [
        { key: 'wbId', label: 'Community / Cohort', type: 'text', placeholder: 'FLR-01', mono: true },
        { key: 'baseVal', label: 'Baseline Youth Rural Alienation / Craft Loss %', type: 'number', placeholder: '68', step: '2', min: '5' },
        { key: 'endVal', label: 'Renewed Guild & Eco-Literate Alienation %', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'ecoUp', label: 'Youth Ecological Stewardship Action (+%)', type: 'number', placeholder: '64', step: '2', min: '0' },
        { key: 'arcOk', label: 'Open-Knowledge Survival Archive Preservation %', type: 'number', placeholder: '100', step: '5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'pplN', label: 'Youth, Elders & Citizens in Cultural Renewal', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Urban-Rural Alienation & Craft Loss Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'flrUp', label: 'Mean Nature-Connected Human Flourishing Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'ecoUp', label: 'Mean Youth Stewardship Literacy Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Master Herders, Cheesemakers & Craft Elders', roleResponsibility: 'Mentoring paid multi-year apprentices in pasture reading, hoof care, & natural cheese art', coordinationCadence: 'Monthly' },
      { organization: 'Rural Film, Music & Harvest Festival Collectives', roleResponsibility: 'Celebrating agrarian gratitude, regenerative storytelling, and urban-rural solidarity yearly', coordinationCadence: 'Seasonal' },
      { organization: 'Open Civilizational Farming Archive Custodians', roleResponsibility: 'Recording resilient dryland, flood, fermentation, & seed-saving wisdom in durable open media', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Pay Rural Husbandry & Cheesemaking Apprentices Fair Living Stipends', description: 'Honor master-apprentice lineage with real dignified wages rather than unpaid internships.' },
      { label: 'Celebrate Rural Farming Culture Without Nostalgic Romanticism', description: 'Pair joyful music and harvest gratitude honestly with fair prices and modern clean barns.' },
      { label: 'Make Civilizational Survival & Farming Knowledge Permanently Open', description: 'Print durable paper manuals alongside digital archives so practical lore endures offline.' },
      { label: 'Welcome Burnt-Out Urban Youth into Restorative Land Stewardship', description: 'Design therapeutic agro-pastoral sanctuaries healing social isolation through living soil.' },
    ],
  },
  post_fossil_cooperative_commonwealth_trade_ai_stewards: {
    hypothesisLabel: 'Global Solidarity Networks, Holistic Ecological+Wellbeing Prosperity Indices, Ecological Reciprocity Global Trade Reform, Post-Fossil Rural Economies (Biogas, Solar, Biochar, Draft), Cooperative-Enterprise Universal Basic Services, Global South Redefining Food Systems, 50-Year Cross-Generational Impact Accounting, Cooperative Commonwealth Non-Exploitative Chains, Ethical AI Serving Stewards, Shared Water/Pastoral Peacebuilding & Whole Regeneratively Raised Human Nutrition Hypothesis',
    sampleALabel: 'Post-Fossil Biogas-Solar-Draft Economy / Ecological Reciprocity Trade Reform / Cooperative Commonwealth / Ethical AI Steward Tool / Pastoral Peacebuilding',
    sampleBLabel: 'Fossil Energy Independence 95%, Co-Op Commonwealth Margin Share >=75%, Pastoral Peace Trust 94% & Global South Agenda Co-Led',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Ecol. Econ. / J. Peasant Stud.' },
      { key: 'system', label: 'Post-Fossil / Commonwealth System', type: 'text', placeholder: 'Biogas+Draft / Reciprocity trade / UBS / Peace' },
      { key: 'metric', label: 'Prosperity & Justice Metric', type: 'text', placeholder: '50-yr impact / Wellbeing index / Fair trade' },
      { key: 'impact', label: 'Fossil Cut & Equity Δ', type: 'text', placeholder: 'Fossil -95%, Co-op >=75%, Peace 94%' },
      { key: 'gap', label: 'Structural Lock-In', type: 'text', placeholder: 'Extractive WTO & GDP myopia' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Post-Fossil Energy, Reciprocal Trade, UBS & Peace Corridors)',
      title: 'Region / Compact, Communities in Commonwealth, Fossil Cut %, Value Kept Rural % & Track',
      addLabel: 'Add Post-Fossil Commonwealth Model',
      columns: [
        { key: 'pfId', label: 'Commonwealth / Corridor', type: 'text', placeholder: 'PFE-01', mono: true },
        { key: 'comN', label: 'Solidarity Communities & Corridors (#)', type: 'number', placeholder: '84', min: '1' },
        { key: 'fosCut', label: 'Fossil Fuel & Chemical Independence %', type: 'number', placeholder: '94', step: '2', min: '20', max: '100' },
        { key: 'valPct', label: 'Cooperative Commonwealth Value Retained %', type: 'number', placeholder: '78', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Post-Fossil Commonwealth Track', type: 'select', options: ['Biogas, Solar, Biochar & Draft Post-Fossil Economy', 'Cooperative Commonwealth, UBS & 50-Yr Impact', 'Ecological Reciprocity Trade & Wellbeing Indices', 'Global South Thought, Ethical AI & Peacebuilding'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Exploitative Extraction Cut, Whole-Food Health & Peace Durability)',
      title: 'Extractive Value Loss %, Commonwealth Residual Loss %, Water/Pastoral Peace % & AI Steward Control %',
      addLabel: 'Add Structural Transformation Metric',
      columns: [
        { key: 'stId', label: 'Chain / Index', type: 'text', placeholder: 'CWL-26', mono: true },
        { key: 'baseVal', label: 'Extractive Commodity Margin Drain %', type: 'number', placeholder: '62', step: '2', min: '5' },
        { key: 'endVal', label: 'Cooperative Commonwealth Drain %', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'pceOk', label: 'Shared Water & Pastoral Peace Accord %', type: 'number', placeholder: '94', step: '2', min: '0', max: '100' },
        { key: 'aiOk', label: 'Appropriate Tech Serving Human Stewards %', type: 'number', placeholder: '98', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'comN', label: 'Commonwealth & Peacebuilding Corridors', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Extractive Commodity Margin Drain Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'fosCut', label: 'Mean Post-Fossil Village Energy Autonomy', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'pceOk', label: 'Mean Shared Water & Pastoral Peace Integrity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Global South Regenerative Agro-Thinkers', roleResponsibility: 'Authorship of tropical food-sovereignty, post-fossil, & holistic prosperity paradigms', coordinationCadence: 'Quarterly' },
      { organization: 'Cooperative Commonwealth & UBS Federations', roleResponsibility: 'Pooling biogas, dairy, & solar surpluses into universal clinics, schools, & elder care', coordinationCadence: 'Monthly' },
      { organization: 'Transboundary Pastoral Water Peace Councils', roleResponsibility: 'Co-managing shared dry-season wells & grazing corridors peacefully through climate stress', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Keep Appropriate AI Strictly Subservient to Human Stewards', description: 'Automate tedious paperwork and cooling control while honoring farmer ecological judgment.' },
      { label: 'Measure 50-Year Ecological + Wellbeing Returns Over Quarterly GDP', description: 'Retire extractive output metrics that count aquifer depletion as positive economic growth.' },
      { label: 'Reform Global Trade Around Ecological Reciprocity Rather Than Dumping', description: 'Stop subsidized industrial surpluses from crushing local Global South smallholder herds.' },
      { label: 'Treat Shared Pastoral Water Corridors as Active Peace Infrastructure', description: 'Invest in cooperative drought wells turning resource competition into cross-clan dialogue.' },
    ],
  },
  centennial_manifesto_unified_theory_legacy_governance: {
    hypothesisLabel: 'Universal Ethical Animal-Dignity/Soil/Farmer Charters, Perpetual Public-Interest Research Institutions, Ethical Philanthropy (Humility, Local Agency, Long Trust), Century-Scale Adaptive Climate Governance, Open Polymathic Agro-Ecologist Master Curricula, Perpetual Mission-Locked Philanthropic Estates, Synthesizing 4,000 Research Dimensions & The Centennial Manifesto for an Abundant, Net-Zero, Compassionate Agro-Pastoral Civilization Hypothesis',
    sampleALabel: 'Universal Soil-Animal-Farmer Charter / Mission-Locked Philanthropic Estate / Polymathic Agro-Ecologist Curriculum / 4,000-Dimension Unified Theory / Centennial Manifesto',
    sampleBLabel: '4,000 Research Dimensions Unified, 100-Yr Mission Lock 100%, Net-Zero Abatement Verified & Compassion-First Global Charter',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Charter', type: 'text', placeholder: 'e.g., Earth Charter / Elinor Ostrom / FAO' },
      { key: 'synth', label: 'Synthesis / Legacy Mechanism', type: 'text', placeholder: 'Unified theory / Mission lock / Centennial' },
      { key: 'domain', label: 'Systems Integrated', type: 'text', placeholder: '80 Clusters / Soil-Cow-Child-Energy-Data' },
      { key: 'impact', label: 'Civilizational North Star Δ', type: 'text', placeholder: '4,000 dims, Net-Zero, 100-yr mission' },
      { key: 'gap', label: 'Mission Drift Risk', type: 'text', placeholder: 'Founder exit & fragmented specialization' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Unified 4,000-Dimension Architecture, Mission Locks & Polymath Curricula)',
      title: 'Charter / Estate, Clusters Integrated, Mission-Lock Endurance %, Humility Audit % & Pillar',
      addLabel: 'Add Legacy & Unified Synthesis Pillar',
      columns: [
        { key: 'cnId', label: 'Institution / Pillar', type: 'text', placeholder: 'MNF-01', mono: true },
        { key: 'dimN', label: 'Research Dimensions Synthesized (#)', type: 'number', placeholder: '4000', min: '50' },
        { key: 'lckPct', label: '100-Year Mission-Lock Governance Integrity %', type: 'number', placeholder: '100', step: '2', min: '50', max: '100' },
        { key: 'humPct', label: 'Local-Agency Philanthropy Humility Score %', type: 'number', placeholder: '96', step: '2', min: '50', max: '100' },
        { key: 'kind', label: 'Centennial Legacy Domain', type: 'select', options: ['Universal Ethical Charter & Mission-Locked Estates', 'Perpetual Research Trusts & Adaptive Century Rule', 'Polymathic Agro-Ecologist Master Curricula', '4,000-Dimension Unified Theory & Manifesto'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Specialization Silo Closure, Adaptive Climate Fit & Mission Hold)',
      title: 'Siloed Fragmentation %, Unified Systems Coherence %, Polymath Readiness % & Net-Zero Abundance %',
      addLabel: 'Add Centennial Synthesis Metric',
      columns: [
        { key: 'snId', label: 'Synthesis / Estate', type: 'text', placeholder: 'UNI-4K', mono: true },
        { key: 'baseVal', label: 'Legacy Disciplinary Fragmentation Waste %', type: 'number', placeholder: '58', step: '2', min: '2' },
        { key: 'endVal', label: '80-Cluster Unified Systems Gap %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'plyOk', label: 'Polymathic Systems-Builder Curriculum Fit %', type: 'number', placeholder: '95', step: '2', min: '0', max: '100' },
        { key: 'abnOk', label: 'Net-Zero Compassionate Abundance Score %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'dimN', label: 'Unified Agro-Pastoral Research Dimensions', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Disciplinary Research Fragmentation Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'lckPct', label: 'Mean 100-Year Mission-Lock Integrity', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'abnOk', label: 'Mean Net-Zero & Compassion Synthesis Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Mission-Locked Philanthropic Stewardship Boards', roleResponsibility: 'Enforcing perpetual farmer-first golden-share vetoes protecting legacy farms forever', coordinationCadence: 'Annual' },
      { organization: 'Polymathic Agro-Ecologist Fellows & Universities', roleResponsibility: 'Teaching holistic mastery across rumen microbiology, solar engineering, soil C, & ethics', coordinationCadence: 'Quarterly' },
      { organization: 'Global Smallholder, Pastoralist & Child Councils', roleResponsibility: 'Holding sovereign moral compass over the 80-cluster 4,000-dimension research synthesis', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Lock Philanthropic Farms Permanently Against Corporate Mission Drift', description: 'Empower local farmers and independent elders with irrevocable golden-share veto rights.' },
      { label: 'Practice Humble Philanthropy Centering Smallholder Agency First', description: 'Measure donor success by communities’ growing self-reliance, never perpetual dependency.' },
      { label: 'Unite Soil, Cow, Child, Biogas, and Dignity as One Indivisible Whole', description: 'Refuse false trade-offs between net-zero climate stabilization and abundant rural nutrition.' },
      { label: 'Pass Every Knowledge Archive Freely to Future Generations', description: 'Dedicate all 4,000 dimensions openly toward a compassionate, fossil-free century ahead.' },
    ],
  },
};

export function buildCluster80Config(spec: Cluster80ConfigSpec): ProjectInstrumentConfig {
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
