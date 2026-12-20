import { Grid3x3 } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { MetaRow } from '../components/common/MetaRow';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';

export function FrameExplorer() {
  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE D"
        phase="Phase 4"
        message="Real backend frame extraction by timestamp or interval, thumbnail generation, frame-to-frame comparison, and extracted-frame SHA-256 hashing are scheduled for Phase 4. Static placeholder images are never used."
      />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Panel title="Extracted Frame Canvas" code="FRAME" className="xl:col-span-2">
          <div className="aspect-video bg-plum ws-ruler-grid border border-borderline rounded-ws flex items-center justify-center p-6">
            <EmptyState
              icon={Grid3x3}
              title="No frames extracted"
              description="Invoke backend extraction in Phase 4 to render actual decoded frames, navigate by index/timestamp, and export verified frame artifacts."
              phaseNote="POST /api/frames/extract → HTTP 501"
            />
          </div>
          <div className="mt-3 border border-borderline bg-plum-alt p-2.5 rounded-ws">
            <div className="font-mono text-[10px] text-lavender uppercase tracking-wider mb-1.5">
              Frame Strip (0 frames)
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-video border border-dashed border-borderline/80 bg-plum flex items-center justify-center font-mono text-[9px] text-lavender/50"
                >
                  F--
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel title="Selected Frame Details" code="INFO">
          <div className="space-y-1">
            <MetaRow label="Frame ID" value="—" />
            <MetaRow label="Frame Index" value="—" />
            <MetaRow label="Timestamp (PTS)" value="—" />
            <MetaRow label="Dimensions" value="—" />
            <MetaRow label="Extraction Mode" value="—" />
            <MetaRow label="SHA-256 Digest" value="—" />
          </div>
        </Panel>
      </div>
    </div>
  );
}
