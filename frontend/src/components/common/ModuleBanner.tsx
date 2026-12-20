import { Info } from 'lucide-react';

interface ModuleBannerProps {
  phase: string;
  moduleCode: string;
  message: string;
}

export function ModuleBanner({ phase, moduleCode, message }: ModuleBannerProps) {
  return (
    <div className="flex items-start gap-3 px-4 py-3 border border-borderline border-l-2 border-l-burnt bg-plum-alt rounded-ws">
      <Info className="w-4 h-4 text-burnt shrink-0 mt-0.5" />
      <div className="min-w-0 text-xs">
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <span className="font-mono text-[11px] text-burnt uppercase tracking-wider">
            {moduleCode}
          </span>
          <span className="text-borderline">|</span>
          <span className="font-mono text-[11px] text-ivory uppercase tracking-wider">
            Scheduled: {phase}
          </span>
        </div>
        <p className="text-ink/85 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
