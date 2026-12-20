import { FileText } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';

export function TechnicalReports() {
  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE I"
        phase="Phase 8"
        message="Structured forensic reporting with JSON, CSV, and PDF exports (including hashes, stream metadata, timeline findings, and technical limitations) is scheduled for Phase 8."
      />
      <Panel title="Generated Reports" code="RPT">
        <EmptyState
          icon={FileText}
          title="No technical reports generated"
          description="Reports are generated strictly from verified database records produced during ingestion, binary inspection, frame extraction, timeline, and anomaly passes."
          phaseNote="GET /api/reports/{id} → HTTP 501"
        />
      </Panel>
    </div>
  );
}
