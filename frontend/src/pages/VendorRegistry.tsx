import { useEffect, useState } from 'react';
import { Plug } from 'lucide-react';
import { ModuleBanner } from '../components/common/ModuleBanner';
import { Panel } from '../components/common/Panel';
import { StatusBadge } from '../components/common/StatusBadge';
import { framecoreApi } from '../services/api';
import type { VendorAdapterResponse } from '../types/api';

const ADAPTER_METHODS = [
  'detect(file_path)',
  'validate(file_path)',
  'extract_video(file_path, output_dir)',
  'extract_timestamps(file_path)',
  'extract_metadata(file_path)',
  'identify_streams(file_path)',
  'get_vendor()',
  'get_format_version()',
];

export function VendorRegistry() {
  const [adapters, setAdapters] = useState<VendorAdapterResponse[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    framecoreApi
      .getVendors()
      .then(setAdapters)
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load adapters.'));
  }, []);

  return (
    <div className="space-y-4">
      <ModuleBanner
        moduleCode="MODULE F"
        phase="Phase 6"
        message="The BaseVendorAdapter abstract contract and database catalog are initialized. Proprietary DVR/NVR vendor parsers will only be added when public specifications or lawful test fixtures are available."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel
          title="Registered Adapters"
          code="DB"
          subtitle="Live query from GET /api/vendors"
          className="lg:col-span-2"
        >
          {error ? (
            <p className="text-xs font-mono text-burnt">{error}</p>
          ) : (
            <div className="space-y-3">
              {adapters.map((adapter) => (
                <article
                  key={adapter.adapter_key}
                  className="border border-borderline bg-plum-alt rounded-ws p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Plug className="w-4 h-4 text-burnt" />
                      <h3 className="font-heading text-sm font-semibold text-ivory">
                        {adapter.display_name}
                      </h3>
                      <span className="font-mono text-[11px] text-lavender">
                        v{adapter.format_version}
                      </span>
                    </div>
                    <StatusBadge label={adapter.support_status} tone="foundation" />
                  </div>
                  <p className="text-xs text-ink/85 leading-relaxed">{adapter.description}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {adapter.supported_extensions.map((ext) => (
                      <span
                        key={ext}
                        className="font-mono text-[10px] px-1.5 py-0.5 bg-plum border border-borderline text-ivory rounded-ws"
                      >
                        {ext}
                      </span>
                    ))}
                  </div>
                  {adapter.limitations && (
                    <p className="text-[11px] text-lavender border-t border-borderline/60 pt-2">
                      Limitation: {adapter.limitations}
                    </p>
                  )}
                </article>
              ))}
              {adapters.length === 0 && (
                <p className="text-xs font-mono text-lavender">No adapter descriptors registered.</p>
              )}
            </div>
          )}
        </Panel>

        <Panel
          title="Adapter Contract"
          code="ABC"
          subtitle="backend/app/adapters/base_adapter.py"
        >
          <p className="text-xs text-ink/80 leading-relaxed mb-3">
            Every standard or vendor-specific parser implements this unified interface so the core
            processing pipeline stays manufacturer-agnostic:
          </p>
          <ul className="space-y-1.5 font-mono text-[11px]">
            {ADAPTER_METHODS.map((sig) => (
              <li
                key={sig}
                className="px-2.5 py-1.5 bg-plum border border-borderline rounded-ws text-ivory"
              >
                {sig}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] text-lavender leading-relaxed">
            Unsupported proprietary recordings will explicitly return an unsupported-format result
            instead of pretending to decode unknown binary layouts.
          </p>
        </Panel>
      </div>
    </div>
  );
}
