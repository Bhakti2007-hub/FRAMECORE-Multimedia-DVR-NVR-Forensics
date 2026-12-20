import {
  Activity,
  Binary,
  BookOpen,
  FileText,
  Film,
  Grid3x3,
  LayoutDashboard,
  Plug,
  ShieldCheck,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export interface NavItem {
  path: string;
  label: string;
  code: string;
  icon: LucideIcon;
  group: 'Workspace' | 'Forensic Engines' | 'Records & Reference';
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Overview', code: '00', icon: LayoutDashboard, group: 'Workspace' },
  { path: '/ingestion', label: 'Recording Ingestion', code: 'A', icon: Upload, group: 'Workspace' },
  { path: '/inspector', label: 'Media Inspector', code: 'C', icon: Film, group: 'Forensic Engines' },
  { path: '/binary', label: 'Binary Laboratory', code: 'B', icon: Binary, group: 'Forensic Engines' },
  { path: '/frames', label: 'Frame Explorer', code: 'D', icon: Grid3x3, group: 'Forensic Engines' },
  { path: '/timeline', label: 'Timeline Analysis', code: 'E', icon: SlidersHorizontal, group: 'Forensic Engines' },
  { path: '/vendors', label: 'Vendor Registry', code: 'F', icon: Plug, group: 'Forensic Engines' },
  { path: '/anomalies', label: 'Anomaly Analysis', code: 'G', icon: Activity, group: 'Forensic Engines' },
  { path: '/evidence', label: 'Evidence Vault', code: 'H', icon: ShieldCheck, group: 'Records & Reference' },
  { path: '/reports', label: 'Technical Reports', code: 'I', icon: FileText, group: 'Records & Reference' },
  { path: '/docs', label: 'Documentation', code: 'REF', icon: BookOpen, group: 'Records & Reference' },
];

const GROUPS: NavItem['group'][] = ['Workspace', 'Forensic Engines', 'Records & Reference'];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-plum/80 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-burgundy border-r border-borderline flex flex-col transition-transform duration-150 lg:static lg:translate-x-0 shrink-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-14 px-4 border-b border-borderline bg-plum flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 bg-plum-alt border border-burnt rounded-ws flex items-center justify-center shrink-0">
              <div className="w-3 h-3 border border-burnt relative">
                <div className="w-1 h-1 bg-burnt absolute -top-0.5 -right-0.5" />
              </div>
            </div>
            <div className="min-w-0 leading-tight">
              <div className="font-heading text-sm font-bold tracking-wider text-ivory">
                FRAMECORE
              </div>
              <div className="font-mono text-[10px] text-lavender truncate">
                MULTIMEDIA FORENSICS
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1 text-lavender hover:text-ivory"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
          {GROUPS.map((group) => (
            <div key={group}>
              <div className="px-2.5 mb-1.5 font-mono text-[10px] uppercase tracking-widest text-lavender/80">
                {group}
              </div>
              <ul className="space-y-0.5">
                {NAV_ITEMS.filter((item) => item.group === group).map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `group flex items-center justify-between gap-2 px-2.5 py-2 text-xs rounded-ws border transition-colors ${
                            isActive
                              ? 'bg-purple text-ivory border-burnt/60 border-l-2 border-l-burnt font-medium'
                              : 'text-ink/85 border-transparent hover:bg-plum-alt hover:text-ivory hover:border-borderline'
                          }`
                        }
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-3.5 h-3.5 shrink-0 text-lavender group-[.active]:text-burnt" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="font-mono text-[10px] text-lavender/70 shrink-0">
                          {item.code}
                        </span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-borderline bg-plum/70 text-[11px] space-y-1">
          <div className="font-mono text-burnt uppercase tracking-wider text-[10px]">
            SIH26150 Reference
          </div>
          <p className="text-lavender leading-snug">
            Independent DVR/NVR forensics workstation. Not an official NTRO product.
          </p>
        </div>
      </aside>
    </>
  );
}
