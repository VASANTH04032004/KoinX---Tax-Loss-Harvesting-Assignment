import { useState, useMemo } from 'react';
import { useHarvesting } from '../context/HarvestingContext';
import HoldingRow from './HoldingRow';

function HeaderCheckbox({ status, onClick }) {
  return (
    <div 
      role="checkbox"
      aria-checked={status === 'all'}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`w-[18px] h-[18px] rounded border transition-all duration-200 flex items-center justify-center cursor-pointer select-none ${
        status === 'none' 
          ? 'border-[#475569] bg-transparent hover:border-[#2563eb]' 
          : 'bg-[#2563eb] border-[#2563eb]'
      }`}
      style={{ borderWidth: '1.5px' }}
    >
      {status === 'all' && (
        <span className="text-white text-xs select-none" style={{ fontSize: '10px' }}>✓</span>
      )}
      {status === 'some' && (
        <span className="text-white text-xs font-bold select-none" style={{ fontSize: '10px', marginTop: '-2.5px' }}>—</span>
      )}
    </div>
  );
}

export default function HoldingsTable() {
  const {
    holdings,
    selectedHoldings,
    toggleHolding,
    selectAll,
    deselectAll,
  } = useHarvesting();

  // Sorting state
  // isActive = true means user has clicked the short-term header
  // sortDirection: 'desc' | 'asc'
  const [isActiveSort, setIsActiveSort] = useState(false);
  const [sortDirection, setSortDirection] = useState('desc');
  const [showAll, setShowAll] = useState(false);

  // Compute sorted holdings
  const sortedHoldings = useMemo(() => {
    const list = holdings.map((h, i) => ({ ...h, originalIndex: i }));
    if (!isActiveSort) {
      // Default sort: by |stcg.gain| descending (highest absolute short-term gain first)
      return list.sort((a, b) => Math.abs(b.stcg.gain) - Math.abs(a.stcg.gain));
    } else {
      if (sortDirection === 'asc') {
        // asc: sort by actual stcg.gain ascending (most negative first)
        return list.sort((a, b) => a.stcg.gain - b.stcg.gain);
      } else {
        // desc: sort by actual stcg.gain descending (most positive first)
        return list.sort((a, b) => b.stcg.gain - a.stcg.gain);
      }
    }
  }, [holdings, isActiveSort, sortDirection]);

  // View All / Show Less slice
  const displayedHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, 5);

  // Header checkbox state determination
  const headerCheckboxStatus = useMemo(() => {
    if (holdings.length === 0) return 'none';
    if (selectedHoldings.size === 0) return 'none';
    if (selectedHoldings.size === holdings.length) return 'all';
    return 'some';
  }, [holdings, selectedHoldings]);

  const handleHeaderCheckboxClick = () => {
    if (headerCheckboxStatus === 'all') {
      deselectAll();
    } else {
      selectAll();
    }
  };

  const handleShortTermHeaderClick = () => {
    if (!isActiveSort) {
      setIsActiveSort(true);
      setSortDirection('desc'); // Default first click is desc
    } else {
      setSortDirection(prev => prev === 'desc' ? 'asc' : 'desc');
    }
  };

  return (
    <div className="space-y-4">
      {/* Table Header Section */}
      <div className="flex items-center justify-between">
        <h2 className="text-white text-lg font-bold">Holdings</h2>
      </div>

      {/* Table Container */}
      <div className="bg-[#0f1623] border border-[#1e2a3a] rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr className="bg-[#0a0f1a] border-b border-[#1e2a3a] h-11 select-none">
                {/* 1. Checkbox */}
                <th className="pl-[18px] w-12 text-left">
                  <HeaderCheckbox 
                    status={headerCheckboxStatus}
                    onClick={handleHeaderCheckboxClick}
                  />
                </th>

                {/* 2. Asset */}
                <th className="px-4 text-left text-[#64748b] text-[12px] font-bold uppercase tracking-wider">
                  Asset
                </th>

                {/* 3. Holdings / Avg Buy Price */}
                <th className="px-4 text-left text-[#64748b] text-[12px] font-bold uppercase tracking-wider">
                  <div className="flex flex-col text-left">
                    <span>Holdings</span>
                    <span className="text-[11px] font-medium normal-case text-gray-500 mt-0.5">Avg Buy Price</span>
                  </div>
                </th>

                {/* 4. Current Price */}
                <th className="px-4 text-right text-[#64748b] text-[12px] font-bold uppercase tracking-wider">
                  Current Price
                </th>

                {/* 5. Short-Term (Clickable for sort) */}
                <th 
                  className="px-4 text-right text-[#64748b] text-[12px] font-bold uppercase tracking-wider cursor-pointer hover:text-white transition-colors"
                  onClick={handleShortTermHeaderClick}
                >
                  <div className="flex items-center justify-end gap-1 select-none">
                    <span>Short-Term</span>
                    <span 
                      className="text-[10px] ml-1 transition-colors"
                      style={{ color: isActiveSort ? '#e2e8f0' : '#94a3b8' }}
                    >
                      {isActiveSort && sortDirection === 'asc' ? '▲' : '▼'}
                    </span>
                  </div>
                </th>

                {/* 6. Long-Term */}
                <th className="px-4 text-right text-[#64748b] text-[12px] font-bold uppercase tracking-wider">
                  Long-Term
                </th>

                {/* 7. Amount to Sell */}
                <th className="px-6 text-right text-[#64748b] text-[12px] font-bold uppercase tracking-wider">
                  Amount to Sell
                </th>
              </tr>
            </thead>
            <tbody>
              {displayedHoldings.map((holding, idx) => (
                <HoldingRow
                  key={holding.coin + '_' + holding.coinName}
                  holding={holding}
                  isSelected={selectedHoldings.has(holding.originalIndex)}
                  onToggle={() => toggleHolding(holding.originalIndex)}
                  isLast={idx === displayedHoldings.length - 1}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* View All / Show Less Centered Link at Bottom of Table */}
        {sortedHoldings.length > 5 && (
          <div className="border-t border-[#1e2a3a] py-3.5 text-center bg-[#0f1623]">
            <span
              onClick={() => setShowAll(prev => !prev)}
              className="text-[#60a5fa] hover:text-blue-400 text-[13px] font-medium underline cursor-pointer select-none"
            >
              {showAll ? 'Show Less' : 'View All'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
