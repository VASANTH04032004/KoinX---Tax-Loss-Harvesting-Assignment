import { useState } from 'react';

export default function DisclaimerBanner() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="w-full bg-[#0f172a] border border-[#1e3a5f] rounded-lg cursor-pointer transition-all duration-300 select-none overflow-hidden"
      onClick={() => setIsOpen(!isOpen)}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <div className="flex items-center gap-2">
          {/* Info Icon in blue (#60a5fa) */}
          <span className="text-[#60a5fa] text-base font-semibold">ⓘ</span>
          <span className="text-white text-sm font-medium">
            Important Notes And Disclaimers
          </span>
        </div>
        
        {/* Chevron down rotation transition */}
        <span 
          className="text-gray-400 text-xs transition-transform duration-300 inline-block"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          ▼
        </span>
      </div>

      {/* Content Area with smooth max-height and padding transition */}
      <div 
        className="transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? '400px' : '0px',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-5 pb-4">
          <div className="border-t border-[#1e3a5f] pt-3 text-[#94a3b8] text-xs leading-relaxed space-y-2">
            <p className="font-semibold text-[#60a5fa] flex items-center gap-1.5 mb-2">
              ⚠️ Tax-loss harvesting involves selling assets at a loss to offset capital gains. The following important notes apply:
            </p>
            <ul className="list-disc pl-4 space-y-1.5">
              <li>This tool is for informational purposes only and does not constitute financial or tax advice.</li>
              <li>Harvesting losses may trigger the wash-sale rule — consult a tax advisor before acting.</li>
              <li>Capital gains calculations shown are estimates based on available data and may not reflect your actual tax liability.</li>
              <li>Past performance of assets is not indicative of future results.</li>
              <li>Short-term capital gains (held &lt; 1 year) are taxed at a higher rate than long-term gains.</li>
              <li>Always consult a qualified Chartered Accountant (CA) before making any financial decisions.</li>
              <li>KoinX does not guarantee the accuracy of tax calculations shown on this page.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
