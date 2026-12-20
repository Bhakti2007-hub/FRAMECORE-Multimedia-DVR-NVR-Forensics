import { Activity } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';

const PLANNED_METHODS = [
  'Timestamp discontinuity detection',
  'Unusual frame-duration patterns',
  'Corrupted-frame decode errors',
  'Black-frame luminance thresholding (OpenCV / NumPy)',
  'Duplicate-frame similarity detection',
  'Basic scene-change delta scoring',
];

export function AnomalyAnalysis() {
  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE G"
        phase="Phase 7"
        message="Explainable heuristic checks will report observed technical irregularities alongside detection method, evidence, and limitations. Findings never claim automated proof of malicious tampering."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel title="Findings Register" code="MOD-G" className="lg:col-span-2">
          <EmptyState
            icon={Activity}
            title="No anomaly analysis executed"
            description="After recordings are ingested and decoded, Phase 7 will evaluate explainable signal- and timestamp-level rules and persist structured AnomalyFinding rows."
            phaseNote="POST /api/anomalies/analyze → HTTP 501"
          />
        </Panel>
        <Panel title="Planned Explainable Methods" code="RULES">
          <ul className="space-y-2 text-xs text-ink/85">
            {PLANNED_METHODS.map((method) => (
              <li
                key={method}
                className="flex items-start gap-2 pb-2 border-b border-borderline/60 last:border-b-0 last:pb-0"
              >
                <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-burnt shrink-0" />
                <span>{method}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
