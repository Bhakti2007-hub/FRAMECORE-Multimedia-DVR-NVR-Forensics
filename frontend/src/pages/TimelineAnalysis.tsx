import { SlidersHorizontal } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';

export function TimelineAnalysis() {
  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE E"
        phase="Phase 5"
        message="Timestamp sequence extraction, non-monotonic PTS/DTS checks, gap markers, uncertainty reporting, and multi-recording comparison will be built in Phase 5. Missing recording times are never fabricated."
      />
      <Panel
        title="Multi-Track Timeline Canvas"
        code="TIME"
        subtitle="Ruler ready for real container and stream timestamp sequences"
      >
        <div className="border border-borderline bg-plum rounded-ws overflow-hidden">
          <div className="h-7 border-b border-borderline bg-plum-alt ws-timeline-ticks flex items-center justify-between px-3 font-mono text-[10px] text-lavender">
            <span>00:00:00.000</span>
            <span>NO COMMON CLOCK REFERENCE LOADED</span>
            <span>—:—:—.———</span>
          </div>
          <div className="p-8">
            <EmptyState
              icon={SlidersHorizontal}
              title="No timeline events reconstructed"
              description="Phase 5 will populate timeline tracks from real media stream timestamps and flag discontinuities with explicit detection methods and uncertainty notes."
              phaseNote="POST /api/timeline/analyze → HTTP 501"
            />
          </div>
        </div>
      </Panel>
    </div>
  );
}
