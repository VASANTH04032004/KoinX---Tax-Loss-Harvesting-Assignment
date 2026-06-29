import { useState, useRef } from 'react';
import { HarvestingProvider, useHarvesting } from './context/HarvestingContext';
import GainsCard from './components/GainsCard';
import HoldingsTable from './components/HoldingsTable';
import DisclaimerBanner from './components/DisclaimerBanner';
import HowItWorksPopover from './components/HowItWorksPopover';
import SkeletonCard from './components/SkeletonCard';
import SkeletonTable from './components/SkeletonTable';

function AppContent() {
  const {
    gainsLoading,
    holdingsLoading,
    gainsError,
    holdingsError,
    preHarvestingGains,
    afterHarvestingGains,
    retryGains,
    retryHoldings,
  } = useHarvesting();

  const [popoverOpen, setPopoverOpen] = useState(false);
  const anchorRef = useRef(null);

  return (
    <div className="min-h-screen bg-dark-900 pb-16">
      {/* Header */}
      <header className="px-4 md:px-8 lg:px-16 pt-8 md:pt-12 pb-6">
        <div className="max-w-7xl mx-auto flex items-baseline gap-3 relative select-none">
          <h1 className="text-white font-bold text-[28px] tracking-tight leading-none">
            Tax Optimisation
          </h1>
          <div className="relative inline-block">
            <span
              ref={anchorRef}
              onClick={() => setPopoverOpen(!popoverOpen)}
              className="text-[#60a5fa] hover:text-blue-400 text-sm font-medium underline cursor-pointer select-none"
            >
              How it works?
            </span>

            {/* How it works Popover */}
            <HowItWorksPopover
              isOpen={popoverOpen}
              onClose={() => setPopoverOpen(false)}
              anchorRef={anchorRef}
            />
          </div>
        </div>
      </header>

      <main className="px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Important Notes & Disclaimers Collapsible Banner */}
          <DisclaimerBanner />

          {/* Gains Cards Section */}
          {gainsError ? (
            <div className="border border-red-500/40 bg-red-500/10 rounded-xl p-6 text-center">
              <p className="text-red-400 mb-3">{gainsError}</p>
              <button
                onClick={retryGains}
                className="px-4 py-2 bg-red-500/20 border border-red-500/40 rounded-lg text-red-300 text-sm hover:bg-red-500/30 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : gainsLoading ? (
            <div className="flex flex-col md:flex-row gap-6">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-6">
              <GainsCard
                title="Pre Harvesting"
                gains={preHarvestingGains}
                variant="dark"
              />
              <GainsCard
                title="After Harvesting"
                gains={afterHarvestingGains}
                variant="blue"
                preRealised={preHarvestingGains ? preHarvestingGains.realised : 0}
              />
            </div>
          )}

          {/* Holdings Table Section */}
          {holdingsError ? (
            <div className="border border-red-500/40 bg-red-500/10 rounded-xl p-6 text-center">
              <p className="text-red-400 mb-3">{holdingsError}</p>
              <button
                onClick={retryHoldings}
                className="px-4 py-2 bg-red-500/20 border border-red-500/40 rounded-lg text-red-300 text-sm hover:bg-red-500/30 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : holdingsLoading ? (
            <SkeletonTable />
          ) : (
            <HoldingsTable />
          )}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <HarvestingProvider>
      <AppContent />
    </HarvestingProvider>
  );
}

export default App;
