import { ArrowLeft, Compass, Home, Package, Terminal } from 'lucide-react';
import type { ModuleId } from '../types';

interface NotFoundPageProps {
  missingPath: string;
  onNavigate: (module: ModuleId) => void;
}

export function NotFoundPage({ missingPath, onNavigate }: NotFoundPageProps) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12 animate-fade-up">
      <div className="w-full max-w-xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        {/* Animated 404 Terminal Badge */}
        <div className="mx-auto flex flex-col items-center">
          <div className="relative flex h-24 w-24 items-center justify-center">
            <span className="animate-orbit-pulse absolute inset-0 rounded-full border-2 border-emerald-500/35 bg-emerald-500/10" />
            <div className="animate-error-shake relative flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-950 text-emerald-400 shadow-md">
              <Compass className="h-8 w-8" />
            </div>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
            <span>ERROR 404 • PAGE NOT FOUND</span>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          Route Not Found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          The page <code className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs font-semibold text-neutral-900 dark:bg-neutral-800 dark:text-emerald-300">{missingPath}</code> does not exist in Linux Buddy. Use the quick links below to jump right back into your workspace.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
          >
            <Home className="h-4 w-4 text-emerald-400" />
            <span>Back to Dashboard</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('commands')}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
          >
            <Terminal className="h-4 w-4" />
            <span>Command Generator</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('packages')}
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-emerald-600 hover:text-emerald-700 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
          >
            <Package className="h-4 w-4 text-emerald-600" />
            <span>Package Finder</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.history.back()}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-emerald-700 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Go back to previous page</span>
        </button>
      </div>
    </div>
  );
}

