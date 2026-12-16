import React, { useCallback, useMemo, useRef, useState } from 'react';
import { BudgetPresetKey, KICKOFF_CHECKLIST } from './data/proposalData';
import { computeFinancialSimulation, SimulationParams } from './utils/financialModel';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ConceptAndMarketSection } from './components/ConceptAndMarketSection';
import { CommercialEngineSection } from './components/CommercialEngineSection';
import { FinancialSimulatorSection } from './components/FinancialSimulatorSection';
import { BudgetAndSupportSection } from './components/BudgetAndSupportSection';
import { ExecutionAndGovernanceSection } from './components/ExecutionAndGovernanceSection';
import { generateAndDownloadProposalPdf } from './utils/generateProposalPdf';

const DEFAULT_PARAMS: SimulationParams = {
  scenario: 'base',
  sharingBasis: 'contribution_margin',
  dealScalePct: 100,
  grossMarginPct: 32,
  passThroughPct: 22,
  monthlySupportJt: 15,
};

export default function App() {
  const [simParams, setSimParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [budgetPreset, setBudgetPreset] = useState<BudgetPresetKey>('balanced');
  const [checkedKickoffIds, setCheckedKickoffIds] = useState<string[]>([
    KICKOFF_CHECKLIST[0].id,
    KICKOFF_CHECKLIST[3].id,
  ]);
  const [signatoryName, setSignatoryName] = useState<string>('Bpk. Sandra Mustofa');
  const [signatoryRole, setSignatoryRole] = useState<string>('Direktur');
  const [customPeriod] = useState<string>('Januari – Desember 2027 (12 Bulan)');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const simulation = useMemo(() => computeFinancialSimulation(simParams), [simParams]);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress((el.scrollTop / maxScroll) * 100);
  }, []);

  const handleScrollTop = useCallback(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUpdateParams = (next: Partial<SimulationParams>) => {
    setSimParams((prev) => ({ ...prev, ...next }));
  };

  const handleToggleKickoff = (id: string) => {
    setCheckedKickoffIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownloadPdf = useCallback(() => {
    if (isExporting) return;
    setIsExporting(true);
    window.setTimeout(() => {
      try {
        generateAndDownloadProposalPdf({
          params: simParams,
          simulation,
          budgetPreset,
          checkedKickoffIds,
          signatoryName,
          signatoryRole,
          periodLabel: customPeriod,
        });
      } finally {
        setIsExporting(false);
      }
    }, 30);
  }, [
    isExporting,
    simParams,
    simulation,
    budgetPreset,
    checkedKickoffIds,
    signatoryName,
    signatoryRole,
    customPeriod,
  ]);

  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-white text-slate-900 print-clean-container">
      <TopNav
        onOpenExport={handleDownloadPdf}
        isExporting={isExporting}
        scrollProgress={scrollProgress}
        onScrollTop={handleScrollTop}
      />

      <div
        id="proposal-scroll-container"
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto overflow-x-clip proposal-scrollbar min-w-0"
      >
        <main className="min-w-0">
        <HeroSection
          scenario={simParams.scenario}
          onChangeScenario={(scenario) =>
            handleUpdateParams({
              scenario,
              dealScalePct: 100,
              grossMarginPct: scenario === 'conservative' ? 30 : scenario === 'base' ? 32 : 34,
              passThroughPct: scenario === 'conservative' ? 25 : scenario === 'base' ? 22 : 20,
            })
          }
          sharingBasis={simParams.sharingBasis}
          onChangeBasis={(sharingBasis) => handleUpdateParams({ sharingBasis })}
          simulation={simulation}
          onOpenExport={handleDownloadPdf}
          customSignatory={signatoryName || 'Bpk. Sandra Mustofa'}
          signatoryRole={signatoryRole || 'Direktur'}
          customPeriod={customPeriod}
        />

        <ConceptAndMarketSection simulation={simulation} />

        <CommercialEngineSection simulation={simulation} />

        <FinancialSimulatorSection
          params={simParams}
          onUpdateParams={handleUpdateParams}
          onResetParams={() => setSimParams(DEFAULT_PARAMS)}
          simulation={simulation}
        />

        <BudgetAndSupportSection
          budgetPreset={budgetPreset}
          onChangeBudgetPreset={setBudgetPreset}
        />

        <ExecutionAndGovernanceSection
          simulation={simulation}
          checkedKickoffIds={checkedKickoffIds}
          onToggleKickoff={handleToggleKickoff}
          signatoryName={signatoryName}
          signatoryRole={signatoryRole}
          onChangeSignatoryName={setSignatoryName}
          onChangeSignatoryRole={setSignatoryRole}
          onOpenExport={handleDownloadPdf}
        />
        </main>

        <footer className="bg-white border-t border-slate-200 py-6 text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <p>
              Proposal Kerja Sama · PT Alfacom · Dokumen Komersial Rahasia
            </p>
            <p className="no-print">
              Klik tombol Download Proposal PDF di kanan atas untuk langsung menyusun dan mengunduh dokumen PDF A4.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
