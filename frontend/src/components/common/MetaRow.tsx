interface MetaRowProps {
  label: string;
  value: string;
  mono?: boolean;
  highlight?: boolean;
}

export function MetaRow({ label, value, mono = true, highlight = false }: MetaRowProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-borderline/60 last:border-b-0 text-xs">
      <span className="text-lavender shrink-0">{label}</span>
      <span
        className={`text-right truncate ${mono ? 'font-mono' : ''} ${
          highlight ? 'text-burnt font-medium' : 'text-ivory'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
