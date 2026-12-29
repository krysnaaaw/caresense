import { motion } from 'framer-motion'

// The recurring signature element: an ECG-style thread that stitches every
// section together, echoing the continuous vital-sign line the bracelet
// itself is always drawing. Redraws itself each time it scrolls into view.
export default function PulseDivider({ tone = 'primary', label }) {
  const stroke =
    tone === 'accent' ? '#38BDF8' : tone === 'surface' ? '#F2FBFC' : '#087E8B'

  return (
    <div className="relative flex items-center gap-4 py-2" aria-hidden="true">
      <div className="h-px flex-1 bg-brand-line/70" />
      <svg
        width="120"
        height="28"
        viewBox="0 0 120 28"
        fill="none"
        className="shrink-0"
      >
        <motion.path
          d="M0 14 H32 L40 4 L48 24 L56 14 H70 L76 20 L82 8 L88 14 H120"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
      </svg>
      {label ? (
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-inkFaint">
          {label}
        </span>
      ) : null}
      <div className="h-px flex-1 bg-brand-line/70" />
    </div>
  )
}
