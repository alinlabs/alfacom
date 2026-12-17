import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BudgetPresetKey, KICKOFF_CHECKLIST } from './data/proposalData';
import { computeFinancialSimulation, SimulationParams } from './utils/financialModel';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ConceptAndMarketSection } from './components/ConceptAndMarketSection';
import { CommercialEngineSection } from './components/CommercialEngineSection';
import { FinancialSimulatorSection } from './components/FinancialSimulatorSection';
import { BudgetAndSupportSection } from './components/BudgetAndSupportSection';
import { ExecutionAndGovernanceSection } from './components/ExecutionAndGovernanceSection';
import { MobileSlideItem, MobileViewPager } from './components/MobileViewPager';
import { generateAndDownloadProposalPdf } from './utils/generateProposalPdf';

const DEFAULT_PARAMS: SimulationParams = {
  scenario: 'base',
  sharingBasis: 'contribution_margin',
  dealScalePct: 100,
  grossMarginPct: 5,
  passThroughPct: 22,
  monthlySupportJt: 20,
};

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

export default function App() {
  const [simParams, setSimParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [budgetPreset, setBudgetPreset] = useState<BudgetPresetKey>('balanced');
  const [checkedKickoffIds, setCheckedKickoffIds] = useState<string[]>([
    KICKOFF_CHECKLIST[0].id,
    KICKOFF_CHECKLIST[2].id,
    KICKOFF_CHECKLIST[3].id,
  ]);
  const [signatoryName, setSignatoryName] = useState<string>('Bpk. Sandra Mustofa');
  const [signatoryRole, setSignatoryRole] = useState<string>('Direktur');
  const [customPeriod] = useState<string>('Januari – Desember 2027 (12 Bulan)');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const isMobile = useIsMobileViewport();
  const [mobileSlideIdx, setMobileSlideIdx] = useState<number>(0);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const simulation = useMemo(() => computeFinancialSimulation(simParams), [simParams]);

  const handleScrollTop = useCallback(() => {
    if (isMobile) {
      setMobileSlideIdx(0);
      return;
    }
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isMobile]);

  const handleUpdateParams = useCallback((next: Partial<SimulationParams>) => {
    setSimParams((prev) => ({ ...prev, ...next }));
  }, []);

  const handleToggleKickoff = useCallback((id: string) => {
    setCheckedKickoffIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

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

  const heroElement = (
    <HeroSection
      scenario={simParams.scenario}
      onChangeScenario={(scenario) =>
        handleUpdateParams({
          scenario,
          dealScalePct: 100,
          grossMarginPct: 5,
          passThroughPct: scenario === 'conservative' ? 25 : scenario === 'base' ? 22 : 20,
          monthlySupportJt: 20,
        })
      }
      sharingBasis={simParams.sharingBasis}
      onChangeBasis={(sharingBasis) => handleUpdateParams({ sharingBasis })}
      simulation={simulation}
      onOpenExport={handleDownloadPdf}
      onGoToFinancials={isMobile ? () => setMobileSlideIdx(3) : undefined}
      customSignatory={signatoryName || 'Bpk. Sandra Mustofa'}
      signatoryRole={signatoryRole || 'Direktur'}
      customPeriod={customPeriod}
    />
  );

  const mobileSlides: MobileSlideItem[] = [
    {
      id: 'ringkasan',
      label: 'Ringkasan',
      content: heroElement,
    },
    {
      id: 'pasar',
      label: 'Pasar & Peta',
      content: <ConceptAndMarketSection simulation={simulation} />,
    },
    {
      id: 'komersial',
      label: 'Mesin Komersial',
      content: <CommercialEngineSection simulation={simulation} />,
    },
    {
      id: 'keuangan',
      label: 'Simulasi & Target',
      content: (
        <FinancialSimulatorSection
          params={simParams}
          onUpdateParams={handleUpdateParams}
          onResetParams={() => setSimParams(DEFAULT_PARAMS)}
          simulation={simulation}
        />
      ),
    },
    {
      id: 'anggaran',
      label: 'Anggaran & SLA',
      content: (
        <BudgetAndSupportSection
          budgetPreset={budgetPreset}
          onChangeBudgetPreset={setBudgetPreset}
        />
      ),
    },
    {
      id: 'eksekusi',
      label: 'Eksekusi & PKS',
      content: (
        <>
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
          <footer className="bg-white border-t border-slate-200 py-5 px-4 text-xs text-slate-500">
            <p>Proposal Kerja Sama · PT Alfacom · Dokumen Komersial Rahasia</p>
          </footer>
        </>
      ),
    },
  ];

  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-white text-slate-900 print-clean-container">
      <TopNav
        onOpenExport={handleDownloadPdf}
        isExporting={isExporting}
        onScrollTop={handleScrollTop}
      />

      {isMobile ? (
        <MobileViewPager
          slides={mobileSlides}
          activeIndex={mobileSlideIdx}
          onChangeIndex={setMobileSlideIdx}
        />
      ) : (
        <div
          id="proposal-scroll-container"
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto overflow-x-clip proposal-scrollbar min-w-0"
        >
          <main className="min-w-0">
            {heroElement}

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
      )}
    </div>
  );
}
