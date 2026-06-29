import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { fetchCapitalGains } from '../api/capitalGainsApi';
import { fetchHoldings } from '../api/holdingsApi';

const HarvestingContext = createContext(null);

export function HarvestingProvider({ children }) {
  // API data
  const [capitalGains, setCapitalGains] = useState(null);
  const [holdings, setHoldings] = useState([]);
  
  // Selection state — stores indices
  const [selectedHoldings, setSelectedHoldings] = useState(new Set());
  
  // Loading & error states
  const [gainsLoading, setGainsLoading] = useState(true);
  const [holdingsLoading, setHoldingsLoading] = useState(true);
  const [gainsError, setGainsError] = useState(null);
  const [holdingsError, setHoldingsError] = useState(null);

  // Fetch capital gains
  const loadCapitalGains = useCallback(async () => {
    setGainsLoading(true);
    setGainsError(null);
    try {
      const data = await fetchCapitalGains();
      setCapitalGains(data.capitalGains);
    } catch (err) {
      setGainsError(err.message || 'Failed to fetch capital gains');
    } finally {
      setGainsLoading(false);
    }
  }, []);

  // Fetch holdings
  const loadHoldings = useCallback(async () => {
    setHoldingsLoading(true);
    setHoldingsError(null);
    try {
      const data = await fetchHoldings();
      setHoldings(data);
    } catch (err) {
      setHoldingsError(err.message || 'Failed to fetch holdings');
    } finally {
      setHoldingsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadCapitalGains();
    loadHoldings();
  }, [loadCapitalGains, loadHoldings]);

  // Sorted holdings — by absolute value of total gain (stcg + ltcg), descending
  const sortedHoldings = useMemo(() => {
    if (!holdings.length) return [];
    return holdings
      .map((h, i) => ({ ...h, originalIndex: i }))
      .sort((a, b) => {
        const totalA = Math.abs(a.stcg.gain + a.ltcg.gain);
        const totalB = Math.abs(b.stcg.gain + b.ltcg.gain);
        return totalB - totalA;
      });
  }, [holdings]);

  // Toggle a single holding by its original index
  const toggleHolding = useCallback((index) => {
    setSelectedHoldings((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  // Select all holdings
  const selectAll = useCallback(() => {
    const allIndices = new Set(holdings.map((_, i) => i));
    setSelectedHoldings(allIndices);
  }, [holdings]);

  // Deselect all holdings
  const deselectAll = useCallback(() => {
    setSelectedHoldings(new Set());
  }, []);

  // Check if all are selected
  const isAllSelected = useMemo(() => {
    return holdings.length > 0 && selectedHoldings.size === holdings.length;
  }, [holdings, selectedHoldings]);

  // Pre-harvesting gains (straight from API)
  const preHarvestingGains = useMemo(() => {
    if (!capitalGains) return null;
    const stcgNet = capitalGains.stcg.profits - capitalGains.stcg.losses;
    const ltcgNet = capitalGains.ltcg.profits - capitalGains.ltcg.losses;
    return {
      stcg: { ...capitalGains.stcg, net: stcgNet },
      ltcg: { ...capitalGains.ltcg, net: ltcgNet },
      realised: stcgNet + ltcgNet,
    };
  }, [capitalGains]);

  // After-harvesting gains (computed from selections)
  const afterHarvestingGains = useMemo(() => {
    if (!capitalGains) return null;

    let stcgProfits = capitalGains.stcg.profits;
    let stcgLosses = capitalGains.stcg.losses;
    let ltcgProfits = capitalGains.ltcg.profits;
    let ltcgLosses = capitalGains.ltcg.losses;

    for (const idx of selectedHoldings) {
      const h = holdings[idx];
      if (!h) continue;

      // STCG
      if (h.stcg.gain > 0) {
        stcgProfits += h.stcg.gain;
      } else if (h.stcg.gain < 0) {
        stcgLosses += Math.abs(h.stcg.gain);
      }

      // LTCG
      if (h.ltcg.gain > 0) {
        ltcgProfits += h.ltcg.gain;
      } else if (h.ltcg.gain < 0) {
        ltcgLosses += Math.abs(h.ltcg.gain);
      }
    }

    const stcgNet = stcgProfits - stcgLosses;
    const ltcgNet = ltcgProfits - ltcgLosses;

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses, net: stcgNet },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses, net: ltcgNet },
      realised: stcgNet + ltcgNet,
    };
  }, [capitalGains, holdings, selectedHoldings]);

  // Savings amount
  const savingsAmount = useMemo(() => {
    if (!preHarvestingGains || !afterHarvestingGains) return 0;
    const diff = preHarvestingGains.realised - afterHarvestingGains.realised;
    return diff > 0 ? diff : 0;
  }, [preHarvestingGains, afterHarvestingGains]);

  const value = {
    capitalGains,
    holdings,
    sortedHoldings,
    selectedHoldings,
    gainsLoading,
    holdingsLoading,
    gainsError,
    holdingsError,
    preHarvestingGains,
    afterHarvestingGains,
    savingsAmount,
    toggleHolding,
    selectAll,
    deselectAll,
    isAllSelected,
    retryGains: loadCapitalGains,
    retryHoldings: loadHoldings,
  };

  return (
    <HarvestingContext.Provider value={value}>
      {children}
    </HarvestingContext.Provider>
  );
}

export function useHarvesting() {
  const context = useContext(HarvestingContext);
  if (!context) {
    throw new Error('useHarvesting must be used within a HarvestingProvider');
  }
  return context;
}

export default HarvestingContext;
