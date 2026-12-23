import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster89Archetype =
  | 'dual_use_agrivoltaic_solar_grazing_microgrids'
  | 'shade_forage_quality_microclimate_cooling_piling_health'
  | 'soil_carbon_biodiversity_erosion_fire_mitigation'
  | 'legal_contracts_thermal_ice_storage_blended_finance_sroi'
  | 'spatial_tools_hydrogen_a_i_monitoring_master_blueprint';

export interface Cluster89ConfigSpec {
  slug: string;
  archetype: Cluster89Archetype;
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

const ARCHETYPES: Record<Cluster89Archetype, Tpl> = {
  dual_use_agrivoltaic_solar_grazing_microgrids: {
    hypothesisLabel: 'Dual-Use Agrivoltaic Solar Farms & Rotational Cattle Grazing, Under-Panel Shade Forage Quality, Thermal Comfort & Heat-Stress Mitigation, Structural Panel Heights & Anti-Rubbing Guards, Mechanical Mowing Replacement Savings & Village Microgrid Surplus Energy Hypothesis',
    sampleALabel: 'Agrivoltaic Solar Grazing / Under-Panel Shade Forage / Thermal Heat Shield / Anti-Rubbing Mount / Surplus Microgrid',
    sampleBLabel: 'Solar Mowing Cost -100%, Milk Yield +14%, THI Drop -4.8 & Microgrid Autonomy 95%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Appl. Energy / Renew. Sustain. Energy Rev.' },
      { key: 'sys', label: 'Agrivoltaic Solar-Pasture Architecture', type: 'text', placeholder: 'Elevated PV / Fixed tilt / Tracking array / Microgrid' },
      { key: 'metric', label: 'Energy & Livestock Metric', type: 'text', placeholder: 'kWh/m2 / THI / Mowing cost / Forage protein %' },
      { key: 'gain', label: 'Synergy & Savings Δ', type: 'text', placeholder: 'Mowing -100%, THI -4.8, Protein +22%' },
      { key: 'gap', label: 'Agrivoltaic Friction', type: 'text', placeholder: 'Panel rubbing damage & inverter cable biting' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Agrivoltaic Arrays, Under-Panel Forage, Thermal Comfort & Microgrids)',
      title: 'Array / Farm ID, Solar Capacity (MW), Cattle Grazed (#), Microgrid kWh/d & Track',
      addLabel: 'Add Agrivoltaic Solar-Pasture Node',
      columns: [
        { key: 'avId', label: 'Array / Farm ID', type: 'text', placeholder: 'AGV-01', mono: true },
        { key: 'mwN', label: 'Solar Capacity Under Grazing (MW)', type: 'number', placeholder: '4.5', step: '0.5', min: '0.5' },
        { key: 'hdN', label: 'Rotational Cattle Grazing Array (#)', type: 'number', placeholder: '180', min: '10' },
        { key: 'kwhD', label: 'Surplus Solar Power for Chillers (kWh/d)', type: 'number', placeholder: '1200', step: '50', min: '50' },
        { key: 'kind', label: 'Agrivoltaic Energy & Grazing Track', type: 'select', options: ['Dual-Use Agrivoltaic Solar Farms & Rotational Grazing', 'Shade-Induced Forage Quality & Moisture Retention', 'Thermal Comfort, Heat Stress & Panel Height Guards', 'Mowing Cost Replacement & Village Microgrid Power'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Mowing Cost Elimination, Heat Stress Drop & Milk Yield Boost)',
      title: 'Baseline Mowing Cost ($/ha), Agrivoltaic Cost ($/ha), THI Reduction & Milk Boost %',
      addLabel: 'Add Solar-Pasture Performance Audit',
      columns: [
        { key: 'prId', label: 'Solar Plot ID', type: 'text', placeholder: 'PLT-01', mono: true },
        { key: 'baseVal', label: 'Baseline Mechanical Weed Mowing ($/ha/yr)', type: 'number', placeholder: '320', step: '10', min: '50' },
        { key: 'endVal', label: 'Managed Cattle Grazing Cost ($/ha/yr)', type: 'number', placeholder: '0', step: '1', min: '0' },
        { key: 'thiDrp', label: 'Under-Panel Peak THI Reduction (units)', type: 'number', placeholder: '4.8', step: '0.2', min: '0' },
        { key: 'mlkBst', label: 'Shade-Protected Dairy Milk Yield Boost %', type: 'number', placeholder: '14', step: '1', min: '0', max: '50' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'mwN', label: 'Agrivoltaic Solar Capacity Grazed (MW)', unit: ' MW', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Mechanical Solar Weed Control Cost Elimination Δ' },
      { kind: 'avg', source: 'downstream', key: 'thiDrp', label: 'Mean Under-Panel Heat Stress (THI) Drop', unit: ' units', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'mlkBst', label: 'Mean Shade-Protected Milk Yield Increase', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Renewable Energy Developers & Solar Park Owners', roleResponsibility: 'Partnering with local cooperatives to replace noisy mowers with quiet rotational cattle', coordinationCadence: 'Quarterly' },
      { organization: 'Agrivoltaic Agronomists & Electrical Engineers', roleResponsibility: 'Designing elevated 2.8-m mounting frames, cable armoring, and DC dairy microgrids', coordinationCadence: 'Monthly' },
      { organization: 'Local Village Dairy Cooperative Leaders', roleResponsibility: 'Managing rotational paddock schedules and utilizing surplus solar power for milk chillers', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Elevate Panel Clearance and Armor DC Cables to Protect Cattle From Electrical Hazards', description: 'Ensure livestock can never rub against or chew exposed inverter wiring inside solar arrays.' },
      { label: 'Share Solar Land-Lease and Electricity Revenues Fairly With Local Farming Co-Ops', description: 'Agrivoltaic projects must enrich rural communities rather than acting as absentee corporate enclaves.' },
      { label: 'Prohibit Herbicides Entirely Beneath Solar Arrays by Relying Solely on Managed Grazing', description: 'Protect underlying soil microbial webs and groundwater purity from chemical weed killers.' },
      { label: 'Design Panel Tilts and Spacing to Ensure Even Rainfall Infiltration Across Pastures', description: 'Prevent rain-shadow strips from parching under-panel forage during dry monsoonal lulls.' },
    ],
  },
  shade_forage_quality_microclimate_cooling_piling_health: {
    hypothesisLabel: 'Soil Organic Carbon Securitization Under Solar Grazing vs. Mowing, Panel Washing Water Recycling for Drip Pastures, Shade-Tolerant Tropical Grass-Legume Mixes (Brachiaria, Arachis), Pollinator & Soil Fauna Recovery, Rainwater Runoff Drip-Line Erosion Control, Wind-Flow Dynamics & Bifacial Cooling, Virtual Fencing Inverter Buffers & Hoof Health Around Pilings Hypothesis',
    sampleALabel: 'Solar SOC Securitization / Recycled Panel Drip Irrigation / Shade-Tolerant Brachiaria / Virtual Fencing / Anti-Mud Piling Pad',
    sampleBLabel: 'SOC Accumulation +2.4 tC/ha/yr, Irrigation Efficiency 98%, Forage Crude Protein +18% & Piling Hoof Injury 0%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Environ. Manage. / Solar Energy' },
      { key: 'eco', label: 'Ecosystem & Engineering Metric', type: 'text', placeholder: 'SOC tC/ha / Drip water / Brachiaria CP / Piling pad' },
      { key: 'param', label: 'Soil & Forage Parameter', type: 'text', placeholder: 'Microbial biomass / Infiltration / Root depth' },
      { key: 'gain', label: 'Soil & Water Gain Δ', type: 'text', placeholder: 'SOC +2.4t, CP +18%, Water use eff +40%' },
      { key: 'gap', label: 'Microclimate Gap', type: 'text', placeholder: 'Piling mud wallows & soil compaction near DC posts' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (SOC Accrual, Panel Drip Recycling, Shade Legumes & Piling Protection)',
      title: 'Site / Block ID, Hectares Managed (ha), SOC Gain (tC/ha/yr), Drip Efficiency % & Track',
      addLabel: 'Add Soil, Water & Forage Solar Node',
      columns: [
        { key: 'sfId', label: 'Block / Array ID', type: 'text', placeholder: 'SOL-02', mono: true },
        { key: 'haN', label: 'Solar Pasture Area Managed (ha)', type: 'number', placeholder: '120', min: '5' },
        { key: 'socYr', label: 'Under-Panel Soil Carbon Accrual (tC/ha/yr)', type: 'number', placeholder: '2.4', step: '0.2', min: '0' },
        { key: 'effPct', label: 'Panel-Washing Recycled Drip Efficiency %', type: 'number', placeholder: '98', step: '1', min: '50', max: '100' },
        { key: 'kind', label: 'Soil, Water & Pasture Ecology Track', type: 'select', options: ['SOC Securitization: Grazed vs. Mowed Solar Parks', 'Panel Washing Water Recycling for Drip Pastures', 'Shade-Tolerant Brachiaria & Arachis Pasture Mixes', 'Runoff Control, Virtual Fences & Piling Hoof Pads'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Forage Protein Boost, Infiltration Gain & Piling Erosion Drop)',
      title: 'Baseline Forage Crude Protein %, Solar-Shade Protein %, Infiltration mm/hr & Mud Erosion Drop %',
      addLabel: 'Add Soil and Forage Enhancement Audit',
      columns: [
        { key: 'mgId', label: 'Plot / Transect', type: 'text', placeholder: 'TRN-01', mono: true },
        { key: 'baseVal', label: 'Open Sun Pasture Forage Crude Protein %', type: 'number', placeholder: '9.5', step: '0.5', min: '4' },
        { key: 'endVal', label: 'Shade-Optimized Brachiaria-Arachis Protein %', type: 'number', placeholder: '14.2', step: '0.5', min: '5' },
        { key: 'infMm', label: 'Under-Panel Soil Infiltration Rate (mm/hr)', type: 'number', placeholder: '65', step: '5', min: '10' },
        { key: 'mudCut', label: 'Piling Mud Wallow & Soil Erosion Drop %', type: 'number', placeholder: '92', step: '2', min: '10', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Agrivoltaic Pasture Under Ecological Management (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Under-Panel Forage Crude Protein Enhancement Δ' },
      { kind: 'avg', source: 'upstream', key: 'socYr', label: 'Mean Under-Panel Soil Carbon Accrual', unit: ' tC/ha/yr', digits: 2 },
      { kind: 'avg', source: 'downstream', key: 'infMm', label: 'Mean Soil Water Infiltration Rate', unit: ' mm/hr', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Solar Park Environmental & Soil Scientists', roleResponsibility: 'Monitoring soil organic carbon cores, mycorrhizal fungal networks, and infiltration rates', coordinationCadence: 'Quarterly' },
      { organization: 'Pasture Agronomists & Irrigation Technicians', roleResponsibility: 'Establishing shade-tolerant *Brachiaria brizantha* and *Arachis pintoi* under-panel swards', coordinationCadence: 'Monthly' },
      { organization: 'Civil Piling & Drainage Maintenance Crews', roleResponsibility: 'Installing gravel-pave piling pads and directing panel rainwater drip lines into drip tubes', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Never Allow Solar Panel Washing Detergents to Poison Pasture Soils or Groundwater', description: 'Use strictly pure deionized water or certified biodegradable washing agents for PV panels.' },
      { label: 'Armor Piling Bases With Gravel or Geotextile Pads to Prevent Deep Mud Wallows', description: 'Protect cow hooves from twisting in concentrated drip-line mud trenches around steel pilings.' },
      { label: 'Cultivate Native Pollinator Strips Along Inverter Access Roads and Perimeter Fences', description: 'Turn barren industrial solar perimeters into flourishing butterfly and bee sanctuaries.' },
      { label: 'Measure and Verify Soil Carbon Accrual Transparently Without Greenwashing Inflation', description: 'Publish independent 0–30 cm soil core assays verifying true soil carbon storage.' },
    ],
  },
  soil_carbon_biodiversity_erosion_fire_mitigation: {
    hypothesisLabel: 'Life Cycle Carbon Footprint Reductions of Agrivoltaic Dairy, Social License & Conflict Elimination, Virtual Fencing Inverter Safety, Dry Savanna Fire Mitigation via Grazing Biomass Removal, Legal Land-Sharing Co-Op Contracts, Thermal Ice-Storage Milk Chillers & Mud Prevention Around Pilings Hypothesis',
    sampleALabel: 'Agrivoltaic LCA Carbon / Social License & Conflict Fix / Virtual Fencing Buffer / Savanna Fire Grazing Shield / Shared Lease Contract',
    sampleBLabel: 'LCA Footprint Net-Negative -42%, Land Conflict -100%, Fire Fuel Load -74% & Legal Cost -60%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Sustain. Energy Fuels / Energy Policy' },
      { key: 'mech', label: 'Social, Legal & Fire Mitigation Mechanism', type: 'text', placeholder: 'LCA model / Co-op lease / Virtual fence / Fire graze' },
      { key: 'kpi', label: 'Carbon & Conflict Indicator', type: 'text', placeholder: 'kg CO2e/L / Dispute count / Fuel t/ha / ROI' },
      { key: 'gain', label: 'Footprint & Safety Δ', type: 'text', placeholder: 'LCA -42%, Conflict 0, Fire fuel -74%' },
      { key: 'gap', label: 'Legal/Social Gap', type: 'text', placeholder: 'Exclusionary energy leases sparking rural community protests' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (LCA Carbon Reduction, Social License, Virtual Fences & Fire Grazing)',
      title: 'Project / Cooperative ID, Area Covered (ha), Fire Risk Reduction %, LCA Net Offset (tCO2e/yr) & Track',
      addLabel: 'Add Social, Legal & Fire Agrivoltaic Node',
      columns: [
        { key: 'lgId', label: 'Project / Co-Op ID', type: 'text', placeholder: 'LGL-01', mono: true },
        { key: 'haN', label: 'Co-Op Agrivoltaic Area (ha)', type: 'number', placeholder: '350', min: '10' },
        { key: 'fireCut', label: 'Dry Savanna Grass Fuel Load Removal %', type: 'number', placeholder: '74', step: '2', min: '10', max: '100' },
        { key: 'lcaOffset', label: 'Net Annual Carbon Offset (tCO2e/yr)', type: 'number', placeholder: '1850', step: '50', min: '50' },
        { key: 'kind', label: 'Social License, LCA & Fire Safety Track', type: 'select', options: ['LCA Carbon Footprint: Agrivoltaic Dairy vs. Grid', 'Social License & Land-Use Conflict Elimination', 'Virtual Fencing & Inverter Station Buffer Safety', 'Dry Savanna Fire Mitigation via Managed Grazing'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Land Dispute Drop, Fire Outbreak Elimination & Legal Simplification)',
      title: 'Baseline Disputes/Yr, Agrivoltaic Disputes, Wildfire Loss (ha/yr) & Contract Approval Time (Mo)',
      addLabel: 'Add Social License and Risk Mitigation Audit',
      columns: [
        { key: 'dsId', label: 'Region / Solar Farm', type: 'text', placeholder: 'RGN-01', mono: true },
        { key: 'baseVal', label: 'Baseline Community Land-Use Protests/Yr', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Co-Op Land-Sharing Protests/Yr', type: 'number', placeholder: '0', step: '1', min: '0' },
        { key: 'fireHa', label: 'Annual Wildfire Loss Inside Solar Park (ha)', type: 'number', placeholder: '0', step: '1', min: '0' },
        { key: 'cntMo', label: 'Land-Sharing Legal Contract Approval (Months)', type: 'number', placeholder: '2.5', step: '0.5', min: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Agrivoltaic Area under Co-Op Contracts (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Community Land-Use Conflict Reduction Δ' },
      { kind: 'sum', source: 'upstream', key: 'lcaOffset', label: 'Total Annual Net Carbon Offset (tCO2e/yr)', unit: ' tCO2e/yr', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'cntMo', label: 'Mean Legal Land-Sharing Approval Time', unit: ' mo', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Renewable Energy Legal & Land-Sharing Mediators', roleResponsibility: 'Drafting binding co-op lease agreements sharing solar revenue and grazing access equitably', coordinationCadence: 'Quarterly' },
      { organization: 'Savanna Fire Management & Virtual Fencing Specialists', roleResponsibility: 'Calibrating GPS collars and managing strategic early-dry biomass grazing to stop wildfire fuels', coordinationCadence: 'Monthly' },
      { organization: 'Rural Cooperative Board Representatives', roleResponsibility: 'Co-managing solar park livestock rotations and verifying carbon-neutral dairy LCA metrics', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Transform Exclusionary Renewable Energy Fences Into Collaborative Community Access', description: 'Replace hostile "No Trespassing" solar fences with welcoming co-op grazing gateways.' },
      { label: 'Protect Rural Communities From Catastrophic Wildfires Through Strategic Grazing', description: 'Use managed cattle herds as living ecological firebreaks protecting both solar arrays and village homes.' },
      { label: 'Standardize Open-Source Land-Sharing Contracts to Protect Smallholders From Exploitative Terms', description: 'Publish transparent legal templates ensuring energy developers cannot bully rural co-ops.' },
      { label: 'Achieve Verifiable Net-Negative Carbon Footprints Across Combined Solar-Dairy Operations', description: 'Combine renewable energy generation with soil carbon sequestration for true climate healing.' },
    ],
  },
  legal_contracts_thermal_ice_storage_blended_finance_sroi: {
    hypothesisLabel: 'Modular Elevated Solar Canopies Over Feedlots, Economic Returns per Hectare (Solar+Dairy vs. Crops), Glare & Visual Reflection Impact on Cattle, Spatial Suitability GIS Tools for Agrivoltaic Ranching, Hydrogen Electrolysis Integration, Trace Mineral Dynamics Under Shade & Disaster-Resilient Microgrids Hypothesis',
    sampleALabel: 'Feedlot Elevated Solar Canopy / Revenue per Hectare / GIS Agrivoltaic Suitability / Hydrogen Electrolysis / Resilient Microgrid',
    sampleBLabel: 'Revenue per Hectare +210%, Suitability Accuracy 94%, Off-Grid Uptime 100% & SROI 4.8:1',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Renew. Energy / Land' },
      { key: 'econ', label: 'Economic & Engineering Metric', type: 'text', placeholder: 'Revenue $/ha / GIS model / H2 kg/d / SROI' },
      { key: 'scale', label: 'Deployment Scale', type: 'text', placeholder: 'Feedlot canopy / Regional GIS / Electrolyzer' },
      { key: 'gain', label: 'Economic & Resilience Δ', type: 'text', placeholder: 'Revenue +210%, SROI 4.8:1, Grid outage 0h' },
      { key: 'gap', label: 'Capital/GIS Gap', type: 'text', placeholder: 'High upfront canopy capex & lack of spatial marginal land maps' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Canopy Feedlots, GIS Suitability, Hydrogen & Disaster Microgrids)',
      title: 'System / Region ID, Canopy Area (ha), Agrivoltaic SROI (x:1), Hydrogen/Microgrid Track & Metric',
      addLabel: 'Add Advanced Agrivoltaic Economic Node',
      columns: [
        { key: 'ecId', label: 'System / Region ID', type: 'text', placeholder: 'ECO-01', mono: true },
        { key: 'canHa', label: 'Elevated Feedlot / Canopy Area (ha)', type: 'number', placeholder: '80', min: '2' },
        { key: 'sroiX', label: 'Integrated Agrivoltaic SROI Ratio (x:1)', type: 'number', placeholder: '4.8', step: '0.2', min: '1' },
        { key: 'revHa', label: 'Combined Annual Revenue ($/ha/yr)', type: 'number', placeholder: '4200', step: '100', min: '500' },
        { key: 'kind', label: 'Advanced Economic, GIS & Hydrogen Track', type: 'select', options: ['Modular Elevated Solar Canopies Over Feedlots', 'Economic Returns per Hectare: Solar-Dairy vs. Crops', 'Open-Source GIS Spatial Suitability for Agrivoltaics', 'Hydrogen Electrolysis & Disaster-Resilient Microgrids'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Revenue Multiplier, GIS Mapping Accuracy & Grid Outage Resilience)',
      title: 'Monoculture Crop Revenue ($/ha), Agrivoltaic Combined ($/ha), GIS Model Accuracy % & Outage Hours/Yr',
      addLabel: 'Add Economic Multiplier and Resilience Audit',
      columns: [
        { key: 'rsId', label: 'Valley / District', type: 'text', placeholder: 'VAL-01', mono: true },
        { key: 'baseVal', label: 'Conventional Monoculture Crop Revenue ($/ha/yr)', type: 'number', placeholder: '1100', step: '50', min: '200' },
        { key: 'endVal', label: 'Agrivoltaic (Solar + Dairy + Forage) Revenue ($/ha)', type: 'number', placeholder: '3450', step: '100', min: '500' },
        { key: 'gisAcc', label: 'GIS Marginal Land Suitability Model Accuracy %', type: 'number', placeholder: '94', step: '1', min: '50', max: '100' },
        { key: 'outH', label: 'Emergency Microgrid Outage Hours Experienced/Yr', type: 'number', placeholder: '0', step: '1', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'canHa', label: 'Elevated Canopy & Solar Feedlot Area (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Land Productivity Revenue Multiplier Δ' },
      { kind: 'avg', source: 'upstream', key: 'sroiX', label: 'Mean Integrated Agrivoltaic SROI Multiple', unit: 'x', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'gisAcc', label: 'Mean GIS Spatial Suitability Accuracy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Agricultural Economists & GIS Spatial Planners', roleResponsibility: 'Mapping marginal tropical lands and calculating combined solar-dairy revenue per hectare', coordinationCadence: 'Quarterly' },
      { organization: 'Renewable Microgrid & Hydrogen Engineers', roleResponsibility: 'Designing disaster-resilient battery-free microgrids and electrolyzer pilot plants', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Agrivoltaic Venture Boards', roleResponsibility: 'Managing blended-finance green bonds and tracking SROI social-economic returns', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Direct Agrivoltaic Land-Lease Wealth Into Community Health and Education Funds', description: 'Solar-pasture financial returns must uplift rural village infrastructure and schools.' },
      { label: 'Publish Open-Source GIS Suitability Tools Free for Regional Government Planners', description: 'Empower public agencies to identify optimal marginal lands for agrivoltaic deployment without proprietary software fees.' },
      { label: 'Maintain Absolute Grid Independence and Emergency Power Resilience for Rural Dairies', description: 'Design microgrids to keep milking parlors and cold chillers running seamlessly during severe tropical storms.' },
      { label: 'Ensure Combined Land Productivity Maximizes Food and Energy Sovereignty Simultaneously', description: 'Never sacrifice pasture forage quality or food output for solar generation alone.' },
    ],
  },
  spatial_tools_hydrogen_a_i_monitoring_master_blueprint: {
    hypothesisLabel: 'Multi-Species Grazing (Cattle+Sheep) Under Mount Systems, Blended-Finance Green Bonds for Solar-Dairy, Dust Suppression via Under-Panel Grass, Compaction Prevention in Solar Corridors, Educational Eco-Parks (Clean Energy + Regenerative Cattle), Carbon-Credit Stacking (Renewables + Soil C + Methane), Maintenance Cost Reductions in Solar Parks, Automated AI Camera Monitoring & Master Agrivoltaic Blueprint Hypothesis',
    sampleALabel: 'Multi-Species Solar Grazing / Green-Bond Solar-Dairy / Dust Suppression Grass Cover / AI Camera Herd & Panel Monitor / Master Agrivoltaic Blueprint',
    sampleBLabel: 'PV Efficiency Gain +5.2%, Carbon Credit Stack $120/ha/yr, AI Monitoring Uptime 99.9% & Master Readiness 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Nat. Energy / Sustain. Cities Soc.' },
      { key: 'sys', label: 'Master Agrivoltaic Integration Pillar', type: 'text', placeholder: 'Multi-species / Green bond / Dust grass / AI camera / Master' },
      { key: 'kpi', label: 'Efficiency & Financial KPI', type: 'text', placeholder: 'PV gain % / Credit $/ha / AI uptime / Blueprint score' },
      { key: 'gain', label: 'Efficiency & Stacking Δ', type: 'text', placeholder: 'PV gain +5.2%, Credit stack $120/ha, AI 99.9%' },
      { key: 'gap', label: 'System Integration Gap', type: 'text', placeholder: 'Siloed solar and livestock operations lacking unified AI & carbon stacking' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Multi-Species Grazing, Green Bonds, Dust Control, AI Monitoring & Master Blueprint)',
      title: 'Master Node / Farm ID, Stacked Area (ha), Credit Value ($/ha/yr), AI Cameras (#) & Track',
      addLabel: 'Add Master Agrivoltaic Integration Node',
      columns: [
        { key: 'mbId', label: 'Master Node ID', type: 'text', placeholder: 'MAS-01', mono: true },
        { key: 'haN', label: 'Master Agrivoltaic Stacked Area (ha)', type: 'number', placeholder: '1500', min: '50' },
        { key: 'crUsd', label: 'Stacked Carbon Credit Value ($/ha/yr)', type: 'number', placeholder: '120', step: '10', min: '0' },
        { key: 'camN', label: 'AI Herd & Panel Monitoring Cameras (#)', type: 'number', placeholder: '64', min: '2' },
        { key: 'kind', label: 'Master Integration, AI & Carbon Stacking Track', type: 'select', options: ['Multi-Species Grazing Under Mount Systems', 'Blended-Finance Green Bonds for Solar-Dairy', 'Dust Suppression via Under-Panel Grass Cover', 'AI Camera Monitoring & Master Agrivoltaic Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (PV Efficiency Boost, Maintenance Cost Drop & Master Blueprint Maturity)',
      title: 'Baseline PV Dust Loss %, Under-Panel Grass Dust Loss %, Solar Maint Cost Cut % & Blueprint Score %',
      addLabel: 'Add Master Agrivoltaic Performance Audit',
      columns: [
        { key: 'msId', label: 'Enterprise / Hub', type: 'text', placeholder: 'HUB-01', mono: true },
        { key: 'baseVal', label: 'Baseline Bare-Soil Solar Panel Dust Loss %', type: 'number', placeholder: '8.5', step: '0.5', min: '1' },
        { key: 'endVal', label: 'Grass-Covered Under-Panel Solar Dust Loss %', type: 'number', placeholder: '1.8', step: '0.2', min: '0' },
        { key: 'maintCut', label: 'Solar Park Maintenance & Cleaning Cost Cut %', type: 'number', placeholder: '45', step: '2', min: '5', max: '90' },
        { key: 'mstOk', label: 'Master Agrivoltaic Blueprint Implementation Score %', type: 'number', placeholder: '100', step: '0', min: '100', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haN', label: 'Master Agrivoltaic Stacked Area (ha)', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Solar Panel Dust Efficiency Loss Recovery Δ' },
      { kind: 'avg', source: 'downstream', key: 'maintCut', label: 'Mean Solar Park Maintenance Cost Reduction', unit: '%', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'camN', label: 'Mean AI Monitoring Cameras Deployed', unit: ' units', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Agrivoltaic AI & IoT Telemetry Consortium', roleResponsibility: 'Deploying edge-AI cameras tracking cattle grazing distribution, panel dust, and inverter health', coordinationCadence: 'Monthly' },
      { organization: 'Green Bond Underwriters & Carbon Credit Verifiers', roleResponsibility: 'Auditing stacked carbon (renewable energy + soil carbon + methane reduction) credit issuances', coordinationCadence: 'Quarterly' },
      { organization: 'Master Agrivoltaic Research & Extension Alliances', roleResponsibility: 'Publishing open-source engineering blueprints and operating educational eco-parks globally', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Stack Carbon Credits Transparently Without Double-Counting Renewable and Soil Offsets', description: 'Maintain rigorous MRV integrity ensuring every carbon credit issued represents real, additional climate healing.' },
      { label: 'Deploy AI Monitoring Cameras With Strict Privacy Safeguards Protecting Human Farm Workers', description: 'Use computer vision exclusively for livestock welfare and panel integrity, never worker surveillance.' },
      { label: 'Share Master Agrivoltaic Engineering Blueprints Freely With Global Farming Communities', description: 'Democratize dual-use clean energy and food production designs as a public global good.' },
      { label: 'Synthesize Clean Energy Generation and Regenerative Food Security Into One Harmonious Vision', description: 'Prove that renewable energy and livestock agriculture amplify each other when guided by ecological stewardship.' },
    ],
  },
};

export function buildCluster89Config(spec: Cluster89ConfigSpec): ProjectInstrumentConfig {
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
