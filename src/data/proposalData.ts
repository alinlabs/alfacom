export type ScenarioKey = 'conservative' | 'base' | 'optimistic';
export type SharingBasis = 'contribution_margin' | 'eligible_revenue';
export type BudgetPresetKey = 'balanced' | 'conservative' | 'aggressive' | 'delivery';

export interface ScenarioSeries {
  key: ScenarioKey;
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
    label: 'Target Dasar PE (Rp4,80 M)',
    subtitle: 'Baseline Konservatif · 28 Kontrak · MRR Rp150 Jt/bln',
    grossMarginRate: 0.30,
    passThroughRate: 0.25,
    leads:     [50, 65, 80, 95, 105, 115, 125, 135, 150, 160, 175, 185],
    meetings:  [10, 14, 18, 21, 24,  26,  28,  30,  34,  36,  38,  41],
    proposals: [3,  5,  7,  9,  10,  11,  12,  13,  15,  16,  18,  21],
    deals:     [0,  1,  1,  2,  2,   2,   3,   3,   3,   3,   4,   4],
    revenueJt: [0, 100, 140, 260, 300, 340, 480, 520, 560, 600, 720, 780],
    opexJt:    [55, 65, 70, 80, 80, 85, 85, 85, 90, 90, 85, 90],
    targetMrrEndJt: 150,
    recurringClientsTarget: 12,
  },
  base: {
    key: 'base',
    label: 'Growth Base Case (Rp8,60 M)',
    subtitle: 'Target Utama Ekspansi · 46 Kontrak · MRR Rp220 Jt/bln',
    grossMarginRate: 0.32,
    passThroughRate: 0.22,
    leads:     [60, 80, 100, 120, 135, 150, 165, 180, 195, 210, 225, 240],
    meetings:  [12, 18, 24,  28,  32,  36,  40,  44,  48,  52,  56,  60],
    proposals: [4,  7,  10,  12,  14,  16,  18,  20,  22,  24,  26,  28],
    deals:     [0,  1,  2,   3,   3,   4,   4,   5,   5,   6,   6,   7],
    revenueJt: [0, 120, 260, 420, 510, 640, 750, 880, 1020, 1180, 1320, 1500],
    opexJt:    [65, 75, 85, 95, 95, 100, 105, 105, 110, 115, 115, 115],
    targetMrrEndJt: 220,
    recurringClientsTarget: 16,
  },
  optimistic: {
    key: 'optimistic',
    label: 'Agresif / Optimis (Rp13,50 M)',
    subtitle: 'Skalasi Cepat Jabodetabek · 68 Kontrak · MRR Rp340 Jt/bln',
    grossMarginRate: 0.34,
    passThroughRate: 0.20,
    leads:     [80, 110, 140, 160, 180, 200, 220, 235, 250, 265, 275, 285],
    meetings:  [18, 26,  34,  40,  45,  50,  55,  60,  64,  68,  69,  71],
    proposals: [7,  11,  15,  18,  21,  24,  27,  30,  32,  34,  35,  36],
    deals:     [1,  2,   3,   4,   5,   6,   6,   7,   8,   8,   9,   9],
    revenueJt: [150, 320, 520, 740, 950, 1150, 1250, 1450, 1620, 1700, 1800, 1850],
    opexJt:    [70, 80, 90, 95, 95, 100, 105, 105, 110, 110, 110, 110],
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
    label: 'Balanced Growth (Rekomendasi Utama)',
    shortLabel: 'Balanced',
    description: 'Keseimbangan antara akuisisi B2B, penguatan tim sales/presales, dan kesiapan solusi.',
    items: [
      { id: 'bd', category: '1. Business Development & Sales Infrastructure', amount: 120_000_000, timeline: 'M1–M3', purpose: 'Peralatan presentasi, database 3.000 korporasi Jabodetabek, & sales toolkit.', kpi: '3.000 akun terpetakan; 1.860 outreach', risk: 'Rendah' },
      { id: 'mkt', category: '2. Digital Marketing & Lead Generation', amount: 160_000_000, timeline: 'M2–M12', purpose: 'LinkedIn ABM Ads, Google Search B2B, SEO & landing page per solusi.', kpi: '550+ inbound SQL; CAC < Rp18 Jt', risk: 'Sedang' },
      { id: 'brand', category: '3. Branding & Corporate Positioning', amount: 80_000_000, timeline: 'M1–M3', purpose: 'Identitas B2B PT Alfacom, studi kasus terkurasi, & executive pitch kit.', kpi: 'Win-rate tender korporasi meningkat', risk: 'Rendah' },
      { id: 'hr', category: '4. Human Resources & Sales Team', amount: 220_000_000, timeline: 'M4–M12', purpose: 'Rekrutmen bertahap: 1 Sales Exec (M4), 1 Presales (M5), 1 Account Mgr (M8).', kpi: 'Produktivitas tim ≥ 3x biaya SDM', risk: 'Sedang' },
      { id: 'prod', category: '5. Product Development & Demo Kit', amount: 90_000_000, timeline: 'M1–M4', purpose: 'Pengemasan 5 paket solusi, unit demo server/Wi-Fi, & SOP Managed IT.', kpi: '12–16 kontrak recurring AMC aktif', risk: 'Rendah' },
      { id: 'chan', category: '6. Partnership & Channel Development', amount: 70_000_000, timeline: 'M2–M10', purpose: 'Co-marketing distributor prinsipal, asosiasi industri & program referral.', kpi: '6 mitra strategis (≥20% lead)', risk: 'Rendah' },
      { id: 'acq', category: '7. Customer Acquisition (POC & Tender)', amount: 110_000_000, timeline: 'M2–M12', purpose: 'Audit IT door-opener, POC klien besar, & executive briefing.', kpi: '46 transaksi closing (Rp8,60 M)', risk: 'Sedang' },
      { id: 'tech', category: '8. Technology, CRM & Sales Automation', amount: 50_000_000, timeline: 'M1–M12', purpose: 'CRM terpusat, LinkedIn Sales Navigator, WA API, & dashboard Owner.', kpi: 'Visibilitas pipeline 100% real-time', risk: 'Rendah' },
      { id: 'ops', category: '9. Operational Support & Legal Admin', amount: 40_000_000, timeline: 'M1–M12', purpose: 'Administrasi kontrak/PKS, verifikasi kredit klien, & koordinasi BAST.', kpi: 'Collection rate ≥ 93%', risk: 'Rendah' },
      { id: 'cont', category: '10. Contingency Fund (Cadangan Strategis)', amount: 60_000_000, timeline: 'M1–M12', purpose: 'Cadangan taktis dengan mekanisme persetujuan ganda (Dual Approval).', kpi: '0% kebocoran tanpa otorisasi', risk: 'Sangat Rendah' },
    ],
  },
  delivery: {
    key: 'delivery',
    label: 'Delivery & Working Capital Focus (PKS Model)',
    shortLabel: 'Delivery Focus',
    description: 'Menekankan kesiapan tenaga teknis, modal kerja pengadaan PO, dan customer success.',
    items: [
      { id: 'tech_res', category: '1. Tenaga Teknis, Delivery & Project Resources', amount: 260_000_000, timeline: 'M1–M12', purpose: 'Teknisi/implementer kontrak, project management, onsite support & QA.', kpi: '≥ 90% milestone BAST tepat waktu', risk: 'Rendah' },
      { id: 'wc', category: '2. Modal Kerja Pengadaan Proyek (Revolving)', amount: 170_000_000, timeline: 'M2–M12', purpose: 'Uang muka vendor, perangkat khusus PO terkonfirmasi & logistik delivery.', kpi: 'Perputaran kas proyek ≤ 45 hari', risk: 'Rendah' },
      { id: 'mkt', category: '3. Sales, Marketing & Lead Generation', amount: 160_000_000, timeline: 'M1–M12', purpose: 'Materi penjualan, kampanye digital, riset akun, webinar & insentif referral.', kpi: '1.200 akun terpetakan; 120 discovery', risk: 'Sedang' },
      { id: 'tools', category: '4. Software, Cloud, Lisensi & Tools Internal', amount: 120_000_000, timeline: 'M1–M12', purpose: 'CRM, project management, monitoring RMM, demo lab & lisensi internal.', kpi: '100% proyek & tiket termonitor', risk: 'Rendah' },
      { id: 'poc', category: '5. Produkisasi, Demo & Proof-of-Concept', amount: 100_000_000, timeline: 'M1–M6', purpose: 'Paket layanan standar, lab mini, template proposal & trial klien.', kpi: 'Konversi POC ke kontrak ≥ 50%', risk: 'Rendah' },
      { id: 'cs', category: '6. Customer Success & Dukungan SLA', amount: 70_000_000, timeline: 'M3–M12', purpose: 'Helpdesk, kunjungan preventif terjadwal, training user & laporan SLA.', kpi: 'Kepuasan klien (CSAT) ≥ 8/10', risk: 'Rendah' },
      { id: 'cont', category: '7. Cadangan Risiko & Kontinjensi Terpusat', amount: 50_000_000, timeline: 'M1–M12', purpose: 'Cadangan insiden delivery atau kebutuhan darurat dengan izin tertulis.', kpi: 'Dual-approval mutlak', risk: 'Sangat Rendah' },
      { id: 'legal', category: '8. Legal, Compliance, Asuransi & Akuntansi', amount: 40_000_000, timeline: 'M1–M12', purpose: 'Penyusunan PKS, kontrak B2B, review pajak, kepatuhan UU PDP & audit.', kpi: '100% kontrak patuh hukum', risk: 'Rendah' },
      { id: 'mob', category: '9. Mobilitas & Kunjungan Lapangan Jabodetabek', amount: 30_000_000, timeline: 'M1–M12', purpose: 'Transportasi survey lokasi pabrik/kantor & pertemuan korporasi.', kpi: 'Cakupan penuh 5 klaster wilayah', risk: 'Rendah' },
    ],
  },
  conservative: {
    key: 'conservative',
    label: 'Conservative (Likuiditas Tinggi)',
    shortLabel: 'Konservatif',
    description: 'Menahan Rp220 Jt sebagai cadangan likuiditas dan meminimalkan fixed overhead awal.',
    items: [
      { id: 'bd', category: '1. Business Development & Sales Infrastructure', amount: 100_000_000, timeline: 'M1–M3', purpose: 'Setup perangkat kerja BD, sales playbook, & database 2.000 akun.', kpi: '2.000 akun aktif; ROI > 5x', risk: 'Rendah' },
      { id: 'mkt', category: '2. Digital Marketing & Lead Generation', amount: 120_000_000, timeline: 'M2–M12', purpose: 'Kampanye Google Search & LinkedIn Ads berbiaya terukur.', kpi: 'CPL < Rp350rb; 350 inbound leads', risk: 'Sedang' },
      { id: 'brand', category: '3. Branding & Corporate Positioning', amount: 60_000_000, timeline: 'M1–M2', purpose: 'Company profile B2B, pitch deck, & penyegaran website.', kpi: 'Kit komersial siap minggu ke-3', risk: 'Rendah' },
      { id: 'hr', category: '4. Human Resources & Sales Team', amount: 160_000_000, timeline: 'M5–M12', purpose: '1 Sales Executive (mulai M5) + insentif berbasis closing.', kpi: 'Min. 12 closing tim tambahan', risk: 'Sedang' },
      { id: 'prod', category: '5. Product Development / Product Readiness', amount: 80_000_000, timeline: 'M1–M4', purpose: 'Standarisasi paket SLA Managed IT & demo kit jaringan.', kpi: '5 paket solusi & SLA siap', risk: 'Rendah' },
      { id: 'chan', category: '6. Partnership & Channel Development', amount: 70_000_000, timeline: 'M2–M9', purpose: 'Akreditasi distributor tier-1 & program referral konsultan IT.', kpi: '5 mitra channel & 3 vendor resmi', risk: 'Rendah' },
      { id: 'acq', category: '7. Customer Acquisition (POC & Tender)', amount: 90_000_000, timeline: 'M2–M12', purpose: 'Biaya POC, survei lokasi pabrik, & registrasi vendor.', kpi: 'Konversi POC ke PO ≥ 50%', risk: 'Sedang' },
      { id: 'tech', category: '8. Technology, CRM & Sales Automation', amount: 50_000_000, timeline: 'M1–M12', purpose: 'Lisensi CRM B2B, WhatsApp Business API, & email automation.', kpi: '100% pipeline tercatat real-time', risk: 'Rendah' },
      { id: 'ops', category: '9. Operational Support', amount: 50_000_000, timeline: 'M1–M12', purpose: 'Administrasi tender, legalitas dokumen, & logistik sampel.', kpi: 'SLA penawaran < 48 jam', risk: 'Rendah' },
      { id: 'cont', category: '10. Contingency Fund (Cadangan Likuiditas)', amount: 220_000_000, timeline: 'M1–M12', purpose: 'Cadangan likuiditas tinggi; tidak dicairkan kecuali disetujui Owner.', kpi: '0% kebocoran tanpa otorisasi', risk: 'Sangat Rendah' },
    ],
  },
  aggressive: {
    key: 'aggressive',
    label: 'Aggressive Market Expansion',
    shortLabel: 'Agresif',
    description: 'Fokus akselerasi akuisisi multi-wilayah, kampanye ABM penuh, dan tim sales lebih awal.',
    items: [
      { id: 'bd', category: '1. Business Development & Sales Infrastructure', amount: 130_000_000, timeline: 'M1–M2', purpose: 'Ekspansi paralel Jakarta + Bekasi + Tangerang sejak Q1.', kpi: '4.500 akun dipetakan; 2.400 outreach', risk: 'Sedang' },
      { id: 'mkt', category: '2. Digital Marketing & Lead Generation', amount: 210_000_000, timeline: 'M1–M12', purpose: 'Kampanye ABM multi-kanal agresif, webinar industri & paid search.', kpi: '900+ SQL; dominasi pangsa B2B', risk: 'Tinggi' },
      { id: 'brand', category: '3. Branding & Corporate Positioning', amount: 90_000_000, timeline: 'M1–M6', purpose: 'PR industri, pameran B2B kawasan industri, & video profil solusi.', kpi: 'Brand awareness tinggi', risk: 'Sedang' },
      { id: 'hr', category: '4. Human Resources & Sales Team', amount: 250_000_000, timeline: 'M3–M12', purpose: '2 Sales Exec + 1 Presales Engineer + 1 Account Manager lebih awal.', kpi: '68 closing transaksi (Rp13,50 M)', risk: 'Tinggi' },
      { id: 'prod', category: '5. Product Development / Product Readiness', amount: 70_000_000, timeline: 'M1–M3', purpose: 'Demo kit enterprise & integrasi sistem cloud/security siap pakai.', kpi: '20–24 kontrak AMC berulang', risk: 'Rendah' },
      { id: 'chan', category: '6. Partnership & Channel Development', amount: 60_000_000, timeline: 'M2–M10', purpose: 'Program insentif reseller & aliansi integrator sistem.', kpi: '10 mitra aktif', risk: 'Rendah' },
      { id: 'acq', category: '7. Customer Acquisition (POC & Tender)', amount: 100_000_000, timeline: 'M2–M12', purpose: 'POC skala korporasi & event eksekutif CIO/IT Manager.', kpi: 'Win rate ≥ 23,5%', risk: 'Sedang' },
      { id: 'tech', category: '8. Technology, CRM & Sales Automation', amount: 40_000_000, timeline: 'M1–M12', purpose: 'CRM enterprise & otomatisasi pemasaran B2B.', kpi: 'Otomatisasi follow-up penuh', risk: 'Rendah' },
      { id: 'ops', category: '9. Operational Support', amount: 20_000_000, timeline: 'M1–M12', purpose: 'Dukungan admin dokumentasi proyek.', kpi: 'Efisiensi admin maksimal', risk: 'Rendah' },
      { id: 'cont', category: '10. Contingency Fund', amount: 30_000_000, timeline: 'M1–M12', purpose: 'Cadangan operasional minimal (fokus ekspansi maksimal).', kpi: 'Kontrol ketat bulanan', risk: 'Sedang' },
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
    corridors: 'Sudirman-Thamrin · Kuningan · TB Simatupang · Pulo Gadung · Sunter · Jakbar',
    sectors: 'Perkantoran Korporasi, Jasa Profesional, Perdagangan, Manufaktur & Kesehatan',
    strategy: 'Prioritas utama Q1–Q2 untuk kecepatan tatap muka, siklus keputusan pendek, dan pembangunan 2–3 studi kasus referensi pertama.',
    entryRule: 'Aktif penuh sejak Hari ke-1 dengan tim inti & kunjungan lapangan harian.',
  },
  {
    key: 'bekasi',
    name: 'Bekasi & Koridor Industri Cikarang',
    phase: 'Tahap 2 · Bulan 4–12',
    sharePct: 22,
    corridors: 'Jababeka · MM2100 · EJIP · Delta Silicon · Bekasi Barat',
    sectors: 'Manufaktur Otomotif/Elektronik, Gudang Logistik, Supplier Industri',
    strategy: 'Penawaran paket jaringan gudang/pabrik, industrial workstation, server redundan, serta SLA onsite support maksimal 4 jam.',
    entryRule: 'Dibuka setelah min. 2 referensi klien aktif & kesiapan teknisi lapangan.',
  },
  {
    key: 'tangerang',
    name: 'Tangerang Raya & Tangerang Selatan',
    phase: 'Tahap 2 · Bulan 5–12',
    sharePct: 20,
    corridors: 'BSD City · Alam Sutera · Bintaro · Cikupa · Koridor Bandara Soetta',
    sectors: 'Perkantoran Modern, Logistik Udara, Pendidikan, Klinik & Retail Multi-Site',
    strategy: 'Fokus perusahaan multi-cabang dan kampus/klinik yang membutuhkan Managed Wi-Fi, cloud backup, dan helpdesk terpusat.',
    entryRule: 'Dibuka paralel dengan rekrutmen Sales Executive & Presales pada Q2.',
  },
  {
    key: 'bogor',
    name: 'Bogor (Kota & Kabupaten)',
    phase: 'Tahap 3 · Bulan 7–12',
    sharePct: 7,
    corridors: 'Cibinong · Gunung Putri · Sentul · Pusat Kota Bogor',
    sectors: 'Manufaktur Ringan/Konsumer, Hospitality, Rumah Sakit & Institusi Riset',
    strategy: 'Penetrasi selektif berbasis rujukan grup perusahaan Jakarta dan proyek infrastruktur gedung/jaringan terintegrasi.',
    entryRule: 'Ekspansi selektif bila kontrak multi-site atau margin perjalanan sehat.',
  },
  {
    key: 'depok',
    name: 'Kota Depok (Koridor Margonda–Cimanggis)',
    phase: 'Tahap 3 · Bulan 7–12',
    sharePct: 6,
    corridors: 'Margonda · UI/Pendidikan · Cimanggis · Sawangan',
    sectors: 'Pendidikan Tinggi/Sekolah, Klinik/RS Swasta & SME Bertumbuh',
    strategy: 'Paket Lab Komputer, Smart Campus Wi-Fi, keamanan data pasien (UU PDP), dan kontrak pemeliharaan tahunan.',
    entryRule: 'Dikelola efisien beriringan dengan koridor Jakarta Selatan.',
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
  easeScore: number; // 1-10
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
    painPoint: 'Wi-Fi sering putus, PC lambat, tidak ada inventaris & proteksi data dasar.',
    scope: 'Audit IT terukur 1 hari, optimalisasi router/Wi-Fi bisnis, endpoint security & bundling 3–5 workstation.',
    pricingModel: 'Fixed Package + Free Audit jika konversi ke kontrak',
    dealRange: 'Rp35 Jt – Rp75 Jt',
    marginRange: '25% – 35%',
    upsellPath: 'Konversi ke Kontrak Managed IT Bulanan (Paket D) dalam 30 hari.',
  },
  {
    code: 'B',
    role: 'Core Volume Engine',
    name: 'Corporate Workforce Refresh & Lifecycle Procurement',
    target: 'Perkantoran Korporasi, Logistik & Startup',
    painPoint: 'Pengadaan laptop lambat, setup manual memakan jam kerja tim IT internal.',
    scope: 'Pengadaan 15–50 perangkat kerja, pre-imaging OS/aplikasi, asset tagging, garansi on-site & warranty tracking.',
    pricingModel: 'Unit Pricing + Deployment & Lifecycle Service Fee',
    dealRange: 'Rp150 Jt – Rp450 Jt',
    marginRange: '18% – 25%',
    upsellPath: 'Blanket PO kuartalan & langganan keamanan endpoint.',
  },
  {
    code: 'C',
    role: 'High-Value Infrastructure & Software',
    name: 'Smart Infrastructure, Network, Software & Security',
    target: 'Manufaktur, RS/Klinik, Gudang Logistik & Multi-Cabang',
    painPoint: 'Downtime server/jaringan pabrik, ERP/POS terpisah, & risiko ransomware (UU PDP).',
    scope: 'Site survey, server/cloud backup, firewall UTM, structured cabling, serta integrasi POS/ERP/API & dashboard.',
    pricingModel: 'Turnkey Milestone Project (DP 40–50%, Delivery 30%, BAST 20%)',
    dealRange: 'Rp150 Jt – Rp750 Jt',
    marginRange: '35% – 50%',
    upsellPath: 'Kontrak pemeliharaan SLA 24/7 & pembaruan lisensi tahunan.',
  },
  {
    code: 'D',
    role: 'Recurring Revenue Annuity',
    name: 'Alfacom Managed IT, Helpdesk & SLA Maintenance',
    target: 'Semua segmen B2B (30–250 pengguna)',
    painPoint: 'Biaya rekrut staf IT senior tinggi; tidak ada backup saat staf internal cuti/resign.',
    scope: 'Helpdesk remote, kunjungan preventif terjadwal, SLA on-site 4 jam, patching, monitoring RMM & laporan bulanan.',
    pricingModel: 'Retainer Bulanan (Kontrak 12–24 Bulan)',
    dealRange: 'Rp8 Jt – Rp35 Jt / bln (Rp96–420 Jt/thn)',
    marginRange: '45% – 60%',
    upsellPath: 'Ekspansi cabang baru, penambahan endpoint & cloud backup.',
    isRecurring: true,
  },
  {
    code: 'E',
    role: 'Strategic Enterprise Partnership',
    name: 'Enterprise Digital Transformation & Dedicated Support',
    target: 'Korporasi Besar, Multi-Site Retail & Grup Industri',
    painPoint: 'Fragmentasi vendor antar cabang dan kebutuhan tenaga teknis terdedikasi.',
    scope: 'Master Service Agreement (MSA) pengadaan terpusat, integrasi infrastruktur multi-lokasi & dedicated on-site engineer.',
    pricingModel: 'Kontrak Multi-Tahun / SLA Berjenjang (ABM Executive)',
    dealRange: 'Rp500 Jt – Rp1,5 Miliar+',
    marginRange: '30% – 42%',
    upsellPath: '60%+ komponen kontrak berulang lintas tahun buku.',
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
  { step: '01', label: 'Account Mapping', desc: 'Kurasi perusahaan sasaran lengkap dengan lokasi, jumlah staf & pengambil keputusan.', conversionNote: 'Basis Database CRM' },
  { step: '02', label: 'Active Outreach', desc: 'Pendekatan ABM via kunjungan langsung, LinkedIn Sales Nav, email & telepon terjadwal.', conversionNote: '62% dari Akun Terpetakan' },
  { step: '03', label: 'Qualified Leads (SQL)', desc: 'Prospek merespons dan mengonfirmasi adanya kebutuhan operasional atau proyek IT.', conversionNote: '39,8% Outreach → SQL' },
  { step: '04', label: 'Discovery Meeting', desc: 'Pertemuan tatap muka/online menggali kendala, proses, anggaran indikatif & timeline.', conversionNote: '60,8% SQL → Meeting' },
  { step: '05', label: 'Audit & Assessment', desc: 'Site survey, IT Health Check, atau peninjauan teknis bersama engineer PT Alfacom.', conversionNote: '62,2% Meeting → Assess' },
  { step: '06', label: 'Proposal & BoQ', desc: 'Pengajuan solusi terstruktur lengkap dengan harga, margin terkontrol, SLA & termin.', conversionNote: '73,2% Assess → Proposal' },
  { step: '07', label: 'Negotiation', desc: 'Klarifikasi teknis, penyelarasan ruang lingkup, syarat DP 30–50% & finalisasi kontrak.', conversionNote: '44,9% Proposal → Nego' },
  { step: '08', label: 'Closing / PO Sah', desc: 'Penandatanganan PO/kontrak resmi & penerimaan uang muka pelanggan.', conversionNote: '50% Nego → Closing' },
  { step: '09', label: 'Delivery & BAST', desc: 'Eksekusi pengadaan/implementasi tepat waktu hingga Berita Acara Serah Terima.', conversionNote: 'Target ≥90% On-Time' },
  { step: '10', label: 'Recurring & Upsell', desc: 'Konversi proyek satu kali menjadi kontrak Managed IT/AMC bulanan & ekspansi cabang.', conversionNote: 'Retensi ≥85% · MRR' },
];

export interface ChannelItem {
  id: string;
  name: string;
  group: 'Outbound & ABM' | 'Partnership & Referral' | 'Inbound & Digital' | 'Retention & Expansion';
  desc: string;
}

export const ABM_CHANNELS: ChannelItem[] = [
  { id: '01', name: 'Direct Corporate Visits', group: 'Outbound & ABM', desc: 'Kunjungan terstruktur ke kawasan CBD Jakarta & zona industri Bekasi/Tangerang.' },
  { id: '02', name: 'LinkedIn ABM Prospecting', group: 'Outbound & ABM', desc: 'Penargetan langsung IT Manager, Procurement & Direktur via Sales Navigator.' },
  { id: '03', name: 'Kurasi Database B2B', group: 'Outbound & ABM', desc: '1.200–3.000 perusahaan terverifikasi dengan kontak pengambil keputusan.' },
  { id: '04', name: 'Cold Email Cadence', group: 'Outbound & ABM', desc: 'Urutan pesan personal berbasis masalah operasional industri, bukan katalog generik.' },
  { id: '05', name: 'Business Associations', group: 'Partnership & Referral', desc: 'Aktif di HIPMI, KADIN, APINDO & forum pengelola kawasan industri.' },
  { id: '06', name: 'Aliansi Distributor & Prinsipal', group: 'Partnership & Referral', desc: 'Program deal registration & co-marketing bersama distributor resmi TI.' },
  { id: '07', name: 'B2B Referral Partner', group: 'Partnership & Referral', desc: 'Insentif tertulis bagi mitra komplementer (konsultan pajak/HR, kontraktor kantor).' },
  { id: '08', name: 'Tender & E-Procurement Swasta', group: 'Outbound & ABM', desc: 'Registrasi vendor tetap (DPT) pada korporasi menengah–besar setelah kesiapan legal.' },
  { id: '09', name: 'Targeted Digital Ads', group: 'Inbound & Digital', desc: 'LinkedIn Ads & Google Search Ads untuk kata kunci pengadaan & managed IT.' },
  { id: '10', name: 'Solution Landing Pages', group: 'Inbound & Digital', desc: 'Halaman penawaran khusus per paket yang mengarahkan ke IT Health Check.' },
  { id: '11', name: 'SEO & B2B Whitepapers', group: 'Inbound & Digital', desc: 'Artikel studi kasus & checklist efisiensi biaya IT untuk inbound leads.' },
  { id: '12', name: 'WhatsApp Business & CRM', group: 'Inbound & Digital', desc: 'Otomatisasi follow-up cepat <15 menit terintegrasi ke pipeline CRM terpusat.' },
  { id: '13', name: 'Co-Selling Konsultan ERP/SaaS', group: 'Partnership & Referral', desc: 'Kemitraan dengan pengembang aplikasi yang membutuhkan suplai infrastruktur.' },
  { id: '14', name: 'Konversi Kontrak AMC', group: 'Retention & Expansion', desc: 'Setiap pembeli proyek hardware/jaringan otomatis ditawari paket maintenance.' },
  { id: '15', name: 'Quarterly Business Review (QBR)', group: 'Retention & Expansion', desc: 'Tinjauan layanan kuartalan untuk upsell lisensi, keamanan & cabang baru.' },
];

export const MARKET_RESEARCH_FACTS = [
  { metric: '6,97% – 7,14%', title: 'Pertumbuhan Sektor TIK RI (2026)', detail: 'Sektor Informasi & Komunikasi tumbuh jauh melampaui PDB nasional (5,29%), didorong ekspansi cloud, pusat data, dan modernisasi korporasi.', source: 'BPS RI (Rilis Agu & Okt 2026)' },
  { metric: '5,87% YoY · 9,26%', title: 'Ekonomi & Pangsa TIK DKI Jakarta', detail: 'Ekonomi Jakarta tumbuh 5,87% pada Q3-2026 dengan sektor Infokom menyumbang 9,26% PDRB—menegaskan konsentrasi belanja digital.', source: 'Bank Indonesia & BPS DKI (Nov–Des 2026)' },
  { metric: 'USD 57,71 M', title: 'Pasar ICT Indonesia (CAGR 14,78%)', detail: 'Segmen IT Services tumbuh 15,22% CAGR dan segmen SME tumbuh tercepat (15,67% CAGR), membuka celah layanan terkelola.', source: 'Mordor Intelligence (2026–2031)' },
  { metric: '92,57% · 235,26 Jt', title: 'Penetrasi Internet DKI & Nasional', detail: 'Penetrasi internet DKI Jakarta tertinggi di Jawa (92,57%); nasional mencapai 81,72% sehingga kesiapan infrastruktur digital sangat tinggi.', source: 'Survei APJII (2026)' },
  { metric: '2,5% – 5,2%', title: 'Adopsi Teknologi Lanjutan UMK', detail: 'Adopsi ERP (2,5%), CRM (3,2%), Cloud (3,6%) & AI (5,2%) pada UMK masih rendah—peluang besar paket digitalisasi bertahap.', source: 'IMDI Kemkomdigi (2025)' },
  { metric: 'UU No. 27/2022', title: 'Kepatuhan Pelindungan Data Pribadi', detail: 'Kewajiban kontrol akses, keamanan & retensi data memicu kebutuhan upgrade firewall, backup & managed security.', source: 'UU PDP Pemerintah RI' },
];

export interface RiskItem {
  code: string;
  title: string;
  prob: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  mitigation: string;
}

export const RISK_REGISTER: RiskItem[] = [
  { code: 'R1', title: 'Target revenue tidak tercapai', prob: 4, impact: 5, mitigation: 'Evaluasi kuartalan M3/M6/M9, penahanan tranche modal otomatis, & garansi clawback 40% (max Rp72 Jt).' },
  { code: 'R2', title: 'Lead generation awal rendah', prob: 4, impact: 3, mitigation: 'Orkestrasi 15 kanal akuisisi (ABM LinkedIn, direct visit, database terkurasi, referral partner).' },
  { code: 'R3', title: 'Closing rate proposal rendah', prob: 4, impact: 4, mitigation: 'Gunakan Paket Entry-Level (Audit IT) sebagai pembuka dan libatkan Presales saat presentasi teknis.' },
  { code: 'R4', title: 'Persaingan harga komoditas hardware', prob: 5, impact: 3, mitigation: 'Hindari perang harga barang murni; fokus bundling perangkat + instalasi + garansi SLA + AMC.' },
  { code: 'R5', title: 'Ketergantungan pada satu vendor/distributor', prob: 3, impact: 3, mitigation: 'Akreditasi minimal 3 distributor tier-1 per kategori perangkat untuk keamanan stok & harga.' },
  { code: 'R6', title: 'Keterlambatan pengiriman & implementasi', prob: 3, impact: 4, mitigation: 'Buffer lead time di kontrak klien, checklist BAST & penunjukan Technical/Project Lead.' },
  { code: 'R7', title: 'Piutang macet / pembayaran telat (>45 hari)', prob: 4, impact: 4, mitigation: 'Wajib DP 30–50% untuk pengadaan, verifikasi kredit klien, & pencairan bagi hasil secara Cash Basis.' },
  { code: 'R8', title: 'Margin proyek tergerus diskon', prob: 3, impact: 4, mitigation: 'Aturan Floor Margin tertulis (jasa ≥40%, hardware ≥15%); diskon di bawah batas wajib persetujuan Owner.' },
  { code: 'R9', title: 'Pembengkakan biaya operasional', prob: 2, impact: 3, mitigation: 'Plafon dukungan tetap Rp15 Jt/bln, rekrutmen berbasis gate, & persetujuan ganda >Rp25 Jt.' },
  { code: 'R10', title: 'Sengketa definisi bagi hasil / biaya', prob: 2, impact: 4, mitigation: 'Formula tertulis di PKS + Deal Ledger bulanan terpisah antara PPN, pass-through & COGS.' },
  { code: 'R11', title: 'Penggunaan anggaran Rp1 M tidak efisien', prob: 2, impact: 3, mitigation: 'Pencairan bertahap 4 kuartal, larangan belanja spekulatif, & rekonsiliasi bukti transaksi.' },
  { code: 'R12', title: 'Insiden keamanan data / kualitas SLA', prob: 3, impact: 4, mitigation: 'SOP serah terima, akses minimum, NDA, backup terjadwal & survei kepuasan (CSAT ≥8/10).' },
  { code: 'R13', title: 'Konflik kepemilikan pelanggan (Circumvention)', prob: 2, impact: 4, mitigation: 'Kunci daftar klien eksisting di PKS awal + klausul Non-Circumvention & Sunset 12–24 bulan.' },
  { code: 'R14', title: 'Perlambatan ekonomi makro klien', prob: 3, impact: 3, mitigation: 'Fokus penawaran efisiensi biaya IT (outsourcing & maintenance) yang dibutuhkan saat efisiensi.' },
];

export const GANTT_WORKSTREAMS = [
  { name: '01. Validasi Katalog, HPP, SLA & Daftar Klien Eksisting', start: 1, end: 2 },
  { name: '02. Setup CRM, Website Landing, Company Profile & Sales Kit', start: 1, end: 3 },
  { name: '03. Pemetaan 1.200–3.000 Akun B2B Jabodetabek', start: 1, end: 4 },
  { name: '04. Penetrasi Inti DKI Jakarta (5 Wilayah Administrasi)', start: 2, end: 12 },
  { name: '05. Kampanye Digital ABM, LinkedIn & Inbound Ads', start: 2, end: 12 },
  { name: '06. Aliansi Distributor & Program Referral Mitra', start: 2, end: 10 },
  { name: '07. Ekspansi Koridor Industri Bekasi & Tangerang', start: 4, end: 12 },
  { name: '08. Rekrutmen Bertahap Sales Exec, Presales & AM', start: 4, end: 8 },
  { name: '09. Ekspansi Selektif Bogor & Kota Depok', start: 7, end: 12 },
  { name: '10. Konversi Proyek ke Kontrak Recurring (AMC)', start: 5, end: 12 },
  { name: '11. Tender Enterprise & Penyerapan Budget Q4', start: 8, end: 12 },
  { name: '12. Gate Review Kuartalan (M3, M6, M9, M12)', start: 3, end: 12, gates: [3, 6, 9, 12] },
];

export const PLAN_30_60_90 = [
  {
    phase: 'Hari 1 – 30 (Januari)',
    title: 'Fondasi, Audit Portofolio & Setup Sistem',
    activities: [
      'Validasi portofolio produk/jasa aktual, kapasitas tim teknis, daftar vendor/distributor, dan HPP/margin.',
      'Kunci daftar pelanggan eksisting PT Alfacom (Exclusion List) dan sahkan PKS serta lampiran aturan bagi hasil.',
      'Bangun CRM terpusat, template discovery & proposal, price book, dan kurasi 100 akun prioritas A di DKI Jakarta.',
    ],
    deliverables: ['Portfolio Map & Price Book', 'CRM Aktif & Sales Kit', '100 Akun Prioritas A Jakarta', 'Exclusion List Terverifikasi'],
  },
  {
    phase: 'Hari 31 – 60 (Februari)',
    title: 'Peluncuran Outbound, Discovery & Pilot Awal',
    activities: [
      'Jalankan kampanye outbound terstruktur (LinkedIn ABM, kunjungan CBD, email cadence) pada 3 paket inti.',
      'Lakukan minimal 20 discovery meeting, assessment kebutuhan, dan kirimkan 8–10 proposal resmi pertama.',
      'Siapkan demo lab mini/POC dan amankan 1–3 proyek pilot berbayar atau kontrak support awal.',
    ],
    deliverables: ['Min. 20 Discovery Meeting', '8+ Proposal Terkirim', '1–3 Pilot/Closing Awal', 'Laporan Validasi Harga'],
  },
  {
    phase: 'Hari 61 – 90 (Maret)',
    title: 'Closing Q1, Studi Kasus & Gate Review 1',
    activities: [
      'Tutup kontrak awal Q1 dan pastikan delivery serta BAST berjalan sesuai SLA untuk membangun referensi klien.',
      'Aktifkan 2–3 channel partner komplementer dan program referral B2B.',
      'Lakukan Evaluasi Gate Q1 bersama Owner untuk pencairan anggaran Tranche 2 (April–Juni).',
    ],
    deliverables: ['Rev Kumulatif Q1 Tercapai', 'Min. 1 Kontrak Recurring (AMC)', '2–3 Channel Partner Aktif', 'Pipeline Q2 ≥ 3x Target'],
  },
];

export const KICKOFF_CHECKLIST = [
  { id: 'k1', topic: 'Portofolio & HPP Aktual', detail: 'Konfirmasi daftar produk, merek prinsipal resmi, sertifikasi tim teknis, dan struktur harga modal (HPP) PT Alfacom.' },
  { id: 'k2', topic: 'Daftar Pelanggan Eksisting', detail: 'Kunci daftar klien aktif & pipeline berjalan milik Owner sebagai Exclusion List sebelum hari ke-1.' },
  { id: 'k3', topic: 'Sumber & Struktur Modal Rp1 Miliar', detail: 'Putuskan apakah Rp1 M menggunakan Opsi 1 (Investasi Owner), Opsi 2 (Co-Investment), atau Opsi 3 (Revolving Working Capital).' },
  { id: 'k4', topic: 'Basis Perhitungan Bagi Hasil 60:40', detail: 'Sepakati final penggunaan basis Net Contribution Margin (setelah COGS) vs Pendapatan Eligible (PE) untuk hardware & jasa.' },
  { id: 'k5', topic: 'Dukungan Rp15 Jt & Trigger Clawback 40%', detail: 'Tetapkan tanggal pencairan bulanan, definisi gagal objektif (KPI & profitabilitas), serta jadwal cicilan pengembalian max Rp72 Jt.' },
  { id: 'k6', topic: 'PIC Teknis, Finance & Batas Kewenangan', detail: 'Tunjuk Technical Lead & Finance PIC resmi, tetapkan SLA kutipan harga (≤48 jam) & otorisasi belanja (≤Rp5 Jt / Rp5–25 Jt / >Rp25 Jt).' },
  { id: 'k7', topic: 'Target Tahunan & Kurva Pendapatan', detail: 'Sahkan apakah target 12 bulan menggunakan Target Dasar PE (Rp4,80 M) atau Growth Base Case (Rp8,60 M).' },
  { id: 'k8', topic: 'Finalisasi Hukum (PKS & NDA)', detail: 'Review seluruh draf Perjanjian Kerja Sama, klausul Non-Circumvention, dan kepatuhan pajak oleh konsultan hukum independen.' },
];
