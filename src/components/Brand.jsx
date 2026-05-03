// SightSaver brand mark — black "SIGHT" + helmet-yellow "SAVER" with shield icon.
export function BrandMark({ size = 'md', tagline = false, theme = 'dark' }) {
  const sizes = {
    sm: { logo: 24, sight: 'text-base', saver: 'text-base', tag: 'text-[10px]' },
    md: { logo: 32, sight: 'text-xl', saver: 'text-xl', tag: 'text-[11px]' },
    lg: { logo: 36, sight: 'text-2xl', saver: 'text-2xl', tag: 'text-xs' }
  }
  const s = sizes[size]
  const inkColor = theme === 'dark' ? 'text-white' : 'text-neutral-900'
  return (
    <div className="flex items-center gap-2">
      <Shield size={s.logo} />
      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className={`font-extrabold tracking-tight ${inkColor} ${s.sight}`}>SIGHT</span>
          <span className={`font-extrabold tracking-tight text-helmet ${s.saver}`}>SAVER</span>
        </div>
        {tagline && (
          <div className={`mt-0.5 ${theme === 'dark' ? 'text-white/60' : 'text-neutral-500'} ${s.tag}`}>
            Smart Helmet. Safer Workers.
          </div>
        )}
      </div>
    </div>
  )
}

function Shield({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 2 L28 6 V16 C28 23 22 28 16 30 C10 28 4 23 4 16 V6 Z" fill="#fbbf24" />
      <path d="M11 14 L15 18 L21 11" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}
