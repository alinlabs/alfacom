import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  BUDGET_PRESETS,
  BudgetPresetKey,
  JABODETABEK_REGIONS,
  KICKOFF_CHECKLIST,
  MARKET_RESEARCH_FACTS,
  MARKET_SEGMENTS,
  PLAN_30_60_90,
  RISK_REGISTER,
  SCENARIO_DATA,
  SOLUTION_PACKAGES,
} from '../data/proposalData';
import {
  formatJt,
  formatRp,
  SimulationParams,
  SimulationSummary,
} from './financialModel';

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

const COLORS = {
  ink: [15, 23, 42] as [number, number, number],
  slate: [71, 85, 105] as [number, number, number],
  muted: [100, 116, 139] as [number, number, number],
  border: [226, 232, 240] as [number, number, number],
  surface: [248, 250, 252] as [number, number, number],
  blue: [37, 99, 235] as [number, number, number],
  blueDark: [29, 78, 216] as [number, number, number],
  sky: [2, 132, 199] as [number, number, number],
  emerald: [4, 120, 87] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
};

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 14;
const CONTENT_W = PAGE_W - MARGIN * 2;

function getFinalY(doc: DocWithTable, fallback: number): number {
  return doc.lastAutoTable?.finalY ?? fallback;
}

function drawPageChrome(doc: DocWithTable, pageNum: number, totalPages: number) {
  // Subtle top hairline on content pages (pages 2+)
  if (pageNum > 1) {
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, 11, PAGE_W - MARGIN, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    doc.text('PROPOSAL KERJA SAMA', MARGIN, 8.5);
    doc.setFont('helvetica', 'normal');
    doc.text('PT ALFACOM × HARRY GULTOM', PAGE_W - MARGIN, 8.5, { align: 'right' });
  }

  // Footer
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, PAGE_H - 13, PAGE_W - MARGIN, PAGE_H - 13);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.muted);
  doc.text(
    'Proposal Kerja Sama · PT Alfacom × Harry Gultom · alfacom.vercel.app',
    MARGIN,
    PAGE_H - 8
  );
  doc.text(
    `Halaman ${pageNum} dari ${totalPages}`,
    PAGE_W - MARGIN,
    PAGE_H - 8,
    { align: 'right' }
  );
}

function drawSectionHeading(doc: DocWithTable, y: number, eyebrow: string, title: string): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.blueDark);
  doc.text(eyebrow.toUpperCase(), MARGIN, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(...COLORS.ink);
  doc.text(title, MARGIN, y + 5.5);

  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.line(MARGIN, y + 8, PAGE_W - MARGIN, y + 8);

  return y + 12.5;
}

