import React, { useState } from 'react';
import {
  JABODETABEK_REGIONS,
  MARKET_RESEARCH_FACTS,
  MARKET_SEGMENTS,
  RegionItem,
} from '../data/proposalData';
import { formatJt, SimulationSummary } from '../utils/financialModel';

interface ConceptAndMarketSectionProps {
  simulation: SimulationSummary;
}

export const ConceptAndMarketSection: React.FC<ConceptAndMarketSectionProps> = ({
  simulation,
}) => {
  const [selectedRegionKey, setSelectedRegionKey] = useState<RegionItem['key']>('jakarta');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [hoveredSegmentId, setHoveredSegmentId] = useState<number | null>(1);
  const [activeTamLayer, setActiveTamLayer] = useState<'tam' | 'sam' | 'som'>('som');

  const activeRegion =
    JABODETABEK_REGIONS.find((r) => r.key === selectedRegionKey) || JABODETABEK_REGIONS[0];

  const regionRevenueJt = Math.round((simulation.totalRevenueJt * activeRegion.sharePct) / 100);

  const filteredSegments =
    priorityFilter === 'all'
      ? MARKET_SEGMENTS
      : MARKET_SEGMENTS.filter((s) => s.priority === priorityFilter);

  const hoveredSegment =
    MARKET_SEGMENTS.find((s) => s.id === hoveredSegmentId) || MARKET_SEGMENTS[0];

  return (
    <section id="pasar-solusi" className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 min-w-0">
        {/* 01. Kemitraan & Perbandingan Model */}
        <div className="space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              01 · Konsep Kemitraan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight [text-wrap:balance]">
              Unit Pertumbuhan B2B Terukur — Bukan Sales Konvensional
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Harry Gultom membangun pipeline, penawaran solusi, dan penutupan kontrak; PT Alfacom memasok produk, tim teknis, delivery, dan modal bertahap.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                  <th className="p-3.5 font-semibold">Dimensi</th>
                  <th className="p-3.5 font-semibold text-slate-500">Sales Konvensional</th>
                  <th className="p-3.5 font-semibold text-blue-700">Kemitraan Strategis (Usulan)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-3.5 font-semibold text-slate-950">Fokus</td>
                  <td className="p-3.5 text-slate-600">Jual barang transaksional tanpa retensi.</td>
                  <td className="p-3.5 text-slate-800 font-medium">Pipeline ABM, bundling solusi, &amp; kontrak recurring.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-slate-950">Proteksi Owner</td>
                  <td className="p-3.5 text-slate-600">Gaji tetap hangus bila meleset.</td>
                  <td className="p-3.5 text-slate-800 font-medium">Dukungan Rp15 Jt/bln dengan clawback 40% (maks. Rp72 Jt).</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold text-slate-950">Aset &amp; Data</td>
                  <td className="p-3.5 text-slate-600">Kontak klien di catatan pribadi.</td>
                  <td className="p-3.5 text-slate-800 font-medium">CRM, database &amp; kontrak 100% milik PT Alfacom.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 02. Riset Pasar & Interactive TAM-SAM-SOM Explorer */}
        <div className="space-y-6 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                02 · Riset Pasar &amp; Ukuran Peluang
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Momentum Pasar IT Indonesia &amp; Jabodetabek
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Sumber: BPS RI · BI DKI · APJII · Mordor Intelligence · Kemkomdigi
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MARKET_RESEARCH_FACTS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col justify-between space-y-2.5"
              >
                <div className="space-y-1">
                  <p className="text-lg font-extrabold text-blue-700 tabular-nums">{item.metric}</p>
                  <h3 className="font-bold text-slate-950 text-sm">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
                <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                  {item.source}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive TAM / SAM / SOM Explorer (Light Clean Panel) */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 min-w-0 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Sizing Bottom-Up Jabodetabek
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                Konversi Akun Menjadi Target Tahun-1
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pilih lapisan pasar untuk meninjau target akuisisi 12 bulan.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 no-print">
                {[
                  { key: 'tam' as const, label: 'TAM · Rp144 M' },
                  { key: 'sam' as const, label: 'SAM · Rp60 M' },
                  { key: 'som' as const, label: `SOM · ${formatJt(simulation.totalRevenueJt)}` },
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setActiveTamLayer(btn.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeTamLayer === btn.key
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 grid sm:grid-cols-3 gap-3 items-stretch">
              <button
                type="button"
                onClick={() => setActiveTamLayer('tam')}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer bg-white ${
                  activeTamLayer === 'tam'
                    ? 'border-blue-600 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="text-[11px] font-bold text-blue-700 uppercase">TAM (Luas)</span>
                <p className="text-xl font-extrabold text-slate-950 mt-1 tabular-nums">Rp144 M</p>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  1.200 akun × est. Rp120 Jt/thn.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTamLayer('sam')}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer bg-white ${
                  activeTamLayer === 'sam'
                    ? 'border-blue-600 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="text-[11px] font-bold text-sky-700 uppercase">SAM (Terjangkau)</span>
                <p className="text-xl font-extrabold text-slate-950 mt-1 tabular-nums">Rp60 M</p>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  500 akun pada segmen prioritas.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTamLayer('som')}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer bg-white ${
                  activeTamLayer === 'som'
                    ? 'border-emerald-600 ring-1 ring-emerald-600'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="text-[11px] font-bold text-emerald-700 uppercase">SOM (Target Thn-1)</span>
                <p className="text-xl font-extrabold text-slate-950 mt-1 tabular-nums">
                  {formatJt(simulation.totalRevenueJt)}
                </p>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  {simulation.totalDeals} deals · {((simulation.totalRevenueJt / 60000) * 100).toFixed(1)}% SAM.
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* 03. Interactive Jabodetabek Geographic Expansion Map */}
        <div className="space-y-6 pt-8 border-t border-slate-200 print-avoid-break">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                03 · Ekspansi Wilayah
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                DKI Jakarta (Q1–Q2) ke Sabuk Industri Jabodetabek (Q3–Q4)
              </h2>
            </div>
            <p className="text-xs text-slate-500">Klik wilayah pada peta untuk detail target</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Light Clean Vector Map */}
            <div className="lg:col-span-7 min-w-0 bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
              <svg
                viewBox="0 0 600 350"
                className="w-full h-auto"
                role="img"
                aria-label="Peta interaktif koridor penetrasi pasar PT Alfacom di Jakarta dan Jabodetabek"
              >
                <path d="M0,0 L600,0 L600,66 Q450,82 330,60 Q210,40 0,72 Z" fill="#E0F2FE" />
                <text x="300" y="34" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="700" letterSpacing="2">
                  LAUT JAWA · KORIDOR PELABUHAN
                </text>

                {/* Tangerang */}
                <g
                  onClick={() => setSelectedRegionKey('tangerang')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih wilayah Tangerang Raya"
                >
                  <path
                    d="M32,86 L195,78 L208,210 L55,230 Z"
                    fill={selectedRegionKey === 'tangerang' ? '#2563EB' : '#FFFFFF'}
                    stroke={selectedRegionKey === 'tangerang' ? '#1D4ED8' : '#94A3B8'}
                    strokeWidth="2"
                  />
                  <text x="122" y="136" textAnchor="middle" fill={selectedRegionKey === 'tangerang' ? '#FFFFFF' : '#0F172A'} fontSize="12" fontWeight="700">TANGERANG</text>
                  <text x="122" y="152" textAnchor="middle" fill={selectedRegionKey === 'tangerang' ? '#DBEAFE' : '#475569'} fontSize="9.5">BSD · Cikupa · Soetta</text>
                  <text x="122" y="172" textAnchor="middle" fill={selectedRegionKey === 'tangerang' ? '#FEF08A' : '#2563EB'} fontSize="9.5" fontWeight="700">Tahap 2 · 20%</text>
                </g>

                {/* DKI Jakarta */}
                <g
                  onClick={() => setSelectedRegionKey('jakarta')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih wilayah DKI Jakarta"
                >
                  <path
                    d="M200,70 L345,66 L352,186 L212,190 Z"
                    fill={selectedRegionKey === 'jakarta' ? '#2563EB' : '#EFF6FF'}
                    stroke={selectedRegionKey === 'jakarta' ? '#1D4ED8' : '#3B82F6'}
                    strokeWidth="2.5"
                  />
                  <text x="276" y="114" textAnchor="middle" fill={selectedRegionKey === 'jakarta' ? '#FFFFFF' : '#0F172A'} fontSize="14" fontWeight="800">DKI JAKARTA</text>
                  <text x="276" y="131" textAnchor="middle" fill={selectedRegionKey === 'jakarta' ? '#DBEAFE' : '#475569'} fontSize="9.5">Sudirman · Simatupang</text>
                  <text x="276" y="145" textAnchor="middle" fill={selectedRegionKey === 'jakarta' ? '#DBEAFE' : '#475569'} fontSize="9.5">Sunter · Pulo Gadung</text>
                  <text x="276" y="166" textAnchor="middle" fill={selectedRegionKey === 'jakarta' ? '#FEF08A' : '#1D4ED8'} fontSize="10" fontWeight="700">CORE HUB · 45%</text>
                </g>

                {/* Bekasi & Cikarang */}
                <g
                  onClick={() => setSelectedRegionKey('bekasi')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih wilayah Bekasi dan Cikarang"
                >
                  <path
                    d="M350,68 L568,80 L548,220 L355,202 Z"
                    fill={selectedRegionKey === 'bekasi' ? '#2563EB' : '#FFFFFF'}
                    stroke={selectedRegionKey === 'bekasi' ? '#1D4ED8' : '#94A3B8'}
                    strokeWidth="2"
                  />
                  <text x="458" y="134" textAnchor="middle" fill={selectedRegionKey === 'bekasi' ? '#FFFFFF' : '#0F172A'} fontSize="12" fontWeight="700">BEKASI &amp; CIKARANG</text>
                  <text x="458" y="150" textAnchor="middle" fill={selectedRegionKey === 'bekasi' ? '#DBEAFE' : '#475569'} fontSize="9.5">Jababeka · MM2100</text>
                  <text x="458" y="170" textAnchor="middle" fill={selectedRegionKey === 'bekasi' ? '#FEF08A' : '#2563EB'} fontSize="9.5" fontWeight="700">Tahap 2 · 22%</text>
                </g>

                {/* Depok */}
                <g
                  onClick={() => setSelectedRegionKey('depok')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih wilayah Kota Depok"
                >
                  <path
                    d="M212,193 L352,189 L355,248 L210,248 Z"
                    fill={selectedRegionKey === 'depok' ? '#2563EB' : '#FFFFFF'}
                    stroke={selectedRegionKey === 'depok' ? '#1D4ED8' : '#94A3B8'}
                    strokeWidth="2"
                  />
                  <text x="282" y="218" textAnchor="middle" fill={selectedRegionKey === 'depok' ? '#FFFFFF' : '#0F172A'} fontSize="11" fontWeight="700">KOTA DEPOK</text>
                  <text x="282" y="234" textAnchor="middle" fill={selectedRegionKey === 'depok' ? '#DBEAFE' : '#475569'} fontSize="9">Pendidikan · RS · 6%</text>
                </g>

                {/* Bogor */}
                <g
                  onClick={() => setSelectedRegionKey('bogor')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Pilih wilayah Bogor"
                >
                  <path
                    d="M118,252 L448,252 L428,334 L142,334 Z"
                    fill={selectedRegionKey === 'bogor' ? '#2563EB' : '#FFFFFF'}
                    stroke={selectedRegionKey === 'bogor' ? '#1D4ED8' : '#94A3B8'}
                    strokeWidth="2"
                  />
                  <text x="283" y="286" textAnchor="middle" fill={selectedRegionKey === 'bogor' ? '#FFFFFF' : '#0F172A'} fontSize="12" fontWeight="700">BOGOR (KOTA &amp; KAB.)</text>
                  <text x="283" y="302" textAnchor="middle" fill={selectedRegionKey === 'bogor' ? '#DBEAFE' : '#475569'} fontSize="9.5">Cibinong · Sentul · Tahap 3 · 7%</text>
                </g>
              </svg>

              <div className="no-print flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 mt-3">
                {JABODETABEK_REGIONS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setSelectedRegionKey(r.key)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      selectedRegionKey === r.key
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {r.key.toUpperCase()} ({r.sharePct}%)
                  </button>
                ))}
              </div>
            </div>

            {/* Region Detail Panel */}
            <div className="lg:col-span-5 min-w-0 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-blue-700">{activeRegion.phase}</span>
                  <span className="font-bold text-slate-950">{activeRegion.sharePct}% Target</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-950">
                  {activeRegion.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeRegion.strategy}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Koridor Utama</span>
                  <strong className="text-slate-900">{activeRegion.corridors}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Sektor Fokus</span>
                  <strong className="text-slate-900">{activeRegion.sectors}</strong>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Estimasi Kontribusi</span>
                    <strong className="text-base text-blue-700 tabular-nums">
                      {formatJt(regionRevenueJt)}
                    </strong>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Aturan Ekspansi</span>
                    <strong className="text-slate-900">{activeRegion.entryRule}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 04. Interactive 10-Segment Market Matrix */}
        <div className="space-y-6 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                04 · 10 Segmen Pasar B2B
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Nilai Kontrak vs Kecepatan Masuk
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              {[
                { key: 'all' as const, label: 'Semua (10)' },
                { key: 1 as const, label: 'Priority 1' },
                { key: 2 as const, label: 'Priority 2' },
                { key: 3 as const, label: 'Priority 3' },
              ].map((tab) => (
                <button
                  key={String(tab.key)}
                  type="button"
                  onClick={() => setPriorityFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    priorityFilter === tab.key
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Vector Bubble Matrix */}
            <div className="lg:col-span-6 min-w-0 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-700">Peta Posisi Segmen (Klik Titik)</span>
                <span className="text-slate-500">X: Kemudahan · Y: Deal Size</span>
              </div>
              <svg viewBox="0 0 500 285" className="w-full h-auto">
                {[0, 1, 2, 3].map((idx) => {
                  const y = 32 + idx * 65;
                  const val = 600 - idx * 200;
                  return (
                    <g key={idx}>
                      <line x1="56" y1={y} x2="480" y2={y} stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />
                      <text x="48" y={y + 4} textAnchor="end" fill="#64748B" fontSize="9.5">
                        {val} Jt
                      </text>
                    </g>
                  );
                })}
                {[4, 5, 6, 7, 8, 9].map((score) => {
                  const x = 56 + ((score - 4) / 5) * 412;
                  return (
                    <g key={score}>
                      <line x1={x} y1="24" x2={x} y2="242" stroke="#E2E8F0" strokeWidth="1" />
                      <text x={x} y="258" textAnchor="middle" fill="#64748B" fontSize="9.5">
                        {score}/10
                      </text>
                    </g>
                  );
                })}
                <text x="268" y="276" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
                  Kecepatan Penetrasi (Skala 1–10)
                </text>

                {filteredSegments.map((seg) => {
                  const cx = 56 + ((seg.easeScore - 4) / 5) * 412;
                  const cy = 227 - (seg.avgDealJt / 650) * 195;
                  const color =
                    seg.priority === 1 ? '#059669' : seg.priority === 2 ? '#2563EB' : '#64748B';
                  const isSelected = hoveredSegment.id === seg.id;
                  return (
                    <g
                      key={seg.id}
                      onMouseEnter={() => setHoveredSegmentId(seg.id)}
                      onClick={() => setHoveredSegmentId(seg.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 18 : 13}
                        fill={color}
                        fillOpacity={isSelected ? 0.95 : 0.75}
                        stroke={isSelected ? '#0F172A' : '#FFFFFF'}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                      />
                      <text
                        x={cx}
                        y={cy + 3.5}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontWeight="700"
                      >
                        {seg.id}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-3 p-3.5 rounded-lg bg-white border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-slate-950">
                    #{hoveredSegment.id}. {hoveredSegment.name}
                  </strong>
                  <span className="font-bold text-blue-700">{hoveredSegment.contractRange}</span>
                </div>
                <p className="text-slate-600">{hoveredSegment.painPoint}</p>
                <p className="text-slate-800 font-medium">
                  Solusi: {hoveredSegment.solution}
                </p>
              </div>
            </div>

            {/* Clean Table */}
            <div className="lg:col-span-6 min-w-0 overflow-x-auto border border-slate-200 rounded-xl bg-white">
              <table className="w-full text-xs text-left border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                    <th className="p-3">Segmen</th>
                    <th className="p-3">Nilai Kontrak</th>
                    <th className="p-3">Siklus</th>
                    <th className="p-3">Prioritas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredSegments.map((seg) => (
                    <tr
                      key={seg.id}
                      onMouseEnter={() => setHoveredSegmentId(seg.id)}
                      onClick={() => setHoveredSegmentId(seg.id)}
                      className={`cursor-pointer transition-colors ${
                        hoveredSegment.id === seg.id ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-3">
                        <span className="font-semibold text-slate-950 block">
                          {seg.id}. {seg.name}
                        </span>
                        <span className="text-[11px] text-slate-500">{seg.decisionMaker}</span>
                      </td>
                      <td className="p-3 font-semibold text-slate-900">{seg.contractRange}</td>
                      <td className="p-3 text-slate-600">{seg.cycle}</td>
                      <td className="p-3 font-semibold">
                        <span
                          className={
                            seg.priority === 1
                              ? 'text-emerald-700'
                              : seg.priority === 2
                              ? 'text-blue-700'
                              : 'text-slate-600'
                          }
                        >
                          P{seg.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
