import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useIsMobile } from './lib/useViewport'
import Login from './screens/Login'
import MobileSupervisor from './screens/mobile/MobileSupervisor'
import MobileEmergency from './screens/mobile/MobileEmergency'
import MobileWorkers from './screens/mobile/MobileWorkers'
import MobileAlerts from './screens/mobile/MobileAlerts'
import MobileMore from './screens/mobile/MobileMore'
import WebSupervisor from './screens/web/WebSupervisor'
import WebEmergency from './screens/web/WebEmergency'
import WorkersPage from './screens/web/WorkersPage'
import WorkerDetailPage from './screens/web/WorkerDetailPage'
import AlertsPage from './screens/web/AlertsPage'
import SitesPage from './screens/web/SitesPage'
import SettingsPage from './screens/web/SettingsPage'
import MonitoringPage from './screens/web/MonitoringPage'
import DevicesPage from './screens/web/DevicesPage'
import ReportsPage from './screens/web/ReportsPage'

const MOBILE_REDIRECTS = {
  '/dashboard': '/m',
  '/emergency': '/m/emergency',
  '/workers': '/m/workers',
  '/alerts': '/m/alerts',
  '/settings': '/m/more',
  '/sites': '/m/more',
  '/devices': '/m/more',
  '/reports': '/m/more',
  '/monitoring': '/m'
}

export default function App() {
  const isMobile = useIsMobile()
  const { pathname } = useLocation()

  if (isMobile && MOBILE_REDIRECTS[pathname]) return <Navigate to={MOBILE_REDIRECTS[pathname]} replace />

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Web supervisor */}
        <Route path="/dashboard" element={<WebSupervisor />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/workers" element={<WorkersPage />} />
        <Route path="/workers/:id" element={<WorkerDetailPage />} />
        <Route path="/sites" element={<SitesPage />} />
        <Route path="/devices" element={<DevicesPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* Web emergency */}
        <Route path="/emergency" element={<WebEmergency />} />

        {/* Mobile */}
        <Route path="/m" element={<MobileFrame><MobileSupervisor /></MobileFrame>} />
        <Route path="/m/emergency" element={<MobileFrame><MobileEmergency /></MobileFrame>} />
        <Route path="/m/workers" element={<MobileFrame><MobileWorkers /></MobileFrame>} />
        <Route path="/m/alerts" element={<MobileFrame><MobileAlerts /></MobileFrame>} />
        <Route path="/m/more" element={<MobileFrame><MobileMore /></MobileFrame>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

function MobileFrame({ children }) {
  const isMobile = useIsMobile()
  if (isMobile) return <>{children}</>
  return (
    <div className="min-h-screen bg-neutral-200 flex items-center justify-center py-8 px-4">
      <div className="w-[400px] bg-white rounded-[36px] shadow-2xl overflow-hidden border-[10px] border-neutral-900 relative">
        <div className="overflow-y-auto max-h-[820px] relative">{children}</div>
      </div>
    </div>
  )
}
