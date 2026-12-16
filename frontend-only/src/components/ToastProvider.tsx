import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { createContext, useCallback, useContext, useState } from 'react';

export type ToastKind = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  kind: ToastKind;
  title: string;
  message?: string;
}

interface ToastContextValue {
  notify: (kind: ToastKind, title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextValue>({
  notify: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (kind: ToastKind, title: string, message?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, kind, title, message }]);
      setTimeout(() => {
        dismiss(id);
      }, 3600);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}

      {/* Toast Stack with Unique Animations per Type */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      >
        {toasts.map((t) => {
          const isError = t.kind === 'error';
          const isSuccess = t.kind === 'success';
          const isWarn = t.kind === 'warning';

          const animClass = isError
            ? 'animate-error-shake'
            : isSuccess
            ? 'animate-toast-success'
            : isWarn
            ? 'animate-toast-warning'
            : 'animate-toast-info';

          const borderStyle = isError
            ? 'border-red-500 bg-white text-neutral-950 dark:border-red-700 dark:bg-neutral-900 dark:text-white'
            : isSuccess
            ? 'border-emerald-600 bg-neutral-950 text-white dark:border-emerald-500'
            : isWarn
            ? 'border-amber-500 bg-white text-neutral-950 dark:border-amber-700 dark:bg-neutral-900 dark:text-white'
            : 'border-neutral-900 bg-white text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white';

          return (
            <div
              key={t.id}
              role={isError ? 'alert' : 'status'}
              className={`pointer-events-auto relative overflow-hidden rounded-2xl border-2 p-3.5 shadow-xl ${animClass} ${borderStyle}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {isSuccess && <CheckCircle2 className="animate-check-pop h-5 w-5 text-emerald-400" />}
                  {isError && <AlertCircle className="h-5 w-5 text-red-600" />}
                  {isWarn && <AlertTriangle className="h-5 w-5 text-amber-500" />}
                  {t.kind === 'info' && <Info className="h-5 w-5 text-emerald-600" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold">{t.title}</p>
                  {t.message && (
                    <p
                      className={`mt-0.5 text-[11px] leading-snug ${
                        isSuccess ? 'text-neutral-300' : 'text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {t.message}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  className="shrink-0 rounded-lg p-1 opacity-70 transition hover:opacity-100 cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              {/* Countdown progress bar */}
              <div
                className={`animate-toast-timer absolute bottom-0 left-0 h-0.5 ${
                  isError
                    ? 'bg-red-500'
                    : isSuccess
                    ? 'bg-emerald-400'
                    : isWarn
                    ? 'bg-amber-500'
                    : 'bg-emerald-600'
                }`}
              />
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