export function generateAndDownloadProposalPdf(input: GenerateProposalPdfInput): string {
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
    subject: 'Proposal Kerja Sama Bisnis Strategis B2B 60:40',
    author: 'Harry Gultom',
    creator: 'https://alfacom.vercel.app',
  });

  const scenMeta = SCENARIO_DATA[params.scenario];
  const preset = BUDGET_PRESETS[budgetPreset];
  const resolvedSignatory = signatoryName.trim() || 'Bpk. Sandra Mustofa';
  const resolvedRole = signatoryRole.trim() || 'Direktur';
  const basisLabel =
    params.sharingBasis === 'contribution_margin'
      ? 'Margin Kontribusi (GP)'
      : 'Pendapatan Eligible (PE)';

  // ============================================================================
  // PAGE 1 — COVER EDITORIAL, ARSITEKTUR KEMITRAAN & RINGKASAN EKSEKUTIF
  // ============================================================================
  doc.setFillColor(...COLORS.blue);
  doc.rect(0, 0, PAGE_W, 3.5, 'F');

  let y = 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.blueDark);
  doc.text('DOKUMEN RESMI PENAWARAN KEMITRAAN B2B', MARGIN, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.muted);
  doc.text(periodLabel, PAGE_W - MARGIN, y, { align: 'right' });

  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(...COLORS.ink);
  doc.text('Proposal Kerja Sama', MARGIN, y);

  y += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.muted);
  doc.text('PT ALFACOM × HARRY GULTOM', MARGIN, y);

  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.ink);
  doc.text('Mesin Pertumbuhan B2B PT Alfacom — Kemitraan Hasil 60:40', MARGIN, y);

  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.slate);
  const introLines = doc.splitTextToSize(
    'Program 12 bulan untuk membangun unit akuisisi pasar korporasi IT di Jakarta dan Jabodetabek. ' +
      'Skema menyelaraskan kontribusi aset, pengiriman & modal PT Alfacom (40% bagi hasil) dengan kepemimpinan pasar, ' +
      'ABM pipeline, dan penutupan kontrak oleh Harry Gultom (60% bagi hasil) beserta garansi pengembalian 40% (maks. Rp72 Jt).',
    CONTENT_W
  );
  doc.text(introLines, MARGIN, y);
  y += introLines.length * 4.4 + 4;

  // Recipient & Parties Strip
  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.35);
  doc.roundedRect(MARGIN, y, CONTENT_W, 18, 2, 2, 'FD');

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.muted);
  doc.text('KEPADA (PIHAK PERTAMA)', MARGIN + 4, y + 5.5);
  doc.text('DIAJUKAN OLEH (PIHAK KEDUA)', MARGIN + CONTENT_W * 0.42, y + 5.5);
  doc.text('SKENARIO AKTIF', MARGIN + CONTENT_W * 0.76, y + 5.5);

  doc.setFontSize(9);
  doc.setTextColor(...COLORS.ink);
  doc.text(`${resolvedSignatory}`, MARGIN + 4, y + 10.5);
  doc.text('Harry Gultom', MARGIN + CONTENT_W * 0.42, y + 10.5);
  doc.text(scenMeta.label, MARGIN + CONTENT_W * 0.76, y + 10.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.slate);
  doc.text(`${resolvedRole} PT Alfacom`, MARGIN + 4, y + 14.8);
  doc.text('Growth Partner B2B', MARGIN + CONTENT_W * 0.42, y + 14.8);
  doc.text(basisLabel, MARGIN + CONTENT_W * 0.76, y + 14.8);

  y += 24;

  // 4-Column KPI Cards
  const kpiW = (CONTENT_W - 9) / 4;
  const kpis = [
    {
      label: 'PROYEKSI REVENUE (12 BLN)',
      value: formatJt(simulation.totalRevenueJt),
      sub: `${simulation.totalDeals} Transaksi · ADS ${formatJt(simulation.avgDealSizeJt)}`,
      accent: COLORS.blueDark,
    },
    {
      label: params.sharingBasis === 'contribution_margin' ? 'MARGIN KONTRIBUSI (GP)' : 'PENDAPATAN ELIGIBLE',
      value: formatJt(
        params.sharingBasis === 'contribution_margin'
          ? simulation.totalGrossProfitJt
          : simulation.totalEligibleRevenueJt
      ),
      sub: `Gross Margin: ${params.grossMarginPct}%`,
      accent: COLORS.ink,
    },
    {
      label: 'BAGI HASIL 60 : 40',
      value: `${formatJt(simulation.totalHarryShareJt)} : ${formatJt(simulation.totalOwnerShareJt)}`,
      sub: 'Harry (60%) : Owner (40%)',
      accent: COLORS.blueDark,
    },
    {
      label: 'KONTRIBUSI BERSIH & ROI',
      value: `${simulation.totalNetUnitContributionJt >= 0 ? '+' : ''}${formatJt(simulation.totalNetUnitContributionJt)}`,
      sub: `ROI ${simulation.roiPct}% · BEP Bln ke-${simulation.breakEvenMonth ?? '-'}`,
      accent: simulation.totalNetUnitContributionJt >= 0 ? COLORS.emerald : COLORS.ink,
    },
  ];

  kpis.forEach((k, idx) => {
    const x = MARGIN + idx * (kpiW + 3);
    doc.setFillColor(...COLORS.surface);
    doc.setDrawColor(...COLORS.border);
    doc.roundedRect(x, y, kpiW, 23, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.muted);
    doc.text(k.label, x + 3, y + 5.5);

    doc.setFontSize(idx === 2 ? 9.5 : 12.5);
    doc.setTextColor(...k.accent);
    doc.text(k.value, x + 3, y + 13.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.slate);
    doc.text(k.sub, x + 3, y + 19.5);
  });

  y += 30;

  // Vector Partnership Architecture Diagram
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.blueDark);
  doc.text('ARSITEKTUR KEMITRAAN STRATEGIS', MARGIN, y);
  y += 3;

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(MARGIN, y, CONTENT_W, 46, 2, 2, 'FD');

  const boxW = 74;
  const leftBoxX = MARGIN + 8;
  const rightBoxX = PAGE_W - MARGIN - 8 - boxW;
  const boxTop = y + 5;

  // PT Alfacom Box
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(leftBoxX, boxTop, boxW, 17, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.blue);
  doc.text('PRINSIPAL OPERASIONAL', leftBoxX + boxW / 2, boxTop + 4.5, { align: 'center' });
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.ink);
  doc.text('PT ALFACOM', leftBoxX + boxW / 2, boxTop + 9.5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.slate);
  doc.text('Produk, Teknis, Delivery & Modal · 40% Share', leftBoxX + boxW / 2, boxTop + 14.2, { align: 'center' });

  // Harry Gultom Box
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(rightBoxX, boxTop, boxW, 17, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.sky);
  doc.text('GROWTH PARTNER', rightBoxX + boxW / 2, boxTop + 4.5, { align: 'center' });
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.ink);
  doc.text('HARRY GULTOM', rightBoxX + boxW / 2, boxTop + 9.5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(...COLORS.slate);
  doc.text('Pasar, ABM, Pipeline & Closing · 60% Share', rightBoxX + boxW / 2, boxTop + 14.2, { align: 'center' });

  // Connectors
  const midX = PAGE_W / 2;
  doc.setDrawColor(...COLORS.muted);
  doc.setLineWidth(0.4);
  doc.line(leftBoxX + boxW, boxTop + 8.5, rightBoxX, boxTop + 8.5);
  doc.setDrawColor(...COLORS.blue);
  doc.setLineWidth(0.6);
  doc.line(midX, boxTop + 8.5, midX, boxTop + 23);

  // Joint Output Box
  const outW = 128;
  const outX = midX - outW / 2;
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.blue);
  doc.setLineWidth(0.45);
  doc.roundedRect(outX, boxTop + 23, outW, 14, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.blue);
  doc.text('UNIT PERTUMBUHAN B2B JABODETABEK', midX, boxTop + 27.5, { align: 'center' });
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.ink);
  doc.text(
    `${scenMeta.label} · ${simulation.totalDeals} Kontrak · ${scenMeta.recurringClientsTarget} Klien Recurring · BEP Bulan ke-${simulation.breakEvenMonth ?? '-'}`,
    midX,
    boxTop + 33.2,
    { align: 'center' }
  );

  y += 53;

  // Comparison Table: Conventional vs Partnership
  y = drawSectionHeading(doc, y, '01 · Konsep Kemitraan', 'Perbedaan Mendasar dengan Model Sales Konvensional');
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Dimensi', 'Sales Konvensional', 'Kemitraan Strategis (Usulan)']],
    body: [
      [
        'Fokus Komersial',
        'Jual barang transaksional tanpa retensi jangka panjang.',
        'Pipeline ABM terukur, bundling solusi & kontrak recurring (AMC).',
      ],
      [
        'Proteksi Owner',
        'Gaji tetap hangus penuh bila target penjualan tidak tercapai.',
        `Dukungan Rp${params.monthlySupportJt} Jt/bln dengan proteksi pengembalian 40% (maks. Rp${Math.round(params.monthlySupportJt * 12 * 0.4)} Jt).`,
      ],
      [
        'Kepemilikan Aset',
        'Kontak klien & riwayat penawaran tersimpan di catatan pribadi.',
        'Database CRM, daftar kontrak & 100% hak aset klien milik PT Alfacom.',
      ],
      [
        'Alokasi Modal Rp1 M',
        'Belanja ad-hoc tanpa gate review atau kontrol margin.',
        'Pencairan bertahap 4 Tranche berbasis KPI & Dual-Approval.',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 8.2, cellPadding: 2.8, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 36 } },
  });

  // ============================================================================
  // PAGE 2 — RISET PASAR, EKSPANSI WILAYAH & 5 PAKET SOLUSI
  // ============================================================================
  doc.addPage();
  y = 18;
  y = drawSectionHeading(doc, y, '02 · Riset Pasar & Peluang', 'Data Ekonomi TIK Indonesia & Wilayah Jabodetabek');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Indikator Utama', 'Temuan Kunci', 'Sumber']],
    body: MARKET_RESEARCH_FACTS.map((f) => [f.metric, `${f.title}: ${f.detail}`, f.source]),
    theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 2.4, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 30, textColor: COLORS.blueDark }, 2: { cellWidth: 38, textColor: COLORS.muted } },
  });

  y = getFinalY(doc, y + 60) + 8;
  y = drawSectionHeading(doc, y, '03 · Ekspansi Wilayah & Segmen', 'Distribusi Target Jabodetabek & Tangga Solusi (Land & Expand)');

  // Regional Penetration Visual Horizontal Bars
  JABODETABEK_REGIONS.forEach((reg) => {
    const estJt = Math.round((simulation.totalRevenueJt * reg.sharePct) / 100);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(`${reg.name}`, MARGIN, y + 3.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.slate);
    doc.text(`${reg.sharePct}% (${formatJt(estJt)}) · ${reg.phase}`, PAGE_W - MARGIN, y + 3.5, { align: 'right' });

    // Bar track
    doc.setFillColor(...COLORS.surface);
    doc.setDrawColor(...COLORS.border);
    doc.roundedRect(MARGIN, y + 5, CONTENT_W, 3.2, 1, 1, 'FD');

    // Fill bar
    doc.setFillColor(...COLORS.blue);
    doc.roundedRect(MARGIN, y + 5, (CONTENT_W * reg.sharePct) / 100, 3.2, 1, 1, 'F');

    y += 10.5;
  });

  y += 3;
  // 5 Solution Packages Table
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Paket', 'Peran & Target Segmen', 'Nilai Kontrak', 'Estimasi Margin']],
    body: SOLUTION_PACKAGES.map((p) => [
      `Paket ${p.code}: ${p.name}`,
      `${p.role} (${p.target})`,
      p.dealRange,
      p.marginRange,
    ]),
    theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 2.3, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 62 },
      2: { cellWidth: 34, fontStyle: 'bold' },
      3: { cellWidth: 26, textColor: COLORS.emerald, fontStyle: 'bold' },
    },
  });

  y = getFinalY(doc, y + 50) + 6;
  // Top 5 Priority Market Segments compact summary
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
    styles: { fontSize: 7.4, cellPadding: 2.1, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
  });

  // ============================================================================
  // PAGE 3 — SIMULASI KEUANGAN 12 BULAN, GRAFIK VEKTOR & ANGGARAN Rp1 MILIAR
  // ============================================================================
  doc.addPage();
  y = 18;
  y = drawSectionHeading(
    doc,
    y,
    '04 · Simulasi Keuangan & Proyeksi 12 Bulan',
    `${scenMeta.label} · ${basisLabel}`
  );

  // Vector Monthly Revenue vs Gross Profit vs OpEx Bar Chart
  const chartX = MARGIN + 12;
  const chartW = CONTENT_W - 14;
  const chartY = y + 3;
  const chartH = 44;
  const maxVal = Math.max(200, ...simulation.rows.map((r) => r.grossRevenueJt)) * 1.12;

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(MARGIN, y, CONTENT_W, chartH + 14, 2, 2, 'FD');

  // Gridlines
  [0, 0.25, 0.5, 0.75, 1].forEach((ratio) => {
    const gy = chartY + chartH * (1 - ratio);
    doc.setDrawColor(...COLORS.border);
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
    const revH = (row.grossRevenueJt / maxVal) * chartH;
    const gpH = (row.grossProfitJt / maxVal) * chartH;
    const opexH = (row.opexAndSupportJt / maxVal) * chartH;

    // Revenue bar
    doc.setFillColor(...COLORS.blue);
    doc.rect(gx + 1.5, chartY + chartH - revH, 3.3, Math.max(0.4, revH), 'F');

    // GP bar
    doc.setFillColor(...COLORS.emerald);
    doc.rect(gx + 5.1, chartY + chartH - gpH, 3.3, Math.max(0.4, gpH), 'F');

    // OpEx bar
    doc.setFillColor(148, 163, 184);
    doc.rect(gx + 8.7, chartY + chartH - opexH, 3.0, Math.max(0.4, opexH), 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.slate);
    doc.text(`M${row.monthIndex}`, gx + groupW / 2, chartY + chartH + 4.5, { align: 'center' });
  });

  // Legend
  const legY = chartY + chartH + 9.5;
  doc.setFillColor(...COLORS.blue);
  doc.rect(chartX, legY - 2.3, 3, 2.5, 'F');
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.ink);
  doc.text('Revenue Kotor', chartX + 4.5, legY);

  doc.setFillColor(...COLORS.emerald);
  doc.rect(chartX + 32, legY - 2.3, 3, 2.5, 'F');
  doc.text('Gross Profit', chartX + 36.5, legY);

  doc.setFillColor(148, 163, 184);
  doc.rect(chartX + 60, legY - 2.3, 3, 2.5, 'F');
  doc.text('OpEx + Dukungan', chartX + 64.5, legY);

  y += chartH + 19;

  // 12-Month Financial Ledger Table
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [[
      'Bulan',
      'Leads',
      'Deals',
      'Revenue (Jt)',
      'GP (Jt)',
      'OpEx (Jt)',
      'Harry 60%',
      'Owner 40%',
      'Cum Net Cash',
    ]],
    body: [
      ...simulation.rows.map((r) => [
        r.monthLabel,
        String(r.leads),
        String(r.deals),
        r.grossRevenueJt.toLocaleString('id-ID'),
        r.grossProfitJt.toLocaleString('id-ID'),
        r.opexAndSupportJt.toLocaleString('id-ID'),
        r.harryShareJt.toLocaleString('id-ID'),
        r.ownerShareJt.toLocaleString('id-ID'),
        `${r.cumNetCashJt >= 0 ? '+' : ''}${r.cumNetCashJt.toLocaleString('id-ID')} Jt`,
      ]),
      [
        'TOTAL 12 BLN',
        String(simulation.totalLeads),
        String(simulation.totalDeals),
        formatJt(simulation.totalRevenueJt),
        formatJt(simulation.totalGrossProfitJt),
        formatJt(simulation.totalOpexJt),
        formatJt(simulation.totalHarryShareJt),
        formatJt(simulation.totalOwnerShareJt),
        `${simulation.totalNetUnitContributionJt >= 0 ? '+' : ''}${formatJt(simulation.totalNetUnitContributionJt)}`,
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.2, cellPadding: 1.8, textColor: COLORS.ink, lineColor: COLORS.border, halign: 'right' },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold', halign: 'right' },
    columnStyles: { 0: { halign: 'left', fontStyle: 'bold' } },
    didParseCell(data) {
      if (data.row.index === simulation.rows.length) {
        data.cell.styles.fillColor = COLORS.surface;
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  y = getFinalY(doc, y + 70) + 7;
  y = drawSectionHeading(
    doc,
    y,
    '05 · Alokasi Plafon Modal Rp1.000.000.000',
    `Preset Anggaran: ${preset.label}`
  );

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Pos Anggaran Strategis', 'Alokasi', 'Periode', 'KPI & Kontrol']],
    body: preset.items.map((item) => [
      item.category,
      formatRp(item.amount),
      item.timeline,
      item.kpi,
    ]),
    theme: 'grid',
    styles: { fontSize: 7.2, cellPadding: 1.8, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 68 },
      1: { halign: 'right', fontStyle: 'bold', cellWidth: 32 },
      2: { halign: 'center', cellWidth: 18 },
    },
  });

  // ============================================================================
  // PAGE 4 — ROADMAP 90 HARI, RISIKO, TERM SHEET & PERSETUJUAN PRINSIP
  // ============================================================================
  doc.addPage();
  y = 18;
  y = drawSectionHeading(doc, y, '06 · Rencana Peluncuran 90 Hari Pertama', 'Tahapan Eksekusi Q1 Menuju Gate Review 1');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Fase', 'Fokus Utama', 'Aktivitas Inti', 'Deliverable']],
    body: PLAN_30_60_90.map((p) => [
      p.phase,
      p.title,
      p.activities.join(' '),
      p.deliverables.join(' · '),
    ]),
    theme: 'grid',
    styles: { fontSize: 7.4, cellPadding: 2.2, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 28, textColor: COLORS.blueDark },
      1: { fontStyle: 'bold', cellWidth: 36 },
    },
  });

  y = getFinalY(doc, y + 40) + 7;
  y = drawSectionHeading(doc, y, '07 · Matriks Mitigasi Risiko Utama', 'Proteksi Finansial & Operasional Kemitraan');

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Risiko Kunci', 'Skor', 'Protokol Mitigasi']],
    body: RISK_REGISTER.slice(0, 8).map((r) => [
      `${r.code}. ${r.title}`,
      `${r.prob * r.impact}/25`,
      r.mitigation,
    ]),
    theme: 'grid',
    styles: { fontSize: 7.2, cellPadding: 1.9, textColor: COLORS.ink, lineColor: COLORS.border },
    headStyles: { fillColor: COLORS.surface, textColor: COLORS.ink, fontStyle: 'bold' },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 52 },
      1: { halign: 'center', fontStyle: 'bold', cellWidth: 16 },
    },
  });

  y = getFinalY(doc, y + 45) + 7;
  y = drawSectionHeading(
    doc,
    y,
    '08 · Pokok Perjanjian (Term Sheet) & Persetujuan Prinsip',
    `Kesiapan Kick-Off: ${checkedKickoffIds.length}/${KICKOFF_CHECKLIST.length} Item Terverifikasi`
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
        `60% Harry Gultom : 40% PT Alfacom berdasarkan ${basisLabel}, dibayar secara Cash Basis.`,
      ],
      [
        'Dukungan & Clawback',
        `Rp${params.monthlySupportJt} Jt/bulan; jika target objektif tidak tercapai, pengembalian 40% (maks. Rp${Math.round(params.monthlySupportJt * 12 * 0.4)} Jt) tanpa bunga.`,
      ],
      [
        'Modal Kerja Rp1 Miliar',
        'Dicairkan dalam 4 Tranche berbasis gate kuartalan; seluruh aset, CRM, dan database klien 100% milik PT Alfacom.',
      ],
      [
        'Non-Circumvention',
        'Klien eksisting PT Alfacom dikunci di Exclusion List dengan perlindungan kontrak sunset 12–24 bulan.',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 7.5, cellPadding: 2.1, textColor: COLORS.ink, lineColor: COLORS.border },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 40, fillColor: COLORS.surface } },
  });

  y = getFinalY(doc, y + 36) + 6;

  // Signature Block
  if (y + 38 > PAGE_H - 18) {
    doc.addPage();
    y = 22;
  }

  doc.setFillColor(...COLORS.surface);
  doc.setDrawColor(...COLORS.border);
  doc.roundedRect(MARGIN, y, CONTENT_W, 38, 2, 2, 'FD');

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.slate);
  doc.text(
    '“Harry Gultom hanya bertumbuh apabila PT Alfacom bertumbuh secara sehat dan menguntungkan.”',
    PAGE_W / 2,
    y + 6.5,
    { align: 'center' }
  );

  const sigColW = (CONTENT_W - 24) / 2;
  const sigLeftX = MARGIN + 8;
  const sigRightX = PAGE_W - MARGIN - 8 - sigColW;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.muted);
  doc.text('PIHAK PERTAMA · PT ALFACOM', sigLeftX, y + 14);
  doc.text('PIHAK KEDUA · MITRA BISNIS', sigRightX, y + 14);

  doc.setDrawColor(...COLORS.muted);
  doc.setLineWidth(0.35);
  doc.line(sigLeftX, y + 27, sigLeftX + sigColW, y + 27);
  doc.line(sigRightX, y + 27, sigRightX + sigColW, y + 27);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.ink);
  doc.text(resolvedSignatory, sigLeftX, y + 31.5);
  doc.text('Harry Gultom', sigRightX, y + 31.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.slate);
  doc.text(`${resolvedRole} PT Alfacom · Jakarta`, sigLeftX, y + 35.5);
  doc.text('Strategic Business Development Partner', sigRightX, y + 35.5);

  // Stamp running chrome on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    drawPageChrome(doc, p, totalPages);
  }

  const fileName = 'Proposal_Kerja_Sama_PT_Alfacom_Harry_Gultom.pdf';
  doc.save(fileName);
  return fileName;
}
