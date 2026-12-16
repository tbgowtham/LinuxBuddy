import { AlertTriangle, CheckCircle2, Loader2, ShieldAlert, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../localEngine';
import type { Distro, ErrorDecodeResponse, ErrorTemplate } from '../types';
import { TerminalBlock } from './TerminalBlock';
import { useToast } from './ToastProvider';

interface ErrorDecoderProps {
  errorTemplates: ErrorTemplate[];
  distros: Distro[];
  activeDistroId: string;
  onSelectDistro: (id: string) => void;
  initialErrorText?: string;
}

export function ErrorDecoder({
  errorTemplates,
  distros,
  activeDistroId,
  onSelectDistro,
  initialErrorText,
}: ErrorDecoderProps) {
  const [errorText, setErrorText] = useState(
    initialErrorText ||
      'E: Could not get lock /var/lib/dpkg/lock-frontend. It is held by process 4182 (unattended-upgr)'
  );
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [decoded, setDecoded] = useState<ErrorDecodeResponse | null>(null);
  const { notify } = useToast();

  const runDecode = async (text: string, distroId: string, showToast = false) => {
    setLoading(true);
    setErrMsg(null);
    try {
      const res = await api.decodeError(text, distroId);
      setDecoded(res);
      if (showToast) {
        notify(res.matched ? 'success' : 'warning', res.title, `Analyzed for ${res.distro.name}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to decode error.';
      setErrMsg(msg);
      notify('error', 'Error Decoder failed', msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const target = initialErrorText || errorText;
    if (initialErrorText) {
      setErrorText(initialErrorText);
    }
    void runDecode(target, activeDistroId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialErrorText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runDecode(errorText, activeDistroId, true);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <Wrench className="h-3.5 w-3.5" />
              <span>Terminal Log & Error Diagnostics</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-neutral-950 dark:text-white">
              Linux Error Decoder
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Paste any terminal error message to understand why it happened and get safe, distribution-specific fixes.
            </p>
          </div>
          <select
            value={activeDistroId}
            onChange={(e) => {
              onSelectDistro(e.target.value);
              void runDecode(errorText, e.target.value);
            }}
            aria-label="Select Distribution"
            className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-neutral-950 focus:border-emerald-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
          >
            {distros.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.packageManager.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="error-textarea" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Terminal Error Output
            </label>
            <textarea
              id="error-textarea"
              rows={4}
              value={errorText}
              onChange={(e) => setErrorText(e.target.value)}
              placeholder="Paste error log here (e.g., Permission denied (publickey), nvidia-smi has failed, No space left on device...)"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50/70 p-3.5 font-mono text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 dark:border-neutral-700 dark:bg-neutral-950 dark:text-emerald-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {errorTemplates.slice(0, 5).map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    setErrorText(tpl.sampleInput);
                    void runDecode(tpl.sampleInput, activeDistroId);
                  }}
                  className="rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 cursor-pointer dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300"
                >
                  {tpl.title}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <AlertTriangle className="h-4 w-4 text-emerald-400 dark:text-white" />}
              <span>{loading ? 'Analyzing...' : 'Decode Error'}</span>
            </button>
          </div>
        </form>

        {errMsg && (
          <div className="animate-error-shake mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{errMsg}</div>
        )}
      </div>

      {decoded && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-neutral-950 px-2.5 py-1 text-xs font-bold text-emerald-400">
                {decoded.category}
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase ${
                  decoded.severity === 'high'
                    ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                    : decoded.severity === 'medium'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {decoded.severity} severity
              </span>
              {decoded.matched && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Signature Matched
                </span>
              )}
            </div>

            <h2 className="mt-3 text-xl font-bold text-neutral-950 dark:text-white">{decoded.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{decoded.summary}</p>

            <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-neutral-500">
              Step-by-Step Resolution ({decoded.distro.name})
            </h3>
            <div className="mt-3 space-y-4">
              {decoded.steps.map((step, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <h4 className="text-sm font-bold text-neutral-950 dark:text-white">{step.title}</h4>
                  </div>
                  <TerminalBlock code={step.command} label={`step ${i + 1}`} compact />
                  <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">{step.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <h3 className="text-base font-bold text-neutral-950 dark:text-white">Common Root Causes</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                {decoded.causes.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 dark:border-emerald-900 dark:bg-emerald-950/20">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                <h3 className="text-base font-bold text-neutral-950 dark:text-white">Safety Caution</h3>
              </div>
              <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{decoded.risk}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

