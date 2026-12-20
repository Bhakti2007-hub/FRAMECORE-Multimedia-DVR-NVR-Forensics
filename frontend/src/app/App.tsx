import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { NAV_ITEMS } from '../components/layout/Sidebar';
import { useSystemHealth } from '../hooks/useSystemHealth';
import { AnomalyAnalysis } from '../pages/AnomalyAnalysis';
import { BinaryLaboratory } from '../pages/BinaryLaboratory';
import { Documentation } from '../pages/Documentation';
import { EvidenceVault } from '../pages/EvidenceVault';
import { FrameExplorer } from '../pages/FrameExplorer';
import { MediaInspector } from '../pages/MediaInspector';
import { Overview } from '../pages/Overview';
import { RecordingIngestion } from '../pages/RecordingIngestion';
import { TechnicalReports } from '../pages/TechnicalReports';
import { TimelineAnalysis } from '../pages/TimelineAnalysis';
import { VendorRegistry } from '../pages/VendorRegistry';

function WorkstationRoutes() {
  const location = useLocation();
  const systemHealth = useSystemHealth(30000);
  const activeItem = NAV_ITEMS.find((item) => item.path === location.pathname);
  const pageTitle = activeItem?.label ?? 'Overview';

  return (
    <AppShell pageTitle={pageTitle} systemHealth={systemHealth}>
      <Routes>
        <Route path="/" element={<Overview systemHealth={systemHealth} />} />
        <Route path="/ingestion" element={<RecordingIngestion />} />
        <Route path="/inspector" element={<MediaInspector />} />
        <Route path="/binary" element={<BinaryLaboratory />} />
        <Route path="/frames" element={<FrameExplorer />} />
        <Route path="/timeline" element={<TimelineAnalysis />} />
        <Route path="/vendors" element={<VendorRegistry />} />
        <Route path="/anomalies" element={<AnomalyAnalysis />} />
        <Route path="/evidence" element={<EvidenceVault />} />
        <Route path="/reports" element={<TechnicalReports />} />
        <Route path="/docs" element={<Documentation />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <WorkstationRoutes />
    </BrowserRouter>
  );
}
