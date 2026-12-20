import type {
  EvidenceSummary,
  HealthResponse,
  OverviewResponse,
  RecordingSummary,
  VendorAdapterResponse,
} from '../types/api';

const API_BASE = '/api';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      Accept: 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const payload = (await response.json()) as { message?: string };
      if (payload.message) message = payload.message;
    } catch {
      // keep HTTP fallback message
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export const framecoreApi = {
  getHealth: () => fetchJson<HealthResponse>('/health'),
  getOverview: () => fetchJson<OverviewResponse>('/overview'),
  getRecordings: () => fetchJson<RecordingSummary[]>('/recordings'),
  getVendors: () => fetchJson<VendorAdapterResponse[]>('/vendors'),
  getEvidence: () => fetchJson<EvidenceSummary[]>('/evidence'),
};
