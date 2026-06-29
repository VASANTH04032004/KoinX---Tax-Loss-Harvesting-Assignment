import { useState, useEffect, useRef } from 'react';

const STEPS = [
  {
    icon: '🔍',
    title: 'Identify Loss-Making Assets',
    body: 'We scan your portfolio to find assets currently trading below your average buy price — these are your harvesting candidates.',
  },
  {
    icon: '✂️',
    title: 'Sell to Realise the Loss',
    body: 'By selling these assets, you realise the loss on paper. This loss can now be used to offset your capital gains.',
  },
  {
    icon: '⚖️',
    title: 'Offset Capital Gains',
    body: 'Short-term losses offset short-term gains first. Long-term losses offset long-term gains. Remaining losses can offset the other type.',
  },
  {
    icon: '💰',
    title: 'Reduce Your Tax Liability',
    body: 'Your net taxable gains are now lower. The difference is real money saved on your tax bill — without changing your long-term portfolio strategy.',
  },
];

function StepCard({ step, index, isVisible }) {
  return (
    <div
      className="relative bg-dark-700 border border-dark-500 rounded-xl p-5 transition-all duration-300 hover:border-blue-500 hover:-translate-y-1"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.5s ease ${index * 150}ms`,
        boxShadow: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(59,130,246,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Step number badge */}
      <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
        {index + 1}
      </div>

      {/* Icon circle */}
      <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 border border-blue-500" style={{ background: 'rgba(59,130,246,0.15)' }}>
        <span className="text-xl">{step.icon}</span>
      </div>

      <h4 className="text-white font-semibold text-sm mb-2">{step.title}</h4>
      <p className="text-gray-400 text-xs leading-relaxed">{step.body}</p>
    </div>
  );
}

function AnimatedArrow() {
  return (
    <div className="hidden md:flex items-center justify-center w-12 flex-shrink-0">
      <div className="relative w-full h-0.5" style={{ borderTop: '2px dashed #2d3148' }}>
        <div
          className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-blue-500"
          style={{
            boxShadow: '0 0 8px rgba(59,130,246,0.8)',
            animation: 'travel-dot 2s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [expanded, setExpanded] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!expanded) {
      setCardsVisible(false);
      return;
    }
    const timer = setTimeout(() => setCardsVisible(true), 300);
    return () => clearTimeout(timer);
  }, [expanded]);

  return (
    <div id="how-it-works">
      {/* Toggle button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-blue-400 transition-all duration-200 hover:bg-blue-500/15"
        style={{
          border: '1px solid #3b82f6',
          background: 'rgba(59,130,246,0.08)',
        }}
      >
        <span>💡</span>
        <span>How does Tax Loss Harvesting work?</span>
        <span className="transition-transform duration-300" style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          ▾
        </span>
      </button>

      {/* Expandable content */}
      <div
        ref={contentRef}
        className={`how-it-works-content ${expanded ? 'expanded' : ''}`}
        style={{ marginTop: expanded ? '20px' : '0' }}
      >
        {/* Desktop: row with arrows. Mobile: 2x2 grid */}
        <div className="hidden md:flex items-stretch">
          {STEPS.map((step, i) => (
            <div key={i} className="contents">
              <div className="flex-1">
                <StepCard step={step} index={i} isVisible={cardsVisible} />
              </div>
              {i < STEPS.length - 1 && <AnimatedArrow />}
            </div>
          ))}
        </div>

        {/* Mobile: 2x2 grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {STEPS.map((step, i) => (
            <StepCard key={i} step={step} index={i} isVisible={cardsVisible} />
          ))}
        </div>
      </div>
    </div>
  );
}
