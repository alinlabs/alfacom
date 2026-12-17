import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  BUDGET_PRESETS,
  BudgetPresetKey,
  FIX_COST_ITEMS,
  JABODETABEK_REGIONS,
  KICKOFF_CHECKLIST,
  MARKET_RESEARCH_FACTS,
  MARKET_SEGMENTS,
  PLAN_30_60_90,
  RISK_REGISTER,
  SCENARIO_DATA,
  SOLUTION_PACKAGES,
  TARGET_ACHIEVEMENT_LEVELS,
  TOTAL_FIX_COST_ANNUAL_RP,
  TOTAL_FIX_COST_MONTHLY_RP,
} from '../data/proposalData';
import {
  formatJt,
  formatRp,
  SimulationParams,
  SimulationSummary,
} from './financialModel';
import { ALFACOM_ICON_LOGO_PNG_DATA_URI } from '../assets/alfacomLogoPng';

export interface GenerateProposalPdfInput {
  params: SimulationParams;
  simulation: SimulationSummary;
  budgetPreset: BudgetPresetKey;
  checkedKickoffIds: string[];
  signatoryName: string;
  signatoryRole: string;
  periodLabel: string;
}

type DocWithTable = jsPDF & {
  lastAutoTable?: { finalY: number };
};

interface TocEntry {
  code: string;
  title: string;
  page: number;
}

// Harmonized Alfacom Brand Palette (Royal Blue #0167D2 / #043CA1 + Green #22BC16 / #15803D + Red #E60404 / #DC2626)
const COLORS = {
  ink: [15, 23, 42] as [number, number, number],
  navyDark: [4, 60, 161] as [number, number, number],
  navy: [1, 103, 210] as [number, number, number],
  navyLight: [147, 197, 253] as [number, number, number],
  navyTint: [239, 246, 255] as [number, number, number],
  teal: [21, 128, 61] as [number, number, number],
  greenVibrant: [34, 188, 22] as [number, number, number],
  tealLight: [187, 247, 208] as [number, number, number],
  tealTint: [240, 253, 244] as [number, number, number],
  emerald: [21, 128, 61] as [number, number, number],
  amber: [180, 83, 9] as [number, number, number],
  red: [220, 38, 38] as [number, number, number],
  redVibrant: [230, 4, 4] as [number, number, number],
  rose: [220, 38, 38] as [number, number, number],
  slate: [51, 65, 85] as [number, number, number],
  body: [71, 85, 105] as [number, number, number],
  muted: [100, 116, 139] as [number, number, number],
  border: [203, 213, 225] as [number, number, number],
  hairline: [226, 232, 240] as [number, number, number],
  surface: [248, 250, 252] as [number, number, number],
  barMuted: [148, 163, 184] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 15;
const CONTENT_W = PAGE_W - MARGIN * 2;
const SAFE_BOTTOM = PAGE_H - 18;

function getFinalY(doc: DocWithTable, fallback: number): number {
  return doc.lastAutoTable?.finalY ?? fallback;
}

function getCurrentPage(doc: DocWithTable): number {
  return doc.getCurrentPageInfo().pageNumber;
}

// jsPDF Type1 Helvetica only supports WinAnsi (Latin-1); replace math glyphs like >= and <= cleanly.
function pdfSafeText(text: string): string {
  return text
    .replace(/≥\s*/g, '>= ')
    .replace(/≤\s*/g, '<= ')
    .replace(/→/g, '->')
    .replace(/\s+/g, ' ')
    .trim();
}

function ensureSpace(doc: DocWithTable, y: number, requiredHeight: number, topY = 18): number {
  if (y + requiredHeight > SAFE_BOTTOM) {
    doc.addPage();
    return topY;
  }
  return y;
}

function drawPageChrome(doc: DocWithTable, pageNum: number, totalPages: number): void {
  // Page 1 is a dedicated Executive Cover Page with its own bespoke framing.
  if (pageNum === 1) {
    return;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.navy);
  doc.text('PROPOSAL KERJA SAMA', MARGIN, 9);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...COLORS.muted);
  doc.text('PT ALFACOM × HARRY GULTOM · DOKUMEN KOMERSIAL RESMI', PAGE_W - MARGIN, 9, {
    align: 'right',
  });

  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.5);
  doc.line(MARGIN, 11.5, MARGIN + 22, 11.5);
  doc.setDrawColor(...COLORS.greenVibrant);
  doc.setLineWidth(0.5);
  doc.line(MARGIN + 22, 11.5, MARGIN + 31, 11.5);
  doc.setDrawColor(...COLORS.redVibrant);
  doc.setLineWidth(0.5);
  doc.line(MARGIN + 31, 11.5, MARGIN + 36, 11.5);
  doc.setDrawColor(...COLORS.hairline);
  doc.setLineWidth(0.3);
  doc.line(MARGIN + 36, 11.5, PAGE_W - MARGIN, 11.5);

  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, PAGE_H - 13, PAGE_W - MARGIN, PAGE_H - 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.muted);
  doc.text(
    'Dokumen Resmi · PT Alfacom × Harry Gultom · https://alfacom.vercel.app',
    MARGIN,
    PAGE_H - 8
  );
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.navy);
  doc.text(`Halaman ${pageNum} dari ${totalPages}`, PAGE_W - MARGIN, PAGE_H - 8, {
    align: 'right',
  });
}

function drawSectionHeading(doc: DocWithTable, y: number, eyebrow: string, title: string): number {
  y = ensureSpace(doc, y, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.navy);
  doc.text(eyebrow.toUpperCase(), MARGIN, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12.2);
  doc.setTextColor(...COLORS.ink);
  doc.text(title, MARGIN, y + 4.8);

  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.65);
  doc.line(MARGIN, y + 7.0, MARGIN + 18, y + 7.0);
  doc.setDrawColor(...COLORS.greenVibrant);
  doc.setLineWidth(0.65);
  doc.line(MARGIN + 18, y + 7.0, MARGIN + 25, y + 7.0);
  doc.setDrawColor(...COLORS.redVibrant);
  doc.setLineWidth(0.65);
  doc.line(MARGIN + 25, y + 7.0, MARGIN + 29, y + 7.0);
  doc.setDrawColor(...COLORS.hairline);
  doc.setLineWidth(0.3);
  doc.line(MARGIN + 29, y + 7.0, PAGE_W - MARGIN, y + 7.0);

  return y + 10.8;
}

