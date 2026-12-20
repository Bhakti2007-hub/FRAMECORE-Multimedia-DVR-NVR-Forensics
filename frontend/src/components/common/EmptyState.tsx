import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  phaseNote?: string;
  action?: ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  phaseNote,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-10 border border-dashed border-borderline bg-plum-alt/60 rounded-ws">
      <div className="w-10 h-10 flex items-center justify-center border border-borderline bg-plum text-lavender rounded-ws mb-3">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-heading text-sm font-semibold text-ivory">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs text-ink/80 leading-relaxed">{description}</p>
      {phaseNote && (
        <span className="mt-3 font-mono text-[11px] text-burnt bg-plum px-2 py-0.5 border border-burnt/40 rounded-ws">
          {phaseNote}
        </span>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
