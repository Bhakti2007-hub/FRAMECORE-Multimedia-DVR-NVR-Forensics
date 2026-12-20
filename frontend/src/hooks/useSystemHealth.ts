import { useCallback, useEffect, useState } from 'react';
import { framecoreApi } from '../services/api';
import type { HealthResponse } from '../types/api';

export interface SystemHealthState {
  health: HealthResponse | null;
  loading: boolean;
  error: string | null;
  lastChecked: Date | null;
  refresh: () => Promise<void>;
}

export function useSystemHealth(pollIntervalMs = 30000): SystemHealthState {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const refresh = useCallback(async () => {
    try {
      const result = await framecoreApi.getHealth();
      setHealth(result);
      setError(null);
      setLastChecked(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach FRAMECORE backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => {
      void refresh();
    }, pollIntervalMs);
    return () => window.clearInterval(timer);
  }, [pollIntervalMs, refresh]);

  return { health, loading, error, lastChecked, refresh };
}
