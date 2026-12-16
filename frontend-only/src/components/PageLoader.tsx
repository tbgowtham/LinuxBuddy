import { Terminal } from 'lucide-react';

interface PageLoaderProps {
  message?: string;
}

export function PageLoader({ message = 'Booting Linux Buddy workspace...' }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 text-neutral-950 dark:bg-neutral-950 dark:text-white"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Emerald Orbit Rings */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span className="animate-orbit-pulse absolute inset-0 rounded-3xl border-2 border-emerald-500/40 bg-emerald-500/10" />
          <span className="absolute inset-1 animate-spin rounded-3xl border-2 border-transparent border-t-emerald-600 border-r-neutral-950 dark:border-r-emerald-400" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-950 text-emerald-400 shadow-lg">
            <Terminal className="h-8 w-8" />
          </div>
        </div>

        {/* Brand & Status */}
        <div className="mt-6 text-center">
          <h2 className="text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
            Linux <span className="text-emerald-600">Buddy</span>
          </h2>
          <p className="mt-1 font-mono text-xs font-medium text-neutral-500 dark:text-neutral-400">{message}</p>
        </div>

        {/* Animated Progress Sweep Bar */}
        <div className="mt-5 h-1.5 w-56 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
          <div className="animate-boot-sweep h-full w-24 rounded-full bg-gradient-to-r from-neutral-950 via-emerald-600 to-emerald-400" />
        </div>
      </div>
    </div>
  );
}

