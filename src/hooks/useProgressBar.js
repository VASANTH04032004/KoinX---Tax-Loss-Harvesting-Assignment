import { useState, useEffect, useRef } from 'react';

export default function useProgressBar(isLoading) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [complete, setComplete] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isLoading) {
      setVisible(true);
      setComplete(false);
      setProgress(0);

      // Simulate progress advancing to ~85%
      let current = 0;
      intervalRef.current = setInterval(() => {
        current += Math.random() * 15;
        if (current > 85) current = 85;
        setProgress(current);
      }, 200);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      // Complete the bar
      setProgress(100);
      setComplete(true);
      const timeout = setTimeout(() => {
        setVisible(false);
        setProgress(0);
        setComplete(false);
      }, 700);
      return () => clearTimeout(timeout);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isLoading]);

  return { progress, visible, complete };
}
