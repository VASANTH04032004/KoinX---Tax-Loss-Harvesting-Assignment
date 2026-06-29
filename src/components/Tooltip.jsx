import { useState, useRef } from 'react';

export default function Tooltip({ text, children }) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);
  
  const show = () => { 
    timerRef.current = setTimeout(() => setVisible(true), 200); 
  };
  const hide = () => { 
    clearTimeout(timerRef.current); 
    setVisible(false); 
  };
  
  return (
    <div 
      className="inline-block relative"
      onMouseEnter={show} 
      onMouseLeave={hide}
    >
      {children}
      {visible && (
        <div 
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-[#1e2a3a] border border-[#2d3f55] rounded px-2 py-1 text-xs text-white whitespace-nowrap z-[100] pointer-events-none animate-tooltip-fade-in"
        >
          {text}
        </div>
      )}
    </div>
  );
}
