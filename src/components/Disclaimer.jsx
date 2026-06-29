import useInView from '../hooks/useInView';

export default function Disclaimer() {
  const [ref, isInView] = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`rounded-xl p-6 ${isInView ? 'animate-fadeInUp' : 'invisible-until-animate'}`}
      style={{
        background: '#13162a',
        borderTop: '1px solid #2d3148',
        borderLeft: '3px solid #f59e0b',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}>
          <span className="text-base">⚠️</span>
        </div>
        <h3 className="text-amber-400 font-semibold text-[15px]">Important Disclaimer</h3>
      </div>

      {/* Paragraphs */}
      <div className="space-y-3">
        <p className="text-gray-400 text-[13px] leading-relaxed">
          The information provided on this platform is for educational and informational purposes only and should not be construed as financial, tax, or investment advice. Tax Loss Harvesting involves complex tax rules and strategies that may not be suitable for all investors.
        </p>
        <p className="text-gray-400 text-[13px] leading-relaxed">
          The calculations shown are estimates based on the data provided and may not reflect your actual tax liability. Actual tax savings will depend on your individual tax situation, jurisdiction, applicable tax rates, and other factors. Short-term and long-term capital gains are taxed differently under Indian tax law.
        </p>
        <p className="text-gray-400 text-[13px] leading-relaxed">
          <strong className="text-gray-300">Wash Sale Rules:</strong> Re-purchasing the same or substantially identical asset within 30 days before or after the sale may disqualify the tax loss. Please consult a qualified tax professional or chartered accountant before making any investment decisions based on this tool.
        </p>
        <p className="text-gray-300 text-[13px] leading-relaxed italic" style={{ background: 'rgba(245,158,11,0.06)', padding: '10px 14px', borderRadius: '8px', border: '1px solid rgba(245,158,11,0.15)' }}>
          This tool does not constitute tax advice. Always verify calculations with a certified tax professional. Past performance and tax treatment are not indicative of future results.
        </p>
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-dark-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span className="text-gray-500 text-xs">
          © 2024 Tax Loss Harvesting Tool | Powered by KoinX
        </span>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-gray-500 border border-gray-700">
            📋 For Educational Use Only
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-gray-500 border border-gray-700">
            🔒 Your Data is Secure
          </span>
        </div>
      </div>
    </div>
  );
}
