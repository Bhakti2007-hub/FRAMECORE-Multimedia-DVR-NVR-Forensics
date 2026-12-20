import type { ReactNode } from 'react';

interface PanelProps {
  title?: string;
  subtitle?: string;
  code?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Panel({
  title,
  subtitle,
  code,
  actions,
  children,
  className = '',
  bodyClassName = 'p-4',
}: PanelProps) {
  return (
    <section
      className={`border border-borderline bg-burgundy/90 rounded-ws flex flex-col ${className}`}
    >
      {(title || actions) && (
        <header className="flex items-center justify-between gap-3 border-b border-borderline bg-plum-alt/80 px-4 py-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {code && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-burnt bg-plum px-1.5 py-0.5 border border-borderline rounded-ws">
                  {code}
                </span>
              )}
              {title && (
                <h2 className="font-heading text-sm font-semibold text-ivory truncate">
                  {title}
                </h2>
              )}
            </div>
            {subtitle && (
              <p className="mt-0.5 text-xs text-lavender truncate">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
