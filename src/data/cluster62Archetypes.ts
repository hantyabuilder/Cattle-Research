import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster62Archetype =
  | 'holistic_grazing_shrubs_fire_bomas'
  | 'sand_dams_solar_wind_desalination'
  | 'cactus_halophytes_pods_hay_licks'
  | 'satellite_ndvi_vouchers_insurance_apps'
  | 'tenure_elders_conflict_pastoral_blueprint';

export interface Cluster62ConfigSpec {
  slug: string;
  archetype: Cluster62Archetype;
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

const ARCHETYPES: Record<Cluster62Archetype, Tpl> = {
  holistic_grazing_shrubs_fire_bomas: {
    hypothesisLabel: 'Holistic Planned Grazing, Savanna Wildfires, Bush Encroachment, Multi-Species Browsers, Hoof Crust-Breaking, Portable Solar Fences, Night Kraaling, Predator Bomas, Invasive Grasses & Wildlife Corridors Hypothesis',
    sampleALabel: 'Planned Grazing / Wildfire Fuel / Bush Creep / Goat Browsers / Hoof Crust / Portable Fence / Night Kraals / Predator Bomas / Wildlife Corridors',
    sampleBLabel: 'Bare Soil & Wildfire Fuel Cut %, Recovery 90–150 d, Crop Grain 2.1× & Predator Attack -96%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Rangel. Ecol. Manag.' },
      { key: 'method', label: 'Grazing / Fire / Boma', type: 'text', placeholder: 'Holistic / Goat / Boma / Kraal' },
      { key: 'climate', label: 'Arid Zone mm', type: 'text', placeholder: '250–650 mm rain/y' },
      { key: 'effect', label: 'Savanna Δ', type: 'text', placeholder: '-68% bare, +55% grass' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Water / fence labor' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Savanna Paddocks & Herd Blocks)',
      title: 'Range Block, Hectares, Rest Recovery Days & Management Track',
      addLabel: 'Add Savanna Block',
      columns: [
        { key: 'sbId', label: 'Range / Kraal', type: 'text', placeholder: 'SAV-01', mono: true },
        { key: 'haN', label: 'Savanna Area (ha)', type: 'number', placeholder: '450', step: '25', min: '1' },
        { key: 'rstD', label: 'Recovery Rest (d)', type: 'number', placeholder: '120', step: '10', min: '15' },
        { key: 'covPct', label: 'Perennial Cover %', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Ecology Practice', type: 'select', options: ['Holistic Planned Grazing & Solar Fences', 'Wildfire Fuel Reduction / Invasive Grasses', 'Multi-Species Browsers (Cattle + Goats)', 'Night-Kraal Crop Fertility / Wildlife Bomas'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Desertification, Fire & Wildlife)',
      title: 'Continuous Bare/Fuel %, Holistic Rate %, Soil Infil. × & Predation/Crop Gain',
      addLabel: 'Add Transect Audit',
      columns: [
        { key: 'trId', label: 'Dry Season / Yr', type: 'text', placeholder: 'DRY-03', mono: true },
        { key: 'baseVal', label: 'Baseline Bare/Fuel/Loss %', type: 'number', placeholder: '62', step: '1', min: '1' },
        { key: 'endVal', label: 'Planned Savanna %', type: 'number', placeholder: '14', step: '1', min: '0' },
        { key: 'infX', label: 'Rain Infiltration (×)', type: 'number', placeholder: '3.1', step: '0.2', min: '0.5' },
        { key: 'bioAdd', label: 'Grass / Grain Gain (+%)', type: 'number', placeholder: '58', step: '2' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Restored Savanna Area', unit: ' ha', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'covPct', label: 'Mean Perennial Grass Cover', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Bare Soil & Wildfire Fuel Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'infX', label: 'Mean Rainfall Infiltration', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Savanna Pastoralist Herding Teams', roleResponsibility: 'Shifting 30-min portable solar fences and rotating multi-species herds gently', coordinationCadence: 'Weekly' },
      { organization: 'Dryland Cropland & Village Councils', roleResponsibility: 'Coordinating overnight mobile manure kraaling across fallow millet/maize fields', coordinationCadence: 'Monthly' },
      { organization: 'Savanna Wildlife Coexistence Rangers', roleResponsibility: 'Deploying flashing-light predator bomas and wire-free smooth fence corridors', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Protect Wild Carnivores Without Poison', description: 'Deploy strobe-lit portable night bomas rather than lethal predator baits.' },
      { label: 'Match Grazing Recovery to True Rain Timing', description: 'Extend dry-month paddock rest to 120–150 days protecting perennial grass crowns.' },
      { label: 'Keep Wildlife Corridors Unfenced & Open', description: 'Use temporary solar polywire and high top-strands allowing native migration.' },
      { label: 'Honor Night-Kraal Agreements Fairly', description: 'Ensure pastoralists receive clean crop-stubble access and water in return for dung.' },
    ],
  },
  sand_dams_solar_wind_desalination: {
    hypothesisLabel: 'Subsurface Sand Dams, Smart Solar Bores, Savanna Windmills, Demi-Lune Earthworks, Brackish Solar Stills, Dry-Zone Biogas, Watershed Recharge & Tree-Shade Water Savings Hypothesis',
    sampleALabel: 'Sand Dams / Solar Bore Sensors / Windmills / Demi-Lunes / Brackish Stills / Arid Biogas / Spring Recharge / Shade -20% Water',
    sampleBLabel: 'Evaporation 0%, Dry-Season Water 210 d, TDS <1,500 ppm & Drinking Demand -22%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Agric. Water Manag. / J. Hydrol.' },
      { key: 'infra', label: 'Water / Shade Tech', type: 'text', placeholder: 'Sand Dam / Wind / Still / Shade' },
      { key: 'storage', label: 'Capacity / Spec', type: 'text', placeholder: '40 m3/d / TDS <1.5k / 210d' },
      { key: 'gain', label: 'Dry Security Δ', type: 'text', placeholder: '0% evap, -22% drink' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Siltation / salinity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dryland Water, Earthworks & Shade)',
      title: 'Catchment / Well, Dry Storage m3/d or k, Water Hold Days & Tech Track',
      addLabel: 'Add Dryland Water Hub',
      columns: [
        { key: 'dwId', label: 'Dam / Bore', type: 'text', placeholder: 'WAT-01', mono: true },
        { key: 'capM3', label: 'Dry Storage / Flow (m3/d)', type: 'number', placeholder: '45', step: '5', min: '1' },
        { key: 'dryD', label: 'Dry-Season Days Met', type: 'number', placeholder: '200', step: '10', min: '10' },
        { key: 'evZero', label: 'Loss-Free / TDS Pass %', type: 'number', placeholder: '96', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Hydrology Tech', type: 'select', options: ['Subsurface Sand Dams & Rock Catchments', 'Solar Bore Sensors & Multi-Blade Windmills', 'Demi-Lune Bunds & Watershed Recharge', 'Brackish Solar Stills / Arid Biogas / Shade'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Aquifer Recharge & Water Savings)',
      title: 'Pre-Project Haul/Evap Loss, Restored Loss, Herd Drink Cut % & Runoff Gain',
      addLabel: 'Add Dry-Season Audit',
      columns: [
        { key: 'daId', label: 'Drought Yr / Site', type: 'text', placeholder: 'DRY-26', mono: true },
        { key: 'baseVal', label: 'Baseline TDS / Evap / Haul', type: 'number', placeholder: '6200', step: '100', min: '1' },
        { key: 'endVal', label: 'Desalted / Sand-Dam Out', type: 'number', placeholder: '1150', step: '50', min: '0' },
        { key: 'cutPct', label: 'Shade / Biogas H2O Cut %', type: 'number', placeholder: '24', step: '1', min: '0', max: '100' },
        { key: 'sprAdd', label: 'Baseflow / Biomass (+%)', type: 'number', placeholder: '140', step: '10', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'capM3', label: 'Daily Dry-Range Water', unit: ' m3/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'dryD', label: 'Mean Dry-Season Coverage', unit: ' d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Salinity / Evap / Haul Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'cutPct', label: 'Mean Herd Water Saved', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Village Sand-Dam & Demi-Lune Crews', roleResponsibility: 'Building masonry sand-storage river weirs and crescent monsoon catchment pockets', coordinationCadence: 'Quarterly' },
      { organization: 'Dryland Blacksmith & Solar Pump Guilds', roleResponsibility: 'Servicing 30-year galvanized windmills, ultrasonic trough sensors, and brackish stills', coordinationCadence: 'Monthly' },
      { organization: 'Watershed Hydrology Monitors', roleResponsibility: 'Tracking aquifer piezometers, seasonal spring flow recovery, and zero bore drawdown', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Stop Over-Pumping Fossil Desert Aquifers', description: 'Fit ultrasonic trough float sensors and monitor groundwater drawdown strictly.' },
      { label: 'Share Sand Dams with Village Households', description: 'Co-design clean infiltration galleries supplying family drinking needs first.' },
      { label: 'Plant Shade Trees Along Every Trough', description: 'Cut herd daily water thirst 20% naturally via cool silvopastoral tree canopies.' },
      { label: 'Use Repairable Non-Theft Wind Hardware', description: 'Train local blacksmiths to service piston wells keeping ranges resilient without fuel.' },
    ],
  },
  cactus_halophytes_pods_hay_licks: {
    hypothesisLabel: 'Cenchrus/Stylosanthes, Spineless Opuntia Cactus, Urea-Molasses-Biochar Licks, Solar Hay Balers, Faidherbia Pods, Arid Ethnovet, Atriplex Saltbush, Tree Pods, Dung-Ash Compost & Native Grass Seed Banks Hypothesis',
    sampleALabel: 'Cenchrus-Stylo / Spineless Cactus / Biochar Lick / Solar Hay / Faidherbia Pods / Arid Ethnovet / Atriplex / Tree Pods / Seed Banks',
    sampleBLabel: 'Crude Protein 14–22%, Dry Drinking Cut 65%, Herd Weight Loss 0% & Seed Bank Germination 84%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci. / J. Arid Environ.' },
      { key: 'feed', label: 'Arid Feed / Seed', type: 'text', placeholder: 'Opuntia / Atriplex / Faidherbia' },
      { key: 'quality', label: 'CP / Moisture Spec', type: 'text', placeholder: '22% CP pods / 88% H2O' },
      { key: 'thrift', label: 'Dry Weight / Worm Δ', type: 'text', placeholder: '0% loss, -65% H2O' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Germination / bloat' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Dryland Fodder Banks & Feed Processing)',
      title: 'Feed Bank / Nursery, Yield tDM/ha or Tons, Crude Protein % & Track',
      addLabel: 'Add Dryland Fodder Bank',
      columns: [
        { key: 'dfId', label: 'Bank / Plot', type: 'text', placeholder: 'DRY-01', mono: true },
        { key: 'tDm', label: 'Dry Reserve (tDM or t)', type: 'number', placeholder: '32', step: '2', min: '0.5' },
        { key: 'cpPct', label: 'Crude Protein %', type: 'number', placeholder: '17.5', step: '0.5', min: '2', max: '35' },
        { key: 'grmPct', label: 'Survival / Germ. %', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Dry Feed Pillar', type: 'select', options: ['Spineless Opuntia / Atriplex Halophytes', 'Cenchrus-Stylo / Solar Hay Bales / Seed Bank', 'Faidherbia, Acacia & Prosopis Pod Meals', 'Urea-Biochar Licks / Ethnovet / Dung-Ash'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Dry-Season Thrift & Cost)',
      title: 'Dry-Season Weight/Parasite Loss, Supplemented Gain, Drink Cut % & Cost',
      addLabel: 'Add Feeding Trial',
      columns: [
        { key: 'ftId', label: 'Dry Month / Lot', type: 'text', placeholder: 'OCT-L2', mono: true },
        { key: 'baseVal', label: 'Unsuppl. Wt/FEC Loss', type: 'number', placeholder: '22', step: '1', min: '1' },
        { key: 'endVal', label: 'Dry-Bank Fed Loss %', type: 'number', placeholder: '1.5', step: '0.5', min: '0' },
        { key: 'h2oCut', label: 'Water / Drug Cost Cut %', type: 'number', placeholder: '64', step: '1', min: '0', max: '100' },
        { key: 'adgG', label: 'Dry-Season ADG (g/d)', type: 'number', placeholder: '380', step: '20' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'tDm', label: 'Dry-Season Feed Banks', unit: ' t', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'cpPct', label: 'Mean Bank Crude Protein', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Dry Weight / Parasite Loss Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adgG', label: 'Mean Dry-Season Cattle ADG', unit: ' g/d', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Women’s Native Grass Seed & Hay Co-Ops', roleResponsibility: 'Harvesting wet-season Cenchrus/Stylo surplus bales and coating drought grass seeds', coordinationCadence: 'Monthly' },
      { organization: 'Arid Cactus & Pod Mill Operators', roleResponsibility: 'Hammer-milling Acacia/Prosopis pods (0% weed seed spread) and chopping cactus pads', coordinationCadence: 'Monthly' },
      { organization: 'Pastoral Ethnoveterinary Healers', roleResponsibility: 'Standardizing aloe/tannin botanical deworming and biochar urea-molasses bricks', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Crush Invasive Tree Seeds Before Feeding', description: 'Hammer-mill Prosopis and Acacia pods finely so livestock dung stops spreading thorns.' },
      { label: 'Blend High-Salt Atriplex Safely', description: 'Keep halophyte saltbush <=30% dry matter alongside fresh water or succulent cactus.' },
      { label: 'Share Native Seed Banks Locally First', description: 'Reward women seed collectors fairly ahead of commercial landscape resale.' },
      { label: 'Validate Herbal Ethnoveterinary Dosing', description: 'Document safe botanical wormer thresholds avoiding livestock plant toxicity.' },
    ],
  },
  satellite_ndvi_vouchers_insurance_apps: {
    hypothesisLabel: 'Satellite NDVI Drought Apps, Early Destocking Auctions, Tick Seasonality, Parametric Drought Micro-Insurance, Mobile Nomad Vet/AI Clinics, GPS Anti-Rustling Collars, Cash-for-Fodder Vouchers & Phone Ground-Cover AI Hypothesis',
    sampleALabel: 'Satellite NDVI App / Early Destock / Strategic Ticks / Drought Insurance / Mobile AI Rig / Anti-Theft GPS / Cash-Fodder Voucher / Phone Cover AI',
    sampleBLabel: 'March & Mortality Cut 62–80%, Payout 10 d, Recovery 95% & Pre-Drought Price 2.5×',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Remote Sens. / World Dev.' },
      { key: 'digital', label: 'Forecast / FinTech', type: 'text', placeholder: 'NDVI / IBLI / Voucher / GPS' },
      { key: 'reach', label: 'Pastoral Scale', type: 'text', placeholder: '500–12,000 herds' },
      { key: 'gain', label: 'Survival / Price Δ', type: 'text', placeholder: '-62% mort, 2.5× price' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Basis risk / cell signal' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Telemetry, Insurance & Nomad Mobile Units)',
      title: 'Zone / Rig, Herds Covered, Trigger/Collar Accuracy % & Digital Track',
      addLabel: 'Add Pastoral Digital Hub',
      columns: [
        { key: 'pdId', label: 'Zone / Clinic', type: 'text', placeholder: 'PAS-01', mono: true },
        { key: 'hrdN', label: 'Herds Protected (#)', type: 'number', placeholder: '420', min: '1' },
        { key: 'accPct', label: 'AI / Satellite / Collar %', type: 'number', placeholder: '93', step: '1', min: '0', max: '100' },
        { key: 'payD', label: 'Alert / Payout Speed (d)', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'kind', label: 'Resilience Tool', type: 'select', options: ['NDVI Drought Apps & Phone Cover AI', 'Parametric Insurance & Cash-Fodder Vouchers', 'Early Destocking & Mobile Nomad Vet/AI', 'LoRa Anti-Rustling Collars & Tick Timing'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Drought Losses & Recovery)',
      title: 'Unwarned Drought Loss %, Anticipatory Protected Loss %, Price × & Herd Saved',
      addLabel: 'Add Drought Cycle Audit',
      columns: [
        { key: 'dcId', label: 'Drought Event', type: 'text', placeholder: 'ELN-26', mono: true },
        { key: 'baseVal', label: 'Uninsured Herd Mort. %', type: 'number', placeholder: '38', step: '1', min: '1' },
        { key: 'endVal', label: 'Anticipatory Trigger %', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'prcX', label: 'Early Destock Price (×)', type: 'number', placeholder: '2.4', step: '0.2', min: '1' },
        { key: 'cowSav', label: 'Core Cows Saved (#)', type: 'number', placeholder: '1850', step: '50', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Pastoral Herds Covered', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'accPct', label: 'Mean Forecast & Collar Acc.', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drought Herd Mortality Cut Δ' },
      { kind: 'sum', source: 'downstream', key: 'cowSav', label: 'Breeding Cows Preserved', unit: '', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Pastoral Early-Warning & Insurance Hubs', roleResponsibility: 'Triggering 10-day mobile cash-for-fodder payouts off verified dry NDVI thresholds', coordinationCadence: 'Monthly' },
      { organization: 'Off-Road Nomad Vet & AI Units', roleResponsibility: 'Running 4x4 solar-LN2 calving clinics, strategic wet-onset dipping, and GPS collars', coordinationCadence: 'Monthly' },
      { organization: 'Regional Early-Destock Livestock Buyers', roleResponsibility: 'Paying guaranteed pre-drought floor prices ahead of emaciated distress crashes', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Audit Satellite Basis Risk Transparently', description: 'Verify index triggers against ground phone photos so dry pockets never get missed.' },
      { label: 'Design Apps Offline in Local Dialects', description: 'Cache range maps and ground-cover AI cleanly without pricey mobile data bills.' },
      { label: 'Protect Pastoral GPS Location Privacy', description: 'Keep collar grazing tracks strictly within community security councils.' },
      { label: 'Trigger Fodder Aid Before Emaciation', description: 'Act on 60-day drought alerts instead of late post-dieoff food drops.' },
    ],
  },
  tenure_elders_conflict_pastoral_blueprint: {
    hypothesisLabel: 'Mamar/Lar Reserves, Waterhole Peace, Ongole/Madura Water Thrift, Mobile Abattoirs, Deep Savanna SOC, Women Dry Leaders, 2050 Aridification, Customary Tenure, Sedentarization, Delta Feed Corridors, Elder Sasi Bans, Range Carbon, Dialect Videos & Blueprint Hypothesis',
    sampleALabel: 'Mamar Reserves / Waterhole Peace / Native Drought Breeds / Mobile Abattoir / Women Dryland / Customary Tenure / Elder Sasi / Delta Feed / Dialect Video / Master',
    sampleBLabel: 'Customary Compliance 96%, Waterhole Clashes -90%, Dry Survival 97% & Mobile Shrink 0%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Pastor. Res. / Ecol. Soc.' },
      { key: 'institution', label: 'Commons / Blueprint', type: 'text', placeholder: 'Mamar / Sasi / Mobile / Tenure' },
      { key: 'scale', label: 'Pastoral Scope', type: 'text', placeholder: '10–80 villages / 50k ha' },
      { key: 'gain', label: 'Peace / Resilience Δ', type: 'text', placeholder: '96% rule, -90% clash' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Open-access grab' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Customary Reserves, Tenure & Corridors)',
      title: 'Territory / Council, Families Reached, Sasi/Tenure Compliance % & Pillar',
      addLabel: 'Add Pastoral Council',
      columns: [
        { key: 'pcId', label: 'Mamar / Council', type: 'text', placeholder: 'MAM-01', mono: true },
        { key: 'famN', label: 'Pastoral Homes (#)', type: 'number', placeholder: '260', min: '1' },
        { key: 'sasiPct', label: 'Sasi / Tenure Comply %', type: 'number', placeholder: '96', step: '0.5', min: '0', max: '100' },
        { key: 'wmnPct', label: 'Women & Youth Role %', type: 'number', placeholder: '52', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Governance Track', type: 'select', options: ['Customary Mamar/Lar & Elder Sasi Bans', 'Customary Land Tenure & Waterhole Peace', 'Mobile Abattoirs & Delta-to-Savanna Feed', '2050 Climate / Range Carbon / Dialect Video'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Disputes, Trekking Loss & Endurance)',
      title: 'Pre-Charter Clash/Loss %, Post-Charter Rate %, Herd Survival % & Value +$',
      addLabel: 'Add Range Governance Audit',
      columns: [
        { key: 'rgId', label: 'Year / Council', type: 'text', placeholder: 'SAS-Y4', mono: true },
        { key: 'baseVal', label: 'Baseline Clash/Shrink %', type: 'number', placeholder: '42', step: '1', min: '1' },
        { key: 'endVal', label: 'Governed Savanna %', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'srvPct', label: 'Dry-Season Survival %', type: 'number', placeholder: '97', step: '0.5', min: '0', max: '100' },
        { key: 'netHa', label: 'Net Range Return ($/ha)', type: 'number', placeholder: '240', step: '10', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'famN', label: 'Pastoral Families Governed', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'sasiPct', label: 'Mean Sasi & Mamar Compliance', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Water Clash & Trek Shrink Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Dry Herd Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Customary Mamar, Lar & Sasi Elder Councils', roleResponsibility: 'Enforcing sacred seasonal pasture closures, drought water rules, and fair grazing gates', coordinationCadence: 'Monthly' },
      { organization: 'Herder–Farmer Waterhole Peace Committees', roleResponsibility: 'Managing fenced watering corridors and fast compensatory mediation panels', coordinationCadence: 'Monthly' },
      { organization: 'Mobile Range Abattoirs & Feed Corridors', roleResponsibility: 'Swapping rice-delta bales inward and chilling zero-shrink beef cleanly outward', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Recognize Customary Communal Titles First', description: 'Protect shared seasonal savannas from chaotic open-access or elite land grabs.' },
      { label: 'Respect Strategic Pastoral Mobility', description: 'Reject rigid forced sedentarization policies that accelerate brittle range collapse.' },
      { label: 'Seat Women on Water & Hay Boards', description: 'Recognize women’s decisive leadership in dry-season calf care and fodder storage.' },
      { label: 'Produce Guides in Mother Tongues', description: 'Film peer herder demonstrations in local dialects reaching non-literate camps.' },
    ],
  },
};

export function buildCluster62Config(spec: Cluster62ConfigSpec): ProjectInstrumentConfig {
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
