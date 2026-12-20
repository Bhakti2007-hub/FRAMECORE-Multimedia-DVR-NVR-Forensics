import type { SystemHealthState } from '../../hooks/useSystemHealth';

interface StatusBarProps {
  systemHealth: SystemHealthState;
}

export function StatusBar({ systemHealth }: StatusBarProps) {
  const { health, error, lastChecked } = systemHealth;
  const ffmpegOk = health?.dependencies?.ffmpeg?.available ?? false;
  const ffprobeOk = health?.dependencies?.ffprobe?.available ?? false;

  return (
    <footer className="h-7 border-t border-borderline bg-plum px-4 flex items-center justify-between gap-4 font-mono text-[10px] text-lavender shrink-0 overflow-x-auto">
      <div className="flex items-center gap-4 whitespace-nowrap">
        <span>
          DB:{' '}
          <strong className={health?.database.connected ? 'text-ivory' : 'text-burnt'}>
            {health?.database.connected
              ? `${health.database.dialect.toUpperCase()} (${health.database.table_count} tables)`
              : error
                ? 'DISCONNECTED'
                : 'CHECKING'}
          </strong>
        </span>
        <span>
          FFMPEG:{' '}
          <strong className={ffmpegOk ? 'text-ivory' : 'text-burnt'}>
            {health ? (ffmpegOk ? 'AVAILABLE' : 'NOT INSTALLED') : '—'}
          </strong>
        </span>
        <span>
          FFPROBE:{' '}
          <strong className={ffprobeOk ? 'text-ivory' : 'text-burnt'}>
            {health ? (ffprobeOk ? 'AVAILABLE' : 'NOT INSTALLED') : '—'}
          </strong>
        </span>
        <span>
          STORAGE:{' '}
          <strong className={health?.storage.ready ? 'text-ivory' : 'text-burnt'}>
            {health ? (health.storage.ready ? 'READY' : 'ERROR') : '—'}
          </strong>
        </span>
      </div>
      <div className="hidden sm:flex items-center gap-3 whitespace-nowrap">
        <span>{health?.version ?? '0.1.0-phase1'}</span>
        <span>
          {lastChecked ? `SYNC ${lastChecked.toLocaleTimeString()}` : 'AWAITING HEALTH'}
        </span>
      </div>
    </footer>
  );
}
