import { useEffect, useState } from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const get = () => typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT
  const [isMobile, setIsMobile] = useState(get)
  useEffect(() => {
    const onResize = () => setIsMobile(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return isMobile
}
