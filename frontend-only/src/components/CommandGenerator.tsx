import { AlertCircle, CheckCircle2, Download, Loader2, ShieldAlert, Sparkles, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api, downloadScriptFile } from '../localEngine';
import type { CommandResponse, Distro, LinuxPackage } from '../types';
import { TerminalBlock } from './TerminalBlock';
import { useToast } from './ToastProvider';

interface CommandGeneratorProps {
  distros: Distro[];
  activeDistroId: string;
  onSelectDistro: (id: string) => void;
  initialPrompt?: string;
  onPackagesUpdated?: (packages: LinuxPackage[]) => void;
}

const EXAMPLE_PROMPTS = [
  'Install VLC, Git and Python on Fedora.',
  'Install ffmpeg, jq and tmux on Ubuntu',
  'Update and upgrade all system packages',
  'Check open listening ports on port 8000',
];

export function CommandGenerator({
  distros,
  activeDistroId,
  onSelectDistro,
  initialPrompt,
  onPackagesUpdated,
}: CommandGeneratorProps) {
  const [prompt, setPrompt] = useState(initialPrompt || 'Install VLC, Git and Python on Fedora.');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CommandResponse | null>(null);
  const { notify } = useToast();

  const runGenerate = async (inputPrompt: string, distroId: string, showToast = false) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.generateCommand(inputPrompt, distroId);
      setResult(res);
      if (res.packages && onPackagesUpdated) {
        onPackagesUpdated(res.packages);
      }
      if (showToast) {
        notify('success', 'Command generated', `${res.distro.name} (${res.distro.packageManager.toUpperCase()})`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to generate command.';
      setError(msg);
      notify('error', 'Command error', msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const target = initialPrompt || prompt;
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
    void runGenerate(target, activeDistroId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runGenerate(prompt, activeDistroId, true);
  };

  const buildShellScript = (res: CommandResponse) =>
    [
      '#!/usr/bin/env bash',
      'set -euo pipefail',
      '',
      `# Linux Buddy — ${res.intent} (${res.distro.name})`,
      `# Prompt: ${prompt}`,
      '',
      res.command,
      '',
    ].join('\n');

  return (
    <div className="min-w-0 space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Natural-Language Terminal Translator</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-neutral-950 dark:text-white">
              Linux Command Generator
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Describe your task in plain English. Linux Buddy validates syntax against distribution-specific rules
              across APT, DNF, Pacman, Zypper, and Flathub.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
            <div className="min-w-0">
              <label htmlFor="cmd-prompt" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-400">
                What do you want to do?
              </label>
              <input
                id="cmd-prompt"
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Install VLC, Git and Python on Fedora."
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="cmd-distro" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-400">
                Target Distribution
              </label>
              <select
                id="cmd-distro"
                value={activeDistroId}
                onChange={(e) => {
                  onSelectDistro(e.target.value);
                  void runGenerate(prompt, e.target.value);
                }}
                className="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-3 text-sm font-semibold text-neutral-950 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
              >
                {distros.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.packageManager.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-neutral-500">Examples:</span>
              {EXAMPLE_PROMPTS.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => {
                    setPrompt(ex);
                    void runGenerate(ex, activeDistroId);
                  }}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 cursor-pointer dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                >
                  {ex}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Terminal className="h-4 w-4 text-emerald-400 dark:text-white" />}
              <span>{loading ? 'Generating...' : 'Generate Command'}</span>
            </button>
          </div>
        </form>

        {error && (
          <div className="animate-error-shake mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {result && (
        <div className="min-w-0 space-y-6">
          {/* Primary Output */}
          <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-neutral-950 px-2.5 py-1 text-xs font-bold text-emerald-400">
                  {result.distro.name} ({result.distro.packageManager.toUpperCase()})
                </span>
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {result.intent}
                </span>
                {result.validated && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Rule-Validated
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => downloadScriptFile(`linux-buddy-${result.distro.id}.sh`, buildShellScript(result))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-900 transition hover:border-emerald-600 hover:text-emerald-700 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
              >
                <Download className="h-3.5 w-3.5 text-emerald-600" />
                <span>Download .sh Script</span>
              </button>
            </div>

            <TerminalBlock
              code={result.command}
              label={`${result.distro.name} • ${result.distro.packageManager}`}
              downloadName={`linux-buddy-${result.distro.id}.sh`}
            />

            <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{result.explanation}</p>

            <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Command Syntax</span>
              <p className="mt-1 break-all font-mono text-xs font-medium text-neutral-900 dark:text-emerald-300">{result.syntax}</p>
            </div>
          </div>

          {/* Breakdown + Steps + Risks */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="text-base font-bold text-neutral-950 dark:text-white">Command Breakdown</h2>
              <div className="mt-3 space-y-2.5">
                {result.breakdown.map((item, idx) => (
                  <div
                    key={`${item.token}-${idx}`}
                    className="flex flex-wrap items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-950"
                  >
                    <code className="shrink-0 rounded-md bg-neutral-950 px-2 py-1 font-mono text-xs font-semibold text-emerald-400">
                      {item.token}
                    </code>
                    <p className="min-w-0 flex-1 text-sm text-neutral-700 dark:text-neutral-300">{item.meaning}</p>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 text-base font-bold text-neutral-950 dark:text-white">Step-by-Step Instructions</h3>
              <ol className="mt-3 space-y-2">
                {result.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="min-w-0 space-y-6">
              <div
                className={`rounded-2xl border p-6 ${
                  result.riskLevel === 'high'
                    ? 'border-red-300 bg-red-50/70 dark:border-red-900 dark:bg-red-950/30'
                    : result.riskLevel === 'medium'
                    ? 'border-amber-300 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30'
                    : 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    className={`h-5 w-5 ${
                      result.riskLevel === 'high'
                        ? 'text-red-600'
                        : result.riskLevel === 'medium'
                        ? 'text-amber-600'
                        : 'text-emerald-700'
                    }`}
                  />
                  <h2 className="text-base font-bold text-neutral-950 dark:text-white">
                    Safety & Risk Assessment ({result.riskLevel.toUpperCase()})
                  </h2>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                  {result.risks.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              {result.alternatives.length > 0 && (
                <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                  <h2 className="text-base font-bold text-neutral-950 dark:text-white">Alternative Approaches</h2>
                  <div className="mt-3 space-y-3">
                    {result.alternatives.map((alt) => (
                      <div key={alt.label} className="min-w-0 space-y-1.5">
                        <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                          {alt.label}
                        </span>
                        <TerminalBlock code={alt.command} label="alternative" compact />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
