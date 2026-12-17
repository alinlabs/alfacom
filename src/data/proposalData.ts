export type ScenarioKey = 'conservative' | 'base' | 'optimistic';
export type SharingBasis = 'contribution_margin' | 'eligible_revenue';
export type BudgetPresetKey = 'balanced' | 'conservative' | 'aggressive' | 'delivery';

export interface FixCostRow {
  id: string;
  label: string;
  monthlyRp: number;
  annualRp: number;
  sharePct: number;
  note: string;
}

export const FIX_COST_ITEMS: FixCostRow[] = [
  {
    id: 'partner',
    label: 'Cost Partner',
    monthlyRp: 10_000_000,
    annualRp: 120_000_000,
    sharePct: 50,
    note: 'Komitmen penuh kepemimpinan & akuisisi pasar B2B.',
  },
  {
    id: 'website',
    label: 'Website + Sistem',
    monthlyRp: 5_000_000,
    annualRp: 60_000_000,
    sharePct: 25,
    note: 'Website, CRM pipeline, sistem laporan & tools digital.',
  },
  {
    id: 'entertain',
    label: 'Entertain dan Operational',
    monthlyRp: 5_000_000,
    annualRp: 60_000_000,
    sharePct: 25,
    note: 'Kunjungan korporasi, meeting klien & operasional lapangan.',
  },
];

export const TOTAL_FIX_COST_MONTHLY_RP = 20_000_000;
export const TOTAL_FIX_COST_ANNUAL_RP = 240_000_000;

export interface TargetAchievementRow {
  scenarioKey: ScenarioKey;
  level: 'Worst' | 'Realistic' | 'Optimist';
  targetMonthlyRp: number;
  months: number;
  targetAnnualRp: number;
  netMarginPct: number;
  targetNetMarginAnnualRp: number;
  netMarginMonthlyRp: number;
  partnerMonthlyRp: number;
  ownerMonthlyRp: number;
  partnerAnnualRp: number;
  ownerAnnualRp: number;
}

export const TARGET_ACHIEVEMENT_LEVELS: TargetAchievementRow[] = [
  {
    scenarioKey: 'conservative',
    level: 'Worst',
    targetMonthlyRp: 500_000_000,
    months: 12,
    targetAnnualRp: 6_000_000_000,
    netMarginPct: 5,
    targetNetMarginAnnualRp: 300_000_000,
    netMarginMonthlyRp: 25_000_000,
    partnerMonthlyRp: 15_000_000,
    ownerMonthlyRp: 10_000_000,
    partnerAnnualRp: 180_000_000,
    ownerAnnualRp: 120_000_000,
  },
  {
    scenarioKey: 'base',
    level: 'Realistic',
    targetMonthlyRp: 1_000_000_000,
    months: 12,
    targetAnnualRp: 12_000_000_000,
    netMarginPct: 5,
    targetNetMarginAnnualRp: 600_000_000,
    netMarginMonthlyRp: 50_000_000,
    partnerMonthlyRp: 30_000_000,
    ownerMonthlyRp: 20_000_000,
    partnerAnnualRp: 360_000_000,
    ownerAnnualRp: 240_000_000,
  },
  {
    scenarioKey: 'optimistic',
    level: 'Optimist',
    targetMonthlyRp: 1_500_000_000,
    months: 12,
    targetAnnualRp: 18_000_000_000,
    netMarginPct: 5,
    targetNetMarginAnnualRp: 900_000_000,
    netMarginMonthlyRp: 75_000_000,
    partnerMonthlyRp: 45_000_000,
    ownerMonthlyRp: 30_000_000,
    partnerAnnualRp: 540_000_000,
    ownerAnnualRp: 360_000_000,
  },
];

export interface ScenarioSeries {
  key: ScenarioKey;
  shortName: string;
  label: string;
  subtitle: string;
  grossMarginRate: number;
  passThroughRate: number;
  leads: number[];
  meetings: number[];
  proposals: number[];
  deals: number[];
  revenueJt: number[];
  opexJt: number[];
  targetMrrEndJt: number;
  recurringClientsTarget: number;
}

