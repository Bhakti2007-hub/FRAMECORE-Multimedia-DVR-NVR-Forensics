import { ExternalLink } from 'lucide-react';
import { MetaRow } from '../components/common/MetaRow';
import { Panel } from '../components/common/Panel';

const PALETTE = [
  { name: 'Dark Plum', hex: '#160D18', role: 'Main background & deep navigation' },
  { name: 'Deep Burgundy', hex: '#35152D', role: 'Sidebar & primary panels' },
  { name: 'Royal Purple', hex: '#63305D', role: 'Secondary panels & selected elements' },
  { name: 'Burnt Orange', hex: '#E07836', role: 'Active controls, markers & highlights' },
  { name: 'Warm Ivory', hex: '#F0D9C7', role: 'Primary readable headings & values' },
  { name: 'Muted Lavender', hex: '#9A7895', role: 'Secondary metadata labels' },
  { name: 'Borders', hex: '#493344', role: '1px structural dividers' },
];

export function Documentation() {
  return (
    <div className="space-y-4">
      <Panel
        title="FRAMECORE — Inside Multimedia Computing: A Multi-Vendor DVR/NVR Forensics Platform"
        code="REF"
        subtitle="Project identity, architecture overview, and independent implementation notice"
      >
        <div className="space-y-3 text-xs text-ink/85 leading-relaxed">
          <p>
            FRAMECORE is an independent multimedia-computing and digital-forensics workstation
            inspired by published problem statement{' '}
            <strong className="text-ivory font-mono">SIH26150</strong> (Multi-Vendor DVR/NVR
            Forensic Analysis Tool), associated with the National Technical Research Organisation
            (NTRO). It is not an official NTRO product, official SIH solution, or endorsed implementation.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href="http://127.0.0.1:8000/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-borderline bg-plum-alt text-ivory font-mono text-[11px] rounded-ws hover:border-burnt/60"
            >
              OpenAPI Swagger (/docs)
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="http://127.0.0.1:8000/redoc"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-borderline bg-plum-alt text-ivory font-mono text-[11px] rounded-ws hover:border-burnt/60"
            >
              ReDoc (/redoc)
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Panel title="Layered Architecture" code="ARCH">
          <div className="space-y-1">
            <MetaRow label="Backend API" value="FastAPI + Pydantic v2 + Uvicorn" mono={false} />
            <MetaRow label="Database ORM" value="SQLAlchemy 2.0 (SQLite / PostgreSQL)" mono={false} />
            <MetaRow label="Frontend UI" value="React 18 + TypeScript + Vite + Tailwind" mono={false} />
            <MetaRow label="Media Dependency" value="FFmpeg & FFprobe (external subprocess)" mono={false} />
            <MetaRow label="Vision / Arrays" value="OpenCV, NumPy, Pillow" mono={false} />
            <MetaRow label="Storage Design" value="Controlled dirs (no blobs in DB)" mono={false} />
            <MetaRow label="Typography" value="Space Grotesk / IBM Plex Sans / Mono" mono={false} />
          </div>
        </Panel>

        <Panel title="Dark Spectrum Design System" code="UI">
          <div className="space-y-2">
            {PALETTE.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center justify-between gap-3 border border-borderline/70 bg-plum-alt px-3 py-2 rounded-ws text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-5 h-5 border border-borderline rounded-ws shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-ivory font-medium truncate">{swatch.name}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline text-lavender text-[11px]">{swatch.role}</span>
                  <code className="font-mono text-[11px] text-burnt">{swatch.hex}</code>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Known Limitations & Engineering Principles" code="LIMITS">
        <ul className="space-y-2 text-xs text-ink/85 leading-relaxed list-disc pl-5">
          <li>
            Phase 1 implements project architecture, relational schema, Dark Spectrum shell, and
            live backend health/overview/registry endpoints. Active media processing begins in Phase 2.
          </li>
          <li>
            FRAMECORE does not claim universal compatibility across proprietary DVR/NVR formats.
            Vendor adapters are added only when lawful test samples and specifications exist.
          </li>
          <li>
            Technical anomalies (timestamp gaps, black frames, duplicate frames) are observations—not
            automated proof of malicious tampering.
          </li>
          <li>
            Uploaded files are treated as untrusted inputs: filenames are sanitized, path traversal
            is blocked, and originals are preserved unchanged.
          </li>
        </ul>
      </Panel>
    </div>
  );
}
