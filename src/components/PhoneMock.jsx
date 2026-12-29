import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HeartPulse, Thermometer, Activity, Wifi } from 'lucide-react'

const randomBetween = (min, max) => Math.round((Math.random() * (max - min) + min) * 10) / 10

export default function PhoneMock() {
  const [bpm, setBpm] = useState(78)
  const [spo2, setSpo2] = useState(97)
  const [temp, setTemp] = useState(36.6)
  const [fallAlert, setFallAlert] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setBpm(Math.round(randomBetween(66, 88)))
      setSpo2(Math.round(randomBetween(95, 99)))
      setTemp(randomBetween(36.1, 37.1))
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  const triggerFall = () => {
    setFallAlert(true)
    setTimeout(() => setFallAlert(false), 4200)
  }

  return (
    <div className="relative mx-auto w-[280px] select-none">
      {/* phone frame */}
      <div className="rounded-[2.75rem] border-[10px] border-brand-primaryDeep bg-brand-primaryDeep shadow-2xl shadow-brand-primaryDeep/30">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-ink">
          <div className="absolute left-1/2 top-0 h-5 w-24 -translate-x-1/2 rounded-b-xl bg-brand-primaryDeep" />

          <div className="px-4 pb-6 pt-8 font-body">
            <div className="flex items-center justify-between px-1">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">Blynk · Monitor</p>
                <p className="font-display text-lg text-white">Ibu Sartika</p>
              </div>
              <Wifi className="h-4 w-4 text-white/60" />
            </div>

            <AnimatePresence>
              {fallAlert && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden rounded-2xl bg-brand-danger px-3 py-2.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-white">
                    ⚠ Jatuh terdeteksi
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/85">
                    baru saja
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-white/[0.06] p-3">
                <div className="flex items-center gap-1.5 text-brand-danger">
                  <HeartPulse className="h-3.5 w-3.5" />
                  <span className="text-[10px] uppercase tracking-wide text-white/50">Detak Jantung</span>
                </div>
                <p className="mt-1.5 font-mono text-2xl text-white">{bpm}</p>
                <p className="text-[10px] text-white/40">BPM</p>
              </div>

              <div className="rounded-2xl bg-white/[0.06] p-3">
                <div className="flex items-center gap-1.5 text-brand-accent">
                  <Thermometer className="h-3.5 w-3.5" />
                  <span className="text-[10px] uppercase tracking-wide text-white/50">Suhu Tubuh</span>
                </div>
                <p className="mt-1.5 font-mono text-2xl text-white">{temp}</p>
                <p className="text-[10px] text-white/40">°C</p>
              </div>

              <div
                className={`rounded-2xl p-3 transition-colors ${
                  fallAlert ? 'bg-brand-danger/20' : 'bg-emerald-400/10'
                }`}
              >
                <span className="text-[10px] uppercase tracking-wide text-white/50">Status</span>
                <p
                  className={`mt-1.5 font-display text-base ${
                    fallAlert ? 'text-brand-danger' : 'text-emerald-300'
                  }`}
                >
                  {fallAlert ? 'Waspada' : 'Aman'}
                </p>
                <p className="text-[10px] text-white/40">MPU6050</p>
              </div>
            </div>

            <p className="mt-4 text-center text-[10px] text-white/35">
              Diperbarui setiap beberapa detik
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={triggerFall}
        className="mt-5 w-full rounded-full border border-brand-ink/15 bg-brand-surface px-4 py-2.5 text-xs font-semibold text-brand-ink transition hover:border-brand-danger hover:text-brand-danger"
      >
        Simulasikan notifikasi jatuh
      </button>
    </div>
  )
}