export const SCENARIO_DATA: Record<ScenarioKey, ScenarioSeries> = {
  conservative: {
    key: 'conservative',
    shortName: 'Worst',
    label: 'Worst (Rp6,00 M / Tahun)',
    subtitle: 'Rp500 Jt/bln · 12 Bln · Net Margin 5% (Rp300 Jt) · Partner Rp15 Jt : Owner Rp10 Jt/bln',
    grossMarginRate: 0.05,
    passThroughRate: 0.25,
    leads:     [60, 70, 80, 90, 95, 100, 105, 110, 115, 120, 125, 130],
    meetings:  [12, 15, 18, 20, 22, 24,  25,  26,  28,  29,  30,  31],
    proposals: [4,  5,  6,  7,  8,  9,   9,   10,  10,  11,  12,  13],
    deals:     [2,  2,  2,  2,  3,  3,   3,   3,   3,   3,   3,   3],
    revenueJt: [500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500, 500],
    opexJt:    [20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20],
    targetMrrEndJt: 150,
    recurringClientsTarget: 12,
  },
  base: {
    key: 'base',
    shortName: 'Realistic',
    label: 'Realistic (Rp12,00 M / Tahun)',
    subtitle: 'Rp1,00 M/bln · 12 Bln · Net Margin 5% (Rp600 Jt) · Partner Rp30 Jt : Owner Rp20 Jt/bln',
    grossMarginRate: 0.05,
    passThroughRate: 0.22,
    leads:     [90, 105, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210],
    meetings:  [20, 24,  28,  30,  32,  35,  38,  40,  42,  44,  46,  48],
    proposals: [8,  10,  11,  12,  13,  14,  15,  16,  17,  18,  19,  20],
    deals:     [3,  3,   4,   4,   4,   4,   4,   5,   5,   5,   5,   6],
    revenueJt: [1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000],
    opexJt:    [20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20],
    targetMrrEndJt: 220,
    recurringClientsTarget: 16,
  },
  optimistic: {
    key: 'optimistic',
    shortName: 'Optimist',
    label: 'Optimist (Rp18,00 M / Tahun)',
    subtitle: 'Rp1,50 M/bln · 12 Bln · Net Margin 5% (Rp900 Jt) · Partner Rp45 Jt : Owner Rp30 Jt/bln',
    grossMarginRate: 0.05,
    passThroughRate: 0.20,
    leads:     [120, 140, 160, 175, 190, 205, 215, 225, 235, 245, 255, 265],
    meetings:  [28,  34,  38,  42,  46,  50,  52,  55,  58,  60,  62,  65],
    proposals: [12,  14,  16,  18,  20,  22,  23,  24,  25,  26,  28,  30],
    deals:     [5,   5,   5,   6,   6,   6,   6,   7,   7,   7,   7,   8],
    revenueJt: [1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500],
    opexJt:    [20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20],
    targetMrrEndJt: 340,
    recurringClientsTarget: 24,
  },
};

export interface BudgetLineItem {
  id: string;
  category: string;
  amount: number;
  timeline: string;
  purpose: string;
  kpi: string;
  risk: string;
}

export interface BudgetPreset {
  key: BudgetPresetKey;
  label: string;
  shortLabel: string;
  description: string;
  items: BudgetLineItem[];
}

