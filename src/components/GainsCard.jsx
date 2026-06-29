import { useState, useEffect, useRef } from 'react';
import useAnimatedValue from '../hooks/useAnimatedValue';
import { fullNumber } from '../utils/numberFormat';

function FlashingValue({ value, formatFn = fullNumber, className = '', isAfter = false }) {
  const displayVal = isAfter ? useAnimatedValue(value) : value;
  const [flash, setFlash] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 600);
      prevValueRef.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <span className={`${flash ? 'animate-value-flash' : ''} transition-all duration-300 px-1 py-0.5 inline-block ${className}`}>
      {formatFn(displayVal)}
    </span>
  );
}

export default function GainsCard({ title, gains, variant = 'dark', preRealised = 0 }) {
  if (!gains) return null;

  const isDark = variant === 'dark';
  
  // Calculate nets
  const stcgNet = gains.stcg.profits - gains.stcg.losses;
  const ltcgNet = gains.ltcg.profits - gains.ltcg.losses;
  const realised = gains.realised; // stcgNet + ltcgNet

  // Savings calculation (preRealised - realised)
  const savings = preRealised - realised;
  const showSavings = !isDark && savings > 0;

  // Formatting net gains text color
  const getNetColor = (netVal) => {
    if (isDark) {
      if (netVal > 0) return 'text-[#22c55e]'; // green
      if (netVal < 0) return 'text-[#ef4444]'; // red
      return 'text-white';
    } else {
      // After card text color rules:
      // Net Capital Gains: BRIGHTER white/yellow-white if positive; still white/dimmer for negative/zero
      if (netVal > 0) return 'text-white font-semibold';
      return 'text-[rgba(255,255,255,0.7)]';
    }
  };

  return (
    <div 
      className="rounded-xl p-6 transition-all duration-300 w-full md:w-[48%] flex-1 flex flex-col justify-between"
      style={{
        backgroundColor: isDark ? '#0f1623' : '#2563eb',
        border: isDark ? '1px solid #1e2a3a' : 'none',
      }}
    >
      <div>
        {/* Row 1: Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-white font-bold text-base">
            {title}
          </h3>
        </div>

        {/* Row 2: Column Headers */}
        <div className="grid grid-cols-3 gap-4 mt-4 text-right">
          <div></div>
          <div className="text-[13px]" style={{ color: isDark ? '#94a3b8' : 'rgba(255,255,255,0.7)' }}>
            Short-term
          </div>
          <div className="text-[13px]" style={{ color: isDark ? '#94a3b8' : 'rgba(255,255,255,0.7)' }}>
            Long-term
          </div>
        </div>

        {/* Row 3: Profits */}
        <div className="grid grid-cols-3 gap-4 py-3 border-b border-t mt-2" style={{ borderColor: isDark ? '#1e2a3a' : 'rgba(255,255,255,0.2)' }}>
          <div className="text-white text-sm font-normal text-left flex items-center">Profits</div>
          <div className="text-right text-sm text-white font-normal">
            <FlashingValue value={gains.stcg.profits} isAfter={!isDark} />
          </div>
          <div className="text-right text-sm text-white font-normal">
            <FlashingValue value={gains.ltcg.profits} isAfter={!isDark} />
          </div>
        </div>

        {/* Row 4: Losses */}
        <div className="grid grid-cols-3 gap-4 py-3 border-b" style={{ borderColor: isDark ? '#1e2a3a' : 'rgba(255,255,255,0.2)' }}>
          <div className="text-white text-sm font-normal text-left flex items-center">Losses</div>
          <div className="text-right text-sm text-white font-normal">
            <FlashingValue value={gains.stcg.losses} isAfter={!isDark} />
          </div>
          <div className="text-right text-sm text-white font-normal">
            <FlashingValue value={gains.ltcg.losses} isAfter={!isDark} />
          </div>
        </div>

        {/* Row 5: Net Capital Gains */}
        <div className="grid grid-cols-3 gap-4 py-3">
          <div className="text-white text-sm font-normal text-left flex items-center">Net Capital Gains</div>
          <div className={`text-right text-sm font-medium ${getNetColor(stcgNet)}`}>
            <FlashingValue value={stcgNet} isAfter={!isDark} />
          </div>
          <div className={`text-right text-sm font-medium ${getNetColor(ltcgNet)}`}>
            <FlashingValue value={ltcgNet} isAfter={!isDark} />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div>
        <div className="border-t pt-4 mt-4" style={{ borderColor: isDark ? '#1e2a3a' : 'rgba(255,255,255,0.2)' }}>
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-[15px]">
              {isDark ? 'Realised Capital Gains:' : 'Effective Capital Gains:'}
            </span>
            <div className={`text-[18px] font-bold ${isDark ? (realised > 0 ? 'text-[#22c55e]' : realised < 0 ? 'text-[#ef4444]' : 'text-white') : 'text-white'}`}>
              <FlashingValue value={realised} isAfter={!isDark} />
            </div>
          </div>
        </div>

        {/* Savings Line (conditional) */}
        {showSavings && (
          <div className="animate-savings-slide-in mt-4 pt-3 border-t border-white/20 text-white text-[13px] font-normal leading-tight">
            🎉 Your taxable capital gains are reduced by:{' '}
            <strong className="font-bold">
              <FlashingValue value={savings} isAfter={!isDark} />
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}
