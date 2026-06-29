import { useEffect, useRef } from 'react';

export default function HowItWorksPopover({ isOpen, onClose, anchorRef }) {
  const popoverRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target)
      ) {
        onClose();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose, anchorRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={popoverRef}
      className="absolute top-full mt-2 left-1/2 md:left-auto md:-right-8 transform -translate-x-1/2 md:translate-x-0 w-[320px] bg-white rounded-lg p-4 shadow-[0_8px_24px_rgba(0,0,0,0.4)] text-[#111827] z-[1000] border border-gray-200 pointer-events-auto"
      style={{
        animation: 'tooltipFadeIn 150ms ease-out forwards',
      }}
    >
      {/* Upward pointing triangle caret */}
      <div 
        className="absolute bottom-full left-1/2 md:left-auto md:right-16 transform -translate-x-1/2 md:translate-x-0 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"
        style={{ marginBottom: '-1px' }}
      ></div>

      <div className="text-xs space-y-3 font-normal leading-relaxed">
        <ul className="list-disc pl-4 space-y-2">
          <li>See your capital gains for FY 2024-25 in the left card</li>
          <li>Check boxes for assets you plan on selling to reduce your tax liability</li>
          <li>Instantly see your updated tax liability in the right card</li>
        </ul>
        <p className="mt-3 pt-2 border-t border-gray-100">
          <strong className="font-bold">Pro tip:</strong> Experiment with different combinations of your holdings to optimize your tax liability
        </p>
      </div>
    </div>
  );
}
