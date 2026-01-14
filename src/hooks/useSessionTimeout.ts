import { useState, useEffect, useCallback, useRef } from 'react';

const TIMEOUT_DURATION = 30 * 60 * 1000; // 30 minutes
const WARNING_DURATION = 5 * 60 * 1000; // 5 minutes before timeout

interface UseSessionTimeoutOptions {
  onWarning?: () => void;
  onTimeout?: () => void;
}

export const useSessionTimeout = (options: UseSessionTimeoutOptions = {}) => {
  const [showWarning, setShowWarning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(TIMEOUT_DURATION);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const warningRef = useRef<NodeJS.Timeout>();
  const intervalRef = useRef<NodeJS.Timeout>();

  const resetTimer = useCallback(() => {
    setShowWarning(false);
    setTimeRemaining(TIMEOUT_DURATION);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (warningRef.current) clearTimeout(warningRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);

    // Set warning timer
    warningRef.current = setTimeout(() => {
      setShowWarning(true);
      options.onWarning?.();

      // Start countdown
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          const newTime = prev - 1000;
          if (newTime <= 0) {
            if (intervalRef.current) clearInterval(intervalRef.current);
          }
          return newTime;
        });
      }, 1000);
    }, TIMEOUT_DURATION - WARNING_DURATION);

    // Set timeout timer
    timeoutRef.current = setTimeout(() => {
      options.onTimeout?.();
    }, TIMEOUT_DURATION);
  }, [options]);

  useEffect(() => {
    resetTimer();

    // Reset on user activity
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'click'];
    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (warningRef.current) clearTimeout(warningRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [resetTimer]);

  const extendSession = useCallback(() => {
    resetTimer();
  }, [resetTimer]);

  const logout = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (warningRef.current) clearTimeout(warningRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    options.onTimeout?.();
  }, [options]);

  return {
    showWarning,
    timeRemaining,
    extendSession,
    logout,
  };
};
