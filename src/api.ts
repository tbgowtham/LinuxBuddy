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

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  bootstrap: () => requestJson<BootstrapData>('/api/bootstrap'),
  search: (q: string, distro: string) =>
    requestJson<{ results: SearchResultItem[] }>(
      `/api/search?q=${encodeURIComponent(q)}&distro=${encodeURIComponent(distro)}`
    ),
  generateCommand: (prompt: string, distro: string) =>
    requestJson<CommandResponse>('/api/commands/generate', {
      method: 'POST',
      body: JSON.stringify({ prompt, distro }),
    }),
  buildPackageScript: (packageIds: string[], distro: string, sourceMode: string) =>
    requestJson<PackageScriptResponse>('/api/packages/script', {
      method: 'POST',
      body: JSON.stringify({ packageIds, distro, sourceMode }),
    }),
  downloadInstaller: async (
    fmt: 'run' | 'deb' | 'zip',
    packageIds: string[],
    distro: string,
    sourceMode: string
  ) => {
    const res = await fetch(`/api/packages/installer/${fmt}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packageIds, distro, sourceMode }),
    });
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
  },
  decodeError: (errorText: string, distro: string) =>
    requestJson<ErrorDecodeResponse>('/api/errors/decode', {
      method: 'POST',
      body: JSON.stringify({ errorText, distro }),
    }),
  slmStatus: () => requestJson<{ ok: boolean; slmStatus: SlmStatus; packagesCount: number }>('/api/slm/status'),
  runSlmCheckup: () =>
    requestJson<{ ok: boolean; report: SlmCheckupReport; slmStatus: SlmStatus; packages: LinuxPackage[] }>(
      '/api/slm/checkup',
      { method: 'POST' }
    ),
  retrainSlm: () =>
    requestJson<{ ok: boolean; metrics: SlmModelMetrics; report: SlmCheckupReport; slmStatus: SlmStatus }>(
      '/api/slm/retrain',
      { method: 'POST' }
    ),
  slmSemanticSearch: (query: string) =>
    requestJson<{
      ok: boolean;
      query: string;
      intent: SlmPrediction;
      matches: { id: string; name: string; category: string; score: number }[];
    }>('/api/slm/semantic-search', {
      method: 'POST',
      body: JSON.stringify({ query }),
    }),
  createCommunityPost: (payload: {
    title: string;
    author: string;
    distro: string;
    category: string;
    summary: string;
    command: string;
    steps: string[];
  }) =>
    requestJson<{ ok: boolean; post: CommunityPost }>('/api/community', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  voteCommunityPost: (id: string) =>
    requestJson<{ ok: boolean; post: CommunityPost }>(`/api/community/${encodeURIComponent(id)}/vote`, {
      method: 'POST',
    }),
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
