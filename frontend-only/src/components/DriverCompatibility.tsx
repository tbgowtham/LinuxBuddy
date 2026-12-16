import { Cpu, Info, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Distro, DriverEntry } from '../types';
import { TerminalBlock } from './TerminalBlock';

interface DriverCompatibilityProps {
  drivers: DriverEntry[];
  distros: Distro[];
  activeDistroId: string;
  onSelectDistro: (id: string) => void;
}

export function DriverCompatibility({
  drivers,
  distros,
  activeDistroId,
  onSelectDistro,
}: DriverCompatibilityProps) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const activeDistro = useMemo(
    () => distros.find((d) => d.id === activeDistroId) || distros[0],
    [distros, activeDistroId]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(drivers.map((d) => d.category)))],
    [drivers]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drivers.filter((d) => {
      const catOk = category === 'All' || d.category === category;
      const qOk = !q || d.hardware.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [drivers, category, query]);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>Hardware & Kernel Driver Matrix</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-neutral-950 dark:text-white">
              Hardware & Driver Compatibility
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Verified GPU, Wi-Fi, Audio, and Printer driver setups tailored for {activeDistro.name}.
            </p>
          </div>

          <select
            value={activeDistroId}
            onChange={(e) => onSelectDistro(e.target.value)}
            aria-label="Target Distribution"
            className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
          >
            {distros.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter NVIDIA, AMD, Intel, Wi-Fi, PipeWire..."
              className="w-full rounded-xl border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-neutral-950 text-white dark:bg-emerald-600'
                    : 'border border-neutral-200 bg-white text-neutral-700 hover:border-emerald-600 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {filtered.map((drv) => {
          const distroCmd = drv.commandsByDistro[activeDistro.id] || 'Check official distribution documentation.';
          return (
            <div
              key={drv.id}
              className="min-w-0 flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                    {drv.category}
                  </span>
                  <span className="rounded-lg bg-neutral-950 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                    {activeDistro.name}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-neutral-950 dark:text-white">{drv.hardware}</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{drv.summary}</p>

                <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
                  <span className="font-bold text-neutral-950 dark:text-white">Kernel Guidance: </span>
                  {drv.kernelNote}
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Recommended Setup ({activeDistro.name})
                  </span>
                  <TerminalBlock code={distroCmd} label={`${activeDistro.name} driver setup`} compact />
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Hardware Diagnostic Command
                  </span>
                  <TerminalBlock code={drv.diagnosticCmd} label="detect hardware" compact />
                </div>
              </div>

              {drv.tips.length > 0 && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                  <ul className="space-y-1">
                    {drv.tips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

