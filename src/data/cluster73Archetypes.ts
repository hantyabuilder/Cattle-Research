import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster73Archetype =
  | 'integrated_cattle_fish_rice_aquaponics'
  | 'wetland_peat_mangrove_forage_polders'
  | 'aquatic_feed_microalgae_duckweed_offal'
  | 'wetland_health_fluke_lepto_hoof_foodsafety'
  | 'delta_extension_boat_coops_sroi_governance';

export interface Cluster73ConfigSpec {
  slug: string;
  archetype: Cluster73Archetype;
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

const ARCHETYPES: Record<Cluster73Archetype, Tpl> = {
  integrated_cattle_fish_rice_aquaponics: {
    hypothesisLabel: 'Integrated Cattle-Fish-Duck Systems, Bio-Slurry Tilapia Plankton Boost, Dissolved Oxygen Balance, Rice-Cattle-Fish GHG Fluxes, Catfish/Carp Dairy Hatcheries, Modular Bio-Digester Aquaponics, N & P Recovery Efficiency, Biogas Polder Pumps & Zero-Discharge RAS-Dairy Parks Hypothesis',
    sampleALabel: 'Cattle-Fish-Duck / Bio-Slurry Tilapia Pond / Digester Aquaponics / Biogas Polder Pump / Zero-Discharge RAS-Dairy Park',
    sampleBLabel: 'Fish Yield +38%, N/P Recovery >=72%, Pond DO >=4.5 mg/L & Chemical Fertilizer Cut -80%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Aquaculture / Agric. Syst.' },
      { key: 'sys', label: 'Integrated Loop', type: 'text', placeholder: 'Cattle-fish-duck / Bio-slurry / RAS' },
      { key: 'dose', label: 'Slurry & Hydraulic Rate', type: 'text', placeholder: 'kg TS/ha/wk / HRT days' },
      { key: 'outcome', label: 'Yield & Nutrient Δ', type: 'text', placeholder: 'Fish +38%, N rec 72%' },
      { key: 'gap', label: 'Eutrophication Risk', type: 'text', placeholder: 'DO crash from raw dung' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Cattle-Fish Ponds, Digester Aquaponics & RAS Loops)',
      title: 'Pond / Park, Bio-Slurry Feed, Tilapia/Carp Yield, N/P Recovery % & System',
      addLabel: 'Add Integrated Aquaculture Loop',
      columns: [
        { key: 'aqId', label: 'Farm / Polder', type: 'text', placeholder: 'AQU-01', mono: true },
        { key: 'slurryKg', label: 'Treated Bio-Slurry Rate (kg TS/ha/wk)', type: 'number', placeholder: '180', min: '10' },
        { key: 'fshYld', label: 'Fish & Duck Biomass Yield (t/ha/yr)', type: 'number', placeholder: '6.4', step: '0.2', min: '0.5' },
        { key: 'npRec', label: 'Closed-Loop N & P Recovery %', type: 'number', placeholder: '74', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Integration Architecture', type: 'select', options: ['Cattle-Fish-Duck & Bio-Slurry Plankton', 'Rice-Cattle-Fish & Biogas Polder Pumps', 'Bio-Digester Aquaponics & Hatcheries', 'Zero-Discharge RAS-Dairy Parks'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Dissolved Oxygen Safety, GHG Intensity & Effluent Cut)',
      title: 'Baseline Chemical / Discharge, Integrated Net Loss, Min Dawn DO & Net Farm Margin +%',
      addLabel: 'Add Water & GHG Audit',
      columns: [
        { key: 'wqId', label: 'Pond / Trial', type: 'text', placeholder: 'PND-01', mono: true },
        { key: 'baseVal', label: 'Unintegrated N/P Discharge (kg/ha/yr)', type: 'number', placeholder: '115', step: '5', min: '5' },
        { key: 'endVal', label: 'Closed-Loop Residual Loss (kg/ha/yr)', type: 'number', placeholder: '18', step: '2', min: '0' },
        { key: 'minDo', label: 'Dawn Dissolved Oxygen (mg/L)', type: 'number', placeholder: '4.8', step: '0.2', min: '1' },
        { key: 'incUp', label: 'Smallholder Net Income Gain (+%)', type: 'number', placeholder: '44', step: '2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'fshYld', label: 'Mean Fish & Polyculture Yield', unit: ' t/ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'npRec', label: 'Mean Closed-Loop N & P Recovery', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Pond Nutrient Pollution Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'incUp', label: 'Mean Integrated Farm Profit Gain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Smallholder Polyculture & Dairy Co-Ops', roleResponsibility: 'Metering digested bio-slurry doses weekly into tilapia, carp, & catfish ponds safely', coordinationCadence: 'Weekly' },
      { organization: 'Aquaculture Water-Quality & Solar Aeration Techs', roleResponsibility: 'Monitoring dawn dissolved oxygen and running shared barn-tank solar bio-filters', coordinationCadence: 'Weekly' },
      { organization: 'Lowland Rice-Fish-Cattle Extension Teams', roleResponsibility: 'Scheduling seasonal water-table shifts and biogas polder drainage pumps equitably', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Never Dump Raw Untreated Cattle Dung into Fish Ponds', description: 'Always pre-digest dung through biogas reactors or compost buffers to prevent dawn fish kills.' },
      { label: 'Protect Downstream Rivers with Zero-Discharge Buffers', description: 'Route overflow pond water through reed beds or rice paddies rather than open streams.' },
      { label: 'Share Biogas & Solar Water Pumps Fairly Among Neighbors', description: 'Prevent large pond owners from monopolizing dry-season polder irrigation water.' },
      { label: 'Monitor Pond Ammonia & Dawn Dissolved Oxygen Daily', description: 'Pause slurry dosing immediately whenever morning DO drops below 4.0 mg/L.' },
    ],
  },
  wetland_peat_mangrove_forage_polders: {
    hypothesisLabel: 'Rewetted Peatland Cut-and-Carry Cattle Systems, Swamp-Adapted Breeds (Kerbau Rawa vs. Bos indicus), Elevated Floodplain Bamboo/Timber Shelters, Salt-Tolerant Paspalum vaginatum on Shrimp Dykes, Riparian Eutrophication Buffers, Rainwater Polders, Paludiculture Subsidence Control, Marsh/Reed Grazing, Acid Sulfate Remediation, Mangrove-Silvopasture Carbon & Drained vs. Rewetted SOM Hypothesis',
    sampleALabel: 'Rewetted Peat Cut-and-Carry / Kerbau Rawa Wetland Grazing / Paspalum Dyke Forage / Flood Shelter / Mangrove-Silvopasture',
    sampleBLabel: 'Peat Subsidence -82%, Mangrove/Wetland C +14 tCO2e/ha/yr, Zero Flood Herd Loss & Salt-Dyke Forage +9.5 t DM/ha',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Wetl. Ecol. Manag. / Geoderma' },
      { key: 'biome', label: 'Wetland / Dyke Setting', type: 'text', placeholder: 'Rewetted peat / Coastal dyke / Estuary' },
      { key: 'practice', label: 'Forage / Infrastructure', type: 'text', placeholder: 'Paludiculture / Paspalum / Flood loft' },
      { key: 'impact', label: 'Soil, C & Yield Δ', type: 'text', placeholder: 'Subsidence -82%, +14 tCO2e' },
      { key: 'gap', label: 'Acid / Tidal Stress', type: 'text', placeholder: 'Pyrite pH <3.8 & salinity' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Peat Paludiculture, Brackish Dykes, Flood Shelters & Buffers)',
      title: 'Wetland / Plot, Rewetted Area, Forage DM Yield, Water Table (cm) & System',
      addLabel: 'Add Wetland & Dyke System',
      columns: [
        { key: 'wtId', label: 'Peat / Dyke Plot', type: 'text', placeholder: 'WET-01', mono: true },
        { key: 'haCov', label: 'Wetland Buffer / Dyke Area (ha)', type: 'number', placeholder: '45', min: '1' },
        { key: 'dmYld', label: 'Salt/Swamp Forage Yield (t DM/ha/yr)', type: 'number', placeholder: '12.5', step: '0.5', min: '1' },
        { key: 'wtCm', label: 'Mean Water Table Depth (-cm)', type: 'number', placeholder: '28', step: '2', min: '0' },
        { key: 'kind', label: 'Wetland Ecosystem Practice', type: 'select', options: ['Rewetted Peat Paludiculture & Cut-and-Carry', 'Swamp-Adapted Breeds & Marsh/Reed Grazing', 'Salt-Tolerant Shrimp Dykes & Mangrove Buffers', 'Elevated Flood Shelters, Acid Lime & Polders'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Peat Subsidence/CO2 Cut, Dyke Stability & Survival)',
      title: 'Drained Subsidence/Loss, Rewetted Loss, Soil pH / C Gain & Herd Survival %',
      addLabel: 'Add Wetland Resilience Metric',
      columns: [
        { key: 'rsId', label: 'Zone / Season', type: 'text', placeholder: 'PT-26', mono: true },
        { key: 'baseVal', label: 'Drained Peat CO2 Loss (tCO2e/ha/yr)', type: 'number', placeholder: '42', step: '2', min: '1' },
        { key: 'endVal', label: 'Rewetted Paludiculture Flux (tCO2e/ha/yr)', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'soilPh', label: 'Remediated Acid-Sulfate Soil pH', type: 'number', placeholder: '5.8', step: '0.1', min: '2.5', max: '8' },
        { key: 'srvPct', label: 'Monsoon Herd Survival %', type: 'number', placeholder: '99.5', step: '0.5', min: '50', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'haCov', label: 'Wetland & Dyke Hectares Restored', unit: ' ha', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Peat Oxidation & Subsidence Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'dmYld', label: 'Mean Brackish/Swamp Forage Yield', unit: ' t DM/ha', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'srvPct', label: 'Mean Monsoon Flood Herd Survival', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Peatland Restoration & Mangrove Forest Rangers', roleResponsibility: 'Enforcing zero-drainage water tables and protecting estuary mangrove silvopasture belts', coordinationCadence: 'Monthly' },
      { organization: 'Swamp Buffalo & Coastal Dyke Graziers', roleResponsibility: 'Rotating Kerbau Rawa grazing on reed channels while harvesting Paspalum off shrimp dykes', coordinationCadence: 'Monthly' },
      { organization: 'Floodplain Carpentry & Polder Associations', roleResponsibility: 'Building elevated bamboo-timber monsoon shelters and freshwater rainwater polders', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Strictly Ban New Peatland Drainage for Cattle Pastures', description: 'Use high-water-table paludiculture cut-and-carry instead of draining deep tropical carbon.' },
      { label: 'Protect Migratory Waterbird Nesting Windows', description: 'Close reed-channel grazing reserves cleanly during peak migratory breeding seasons.' },
      { label: 'Avoid Excavating Acid-Sulfate Pyrite Layers Unbuffered', description: 'Neutralize coastal dyke spoils with crushed oyster shell lime and aged manure compost.' },
      { label: 'Ensure Elevated Flood Shelters Fit All Herd Households', description: 'Design shared monsoon cattle lofts accessible even to landless share-herders.' },
    ],
  },
  aquatic_feed_microalgae_duckweed_offal: {
    hypothesisLabel: 'Floating Azolla & Water-Spinach Forage Gardens, Water Hyacinth Silage Preservation, Ensiled Fish-Offal Bypass Protein for Calves, Microalgae Cultivation Polishing Dairy Wastewater for Aquafeed, Duckweed (Lemna minor) on Effluent Lagoons, Trace Mineral Gaps (Cu, Co, Se) in Peatland Forages & Solar-Dried Fish-Forage Multi-Nutrient Blocks Hypothesis',
    sampleALabel: 'Floating Azolla Pond Garden / Water Hyacinth Silage / Ensiled Fish-Offal Calf Protein / Wastewater Microalgae / Lemna Duckweed',
    sampleBLabel: 'Imported Soy Meal Cut -65%, Calf ADG +24%, Dairy Wastewater COD -84% & Invasive Weed Cleared 18 t/ha',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Anim. Feed Sci. Technol. / Bioresour.' },
      { key: 'feed', label: 'Aquatic Feed Source', type: 'text', placeholder: 'Azolla / Lemna / Hyacinth / Fish-offal' },
      { key: 'cpPct', label: 'Crude Protein & Processing', type: 'text', placeholder: '24–38% CP / Molasses silage / Solar block' },
      { key: 'gain', label: 'Growth & Feed Cost Δ', type: 'text', placeholder: 'ADG +24%, Soy cut -65%' },
      { key: 'gap', label: 'Palatability / Mineral Risk', type: 'text', placeholder: 'High moisture / Low Cu-Co-Se' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Aquatic Protein Ponds, Weed Silage & Wastewater Microalgae)',
      title: 'Pond / Plant, Aquatic Biomass Yield, Crude Protein %, Wastewater COD Cut % & Feed',
      addLabel: 'Add Aquatic Feed System',
      columns: [
        { key: 'afId', label: 'Feed / Lagoon', type: 'text', placeholder: 'AQF-01', mono: true },
        { key: 'bioYld', label: 'Dry Aquatic Feed Output (t DM/ha/yr)', type: 'number', placeholder: '18.5', step: '0.5', min: '0.5' },
        { key: 'cpPct', label: 'Forage / Meal Crude Protein %', type: 'number', placeholder: '28', step: '1', min: '8', max: '65' },
        { key: 'codCut', label: 'Dairy Wastewater COD/N Removal %', type: 'number', placeholder: '84', step: '2', min: '0', max: '100' },
        { key: 'kind', label: 'Aquatic Feed Pathway', type: 'select', options: ['Floating Azolla, Water Spinach & Lemna Duckweed', 'Water Hyacinth Silage & Aquatic Weed Clearance', 'Ensiled Fish Offal & Solar Fish-Forage Blocks', 'Dairy Wastewater Microalgae & Peat Cu/Co/Se Fix'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Soy Substitution, Calf Gain & Mineral Correction)',
      title: 'Baseline Feed Cost / Imported Soy, Replaced Cost, Calf ADG Gain +% & Mineral Balance %',
      addLabel: 'Add Ration & Growth Trial',
      columns: [
        { key: 'fdId', label: 'Ration / Cohort', type: 'text', placeholder: 'RAT-01', mono: true },
        { key: 'baseVal', label: 'Baseline Purchased Protein Cost ($/hd/mo)', type: 'number', placeholder: '24', step: '1', min: '1' },
        { key: 'endVal', label: 'Aquatic-Substituted Cost ($/hd/mo)', type: 'number', placeholder: '9', step: '1', min: '0' },
        { key: 'adgUp', label: 'Calf & Lactation Gain (+%)', type: 'number', placeholder: '24', step: '2', min: '0' },
        { key: 'minOk', label: 'Peatland Cu/Co/Se Mineral Sufficiency %', type: 'number', placeholder: '96', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'avg', source: 'upstream', key: 'bioYld', label: 'Mean Aquatic Feed Dry Matter Yield', unit: ' t DM/ha', digits: 1 },
      { kind: 'avg', source: 'upstream', key: 'codCut', label: 'Mean Microalgae/Duckweed Effluent Polish', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Purchased Feed & Soy Cost Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'adgUp', label: 'Mean Calf & Dairy Output Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Fish-Landing & Smallholder Block Makers', roleResponsibility: 'Ensiling clean fish trimmings with molasses into shelf-stable solar nutrient blocks', coordinationCadence: 'Monthly' },
      { organization: 'Lagoon Azolla, Lemna & Microalgae Operators', roleResponsibility: 'Harvesting floating biomass daily from polished cattle bio-slurry raceways', coordinationCadence: 'Weekly' },
      { organization: 'Ruminant Mineral & Forage Nutritionists', roleResponsibility: 'Balancing Cu, Co, Se deficits in acidic swamp grasses alongside weed-silage rations', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Screen Aquatic Weeds for Heavy Metals Before Cattle Feeding', description: 'Never harvest water hyacinth from industrial or mining-polluted canals as fodder.' },
      { label: 'Prevent Microbial Spoilage in Fish-Offal Silage', description: 'Verify rapid pH <4.2 lactic fermentation before offering fish-silage protein to calves.' },
      { label: 'Eliminate Peatland Trace-Mineral Deficiencies Humanely', description: 'Supply chelated Cu/Co/Se mineral blocks where acidic wetland grasses trigger anemia.' },
      { label: 'Keep Duckweed & Microalgae Lagoons Safe from Antibiotic Carryover', description: 'Segregate hospital-cow manure away from feed-grade aquatic biomass raceways.' },
    ],
  },
  wetland_health_fluke_lepto_hoof_foodsafety: {
    hypothesisLabel: 'Heavy Metal & Pathogen Bioaccumulation in Bio-Slurry Fish, Liver Fluke (Fasciola gigantica) Wetland Control, Soil Bearing Capacity & Tidal Hoof Health, Flood-Zone Leptospirosis Foot Hygiene, Circular-Farm Fish Food Safety, Multi-Stage Wetland Pathogen Attenuation & Aquatic-Safe Botanical Antiparasitics Hypothesis',
    sampleALabel: 'Fasciola Fluke Break / Multi-Stage Pathogen Pond / Tidal Hoof Deck / Lepto Boot Hygiene / Aquatic-Safe Botanical Anthelmintic',
    sampleBLabel: 'Fasciola Prevalence -78%, Fish E. coli/Metals 100% Below Codex, Hoof Rot -74% & Zero Aquatic Toxicity',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Vet. Parasitol. / Food Control' },
      { key: 'hazard', label: 'Wetland / Food Hazard', type: 'text', placeholder: 'Fasciola / Lepto / Hoof rot / Heavy metals' },
      { key: 'control', label: 'One Health Barrier', type: 'text', placeholder: '3-stage pond / Slatted loft / Botanical' },
      { key: 'reduction', label: 'Risk Reduction Δ', type: 'text', placeholder: 'Fluke -78%, 100% safe fish' },
      { key: 'gap', label: 'Reinfection Pathway', type: 'text', placeholder: 'Lymnaea snail & ivermectin runoff' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Pathogen Attenuation Ponds, Fluke & Hoof Prevention & Botanicals)',
      title: 'Village / Farm, Herds & Ponds Screened, Log Pathogen Drop, Aquatic Safe % & Hazard',
      addLabel: 'Add Wetland One Health Control',
      columns: [
        { key: 'whId', label: 'Zone / Clinic', type: 'text', placeholder: 'WOH-01', mono: true },
        { key: 'hrdN', label: 'Wetland Herds & Ponds Screened (#)', type: 'number', placeholder: '120', min: '1' },
        { key: 'logDrop', label: 'Multi-Stage Pond Pathogen Drop (log10)', type: 'number', placeholder: '4.2', step: '0.2', min: '0.5' },
        { key: 'aqSafe', label: 'Fish/Pond Ecotox Safety Compliance %', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Wetland Biosecurity Control', type: 'select', options: ['Fasciola gigantica Snail & Cut-Forage Break', 'Multi-Stage Pond Pathogen & Heavy Metal Safety', 'Tidal Hoof Care & Leptospirosis Foot Hygiene', 'Aquatic-Safe Botanical Antiparasitics'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Fluke/Hoof Drop, Fish Safety & Consumer Trust)',
      title: 'Baseline Fluke/Hoof %, Treated %, Codex Fish Safety Pass % & Consumer WTP +%',
      addLabel: 'Add Safety & Surveillance Outcome',
      columns: [
        { key: 'fsId', label: 'Cohort / Market', type: 'text', placeholder: 'SAF-01', mono: true },
        { key: 'baseVal', label: 'Unprotected Fluke / Hoof Disease %', type: 'number', placeholder: '42', step: '2', min: '1' },
        { key: 'endVal', label: 'Managed Wetland Disease %', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'codexOk', label: 'Fish Heavy Metal & Microbial Pass %', type: 'number', placeholder: '100', step: '2', min: '50', max: '100' },
        { key: 'wtpUp', label: 'Certified Safe Circular-Fish Trust %', type: 'number', placeholder: '89', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hrdN', label: 'Wetland Herds & Ponds Audited', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Liver Fluke & Tidal Hoof Disease Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'logDrop', label: 'Mean Multi-Stage Pond Pathogen Reduction', unit: ' log', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'codexOk', label: 'Mean Circular-Fish Food Safety Pass', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Wetland Veterinarians & Snail-Ecology Units', roleResponsibility: 'Mapping Lymnaea snail habitats and advising sun-wilting of flooded rice-straw cut forage', coordinationCadence: 'Monthly' },
      { organization: 'Public Food-Safety & Aquaculture Labs', roleResponsibility: 'Testing circular pond tilapia & catfish for Salmonella, As/Cd/Pb, & veterinary residues', coordinationCadence: 'Quarterly' },
      { organization: 'Flood-Zone Farmer Health & Hoof Clinics', roleResponsibility: 'Supplying rubber waders, copper-free hoof baths, & leptospirosis prophylaxis education', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Replace Aquatic-Toxic Avermectins with Botanical Alternatives', description: 'Protect freshwater shrimp, snails, and fry from lethal ivermectin manure leaching.' },
      { label: 'Enforce 3-Stage Retention Before Harvested Fish Ponds', description: 'Keep raw barn washings strictly isolated from food-fish ponds via settling & duckweed cells.' },
      { label: 'Protect Farm Workers Against Floodwater Leptospirosis', description: 'Provide affordable waterproof boots and wound care in every inundated cattle village.' },
      { label: 'Sun-Wilt Floodplain Grasses 48 Hours to Kill Metacercariae', description: 'Break Fasciola liver-fluke transmission without poisoning wetland ecosystems.' },
    ],
  },
  delta_extension_boat_coops_sroi_governance: {
    hypothesisLabel: 'Dairy-Catfish Economic Diversification, Mobile Boat Vet & Milk-Collection Clinics, Women Smoked-Fish + Artisanal Dairy Co-Ops, Flood Early-Warning Evacuation Platforms, Bridging Fisheries-Livestock Extension Curricula, Wetland Restoration SROI, Tidal Swamp Trade-Offs, Shared Water Governance, Coastal Joint Solar Cold-Hubs, Tri-Commodity Delta Resilience, Open Nutrient Calculators, Zero-Grazing Policy Incentives & Master Wetland Blueprint Hypothesis',
    sampleALabel: 'Boat Vet & Milk Clinic / Women Fish+Dairy Co-Op / Coastal Joint Solar Cold Hub / Shared Water Governance / Open Nutrient Calculator',
    sampleBLabel: 'Wetland Hub SROI 3.6:1, Spoilage -76%, Delta Income +52% & Joint Fisheries-Livestock Extension Reach ×3',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Ecol. Econ.' },
      { key: 'model', label: 'Delta Institutional Model', type: 'text', placeholder: 'Boat clinic / Joint cold hub / Water compact' },
      { key: 'scope', label: 'Stakeholders United', type: 'text', placeholder: 'Fisher-farmers / Women co-ops / Agencies' },
      { key: 'impact', label: 'Resilience & SROI Δ', type: 'text', placeholder: 'SROI 3.6:1, Spoilage -76%' },
      { key: 'gap', label: 'Governance Silo', type: 'text', placeholder: 'Split Ag vs. Marine ministries' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Boat Clinics, Joint Cold Hubs, Women Co-Ops & Water Rules)',
      title: 'Delta Hub, Fisher-Farmer Households, Joint Cold/Clinic Reach, SROI Ratio & Pillar',
      addLabel: 'Add Delta Synergy Initiative',
      columns: [
        { key: 'dlId', label: 'Delta / Basin Hub', type: 'text', placeholder: 'DLT-01', mono: true },
        { key: 'hhN', label: 'Tri-Commodity Delta Households (#)', type: 'number', placeholder: '340', min: '1' },
        { key: 'spoilCut', label: 'Joint Cold-Hub & Boat Spoilage Cut %', type: 'number', placeholder: '76', step: '2', min: '0', max: '100' },
        { key: 'sroi', label: 'Wetland Circular SROI Ratio (x:1)', type: 'number', placeholder: '3.6', step: '0.2', min: '0.5' },
        { key: 'kind', label: 'Delta Governance Track', type: 'select', options: ['Boat Vet/Milk Clinics & Joint Solar Cold Hubs', 'Women Fish+Dairy Co-Ops & Early Flood Alerts', 'Bridging Fisheries-Livestock Extension & Tools', 'Water Governance, Policy Incentives & Master Plan'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Delta Income Gain, Spoilage Cut & Ministry Alignment)',
      title: 'Siloed Loss / Income Risk, Integrated Outcome, Extension Bridges & Zero-Grazing Adoption %',
      addLabel: 'Add Delta Impact Audit',
      columns: [
        { key: 'diId', label: 'Basin / Policy', type: 'text', placeholder: 'BAS-01', mono: true },
        { key: 'baseVal', label: 'Pre-Hub Milk & Fish Spoilage %', type: 'number', placeholder: '34', step: '2', min: '1' },
        { key: 'endVal', label: 'Joint Solar Hub & Boat Spoilage %', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'incUp', label: 'Tri-Commodity Household Resilience (+%)', type: 'number', placeholder: '52', step: '2', min: '0' },
        { key: 'zgPct', label: 'Wetland Zero-Grazing Incentive Uptake %', type: 'number', placeholder: '84', step: '2', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Delta Tri-Commodity Households Reached', unit: '', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Coastal Fish & Milk Spoilage Cut Δ' },
      { kind: 'avg', source: 'upstream', key: 'sroi', label: 'Mean Wetland Circular Hub SROI', unit: ':1', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'incUp', label: 'Mean Delta Household Income Lift', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Joint Fisheries & Livestock Ministry Desks', roleResponsibility: 'Merging siloed extension budgets and certifying open rice-fish-cattle nutrient calculators', coordinationCadence: 'Quarterly' },
      { organization: 'Women Smoked-Fish & Artisanal Dairy Co-Ops', roleResponsibility: 'Sharing coastal solar cold hubs and hygienically separated food-processing sheds', coordinationCadence: 'Monthly' },
      { organization: 'Riverine Boat Vet Clinics & Flood Alert Teams', roleResponsibility: 'Dispatching barge milk chillers, vaccines, and upstream flood evacuation SMS alerts', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Share Coastal Cold Chains Equitably Between Fishers and Herders', description: 'Keep clean milk cans and fresh fish catches in hygienically partitioned solar bays.' },
      { label: 'Reject Destructive Tidal Swamp Clearance', description: 'Audit ecological trade-offs honestly; never convert intact biodiversity swamps into farms.' },
      { label: 'Keep Open Nutrient-Balance Calculators Free for Village Advisors', description: 'Publish offline-capable manure-to-pond dosing tools in local languages.' },
      { label: 'Center Women’s Ownership in Dual Fish-Dairy Micro-Enterprises', description: 'Ensure joint cooperative revenues flow directly to women processors and caregivers.' },
    ],
  },
};

export function buildCluster73Config(spec: Cluster73ConfigSpec): ProjectInstrumentConfig {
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
