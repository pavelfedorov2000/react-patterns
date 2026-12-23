import { useCallback, useEffect, useState } from 'react';

const TICK_MS = 1000;

/** Обратный отсчёт. Хук ничего не знает о разметке, поэтому подходит любому компоненту */
export const useCountdown = (duration: number) => {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const isRunning = secondsLeft > 0;

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => setSecondsLeft((prev) => prev - 1), TICK_MS);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const start = useCallback(() => setSecondsLeft(duration), [duration]);

  return { secondsLeft, isRunning, start };
};
