import { useState, useEffect, useRef } from 'react';

export default function useAnimatedValue(targetValue) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const animRef = useRef(null);
  const startRef = useRef(null);
  const fromRef = useRef(targetValue);

  useEffect(() => {
    const from = fromRef.current;
    const to = targetValue;
    if (from === to) return;
    
    cancelAnimationFrame(animRef.current);
    const duration = 400;
    
    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = from + (to - from) * eased;
      setDisplayValue(current);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        fromRef.current = to;
        startRef.current = null;
      }
    };
    
    startRef.current = null;
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [targetValue]);

  return displayValue;
}
