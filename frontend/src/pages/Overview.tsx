import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Database, HardDrive, Server, Terminal } from 'lucide-react';
import { MetaRow } from '../components/common/MetaRow';
import { Panel } from '../components/common/Panel';
import { StatusBadge } from '../components/common/StatusBadge';
import type { SystemHealthState } from '../hooks/useSystemHealth';
import { framecoreApi } from '../services/api';
import type { OverviewResponse } from '../types/api';

interface OverviewProps {
  systemHealth: SystemHealthState;
}

export function Overview({ systemHealth }: OverviewProps) {
  const { health, error: healthError } = systemHealth;
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    framecoreApi
      .getOverview()
      .then((data) => {
        if (active) {
          setOverview(data);
          setOverviewError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setOverviewError(err instanceof Error ? err.message : 'Unable to load overview.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const counts = overview?.counts;
  const metricCells = [
    { label: 'Recordings', value: counts?.recordings, path: '/ingestion' },
    { label: 'Media Streams', value: counts?.media_streams, path: '/inspector' },
    { label: 'Extracted Frames', value: counts?.frames_extracted, path: '/frames' },
    { label: 'Timeline Gaps', value: counts?.timeline_discontinuities, path: '/timeline' },
    { label: 'Anomaly Findings', value: counts?.anomaly_findings, path: '/anomalies' },
    { label: 'Evidence Records', value: counts?.evidence_records, path: '/evidence' },
    { label: 'Reports Generated', value: counts?.reports_generated, path: '/reports' },
    { label: 'Vendor Adapters', value: counts?.vendor_adapters, path: '/vendors' },
  ];

  const ffmpeg = health?.dependencies?.ffmpeg;
  const ffprobe = health?.dependencies?.ffprobe;

  return (
    <div className="space-y-4">
      <div className="border border-borderline bg-burgundy rounded-ws p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label="Phase 1 Active" tone="active" />
            <span className="font-mono text-[11px] text-lavender">
              SIH26150 — Multi-Vendor DVR/NVR Forensic Analysis Tool
            </span>
          </div>
          <h2 className="font-heading text-xl font-bold text-ivory">
            FRAMECORE — Inside Multimedia Computing: A Multi-Vendor DVR/NVR Forensics Platform
          </h2>
          <p className="text-xs text-ink/85 leading-relaxed">
            Workstation foundation is online with a modular FastAPI processing architecture,
            14-table relational schema, controlled storage directories, and live dependency probing.
            All counters below are queried directly from the backend database—no sample records are fabricated.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            to="/ingestion"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-burnt text-plum rounded-ws hover:bg-burnt/90 transition-colors"
          >
            Open Ingestion Workspace
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href="http://127.0.0.1:8000/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono border border-borderline bg-plum-alt text-ivory rounded-ws hover:border-burnt/60 transition-colors"
          >
            Swagger /docs
          </a>
        </div>
      </div>

      {(healthError || overviewError) && (
        <div className="border border-burnt/60 bg-plum-alt px-4 py-3 text-xs text-ivory rounded-ws font-mono">
          Backend connectivity notice: {healthError ?? overviewError}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5">
        {metricCells.map((cell) => (
          <Link
            key={cell.label}
            to={cell.path}
            className="border border-borderline bg-plum-alt hover:bg-purple/35 hover:border-burnt/50 transition-colors rounded-ws p-3 flex flex-col justify-between gap-2"
          >
            <span className="text-[11px] text-lavender leading-tight">{cell.label}</span>
            <span className="font-mono text-2xl font-semibold text-ivory tabular-nums">
              {cell.value !== undefined ? cell.value : '—'}
            </span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel
          title="System Health & Runtime"
          code="SYS"
          subtitle="Live telemetry from GET /api/health"
          className="lg:col-span-1"
        >
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-burnt">
                <Server className="w-3.5 h-3.5" />
                API Service
              </div>
              <MetaRow label="Status" value={health ? health.status.toUpperCase() : 'UNREACHABLE'} highlight={health?.status === 'healthy'} />
              <MetaRow label="Version" value={health?.version ?? '—'} />
              <MetaRow label="Active Phase" value={health?.phase ?? '—'} mono={false} />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-burnt">
                <Database className="w-3.5 h-3.5" />
                Relational Database
              </div>
              <MetaRow label="Connected" value={health?.database.connected ? 'YES' : 'NO'} />
              <MetaRow label="Dialect" value={health?.database.dialect.toUpperCase() ?? '—'} />
              <MetaRow label="Tables Initialized" value={health ? String(health.database.table_count) : '—'} />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-burnt">
                <HardDrive className="w-3.5 h-3.5" />
                Controlled Storage
              </div>
              <MetaRow label="Directories Ready" value={health?.storage.ready ? 'READY' : 'NOT READY'} />
              <MetaRow label="Max Upload Limit" value={health ? `${health.storage.max_upload_size_mb} MB` : '—'} />
              <MetaRow
                label="Subdirectories"
                value={health ? health.storage.subdirectories.join(', ') : '—'}
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-burnt">
                <Terminal className="w-3.5 h-3.5" />
                Multimedia Binaries
              </div>
              <MetaRow
                label="FFmpeg"
                value={ffmpeg ? (ffmpeg.available ? 'DETECTED' : 'NOT FOUND IN PATH') : '—'}
                highlight={Boolean(ffmpeg && !ffmpeg.available)}
              />
              <MetaRow
                label="FFprobe"
                value={ffprobe ? (ffprobe.available ? 'DETECTED' : 'NOT FOUND IN PATH') : '—'}
                highlight={Boolean(ffprobe && !ffprobe.available)}
              />
              {!ffmpeg?.available && health && (
                <p className="pt-1 text-[11px] text-lavender leading-relaxed">
                  FFmpeg/FFprobe will be required starting in Phase 2 for real container probing,
                  decoding, and frame extraction. Configure via PATH or backend <code className="font-mono text-ivory">.env</code>.
                </p>
              )}
            </div>
          </div>
        </Panel>

        <Panel
          title="Forensic Module Roadmap & Readiness"
          code="ARCH"
          subtitle="Honest implementation status across Phases 1–8"
          className="lg:col-span-2"
          bodyClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-borderline bg-plum-alt text-[10px] font-mono uppercase tracking-wider text-lavender">
                  <th className="py-2 px-4">Code</th>
                  <th className="py-2 px-3">Module</th>
                  <th className="py-2 px-3">Phase</th>
                  <th className="py-2 px-3">Status</th>
                  <th className="py-2 px-4">Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderline/60">
                {(overview?.modules ?? []).map((mod) => (
                  <tr key={mod.module_key} className="hover:bg-plum-alt/60">
                    <td className="py-2.5 px-4 font-mono text-burnt whitespace-nowrap">
                      {mod.code}
                    </td>
                    <td className="py-2.5 px-3 text-ivory font-medium whitespace-nowrap">
                      {mod.name}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-lavender whitespace-nowrap">
                      {mod.target_phase}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <StatusBadge
                        label={mod.status}
                        tone={
                          mod.status === 'active'
                            ? 'active'
                            : mod.status === 'foundation'
                              ? 'foundation'
                              : 'neutral'
                        }
                      />
                    </td>
                    <td className="py-2.5 px-4 text-ink/80 leading-snug">{mod.summary}</td>
                  </tr>
                ))}
                {!overview && (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-lavender font-mono">
                      Loading module status from backend…
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {overview && (
            <div className="border-t border-borderline bg-plum-alt/60 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-lavender">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-burnt" />
                Planned target containers:{' '}
                <code className="font-mono text-ivory">
                  {overview.supported_extensions.join('  ')}
                </code>
              </span>
              <span className="font-mono">
                Synced {new Date(overview.generated_at).toLocaleTimeString()}
              </span>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
