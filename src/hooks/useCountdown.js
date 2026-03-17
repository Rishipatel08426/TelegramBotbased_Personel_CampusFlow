import { useEffect, useMemo, useState } from 'react';

function getRemaining(deadline) {
  const difference = new Date(deadline).getTime() - Date.now();
  const safeDiff = Math.max(difference, 0);
  const totalSeconds = Math.floor(safeDiff / 1000);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: safeDiff,
    hours,
    minutes,
    seconds,
    completed: difference <= 0,
  };
}

export function useCountdown(deadline) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    // One shared second-based tick is enough for the live countdown UI.
    const interval = setInterval(() => setTick((value) => value + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return useMemo(() => getRemaining(deadline), [deadline, tick]);
}
