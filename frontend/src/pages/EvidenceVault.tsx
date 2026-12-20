import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';
import { framecoreApi } from '../services/api';
import type { EvidenceSummary } from '../types/api';

export function EvidenceVault() {
  const [records, setRecords] = useState<EvidenceSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    framecoreApi
      .getEvidence()
      .then(setRecords)
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to query evidence.'));
  }, []);

  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE H"
        phase="Phase 8"
        message="EvidenceRecord and IntegrityRecord database tables are initialized. SHA-256 ingestion binding starts in Phase 2, and full manifest export + hash re-verification workflows complete in Phase 8."
      />
      <Panel
        title="Evidence Records"
        code="VAULT"
        subtitle="Live query from GET /api/evidence"
      >
        {error ? (
          <p className="text-xs font-mono text-burnt">{error}</p>
        ) : records.length === 0 ? (
          <EmptyState
            icon={ShieldCheck}
            title="Evidence vault is empty"
            description="Original uploaded recordings will be stored immutably in controlled storage with SHA-256 digests, processing timestamps, and verification logs."
            phaseNote="DB COUNT: 0"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-borderline text-[10px] uppercase text-lavender">
                  <th className="py-2 pr-3">Evidence ID</th>
                  <th className="py-2 px-3">Filename</th>
                  <th className="py-2 px-3">SHA-256</th>
                  <th className="py-2 pl-3">Integrity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderline/60">
                {records.map((rec) => (
                  <tr key={rec.id}>
                    <td className="py-2 pr-3 text-burnt">{rec.id}</td>
                    <td className="py-2 px-3 font-sans text-ivory">{rec.original_filename}</td>
                    <td className="py-2 px-3 text-lavender truncate max-w-[260px]">{rec.sha256_hash}</td>
                    <td className="py-2 pl-3 text-ivory">{rec.integrity_status}</td>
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
