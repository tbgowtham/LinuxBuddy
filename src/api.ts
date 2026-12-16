import { staticApi } from './staticEngine';
import type {
  BootstrapData,
  CommandResponse,
  CommunityPost,
  ErrorDecodeResponse,
  LinuxPackage,
  PackageScriptResponse,
  SearchResultItem,
  SlmCheckupReport,
  SlmModelMetrics,
  SlmPrediction,
  SlmStatus,
} from './types';

const API_BASE = (import.meta.env.VITE_API_BASE || '').trim().replace(/\/+$/, '');
let _useStaticFallback = false;

function buildApiUrl(path: string): string {
  return API_BASE ? `${API_BASE}${path}` : path;
}

function isStaticTransportError(err: unknown): boolean {
  if (!(err instanceof Error)) return true;
  return (
    err.message.startsWith('NON_JSON_RESPONSE') ||
    err.message.includes('Failed to fetch') ||
    err.message.includes('NetworkError') ||
    err.message.includes('Load failed') ||
    err.message.includes('HTTP_404') ||
    err.message.includes('HTTP_405')
  );
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(buildApiUrl(path), {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    if (res.status === 404 || res.status === 405) {
      throw new Error(`HTTP_${res.status}`);
    }
    throw new Error(`NON_JSON_RESPONSE (${res.status})`);
  }

  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

async function withFallback<T>(remoteCall: () => Promise<T>, localCall: () => Promise<T>): Promise<T> {
  if (_useStaticFallback) {
    return localCall();
  }
  try {
    return await remoteCall();
  } catch (err) {
    if (isStaticTransportError(err)) {
      _useStaticFallback = true;
      return localCall();
    }
    throw err;
  }
}

export const api = {
  bootstrap: () => withFallback(() => requestJson<BootstrapData>('/api/bootstrap'), () => staticApi.bootstrap()),

  search: (q: string, distro: string) =>
    withFallback(
      () =>
        requestJson<{ results: SearchResultItem[] }>(
          `/api/search?q=${encodeURIComponent(q)}&distro=${encodeURIComponent(distro)}`
        ),
      () => staticApi.search(q, distro)
    ),

  generateCommand: (prompt: string, distro: string) =>
    withFallback(
      () =>
        requestJson<CommandResponse>('/api/commands/generate', {
          method: 'POST',
          body: JSON.stringify({ prompt, distro }),
        }),
      () => staticApi.generateCommand(prompt, distro)
    ),

  buildPackageScript: (packageIds: string[], distro: string, sourceMode: string) =>
    withFallback(
      () =>
        requestJson<PackageScriptResponse>('/api/packages/script', {
          method: 'POST',
          body: JSON.stringify({ packageIds, distro, sourceMode }),
        }),
      () => staticApi.buildPackageScript(packageIds, distro, sourceMode)
    ),

  downloadInstaller: async (
    fmt: 'run' | 'deb' | 'zip',
    packageIds: string[],
    distro: string,
    sourceMode: string
  ) => {
    if (_useStaticFallback) {
      return staticApi.downloadInstaller(fmt, packageIds, distro, sourceMode);
    }
    try {
      const res = await fetch(buildApiUrl(`/api/packages/installer/${fmt}`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageIds, distro, sourceMode }),
      });
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('text/html') || res.status === 404 || res.status === 405) {
        _useStaticFallback = true;
        return staticApi.downloadInstaller(fmt, packageIds, distro, sourceMode);
      }
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || `Failed to build .${fmt} installer`);
      }
      const blob = await res.blob();
      const dispo = res.headers.get('Content-Disposition') || '';
      const match = dispo.match(/filename="([^"]+)"/);
      const filename = match ? match[1] : `linux-buddy-installer.${fmt}`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      if (isStaticTransportError(err)) {
        _useStaticFallback = true;
        return staticApi.downloadInstaller(fmt, packageIds, distro, sourceMode);
      }
      throw err;
    }
  },

  decodeError: (errorText: string, distro: string) =>
    withFallback(
      () =>
        requestJson<ErrorDecodeResponse>('/api/errors/decode', {
          method: 'POST',
          body: JSON.stringify({ errorText, distro }),
        }),
      () => staticApi.decodeError(errorText, distro)
    ),

  slmStatus: () =>
    withFallback(
      () => requestJson<{ ok: boolean; slmStatus: SlmStatus; packagesCount: number }>('/api/slm/status'),
      () => staticApi.slmStatus()
    ),

  runSlmCheckup: () =>
    withFallback(
      () =>
        requestJson<{ ok: boolean; report: SlmCheckupReport; slmStatus: SlmStatus; packages: LinuxPackage[] }>(
          '/api/slm/checkup',
          { method: 'POST' }
        ),
      () => staticApi.runSlmCheckup()
    ),

  retrainSlm: () =>
    withFallback(
      () =>
        requestJson<{ ok: boolean; metrics: SlmModelMetrics; report: SlmCheckupReport; slmStatus: SlmStatus }>(
          '/api/slm/retrain',
          { method: 'POST' }
        ),
      () => staticApi.retrainSlm()
    ),

  slmSemanticSearch: (query: string) =>
    withFallback(
      () =>
        requestJson<{
          ok: boolean;
          query: string;
          intent: SlmPrediction;
          matches: { id: string; name: string; category: string; score: number }[];
        }>('/api/slm/semantic-search', {
          method: 'POST',
          body: JSON.stringify({ query }),
        }),
      () => staticApi.slmSemanticSearch(query)
    ),

  createCommunityPost: (payload: {
    title: string;
    author: string;
    distro: string;
    category: string;
    summary: string;
    command: string;
    steps: string[];
  }) =>
    withFallback(
      () =>
        requestJson<{ ok: boolean; post: CommunityPost }>('/api/community', {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      () => staticApi.createCommunityPost(payload)
    ),

  voteCommunityPost: (id: string) =>
    withFallback(
      () =>
        requestJson<{ ok: boolean; post: CommunityPost }>(`/api/community/${encodeURIComponent(id)}/vote`, {
          method: 'POST',
        }),
      () => staticApi.voteCommunityPost(id)
    ),
};

export function downloadScriptFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/x-shellscript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