export function buildProposalPdfDocument(input: GenerateProposalPdfInput): DocWithTable {
  const {
    params,
    simulation,
    budgetPreset,
    checkedKickoffIds,
    signatoryName,
    signatoryRole,
    periodLabel,
  } = input;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  }) as DocWithTable;

  doc.setProperties({
    title: 'Proposal Kerja Sama — PT Alfacom × Harry Gultom',
    subject: 'Proposal Kerja Sama Bisnis Strategis B2B 60:40 (Net Margin 5% & Fix Cost Rp20 Jt/bln)',
    author: 'Harry Gultom',
    creator: 'https://alfacom.vercel.app',
  });

  const scenMeta = SCENARIO_DATA[params.scenario];
  const preset = BUDGET_PRESETS[budgetPreset];
  const resolvedSignatory = signatoryName.trim() || 'Bpk. Sandra Mustofa';
  const resolvedRole = signatoryRole.trim() || 'Direktur';

  const monthlyRevJt = simulation.rows[0]?.grossRevenueJt ?? 1000;
  const monthlyMarginJt = simulation.rows[0]?.grossProfitJt ?? 50;
  const monthlyPartnerJt = simulation.rows[0]?.harryShareJt ?? 30;
  const monthlyOwnerJt = simulation.rows[0]?.ownerShareJt ?? 20;

  const tocEntries: TocEntry[] = [];

  // ============================================================================
  // PAGE 1 — COVER HALAMAN DEPAN RESMI (EXECUTIVE COVER PAGE)
  // ============================================================================
  // Top corporate tri-color band (Alfacom Blue 60% · Green 25% · Red 15%) + left spine
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, PAGE_W * 0.6, 5.2, 'F');
  doc.setFillColor(...COLORS.greenVibrant);
  doc.rect(PAGE_W * 0.6, 0, PAGE_W * 0.25, 5.2, 'F');
  doc.setFillColor(...COLORS.redVibrant);
  doc.rect(PAGE_W * 0.85, 0, PAGE_W * 0.15, 5.2, 'F');

  doc.setFillColor(...COLORS.navyDark);
  doc.rect(0, 0, 3.8, PAGE_H, 'F');
  doc.setFillColor(...COLORS.greenVibrant);
  doc.rect(0, 0, 3.8, 60, 'F');
  doc.setFillColor(...COLORS.redVibrant);
  doc.rect(0, 60, 3.8, 22, 'F');

  // Subtle top-right badge surface
  doc.setFillColor(...COLORS.navyTint);
  doc.rect(PAGE_W - 68, 5.2, 68, 22.8, 'F');
  doc.setDrawColor(...COLORS.navyLight);
  doc.setLineWidth(0.35);
  doc.line(PAGE_W - 68, 5.2, PAGE_W - 68, 28);

  // Official Alfacom Icon Logo on Cover Top-Left
  doc.addImage(ALFACOM_ICON_LOGO_PNG_DATA_URI, 'PNG', MARGIN, 12, 16, 11.1);

  let y = 16.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('PT ALFACOM × HARRY GULTOM', MARGIN + 19, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.muted);
  doc.text('DOKUMEN PENAWARAN RESMI · KOMERSIAL & RAHASIA', MARGIN + 19, y + 4.8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('No. Ref: ALFA-HG/PKS-B2B/2027', PAGE_W - MARGIN, y, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.muted);
  doc.text('Jakarta, 17 Desember 2026', PAGE_W - MARGIN, y + 4.8, { align: 'right' });

  doc.setDrawColor(...COLORS.hairline);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 28, PAGE_W - MARGIN, 28);

  // Main Cover Title Block
  y = 48;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.teal);
  doc.text('KEMITRAAN STRATEGIS PENGEMBANGAN PASAR B2B', MARGIN, y);

  y += 12;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(...COLORS.ink);
  doc.text('PROPOSAL', MARGIN, y);

  y += 11.5;
  doc.setTextColor(...COLORS.navyDark);
  doc.text('KERJA SAMA', MARGIN, y);

  y += 6.5;
  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(1.3);
  doc.line(MARGIN, y, MARGIN + 34, y);
  doc.setDrawColor(...COLORS.greenVibrant);
  doc.setLineWidth(1.3);
  doc.line(MARGIN + 34, y, MARGIN + 48, y);
  doc.setDrawColor(...COLORS.redVibrant);
  doc.setLineWidth(1.3);
  doc.line(MARGIN + 48, y, MARGIN + 56, y);

  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.8);
  doc.setTextColor(...COLORS.navy);
  const coverSubLines = doc.splitTextToSize(
    'Pengembangan Pasar Korporasi IT Jabodetabek & Skema Kemitraan Bagi Hasil 60:40 (Acuan Net Margin 5%)',
    CONTENT_W - 18
  );
  doc.text(coverSubLines, MARGIN, y);
  y += coverSubLines.length * 5.8 + 3;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.4);
  doc.setTextColor(...COLORS.body);
  const coverLeadLines = doc.splitTextToSize(
    'Rencana kerja 12 bulan untuk membangun unit pertumbuhan bisnis B2B PT Alfacom yang terukur, transparan, dan berorientasi pada kontrak berulang (Managed IT & AMC) di DKI Jakarta dan Jabodetabek.',
    CONTENT_W - 18
  );
  doc.text(coverLeadLines, MARGIN, y);
  y += coverLeadLines.length * 4.6 + 10;

  // 4-Pillar Cover Highlight Strip
  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.rect(MARGIN, y, CONTENT_W, 30, 'FD');

  doc.setDrawColor(...COLORS.navyDark);
  doc.setLineWidth(0.8);
  doc.line(MARGIN, y, PAGE_W - MARGIN, y);

  const coverPillars = [
    {
      label: 'SKENARIO ACUAN',
      value: formatJt(simulation.totalRevenueJt),
      sub: `${scenMeta.shortName} · ${formatJt(monthlyRevJt)}/bln`,
      color: COLORS.navyDark,
    },
    {
      label: 'TARGET NET MARGIN',
      value: '5,0%',
      sub: `${formatJt(simulation.totalGrossProfitJt)} / 12 bln`,
      color: COLORS.emerald,
    },
    {
      label: 'SKEMA BAGI HASIL',
      value: '60 : 40',
      sub: 'Partner 60% : Owner 40%',
      color: COLORS.navy,
    },
    {
      label: 'PLAFON FIX COST',
      value: 'Rp20 Jt/bln',
      sub: `${formatRp(TOTAL_FIX_COST_ANNUAL_RP)} / thn`,
      color: COLORS.red,
    },
  ];

  const pColW = CONTENT_W / 4;
  coverPillars.forEach((p, idx) => {
    const px = MARGIN + idx * pColW;
    if (idx > 0) {
      doc.setDrawColor(...COLORS.hairline);
      doc.setLineWidth(0.3);
      doc.line(px, y + 4, px, y + 26);
    }
    const padX = px + 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.muted);
    doc.text(p.label, padX, y + 7.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...p.color);
    doc.text(p.value, padX, y + 16.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.body);
    doc.text(p.sub, padX, y + 23.5);
  });

  // Bottom-Anchored Memorandum Para Pihak on Cover Page
  const memoTopY = 186;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.navy);
  doc.text('MEMORANDUM PENGAJUAN & PARA PIHAK', MARGIN, memoTopY);

  autoTable(doc, {
    startY: memoTopY + 3.5,
    margin: { left: MARGIN, right: MARGIN },
    body: [
      ['Kepada Yth. (Pihak Pertama)', `${resolvedSignatory} — ${resolvedRole} PT Alfacom`],
      ['Diajukan Oleh (Pihak Kedua)', 'Harry Gultom — Strategic Business Development Partner'],
      ['Entitas Prinsipal', 'PT Alfacom (Penyedia Produk, Solusi & Layanan Teknis TI)'],
      ['Periode & Wilayah Kerja Sama', `${periodLabel} · DKI Jakarta & Jabodetabek`],
      ['Acuan Skenario & Bagi Hasil', `${scenMeta.label} · Net Margin 5% (60% Partner : 40% Owner)`],
      ['Alokasi Fix Cost Operasional', `${formatRp(TOTAL_FIX_COST_MONTHLY_RP)} / bulan (${formatRp(TOTAL_FIX_COST_ANNUAL_RP)} / tahun)`],
      ['Klasifikasi Dokumen', 'Rahasia & Terbatas — Untuk Pembahasan Direksi PT Alfacom'],
    ],
    theme: 'grid',
    styles: {
      fontSize: 8.3,
      cellPadding: 2.7,
      textColor: COLORS.ink,
      lineColor: COLORS.hairline,
      lineWidth: 0.25,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 60, fillColor: COLORS.navyTint, textColor: COLORS.navyDark },
      1: { fillColor: COLORS.white, textColor: COLORS.ink },
    },
  });

  // Cover Footer Notice
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, PAGE_H - 23, PAGE_W - MARGIN, PAGE_H - 23);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.4);
  doc.setTextColor(...COLORS.muted);
  const coverNote = doc.splitTextToSize(
    'Dokumen ini bersifat rahasia dan ditujukan secara terbatas kepada Direksi PT Alfacom sebagai dasar negosiasi dan persetujuan prinsip sebelum penyusunan Perjanjian Kerja Sama (PKS) resmi.',
    CONTENT_W - 8
  );
  doc.text(coverNote, MARGIN, PAGE_H - 18.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('PT ALFACOM × HARRY GULTOM · https://alfacom.vercel.app', MARGIN, PAGE_H - 9);

  // ============================================================================
  // PAGE 2 — KATA PENGANTAR & DAFTAR ISI
  // ============================================================================
  doc.addPage();
  y = 18;
  tocEntries.push({ code: 'Pengantar', title: 'Kata Pengantar & Daftar Isi Dokumen', page: getCurrentPage(doc) });
  y = drawSectionHeading(doc, y, 'Kata Pengantar', 'Surat Pengantar Kemitraan Strategis');

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.hairline);
  doc.setLineWidth(0.3);
  doc.rect(MARGIN, y, CONTENT_W, 74, 'FD');

  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.8);
  doc.line(MARGIN, y, MARGIN, y + 74);

  let letterY = y + 6.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.navyDark);
  doc.text(`Kepada Yth. ${resolvedSignatory}`, MARGIN + 5, letterY);
  letterY += 4.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...COLORS.slate);
  doc.text(`${resolvedRole} PT Alfacom · Di Jakarta`, MARGIN + 5, letterY);

  letterY += 6.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.body);
  const introLetter1 = doc.splitTextToSize(
    'Dengan hormat, bersama dokumen ini kami mengajukan Proposal Kerja Sama Pengembangan Pasar B2B PT Alfacom untuk periode 12 bulan. Proposal ini disusun sebagai kerangka komersial dan operasional yang menyelaraskan kepentingan PT Alfacom sebagai prinsipal dengan Harry Gultom sebagai mitra pengembang bisnis.',
    CONTENT_W - 16
  );
  doc.text(introLetter1, MARGIN + 5, letterY);
  letterY += introLetter1.length * 4.1 + 3;

  const introLetter2 = doc.splitTextToSize(
    'Prinsip utama kerja sama ini sederhana dan terukur: seluruh proses akuisisi dikelola melalui sistem CRM dan website milik PT Alfacom, biaya tetap dikunci pada Rp20.000.000/bulan, serta bagi hasil 60:40 hanya dihitung atas Net Margin aktual (acuan 5%) yang telah diterima secara kas (Cash Basis). Kami berharap dokumen ini menjadi pijakan awal yang jernih menuju kolaborasi yang sehat, akuntabel, dan saling menguntungkan.',
    CONTENT_W - 16
  );
  doc.text(introLetter2, MARGIN + 5, letterY);
  letterY += introLetter2.length * 4.1 + 4.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.ink);
  doc.text('Hormat kami, Harry Gultom', MARGIN + 5, letterY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.teal);
  doc.text('Strategic Business Development Partner', MARGIN + 5, letterY + 3.8);

  y += 81;
  // Reserve space for Daftar Isi heading and table (populated dynamically after all pages are built)
  const tocStartY = y;
  drawSectionHeading(doc, tocStartY, 'Navigasi Dokumen', 'Daftar Isi Proposal Kerja Sama');

  // ============================================================================
  // PAGE 3 — BAB I · PENDAHULUAN (LATAR BELAKANG, MAKSUD, TUJUAN & RUANG LINGKUP)
  // ============================================================================
  doc.addPage();
  y = 18;
  tocEntries.push({
    code: 'Bab I',
    title: 'Pendahuluan (Latar Belakang, Maksud, Tujuan & Ruang Lingkup)',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(
    doc,
    y,
    'Bab I · Pendahuluan',
    'Latar Belakang, Maksud, Tujuan & Ruang Lingkup Kerja Sama'
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('1.1 Latar Belakang & Peluang Pertumbuhan Pasar B2B', MARGIN, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.body);
  const bgPara1 = doc.splitTextToSize(
    'Pertumbuhan belanja teknologi informasi korporasi di wilayah DKI Jakarta dan Jabodetabek terus meningkat, didorong oleh kebutuhan pembaruan perangkat kerja, penguatan infrastruktur jaringan, keamanan siber (kepatuhan UU PDP), serta efisiensi operasional melalui layanan TI terkelola. Namun demikian, pendekatan penjualan produk secara transaksional kerap terjebak pada persaingan harga tipis tanpa menghasilkan kontrak jangka panjang.',
    CONTENT_W - 8
  );
  doc.text(bgPara1, MARGIN, y);
  y += bgPara1.length * 4.1 + 2.5;

  const bgPara2 = doc.splitTextToSize(
    'PT Alfacom memiliki kapabilitas pengadaan perangkat, solusi teknis, dan eksekusi lapangan yang solid. Untuk mengonversi kekuatan tersebut menjadi pertumbuhan omzet yang konsisten sebesar Rp500 juta hingga Rp1,5 miliar per bulan, dibutuhkan unit pengembangan pasar B2B yang terdedikasi—menjalankan pemetaan akun sasaran (Account-Based Marketing), penawaran solusi terpaket, pengawalan negosiasi, hingga konversi menuju kontrak pemeliharaan berulang (AMC).',
    CONTENT_W - 8
  );
  doc.text(bgPara2, MARGIN, y);
  y += bgPara2.length * 4.1 + 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('1.2 Maksud & Tujuan Kerja Sama', MARGIN, y);
  y += 3.5;

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Pilar Tujuan', 'Sasaran Strategis & Indikator Keberhasilan 12 Bulan']],
    body: [
      [
        '1. Ekspansi Omzet B2B Terukur',
        'Membangun pipeline korporasi & SME Jabodetabek untuk mencapai target Worst Rp6 M, Realistic Rp12 M, atau Optimist Rp18 M dalam 12 bulan.',
      ],
      [
        '2. Proteksi Margin Sehat (>= 5%)',
        'Menghindari perang harga komoditas melalui bundling solusi (perangkat + implementasi + SLA) agar Net Margin terjaga minimal 5% per transaksi.',
      ],
      [
        '3. Disiplin Biaya & Cash Basis',
        'Mengunci Fix Cost operasional pada Rp20.000.000/bulan dan mencairkan bagi hasil 60:40 hanya atas kas pelanggan yang telah diterima sah.',
      ],
      [
        '4. Kepemilikan Aset Digital 100%',
        'Seluruh website, sistem CRM, database 1.200–3.000 akun prospek, materi sales kit, dan kontrak klien tercatat sebagai aset penuh PT Alfacom.',
      ],
      [
        '5. Fondasi Pendapatan Berulang',
        'Mengonversi proyek pengadaan awal menjadi kontrak Managed IT & Annual Maintenance Contract (AMC) guna menjaga arus kas berulang.',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.9, cellPadding: 2.3, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 52, fillColor: COLORS.navyTint, textColor: COLORS.navyDark },
    },
  });

  y = getFinalY(doc, y + 52) + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('1.3 Ruang Lingkup & Prinsip Dasar Tata Kelola', MARGIN, y);
  y += 3.5;

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Aspek Ruang Lingkup', 'Ketentuan Operasional yang Diusulkan']],
    body: [
      [
        'Peran Pihak Pertama (PT Alfacom)',
        'Menyediakan produk/jasa TI, dukungan presales & teknisi lapangan, pengelolaan invoice & pajak, serta pendanaan Fix Cost Rp20 Jt/bln.',
      ],
      [
        'Peran Pihak Kedua (Harry Gultom)',
        'Memimpin strategi pasar B2B, pengelolaan Website & CRM, akuisisi prospek, penyusunan proposal komersial, dan penutupan kontrak (closing).',
      ],
      [
        'Cakupan Wilayah & Tahapan',
        'Tahap 1 (Q1–Q2): Core Hub DKI Jakarta (45%); Tahap 2 (Q2–Q4): Bekasi-Cikarang (22%) & Tangerang (20%); Tahap 3: Bogor (7%) & Depok (6%).',
      ],
      [
        'Perlindungan Klien Eksisting',
        'Pelanggan lama PT Alfacom dikunci dalam Exclusion List pada awal PKS agar tidak terjadi tumpang tindih klaim komisi atau bagi hasil.',
      ],
      [
        'Status Hukum Kemitraan',
        'Kerja sama kemitraan komersial berbasis hasil dan Perjanjian Kerja Sama (PKS); tidak otomatis membentuk hubungan kerja karyawan atau kepemilikan saham.',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 2.2, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 52, fillColor: COLORS.tealTint, textColor: COLORS.teal },
    },
  });

  // ============================================================================
  // PAGE 4 — BAB II · RINGKASAN EKSEKUTIF, KPI & BAGAN TATA KELOLA
  // ============================================================================
  doc.addPage();
  y = 18;
  tocEntries.push({
    code: 'Bab II',
    title: 'Ringkasan Eksekutif, Proyeksi Utama & Tata Kelola Kemitraan',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(doc, y, 'Bab II · Ringkasan Eksekutif', 'Kerangka Komersial, Target 12 Bulan & Bagan Kemitraan');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(...COLORS.body);
  const execPara1 = doc.splitTextToSize(
    'Seluruh proyeksi komersial dalam proposal ini disusun di atas struktur Fix Cost bulanan tetap sebesar Rp20.000.000/bulan (Rp240.000.000/tahun) yang terbagi menjadi Cost Partner (Rp10 Jt), Website + Sistem (Rp5 Jt), dan Entertain & Operational (Rp5 Jt). Dengan menjaga acuan Net Margin sebesar 5% dari nilai penjualan, setiap proyek berkontribusi langsung terhadap margin bersih yang dibagihasilkan sebesar 60% untuk Partner dan 40% untuk Owner.',
    CONTENT_W - 8
  );
  doc.text(execPara1, MARGIN, y);
  y += execPara1.length * 4.1 + 3;

  const execPara2 = doc.splitTextToSize(
    'Tiga jenjang target tahunan disiapkan sebagai tolok ukur kinerja resmi selama 12 bulan: Worst (Rp6 Miliar / Rp500 Jt per bulan), Realistic (Rp12 Miliar / Rp1 M per bulan), dan Optimist (Rp18 Miliar / Rp1,5 M per bulan). Pada level Realistic, proyeksi menghasilkan total Net Margin Rp600 Juta/tahun (Rp360 Jt Partner : Rp240 Jt Owner).',
    CONTENT_W - 8
  );
  doc.text(execPara2, MARGIN, y);
  y += execPara2.length * 4.1 + 6;

  // Institutional Hairline 4-Column Summary Strip with Colored Metrics
  doc.setDrawColor(...COLORS.navyDark);
  doc.setLineWidth(0.5);
  doc.line(MARGIN, y, PAGE_W - MARGIN, y);
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, y + 23, PAGE_W - MARGIN, y + 23);

  const kpis = [
    {
      label: 'TARGET TAHUN (12 BLN)',
      value: formatJt(simulation.totalRevenueJt),
      sub: `Bulan: ${formatJt(monthlyRevJt)} / bln`,
      color: COLORS.navyDark,
    },
    {
      label: 'TARGET NET MARGIN (5%)',
      value: formatJt(simulation.totalGrossProfitJt),
      sub: `Perbulan: ${formatJt(monthlyMarginJt)} / bln`,
      color: COLORS.emerald,
    },
    {
      label: 'BAGI HASIL (60 : 40)',
      value: `${formatJt(monthlyPartnerJt)} : ${formatJt(monthlyOwnerJt)}`,
      sub: `Thn: ${formatJt(simulation.totalHarryShareJt)} : ${formatJt(simulation.totalOwnerShareJt)}`,
      color: COLORS.navy,
    },
    {
      label: 'TOTAL FIX COST (12 BLN)',
      value: formatJt(simulation.totalOpexJt),
      sub: 'Rp20 Jt/bln (10 + 5 + 5)',
      color: COLORS.ink,
    },
  ];

  const colW = CONTENT_W / 4;
  kpis.forEach((k, idx) => {
    const x = MARGIN + idx * colW;
    if (idx > 0) {
      doc.setDrawColor(...COLORS.hairline);
      doc.setLineWidth(0.3);
      doc.line(x, y + 2, x, y + 21);
    }
    const padX = idx === 0 ? x : x + 3.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.muted);
    doc.text(k.label, padX, y + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(idx === 2 ? 9.5 : 12.5);
    doc.setTextColor(...k.color);
    doc.text(k.value, padX, y + 13.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.body);
    doc.text(k.sub, padX, y + 19);
  });

  y += 30;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.navy);
  doc.text('BAGAN TATA KELOLA KEMITRAAN', MARGIN, y);
  y += 3.5;

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.hairline);
  doc.setLineWidth(0.35);
  doc.rect(MARGIN, y, CONTENT_W, 44, 'FD');

  const boxW = 74;
  const leftBoxX = MARGIN + 7;
  const rightBoxX = PAGE_W - MARGIN - 7 - boxW;
  const boxTop = y + 4.5;

  // PT Alfacom Box (Navy Accent)
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.navyLight);
  doc.setLineWidth(0.45);
  doc.rect(leftBoxX, boxTop, boxW, 16, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(...COLORS.navy);
  doc.text('PIHAK PERTAMA · PRINSIPAL', leftBoxX + boxW / 2, boxTop + 4.2, { align: 'center' });
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.ink);
  doc.text('PT ALFACOM', leftBoxX + boxW / 2, boxTop + 9.0, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.navy);
  doc.text('Produk, Teknis & Fix Cost 20 Jt/bln · 40% Margin', leftBoxX + boxW / 2, boxTop + 13.5, {
    align: 'center',
  });

  // Harry Gultom Box (Teal Accent)
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.tealLight);
  doc.setLineWidth(0.45);
  doc.rect(rightBoxX, boxTop, boxW, 16, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(...COLORS.teal);
  doc.text('PIHAK KEDUA · MITRA BISNIS', rightBoxX + boxW / 2, boxTop + 4.2, { align: 'center' });
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.ink);
  doc.text('HARRY GULTOM', rightBoxX + boxW / 2, boxTop + 9.0, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.teal);
  doc.text('Pasar, Website/CRM & Closing · 60% Margin', rightBoxX + boxW / 2, boxTop + 13.5, {
    align: 'center',
  });

  const midX = PAGE_W / 2;
  doc.setDrawColor(...COLORS.muted);
  doc.setLineWidth(0.35);
  doc.line(leftBoxX + boxW, boxTop + 8, rightBoxX, boxTop + 8);
  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.5);
  doc.line(midX, boxTop + 8, midX, boxTop + 21);

  const outW = 158;
  const outX = midX - outW / 2;
  doc.setFillColor(...COLORS.navyTint);
  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.45);
  doc.rect(outX, boxTop + 21, outW, 13.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(...COLORS.navy);
  doc.text('ACUAN KINERJA B2B JABODETABEK (12 BULAN)', midX, boxTop + 25.5, { align: 'center' });
  doc.setFontSize(8.1);
  doc.setTextColor(...COLORS.navyDark);
  doc.text(
    `${scenMeta.label} · Margin 5% (${formatJt(simulation.totalGrossProfitJt)}) · Partner ${formatJt(simulation.totalHarryShareJt)} : Owner ${formatJt(simulation.totalOwnerShareJt)}`,
    midX,
    boxTop + 31,
    { align: 'center' }
  );

  y += 51;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('Keputusan Utama yang Dimohonkan dari Direksi PT Alfacom', MARGIN, y);
  y += 3.5;

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['No.', 'Pokok Keputusan Direksi', 'Rujukan Ketentuan']],
    body: [
      ['1', 'Menyetujui skema bagi hasil 60% Partner : 40% Owner atas Net Margin (acuan 5%) secara Cash Basis.', 'Bab III · Bagian 02 & 11'],
      ['2', 'Menyetujui alokasi Fix Cost operasional Rp20.000.000/bulan selama 12 bulan dengan kontrol laporan bulanan.', 'Bab III · Bagian 01 & 03'],
      ['3', 'Menetapkan jenjang target kinerja 12 bulan (Worst Rp6 M, Realistic Rp12 M, Optimist Rp18 M) & Gate Kuartalan.', 'Bab III · Bagian 02 & 09'],
      ['4', 'Menunjuk PIC Teknis & Finance, mengunci Exclusion List klien eksisting, dan mengesahkan PKS sebelum Hari ke-1.', 'Bab V · Bagian 11 & 12'],
    ],
    theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 2.2, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { halign: 'center', fontStyle: 'bold', cellWidth: 12, textColor: COLORS.navyDark },
      2: { cellWidth: 42, fontStyle: 'bold', textColor: COLORS.navy },
    },
  });

  // ============================================================================
  // PAGE 5 — STRUKTUR FIX COST, TARGET & ACHIEVEMENT, KONTROL KPI & KONSEP
  // (NOTE: Web-only "Simulasi Hitung" calculator is strictly excluded from PDF)
  // ============================================================================
  doc.addPage();
  y = 17;
  tocEntries.push({
    code: '01',
    title: 'Struktur Biaya Tetap (Fix Cost Rp20 Jt/bln · Rp240 Jt/thn)',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(doc, y, '01 · Struktur Biaya Tetap', 'Rincian Fix Cost Operasional (Bulanan & Tahunan)');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Pembagian', 'Perbulan', 'Tahun', 'Porsi', 'Fungsi & Keterangan Operasional']],
    body: [
      ...FIX_COST_ITEMS.map((item) => [
        item.label,
        formatRp(item.monthlyRp),
        formatRp(item.annualRp),
        `${item.sharePct}%`,
        item.note,
      ]),
      [
        'Total Fix Cost',
        formatRp(TOTAL_FIX_COST_MONTHLY_RP),
        formatRp(TOTAL_FIX_COST_ANNUAL_RP),
        '100%',
        'Plafon tetap per bulan selama 12 bulan periode kerja sama.',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 2.2, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 40 },
      1: { halign: 'right', cellWidth: 27, fontStyle: 'bold', textColor: COLORS.navyDark },
      2: { halign: 'right', cellWidth: 29, fontStyle: 'bold', textColor: COLORS.navyDark },
      3: { halign: 'center', cellWidth: 13 },
    },
    didParseCell(data) {
      if (data.section === 'body' && data.row.index === FIX_COST_ITEMS.length) {
        data.cell.styles.fillColor = COLORS.navyTint;
        data.cell.styles.textColor = COLORS.navyDark;
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  y = getFinalY(doc, y + 36) + 7;
  tocEntries.push({
    code: '02',
    title: 'Target & Achievement (Worst, Realistic & Optimist)',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(
    doc,
    y,
    '02 · Target & Achievement',
    'Matriks Pencapaian Omzet 12 Bulan, Net Margin 5% & Bagi Hasil 60:40'
  );

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [[
      'Level',
      'Target/Bln',
      'Bln',
      'Target/Thn',
      'Net Margin 5%',
      'Margin/Bln',
      'Partner (60%)',
      'Owner (40%)',
    ]],
    body: TARGET_ACHIEVEMENT_LEVELS.map((row) => [
      row.level,
      formatRp(row.targetMonthlyRp),
      String(row.months),
      formatRp(row.targetAnnualRp),
      formatRp(row.targetNetMarginAnnualRp),
      formatRp(row.netMarginMonthlyRp),
      formatRp(row.partnerMonthlyRp),
      formatRp(row.ownerMonthlyRp),
    ]),
    theme: 'grid',
    styles: {
      fontSize: 6.9,
      cellPadding: 1.7,
      textColor: COLORS.ink,
      lineColor: COLORS.hairline,
      halign: 'right',
    },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold', halign: 'right', fontSize: 6.8 },
    columnStyles: {
      0: { halign: 'left', fontStyle: 'bold', cellWidth: 16, textColor: COLORS.navyDark },
      2: { halign: 'center', cellWidth: 8 },
      4: { textColor: COLORS.emerald, fontStyle: 'bold' },
      6: { textColor: COLORS.navy, fontStyle: 'bold' },
      7: { textColor: COLORS.teal, fontStyle: 'bold' },
    },
    didParseCell(data) {
      if (data.section === 'body' && data.row.index === 1) {
        data.cell.styles.fillColor = COLORS.navyTint;
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  y = getFinalY(doc, y + 28) + 7;
  tocEntries.push({
    code: '03',
    title: 'Akuntabilitas Biaya Tetap & Kontrol KPI',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(doc, y, '03 · Akuntabilitas Biaya Tetap', `${preset.label}`);

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Pos Fix Cost', 'Alokasi Tahunan', 'Periode & Nominal', 'KPI & Kontrol']],
    body: preset.items.map((item) => [
      item.category,
      formatRp(item.amount),
      item.timeline,
      item.kpi,
    ]),
    theme: 'grid',
    styles: { fontSize: 7.6, cellPadding: 2.1, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 46 },
      1: { halign: 'right', fontStyle: 'bold', cellWidth: 32, textColor: COLORS.navyDark },
      2: { halign: 'center', cellWidth: 36 },
    },
  });

  y = getFinalY(doc, y + 28) + 7;
  tocEntries.push({
    code: '04',
    title: 'Konsep Kemitraan vs Model Sales Konvensional',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(
    doc,
    y,
    '04 · Konsep Kemitraan',
    'Perbedaan Struktural dengan Model Sales Konvensional'
  );

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Dimensi Evaluasi', 'Model Sales Konvensional', 'Kemitraan Strategis (PT Alfacom × Harry Gultom)']],
    body: [
      [
        'Fokus Komersial',
        'Penjualan transaksional jangka pendek tanpa retensi terstruktur.',
        'Pipeline ABM terukur menuju target Rp500 Jt–Rp1,5 M/bln dan kontrak recurring (AMC).',
      ],
      [
        'Struktur Biaya & Margin',
        'Beban gaji tetap tanpa tolok ukur batas net margin minimum.',
        'Fix Cost terkunci Rp20 Jt/bln (Rp240 Jt/thn) + pembagian Net Margin 5% sebesar 60:40.',
      ],
      [
        'Kepemilikan Aset & CRM',
        'Kontak pelanggan & riwayat negosiasi tersimpan secara pribadi.',
        'Website, sistem CRM, database prospek & kontrak klien 100% aset PT Alfacom.',
      ],
      [
        'Evaluasi & Tata Kelola',
        'Tanpa mekanisme gate review atau pelaporan biaya transparan.',
        'Gate Review kuartalan (M3, M6, M9, M12) serta rekonsiliasi Cash Basis bulanan.',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.7, cellPadding: 2.1, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 38, fillColor: COLORS.navyTint, textColor: COLORS.navyDark } },
  });

  // ============================================================================
  // PAGE 6 — RISET PASAR, EKSPANSI WILAYAH & 5 PAKET SOLUSI
  // ============================================================================
  doc.addPage();
  y = 17;
  tocEntries.push({
    code: '05 – 07',
    title: 'Riset Pasar, Ekspansi Jabodetabek, Paket Solusi & Segmen B2B',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(doc, y, '05 · Riset Pasar & Peluang', 'Data Ekonomi TIK Indonesia & Jabodetabek');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Indikator Utama', 'Temuan Kunci', 'Sumber']],
    body: MARKET_RESEARCH_FACTS.map((f) => [f.metric, `${f.title}: ${f.detail}`, f.source]),
    theme: 'grid',
    styles: { fontSize: 7.2, cellPadding: 1.75, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 28, textColor: COLORS.navy },
      2: { cellWidth: 36, textColor: COLORS.muted },
    },
  });

  y = getFinalY(doc, y + 48) + 6;
  y = drawSectionHeading(doc, y, '06 · Ekspansi Wilayah', 'Distribusi Penetrasi Pasar Jabodetabek');

  JABODETABEK_REGIONS.forEach((reg, idx) => {
    const estJt = Math.round((simulation.totalRevenueJt * reg.sharePct) / 100);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.ink);
    doc.text(`${reg.name}`, MARGIN, y + 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.navy);
    doc.text(`${reg.sharePct}% (${formatJt(estJt)}) · ${reg.phase}`, PAGE_W - MARGIN, y + 3, {
      align: 'right',
    });

    doc.setFillColor(...COLORS.surface);
    doc.setDrawColor(...COLORS.hairline);
    doc.rect(MARGIN, y + 4.3, CONTENT_W, 2.6, 'FD');

    const barColor = idx === 0 ? COLORS.navy : idx <= 2 ? COLORS.greenVibrant : COLORS.red;
    doc.setFillColor(...barColor);
    doc.rect(MARGIN, y + 4.3, (CONTENT_W * reg.sharePct) / 100, 2.6, 'F');

    y += 8.6;
  });

  y += 3;
  y = drawSectionHeading(doc, y, '07 · Paket Solusi & Segmen', 'Tangga Penawaran Komersial & Target Segmen Prioritas');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Paket', 'Peran & Target Segmen', 'Nilai Kontrak', 'Acuan Margin']],
    body: SOLUTION_PACKAGES.map((p) => [
      pdfSafeText(`Paket ${p.code}: ${p.name}`),
      pdfSafeText(`${p.role} (${p.target})`),
      pdfSafeText(p.dealRange),
      pdfSafeText(p.marginRange),
    ]),
    theme: 'grid',
    styles: { fontSize: 7.1, cellPadding: 1.75, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 58, textColor: COLORS.navyDark },
      2: { cellWidth: 34, fontStyle: 'bold' },
      3: { cellWidth: 28, fontStyle: 'bold', textColor: COLORS.emerald },
    },
  });

  y = getFinalY(doc, y + 42) + 4.5;
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Segmen Prioritas B2B', 'Rentang Deal', 'Siklus', 'Pengambil Keputusan', 'Solusi Utama']],
    body: MARKET_SEGMENTS.slice(0, 6).map((s) => [
      `${s.id}. ${s.name}`,
      s.contractRange,
      s.cycle,
      s.decisionMaker,
      s.solution,
    ]),
    theme: 'grid',
    styles: { fontSize: 7.1, cellPadding: 1.65, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
  });

  // ============================================================================
  // PAGE 7 — PROYEKSI KEUANGAN 12 BULAN, GRAFIK VEKTOR & RENCANA 90 HARI PERTAMA
  // ============================================================================
  doc.addPage();
  y = 17;
  tocEntries.push({
    code: '08 – 09',
    title: 'Proyeksi Keuangan 12 Bulan & Peta Jalan 90 Hari Pertama',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(
    doc,
    y,
    '08 · Proyeksi Keuangan 12 Bulan',
    `Rincian Bulanan (${scenMeta.shortName} · Target ${formatJt(simulation.totalRevenueJt)} · Net Margin 5%)`
  );

  const chartX = MARGIN + 13;
  const chartW = CONTENT_W - 15;
  const chartY = y + 4;
  const chartH = 40;
  const maxVal = Math.max(60, ...simulation.rows.map((r) => Math.max(r.grossProfitJt, r.opexAndSupportJt))) * 1.15;

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.hairline);
  doc.rect(MARGIN, y, CONTENT_W, chartH + 14.5, 'FD');

  [0, 0.25, 0.5, 0.75, 1].forEach((ratio) => {
    const gy = chartY + chartH * (1 - ratio);
    doc.setDrawColor(...COLORS.hairline);
    doc.setLineWidth(0.25);
    doc.line(chartX, gy, chartX + chartW, gy);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLORS.muted);
    doc.text(`${Math.round(maxVal * ratio)} Jt`, chartX - 2, gy + 1.5, { align: 'right' });
  });

  const groupW = chartW / 12;
  simulation.rows.forEach((row, idx) => {
    const gx = chartX + idx * groupW;
    const marginH = (row.grossProfitJt / maxVal) * chartH;
    const partnerH = (row.harryShareJt / maxVal) * chartH;
    const ownerH = (row.ownerShareJt / maxVal) * chartH;
    const fixH = (row.opexAndSupportJt / maxVal) * chartH;

    // Stacked Net Margin bar (Partner Alfacom Blue + Owner Alfacom Green)
    doc.setFillColor(...COLORS.navy);
    doc.rect(gx + 2, chartY + chartH - partnerH, 4.2, Math.max(0.4, partnerH), 'F');
    doc.setFillColor(...COLORS.greenVibrant);
    doc.rect(gx + 2, chartY + chartH - marginH, 4.2, Math.max(0.4, ownerH), 'F');

    // Fix Cost bar (Slate)
    doc.setFillColor(...COLORS.barMuted);
    doc.rect(gx + 6.8, chartY + chartH - fixH, 4.0, Math.max(0.4, fixH), 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.slate);
    doc.text(`M${row.monthIndex}`, gx + groupW / 2, chartY + chartH + 4.2, { align: 'center' });
  });

  const legY = chartY + chartH + 9.5;
  doc.setFillColor(...COLORS.navy);
  doc.rect(chartX, legY - 2.3, 3, 2.4, 'F');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.ink);
  doc.text('Partner 60% (Net Margin)', chartX + 4.5, legY);

  doc.setFillColor(...COLORS.greenVibrant);
  doc.rect(chartX + 42, legY - 2.3, 3, 2.4, 'F');
  doc.text('Owner 40% (Net Margin)', chartX + 46.5, legY);

  doc.setFillColor(...COLORS.barMuted);
  doc.rect(chartX + 84, legY - 2.3, 3, 2.4, 'F');
  doc.text('Fix Cost (Rp20 Jt/bln)', chartX + 88.5, legY);

  y += chartH + 19;

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [[
      'Bulan',
      'Target Omzet',
      'Net Margin 5%',
      'Partner 60%',
      'Owner 40%',
      'Fix Cost',
      'Cum. Omzet',
      'Cum. Margin',
      'Cum. Fix Cost',
    ]],
    body: [
      ...simulation.rows.map((r) => [
        r.monthLabel,
        formatJt(r.grossRevenueJt, false),
        formatJt(r.grossProfitJt, false),
        formatJt(r.harryShareJt, false),
        formatJt(r.ownerShareJt, false),
        formatJt(r.opexAndSupportJt, false),
        formatJt(r.cumRevenueJt),
        formatJt(r.cumGrossProfitJt),
        formatJt(r.cumOpexJt),
      ]),
      [
        'TOTAL 12 BLN',
        formatJt(simulation.totalRevenueJt),
        formatJt(simulation.totalGrossProfitJt),
        formatJt(simulation.totalHarryShareJt),
        formatJt(simulation.totalOwnerShareJt),
        formatJt(simulation.totalOpexJt),
        formatJt(simulation.totalRevenueJt),
        formatJt(simulation.totalGrossProfitJt),
        formatJt(simulation.totalOpexJt),
      ],
    ],
    theme: 'grid',
    styles: {
      fontSize: 6.7,
      cellPadding: 1.6,
      textColor: COLORS.ink,
      lineColor: COLORS.hairline,
      halign: 'right',
    },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold', halign: 'right', fontSize: 6.6 },
    columnStyles: {
      0: { halign: 'left', fontStyle: 'bold' },
      2: { textColor: COLORS.emerald, fontStyle: 'bold' },
      3: { textColor: COLORS.navy, fontStyle: 'bold' },
      4: { textColor: COLORS.teal, fontStyle: 'bold' },
    },
    didParseCell(data) {
      if (data.section === 'body' && data.row.index === simulation.rows.length) {
        data.cell.styles.fillColor = COLORS.navyTint;
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  y = getFinalY(doc, y + 66) + 8;
  y = drawSectionHeading(doc, y, '09 · Peta Jalan 90 Hari Pertama', 'Tahapan Eksekusi Q1 Menuju Gate Review 1');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Fase', 'Fokus Utama', 'Aktivitas Inti', 'Deliverable']],
    body: PLAN_30_60_90.map((p) => [
      pdfSafeText(p.phase),
      pdfSafeText(p.title),
      pdfSafeText(p.activities.join(' ')),
      pdfSafeText(p.deliverables.join(' · ')),
    ]),
    theme: 'grid',
    styles: { fontSize: 7.1, cellPadding: 1.8, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 27, textColor: COLORS.navy },
      1: { fontStyle: 'bold', cellWidth: 34 },
    },
  });

  // ============================================================================
  // PAGE 8 — RISIKO UTAMA, TERM SHEET & LEMBAR PERSETUJUAN PRINSIP
  // ============================================================================
  doc.addPage();
  y = 17;
  tocEntries.push({
    code: '10 – 11',
    title: 'Matriks Mitigasi Risiko Utama & Pokok Perjanjian (Term Sheet)',
    page: getCurrentPage(doc),
  });
  y = drawSectionHeading(doc, y, '10 · Matriks Mitigasi Risiko Utama', 'Proteksi Finansial & Operasional Kemitraan');

  const topRisks = RISK_REGISTER.slice(0, 10);
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Risiko Kunci', 'Skor', 'Protokol Mitigasi']],
    body: topRisks.map((r) => [
      pdfSafeText(`${r.code}. ${r.title}`),
      `${r.prob * r.impact}/25`,
      pdfSafeText(r.mitigation),
    ]),
    theme: 'grid',
    styles: { fontSize: 7.2, cellPadding: 1.9, textColor: COLORS.ink, lineColor: COLORS.hairline },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 52 },
      1: { halign: 'center', fontStyle: 'bold', cellWidth: 16 },
    },
    didParseCell(data) {
      if (data.section === 'body' && data.column.index === 1) {
        const r = topRisks[data.row.index];
        const score = r ? r.prob * r.impact : 0;
        if (score >= 16) data.cell.styles.textColor = COLORS.rose;
        else if (score >= 12) data.cell.styles.textColor = COLORS.amber;
        else data.cell.styles.textColor = COLORS.navy;
      }
    },
  });

  y = getFinalY(doc, y + 65) + 8;
  y = drawSectionHeading(
    doc,
    y,
    '11 · Pokok Perjanjian (Term Sheet)',
    `Status Kesiapan Kick-Off: ${checkedKickoffIds.length}/${KICKOFF_CHECKLIST.length} Item Terverifikasi`
  );

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    body: [
      [
        'Para Pihak & Durasi',
        `PT Alfacom (${resolvedRole}: ${resolvedSignatory}) & Harry Gultom · ${periodLabel}.`,
      ],
      [
        'Bagi Hasil 60 : 40',
        '60% Partner (Harry Gultom) : 40% Owner (PT Alfacom) dari Net Margin 5%, dibayar secara Cash Basis.',
      ],
      [
        'Fix Cost Operasional',
        'Rp20.000.000/bulan (Rp240.000.000/tahun): Cost Partner Rp10 Jt, Website + Sistem Rp5 Jt, Entertain & Operational Rp5 Jt.',
      ],
      [
        'Target & Achievement',
        'Worst Rp6 M (Rp500 Jt/bln), Realistic Rp12 M (Rp1 M/bln), dan Optimist Rp18 M (Rp1,5 M/bln) dengan acuan Net Margin 5%.',
      ],
      [
        'Aset & Non-Circumvention',
        'Website, sistem CRM, dan database klien 100% milik PT Alfacom; klien eksisting dikunci dalam Exclusion List (sunset 12–24 bln).',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.4, cellPadding: 2.1, textColor: COLORS.ink, lineColor: COLORS.hairline },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 42, fillColor: COLORS.navyTint, textColor: COLORS.navyDark },
    },
  });

  y = getFinalY(doc, y + 36) + 8;
  y = ensureSpace(doc, y, 48, 22);
  tocEntries.push({
    code: '12',
    title: 'Lembar Persetujuan Prinsip & Tanda Tangan Para Pihak',
    page: getCurrentPage(doc),
  });

  // ============================================================================
  // FORMAL SIGNATURE BLOCK
  // ============================================================================
  doc.setDrawColor(...COLORS.navy);
  doc.setLineWidth(0.75);
  doc.line(MARGIN, y, MARGIN + CONTENT_W * 0.6, y);
  doc.setDrawColor(...COLORS.greenVibrant);
  doc.setLineWidth(0.75);
  doc.line(MARGIN + CONTENT_W * 0.6, y, MARGIN + CONTENT_W * 0.85, y);
  doc.setDrawColor(...COLORS.redVibrant);
  doc.setLineWidth(0.75);
  doc.line(MARGIN + CONTENT_W * 0.85, y, PAGE_W - MARGIN, y);

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.hairline);
  doc.setLineWidth(0.3);
  doc.rect(MARGIN, y + 0.6, CONTENT_W, 44, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.navy);
  doc.text('12 · LEMBAR PERSETUJUAN PRINSIP', MARGIN + 5, y + 6);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.slate);
  doc.text(
    '“Harry Gultom hanya bertumbuh apabila PT Alfacom bertumbuh secara sehat dan menguntungkan.”',
    MARGIN + 5,
    y + 11.5
  );

  const sigColW = (CONTENT_W - 24) / 2;
  const sigLeftX = MARGIN + 6;
  const sigRightX = PAGE_W - MARGIN - 6 - sigColW;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.navyDark);
  doc.text('PIHAK PERTAMA · PT ALFACOM', sigLeftX, y + 18.5);
  doc.setTextColor(...COLORS.teal);
  doc.text('PIHAK KEDUA · MITRA BISNIS', sigRightX, y + 18.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.muted);
  doc.text('Jakarta, ____ ________________ 2027', sigLeftX, y + 22);
  doc.text('Jakarta, ____ ________________ 2027', sigRightX, y + 22);

  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.line(sigLeftX, y + 34.5, sigLeftX + sigColW, y + 34.5);
  doc.line(sigRightX, y + 34.5, sigRightX + sigColW, y + 34.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.ink);
  doc.text(resolvedSignatory, sigLeftX, y + 38.8);
  doc.text('Harry Gultom', sigRightX, y + 38.8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.body);
  doc.text(`${resolvedRole} PT Alfacom · Jakarta`, sigLeftX, y + 42.5);
  doc.setTextColor(...COLORS.navy);
  doc.text('Strategic Business Development Partner', sigRightX, y + 42.5);

  // ============================================================================
  // POPULATE DYNAMIC TABLE OF CONTENTS ON PAGE 2
  // ============================================================================
  doc.setPage(2);
  autoTable(doc, {
    startY: tocStartY + 11.5,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Bagian', 'Uraian Materi Proposal', 'Halaman']],
    body: [
      ['Sampul', 'Halaman Depan Resmi & Memorandum Para Pihak', 'Hal. 1'],
      ...tocEntries.map((entry) => [
        entry.code,
        entry.title,
        `Hal. ${entry.page}`,
      ]),
    ],
    theme: 'grid',
    styles: {
      fontSize: 8.1,
      cellPadding: 2.5,
      textColor: COLORS.ink,
      lineColor: COLORS.hairline,
    },
    headStyles: { fillColor: COLORS.navyDark, textColor: COLORS.white, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 26, fillColor: COLORS.navyTint, textColor: COLORS.navyDark },
      2: { halign: 'right', fontStyle: 'bold', cellWidth: 22, textColor: COLORS.navy },
    },
  });

  const tocEndY = getFinalY(doc, tocStartY + 120) + 8;
  doc.setFillColor(...COLORS.tealTint);
  doc.setDrawColor(...COLORS.tealLight);
  doc.setLineWidth(0.35);
  doc.rect(MARGIN, tocEndY, CONTENT_W, 18, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.teal);
  doc.text('CATATAN RINGKAS PEMBACAAN DOKUMEN', MARGIN + 4, tocEndY + 5.8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(...COLORS.slate);
  doc.text(
    'Dokumen ini menyajikan alur lengkap dari kerangka pemikiran (Bab I–II), struktur biaya & target (01–04), riset & strategi pasar (05–07), proyeksi keuangan & roadmap 90 hari (08–09), hingga mitigasi risiko, term sheet, dan persetujuan prinsip (10–12).',
    MARGIN + 4,
    tocEndY + 10.5,
    { maxWidth: CONTENT_W - 14 }
  );

  // ============================================================================
  // RENDER RUNNING CHROME ON PAGES 2..N
  // ============================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    drawPageChrome(doc, p, totalPages);
  }

  return doc;
}

export function generateAndDownloadProposalPdf(input: GenerateProposalPdfInput): string {
  const doc = buildProposalPdfDocument(input);
  const fileName = 'Proposal_Kerja_Sama_PT_Alfacom_Harry_Gultom.pdf';
  doc.save(fileName);
  return fileName;
}
