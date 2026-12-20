import { Menu, RefreshCw } from 'lucide-react';
import type { SystemHealthState } from '../../hooks/useSystemHealth';
import { StatusBadge } from '../common/StatusBadge';

interface TopBarProps {
  pageTitle: string;
  onMenuToggle: () => void;
  systemHealth: SystemHealthState;
}

export function TopBar({ pageTitle, onMenuToggle, systemHealth }: TopBarProps) {
  const { health, error, loading, refresh } = systemHealth;

  const badgeTone = error
    ? 'error'
    : health?.status === 'healthy'
      ? 'active'
      : health
        ? 'warning'
        : 'neutral';

  const badgeLabel = error
    ? 'API Offline'
    : loading
      ? 'Probing API'
      : health?.status === 'healthy'
        ? 'Backend Online'
        : 'Degraded';

  return (
    <header className="h-14 border-b border-borderline bg-plum px-4 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuToggle}
          className="lg:hidden p-1.5 border border-borderline bg-plum-alt text-ivory rounded-ws"
          aria-label="Open navigation"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-sm sm:text-base font-semibold text-ivory truncate">
              {pageTitle}
            </h1>
            <span className="hidden md:inline-block font-mono text-[10px] text-lavender border border-borderline bg-plum-alt px-1.5 py-0.5 rounded-ws">
              PHASE 1
            </span>
          </div>
          <p className="hidden sm:block text-[11px] text-lavender truncate">
            Inside Multimedia Computing: A Multi-Vendor DVR/NVR Forensics Platform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <StatusBadge label={badgeLabel} tone={badgeTone} />
        <button
          type="button"
          onClick={() => void refresh()}
          title="Refresh backend health check"
          className="p-1.5 border border-borderline bg-plum-alt text-lavender hover:text-ivory hover:border-burnt/60 rounded-ws transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </header>
  );
}
