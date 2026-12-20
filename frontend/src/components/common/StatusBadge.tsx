type BadgeTone = 'active' | 'warning' | 'neutral' | 'error' | 'foundation';

const TONE_CLASSES: Record<BadgeTone, string> = {
  active: 'bg-burnt/20 text-burnt border-burnt/60',
  foundation: 'bg-purple/50 text-ivory border-purple',
  warning: 'bg-burnt/15 text-ivory border-burnt/40',
  neutral: 'bg-plum-alt text-lavender border-borderline',
  error: 'bg-plum text-burnt border-burnt',
};

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

export function StatusBadge({ label, tone = 'neutral' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider border rounded-ws ${TONE_CLASSES[tone]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          tone === 'active' || tone === 'error'
            ? 'bg-burnt'
            : tone === 'foundation'
              ? 'bg-ivory'
              : 'bg-lavender'
        }`}
      />
      {label}
    </span>
  );
}
