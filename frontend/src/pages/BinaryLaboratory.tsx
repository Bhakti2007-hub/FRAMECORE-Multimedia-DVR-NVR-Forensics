import { Binary } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { MetaRow } from '../components/common/MetaRow';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';

export function BinaryLaboratory() {
  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE B"
        phase="Phase 3"
        message="Hexadecimal/ASCII inspection, container magic-signature checks, header-mismatch detection, and modular parser validation will be implemented in Phase 3. A generic hex view is not presented as proprietary DVR decoding."
      />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Panel
          title="Hexadecimal & ASCII Viewport"
          code="HEX"
          subtitle="Byte offsets | Hex octets | Printable ASCII"
          className="xl:col-span-2"
        >
          <div className="bg-plum border border-borderline rounded-ws p-4">
            <div className="font-mono text-[10px] text-lavender border-b border-borderline pb-2 mb-3 flex justify-between gap-4">
              <span>OFFSET    00 01 02 03 04 05 06 07  08 09 0A 0B 0C 0D 0E 0F</span>
              <span className="hidden sm:inline">ASCII</span>
            </div>
            <EmptyState
              icon={Binary}
              title="No binary buffer loaded"
              description="Phase 3 will connect POST /api/binary/inspect to stream real byte windows from ingested recordings alongside container signature validation."
              phaseNote="POST /api/binary/inspect → HTTP 501"
            />
          </div>
        </Panel>
        <Panel title="Structural Signature Check" code="SIG">
          <div className="space-y-1">
            <MetaRow label="Declared Extension" value="—" />
            <MetaRow label="Header Magic Bytes" value="—" />
            <MetaRow label="Signature Match" value="—" />
            <MetaRow label="Container Parser" value="—" />
            <MetaRow label="Validation Status" value="—" />
            <MetaRow label="Parser Version" value="—" />
          </div>
          <p className="mt-4 text-[11px] text-lavender leading-relaxed border-t border-borderline pt-3">
            Inspection depth will explicitly distinguish standard container signatures (e.g., ISO
            BMFF ftyp, Matroska EBML, AVI RIFF, MPEG-TS 0x47 sync) from undocumented proprietary headers.
          </p>
        </Panel>
      </div>
    </div>
  );
}
