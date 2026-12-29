import { motion } from 'framer-motion'

export default function BandIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md animate-drift">
      <div className="absolute inset-10 -z-10 rounded-full bg-cyan-300/25 blur-3xl" aria-hidden="true" />
      <svg viewBox="0 0 480 480" className="h-auto w-full overflow-visible" role="img" aria-label="Ilustrasi gelang pintar CARESENSE">
        <defs>
          <linearGradient id="strap" x1="80" y1="40" x2="405" y2="442" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5EEAD4" />
            <stop offset="0.45" stopColor="#087E8B" />
            <stop offset="1" stopColor="#075569" />
          </linearGradient>
          <linearGradient id="screen" x1="150" y1="150" x2="330" y2="330" gradientUnits="userSpaceOnUse">
            <stop stopColor="#123047" />
            <stop offset="1" stopColor="#075569" />
          </linearGradient>
          <linearGradient id="shine" x1="150" y1="150" x2="315" y2="315" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity="0.28" />
            <stop offset="0.45" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#075569" floodOpacity="0.24" />
          </filter>
        </defs>

        <motion.circle
          cx="380"
          cy="100"
          r="20"
          fill="#C084FC"
          fillOpacity="0.45"
          animate={{ y: [0, -9, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="87"
          cy="359"
          r="12"
          fill="#FDE047"
          fillOpacity="0.7"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M355 62 C405 92 424 135 414 174" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" opacity="0.8" />

        <g filter="url(#softShadow)">
          <motion.path
            d="M240 22 C100 22 40 111 40 240 C40 369 100 458 240 458 C380 458 440 369 440 240 C440 111 380 22 240 22 Z"
            fill="none"
            stroke="url(#strap)"
            strokeWidth="31"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
          <path
            d="M240 34 C110 34 54 119 54 240 C54 361 110 446 240 446 C370 446 426 361 426 240 C426 119 370 34 240 34 Z"
            fill="none"
            stroke="white"
            strokeOpacity="0.2"
            strokeWidth="3"
          />
        </g>

        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * Math.PI * 2
          const x = 240 + 199 * Math.cos(angle)
          const y = 240 + 199 * Math.sin(angle)
          return <circle key={i} cx={x} cy={y} r="2.2" fill="#DDF5F3" fillOpacity="0.55" />
        })}

        <motion.g
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.65, ease: 'easeOut' }}
        >
          <rect x="130" y="140" width="220" height="200" rx="48" fill="#063E4D" />
          <rect x="136" y="146" width="208" height="188" rx="42" fill="url(#screen)" stroke="#5EEAD4" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="146" y="156" width="188" height="168" rx="33" fill="url(#shine)" />

          <rect x="164" y="177" width="66" height="20" rx="10" fill="#DDF5F3" fillOpacity="0.12" />
          <text x="176" y="191" fill="#DDF5F3" fontSize="9" fontFamily="DM Mono, monospace" letterSpacing="1.2">LIVE • ON</text>
          <circle cx="311" cy="187" r="7" fill="#5EEAD4" />
          <circle cx="311" cy="187" r="11" fill="#5EEAD4" fillOpacity="0.17" />

          <motion.path
            d="M163 251 H192 L204 223 L219 278 L234 251 H252 L261 233 L271 251 H318"
            fill="none"
            stroke="#5EEAD4"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 1.05, duration: 1.1, ease: 'easeInOut' }}
          />
          <path d="M163 266 H318" stroke="#DDF5F3" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 5" />
          <text x="166" y="300" fill="#DDF5F3" fontSize="25" fontWeight="700" fontFamily="DM Mono, monospace">78</text>
          <text x="214" y="300" fill="#DDF5F3" fillOpacity="0.65" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="1">BPM</text>
          <text x="278" y="300" fill="#5EEAD4" fontSize="11" fontFamily="DM Mono, monospace">● AMAN</text>
        </motion.g>

        <motion.g
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '100px 116px' }}
        >
          <rect x="64" y="90" width="84" height="48" rx="19" fill="white" fillOpacity="0.9" />
          <text x="83" y="111" fill="#087E8B" fontSize="9" fontWeight="700" fontFamily="DM Mono, monospace">SAFE</text>
          <text x="78" y="126" fill="#4B697A" fontSize="8" fontFamily="DM Mono, monospace">24/7 CARE</text>
        </motion.g>
      </svg>
    </div>
  )
}
