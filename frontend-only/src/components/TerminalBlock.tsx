import { Check, Copy, Download, Terminal } from 'lucide-react';
import { useState } from 'react';
import { downloadScriptFile } from '../localEngine';
import { useToast } from './ToastProvider';

interface TerminalBlockProps {
  code: string;
  label?: string;
  downloadName?: string;
  compact?: boolean;
}

export function TerminalBlock({
  code,
  label = 'bash',
  downloadName,
  compact = false,
}: TerminalBlockProps) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      notify('success', 'Copied to clipboard', 'Command is ready to paste into your terminal.');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const area = document.createElement('textarea');
      area.value = code;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      notify('success', 'Copied to clipboard', 'Command is ready to paste into your terminal.');
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-neutral-900 bg-[#0A0F0C] text-neutral-100 shadow-sm dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/90 bg-[#111914] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-neutral-300">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="truncate font-mono uppercase tracking-wider text-[11px] text-emerald-400">{label}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {downloadName && (
            <button
              type="button"
              onClick={() => {
                downloadScriptFile(downloadName, code);
                notify('info', 'Script downloaded', downloadName);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-xs font-medium text-neutral-200 transition hover:border-emerald-500 hover:text-emerald-300 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.sh</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <pre
        className={`w-full max-w-full overflow-x-auto font-mono text-[13px] leading-relaxed text-emerald-50 ${
          compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
        }`}
      >
        <code className="whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
