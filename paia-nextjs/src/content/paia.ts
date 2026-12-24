// Physical AI Australia (PAIA). Source: PhysicalAI_Association_Overview_EN.docx.
// Bracketed placeholders in the source (named investors, team, contact) are
// deliberately not filled in here; see the TODO notes below.

export const paia = {
  name: "Physical AI Australia",
  short: "PAIA",
  url: "https://paia.com.au", // TODO: the new domain, no trailing slash
  email: "info@eliticomarketing.com", // TODO: replace with a dedicated PAIA address
  tagline: "The Physical AI startup bridge between Australia and the world",
  sub: "Helping Australian Physical AI startups go global and reach international capital, and helping international Physical AI startups enter the Australian market and access Australian capital.",
};

export const headlineStats = [
  { value: "A$600bn", label: "potential yearly GDP boost from robotics & automation" },
  { value: "A$15bn", label: "National Reconstruction Fund backing critical tech" },
  { value: "A$4.77tn", label: "in superannuation assets" },
  { value: "43.5%", label: "refundable R&D tax offset for eligible startups" },
];

export const policy = [
  {
    title: "A national robotics strategy",
    text: "Australia released its first National Robotics Strategy in 2024. The government estimates robotics and automation could add A$600bn a year to GDP.",
  },
  {
    title: "A$15bn for critical technologies",
    text: "The National Reconstruction Fund (NRF) backs critical technologies, including robotics.",
  },
];

export const demand = [
  { value: "A$26.44", unit: "/hr", title: "Expensive labour", text: "The minimum wage is among the highest in the world." },
  { value: "5", unit: "sectors", title: "Labour shortages", text: "Structural gaps in agriculture, construction, logistics, aged care and energy." },
  { value: "27M", unit: "people", title: "Vast and sparse", text: "Roughly the size of the continental US, with only about 27 million people." },
  { value: "3", unit: "high-risk fields", title: "Hazardous work", text: "Mining, heavy transport and outdoor work in extreme heat." },
];

export type PaiaSector = {
  slug: string;
  name: string;
  stat: string;
  statLabel: string;
  pain: string;
  opportunity: string;
  examples?: string;
};

export const sectors: PaiaSector[] = [
  {
    slug: "mining",
    name: "Mining",
    stat: "1,173",
    statLabel: "autonomous haul trucks & drills",
    pain: "1,173 autonomous haul trucks and drills, up 18% in a year. Oceania holds 29% of the global fleet.",
    opportunity: "Automation for tier-2/3 miners, autonomous ancillary equipment, inspection and mapping.",
    examples: "Emesent",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    stat: "38%",
    statLabel: "of vegetable production costs are labour",
    pain: "Labour is 38% of vegetable production costs, and 60% of growers report shortages.",
    opportunity: "Harvesting robots, autonomous machinery, robotic dairies and drones.",
    examples: "SwarmFarm Robotics",
  },
  {
    slug: "defence",
    name: "Defence",
    stat: "A$5.8bn",
    statLabel: "for uncrewed undersea capability",
    pain: "Up to A$5.8bn over the decade for uncrewed undersea capability.",
    opportunity: "AUKUS Pillar II payloads, sensors and autonomy software.",
    examples: "Ghost Shark, Breaker",
  },
  {
    slug: "logistics",
    name: "Logistics",
    stat: "28,000",
    statLabel: "truck driver shortfall",
    pain: "A shortfall of about 28,000 truck drivers, and 60% of drivers are over 50.",
    opportunity: "Warehouse AMRs, last-mile delivery and autonomous driving.",
  },
  {
    slug: "construction",
    name: "Construction",
    stat: "166,000",
    statLabel: "forecast housing shortfall",
    pain: "A 1.2 million-home target, with a forecast shortfall of 166,000 homes.",
    opportunity: "Bricklaying and assembly robots, prefabrication and exoskeletons.",
  },
  {
    slug: "aged-care",
    name: "Aged care",
    stat: "110,000",
    statLabel: "care workers short within a decade",
    pain: "At least 110,000 care workers short within a decade.",
    opportunity: "Logistics AMRs, transfer assistance and companion robots.",
    examples: "Andromeda Robotics",
  },
  {
    slug: "solar",
    name: "Solar farms",
    stat: "17→44 GW",
    statLabel: "grid-scale wind & solar growth",
    pain: "An 82% renewables target, with grid-scale wind and solar growing from 17 GW to 44 GW.",
    opportunity: "Panel installation, piling, inspection and cleaning.",
    examples: "Luminous, Leapting",
  },
  {
    slug: "data-centres",
    name: "Data centres",
    stat: "7 GW",
    statLabel: "pipeline of new capacity",
    pain: "A 7 GW pipeline of new capacity, with 4 in 10 roles in shortage.",
    opportunity: "Construction cabling, inspection, drive swaps and security.",
  },
];

