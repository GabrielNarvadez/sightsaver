import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useIsMobile } from './lib/useViewport'
import Login from './screens/Login'
import MobileSupervisor from './screens/mobile/MobileSupervisor'
import MobileEmergency from './screens/mobile/MobileEmergency'
import WebSupervisor from './screens/web/WebSupervisor'
import WebEmergency from './screens/web/WebEmergency'

export default function App() {
  const isMobile = useIsMobile()
  const { pathname } = useLocation()

  // Auto-redirect web routes to mobile equivalents on small screens.
  if (isMobile && pathname === '/dashboard') return <Navigate to="/m" replace />
  if (isMobile && pathname === '/emergency') return <Navigate to="/m/emergency" replace />

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<WebSupervisor />} />
        <Route path="/emergency" element={<WebEmergency />} />

        {/* Mobile routes (rendered inside a centered phone-sized container on desktop for showcase) */}
        <Route path="/m" element={<MobileFrame><MobileSupervisor /></MobileFrame>} />
        <Route path="/m/emergency" element={<MobileFrame><MobileEmergency /></MobileFrame>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

// On desktop, wrap mobile views in a phone-sized container so they stay narrow.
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
