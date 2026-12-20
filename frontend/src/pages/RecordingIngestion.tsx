import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { MetaRow } from '../components/common/MetaRow';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';
import { framecoreApi } from '../services/api';
import type { RecordingSummary } from '../types/api';

const TARGET_CONTAINERS = ['MP4', 'AVI', 'MKV', 'MOV', 'TS', 'MTS'];

export function RecordingIngestion() {
  const [recordings, setRecordings] = useState<RecordingSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    framecoreApi
      .getRecordings()
      .then(setRecordings)
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to query recordings.'));
  }, []);

  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE A"
        phase="Phase 2"
        message="Active file upload, MIME/content inspection, FFprobe metadata probing, and SHA-256 baseline hashing will be wired in Phase 2. The dropzone below is intentionally inactive until the ingestion engine is implemented—POST /api/ingestion/upload currently returns HTTP 501."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel
          title="Ingestion Dropzone"
          code="MOD-A"
          subtitle="Controlled evidence intake (originals preserved unaltered)"
          className="lg:col-span-2"
        >
          <div className="border border-dashed border-borderline bg-plum-alt/70 ws-ruler-grid rounded-ws p-10 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 border border-borderline bg-plum flex items-center justify-center rounded-ws mb-3 text-lavender">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-sm font-semibold text-ivory">
              Upload Engine Pending Phase 2 Activation
            </h3>
            <p className="mt-1.5 text-xs text-ink/80 max-w-md leading-relaxed">
              Once FFmpeg/FFprobe are installed and Phase 2 is approved, recordings dropped here will
              undergo content-signature detection, stream extraction, and SHA-256 hashing before
              entry into the Evidence Vault.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {TARGET_CONTAINERS.map((fmt) => (
                <span
                  key={fmt}
                  className="font-mono text-[11px] px-2 py-0.5 bg-plum border border-borderline text-ivory rounded-ws"
                >
                  .{fmt.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
        </Panel>

        <Panel title="Intake Constraints" code="SPEC" subtitle="Configured server policy">
          <div className="space-y-1">
            <MetaRow label="Validation Strategy" value="Content + Extension" mono={false} />
            <MetaRow label="Primary Prober" value="FFmpeg / FFprobe" mono={false} />
            <MetaRow label="Integrity Digest" value="SHA-256" />
            <MetaRow label="Max Upload Size" value="500 MB (default)" />
            <MetaRow label="Original Mutation" value="NEVER ALLOWED" highlight />
            <MetaRow label="API Endpoint" value="POST /api/ingestion/upload" />
          </div>
        </Panel>
      </div>

      <Panel
        title="Ingestion History"
        code="DB"
        subtitle="Live query from GET /api/recordings"
      >
        {error ? (
          <p className="text-xs font-mono text-burnt">{error}</p>
        ) : recordings.length === 0 ? (
          <EmptyState
            icon={Upload}
            title="No recordings ingested yet"
            description="The recordings table is initialized and empty. Phase 2 will populate records with container format, codecs, resolution, frame rate, timestamps, and SHA-256 hash."
            phaseNote="DB COUNT: 0"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-borderline text-[10px] font-mono uppercase text-lavender">
                  <th className="py-2 pr-3">ID</th>
                  <th className="py-2 px-3">Filename</th>
                  <th className="py-2 px-3">Format</th>
                  <th className="py-2 px-3">SHA-256</th>
                  <th className="py-2 pl-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderline/60 font-mono">
                {recordings.map((rec) => (
                  <tr key={rec.id}>
                    <td className="py-2 pr-3 text-burnt">{rec.id}</td>
                    <td className="py-2 px-3 text-ivory font-sans">{rec.original_filename}</td>
                    <td className="py-2 px-3 text-ink">{rec.detected_format ?? '—'}</td>
                    <td className="py-2 px-3 text-lavender truncate max-w-[200px]">{rec.sha256_hash}</td>
                    <td className="py-2 pl-3 text-ivory">{rec.processing_status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
