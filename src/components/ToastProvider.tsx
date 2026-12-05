'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Check } from 'lucide-react';

export interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const TOAST_DURATION_MS = 2600;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearExistingTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const showToast = useCallback(
    (message: string) => {
      clearExistingTimer();
      setToastMessage(message);
      timeoutRef.current = setTimeout(() => {
        setToastMessage(null);
        timeoutRef.current = null;
      }, TOAST_DURATION_MS);
    },
    [clearExistingTimer]
  );

  useEffect(() => {
    return () => {
      clearExistingTimer();
    };
  }, [clearExistingTimer]);

  const value = useMemo<ToastContextValue>(
    () => ({
      showToast,
    }),
    [showToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex max-w-sm items-center justify-end"
      >
        {toastMessage !== null && (
          <div
            role="status"
            className="cut-card-sm pointer-events-auto flex items-center gap-2.5 border border-zinc-300 border-l-2 border-l-emerald-500 bg-white py-2.5 pl-3.5 pr-5 font-mono text-xs tracking-wide text-zinc-900 shadow-lg transition-all dark:border-emerald-500/35 dark:border-l-emerald-500 dark:bg-[#111111] dark:text-zinc-100"
          >
            <Check
              className="h-3.5 w-3.5 shrink-0 text-emerald-500"
              aria-hidden="true"
            />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