export const capital = [
  { value: "A$4.77tn", title: "Superannuation assets", text: "About half is invested overseas." },
  { value: "A$303m", title: "Hardware raised in Q1 2026", text: "Raised by hardware, robotics and sensor startups." },
  { value: "US$8m", title: "Alloy Robotics seed round", text: "One example of a hardware round heating up." },
  { value: "A$9m", title: "Breaker round led by Bessemer", text: "Global investors backing Australian autonomy." },
];

export const rdti = {
  value: "43.5%",
  title: "R&D Tax Incentive",
  text: "Companies with turnover under A$20m can receive a 43.5% refundable offset on eligible R&D spend. Australian subsidiaries of foreign companies can also apply.",
  caveat: "Draft amendments to the R&D Tax Incentive were released in September 2026. Confirm eligibility against the final legislation.",
};

export const location = [
  { title: "Trusted foundations", text: "English-speaking, a common-law system and mature IP protection." },
  { title: "Asian time zones", text: "A base for Southeast Asia, Japan, Korea and New Zealand." },
  { title: "Allied ties", text: "Close ties with the US and UK help defence and critical-technology collaboration." },
];

export const gap = {
  others: [
    { name: "Industry-wide robotics peak bodies", note: "Such as Robotics Australia Group: advocacy and industry connections across all of robotics." },
    { name: "Informal local meetups", note: "Valuable community, but no structured cross-border or investment support." },
  ],
  us: "No organisation is dedicated to Physical AI startups, two-way cross-border expansion and investment matching. That is the gap Physical AI Australia fills.",
};

export const twoWay = {
  outbound: {
    title: "Australia → the world",
    zh: "出海",
    points: [
      "Connections to investors in the US, China, Southeast Asia and Europe",
      "Introductions to international customers and channel partners",
      "Support with landing in new markets",
    ],
  },
  inbound: {
    title: "The world → Australia",
    zh: "入澳",
    points: [
      "Market-entry advice: company setup, R&DTI and visas",
      "Pilot projects with mining, agriculture and defence customers",
      "Introductions to Australian VCs and superannuation-backed capital",
    ],
  },
};

// The source lists these as categories to fill in with real partners.
export const network = [
  { title: "Investors", text: "VCs, family offices and superannuation funds." },
  { title: "Industry partners", text: "Miners, agribusinesses, manufacturers, and research institutes such as CSIRO and university labs." },
  { title: "International partners", text: "Overseas incubators, associations and chambers of commerce." },
  { title: "Government channels", text: "Austrade and state investment agencies." },
];

export const benefits = [
  { title: "Demo days & investor pitches", text: "Regular events in Sydney, Brisbane and overseas." },
  { title: "Delegations & market entry", text: "International delegations and a market-entry package for Australia." },
  { title: "Policy & funding guidance", text: "Help with R&DTI, NRF and Industry Growth Program applications." },
  { title: "Reports & database", text: "Industry reports and a database of the Physical AI ecosystem." },
];

export const memberTypes = [
  "Australian startup",
  "International startup",
  "Investor",
  "Industry partner",
  "Research / university",
  "Government",
];

export const sources = [
  "Department of Industry, Science and Resources: National Robotics Strategy (2024); Austrade",
  "Fair Work Ombudsman: National Minimum Wage from 1 July 2026",
  "GlobalData / Mining Technology: autonomous mining equipment in Australia and globally",
  "AUSVEG Industry Sentiment Report 2025: vegetable labour costs and shortages",
  "Minister for Defence: October 2026 undersea autonomy investment announcement; Ghost Shark acquisition",
  "Australian Logistics Council / NatRoad / IRU: truck driver shortage",
  "BuildSkills Australia, Master Builders Australia, HIA: housing target and construction workforce gap",
  "CEDA, Duty of Care report: aged care workforce shortage",
  "AEMO, Energy Council: 82% renewables target and electrician shortfall; ARENA: Luminous and other solar robotics projects",
  "CBA, Allens, NEXTDC: data centre investment pipeline and workforce shortage",
  "APRA / Finder: superannuation assets (June 2026 quarter); Dynamic Business: 2026 hardware funding data",
  "ATO and accounting firms: R&D Tax Incentive; EY alert on September 2026 draft amendments",
];
