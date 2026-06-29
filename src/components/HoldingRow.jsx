import { useState, useEffect, useRef } from 'react';
import Tooltip from './Tooltip';
import { abbreviateNumber, fullNumber, formatHolding } from '../utils/numberFormat';

function getInitialsColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = Math.abs(hash % 360);
  return `hsl(${h}, 60%, 40%)`;
}

function CheckboxPop({ checked, onClick, animatePop }) {
  const [ripples, setRipples] = useState([]);

  const handleCheckboxClick = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now() + Math.random(),
      x,
      y,
      isCheck: !checked,
    };
    
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 400);
    
    onClick();
  };

  return (
    <div 
      className="relative flex items-center justify-center w-9 h-9 cursor-pointer"
      onClick={handleCheckboxClick}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-effect absolute"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            backgroundColor: r.isCheck ? '#2563eb' : '#ef4444',
          }}
        />
      ))}

      <div
        role="checkbox"
        aria-checked={checked}
        className={`w-[18px] h-[18px] rounded border transition-all duration-200 flex items-center justify-center ${
          checked
            ? 'bg-[#2563eb] border-[#2563eb]'
            : 'border-[#475569] bg-transparent hover:border-[#2563eb]'
        } ${animatePop ? 'animate-checkbox-pop' : ''}`}
        style={{ borderWidth: '1.5px' }}
      >
        {checked && (
          <span className="text-white text-xs select-none" style={{ fontSize: '10px' }}>✓</span>
        )}
      </div>
    </div>
  );
}

export default function HoldingRow({ holding, isSelected, onToggle, isLast }) {
  const [imgError, setImgError] = useState(false);
  const [animatePop, setAnimatePop] = useState(false);

  const prevSelected = useRef(isSelected);

  useEffect(() => {
    if (prevSelected.current !== isSelected) {
      setAnimatePop(true);
      const timer = setTimeout(() => setAnimatePop(false), 200);
      prevSelected.current = isSelected;
      return () => clearTimeout(timer);
    }
  }, [isSelected]);

  const initials = holding.coin
    .replace(/[^A-Za-z0-9]/g, '')
    .substring(0, 2)
    .toUpperCase();

  const handleRowClick = () => {
    onToggle();
  };

  return (
    <tr
      className="cursor-pointer transition-all duration-200 select-none group"
      style={{
        height: '64px',
        backgroundColor: isSelected 
          ? 'var(--bg-row-selected)' 
          : 'transparent',
        borderBottom: isLast ? 'none' : '1px solid var(--border-dark)',
        borderLeft: isSelected 
          ? '3px solid var(--blue-primary)' 
          : '3px solid transparent',
      }}
      onClick={handleRowClick}
      onMouseEnter={(e) => {
        if (!isSelected) {
          e.currentTarget.style.backgroundColor = 'var(--bg-row-hover)';
          e.currentTarget.style.borderLeft = '3px solid rgba(37, 99, 235, 0.3)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isSelected) {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.borderLeft = '3px solid transparent';
        }
      }}
    >
      {/* 1. Checkbox */}
      <td className="pl-[18px] w-12 py-3 text-left">
        <CheckboxPop
          checked={isSelected}
          onClick={onToggle}
          animatePop={animatePop}
        />
      </td>

      {/* 2. Asset */}
      <td className="px-4 py-3 text-left">
        <div className="flex items-center gap-3">
          {!imgError ? (
            <img
              src={holding.logo}
              alt={holding.coin}
              className="w-9 h-9 rounded-full bg-dark-500 flex-shrink-0 object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div 
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
              style={{ backgroundColor: getInitialsColor(holding.coin) }}
            >
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <div className="text-sm font-medium text-white leading-snug">{holding.coin}</div>
            <div className="text-xs text-gray-500 truncate max-w-[160px] leading-snug">
              {holding.coinName}
            </div>
          </div>
        </div>
      </td>

      {/* 3. Holdings / Avg Buy Price */}
      <td className="px-4 py-3 text-left">
        <div className="text-[13px] text-white font-normal leading-snug">
          {formatHolding(holding.totalHolding)} {holding.coin}
        </div>
        <div className="text-xs text-gray-500 leading-snug">
          {abbreviateNumber(holding.averageBuyPrice)}/{holding.coin}
        </div>
      </td>

      {/* 4. Current Price */}
      <td className="px-4 py-3 text-right">
        <Tooltip text={fullNumber(holding.currentPrice)}>
          <span className="text-[13px] text-white font-normal">
            {abbreviateNumber(holding.currentPrice)}
          </span>
        </Tooltip>
      </td>

      {/* 5. Short-Term Gain */}
      <td className="px-4 py-3 text-right">
        <div className="flex flex-col items-end">
          <Tooltip text={fullNumber(holding.stcg.gain)}>
            <span className={`text-[13px] font-bold leading-snug ${holding.stcg.gain >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
              {abbreviateNumber(holding.stcg.gain)}
            </span>
          </Tooltip>
          <span className="text-xs text-gray-500 leading-snug">
            {formatHolding(holding.stcg.balance)} {holding.coin}
          </span>
        </div>
      </td>

      {/* 6. Long-Term Gain */}
      <td className="px-4 py-3 text-right">
        <div className="flex flex-col items-end">
          {holding.ltcg.gain !== 0 ? (
            <Tooltip text={fullNumber(holding.ltcg.gain)}>
              <span className={`text-[13px] font-bold leading-snug ${holding.ltcg.gain >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                {abbreviateNumber(holding.ltcg.gain)}
              </span>
            </Tooltip>
          ) : (
            <span className="text-[13px] font-bold text-gray-500 leading-snug">
              {abbreviateNumber(holding.ltcg.gain)}
            </span>
          )}
          <span className="text-xs text-gray-500 leading-snug">
            {formatHolding(holding.ltcg.balance)} {holding.coin}
          </span>
        </div>
      </td>

      {/* 7. Amount to Sell */}
      <td className="px-6 py-3 text-right">
        {isSelected ? (
          <div className="animate-slide-in-right text-[13px] text-white font-medium">
            {formatHolding(holding.totalHolding)} {holding.coin}
          </div>
        ) : (
          <div className="text-[#475569] text-base text-center pr-4 font-normal">—</div>
        )}
      </td>
    </tr>
  );
}
