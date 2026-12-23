import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster84Archetype =
  | 'agritourism_farm_parks_glamping_solar_cafes'
  | 'school_curricula_therapeutic_accessibility_museums'
  | 'culinary_cheese_gelato_trails_artisan_merch_ecommerce'
  | 'storytelling_documentaries_vr_ar_crowdfunding_artists'
  | 'agritourism_biosecurity_welfare_pokdarwis_blueprint';

export interface Cluster84ConfigSpec {
  slug: string;
  archetype: Cluster84Archetype;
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

const ARCHETYPES: Record<Cluster84Archetype, Tpl> = {
  agritourism_farm_parks_glamping_solar_cafes: {
    hypothesisLabel: 'Educational Regenerative Dairy Farm Parks, Farm-to-Table Agri-Tourism Business Models, Biogas-Solar Glamping Eco-Lodges, Open-Air Amphitheaters & Learning Centers, Solar-Powered Farm Cafes Serving 100% Estate Produce, Geopark-Village Livestock Synergies, Visitor Center Cooperative ROI & Carbon-Neutral Visitor Travel Offsetting Hypothesis',
    sampleALabel: 'Regenerative Dairy Farm Park / 100% Biogas-Solar Glamping Lodge / Open-Air Amphitheater / Solar Farm Cafe / Visitor Center ROI',
    sampleBLabel: 'Village Co-Op Revenue +48%, Visitor Center Payback 22 Mo, Tourists Offset 110% Carbon & Youth/Women Tourism Jobs Created',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Sustain. Tour. / Tour. Manag.' },
      { key: 'asset', label: 'Eco-Tourism Infrastructure', type: 'text', placeholder: 'Farm park / Biogas glamping / Solar cafe / Trail' },
      { key: 'multiplier', label: 'Village Homestay & Cafe Link', type: 'text', placeholder: 'Local guides / Artisans / On-site milk & veggies' },
      { key: 'roi', label: 'Revenue & Payback Δ', type: 'text', placeholder: 'Co-op rev +48%, Payback 22m, Net -C' },
      { key: 'gap', label: 'Tourism Risk', type: 'text', placeholder: 'Seasonality & outside resort profit leakage' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Farm Parks, Biogas Eco-Lodges, Solar Cafes & Geopark Synergies)',
      title: 'Hub / Park ID, Annual Visitors (#), Co-Op Revenue Lift +%, Carbon Offset Ratio % & Model',
      addLabel: 'Add Eco-Tourism Farm Infrastructure',
      columns: [
        { key: 'etId', label: 'Park / Lodge ID', type: 'text', placeholder: 'TUR-8401', mono: true },
        { key: 'visN', label: 'Annual Visitors & Eco-Guests (#)', type: 'number', placeholder: '14500', min: '50' },
        { key: 'revUp', label: 'Village Co-Op Net Revenue Lift (+%)', type: 'number', placeholder: '48', step: '2', min: '0' },
        { key: 'offPct', label: 'Visitor Travel Carbon Tree-Offset Ratio %', type: 'number', placeholder: '110', step: '5', min: '0', max: '200' },
        { key: 'kind', label: 'Regenerative Tourism Asset', type: 'select', options: ['Educational Dairy Farm Parks & Amphitheaters', '100% Biogas-Solar Eco-Lodges & Solar Farm Cafes', 'Farm-to-Table Business Models & Visitor Center ROI', 'Geoparks, Cultural Villages & Regional Corridors'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Outside Broker Leakage Cut, Homestay Multipliers & Local Job Retention)',
      title: 'Commodity-Only Margin %, Agri-Tourism Margin %, Homestay/Artisan Share % & Youth/Women Staff %',
      addLabel: 'Add Village Economic Multiplier Audit',
      columns: [
        { key: 'mlId', label: 'Village Hub', type: 'text', placeholder: 'VLG-T01', mono: true },
        { key: 'baseVal', label: 'Bulk Raw Milk Only Net Margin %', type: 'number', placeholder: '14', step: '1', min: '2' },
        { key: 'endVal', label: 'Integrated Dairy + Agri-Tourism Margin %', type: 'number', placeholder: '42', step: '2', min: '10' },
        { key: 'locPct', label: 'Tourism Revenue Kept by Village Families %', type: 'number', placeholder: '86', step: '2', min: '20', max: '100' },
        { key: 'ywPct', label: 'Guides & Hosts Held by Women & Rural Youth %', type: 'number', placeholder: '74', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'visN', label: 'Annual Visitors Experiencing Clean Farms', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Smallholder Cooperative Net Margin Expansion Δ' },
      { kind: 'avg', source: 'upstream', key: 'revUp', label: 'Mean Village Cooperative Revenue Gain', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'locPct', label: 'Mean Local Village Tourism Value Retention', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Tourism Collectives (Pokdarwis) & Homestays', roleResponsibility: 'Co-managing ticket revenues, village artisan craft stalls, & homestay warmth cleanly', coordinationCadence: 'Monthly' },
      { organization: 'Farm Cafe Chefs & Bio-Energy Stewards', roleResponsibility: 'Powering wood-oven cafes 100% on cattle biogas & solar arrays with zero single-use plastic', coordinationCadence: 'Monthly' },
      { organization: 'Regional Geopark & Tourism Authorities', roleResponsibility: 'Connecting eco-trails across volcanic hills, karst caves, and clean regenerative dairies', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Keep Eco-Tourism Revenues Owned by Local Village Co-Ops, Never Outside Chains', description: 'Avoid glossy resort investors displacing local herds or turning farmers into low-wage props.' },
      { label: 'Offset 100%+ of Visitor Transport Footprint Through Native Silvopastoral Trees', description: 'Plant verified agroforestry shade corridors matching guest arrival mileage.' },
      { label: 'Protect Working Cattle Quiet Rest Hours Outside Short Scheduled Viewing Times', description: 'Cap daily tourist waves cleanly so milking and rumination rhythms stay calm.' },
      { label: 'Serve Authentic 100% On-Site Produced Milk, Cheese, and Garden Produce', description: 'Prohibit factory-packaged snacks at regenerative farm cafes.' },
    ],
  },
  school_curricula_therapeutic_accessibility_museums: {
    hypothesisLabel: 'Interactive School Ecology-Milk-Empathy Field Curricula, Interactive Circular Museum Exhibits, Wheelchair-Accessible Farm Trails, Therapeutic Nature-Connection Care Visits, Food-Waste Reduction Among Urban Visitors, Illustrated Zero-Waste Children’s Books, Building Urban Support for Rural Subsidies & Youth Guide Employment Hypothesis',
    sampleALabel: 'School Ecology & Empathy Field Curricula / Circular Farm Museum Exhibits / Wheelchair-Friendly Trails / Therapeutic Care-Farms / City Food-Waste Drop',
    sampleBLabel: 'Student Empathy & Nutrition +62%, City Visitor Food Waste -34%, 100% Wheelchair Trail Access & Therapeutic Wellbeing +46%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Environ. Educ. Res. / Health Place' },
      { key: 'prog', label: 'Educational / Therapeutic Format', type: 'text', placeholder: 'School curriculum / Museum / Care farm / Storybook' },
      { key: 'audience', label: 'Visitor Group', type: 'text', placeholder: 'K-12 kids / Wheelchair users / Urban families' },
      { key: 'gain', label: 'Empathy, Waste & Health Δ', type: 'text', placeholder: 'Empathy +62%, Waste -34%, Wellbeing +46%' },
      { key: 'gap', label: 'Accessibility Gap', type: 'text', placeholder: 'Muddy paths bar elders & wheelchairs' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (School Visits, Circular Exhibits, Accessible Paths & Care-Farming)',
      title: 'Program / Site ID, Students & Guests (#), Empathy/Wellbeing Lift +%, Trail Access % & Focus',
      addLabel: 'Add Educational & Therapeutic Program',
      columns: [
        { key: 'edId', label: 'Program / Site ID', type: 'text', placeholder: 'EDU-01', mono: true },
        { key: 'stdN', label: 'Students, Seniors & Families Hosted (#/yr)', type: 'number', placeholder: '4800', min: '20' },
        { key: 'empUp', label: 'Ecological Empathy & Wellbeing Lift (+%)', type: 'number', placeholder: '58', step: '2', min: '0' },
        { key: 'accOk', label: 'Universal Wheelchair & Stroller Access %', type: 'number', placeholder: '100', step: '5', min: '20', max: '100' },
        { key: 'kind', label: 'Public Education & Healing Track', type: 'select', options: ['School Ecology, Milk & Animal Empathy Curricula', 'Circular Biogas-Soil Museums & Children’s Books', 'Wheelchair-Friendly Paths & Therapeutic Care-Farms', 'City Food-Waste Drop & Political Rural Support'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Urban Food-Waste Cut, Farm-Subsidy Support & Community School Fund)',
      title: 'Pre-Visit Household Waste %, Post-Visit Waste %, Urban Pro-Farmer Support % & School Revenue Share %',
      addLabel: 'Add Civic & Educational Outcome Metric',
      columns: [
        { key: 'cvId', label: 'Cohort / School', type: 'text', placeholder: 'SCH-01', mono: true },
        { key: 'baseVal', label: 'Pre-Visit Urban Household Food Waste %', type: 'number', placeholder: '29', step: '2', min: '2' },
        { key: 'endVal', label: 'Post-Farm-Immersion Food Waste %', type: 'number', placeholder: '16', step: '1', min: '0' },
        { key: 'polUp', label: 'Urban Voters Backing Rural Fair Subsidies %', type: 'number', placeholder: '84', step: '2', min: '20', max: '100' },
        { key: 'schPct', label: 'Eco-Tourism Net Proceeds Funding Village Schools %', type: 'number', placeholder: '20', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'stdN', label: 'Students & Families Engaged on Farms/Yr', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Urban Visitor Household Food Waste Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'empUp', label: 'Mean Empathy & Therapeutic Wellbeing Lift', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'polUp', label: 'Mean Urban Support for Fair Farm Policies', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'District K-12 Teachers & Farm Educators', roleResponsibility: 'Running hands-on soil, biogas, & respectful calf-care modules matched to school grades', coordinationCadence: 'Monthly' },
      { organization: 'Occupational Therapists & Disability Advocates', roleResponsibility: 'Ensuring wide firm non-slip boardwalks, shaded rest benches, & sensory herb gardens', coordinationCadence: 'Quarterly' },
      { organization: 'Village Primary School Committees', roleResponsibility: 'Auditing transparent 20% tourism revenue transfers upgrading rural classrooms & milk cups', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Design Every Educational Farm Trail for Full Wheelchair & Elder Access', description: 'Use compacted crushed-stone or recycled-timber paths so grandparents and wheelchair guests join.' },
      { label: 'Teach Children Gentle Respect for Sentient Cows, Never Rough Petting-Zoo Pulling', description: 'Supervise calm hand-feeding and quiet observation led by trained handlers.' },
      { label: 'Donate Tangible Eco-Tourism Ticket Percentages to Local Village Schools', description: 'Share tour prosperity visibly with neighboring rural children’s classrooms and kitchens.' },
      { label: 'Verify Zero Allergens and Clean Handwash Stations Before Child Dairy Tastings', description: 'Provide crisp sanitary wash sinks, parent allergen checks, and pasteurized warm milk.' },
    ],
  },
  culinary_cheese_gelato_trails_artisan_merch_ecommerce: {
    hypothesisLabel: 'Artisanal Cheese-Making & Gelato Workshops, Willingness-to-Pay Farm-Gate Premiums, Culinary Grass-Fed Beef Trails, Vegetable-Tanned Leather/Beeswax/Compost Farm Merch, Gastronomy Heritage Festivals, Rural Dairy Dessert Culinary Incubators, Online Farm E-Commerce Portals & Family Farm Preservation via Value-Add Hypothesis',
    sampleALabel: 'Artisanal Cheese & Gelato Workshops / Farm-Gate WTP Premium / Grass-Fed Culinary Trails / Leather-Compost Merch / Rural E-Commerce Portal',
    sampleBLabel: 'Visitor Dairy WTP Premium +45%, Workshop Net Margin 62%, Culinary Jobs +3.2× & 100% Family-Farm Succession Retained',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Int. J. Gastron. Food Sci. / Br. Food J.' },
      { key: 'craft', label: 'Culinary / Artisanal Value-Add', type: 'text', placeholder: 'Cheese/Gelato lab / Leather shop / Culinary trail' },
      { key: 'channel', label: 'Sales & Experience Channel', type: 'text', placeholder: 'Farm shop / Gastronomy fest / E-commerce' },
      { key: 'gain', label: 'WTP & Margin Δ', type: 'text', placeholder: 'WTP +45%, Margin 62%, Online repeat 54%' },
      { key: 'gap', label: 'Value-Add Barrier', type: 'text', placeholder: 'Lack of clean aging rooms & food branding' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cheese/Gelato Workshops, Culinary Trails, Farm Merch & E-Commerce)',
      title: 'Workshop / Brand ID, Artisans & Incubatees (#), Farm-Gate WTP Lift +%, Net Margin % & Track',
      addLabel: 'Add Artisanal Culinary & Creative Enterprise',
      columns: [
        { key: 'clId', label: 'Studio / Brand ID', type: 'text', placeholder: 'ART-01', mono: true },
        { key: 'artN', label: 'Rural Cheesemakers, Chefs & Artisans (#)', type: 'number', placeholder: '85', min: '2' },
        { key: 'wtpUp', label: 'Farm-Gate & Festival WTP Price Premium (+%)', type: 'number', placeholder: '45', step: '2', min: '0' },
        { key: 'mrgPct', label: 'Value-Add Artisanal Gross Margin %', type: 'number', placeholder: '62', step: '2', min: '10', max: '90' },
        { key: 'kind', label: 'Creative Dairy & Craft Economy Track', type: 'select', options: ['Artisanal Cheese, Gelato & Dessert Incubators', 'Grass-Fed Beef Trails & Gastronomy Festivals', 'Vegetable-Tanned Leather, Beeswax & Compost Shops', 'Direct Farm E-Commerce & Multi-Gen Preservation'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Raw-Milk Price Trap Cut, Direct Digital Repeat Buyers & Succession Hold)',
      title: 'Raw-Commodity Profit Share %, Value-Add Profit Share %, E-Commerce Repeat % & Youth Succession %',
      addLabel: 'Add Creative Value-Add Margin Metric',
      columns: [
        { key: 'vaId', label: 'Co-Op / Enterprise', type: 'text', placeholder: 'CRV-01', mono: true },
        { key: 'baseVal', label: 'Baseline Raw-Milk Processor Dependency %', type: 'number', placeholder: '88', step: '2', min: '10' },
        { key: 'endVal', label: 'Diversified Cheese-Merch-Trail Dependency %', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'repPct', label: 'Direct E-Commerce Customer Repeat Order %', type: 'number', placeholder: '54', step: '2', min: '0', max: '100' },
        { key: 'sucPct', label: 'Next-Gen Family Farm Succession Rate %', type: 'number', placeholder: '92', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'artN', label: 'Rural Cheesemakers, Chefs & Artisans Trained', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Raw Milk Monopoly Buyer Dependency Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'wtpUp', label: 'Mean On-Farm & Trail WTP Price Premium', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'sucPct', label: 'Mean Multi-Gen Farm Succession Hold', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Youth Culinary & Cheese Artisans', roleResponsibility: 'Crafting tropical buffalo-cow mozzarella, spiced gelato, & kefir cleanly on-farm', coordinationCadence: 'Monthly' },
      { organization: 'Vegetable-Tannery & Compost-Craft Guilds', roleResponsibility: 'Using mimosa bark & zero-chrome methods turning hides into heirloom farm bags', coordinationCadence: 'Quarterly' },
      { organization: 'Regional Gastronomy Chefs & E-Commerce Curators', roleResponsibility: 'Running farm-to-restaurant tasting trails and insulated nationwide cold-box delivery', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Eliminate Toxic Chromium Salts from Artisanal Farm Leather Merch', description: 'Require 100% biodegradable plant-tannin leather craft protecting village streams.' },
      { label: 'Credit Named Rural Cheese & Dessert Makers Visibly on Every Package', description: 'Build proud personal artisan reputations rather than hiding rural women behind corporate logos.' },
      { label: 'Enforce Strict Cold-Chain & Allergen Labeling in Farm E-Commerce Boxes', description: 'Keep direct courier cheese and beef boxes impeccably safe from barn gate to kitchen.' },
      { label: 'Keep Rural Culinary Incubator Kitchens Accessible Without Heavy Rent', description: 'Share co-op pasteurizers and stainless aging caves affordably with first-time founders.' },
    ],
  },
  storytelling_documentaries_vr_ar_crowdfunding_artists: {
    hypothesisLabel: 'Philanthropic Documentary Storytelling, Global Donor 360-VR Remote Farm Tours, "Adopt-a-Calf" Experiential Memberships, Youth Content-Creator Fellowships, Reframing Smallholders as Climate Heroes, Mobile AR Farm Trail Signs, Live-Streamed Milestone Crowdfunding, Farm Artist Residencies, Ethical Dignity Photography Guidelines, Podcast & YouTube Farmer Knowledge & Physical Bio-Brick Donor Walls Hypothesis',
    sampleALabel: 'Documentary & Climate-Hero Storytelling / 360-VR Global Donor Tours / Adopt-a-Calf Memberships / AR Trail Signs / Youth Creator Fellowships',
    sampleBLabel: 'Philanthropic Conversion +3.8×, Monthly Recurring Adopt-a-Calf Retention 91%, Youth Creator Reach 2.4M & 100% Consent Ethics',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nonprofit Manag. Leadersh. / Media Cult. Soc.' },
      { key: 'medium', label: 'Media / VR / Art Format', type: 'text', placeholder: '360-VR tour / Doc film / AR trail / Podcast' },
      { key: 'engagement', label: 'Donor & Public Metric', type: 'text', placeholder: 'Recurring retention / Reach / Consent audit' },
      { key: 'lift', label: 'Philanthropy & Reach Δ', type: 'text', placeholder: 'Conversion x3.8, Retain 91%, 2.4M views' },
      { key: 'gap', label: 'Media Pitfall', type: 'text', placeholder: 'Poverty-porn imagery stripping dignity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (VR Donor Tours, Adopt-a-Calf, Youth Creators, Podcasts & Artist Residencies)',
      title: 'Campaign / Media ID, Donors & Learners Reached (#), Conversion Lift (x), Retention % & Track',
      addLabel: 'Add Storytelling & Digital Engagement Campaign',
      columns: [
        { key: 'mdId', label: 'Media / Campaign ID', type: 'text', placeholder: 'STR-01', mono: true },
        { key: 'rchN', label: 'Active Donors, Members & Subscribers (#)', type: 'number', placeholder: '3400', min: '20' },
        { key: 'cnvX', label: 'Donor Conversion or Trust Lift Multiple (x)', type: 'number', placeholder: '3.8', step: '0.2', min: '1' },
        { key: 'retPct', label: '12-Month Recurring Adopt-a-Calf Retention %', type: 'number', placeholder: '91', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Storytelling & Creative Media Format', type: 'select', options: ['Documentary Films, Podcasts & Climate-Hero Stories', '360-VR Donor Tours & Live Milestone Crowdfunding', 'Adopt-a-Calf Memberships & Bio-Brick Donor Walls', 'Youth Creators, AR Trail Signs & Artist Residencies'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fundraising Cost Cut, Consent Dignity & Brand Equity Durability)',
      title: 'Legacy Grant-Chasing Overhead %, Digital Media Cost %, Consent Audit % & Farmer Pride Lift +%',
      addLabel: 'Add Philanthropic Storytelling Impact Metric',
      columns: [
        { key: 'phId', label: 'Foundation / Channel', type: 'text', placeholder: 'MED-01', mono: true },
        { key: 'baseVal', label: 'Legacy Gala / Mailer Fundraising Cost Ratio %', type: 'number', placeholder: '32', step: '2', min: '5' },
        { key: 'endVal', label: 'VR + Storytelling Recurring Fundraising Cost %', type: 'number', placeholder: '7', step: '1', min: '1' },
        { key: 'cnsOk', label: 'Dignified Informed-Consent Visual Compliance %', type: 'number', placeholder: '100', step: '1', min: '50', max: '100' },
        { key: 'prdUp', label: 'Farmer Self-Esteem & Community Pride Lift (+%)', type: 'number', placeholder: '64', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'rchN', label: 'Recurring Donors & Public Supporters', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Philanthropic Fundraising Cost Ratio Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'cnvX', label: 'Mean Donor Conversion Lift (VR & Story)', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'cnsOk', label: 'Mean Ethical Consent Visual Compliance', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Youth Content-Creator Fellows', roleResponsibility: 'Filming smart biogas, grazing, & science stories with pride from inside their own villages', coordinationCadence: 'Monthly' },
      { organization: 'Ethical Photographers, Podcasters & Artists-in-Residence', roleResponsibility: 'Translating soil carbon & pastoral music into vivid works respecting subjects always', coordinationCadence: 'Seasonal' },
      { organization: '360-VR & AR Educational Trail Developers', roleResponsibility: 'Connecting faraway institutional donors virtually to real cows, milk labs, & calves', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Strictly Ban "Poverty Porn" Imagery in Philanthropic Cattle Campaigns', description: 'Portray smallholders as skilled innovators and stewards rather than helpless victims.' },
      { label: 'Guarantee Written/Audio Consent & Story Approval Before Publishing Photos', description: 'Give participating families full editorial veto over portraits and personal stories.' },
      { label: 'Pay Youth Village Videographers and Visiting Rural Artists Fairly', description: 'Reject uncompensated "exposure" fellowships in favor of sustainable creative income.' },
      { label: 'Keep Live-Streamed Calving & Harvest Feeds Non-Intrusive for Animals', description: 'Use quiet low-light fixed cameras rather than bright camera crews inside calving pens.' },
    ],
  },
  agritourism_biosecurity_welfare_pokdarwis_blueprint: {
    hypothesisLabel: 'Tourist-to-Herd Biosecurity & Zoonotic Quarantine Safeguards, Animal-Welfare Tourist Carrying Capacity Caps, Pokdarwis Village-Owned Tourism Governance, Public-Private Dairy Tourism Corridors, Zero-Waste Agricultural Fair Event Standards, Ethical Regenerative Farm Certification, Long-Term Philanthropic-Hospitality Brand Equity, Open-Source Tourism Co-Op Business Plans & Master Agri-Tourism Blueprint Hypothesis',
    sampleALabel: 'Tourist Biosecurity Boot-Dips / Welfare Visitor Capacity Caps / Pokdarwis Governance / Zero-Waste Agri-Fairs / Open Tourism Business Plans',
    sampleBLabel: 'Zero Tourist-Borne Herd Outbreaks, Cortisol Welfare Unchanged, Event Landfill Waste -94% & 100% Co-Op Replication Ready',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Prev. Vet. Med. / J. Clean. Prod.' },
      { key: 'rule', label: 'Biosecurity / Governance Standard', type: 'text', placeholder: 'Boot-dip airlock / Carrying cap / Pokdarwis / Cert' },
      { key: 'audit', label: 'Welfare & Waste Metric', type: 'text', placeholder: 'FMD block / Cortisol / Event waste / Brand trust' },
      { key: 'impact', label: 'Safety & Zero-Waste Δ', type: 'text', placeholder: '0 outbreaks, Waste -94%, Trust 97%' },
      { key: 'gap', label: 'Operational Risk', type: 'text', placeholder: 'Unchecked bus crowds stressing calves' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Biosecurity Airlocks, Carrying Caps, Pokdarwis & Zero-Waste Fairs)',
      title: 'Standard / Site ID, Hubs Audited (#), Biosecurity & Welfare Score %, Fair Waste Diverted % & Track',
      addLabel: 'Add Governance & Biosecurity Standard',
      columns: [
        { key: 'agId', label: 'Protocol / Hub ID', type: 'text', placeholder: 'GOV-8401', mono: true },
        { key: 'hubN', label: 'Certified Eco-Farms & Fairs Audited (#)', type: 'number', placeholder: '28', min: '1' },
        { key: 'bioOk', label: 'Tourist Biosecurity & Calf-Stress Compliance %', type: 'number', placeholder: '99', step: '1', min: '50', max: '100' },
        { key: 'wstPct', label: 'Zero-Waste Exhibition Compost & Reuse %', type: 'number', placeholder: '94', step: '2', min: '20', max: '100' },
        { key: 'kind', label: 'Eco-Tourism Safety & Governance Track', type: 'select', options: ['Tourist Biosecurity Airlocks & Animal Welfare Caps', 'Pokdarwis Governance & Public-Private Corridors', 'Zero-Waste Agri-Fairs & Ethical Farm Certification', 'Brand Equity, Open Business Plans & Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Landfill Event Waste Cut, Visitor Disease Exposure Drop & Trust Equity)',
      title: 'Unregulated Exposure / Waste %, Controlled Residual %, Donor-Guest Brand Trust % & Co-Op Plan Reuse',
      addLabel: 'Add Eco-Tourism Safety Audit',
      columns: [
        { key: 'sfId', label: 'Facility / Fair', type: 'text', placeholder: 'SEC-01', mono: true },
        { key: 'baseVal', label: 'Uncontrolled Fair Plastic / Biosecurity Risk %', type: 'number', placeholder: '76', step: '2', min: '5' },
        { key: 'endVal', label: 'Certified Zero-Waste Airlock Residual Risk %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'trnOk', label: 'Donor & Guest Ethical Brand Trust Score %', type: 'number', placeholder: '97', step: '1', min: '50', max: '100' },
        { key: 'repN', label: 'Co-Ops Launching Open-Source Tourism Plans (#)', type: 'number', placeholder: '22', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hubN', label: 'Certified Safe Dairy Eco-Farms & Fairs', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Tourist Biosecurity & Event Plastic Risk Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'bioOk', label: 'Mean Herd Biosecurity & Welfare Compliance', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'trnOk', label: 'Mean Guest & Philanthropic Brand Equity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Farm Veterinarians & Biosecurity Hosts', roleResponsibility: 'Enforcing 14-day overseas-farm travel blocks, boot dips, & glass-barrier viewing halls', coordinationCadence: 'Monthly' },
      { organization: 'Pokdarwis Village Boards & Fair Organizers', roleResponsibility: 'Enforcing banana-leaf/reusable cutlery mandates and compostable stall sorting at fairs', coordinationCadence: 'Seasonal' },
      { organization: 'Regenerative Hospitality Certifiers', roleResponsibility: 'Auditing carrying capacities, fair worker pay, & authentic educational rigor annually', coordinationCadence: 'Annual' },
    ],
    defaultEthics: [
      { label: 'Require Mandatory Shoe Disinfection & Clean Overalls Before Any Barn Zone', description: 'Protect vulnerable dairy herds strictly against tourist-carried FMD or enteric pathogens.' },
      { label: 'Enforce Hard Daily Tourist Headcounts Centered on Cattle Stress Budgets', description: 'Never overcrowd milking parlors or chase resting calves for tourist selfies.' },
      { label: 'Ban Disposable Bottled Water and Foam Plates at Agricultural Festivals', description: 'Supply clean water-refill stations and washable metal/leaf plates across every fairground.' },
      { label: 'Release Open-Source Eco-Tourism Financial & Biosecurity Kits Freely', description: 'Help small rural dairy co-ops capture creative hospitality income without guesswork.' },
    ],
  },
};

export function buildCluster84Config(spec: Cluster84ConfigSpec): ProjectInstrumentConfig {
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
