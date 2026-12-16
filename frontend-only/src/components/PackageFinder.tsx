import {
  Archive,
  Check,
  Download,
  ExternalLink,
  Layers,
  Loader2,
  MousePointerClick,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api, downloadScriptFile } from '../localEngine';
import type { Distro, LinuxPackage, PackageBundle, PackageScriptResponse } from '../types';
import { TerminalBlock } from './TerminalBlock';
import { useToast } from './ToastProvider';

interface PackageFinderProps {
  packages: LinuxPackage[];
  packageBundles: PackageBundle[];
  distros: Distro[];
  activeDistroId: string;
  onSelectDistro: (id: string) => void;
}

export function PackageFinder({
  packages,
  packageBundles,
  distros,
  activeDistroId,
  onSelectDistro,
}: PackageFinderProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sourceMode, setSourceMode] = useState<'auto' | 'flatpak' | 'snap'>('auto');
  const [selectedIds, setSelectedIds] = useState<string[]>(['vlc', 'git', 'python', 'vscode', 'gimp']);
  const [loading, setLoading] = useState(false);
  const [downloadingFmt, setDownloadingFmt] = useState<'run' | 'deb' | 'zip' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scriptData, setScriptData] = useState<PackageScriptResponse | null>(null);
  const { notify } = useToast();

  const activeDistro = useMemo(
    () => distros.find((d) => d.id === activeDistroId) || distros[0],
    [distros, activeDistroId]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(packages.map((p) => p.category)))],
    [packages]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchCat = category === 'All' || pkg.category === category;
      const matchQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.id.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [packages, category, query]);

  const togglePackage = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applyBundle = (bundle: PackageBundle) => {
    setSelectedIds((prev) => Array.from(new Set([...prev, ...bundle.packageIds])));
    notify('success', `Added ${bundle.name}`, `${bundle.packageIds.length} applications merged into your installer.`);
  };

  useEffect(() => {
    if (selectedIds.length === 0) {
      setScriptData(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .buildPackageScript(selectedIds, activeDistroId, sourceMode)
      .then((res) => {
        if (!cancelled) setScriptData(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Could not build script.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedIds, activeDistroId, sourceMode]);

  const handleDownloadInstaller = async (fmt: 'run' | 'deb' | 'zip') => {
    setDownloadingFmt(fmt);
    setError(null);
    try {
      await api.downloadInstaller(fmt, selectedIds, activeDistroId, sourceMode);
      notify('success', `Downloaded .${fmt} installer`, `Built for ${activeDistro.name} with ${selectedIds.length} app(s).`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : `Failed to download .${fmt} installer.`;
      setError(msg);
      notify('error', 'Installer download failed', msg);
    } finally {
      setDownloadingFmt(null);
    }
  };

  return (
    <div className="min-w-0 space-y-6 animate-fade-up">
      {/* Header & Controls */}
      <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{packages.length} Verified Official Repositories & Flathub IDs</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-neutral-950 dark:text-white">
              Linux Package Finder (LPF)
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Select multiple applications or starter bundles to generate a verified, distribution-specific installer.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={activeDistroId}
              onChange={(e) => onSelectDistro(e.target.value)}
              aria-label="Target Linux Distribution"
              className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm font-semibold text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
            >
              {distros.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.packageManager.toUpperCase()})
                </option>
              ))}
            </select>

            <div className="inline-flex flex-wrap rounded-xl border border-neutral-300 bg-neutral-50 p-1 dark:border-neutral-700 dark:bg-neutral-950">
              {(
                [
                  { id: 'auto', label: 'Official Native' },
                  { id: 'flatpak', label: 'Prefer Flatpak' },
                  { id: 'snap', label: 'Prefer Snap' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSourceMode(m.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    sourceMode === m.id
                      ? 'bg-neutral-950 text-white dark:bg-emerald-600'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Starter Bundles */}
        {packageBundles.length > 0 && (
          <div className="mt-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
              <Layers className="h-3.5 w-3.5 text-emerald-600" />
              <span>Quick Starter Bundles (One-Click Add)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {packageBundles.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => applyBundle(b)}
                  title={b.description}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-900 transition hover:border-emerald-600 hover:bg-neutral-950 hover:text-white cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                >
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{b.name}</span>
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                    +{b.packageIds.length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search + Category Pills */}
        <div className="mt-4 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-lg min-w-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search VLC, Git, VS Code, Docker, OBS..."
                className="w-full rounded-xl border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span>Showing {filtered.length} of {packages.length} apps</span>
              {filtered.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIds((prev) => Array.from(new Set([...prev, ...filtered.map((p) => p.id)])))
                  }
                  className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1 font-semibold text-neutral-800 hover:border-emerald-600 hover:text-emerald-700 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                >
                  Select Visible
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-emerald-600 text-white'
                    : 'border border-neutral-200 bg-white text-neutral-700 hover:border-emerald-600 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Split: Package Catalog + Generated Script Panel */}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* Package Grid */}
        <div className="min-w-0 grid gap-4 sm:grid-cols-2 content-start">
          {filtered.map((pkg) => {
            const isSelected = selectedIds.includes(pkg.id);
            const pm = activeDistro.packageManager;
            const availableSources = [
              pkg.packages[pm] ? pm.toUpperCase() : null,
              pkg.packages.flatpak ? 'Flatpak' : null,
              pkg.packages.snap ? 'Snap' : null,
            ].filter(Boolean) as string[];

            return (
              <div
                key={pkg.id}
                onClick={() => togglePackage(pkg.id)}
                className={`min-w-0 flex cursor-pointer flex-col justify-between rounded-2xl border p-4 transition ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600 dark:border-emerald-500 dark:bg-emerald-950/20'
                    : 'border-neutral-200 bg-white hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        {pkg.category}
                      </span>
                      <h3 className="mt-0.5 text-base font-bold text-neutral-950 dark:text-white">{pkg.name}</h3>
                    </div>
                    <button
                      type="button"
                      aria-label={`Select ${pkg.name}`}
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-neutral-300 bg-white text-transparent dark:border-neutral-600 dark:bg-neutral-950'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {pkg.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200/80 pt-3 dark:border-neutral-800">
                  <div className="flex flex-wrap gap-1">
                    {availableSources.map((src) => (
                      <span
                        key={src}
                        className="rounded bg-neutral-950 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                  <a
                    href={pkg.website}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-600 hover:text-emerald-700 dark:text-neutral-400"
                  >
                    <span>Official</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Script Builder Sidebar */}
        <div className="min-w-0 xl:sticky xl:top-24 xl:self-start space-y-4">
          <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Package className="h-5 w-5 shrink-0 text-emerald-600" />
                <h2 className="truncate text-base font-bold text-neutral-950 dark:text-white">
                  Combined Installer ({selectedIds.length})
                </h2>
              </div>
              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {selectedIds.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-500 dark:border-neutral-700">
                Select applications or a Starter Bundle on the left to generate a verified installation script for{' '}
                <span className="font-semibold text-neutral-900 dark:text-white">{activeDistro.name}</span>.
              </div>
            ) : loading ? (
              <div className="mt-6 flex items-center justify-center gap-2 py-8 text-sm text-neutral-500">
                <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                <span>Building verified script...</span>
              </div>
            ) : error ? (
              <div className="animate-error-shake mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-medium text-red-700">{error}</div>
            ) : scriptData ? (
              <div className="mt-4 min-w-0 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedIds.map((id) => {
                    const app = packages.find((p) => p.id === id);
                    if (!app) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => togglePackage(id)}
                        className="inline-flex items-center gap-1 rounded-full bg-neutral-950 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-600 cursor-pointer"
                        title="Click to remove"
                      >
                        <span>{app.name}</span>
                        <span className="text-emerald-400">×</span>
                      </button>
                    );
                  })}
                </div>

                <TerminalBlock
                  code={scriptData.script}
                  label={`${scriptData.distro.name} setup script`}
                  downloadName={`linux-buddy-${scriptData.distro.id}-apps.sh`}
                />

                {/* One-Click Linux Installers */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2.5 dark:border-emerald-900 dark:bg-emerald-950/20">
                  <div className="flex items-center gap-2">
                    <MousePointerClick className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
                      One-Click Linux Installers (GUI Wizard)
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                    Linux equivalents to <code className="font-mono">.exe/.msi</code> that prompt for your password and install everything automatically:
                  </p>

                  <div className="grid gap-2">
                    <button
                      type="button"
                      disabled={downloadingFmt !== null}
                      onClick={() => void handleDownloadInstaller('run')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                    >
                      {downloadingFmt === 'run' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <MousePointerClick className="h-4 w-4 text-emerald-400" />
                      )}
                      <span>Download GUI Setup Wizard (.run — All 8 Distros)</span>
                    </button>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        disabled={downloadingFmt !== null}
                        onClick={() => void handleDownloadInstaller('zip')}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                      >
                        {downloadingFmt === 'zip' ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Archive className="h-3.5 w-3.5" />
                        )}
                        <span>All-in-One Bundle (.zip)</span>
                      </button>

                      <button
                        type="button"
                        disabled={downloadingFmt !== null}
                        onClick={() => void handleDownloadInstaller('deb')}
                        title="Native Debian/Ubuntu/Mint/Pop!_OS package (opens in Software Center like .msi)"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-900 bg-white px-3 py-2 text-xs font-bold text-neutral-950 transition hover:bg-neutral-950 hover:text-white disabled:opacity-60 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                      >
                        {downloadingFmt === 'deb' ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Package className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                        <span>Native .deb (Ubuntu/Mint)</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        downloadScriptFile(`linux-buddy-${scriptData.distro.id}-apps.sh`, scriptData.script)
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 transition hover:border-emerald-600 hover:text-emerald-700 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                    >
                      <Download className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Download Terminal Script (.sh)</span>
                    </button>
                  </div>
                </div>

                {scriptData.instructions.length > 0 && (
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                      How to Run
                    </h3>
                    <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-neutral-700 dark:text-neutral-300">
                      {scriptData.instructions.map((ins, idx) => (
                        <li key={idx}>{ins}</li>
                      ))}
                      <li className="break-words">
                        Make executable:{' '}
                        <code className="font-mono break-all">
                          chmod +x linux-buddy-{scriptData.distro.id}-apps.sh && ./linux-buddy-{scriptData.distro.id}-apps.sh
                        </code>
                      </li>
                    </ol>
                  </div>
                )}

                {scriptData.warnings.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    <p className="font-bold">Distro Notes:</p>
                    <ul className="mt-1 list-disc space-y-1 pl-4">
                      {scriptData.warnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
