import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/Brand'
import { ShieldCheck, HardHat, Heart } from 'lucide-react'
import { useApp } from '../lib/AppState'
import { useIsMobile } from '../lib/useViewport'

export default function Login() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const { signIn, session } = useApp()

  // Already signed in → bounce to the matching home.
  useEffect(() => {
    if (!session.role) return
    if (session.role === 'supervisor') navigate(isMobile ? '/m' : '/dashboard', { replace: true })
    else if (session.role === 'emergency') navigate(isMobile ? '/m/emergency' : '/emergency', { replace: true })
    else if (session.role === 'worker') navigate('/m', { replace: true })
  }, [session.role, isMobile, navigate])

  const enter = (role) => {
    signIn(role)
    if (role === 'supervisor') navigate(isMobile ? '/m' : '/dashboard')
    else if (role === 'emergency') navigate(isMobile ? '/m/emergency' : '/emergency')
    else navigate('/m')
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3"><BrandMark size="lg" tagline theme="dark" /></div>
          <p className="text-white/60 text-sm mt-4">IoT-enabled safety helmet monitoring</p>
        </div>

        <div className="bg-neutral-800/60 border border-white/5 rounded-2xl p-6">
          <h2 className="font-semibold mb-1">Demo access</h2>
          <p className="text-xs text-white/60 mb-5">Pick a role to enter the demo. No password needed.</p>

          <div className="space-y-3">
            <RoleButton
              icon={<ShieldCheck size={20} className="text-helmet" />}
              title="Supervisor"
              sub="Full site oversight: workers, alerts, sensors"
              onClick={() => enter('supervisor')}
            />
            <RoleButton
              icon={<Heart size={20} className="text-red-400" />}
              title="Emergency Contact"
              sub="Family / next-of-kin view for one worker"
              onClick={() => enter('emergency')}
            />
            <RoleButton
              icon={<HardHat size={20} className="text-yellow-300" />}
              title="Worker (Mobile)"
              sub="Simple status + emergency button"
              onClick={() => enter('worker')}
            />
          </div>

          <p className="text-[11px] text-white/40 mt-5">
            UI prototype with full local state. Sensor values are simulated; everything you add is saved to your browser.
          </p>
        </div>
      </div>
    </div>
  )
}

function RoleButton({ icon, title, sub, onClick }) {
  return (
    <button onClick={onClick} className="w-full bg-white/[0.04] hover:bg-white/[0.08] transition border border-white/5 rounded-xl p-4 flex items-center gap-3 text-left">
      <div className="bg-white/5 w-11 h-11 rounded-lg flex items-center justify-center shrink-0">{icon}</div>
      <div className="flex-1">
        <div className="font-semibold">{title}</div>
        <div className="text-xs text-white/60">{sub}</div>
      </div>
      <span className="text-white/40 text-xl">›</span>
    </button>
  )
}
