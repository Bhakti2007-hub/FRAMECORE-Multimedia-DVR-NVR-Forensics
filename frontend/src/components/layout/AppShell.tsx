import { useState } from 'react';
import type { ReactNode } from 'react';
import type { SystemHealthState } from '../../hooks/useSystemHealth';
import { Sidebar } from './Sidebar';
import { StatusBar } from './StatusBar';
import { TopBar } from './TopBar';

interface AppShellProps {
  pageTitle: string;
  systemHealth: SystemHealthState;
  children: ReactNode;
}

export function AppShell({ pageTitle, systemHealth, children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen w-full flex overflow-hidden bg-plum text-ink">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          pageTitle={pageTitle}
          onMenuToggle={() => setSidebarOpen(true)}
          systemHealth={systemHealth}
        />
        <main className="flex-1 overflow-y-auto bg-plum p-4 md:p-5">
          <div className="max-w-[1440px] mx-auto space-y-4">{children}</div>
        </main>
        <StatusBar systemHealth={systemHealth} />
      </div>
    </div>
  );
}