export const BUDGET_PRESETS: Record<BudgetPresetKey, BudgetPreset> = {
  balanced: {
    key: 'balanced',
    label: 'Struktur Fix Cost Resmi (Rp20 Jt / Bulan · Rp240 Jt / Tahun)',
    shortLabel: 'Fix Cost Resmi',
    description: 'Alokasi bulanan tetap untuk menopang unit akuisisi B2B selama 12 bulan.',
    items: [
      { id: 'partner', category: '1. Cost Partner', amount: 120_000_000, timeline: 'M1–M12 (Rp10 Jt/bln)', purpose: 'Kepemimpinan akuisisi pipeline dan closing B2B.', kpi: 'Target Realistic Rp1 M/bln', risk: 'Terkendali' },
      { id: 'web', category: '2. Website + Sistem', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Website, infrastruktur CRM, dan sistem laporan.', kpi: '100% pipeline tercatat real-time', risk: 'Rendah' },
      { id: 'entertain', category: '3. Entertain dan Operational', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Kunjungan klien korporasi, meeting & operasional.', kpi: 'Cakupan penuh 5 klaster Jabodetabek', risk: 'Rendah' },
    ],
  },
  delivery: {
    key: 'delivery',
    label: 'Struktur Fix Cost Resmi (Rp20 Jt / Bulan · Rp240 Jt / Tahun)',
    shortLabel: 'Fix Cost Resmi',
    description: 'Alokasi bulanan tetap untuk menopang unit akuisisi B2B selama 12 bulan.',
    items: [
      { id: 'partner', category: '1. Cost Partner', amount: 120_000_000, timeline: 'M1–M12 (Rp10 Jt/bln)', purpose: 'Kepemimpinan akuisisi pipeline dan closing B2B.', kpi: 'Target Realistic Rp1 M/bln', risk: 'Terkendali' },
      { id: 'web', category: '2. Website + Sistem', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Website, infrastruktur CRM, dan sistem laporan.', kpi: '100% pipeline tercatat real-time', risk: 'Rendah' },
      { id: 'entertain', category: '3. Entertain dan Operational', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Kunjungan klien korporasi, meeting & operasional.', kpi: 'Cakupan penuh 5 klaster Jabodetabek', risk: 'Rendah' },
    ],
  },
  conservative: {
    key: 'conservative',
    label: 'Struktur Fix Cost Resmi (Rp20 Jt / Bulan · Rp240 Jt / Tahun)',
    shortLabel: 'Fix Cost Resmi',
    description: 'Alokasi bulanan tetap untuk menopang unit akuisisi B2B selama 12 bulan.',
    items: [
      { id: 'partner', category: '1. Cost Partner', amount: 120_000_000, timeline: 'M1–M12 (Rp10 Jt/bln)', purpose: 'Kepemimpinan akuisisi pipeline dan closing B2B.', kpi: 'Target Realistic Rp1 M/bln', risk: 'Terkendali' },
      { id: 'web', category: '2. Website + Sistem', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Website, infrastruktur CRM, dan sistem laporan.', kpi: '100% pipeline tercatat real-time', risk: 'Rendah' },
      { id: 'entertain', category: '3. Entertain dan Operational', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Kunjungan klien korporasi, meeting & operasional.', kpi: 'Cakupan penuh 5 klaster Jabodetabek', risk: 'Rendah' },
    ],
  },
  aggressive: {
    key: 'aggressive',
    label: 'Struktur Fix Cost Resmi (Rp20 Jt / Bulan · Rp240 Jt / Tahun)',
    shortLabel: 'Fix Cost Resmi',
    description: 'Alokasi bulanan tetap untuk menopang unit akuisisi B2B selama 12 bulan.',
    items: [
      { id: 'partner', category: '1. Cost Partner', amount: 120_000_000, timeline: 'M1–M12 (Rp10 Jt/bln)', purpose: 'Kepemimpinan akuisisi pipeline dan closing B2B.', kpi: 'Target Realistic Rp1 M/bln', risk: 'Terkendali' },
      { id: 'web', category: '2. Website + Sistem', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Website, infrastruktur CRM, dan sistem laporan.', kpi: '100% pipeline tercatat real-time', risk: 'Rendah' },
      { id: 'entertain', category: '3. Entertain dan Operational', amount: 60_000_000, timeline: 'M1–M12 (Rp5 Jt/bln)', purpose: 'Kunjungan klien korporasi, meeting & operasional.', kpi: 'Cakupan penuh 5 klaster Jabodetabek', risk: 'Rendah' },
    ],
  },
};

export interface RegionItem {
  key: 'jakarta' | 'bekasi' | 'tangerang' | 'bogor' | 'depok';
  name: string;
  phase: string;
  sharePct: number;
  corridors: string;
  sectors: string;
  strategy: string;
  entryRule: string;
}

export const JABODETABEK_REGIONS: RegionItem[] = [
  {
    key: 'jakarta',
    name: 'DKI Jakarta (5 Wilayah Administrasi)',
    phase: 'Tahap 1 · Bulan 1–12 (Core Hub)',
    sharePct: 45,
    corridors: 'Sudirman-Thamrin · Kuningan · TB Simatupang · Pulo Gadung · Sunter',
    sectors: 'Korporasi, Jasa Profesional, Perdagangan, Manufaktur & Kesehatan',
    strategy: 'Prioritas Q1–Q2 untuk tatap muka cepat, siklus keputusan singkat, dan portofolio referensi awal.',
    entryRule: 'Aktif penuh sejak Hari ke-1.',
  },
  {
    key: 'bekasi',
    name: 'Bekasi & Koridor Industri Cikarang',
    phase: 'Tahap 2 · Bulan 4–12',
    sharePct: 22,
    corridors: 'Jababeka · MM2100 · EJIP · Delta Silicon · Bekasi Barat',
    sectors: 'Manufaktur Otomotif/Elektronik, Logistik & Supplier Industri',
    strategy: 'Paket jaringan gudang/pabrik, industrial PC, server redundan, dan SLA onsite.',
    entryRule: 'Dibuka setelah min. 2 referensi aktif.',
  },
  {
    key: 'tangerang',
    name: 'Tangerang Raya & Tangerang Selatan',
    phase: 'Tahap 2 · Bulan 5–12',
    sharePct: 20,
    corridors: 'BSD City · Alam Sutera · Bintaro · Cikupa · Koridor Soetta',
    sectors: 'Perkantoran Modern, Logistik Udara, Pendidikan, Klinik & Retail',
    strategy: 'Fokus perusahaan multi-cabang dengan Managed Wi-Fi, backup, dan helpdesk.',
    entryRule: 'Ekspansi paralel korporasi Q2.',
  },
  {
    key: 'bogor',
    name: 'Bogor (Kota & Kabupaten)',
    phase: 'Tahap 3 · Bulan 7–12',
    sharePct: 7,
    corridors: 'Cibinong · Gunung Putri · Sentul · Kota Bogor',
    sectors: 'Manufaktur Ringan, Hospitality, Rumah Sakit & Riset',
    strategy: 'Penetrasi selektif lewat rujukan grup Jakarta dan proyek jaringan terintegrasi.',
    entryRule: 'Selektif untuk kontrak multi-site.',
  },
  {
    key: 'depok',
    name: 'Kota Depok (Koridor Margonda–Cimanggis)',
    phase: 'Tahap 3 · Bulan 7–12',
    sharePct: 6,
    corridors: 'Margonda · UI/Pendidikan · Cimanggis · Sawangan',
    sectors: 'Kampus/Sekolah, Klinik/RS Swasta & SME Bertumbuh',
    strategy: 'Paket Lab Komputer, Smart Campus Wi-Fi, keamanan data UU PDP & AMC.',
    entryRule: 'Dikelola paralel koridor Jaksel.',
  },
];

export interface MarketSegment {
  id: number;
  name: string;
  painPoint: string;
  solution: string;
  avgDealJt: number;
  contractRange: string;
  cycle: string;
  decisionMaker: string;
  easeScore: number;
  priority: 1 | 2 | 3;
}

export const MARKET_SEGMENTS: MarketSegment[] = [
  { id: 1, name: 'SME Bertumbuh (20–100 Staf)', painPoint: 'Tidak ada tim IT internal; jaringan lambat, rawan kehilangan data.', solution: 'Workstation + Wi-Fi Bisnis + Managed IT Bulanan', avgDealJt: 110, contractRange: 'Rp50–150 Jt', cycle: '2–4 Minggu', decisionMaker: 'Owner / Direktur Ops', easeScore: 8.6, priority: 1 },
  { id: 2, name: 'Perkantoran & Jasa Profesional', painPoint: 'Refresh laptop, meeting hybrid, keamanan endpoint & akses.', solution: 'Procurement Terjadwal + M365 + Firewall + AMC', avgDealJt: 280, contractRange: 'Rp150–500 Jt', cycle: '4–8 Minggu', decisionMaker: 'IT Manager / GA', easeScore: 7.4, priority: 1 },
  { id: 3, name: 'Manufaktur & Industri Jabodetabek', painPoint: 'Downtime pabrik mengganggu produksi; jaringan gudang tidak stabil.', solution: 'Server, Industrial PC, Cabling & SLA 4 Jam', avgDealJt: 420, contractRange: 'Rp200–750 Jt', cycle: '6–10 Minggu', decisionMaker: 'Plant Manager / IT Head', easeScore: 6.5, priority: 1 },
  { id: 4, name: 'Distributor, Grosir & Logistik', painPoint: 'Stok/POS tidak sinkron, koneksi WMS gudang putus-putus.', solution: 'Enterprise Wi-Fi Gudang, POS/ERP Integration, VPN', avgDealJt: 240, contractRange: 'Rp120–400 Jt', cycle: '4–8 Minggu', decisionMaker: 'Operations Director', easeScore: 7.6, priority: 1 },
  { id: 5, name: 'Klinik, RS & Layanan Kesehatan', painPoint: 'Kepatuhan RME & UU PDP, ketersediaan server 24/7 & backup.', solution: 'Server Redundan, Backup, Endpoint Security & SLA', avgDealJt: 340, contractRange: 'Rp150–600 Jt', cycle: '6–12 Minggu', decisionMaker: 'Direktur RS / Ka. SIMRS', easeScore: 5.9, priority: 2 },
  { id: 6, name: 'Perusahaan Menengah–Besar', painPoint: 'Fragmentasi vendor multi-cabang & kebutuhan integrasi sistem.', solution: 'Blanket PO + System Integration + Dedicated Support', avgDealJt: 610, contractRange: 'Rp300 Jt–1 M+', cycle: '8–16 Minggu', decisionMaker: 'CIO / VP IT / Procurement', easeScore: 4.7, priority: 2 },
  { id: 7, name: 'Retail Multi-Cabang & Hospitality', painPoint: 'POS, Wi-Fi tamu & CCTV tersebar sulit dipantau terpusat.', solution: 'POS Hardware, Cloud Wi-Fi & Multi-Site Support', avgDealJt: 210, contractRange: 'Rp100–350 Jt', cycle: '4–8 Minggu', decisionMaker: 'Head of Retail / GM', easeScore: 6.4, priority: 2 },
  { id: 8, name: 'Pendidikan, Kampus & Pelatihan', painPoint: 'Pembaruan lab komputer, Wi-Fi padat pengguna & akun siswa.', solution: 'Paket Lab Komputer, Smart Campus & AMC Tahunan', avgDealJt: 260, contractRange: 'Rp120–450 Jt', cycle: '8–14 Minggu', decisionMaker: 'Yayasan / Sarpras', easeScore: 5.3, priority: 3 },
  { id: 9, name: 'Properti, Konstruksi & Coworking', painPoint: 'Setup IT cepat di site office & jaringan penyewa gedung.', solution: 'Site Office IT Kit, Managed Wi-Fi & Monitoring', avgDealJt: 230, contractRange: 'Rp100–350 Jt', cycle: '6–10 Minggu', decisionMaker: 'Project Director / BM', easeScore: 5.6, priority: 3 },
  { id: 10, name: 'Startup & Perusahaan Digital', painPoint: 'Butuh laptop spesifikasi tinggi cepat & keamanan kerja hybrid.', solution: 'High-Spec Laptop, Cloud Security & Device Lifecycle', avgDealJt: 140, contractRange: 'Rp75–250 Jt', cycle: '2–5 Minggu', decisionMaker: 'CTO / VP Ops', easeScore: 7.9, priority: 3 },
];

export interface SolutionPackage {
  code: 'A' | 'B' | 'C' | 'D' | 'E';
  role: string;
  name: string;
  target: string;
  painPoint: string;
  scope: string;
  pricingModel: string;
  dealRange: string;
  marginRange: string;
  upsellPath: string;
  isRecurring?: boolean;
}

export const SOLUTION_PACKAGES: SolutionPackage[] = [
  {
    code: 'A',
    role: 'Entry-Level Door Opener',
    name: 'IT Health Check & Office Connectivity Kit',
    target: 'SME (20–75 staf) & Kantor Cabang Baru',
    painPoint: 'Wi-Fi lambat, PC tidak terawat, proteksi data minim.',
    scope: 'Audit IT 1 hari, optimasi Wi-Fi, endpoint security & 3–5 workstation.',
    pricingModel: 'Fixed Package (Gratis audit jika konversi)',
    dealRange: 'Rp35 Jt – Rp75 Jt',
    marginRange: 'Target Net ≥ 5%',
    upsellPath: 'Konversi ke Kontrak Managed IT (Paket D) dalam 30 hari.',
  },
  {
    code: 'B',
    role: 'Core Volume Engine',
    name: 'Corporate Workforce Refresh & Lifecycle Procurement',
    target: 'Korporasi, Logistik & Startup',
    painPoint: 'Pengadaan perangkat lambat & setup manual memakan waktu IT.',
    scope: 'Suplai 15–50 laptop/PC, pre-imaging OS, asset tagging & garansi on-site.',
    pricingModel: 'Unit Pricing + Deployment Fee',
    dealRange: 'Rp150 Jt – Rp450 Jt',
    marginRange: 'Target Net ≥ 5%',
    upsellPath: 'Blanket PO kuartalan & langganan endpoint security.',
  },
  {
    code: 'C',
    role: 'High-Value Infrastructure & Software',
    name: 'Smart Infrastructure, Network, Software & Security',
    target: 'Manufaktur, RS/Klinik, Logistik & Multi-Cabang',
    painPoint: 'Downtime jaringan, sistem terpisah & risiko ransomware (UU PDP).',
    scope: 'Site survey, server/cloud backup, firewall UTM, cabling & integrasi ERP/POS.',
    pricingModel: 'Turnkey Milestone (DP 40–50%, Delivery 30%, BAST 20%)',
    dealRange: 'Rp150 Jt – Rp750 Jt',
    marginRange: 'Target Net ≥ 5%',
    upsellPath: 'Kontrak SLA 24/7 & pembaruan lisensi tahunan.',
  },
  {
    code: 'D',
    role: 'Recurring Revenue Annuity',
    name: 'Alfacom Managed IT, Helpdesk & SLA Maintenance',
    target: 'Semua segmen B2B (30–250 pengguna)',
    painPoint: 'Biaya staf IT senior tinggi & tidak ada backup saat staf cuti.',
    scope: 'Helpdesk remote, kunjungan preventif, SLA 4 jam, patching & laporan bulanan.',
    pricingModel: 'Retainer Bulanan (12–24 Bulan)',
    dealRange: 'Rp8 Jt – Rp35 Jt / bln (Rp96–420 Jt/thn)',
    marginRange: 'Target Net ≥ 5%',
    upsellPath: 'Ekspansi cabang baru, endpoint tambahan & cloud backup.',
    isRecurring: true,
  },
  {
    code: 'E',
    role: 'Strategic Enterprise Partnership',
    name: 'Enterprise Digital Transformation & Dedicated Support',
    target: 'Korporasi Besar, Multi-Site Retail & Grup Industri',
    painPoint: 'Vendor terfragmentasi antar cabang & butuh engineer terdedikasi.',
    scope: 'MSA pengadaan terpusat, integrasi multi-lokasi & dedicated on-site engineer.',
    pricingModel: 'Kontrak Multi-Tahun / SLA Berjenjang',
    dealRange: 'Rp500 Jt – Rp1,5 Miliar+',
    marginRange: 'Target Net ≥ 5%',
    upsellPath: '60%+ komponen kontrak berulang lintas tahun.',
    isRecurring: true,
  },
];

export interface FunnelStage {
  step: string;
  label: string;
  desc: string;
  conversionNote: string;
}

export const FUNNEL_STAGES: FunnelStage[] = [
  { step: '01', label: 'Account Mapping', desc: 'Kurasi perusahaan target beserta lokasi & pengambil keputusan.', conversionNote: 'Basis Database CRM' },
  { step: '02', label: 'Active Outreach', desc: 'Kontak ABM via kunjungan langsung, LinkedIn, email & telepon.', conversionNote: '62% dari Akun Terpetakan' },
  { step: '03', label: 'Qualified Leads (SQL)', desc: 'Prospek merespons dan mengonfirmasi kebutuhan proyek IT.', conversionNote: '39,8% Outreach → SQL' },
  { step: '04', label: 'Discovery Meeting', desc: 'Meeting menggali kendala teknis, anggaran & jadwal eksekusi.', conversionNote: '60,8% SQL → Meeting' },
  { step: '05', label: 'Audit & Assessment', desc: 'Site survey & IT Health Check bersama tim teknis PT Alfacom.', conversionNote: '62,2% Meeting → Assess' },
  { step: '06', label: 'Proposal & BoQ', desc: 'Penawaran resmi dengan harga, margin ≥5%, SLA & termin.', conversionNote: '73,2% Assess → Proposal' },
  { step: '07', label: 'Negotiation', desc: 'Klarifikasi teknis, syarat DP 30–50% & finalisasi kontrak.', conversionNote: '44,9% Proposal → Nego' },
  { step: '08', label: 'Closing / PO Sah', desc: 'Penandatanganan PO/kontrak resmi & penerimaan uang muka.', conversionNote: '50% Nego → Closing' },
  { step: '09', label: 'Delivery & BAST', desc: 'Implementasi tepat waktu hingga serah terima (BAST).', conversionNote: 'Target ≥90% On-Time' },
  { step: '10', label: 'Recurring & Upsell', desc: 'Konversi proyek menjadi kontrak AMC bulanan & ekspansi cabang.', conversionNote: 'Retensi ≥85% · MRR' },
];

export interface ChannelItem {
  id: string;
  name: string;
  group: 'Outbound & ABM' | 'Partnership & Referral' | 'Inbound & Digital' | 'Retention & Expansion';
  desc: string;
}

export const ABM_CHANNELS: ChannelItem[] = [
  { id: '01', name: 'Direct Corporate Visits', group: 'Outbound & ABM', desc: 'Kunjungan langsung ke CBD Jakarta & kawasan industri Bekasi/Tangerang.' },
  { id: '02', name: 'LinkedIn ABM Prospecting', group: 'Outbound & ABM', desc: 'Penargetan IT Manager, Procurement & Direktur via Sales Navigator.' },
  { id: '03', name: 'Kurasi Database B2B', group: 'Outbound & ABM', desc: '1.200–3.000 perusahaan terverifikasi lengkap dengan kontak PIC.' },
  { id: '04', name: 'Cold Email Cadence', group: 'Outbound & ABM', desc: 'Pesan personal berbasis masalah operasional tiap sektor.' },
  { id: '05', name: 'Business Associations', group: 'Partnership & Referral', desc: 'Aktif di HIPMI, KADIN, APINDO & forum pengelola kawasan industri.' },
  { id: '06', name: 'Aliansi Distributor & Prinsipal', group: 'Partnership & Referral', desc: 'Deal registration & co-marketing bersama distributor resmi TI.' },
  { id: '07', name: 'B2B Referral Partner', group: 'Partnership & Referral', desc: 'Insentif rujukan bagi konsultan pajak/HR dan kontraktor kantor.' },
  { id: '08', name: 'Tender & E-Procurement Swasta', group: 'Outbound & ABM', desc: 'Registrasi vendor tetap (DPT) pada korporasi menengah–besar.' },
  { id: '09', name: 'Targeted Digital Ads', group: 'Inbound & Digital', desc: 'LinkedIn & Google Ads untuk kata kunci pengadaan & managed IT.' },
  { id: '10', name: 'Solution Landing Pages', group: 'Inbound & Digital', desc: 'Halaman penawaran khusus per paket menuju IT Health Check.' },
  { id: '11', name: 'SEO & B2B Whitepapers', group: 'Inbound & Digital', desc: 'Studi kasus & checklist efisiensi biaya IT untuk inbound leads.' },
  { id: '12', name: 'WhatsApp Business & CRM', group: 'Inbound & Digital', desc: 'Follow-up cepat <15 menit terintegrasi langsung ke CRM.' },
  { id: '13', name: 'Co-Selling Konsultan ERP/SaaS', group: 'Partnership & Referral', desc: 'Kemitraan suplai infrastruktur bagi pengembang aplikasi.' },
  { id: '14', name: 'Konversi Kontrak AMC', group: 'Retention & Expansion', desc: 'Penawaran paket maintenance otomatis bagi pembeli hardware/jaringan.' },
  { id: '15', name: 'Quarterly Business Review (QBR)', group: 'Retention & Expansion', desc: 'Review kuartalan untuk upsell lisensi, keamanan & cabang baru.' },
];

export const MARKET_RESEARCH_FACTS = [
  { metric: '6,97% – 7,14%', title: 'Pertumbuhan Sektor TIK RI (2026)', detail: 'Tumbuh melampaui PDB nasional (5,29%), didorong ekspansi cloud & modernisasi korporasi.', source: 'BPS RI (Agu & Okt 2026)' },
  { metric: '5,87% YoY · 9,26%', title: 'Ekonomi & Pangsa TIK DKI Jakarta', detail: 'Sektor Infokom menyumbang 9,26% PDRB Jakarta—konsentrasi belanja digital tertinggi.', source: 'BI & BPS DKI (Nov–Des 2026)' },
  { metric: 'USD 57,71 M', title: 'Pasar ICT Indonesia (CAGR 14,78%)', detail: 'IT Services tumbuh 15,22% CAGR dan segmen SME tumbuh tercepat (15,67% CAGR).', source: 'Mordor Intelligence (2026–2031)' },
  { metric: '92,57% · 235,26 Jt', title: 'Penetrasi Internet DKI & Nasional', detail: 'Penetrasi internet DKI tertinggi di Jawa (92,57%); kesiapan infrastruktur digital sangat matang.', source: 'Survei APJII (2026)' },
  { metric: '2,5% – 5,2%', title: 'Adopsi Teknologi Lanjutan UMK', detail: 'Adopsi ERP (2,5%), CRM (3,2%) & Cloud (3,6%) masih rendah—peluang paket bertahap.', source: 'IMDI Kemkomdigi (2025)' },
  { metric: 'UU No. 27/2022', title: 'Kepatuhan Pelindungan Data Pribadi', detail: 'Kewajiban kontrol akses & keamanan data mendorong upgrade firewall & managed security.', source: 'UU PDP Pemerintah RI' },
];

export interface RiskItem {
  code: string;
  title: string;
  prob: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  mitigation: string;
}

export const RISK_REGISTER: RiskItem[] = [
  { code: 'R1', title: 'Target omzet bulanan tidak tercapai', prob: 4, impact: 5, mitigation: 'Evaluasi M3/M6/M9 terhadap batas Worst (Rp500 Jt/bln) & Realistic (Rp1 M/bln).' },
  { code: 'R2', title: 'Lead generation awal rendah', prob: 4, impact: 3, mitigation: 'Aktifkan 15 kanal akuisisi (ABM LinkedIn, kunjungan CBD, referral mitra).' },
  { code: 'R3', title: 'Closing rate proposal rendah', prob: 4, impact: 4, mitigation: 'Masuk lewat Paket Audit IT & libatkan Presales saat presentasi teknis.' },
  { code: 'R4', title: 'Persaingan harga komoditas hardware', prob: 5, impact: 3, mitigation: 'Hindari perang harga barang; jual bundling perangkat, instalasi & SLA.' },
  { code: 'R5', title: 'Ketergantungan pada satu distributor', prob: 3, impact: 3, mitigation: 'Akreditasi minimal 3 distributor tier-1 per kategori untuk menjaga stok & harga.' },
  { code: 'R6', title: 'Keterlambatan pengiriman & implementasi', prob: 3, impact: 4, mitigation: 'Buffer lead time di kontrak, checklist BAST & PIC Technical Lead.' },
  { code: 'R7', title: 'Piutang macet / pembayaran telat (>45 hari)', prob: 4, impact: 4, mitigation: 'Wajib DP 30–50%, cek kredit klien & bagi hasil dibayar Cash Basis.' },
  { code: 'R8', title: 'Net margin turun di bawah 5%', prob: 3, impact: 4, mitigation: 'Aturan Floor Margin ≥5%; diskon di bawah batas wajib izin Direktur.' },
  { code: 'R9', title: 'Pembengkakan Fix Cost bulanan', prob: 2, impact: 3, mitigation: 'Plafon dikunci Rp20 Jt/bln (Partner Rp10 Jt, Web+Sistem Rp5 Jt, Ops Rp5 Jt).' },
  { code: 'R10', title: 'Sengketa definisi bagi hasil / biaya', prob: 2, impact: 4, mitigation: 'Formula tertulis di PKS + Deal Ledger bulanan terpisah PPN, HPP & Margin 5%.' },
  { code: 'R11', title: 'Efektivitas alokasi Website & Entertain', prob: 2, impact: 3, mitigation: 'Audit bulanan atas pos Rp5 Jt Website+Sistem & Rp5 Jt Entertain/Ops.' },
  { code: 'R12', title: 'Insiden keamanan data / kualitas SLA', prob: 3, impact: 4, mitigation: 'SOP serah terima, NDA, backup terjadwal & survei CSAT ≥8/10.' },
  { code: 'R13', title: 'Konflik kepemilikan klien (Circumvention)', prob: 2, impact: 4, mitigation: 'Kunci klien eksisting di PKS + klausul Non-Circumvention 12–24 bulan.' },
  { code: 'R14', title: 'Perlambatan ekonomi makro klien', prob: 3, impact: 3, mitigation: 'Fokus penawaran efisiensi biaya IT (outsourcing & maintenance).' },
];

export const GANTT_WORKSTREAMS = [
  { name: '01. Validasi Katalog, HPP, SLA & Daftar Klien Eksisting', start: 1, end: 2 },
  { name: '02. Setup Website, Sistem CRM, Company Profile & Sales Kit', start: 1, end: 3 },
  { name: '03. Pemetaan 1.200–3.000 Akun B2B Jabodetabek', start: 1, end: 4 },
  { name: '04. Penetrasi Inti DKI Jakarta (Target Rp500 Jt–1 M/bln)', start: 1, end: 12 },
  { name: '05. Kampanye Digital ABM, LinkedIn & Inbound Ads', start: 2, end: 12 },
  { name: '06. Aliansi Distributor & Program Referral Mitra', start: 2, end: 10 },
  { name: '07. Ekspansi Koridor Industri Bekasi & Tangerang', start: 4, end: 12 },
  { name: '08. Optimalisasi Tim Sales & Presales Pendukung', start: 4, end: 8 },
  { name: '09. Ekspansi Selektif Bogor & Kota Depok', start: 7, end: 12 },
  { name: '10. Konversi Proyek ke Kontrak Recurring (AMC)', start: 5, end: 12 },
  { name: '11. Tender Enterprise & Penyerapan Budget Q4 (Optimist)', start: 8, end: 12 },
  { name: '12. Gate Review Kuartalan (M3, M6, M9, M12)', start: 3, end: 12, gates: [3, 6, 9, 12] },
];

export const PLAN_30_60_90 = [
  {
    phase: 'Hari 1 – 30 (Januari)',
    title: 'Fondasi, Setup Website + Sistem & Audit',
    activities: [
      'Validasi katalog produk, tim teknis, distributor, dan kontrol Net Margin ≥5%.',
      'Kunci Exclusion List klien eksisting dan sahkan PKS Fix Cost Rp20 Jt/bln serta bagi hasil 60:40.',
      'Aktifkan Website + CRM, price book, dan kurasi 100 akun prioritas DKI Jakarta.',
    ],
    deliverables: ['Price Book & Portfolio', 'Website + CRM Aktif', '100 Akun Jakarta', 'Exclusion List Sah'],
  },
  {
    phase: 'Hari 31 – 60 (Februari)',
    title: 'Outbound, Discovery & Penetrasi Target',
    activities: [
      'Jalankan kampanye outbound (LinkedIn ABM, kunjungan CBD, email) menuju target Rp500 Jt–Rp1 M/bln.',
      'Eksekusi minimal 20 discovery meeting dan kirim 8–10 proposal resmi pertama.',
      'Amankan closing awal serta kelola operasional & entertain klien secara terukur.',
    ],
    deliverables: ['Min. 20 Meeting', '8+ Proposal Terkirim', 'Closing Awal Q1', 'Margin ≥ 5%'],
  },
  {
    phase: 'Hari 61 – 90 (Maret)',
    title: 'Akselerasi Realistic & Gate Review Q1',
    activities: [
      'Tutup kontrak Q1 dan pastikan delivery serta BAST sesuai SLA.',
      'Aktifkan 2–3 channel partner komplementer dan program referral B2B.',
      'Evaluasi Gate Q1 bersama Direktur atas pencapaian Worst vs Realistic dan Fix Cost.',
    ],
    deliverables: ['Omzet Q1 Terpenuhi', 'Min. 1 Kontrak AMC', '2–3 Partner Aktif', 'Pipeline ≥ 3x Target'],
  },
];

export const KICKOFF_CHECKLIST = [
  { id: 'k1', topic: 'Portofolio & Net Margin 5%', detail: 'Konfirmasi katalog, HPP, dan batas Net Margin minimal 5% per transaksi.' },
  { id: 'k2', topic: 'Daftar Pelanggan Eksisting', detail: 'Kunci klien aktif PT Alfacom sebagai Exclusion List sebelum hari ke-1.' },
  { id: 'k3', topic: 'Struktur Fix Cost Rp20 Jt / Bulan', detail: 'Sahkan pencairan rutin: Partner Rp10 Jt, Website + Sistem Rp5 Jt, Ops Rp5 Jt.' },
  { id: 'k4', topic: 'Bagi Hasil 60:40 (Cash Basis)', detail: 'Sepakati porsi 60% Partner : 40% Owner dari Net Margin 5% setiap bulan.' },
  { id: 'k5', topic: 'Target & Achievement 3 Level', detail: 'Sahkan acuan tahunan: Worst Rp6 M, Realistic Rp12 M, dan Optimist Rp18 M.' },
  { id: 'k6', topic: 'PIC Teknis, Finance & Laporan', detail: 'Tunjuk Technical Lead & Finance PIC untuk rekonsiliasi Fix Cost dan margin.' },
  { id: 'k7', topic: 'Gate Review Kuartalan (M3–M12)', detail: 'Tetapkan evaluasi tiap kuartal atas omzet, margin 5%, dan kepuasan klien.' },
  { id: 'k8', topic: 'Finalisasi Hukum (PKS & NDA)', detail: 'Review draf PKS, Non-Circumvention, dan kepatuhan pajak bersama Direktur.' },
];
