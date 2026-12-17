import React, { useState } from 'react';
import {
  JABODETABEK_REGIONS,
  MARKET_RESEARCH_FACTS,
  MARKET_SEGMENTS,
  RegionItem,
} from '../data/proposalData';
import { formatJt, SimulationSummary } from '../utils/financialModel';
import { JabodetabekRealMap } from './JabodetabekRealMap';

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
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              01 · Konsep Kemitraan
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight [text-wrap:balance]">
              Unit Pertumbuhan B2B Terukur — Bukan Sales Konvensional
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong className="font-bold text-slate-950">Harry Gultom</strong> membangun pipeline hingga closing; <strong className="font-bold text-slate-950">PT Alfacom</strong> memasok produk, tim teknis, dan <strong className="font-bold text-slate-950">Fix Cost Rp20 Jt/bln</strong>.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white border-b border-slate-800">
                  <th className="p-3.5 font-semibold">Dimensi</th>
                  <th className="p-3.5 font-semibold text-slate-300">Sales Konvensional</th>
                  <th className="p-3.5 font-semibold text-white">Kemitraan Strategis (Usulan)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-3.5 font-bold text-slate-950">Fokus</td>
                  <td className="p-3.5 text-slate-600">Jual barang transaksional tanpa retensi.</td>
                  <td className="p-3.5 text-slate-700"><strong className="font-bold text-slate-950">Target Rp500 Jt–Rp1,5 M/bln</strong>, pipeline terstruktur &amp; kontrak recurring.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-950">Biaya &amp; Bagi Hasil</td>
                  <td className="p-3.5 text-slate-600">Beban gaji tetap tanpa tolok ukur margin.</td>
                  <td className="p-3.5 text-slate-700"><strong className="font-bold text-slate-950">Fix Cost Rp20 Jt/bln</strong> (10+5+5 Jt) + <strong className="font-bold text-slate-950">Net Margin 5%</strong> dibagi <strong className="font-bold text-slate-950">60:40</strong>.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-slate-950">Aset &amp; Data</td>
                  <td className="p-3.5 text-slate-600">Kontak klien di catatan pribadi.</td>
                  <td className="p-3.5 text-slate-700">Website, CRM, database &amp; kontrak <strong className="font-bold text-slate-950">100% milik PT Alfacom</strong>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 02. Riset Pasar & Interactive TAM-SAM-SOM Explorer */}
        <div className="space-y-6 pt-8 border-t border-slate-200">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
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

          <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {MARKET_RESEARCH_FACTS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`p-5 flex flex-col justify-between space-y-2.5 ${
                    idx >= 3 ? 'lg:border-t lg:border-slate-200' : ''
                  } ${idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0' : ''}`}
                >
                  <div className="space-y-1">
                    <p className="text-lg font-extrabold text-slate-950 tabular-nums">{item.metric}</p>
                    <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                  <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                    {item.source}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive TAM / SAM / SOM Formal Sizing Ledger */}
          <div className="border border-slate-200 rounded-lg p-5 sm:p-6 bg-slate-50/50 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 min-w-0 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Sizing Bottom-Up Jabodetabek
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                Konversi Akun ke Target Tahun-1
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pilih lapisan pasar untuk melihat estimasi peluang 12 bulan.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 no-print">
                {[
                  { key: 'tam' as const, label: 'TAM · Rp144 M' },
                  { key: 'sam' as const, label: 'SAM · Rp60 M' },
                  { key: 'som' as const, label: `SOM · ${formatJt(simulation.totalRevenueJt)}` },
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setActiveTamLayer(btn.key)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      activeTamLayer === btn.key
                        ? 'bg-[#0167D2] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0167D2]'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 border border-slate-200 rounded-lg bg-white overflow-hidden grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 items-stretch">
              <button
                type="button"
                onClick={() => setActiveTamLayer('tam')}
                className={`text-left p-4 transition-colors cursor-pointer ${
                  activeTamLayer === 'tam' ? 'bg-slate-100' : 'hover:bg-slate-50'
                }`}
              >
                <span className="text-[11px] font-bold text-slate-500 uppercase">TAM (Luas)</span>
                <p className="text-xl font-extrabold text-slate-950 mt-1 tabular-nums">Rp144 M</p>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  1.200 akun × est. Rp120 Jt/thn.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTamLayer('sam')}
                className={`text-left p-4 transition-colors cursor-pointer ${
                  activeTamLayer === 'sam' ? 'bg-slate-100' : 'hover:bg-slate-50'
                }`}
              >
                <span className="text-[11px] font-bold text-slate-600 uppercase">SAM (Terjangkau)</span>
                <p className="text-xl font-extrabold text-slate-950 mt-1 tabular-nums">Rp60 M</p>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  500 akun segmen prioritas.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTamLayer('som')}
                className={`text-left p-4 transition-colors cursor-pointer ${
                  activeTamLayer === 'som' ? 'bg-slate-100' : 'hover:bg-slate-50'
                }`}
              >
                <span className="text-[11px] font-bold text-slate-700 uppercase">SOM (Target Thn-1)</span>
                <p className="text-xl font-extrabold text-slate-950 mt-1 tabular-nums">
                  {formatJt(simulation.totalRevenueJt)}
                </p>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  <strong className="font-semibold text-slate-900">{((simulation.totalRevenueJt / 60000) * 100).toFixed(1)}%</strong> dari SAM.
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* 03. Interactive Jabodetabek Geographic Expansion Map */}
        <div className="space-y-6 pt-8 border-t border-slate-200 print-avoid-break">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                03 · Ekspansi Wilayah
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                DKI Jakarta (Q1–Q2) ke Sabuk Industri Jabodetabek (Q3–Q4)
              </h2>
            </div>
            <p className="text-xs text-slate-500">Klik wilayah pada peta untuk detail target</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 min-w-0 bg-slate-50/60 rounded-lg p-4 sm:p-5 border border-slate-200 flex flex-col justify-between">
              <JabodetabekRealMap
                selectedRegionKey={selectedRegionKey}
                onSelectRegion={setSelectedRegionKey}
              />

              <div className="no-print flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 mt-3">
                {JABODETABEK_REGIONS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setSelectedRegionKey(r.key)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      selectedRegionKey === r.key
                        ? 'bg-[#0167D2] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-[#0167D2]'
                    }`}
                  >
                    {r.key.toUpperCase()} ({r.sharePct}%)
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">{activeRegion.phase}</span>
                  <span className="font-extrabold text-slate-950">{activeRegion.sharePct}% Target</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-950">
                  {activeRegion.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeRegion.strategy}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Koridor Utama</span>
                  <strong className="font-bold text-slate-950">{activeRegion.corridors}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Sektor Fokus</span>
                  <strong className="font-bold text-slate-950">{activeRegion.sectors}</strong>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-50 p-3 rounded border border-slate-200">
                    <span className="text-slate-500 block">Estimasi Kontribusi</span>
                    <strong className="text-base font-extrabold text-slate-950 tabular-nums">
                      {formatJt(regionRevenueJt)}
                    </strong>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-slate-200">
                    <span className="text-slate-500 block">Aturan Ekspansi</span>
                    <strong className="font-bold text-slate-950">{activeRegion.entryRule}</strong>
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
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                04 · 10 Segmen Pasar B2B
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Nilai Kontrak vs Kecepatan Masuk
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200">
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
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    priorityFilter === tab.key
                      ? 'bg-[#0167D2] text-white'
                      : 'text-slate-600 hover:text-[#0167D2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 min-w-0 bg-slate-50/60 border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-700">Peta Posisi Segmen (Klik Titik)</span>
                <span className="text-slate-500">Biru: P1 · Hijau: P2 · Merah: P3</span>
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
                    seg.priority === 1 ? '#0167D2' : seg.priority === 2 ? '#16A34A' : '#DC2626';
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
                        fillOpacity={isSelected ? 0.96 : 0.82}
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

              <div className="mt-3 p-3.5 rounded bg-white border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="font-bold text-slate-950">
                    #{hoveredSegment.id}. {hoveredSegment.name}
                  </strong>
                  <span className="font-bold text-slate-950 tabular-nums">{hoveredSegment.contractRange}</span>
                </div>
                <p className="text-slate-600">{hoveredSegment.painPoint}</p>
                <p className="text-slate-700">
                  <strong className="font-semibold text-slate-950">Solusi:</strong> {hoveredSegment.solution}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 overflow-x-auto border border-slate-200 rounded-lg bg-white">
              <table className="w-full text-xs text-left border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-slate-800">
                    <th className="p-3 font-semibold">Segmen</th>
                    <th className="p-3 font-semibold">Nilai Kontrak</th>
                    <th className="p-3 font-semibold">Siklus</th>
                    <th className="p-3 font-semibold">Prioritas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredSegments.map((seg) => (
                    <tr
                      key={seg.id}
                      onMouseEnter={() => setHoveredSegmentId(seg.id)}
                      onClick={() => setHoveredSegmentId(seg.id)}
                      className={`cursor-pointer transition-colors ${
                        hoveredSegment.id === seg.id ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-3">
                        <span className="font-bold text-slate-950 block">
                          {seg.id}. {seg.name}
                        </span>
                        <span className="text-[11px] text-slate-500">{seg.decisionMaker}</span>
                      </td>
                      <td className="p-3 font-bold text-slate-950">{seg.contractRange}</td>
                      <td className="p-3 text-slate-600">{seg.cycle}</td>
                      <td className="p-3 font-bold text-slate-950">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              seg.priority === 1
                                ? 'bg-[#0167D2]'
                                : seg.priority === 2
                                ? 'bg-[#16A34A]'
                                : 'bg-[#DC2626]'
                            }`}
                          />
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
