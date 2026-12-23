import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster85Archetype =
  | 'periurban_micro_dairy_vertical_barns_biofilter_zoning'
  | 'urban_milk_atms_glass_bottles_last_mile_lockers'
  | 'municipal_organic_waste_to_feed_biocng_wastewater'
  | 'urban_food_policy_procurement_csa_hygiene_safety'
  | 'urban_protein_equity_youth_jobs_c40_master_blueprint';

export interface Cluster85ConfigSpec {
  slug: string;
  archetype: Cluster85Archetype;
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

const ARCHETYPES: Record<Cluster85Archetype, Tpl> = {
  periurban_micro_dairy_vertical_barns_biofilter_zoning: {
    hypothesisLabel: 'Peri-Urban Micro-Dairy Shock Buffers, Vertical Zero-Odor Multi-Tier Barns, Land-Use Zoning & Perpetual Agro-Trusts, Peri-Urban Agro-Parks, Odor/Fly Effluent Buffer Bylaws, Closed-Loop Barn Water Recycling, Relocation Impact Audits & Rooftop Hydroponic Urban Fodder Hypothesis',
    sampleALabel: 'Peri-Urban Micro-Dairy Hub / Vertical Zero-Odor Barn / Perpetual Land Trust / Closed-Water Agro-Park / Rooftop Hydroponic Fodder',
    sampleBLabel: 'Supply Shock Shield >=90%, Odor/Ammonia -94%, Municipal Water Draw -78% & Zero Eviction Loss',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Land Use Policy / Urban Agric.' },
      { key: 'infra', label: 'Peri-Urban Farm System', type: 'text', placeholder: 'Micro-dairy hub / Vertical barn / Land trust' },
      { key: 'zoning', label: 'Metro Zoning & Odor Metric', type: 'text', placeholder: 'NH3 / H2S / Buffer m / Greenbelt covenant' },
      { key: 'effect', label: 'Resilience & Water Saving Δ', type: 'text', placeholder: 'Odor -94%, Water -78%, Local milk +35%' },
      { key: 'gap', label: 'Urban Friction', type: 'text', placeholder: 'Real-estate speculation & eviction complaints' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Peri-Urban Micro-Dairies, Vertical Barns, Hydroponic Lots & Land Trusts)',
      title: 'Hub / Belt ID, Fresh Milk Output (L/day), Barn Water Recycled %, Odor Drop % & Model',
      addLabel: 'Add Peri-Urban Dairy Hub',
      columns: [
        { key: 'puId', label: 'Hub / Belt ID', type: 'text', placeholder: 'URB-D01', mono: true },
        { key: 'milkL', label: 'Daily Fresh Peri-Urban Milk Capacity (L/d)', type: 'number', placeholder: '3200', min: '50' },
        { key: 'h2oRec', label: 'Closed-Loop Barn Water Recycled %', type: 'number', placeholder: '78', step: '2', min: '0', max: '100' },
        { key: 'odorCut', label: 'Biofilter Odor & Ammonia Reduction %', type: 'number', placeholder: '94', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Peri-Urban Infrastructure Track', type: 'select', options: ['Peri-Urban Micro-Dairy Hub & Agro-Park', 'Vertical Multi-Tier Zero-Odor Biofilter Barn', 'Greenbelt Zoning, Buffer Rules & Land Trust', 'Rooftop & Vacant-Lot Hydroponic Fodder Unit'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Neighborhood Nuisance Drop, Relocation Protection & Shock Buffer)',
      title: 'Pre-Design Nuisance Score, Post-Design Score, Eviction Protection % & City Milk Buffer Days',
      addLabel: 'Add Metropolitan Zoning & Shock Audit',
      columns: [
        { key: 'znId', label: 'Metro Ward ID', type: 'text', placeholder: 'WRD-01', mono: true },
        { key: 'baseVal', label: 'Baseline Odor/Fly & Zoning Complaint Index', type: 'number', placeholder: '76', step: '2', min: '5' },
        { key: 'endVal', label: 'Biofiltered & Buffered Complaint Index', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'lndOk', label: 'Smallholder Tenure / Anti-Eviction Security %', type: 'number', placeholder: '95', step: '2', min: '20', max: '100' },
        { key: 'bufD', label: 'City Fresh-Milk Import-Shock Autonomy (Days)', type: 'number', placeholder: '30', step: '2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'milkL', label: 'Daily Peri-Urban Fresh Milk Output (L/d)', unit: ' L/d', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Peri-Urban Odor & Neighbor Complaint Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'h2oRec', label: 'Mean Closed-Loop Barn Water Recycling', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'lndOk', label: 'Mean Peri-Urban Farm Tenure Security', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Metropolitan Urban Planning & Zoning Boards', roleResponsibility: 'Gazetting permanent peri-urban dairy belts immune to real-estate rezoning', coordinationCadence: 'Quarterly' },
      { organization: 'Peri-Urban Dairy Co-Ops & Agritech Builders', roleResponsibility: 'Installing enclosed biofilters, graywater loops, and rooftop barley-sprout racks', coordinationCadence: 'Monthly' },
      { organization: 'Neighboring Urban Ward Associations', roleResponsibility: 'Co-monitoring zero-odor air quality sensors and enjoying discounted farm milk', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Never Evict Peri-Urban Farmers Without Equivalent Land & Cold-Chain Continuity', description: 'Forced urban relocations collapse fresh city milk supply and plunge keepers into poverty.' },
      { label: 'Enforce Strict Biofiltration So Dense Neighbors Never Endure Manure Odor', description: 'Protect urban community harmony through enclosed negative-pressure woodchip biofilters.' },
      { label: 'Keep Multi-Tier Stall Densities Spacious with Soft Mats & Cooling Misters', description: 'Urban space efficiency must never compromise cow comfort, ventilation, or lying time.' },
      { label: 'Lock Peri-Urban Agro-Land Trusts in Perpetuity Against Speculative Flipping', description: 'Preserve fertile metropolitan greenbelts for intergenerational food sovereignty.' },
    ],
  },
  urban_milk_atms_glass_bottles_last_mile_lockers: {
    hypothesisLabel: 'Decentralized Urban Milk ATMs, Closed-Loop Glass Bottle Subscriptions, Electric Cargo-Bike Last-Mile Delivery, Commuter Rail Cold Lockers, Municipal Tax Rebates for Vending Host Buildings, Zero-Plastic Biodegradable Packs, Direct E-Commerce Assurance, Co-Op Urban Cafes, Slum Subsidized Milk Kiosks & Food-Bank Surplus Rescue Hypothesis',
    sampleALabel: 'Urban Milk ATM / Returnable Glass Bottle Loop / E-Cargo Bike Delivery / Transit Cold Locker / Co-Op Dairy Cafe & Slum Kiosk',
    sampleBLabel: 'Single-Use Plastic -96%, Transport Emissions -82%, Farmer Retail Margin +44% & Low-Income Access x2.4',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod. / Transp. Res. D' },
      { key: 'channel', label: 'Urban Circular Retail Model', type: 'text', placeholder: 'Milk ATM / Glass loop / E-cargo / Transit locker' },
      { key: 'pack', label: 'Packaging & Logistics Metric', type: 'text', placeholder: 'Bottle turns / g CO2/L / Price vs. pouch' },
      { key: 'gain', label: 'Waste, Carbon & Margin Δ', type: 'text', placeholder: 'Plastic -96%, Margin +44%, CO2 -82%' },
      { key: 'gap', label: 'Retail Bottleneck', type: 'text', placeholder: 'Bottle return leakage & evening spoilage' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Milk ATMs, Glass Bottle Subscriptions, E-Cargo Bikes & Commuter Lockers)',
      title: 'Station / Route ID, Households Served (#), Daily Liters Sold (L), Plastic Saved % & Track',
      addLabel: 'Add Urban Circular Retail Node',
      columns: [
        { key: 'rtId', label: 'ATM / Locker / Route ID', type: 'text', placeholder: 'ATM-01', mono: true },
        { key: 'hhN', label: 'Urban Households Served Daily (#)', type: 'number', placeholder: '850', min: '20' },
        { key: 'litD', label: 'Fresh Milk / Dairy Distributed (L/d)', type: 'number', placeholder: '1100', step: '25', min: '20' },
        { key: 'plsCut', label: 'Single-Use Plastic Packaging Eliminated %', type: 'number', placeholder: '96', step: '1', min: '10', max: '100' },
        { key: 'kind', label: 'Decentralized Urban Distribution Channel', type: 'select', options: ['Milk ATMs & Municipal Building Tax-Rebate Hosts', 'Closed-Loop Glass Bottles & Biodegradable Packs', 'E-Cargo Bikes & Commuter Train Cold Lockers', 'Co-Op Dairy Cafes, Slum Kiosks & Food Banks'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Retail Packaging Waste Drop, Farmer Margin Share & Slum Nutrition Access)',
      title: 'Baseline Sachet/Plastic g/L, Post-Loop g/L, Farmer Retail Share % & Bottle Return Rate %',
      addLabel: 'Add Urban Zero-Waste & Margin Audit',
      columns: [
        { key: 'pkId', label: 'Retail Zone ID', type: 'text', placeholder: 'RET-01', mono: true },
        { key: 'baseVal', label: 'Conventional Single-Use Packaging (g/L)', type: 'number', placeholder: '34', step: '2', min: '5' },
        { key: 'endVal', label: 'Milk ATM / Glass-Loop Packaging Waste (g/L)', type: 'number', placeholder: '1.4', step: '0.2', min: '0' },
        { key: 'frmPct', label: 'Co-Op Farmer Share of Urban Retail Price %', type: 'number', placeholder: '72', step: '2', min: '20', max: '95' },
        { key: 'retPct', label: 'Glass Bottle / Deposit Container Return %', type: 'number', placeholder: '94', step: '1', min: '30', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Urban Households Served via Circular Retail', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Single-Use Dairy Packaging Waste Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'frmPct', label: 'Mean Farmer Share of Urban Retail Price', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Closed-Loop Bottle Return Rate', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Dairy Co-Op Urban Retail Guilds', roleResponsibility: 'Operating Milk ATMs, artisan dairy cafes, and automated glass washing stations', coordinationCadence: 'Monthly' },
      { organization: 'City Transit & Commercial Property Rebate Offices', roleResponsibility: 'Offering property-tax rebates to offices & rail stations hosting cold milk lockers', coordinationCadence: 'Quarterly' },
      { organization: 'Urban Food Banks & Low-Income Ward Clinics', roleResponsibility: 'Channeling unsold evening pasteurized milk and cross-subsidized slum kiosk vouchers', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Guarantee Tamper-Proof Food Safety & Daily Cleaning Logs on Every Milk ATM', description: 'Protect urban consumers with automated CIP sanitization and cold-temp telemetry.' },
      { label: 'Cross-Subsidize Low-Income Ward Kiosks From Premium Co-Op Cafe Margins', description: 'Ensure fresh milk is affordable for urban poor children, not only affluent eco-shoppers.' },
      { label: 'Pay Electric Cargo-Bike Couriers Fair Living Wages and Weather Protection', description: 'Decarbonizing last-mile urban food delivery must elevate rider safety and income.' },
      { label: 'Rescue Unsold Pasteurized Milk Daily Before Expiration Via Urban Food Banks', description: 'Zero nutritious peri-urban dairy should ever go down a municipal storm drain.' },
    ],
  },
  municipal_organic_waste_to_feed_biocng_wastewater: {
    hypothesisLabel: 'Municipal Supermarket Organic Waste-to-Feed Corridors, Smart Bakery/Brewery Waste Pickup Apps, Air-Quality Gains vs. Waste Burning, Bio-CNG Manure Pipelines for City Buses, Municipal Wastewater + Manure Co-Digestion, Metropolitan N & P Nutrient Circularity, Heavy Metal Forage Monitoring, Urban Heat-Island Irrigated Silvopastures & Upstream Watershed Carbon Offsets Hypothesis',
    sampleALabel: 'Supermarket Waste-to-Feed Corridor / Bio-CNG Bus Pipeline / Wastewater Co-Digestion / Irrigated Cooling Forage Belt / Metro N-P Loop',
    sampleBLabel: 'Landfill Organics -76%, Open-Burn PM2.5 -68%, Bus Bio-CNG Diesel Cut -100% & Metro Nutrient Recovery 84%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Waste Manag. / Resour. Conserv. Recycl.' },
      { key: 'loop', label: 'Metro Waste / Energy / Nutrient Loop', type: 'text', placeholder: 'Bakery-to-feed / Bio-CNG bus / Wastewater / Belt' },
      { key: 'hazard', label: 'Safety & Air Metric', type: 'text', placeholder: 'Pb-Cd ppm / PM2.5 / CH4 purity / N-P %' },
      { key: 'gain', label: 'Diversion & Emission Δ', type: 'text', placeholder: 'Landfill -76%, PM2.5 -68%, N-P rec 84%' },
      { key: 'gap', label: 'Urban Contamination Risk', type: 'text', placeholder: 'Plastic wrapper fragments & roadside heavy metals' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Waste-to-Feed Corridors, Bio-CNG Bus Fuels, Co-Digestion & Cooling Belts)',
      title: 'Corridor / Plant ID, City Organics Diverted (t/yr), Bio-CNG Output (Nm3/d), Cool Δ (°C) & Track',
      addLabel: 'Add Urban Waste-to-Cattle Loop',
      columns: [
        { key: 'mwId', label: 'Corridor / Plant ID', type: 'text', placeholder: 'MET-W01', mono: true },
        { key: 'orgT', label: 'Clean City Organic Waste Diverted (t/yr)', type: 'number', placeholder: '4200', min: '50' },
        { key: 'cngM3', label: 'Upgraded Bio-CNG for City Buses (Nm3/d)', type: 'number', placeholder: '1850', step: '50', min: '0' },
        { key: 'uhiC', label: 'Irrigated Forage Belt Heat-Island Cooling (°C)', type: 'number', placeholder: '2.8', step: '0.2', min: '0' },
        { key: 'kind', label: 'Metropolitan Circular Metabolism Track', type: 'select', options: ['Supermarket & Bakery Waste-to-Feed Apps', 'Bio-CNG Transit Bus & Enclosed Anaerobic Loops', 'Municipal Wastewater Co-Digestion & N-P Circularity', 'Urban Heat-Island Forage Belts & Heavy-Metal Guard'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Landfill & Open-Burn Smoke Drop, Heavy-Metal Compliance & Metro N-P Recovery)',
      title: 'Baseline Landfill/Burn t/d, Post-Loop Unrecovered t/d, Heavy-Metal Safe % & N-P Loop %',
      addLabel: 'Add Metro Metabolism & Safety Audit',
      columns: [
        { key: 'mlId', label: 'City Shed ID', type: 'text', placeholder: 'SHD-01', mono: true },
        { key: 'baseVal', label: 'Baseline Landfilled/Burned Edible Organics (t/d)', type: 'number', placeholder: '85', step: '5', min: '5' },
        { key: 'endVal', label: 'Post-Corridor Unrecovered Residual Waste (t/d)', type: 'number', placeholder: '14', step: '2', min: '0' },
        { key: 'hmOk', label: 'Forage Plots Passing Heavy-Metal/Dioxin Limits %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
        { key: 'npPct', label: 'Metropolitan N & P Recycled into Peri-Urban Soil %', type: 'number', placeholder: '84', step: '2', min: '10', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'orgT', label: 'City Organics Recycled via Cattle Loops (t/yr)', unit: ' t/yr', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'City Organic Waste Landfill/Burn Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'hmOk', label: 'Mean Peri-Urban Forage Heavy-Metal Safety', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'npPct', label: 'Mean Metropolitan N & P Nutrient Circularity', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Municipal Sanitation & Public Transit Authorities', roleResponsibility: 'Routing source-separated bakery/market discards and fueling buses with farm bio-CNG', coordinationCadence: 'Monthly' },
      { organization: 'Environmental Toxicology & Air Quality Labs', roleResponsibility: 'Testing peri-urban roadside grass for Pb/Cd/PAHs and certifying PM2.5 open-burn drops', coordinationCadence: 'Quarterly' },
      { organization: 'Urban Wastewater & Peri-Urban Compost Engineers', roleResponsibility: 'Co-digesting pathogen-screened organic sludge with cattle manure cleanly', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Strictly Exclude Plastic-Tainted, Spoiled Meat, or Roadside Heavy-Metal Swill', description: 'Protect cattle health and urban milk purity through source-sorted clean food-industry streams.' },
      { label: 'Heat-Treat Bakery and Market Byproducts to Eliminate Pathogens and Molds', description: 'Run thermal sterilization or lactic ensiling before delivering city scraps to dairy farms.' },
      { label: 'Ban Spreading Biosolids Carrying Industrial PFAS or Heavy Metals on Pasture', description: 'Use strictly clean residential sewage and cattle manure co-digestion meeting food-grade limits.' },
      { label: 'Share Bio-CNG Transit Bus Fuel Revenues Back With Smallholder Manure Suppliers', description: 'Pay peri-urban farms fair tipping/energy credits for supplying feedstock.' },
    ],
  },
  urban_food_policy_procurement_csa_hygiene_safety: {
    hypothesisLabel: 'Urban Food-Policy Councils, Public Hospital & School 100% Local Milk Mandates, Urban CSA Farm Co-Investment, Municipal Green Bonds for Cold Chains, Emergency Pandemic/Flood Milk Buffer Stocks, Elevated Flood-Resilient Logistics Hubs, Mobile Hygienic Qurban Slaughter Units, Peri-Urban Zoonotic Surveillance, University Pro-Bono Co-Op Lab Testing, Solidarity Cold-Chain Funds & Eviction Micro-Insurance Hypothesis',
    sampleALabel: 'Urban Food-Policy Council / 100% Local Hospital-School Procurement / Green-Bond Cold Hub / Mobile Qurban Unit / CSA Co-Investment',
    sampleBLabel: 'Crisis Milk Flow >=95%, School Milk Local 100%, Cold-Chain Spoilage -76% & Zoonotic Early Detection <24h',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Policy / Cities / One Health' },
      { key: 'inst', label: 'City Governance / Crisis Mechanism', type: 'text', placeholder: 'Food council / Hospital procurement / Green bond' },
      { key: 'risk', label: 'Shock & Safety Metric', type: 'text', placeholder: 'Flood downtime / Spoilage / Mastitis-TB screen' },
      { key: 'gain', label: 'Continuity & Access Δ', type: 'text', placeholder: 'Flow >=95%, Spoilage -76%, Local 100%' },
      { key: 'gap', label: 'City Crisis Bottleneck', type: 'text', placeholder: 'Inundated roads & seasonal Qurban waste surges' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Food Councils, Public Procurement, Green Bonds, Flood Hubs & CSA Models)',
      title: 'Council / Hub ID, Institutions/Members (#), Green-Bond/CSA Capital ($k), Buffer Days & Track',
      addLabel: 'Add Urban Food Policy & Crisis Hub',
      columns: [
        { key: 'fpId', label: 'Council / Hub ID', type: 'text', placeholder: 'POL-01', mono: true },
        { key: 'instN', label: 'Schools, Hospitals & CSA Households (#)', type: 'number', placeholder: '140', min: '5' },
        { key: 'capK', label: 'Green-Bond / Solidarity Cold-Chain Fund ($k)', type: 'number', placeholder: '850', step: '50', min: '10' },
        { key: 'bufD', label: 'Emergency Urban Milk & Beef Buffer (Days)', type: 'number', placeholder: '21', step: '2', min: '1' },
        { key: 'kind', label: 'Urban Food Governance & Crisis Track', type: 'select', options: ['Urban Food-Policy Councils & Public Procurement', 'Green-Bond Cold Chains, Flood Hubs & Buffer Stocks', 'CSA Co-Investing, Solidarity Funds & Eviction Cover', 'Mobile Qurban Units, Zoonotic Guard & Uni Testing'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Crisis Spoilage & Outage Cut, Public Local Sourcing & Food-Safety Pass)',
      title: 'Baseline Flood/Shock Loss %, Post-Hub Loss %, Public Local Sourcing % & Safety Pass %',
      addLabel: 'Add Urban Crisis & Hygiene Audit',
      columns: [
        { key: 'crId', label: 'Metro District ID', type: 'text', placeholder: 'CTY-01', mono: true },
        { key: 'baseVal', label: 'Baseline Crisis Dairy Spoilage & Supply Drop %', type: 'number', placeholder: '42', step: '2', min: '5' },
        { key: 'endVal', label: 'Elevated Hub & Procurement Shock Drop %', type: 'number', placeholder: '6', step: '1', min: '0' },
        { key: 'locPct', label: 'Hospital & School Milk Sourced Peri-Locally %', type: 'number', placeholder: '96', step: '2', min: '10', max: '100' },
        { key: 'labOk', label: 'University Pro-Bono Safety & Qurban Pass %', type: 'number', placeholder: '99', step: '1', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'instN', label: 'Public Institutions & CSA Buyers Linked', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Urban Crisis Dairy Disruption & Spoilage Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'locPct', label: 'Mean Public Local Peri-Urban Milk Share', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'labOk', label: 'Mean Food Safety & Qurban Hygiene Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Metropolitan Food-Policy & Public Procurement Offices', roleResponsibility: 'Writing 100% local peri-urban milk mandates for municipal schools & hospitals', coordinationCadence: 'Quarterly' },
      { organization: 'Urban Universities & Veterinary Public Health Labs', roleResponsibility: 'Running pro-bono weekly somatic-cell, brucellosis, & aflatoxin tests for small co-ops', coordinationCadence: 'Weekly' },
      { organization: 'Urban CSA Consumer Collectives & Disaster Agencies', roleResponsibility: 'Financing elevated cold-chain logistics hubs and mobile hygienic Qurban slaughter units', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Prioritize School Children & Hospital Patients in Emergency Buffer Releases', description: 'Protect vulnerable urban nutrition first whenever floods or pandemics strike roads.' },
      { label: 'Treat Religious Qurban Slaughter With Clean Mobile Effluents & Zero River Dumping', description: 'Respect sacred urban traditions while keeping neighborhood canals clean.' },
      { label: 'Shield Small Co-Ops From Predatory Eviction With Legal & Insurance Safety Nets', description: 'Pair urban zoning protections with relocation-loss parametric micro-insurance.' },
      { label: 'Keep University Food-Safety Testing Free and Constructive for Small Farmers', description: 'Use university extension labs to coach better milking hygiene, never to punish smallholders.' },
    ],
  },
  urban_protein_equity_youth_jobs_c40_master_blueprint: {
    hypothesisLabel: 'Short-Chain Metro Milk Carbon Savings vs. Imported Milk Powder, Socioeconomic Equity in Urban Animal Protein Access, Urban Youth Green Dairy & Artisan Jobs, Decentralized Smallholder Networks vs. Mega-Processors Resilience, Bioregional Food Charters Uniting Mayors & Rural Districts, Open-Source Food-Shed Mapping, City-Dweller Grazing Education, 2050 Urban Protein Projections, C40 Urban-Rural Circularity Metrics & Master Metropolitan Food Resilience Blueprint Hypothesis',
    sampleALabel: 'Short-Chain Carbon Audit / Bioregional Food Charter / Open Food-Shed Map / Youth Green Dairy Jobs / Master Metro Blueprint',
    sampleBLabel: 'Milk Carbon -46% vs. Powder, Lower-Tier Protein +38%, Youth Retention +52% & C40 Metric Readiness 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nat. Food / Environ. Sci. Policy' },
      { key: 'model', label: 'Urban-Rural Synthesis Track', type: 'text', placeholder: 'Short-chain LCA / Food charter / C40 / 2050' },
      { key: 'metric', label: 'Carbon, Equity & Resilience Metric', type: 'text', placeholder: 'kg CO2e/L / Quintile protein / Youth jobs' },
      { key: 'gain', label: 'Metro Circularity & Equity Δ', type: 'text', placeholder: 'CO2 -46%, Equity +38%, Failure cut -74%' },
      { key: 'gap', label: 'Systemic Urban Gap', type: 'text', placeholder: 'Mayor-district silos & imported powder lock-in' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Short-Chain LCAs, Bioregional Charters, Youth Jobs & Open Food-Shed Maps)',
      title: 'Charter / City ID, Youth Green Jobs (#), Short-Chain CO2 Cut %, Urban Protein Equity + % & Track',
      addLabel: 'Add Metropolitan Food Charter & Blueprint',
      columns: [
        { key: 'mcId', label: 'City / Charter ID', type: 'text', placeholder: 'C40-01', mono: true },
        { key: 'ythN', label: 'Urban Youth Employed in Green Dairy/Craft (#)', type: 'number', placeholder: '420', min: '5' },
        { key: 'co2Cut', label: 'Short-Chain Milk CO2 Cut vs. Imported Powder %', type: 'number', placeholder: '46', step: '2', min: '5', max: '90' },
        { key: 'eqGain', label: 'Bottom-40% Urban Protein Intake Gain %', type: 'number', placeholder: '38', step: '2', min: '0', max: '150' },
        { key: 'kind', label: 'Urban-Rural Synthesis & Policy Track', type: 'select', options: ['Short-Chain Carbon vs. Powder & 2050 Demand', 'Urban Protein Equity & Youth Green Dairy Jobs', 'Bioregional Food Charters & Food-Shed Mapping', 'C40 Circularity Metrics & Master Metro Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Systemic Supply Failure Drop, Node Redundancy & Citizen Literacy)',
      title: 'Centralized Mega-Plant Failure Risk %, Decentralized Risk %, Mayor-Rural Alignment % & Public Trust %',
      addLabel: 'Add Metropolitan Resilience Benchmark',
      columns: [
        { key: 'mbId', label: 'Metro Corridor ID', type: 'text', placeholder: 'MRB-01', mono: true },
        { key: 'baseVal', label: 'Centralized Import/Mega-Plant Disruption Risk %', type: 'number', placeholder: '58', step: '2', min: '5' },
        { key: 'endVal', label: 'Decentralized Smallholder Network Disruption %', type: 'number', placeholder: '14', step: '2', min: '0' },
        { key: 'chrOk', label: 'Mayor–Rural District Charter Alignment %', type: 'number', placeholder: '91', step: '2', min: '20', max: '100' },
        { key: 'eduOk', label: 'City Consumer Ecological Grazing Literacy %', type: 'number', placeholder: '86', step: '2', min: '20', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'ythN', label: 'Youth in Green Urban-Rural Dairy Careers', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Metro Supply-Failure Disruption Risk Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'co2Cut', label: 'Mean Carbon Saving vs. Imported Powder', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'chrOk', label: 'Mean City–Rural Bioregional Charter Alignment', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Metropolitan Mayors & Surrounding Rural Regent Councils', roleResponsibility: 'Signing bioregional food charters aligning city budgets with rural forage & cold-chain needs', coordinationCadence: 'Quarterly' },
      { organization: 'Urban Youth Culinary, Artisanal Cheese & Logistics Hubs', roleResponsibility: 'Creating dignified green jobs in e-cargo milk delivery, craft cheesemaking, & zero-waste packaging', coordinationCadence: 'Monthly' },
      { organization: 'C40 Cities & Open Food-Shed GIS Plannings Labs', roleResponsibility: 'Publishing standardized circularity dashboards and 2050 urban animal-protein forecasts', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Share Metropolitan Food Value Fairly With Upstream Rural Stewards', description: 'Cities must invest in rural watersheds and cold chains rather than extracting cheap raw milk.' },
      { label: 'Ensure Affordable Nutrient-Dense Milk Reaches Every Urban Income Quintile', description: 'Design public procurement and tiered Milk ATMs so poor urban toddlers thrive alongside middle classes.' },
      { label: 'Keep Open-Source Food-Shed Maps and C40 Metrics Publicly Auditable', description: 'Avoid greenwashed city sustainability claims by auditing true N, P, carbon, & farmer wages.' },
      { label: 'Reconnect Urban Children Honorably With Regenerative Pastoral Ecology', description: 'Host farm-open days showing how well-managed grazing cattle heal soils rather than harm climate.' },
    ],
  },
};

export function buildCluster85Config(spec: Cluster85ConfigSpec): ProjectInstrumentConfig {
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
