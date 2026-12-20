import { Film } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { MetaRow } from '../components/common/MetaRow';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';

export function MediaInspector() {
  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE C"
        phase="Phase 2 / Phase 4"
        message="Video preview, container probing, and real FFprobe stream metadata extraction will populate this workstation once a recording is ingested."
      />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Panel title="Video Viewport" code="PREVIEW" className="xl:col-span-2">
          <div className="aspect-video bg-plum ws-ruler-grid border border-borderline rounded-ws flex items-center justify-center p-6">
            <EmptyState
              icon={Film}
              title="No media stream loaded"
              description="Select an ingested recording in Phase 2 to inspect playable video streams, codec profiles, resolution, time bases, and audio channels."
              phaseNote="AWAITING PHASE 2 INGESTION"
            />
          </div>
        </Panel>
        <Panel title="Container & Stream Metadata" code="META">
          <div className="space-y-1">
            <MetaRow label="Container Format" value="—" />
            <MetaRow label="Duration" value="—" />
            <MetaRow label="Video Codec" value="—" />
            <MetaRow label="Audio Codec" value="—" />
            <MetaRow label="Resolution" value="—" />
            <MetaRow label="Frame Rate" value="—" />
            <MetaRow label="Stream Count" value="—" />
            <MetaRow label="Bit Rate" value="—" />
            <MetaRow label="Start Timestamp" value="—" />
            <MetaRow label="End Timestamp" value="—" />
          </div>
        </Panel>
      </div>
    </div>
  );
}
