import { InstrumentColumnDef, MetricAggregation, ProjectInstrumentConfig } from '../types/projectInstruments';

export type Cluster44Archetype =
  | 'nutrition_school_health_edu'
  | 'consumer_wtp_labels_trust'
  | 'branding_chefs_retail_channels'
  | 'packaging_waste_subscriptions'
  | 'campaigns_ethics_toolkits';

export interface Cluster44ConfigSpec {
  slug: string;
  archetype: Cluster44Archetype;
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

const ARCHETYPES: Record<Cluster44Archetype, Tpl> = {
  nutrition_school_health_edu: {
    hypothesisLabel: 'School Nudges, Fresh vs UHT, Stunting, Fat Science, Seniors, MPASI, CHW, Organs, DIAAS & Cooks Hypothesis',
    sampleALabel: 'School Nudge / Stunting / Dairy-Fat / Senior / MPASI / CHW / Organ / DIAAS / Clinician / Cook',
    sampleBLabel: 'Intake/Recall +%, Plate-Waste Cut %, Cost $/HH & Habit Retention %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Public Health Nutr.' },
      { key: 'chan', label: 'Channel / Group', type: 'text', placeholder: 'School / Mom / Senior' },
      { key: 'nVal', label: 'Sample (n)', type: 'text', placeholder: '150–1,200 people' },
      { key: 'gain', label: 'Effect', type: 'text', placeholder: '+28% intake, -45% waste' },
      { key: 'gap', label: 'Barrier', type: 'text', placeholder: 'Cost / myth' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Audiences & Sessions)',
      title: 'Participants Reached, Cost $/HH, Sessions # & Track Log',
      addLabel: 'Add Nutrition Cohort',
      columns: [
        { key: 'ncId', label: 'Site / Group', type: 'text', placeholder: 'NTR-01', mono: true },
        { key: 'pplN', label: 'People (n)', type: 'number', placeholder: '280', min: '1' },
        { key: 'costUsd', label: 'Cost ($/HH)', type: 'number', placeholder: '4.5', step: '0.5', min: '0' },
        { key: 'sesN', label: 'Sessions / Ads #', type: 'number', placeholder: '6', min: '1' },
        { key: 'kind', label: 'Focus', type: 'select', options: ['School Milk / Tasting', 'Stunting / MPASI / Clinician', 'Fresh vs UHT / Fat / DIAAS', 'Senior / Organ / Cook Train'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Diet & Literacy)',
      title: 'Waste/Myth Cut, Recall/Intake +% & Retention %',
      addLabel: 'Add Follow-Up',
      columns: [
        { key: 'fuId', label: 'Wave / School', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Baseline Waste/Myth', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Post-Prog. Waste/Myth', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'rclPct', label: 'Recall / Retain %', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'intAdd', label: 'Intake Lift (+%)', type: 'number', placeholder: '28', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'pplN', label: 'People Reached', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'intAdd', label: 'Mean Intake Lift', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Waste / Myth Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'rclPct', label: 'Mean Recall / Retain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Posyandu Nurses & Pediatricians', roleResponsibility: 'Evidence-based counseling on infant protein, calcium, and fresh milk safety', coordinationCadence: 'Monthly' },
      { organization: 'School & Hospital Cooks', roleResponsibility: 'Chilled safe serving, iron-rich broth/organ recipes, and plate-waste checks', coordinationCadence: 'Monthly' },
      { organization: 'Public Nutrition Communicators', roleResponsibility: 'Clear balanced messaging free of sugar gimmicks or corporate scare tactics', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'No Unhealthy Sugar Pushing', description: 'Promote plain milk and yogurt over high-sugar flavored children’s drinks.' },
      { label: 'Honest Lactose-Intolerance Care', description: 'Offer yogurt, kefir, and lactose-free choices respecting every stomach.' },
      { label: 'Evidence-Based Health Claims', description: 'Cite peer-reviewed nutrition science clearly avoiding fad exaggeration.' },
      { label: 'Respect Regional Food Taboos', description: 'Adapt protein guides respectfully around faith and cultural traditions.' },
    ],
  },
  consumer_wtp_labels_trust: {
    hypothesisLabel: 'WTP, POS Story Labels, Halal QR, Abx-Free, Price-Share, Eco-Labels & Taboos Hypothesis',
    sampleALabel: 'Climate WTP / POS Label / Halal QR / Abx-Free / Price Share / Eco-Label / Taboo / Recovery',
    sampleBLabel: 'WTP +%, Scan/Trust Lift %, Basket Shift % & Honest Label Pass %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Food Qual. Prefer.' },
      { key: 'cue', label: 'Label / Cue', type: 'text', placeholder: 'QR / Fair / Eco / Share' },
      { key: 'nVal', label: 'Shoppers (n)', type: 'text', placeholder: '300–1,200' },
      { key: 'gain', label: 'WTP / Lift', type: 'text', placeholder: '+14% WTP, +22% trust' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Noise / price' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Studies & Labels)',
      title: 'Shoppers Surveyed, Stores Tested, Labels # & Log',
      addLabel: 'Add Label Study',
      columns: [
        { key: 'lsId', label: 'Study / Label', type: 'text', placeholder: 'LBL-01', mono: true },
        { key: 'smpN', label: 'Shoppers (n)', type: 'number', placeholder: '450', min: '1' },
        { key: 'strN', label: 'Stores / SKUs', type: 'number', placeholder: '12', min: '1' },
        { key: 'scnPct', label: 'Scan / Read %', type: 'number', placeholder: '22', min: '0', max: '100' },
        { key: 'kind', label: 'Cue', type: 'select', options: ['Climate / Fair WTP', 'Halal QR / Abx-Free', 'POS Story / Price-Share', 'Eco-Label / Taboo / Recovery'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Trust & Basket Shift)',
      title: 'Confusion/Fear Cut, Trust % & WTP / Lift +%',
      addLabel: 'Add Trial Result',
      columns: [
        { key: 'trId', label: 'Tier / Wave', type: 'text', placeholder: 'T01', mono: true },
        { key: 'baseVal', label: 'Baseline Fear/Misled', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Label Fear/Misled', type: 'number', placeholder: '38', step: '0.5', min: '0' },
        { key: 'trsPct', label: 'Trust / Pass %', type: 'number', placeholder: '86', step: '0.5', min: '0', max: '100' },
        { key: 'wtpPct', label: 'WTP / Lift (+%)', type: 'number', placeholder: '14', step: '0.5' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'smpN', label: 'Shoppers Tested', unit: '', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'wtpPct', label: 'Mean WTP / Lift', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Fear / Misled Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'trsPct', label: 'Mean Trust Score', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Retail Merchandisers', roleResponsibility: 'A/B testing shelf cards, transparent farmer-share bars, and QR codes', coordinationCadence: 'Monthly' },
      { organization: 'Consumer Research Panels', roleResponsibility: 'Discrete choice WTP models guarding against hypothetical survey bias', coordinationCadence: 'Quarterly' },
      { organization: 'Halal & Eco Auditors', roleResponsibility: 'Ensuring every QR claim points straight to live verified records', coordinationCadence: 'Quarterly' },
    ],
    defaultEthics: [
      { label: 'Zero Misleading “Hormone-Free” Tricks', description: 'Explain legal standards plainly without tricking worried shoppers.' },
      { label: 'Farmer-Consented Stories Only', description: 'Obtain explicit photo/name approval before printing family shelf cards.' },
      { label: 'Honest Retail Price Breakdown', description: 'Audit actual farm-gate payout share matching every printed label bar.' },
      { label: 'Respectful Post-Outbreak Facts', description: 'Clear safety reassurance prevents panic boycotts of clean healthy villages.' },
    ],
  },
  branding_chefs_retail_channels: {
    hypothesisLabel: 'Cheese Adapt, Chefs, GI Brand, Shelf Placement, Factory Milk, Pop-Up, Sensory, Export & ASF Hypothesis',
    sampleALabel: 'Cheese / Chefs / GI / Shelf / Factory Milk / Park Pop-Up / Sensory / Export Brand / Spend Trends',
    sampleBLabel: 'Sales/Price Lift %, Repeat Buy %, Like Score /9 & Margin Gain',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Br. Food J. / Agribus.' },
      { key: 'chan', label: 'Product / Channel', type: 'text', placeholder: 'GI / Chef / Pop-Up / Kefir' },
      { key: 'scale', label: 'Outlets / N', type: 'text', placeholder: '6–30 outlets' },
      { key: 'gain', label: 'Lift', type: 'text', placeholder: '+24% price, 78% rep.' },
      { key: 'gap', label: 'Limit', type: 'text', placeholder: 'Cold / scale' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Products & Outlets)',
      title: 'Outlets/Events, SKUs/Dishes, Margin +$ & Track Log',
      addLabel: 'Add Channel Pilot',
      columns: [
        { key: 'chId', label: 'Channel / SKU', type: 'text', placeholder: 'MKT-01', mono: true },
        { key: 'outN', label: 'Outlets / Events', type: 'number', placeholder: '12', min: '1' },
        { key: 'volN', label: 'Units / L/day', type: 'number', placeholder: '240', min: '1' },
        { key: 'likSc', label: 'Sensory (/9)', type: 'number', placeholder: '7.8', step: '0.1', min: '1', max: '9' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Cheese / Kefir / Hybrid', 'Chefs / GI / Halal Export', 'Shelf / Factory / Van', 'Pop-Up / ASF Spend Audit'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Demand & Margins)',
      title: 'Baseline vs. Rebranded Price/Sales, Repeat % & Waste Cut',
      addLabel: 'Add Sales Wave',
      columns: [
        { key: 'swId', label: 'Month / Yr', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Baseline Sales/Price', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Branded Sales/Price', type: 'number', placeholder: '132', step: '0.5', min: '0' },
        { key: 'repPct', label: 'Repeat Buy %', type: 'number', placeholder: '78', step: '0.5', min: '0', max: '100' },
        { key: 'wstCut', label: 'Waste Cut %', type: 'number', placeholder: '34', step: '1', min: '0', max: '100' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'outN', label: 'Outlets / Events', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'likSc', label: 'Mean Sensory', unit: '/9', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Sales / Price Lift Δ' },
      { kind: 'avg', source: 'downstream', key: 'repPct', label: 'Mean Repeat Buy', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Local Chefs & Food Artisans', roleResponsibility: 'Developing appetizing recipes celebrating native grass-fed cuts and cheeses', coordinationCadence: 'Monthly' },
      { organization: 'Cooperative Brand Boards', roleResponsibility: 'Protecting shared GI seals, export halal integrity, and fair margins', coordinationCadence: 'Quarterly' },
      { organization: 'Urban Pop-Up & Grocer Hosts', roleResponsibility: 'Eye-level cold shelves, park stalls, and factory canteen partnerships', coordinationCadence: 'Monthly' },
    ],
    defaultEthics: [
      { label: 'Share Retail Uplift With Farms', description: 'Pass GI and brand premiums transparently straight to milking households.' },
      { label: 'Low-Income Affordability Floor', description: 'Pair premium export cuts with accessible neighborhood milk/broth lines.' },
      { label: 'Authentic Regional Heritage', description: 'Credit originating villages truthfully on all export and chef storytelling.' },
      { label: 'Chilled Van Food Safety', description: 'Maintain strict <=6 °C cold delivery even on informal neighborhood routes.' },
    ],
  },
  packaging_waste_subscriptions: {
    hypothesisLabel: 'Sachets, Adopt-a-Cow, Glass vs Carton, Bottle Loyalty, Dynamic Discount & Hybrid Drinks Hypothesis',
    sampleALabel: 'Sachet Size / Adopt-a-Cow / Glass vs Carton / Loyalty / Near-Expiry Discount / Hybrid / Tourism',
    sampleBLabel: 'Waste/Churn Cut %, Bottle Return %, MRR/WTP & Accept %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., Resour. Conserv.' },
      { key: 'pack', label: 'Model / Pack', type: 'text', placeholder: 'Glass / Loyalty / Subscr.' },
      { key: 'cohort', label: 'Members / N', type: 'text', placeholder: '100–800 buyers' },
      { key: 'gain', label: 'Impact', type: 'text', placeholder: '88% return, -42% waste' },
      { key: 'gap', label: 'Friction', type: 'text', placeholder: 'Deposit / weight' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Subscribers & Packs)',
      title: 'Households/Bottles, Price/MRR $, Trips/btl & Track Log',
      addLabel: 'Add Model Pilot',
      columns: [
        { key: 'mpId', label: 'Pilot / Tier', type: 'text', placeholder: 'SUB-01', mono: true },
        { key: 'hhN', label: 'Buyers / Units', type: 'number', placeholder: '160', min: '1' },
        { key: 'mrrUsd', label: 'Price / MRR $', type: 'number', placeholder: '24', step: '1', min: '0' },
        { key: 'trpN', label: 'Reuse Trips #', type: 'number', placeholder: '18', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Sachet / Hybrid Price', 'Glass / Bottle Loyalty', 'Adopt-a-Cow / Agri-Tourism', 'Dynamic Near-Expiry Disc.'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Waste & Retention)',
      title: 'Trash/Churn Cut, Return/Accept % & Margin Lift',
      addLabel: 'Add Pilot Review',
      columns: [
        { key: 'prId', label: 'Month / Wave', type: 'text', placeholder: 'M06', mono: true },
        { key: 'baseVal', label: 'Baseline Trash/Churn', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Pilot Trash/Churn', type: 'number', placeholder: '34', step: '0.5', min: '0' },
        { key: 'retPct', label: 'Return / Retain %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'mgnAdd', label: 'Margin (+%)', type: 'number', placeholder: '16', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'hhN', label: 'Buyers / Units', unit: '', digits: 0 },
      { kind: 'avg', source: 'upstream', key: 'trpN', label: 'Mean Reuse Trips', unit: '×', digits: 0 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Trash / Churn Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'retPct', label: 'Mean Return / Retain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Co-Op Bottle Wash Hubs', roleResponsibility: 'Sanitizing glass returns, inspecting chips, and tracking QR loyalty stamps', coordinationCadence: 'Daily' },
      { organization: 'Direct Delivery Riders', roleResponsibility: 'Collecting empty jugs, honoring dynamic tags, and logging customer notes', coordinationCadence: 'Daily' },
      { organization: 'Urban Grocer Sustainability Leads', roleResponsibility: 'Running evening -30%/-50% markdown alerts before dairy spoils', coordinationCadence: 'Weekly' },
    ],
    defaultEthics: [
      { label: 'No Uncollected Single-Use Foil', description: 'Pair small packs with refill depots or deposit-back recycling bins.' },
      { label: 'Strict Expiry Safety Thresholds', description: 'Discount near-expiry dairy cleanly — never sell unsafe spoiled bottles.' },
      { label: 'Honest “Adopt-a-Cow” Updates', description: 'Disclose pooled herd care transparently alongside joyful farm photos.' },
      { label: 'Dignified Access for Budget Homes', description: 'Clear evening tags preserve proud dignity for lower-income urban buyers.' },
    ],
  },
  campaigns_ethics_toolkits: {
    hypothesisLabel: 'Webcams, Social Viral, Gamified App, Monthly Donors, Infographics, Sermons, Inclusive, Toolkit & Master Hypothesis',
    sampleALabel: 'Webcam / Social Viral / Game App / Monthly Donor / Infographic / Faith / Inclusive / Open Kit / Master',
    sampleBLabel: 'Engagement/Give +%, Access/Comp. %, Toolkits/Co-Ops # & Churn Cut %',
    literatureColumns: [
      { key: 'authorYear', label: 'Author / Year', type: 'text', placeholder: 'e.g., J. Soc. Market.' },
      { key: 'fmt', label: 'Format / Medium', type: 'text', placeholder: 'Webcam / App / Infographic' },
      { key: 'reach', label: 'Reach (k)', type: 'text', placeholder: '5k–500k' },
      { key: 'gain', label: 'Shift', type: 'text', placeholder: '+34% recur., 92% access' },
      { key: 'gap', label: 'Risk', type: 'text', placeholder: 'Fatigue / hype' },
    ],
    upstream: {
      kicker: 'Upstream Sub-Form (Assets & Reach)',
      title: 'Campaigns/Co-Ops, Reach (k), Savings $ & Track Log',
      addLabel: 'Add Campaign / Asset',
      columns: [
        { key: 'caId', label: 'Asset / Wave', type: 'text', placeholder: 'CMP-01', mono: true },
        { key: 'rchK', label: 'Reach (k)', type: 'number', placeholder: '45', step: '1', min: '0.1' },
        { key: 'engPct', label: 'Engage / Open %', type: 'number', placeholder: '18', step: '0.5', min: '0', max: '100' },
        { key: 'copN', label: 'Co-Ops / Schools #', type: 'number', placeholder: '24', min: '1' },
        { key: 'kind', label: 'Track', type: 'select', options: ['Webcams / Regen Social', 'Gamified App / Infographics', 'Monthly Donor / Faith / Altruism', 'Inclusive / Open Kit / Master'] },
      ],
    },
    downstream: {
      kicker: 'Downstream Sub-Form (Trust & Inclusion)',
      title: 'Drop/Error Cut, Access/Retain % & Giving Lift',
      addLabel: 'Add Impact Review',
      columns: [
        { key: 'irId', label: 'Quarter / Yr', type: 'text', placeholder: 'Q4-26', mono: true },
        { key: 'baseVal', label: 'Baseline Drop/Err.', type: 'number', placeholder: '100', step: '0.5', min: '0' },
        { key: 'endVal', label: 'Reformed Drop/Err.', type: 'number', placeholder: '42', step: '0.5', min: '0' },
        { key: 'accPct', label: 'Access / Retain %', type: 'number', placeholder: '88', step: '0.5', min: '0', max: '100' },
        { key: 'givAdd', label: 'Give / Comp. (+%)', type: 'number', placeholder: '32', step: '1' },
      ],
    },
    summaryMetrics: [
      { kind: 'sum', source: 'upstream', key: 'rchK', label: 'Total Reach', unit: ' k', digits: 0 },
      { kind: 'avg', source: 'downstream', key: 'givAdd', label: 'Mean Give / Comp. +', unit: '%', digits: 1 },
      { kind: 'delta_pct', source: 'downstream', baseKey: 'baseVal', nextKey: 'endVal', label: 'Drop / Error Cut Δ' },
      { kind: 'avg', source: 'downstream', key: 'accPct', label: 'Mean Access / Retain', unit: '%', digits: 1 },
    ],
    defaultStakeholders: [
      { organization: 'Open-Design Creative Guilds', roleResponsibility: 'Building royalty-free Canva/SVG label packs and 1-page circular infographics', coordinationCadence: 'Quarterly' },
      { organization: 'Accessibility & Deaf/Blind Reps', roleResponsibility: 'Testing Braille, tactile caps, audio QR, and signed nutrition videos', coordinationCadence: 'Quarterly' },
      { organization: 'University Fellows & Faith Media', roleResponsibility: 'Co-hosting campus pop-ups and ethical recurring milk-trust messages', coordinationCadence: 'Seasonal' },
    ],
    defaultEthics: [
      { label: 'Universal Sensory Accessibility', description: 'Ensure expiry dates and labels remain usable for blind/deaf shoppers.' },
      { label: 'Dignity Over Donor Pity', description: 'Test fundraising stories affirming rural pride and transparent impact.' },
      { label: 'Zero Deceptive Camera Staging', description: 'Keep barn webcams genuinely live and unscripted building real trust.' },
      { label: 'Free Open Co-Op Templates', description: 'Release Master Strategy #2200 kits royalty-free in local farm languages.' },
    ],
  },
};

export function buildCluster44Config(spec: Cluster44ConfigSpec): ProjectInstrumentConfig {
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
