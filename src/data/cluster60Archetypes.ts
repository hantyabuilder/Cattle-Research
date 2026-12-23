import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster60Archetype =
  | 'veg_tanning_enzymes_zero_chrome'
  | 'hide_quality_flaying_freezing_solar'
  | 'collagen_keratin_gelatin_heparin_bio'
  | 'women_artisans_wayang_fashion_sroi'
  | 'tannery_effluent_charters_export_blueprint';

export interface Cluster60ConfigSpec {
  slug: string;
  archetype: Cluster60Archetype;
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

const ARCHETYPES: Record<Cluster60Archetype, Tpl> = {
  veg_tanning_enzymes_zero_chrome: {
    hypothesisLabel: 'Mangrove/Acacia Bark Tanning, Casein-Beeswax Finishes, Enzymatic Unhairing, Tallow Balms, Chitosan Mold Guard, Veg vs. PU LCA, Open Guides, Zeolite-Ti Tanning, Natural Dyes & Soil Decay Hypothesis',
    sampleALabel: 'Bark Veg-Tan / Casein-Wax / Enzyme Unhair / Tallow Balm / Chitosan Guard / LCA vs. PU / Zeolite-Ti / Indigo-Turmeric / Soil Decay',
    sampleBLabel: 'Cr6+ & Sulfide 0 ppm, Tear N/mm, Soil Biodegrade 94% & Plastic Microfiber 0',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Clean. Prod. / JALCA' },
      { key: 'chem', label: 'Bio-Chemistry', type: 'text', placeholder: 'Acacia / Protease / Zeolite / Dye' },
      { key: 'spec', label: 'Leather Spec', type: 'text', placeholder: '82°C shrink, >20 N/mm' },
      { key: 'env', label: 'Toxicity / Decay Δ', type: 'text', placeholder: '0 Cr6+, 94% decay' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Tanning speed / mold' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Clean Chemistry & Tanning Batches)',
      title: 'Batch ID, Hides/kg Treated, Chrome/Sulfide-Free % & Chemistry Track',
      addLabel: 'Add Tanning Batch',
      columns: [
        { key: 'tbId', label: 'Drum / Batch', type: 'text', placeholder: 'VEG-01', mono: true },
        { key: 'hidN', label: 'Hides Processed (#)', type: 'number', placeholder: '65', min: '1' },
        { key: 'tearN', label: 'Tear Strength (N/mm)', type: 'number', placeholder: '26', step: '1', min: '5' },
        { key: 'bioPct', label: 'Cr / Azo / PU-Free %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'kind', label: 'Bio-Process', type: 'select', options: ['Acacia / Mangrove Bark Veg-Tanning', 'Enzymatic Sulfide-Free Unhairing', 'Casein-Beeswax / Tallow / Chitosan Coats', 'Zeolite-Ti / Indigo-Sappanwood / Soil Decay'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Effluent Toxicity & Biodegradability)',
      title: 'Chrome-Salt BOD/Tox, Botanical Batch Level, Biodegrade % & Shrink Temp',
      addLabel: 'Add Material Assay',
      columns: [
        { key: 'maId', label: 'Lot / Soil Test', type: 'text', placeholder: 'LOT-04', mono: true },
        { key: 'baseVal', label: 'Baseline Chrome/Sulfide', type: 'number', placeholder: '100', step: '1', min: '1' },
        { key: 'endVal', label: 'Bio-Tanned Tox/Waste', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'decPct', label: 'Soil Biodegrade / Fast %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'shrC', label: 'Shrink Temp (°C)', type: 'number', placeholder: '81', step: '1', min: '50' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hidN', label: 'Ethically Tanned Hides', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'tearN', label: 'Mean Stitch Tear Strength', unit: ' N/mm', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Cr6+ / Sulfide Tox Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'decPct', label: 'Mean Soil Decay / Colorfast', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Rural Vegetable-Tanning Co-Ops', roleResponsibility: 'Operating closed bark-tannin drums, enzyme unhair pits, and natural indigo vats', coordinationCadence: 'Monthly' },
      { organization: 'Leather Chemistry & Bio-Finish Labs', roleResponsibility: 'Standardizing casein-beeswax topcoats, zeolite cross-linkers, and soil decay tests', coordinationCadence: 'Quarterly' },
      { organization: 'Slow-Fashion & Footwear Buyers', roleResponsibility: 'Qualifying 82°C shrink heat resistance and zero heavy-metal/azo export compliance', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Chromium or Toxic Sulfides', description: 'Ban hexavalent chrome, PCP antimold, and azo dyes across every workshop.' },
      { label: 'Harvest Bark Sustainably Only', description: 'Source tannins strictly from pruned forestry waste or fallen bark offcuts.' },
      { label: 'Ensure End-of-Life Compostability', description: 'Keep finishes natural casein/beeswax so leather never sheds forever plastics.' },
      { label: 'Publish Botanical Tanning Recipes Free', description: 'Share exact Baume, enzyme, and natural dye curves open-source with craft guilds.' },
    ],
  },
  hide_quality_flaying_freezing_solar: {
    hypothesisLabel: 'Tick/Branding Hide Loss, Freeze-Branding/Muzzle ID, Co-Location Zero-Salt Parks, Zebu Tensile Strength, Solar Dryers, Flaying Knives, Salt-Free Chilling, Tick-Milk-Hide Synergy & Village Collection Hubs Hypothesis',
    sampleALabel: 'Tick/Iron Hide Loss / Muzzle Biometric ID / Zero-Salt Park / Zebu Tensile / Solar Dryer / Curved Flaying Knife / Cold Locker / Tick Synergy / Hubs',
    sampleBLabel: 'Grade-A Hide %, Brine Salt 0 kg, Flay Gouge Cut 92% & Extra Value per Animal',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Meat Sci. / Trop. Anim. Health' },
      { key: 'stage', label: 'Pre-/Post-Slaughter', type: 'text', placeholder: 'Muzzle ID / Flay / Cold Locker' },
      { key: 'scale', label: 'Abattoir Scope', type: 'text', placeholder: '150–2,000 hides' },
      { key: 'grade', label: 'Grade-A / Salt Δ', type: 'text', placeholder: '2× Grade-A, 0 kg salt' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Hot-iron habits / cuts' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Abattoirs, Farms & Collection Hubs)',
      title: 'Hub ID, Hides Graded, Grade-A % & Pre-/Post-Slaughter Track',
      addLabel: 'Add Hide Quality Hub',
      columns: [
        { key: 'hqId', label: 'Abattoir / Hub', type: 'text', placeholder: 'HID-01', mono: true },
        { key: 'hidN', label: 'Hides Collected (#)', type: 'number', placeholder: '320', min: '1' },
        { key: 'grdPct', label: 'Prime Grade-A %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'sltZero', label: 'Salt-Free Share %', type: 'number', placeholder: '100', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Intervention', type: 'select', options: ['Tick Care + Muzzle ID (No Hot Iron)', 'Curved Flaying Knives & Butcher Training', 'Solar Tunnel Dryers / 4°C Hide Lockers', 'Zero-Salt Co-Location / 8-Village Hubs'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Defect Drops & Farmer Bonus)',
      title: 'Baseline Gouge/Salt Loss, Post-Care Defect %, Value Jump +$ & EC Drop',
      addLabel: 'Add Auction Audit',
      columns: [
        { key: 'aaId', label: 'Lot / Month', type: 'text', placeholder: 'LOT-09', mono: true },
        { key: 'baseVal', label: 'Baseline Reject/Gouge %', type: 'number', placeholder: '58', step: '1', min: '1' },
        { key: 'endVal', label: 'Post-Training Defect %', type: 'number', placeholder: '7', step: '1', min: '0' },
        { key: 'valAdd', label: 'Hide Value Lift (+$/hd)', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'ecCut', label: 'Brine Salt Cut (%)', type: 'number', placeholder: '98', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hidN', label: 'Clean Hides Aggregated', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'grdPct', label: 'Mean Prime Grade-A Rate', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Butcher Gouge & Scar Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'valAdd', label: 'Mean Value Lift per Hide', unit: ' $', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Abattoir Butchers & Flaying Trainers', roleResponsibility: 'Using curved safety-tip skinning knives and clean carcass hoists eliminating cuts', coordinationCadence: 'Monthly' },
      { organization: 'Village Cattle & Tick-Control Co-Ops', roleResponsibility: 'Replacing hot-iron brands with biometric muzzle IDs and botanical tick sprays', coordinationCadence: 'Monthly' },
      { organization: 'Solar Hide-Locker & Park Operators', roleResponsibility: 'Operating 4°C salt-free chilling units and green-hide delivery tuk-tuk hubs', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'Stop Painful Hot-Iron Branding', description: 'Use painless smartphone muzzle biometrics and ear tags preserving whole hides.' },
      { label: 'Eliminate Rock-Salt Soil Salinization', description: 'Chill or green-tan fresh hides locally instead of dumping tons of NaCl brine.' },
      { label: 'Share Grade-A Hide Bonuses Fairly', description: 'Pay clean-care keepers transparent auction premiums over ungraded flat rates.' },
      { label: 'Respect Bali & Ongole Heritage Fiber', description: 'Reward superior indigenous tropical cattle leather tensile density directly.' },
    ],
  },
  collagen_keratin_gelatin_heparin_bio: {
    hypothesisLabel: 'Tannery-Shaving Fertilizers, Halal Collagen Casings, Medical Burn Collagen, Keratin Foliar Sprays, Hair Packaging Foam, Heparin/Bile Extraction, Tallow Bio-Lubes, Bone-P/Struvite, Cow-Hair Acoustic Tiles & Bone Gelatin Hypothesis',
    sampleALabel: 'Collagen N-Fertilizer / Halal Casings / Burn Grafts / Keratin Foliar / Hair Foam / Heparin-Bile / Tallow Bio-Lube / Bone Struvite / Hair Tiles / Bone Gelatin',
    sampleBLabel: 'Biomedical Purity >96%, Value Multiplier 80×, Plastic/Import Cut % & Zero-Waste Recovery',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Biomater. / Bioresour. Technol.' },
      { key: 'stream', label: 'Non-Food Bio-Product', type: 'text', placeholder: 'Collagen / Keratin / Heparin / Gelatin' },
      { key: 'yield', label: 'Extraction Yield', type: 'text', placeholder: '250g Bloom / 89% ester' },
      { key: 'safety', label: 'Purity / Sterility', type: 'text', placeholder: 'Pyrogen 0, Halal 100%' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cold-chain collection' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Bio-Refining & Biomaterial Streams)',
      title: 'Plant / Lab, By-Product Feed kg/d, Purity/Halal % & Bio-Product Track',
      addLabel: 'Add Bio-Refining Line',
      columns: [
        { key: 'brId', label: 'Bio-Refinery', type: 'text', placeholder: 'BIO-01', mono: true },
        { key: 'matKg', label: 'Offal / Hair / Bone (kg/d)', type: 'number', placeholder: '450', step: '25', min: '1' },
        { key: 'purPct', label: 'Purity / Halal Spec %', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
        { key: 'recPct', label: 'Mass Recovery %', type: 'number', placeholder: '88', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Biomaterial Stream', type: 'select', options: ['Medical Collagen / Halal Casings / Bone Gelatin', 'Heparin & Bile Salts / Tallow Bio-Lubes', 'Keratin Foliar Sprays / Collagen N-Pellets / Struvite', 'Hair Bio-Foam Packaging / Acoustic Latex Tiles'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Import Substitution & Bio-Value)',
      title: 'Raw Disposal/Waste Cost, Bio-Product Value, Plastic/Import Cut % & Multiplier',
      addLabel: 'Add Bio-Refinery Audit',
      columns: [
        { key: 'baId', label: 'Lot / Quarter', type: 'text', placeholder: 'BIO-Q4', mono: true },
        { key: 'baseVal', label: 'Raw Waste Dump ($/t)', type: 'number', placeholder: '45', step: '5', min: '1' },
        { key: 'endVal', label: 'Unrecovered Slurry Loss', type: 'number', placeholder: '4', step: '1', min: '0' },
        { key: 'subPct', label: 'Plastic / Import Cut %', type: 'number', placeholder: '82', step: '1', min: '0', max: '100' },
        { key: 'valX', label: 'Value Multiplier (×)', type: 'number', placeholder: '28', step: '2', min: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'matKg', label: 'By-Products Bio-Refined', unit: ' kg/d', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'purPct', label: 'Mean Purity & Halal Spec', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Solid Waste Burden Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'valX', label: 'Mean Bio-Value Multiplier', unit: '×', digits: 0 },
    ],
    defaultStakeholders: [
      { organization: 'Biomedical & Pharma Bio-Refineries', roleResponsibility: 'Purifying pyrogen-free Type I burn collagen, 250g bone gelatin, and mucosal heparin', coordinationCadence: 'Quarterly' },
      { organization: 'Organic Agro-Bio-Stimulant Makers', roleResponsibility: 'Producing horn-hoof L-amino foliar feeds, slow-N leather pellets, and bone struvite', coordinationCadence: 'Monthly' },
      { organization: 'Green Packaging & Acoustic Mills', roleResponsibility: 'Pressing unhaired cattle hair with cassava starch and Hevea latex into zero-EPS boards', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Source Only Vet-Inspected Organs', description: 'Prohibit offal bio-refining from uninspected or diseased animals strictly.' },
      { label: 'Ensure Strict Halal & Traceability Integrity', description: 'Keep certified halal bovine gelatin and casing streams auditable end-to-end.' },
      { label: 'Replace Styrofoam & Mineral Oils', description: 'Deploy cattle-hair bio-foams and tallow chain lubricants across local workshops.' },
      { label: 'Feed Waste Nitrogen & P Back to Soil', description: 'Close crop nutrient loops using veg-tan collagen pellets and bone struvite.' },
    ],
  },
  women_artisans_wayang_fashion_sroi: {
    hypothesisLabel: 'Women Leather Co-Ops, Fair-Trade Hide Shares, Artisanal Horn/Bone, Ethical Fashion Deals, Tail-Hair Weaving, Wayang Kulit Heritage, Artisan Health, Supply Bottlenecks, Design Studios, SROI & Youth Craft Guilds Hypothesis',
    sampleALabel: 'Women Co-Op / Fair-Share Bonus / Horn Jewelry / Ethical Brand / Tail-Hair Loom / Wayang Parchment / VOC Safe / Design Studio / SROI / Youth Guild',
    sampleBLabel: 'Craft Value Multiplier 4.8×, SROI 5.2×, Benzene VOC 0 ppm & Women/Youth Placement 94%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., World Dev. / Craft Res.' },
      { key: 'guild', label: 'Artisan / Equity', type: 'text', placeholder: 'Women Co-Op / Wayang / Horn' },
      { key: 'cohort', label: 'Crafter Scope', type: 'text', placeholder: '30–400 rural artisans' },
      { key: 'sroi', label: 'Value / SROI Δ', type: 'text', placeholder: '4.8× value, 5.2× SROI' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Broker / glue fumes' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Women’s Guilds, Heritage & Youth Studios)',
      title: 'Studio / Co-Op, Artisans Active, Safe-Air VOC Pass % & Craft Track',
      addLabel: 'Add Craft Cooperative',
      columns: [
        { key: 'acId', label: 'Guild / Studio', type: 'text', placeholder: 'ART-01', mono: true },
        { key: 'artN', label: 'Artisans / Youth (#)', type: 'number', placeholder: '75', min: '1' },
        { key: 'wmnPct', label: 'Women Leadership %', type: 'number', placeholder: '86', step: '1', min: '0', max: '100' },
        { key: 'vocPct', label: 'Solvent/Dust-Safe %', type: 'number', placeholder: '100', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Enterprise Pillar', type: 'select', options: ['Women Ethical Leather Goods Co-Ops', 'Horn, Bone & Tail-Hair Zero-Plastic Craft', 'Wayang Kulit Heritage & Design Incubators', 'Youth Bio-Refine / Artisan PPE / Logistics'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Craft Value Multiplier & SROI)',
      title: 'Raw Hide Broker Share, Finished Co-Op Earnings, Placement % & SROI ×',
      addLabel: 'Add Cooperative Audit',
      columns: [
        { key: 'caId', label: 'Year / Season', type: 'text', placeholder: 'YR-02', mono: true },
        { key: 'baseVal', label: 'Baseline Raw Margin ($/mo)', type: 'number', placeholder: '85', step: '5', min: '1' },
        { key: 'endVal', label: 'Broker Dependency (%)', type: 'number', placeholder: '8', step: '1', min: '0' },
        { key: 'plcPct', label: 'Youth / Retention %', type: 'number', placeholder: '94', step: '0.5', min: '0', max: '100' },
        { key: 'sroiX', label: 'Measured SROI (×)', type: 'number', placeholder: '5.2', step: '0.2', min: '0' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'artN', label: 'Rural Artisans & Youth Active', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'wmnPct', label: 'Mean Women Studio Share', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'plcPct', label: 'Mean Apprentice Placement', unit: '%', digits: 1 },
      { kind: 'avg', source: 'downstream', key: 'sroiX', label: 'Mean Social Return (SROI)', unit: '×', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Women’s Rural Leather & Horn Co-Ops', roleResponsibility: 'Running ergonomic ventilated stitch rooms, fair raw-hide auctions, and export design', coordinationCadence: 'Monthly' },
      { organization: 'Wayang Kulit Cultural Guilds', roleResponsibility: 'Mentoring apprentice carvers with scar-free parchment hides and artist stipends', coordinationCadence: 'Quarterly' },
      { organization: 'Global Ethical Slow-Fashion Buyers', roleResponsibility: 'Placing predictable multi-year orders with upfront working capital advances', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Eliminate Toxic Benzene Shoe Glues', description: 'Switch craft workshops strictly to water-based latex adhesives and local exhaust fans.' },
      { label: 'Safeguard Wayang Heritage Craft', description: 'Support generational shadow-puppet carvers with fair hides and paid apprenticeships.' },
      { label: 'Replace Broker Hoarding with Direct Hub Links', description: 'Keep 4.8× finished artisan value inside rural crafter and keeper towns.' },
      { label: 'Guarantee Living Wages in Craft Studios', description: 'Verify piecework pricing meets living-wage benchmarks in every export audit.' },
    ],
  },
  tannery_effluent_charters_export_blueprint: {
    hypothesisLabel: 'Closed-Loop Water Recycling, QR Halal/Forest Passports, Sludge Biochar Filters, Micro-Financed Drums, Reed Beds, Nose-to-Tail WTP, Export Compliance, Green Micro-Audits, Ethical Charters & Master Blueprint Hypothesis',
    sampleALabel: 'Closed Water Loop / QR Forest Passport / Sludge Biochar / Drum Microloan / Reed Beds / Nose-to-Tail WTP / EUDR Export / Charter / Master',
    sampleBLabel: 'Fresh Water Cut 78%, EUDR & REACH 100%, Consumer WTP +22% & Zero-Waste 100%',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Water Res. / J. Clean. Prod.' },
      { key: 'compliance', label: 'Effluent / Charter', type: 'text', placeholder: 'Reed Bed / QR / EUDR / Audit' },
      { key: 'scale', label: 'Co-Op Scope', type: 'text', placeholder: '4–40 tanneries' },
      { key: 'gain', label: 'Cleanliness / WTP Δ', type: 'text', placeholder: '-88% COD, +22% WTP' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Audit fees / polygon GPS' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Eco-Audits, Reed Beds & Traceability)',
      title: 'Tannery / Hub, Lots Audited, EUDR/QR Traceability % & System Track',
      addLabel: 'Add Certified Tannery',
      columns: [
        { key: 'tcId', label: 'Tannery / Hub', type: 'text', placeholder: 'TAN-01', mono: true },
        { key: 'lotN', label: 'Export Lots (#)', type: 'number', placeholder: '140', min: '1' },
        { key: 'trcPct', label: 'EUDR / QR Trace %', type: 'number', placeholder: '100', step: '0.5', min: '0', max: '100' },
        { key: 'watCut', label: 'Water & COD Cut %', type: 'number', placeholder: '84', step: '1', min: '0', max: '100' },
        { key: 'kind', label: 'Circular Pillar', type: 'select', options: ['Closed-Loop Water & Vetiver Reed Beds', 'Sludge Biochar Filters & Drum Microloans', 'QR Deforestation-Free & REACH Export', 'Zero-Waste Charters / WTP / Master Blueprint'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Effluent, Export Premium & Zero Waste)',
      title: 'Raw Tannery COD/Waste, Compliant Post-Treat, Export FOB + & WTP %',
      addLabel: 'Add Compliance Audit',
      columns: [
        { key: 'ecId', label: 'Quarter / Lot', type: 'text', placeholder: 'ECO-Q2', mono: true },
        { key: 'baseVal', label: 'Baseline Effluent COD', type: 'number', placeholder: '2400', step: '50', min: '1' },
        { key: 'endVal', label: 'Reed-Polished COD', type: 'number', placeholder: '28', step: '5', min: '0' },
        { key: 'fobAdd', label: 'Eco Export FOB (+%)', type: 'number', placeholder: '34', step: '1', min: '0' },
        { key: 'wstZero', label: 'Circular Recovery (%)', type: 'number', placeholder: '98', step: '0.5', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'lotN', label: 'Traceable Craft Lots', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'trcPct', label: 'EUDR & QR Forest Integrity', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Tannery COD Pollution Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'wstZero', label: 'Zero-Waste Circular Capture', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Eco-Label & LWG Micro-Tannery Auditors', roleResponsibility: 'Running affordable tiered water, Cr-zero, and REACH audits for rural workshops', coordinationCadence: 'Quarterly' },
      { organization: 'Watershed & Vetiver Reed-Bed Engineers', roleResponsibility: 'Treating vegetable-tanning rinse waters cleanly below river BOD discharge norms', coordinationCadence: 'Monthly' },
      { organization: 'Ethical Traceability & EUDR Consortia', roleResponsibility: 'Maintaining farm-polygon QR passports verifying zero-deforestation halal sourcing', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Deforestation in Any Leather Tag', description: 'Verify polygon coordinates for every hide lot before stamping QR export seals.' },
      { label: 'Protect Village Rivers Outside Tanneries', description: 'Mandate vetiver reed beds and closed rinse loops before granting eco-labels.' },
      { label: 'Prevent Audit Fees Pricing Out Small Shops', description: 'Design pooled co-op verification affordable for 5-drum rural tanneries.' },
      { label: 'Honor Complete Nose-to-Tail Stewardship', description: 'Respect the life of every animal by letting zero useful skin, horn, hair, or bone go to waste.' },
    ],
  },
};

export function buildCluster60Config(spec: Cluster60ConfigSpec): ProjectInstrumentConfig {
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
