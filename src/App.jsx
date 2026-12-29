import { motion } from 'framer-motion'
import {
  HeartPulse,
  Thermometer,
  Activity,
  Bell,
  Wifi,
  BatteryFull,
  ShieldCheck,
  Watch,
  Camera,
  Users,
  Instagram,
  ArrowRight,
  Menu,
} from 'lucide-react'
import { useState } from 'react'
import PulseDivider from './components/PulseDivider.jsx'
import BandIllustration from './components/BandIllustration.jsx'
import PhoneMock from './components/PhoneMock.jsx'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: '#sensor', label: 'Sensor' },
    { href: '#cara-kerja', label: 'Cara Kerja' },
    { href: '#monitoring', label: 'Monitoring' },
    { href: '#dokumentasi', label: 'Dokumentasi' },
    { href: '#spesifikasi', label: 'Spesifikasi' },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-brand-line/70 bg-brand-bg/80 shadow-[0_6px_24px_rgba(7,85,105,0.05)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-display text-lg tracking-tight text-brand-ink">CARESENSE</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-brand-inkSoft transition hover:text-brand-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#kontak"
          className="hidden rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20 transition hover:bg-brand-primaryDeep md:inline-block"
        >
          Hubungi Kami
        </a>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu"
        >
          <Menu className="h-5 w-5 text-brand-ink" />
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-line/70 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-brand-inkSoft" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#kontak" className="mt-1 rounded-full bg-brand-primary px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-primaryDeep">
              Hubungi Kami
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="genz-grid relative mx-auto max-w-6xl overflow-hidden rounded-b-[3rem] px-6 pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="absolute -right-20 top-2 h-64 w-64 rounded-full bg-brand-accent/15 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-20 bottom-4 h-48 w-48 rounded-full bg-teal-300/15 blur-3xl" aria-hidden="true" />
      <div className="grid items-center gap-14 md:grid-cols-2">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.p variants={fadeUp} className="sticker w-fit -rotate-2 rounded-full bg-yellow-300 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-brand-ink">
            care tech, but make it human ✦
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-4xl font-bold leading-[0.98] tracking-[-0.06em] text-brand-ink sm:text-5xl md:text-[3.7rem]"
          >
            Detik pertama setelah jatuh, yang paling menentukan.
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-md text-lg leading-relaxed text-brand-inkSoft">
            CARESENSE adalah gelang pintar yang membaca detak jantung, suhu tubuh, dan
            gerakan lansia sepanjang hari — lalu mengirim notifikasi ke keluarga
            lewat aplikasi Blynk begitu jatuh terdeteksi.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#cara-kerja"
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-primary/20 transition hover:bg-brand-primaryDeep"
            >
              Lihat cara kerjanya
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#sensor"
              className="text-sm font-semibold text-brand-ink underline decoration-brand-line decoration-2 underline-offset-4 transition hover:decoration-brand-primary"
            >
              Spesifikasi sensor
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex w-fit items-center gap-6 rounded-2xl border border-brand-line bg-white/70 px-5 py-4 shadow-sm backdrop-blur-sm">
            <div>
              <p className="font-display text-2xl text-brand-ink">3</p>
              <p className="text-xs text-brand-inkFaint">sensor terintegrasi</p>
            </div>
            <div className="h-8 w-px bg-brand-line" />
            <div>
              <p className="font-display text-2xl text-brand-ink">24/7</p>
              <p className="text-xs text-brand-inkFaint">pemantauan berkelanjutan</p>
            </div>
            <div className="h-8 w-px bg-brand-line" />
            <div>
              <p className="font-display text-2xl text-brand-ink">Blynk</p>
              <p className="text-xs text-brand-inkFaint">notifikasi ke keluarga</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        >
          <BandIllustration />
        </motion.div>
      </div>
    </section>
  )
}

function StatsBand() {
  return (
    <section className="ocean-panel wave-edge py-14 pb-20 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.1fr,1fr] md:items-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-2xl leading-snug sm:text-3xl"
        >
          WHO memperkirakan sekitar 28–35% lansia usia 65 tahun ke atas
          mengalami jatuh setidaknya sekali dalam setahun — dan risikonya
          meningkat seiring usia.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-blue-100/80"
        >
          Masalahnya bukan hanya jatuhnya — tapi berapa lama sebelum ada yang
          tahu. CARESENSE dirancang untuk mempersempit jarak itu, dari kejadian
          sampai keluarga menerima kabar.
        </motion.p>
      </div>
    </section>
  )
}

const sensors = [
  {
    icon: HeartPulse,
    part: 'MAX30102',
    title: 'Detak Jantung',
    body: 'Sensor optik pada permukaan gelang membaca detak jantung dan kadar oksigen darah dari pembuluh di pergelangan tangan, memberi gambaran kondisi kardiovaskular lansia dari waktu ke waktu.',
    reads: ['Detak jantung (BPM)',],
  },
  {
    icon: Thermometer,
    part: 'MLX90614',
    title: 'Suhu Tubuh',
    body: 'Sensor inframerah non-kontak mengukur suhu tubuh tanpa menyentuh kulit langsung, sehingga tetap nyaman dipakai seharian dan tidak mengiritasi kulit lansia yang sensitif.',
    reads: ['Suhu tubuh (°C)'],
  },
  {
    icon: Activity,
    part: 'MPU6050',
    title: 'Gerak & Deteksi Jatuh',
    body: 'Accelerometer dan gyroscope 6-axis membaca perubahan orientasi dan percepatan gelang secara terus-menerus, lalu mengenali pola khas gerakan jatuh dan membedakannya dari aktivitas biasa.',
    reads: ['Orientasi & posisi', 'Percepatan mendadak'],
  },
]

function Sensors() {
  return (
    <section id="sensor" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="max-w-xl"
      >
        <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
          Di dalam gelang
        </motion.p>
        <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
          Tiga sensor, satu tujuan: tahu lebih cepat.
        </motion.h2>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="mt-12 grid gap-5 md:grid-cols-3"
      >
        {sensors.map((s) => (
          <motion.div
            key={s.part}
            variants={fadeUp}
            className="group flex flex-col rounded-[2rem] border border-brand-line bg-brand-surface p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:rotate-[0.5deg] hover:border-brand-primary/40 hover:shadow-xl hover:shadow-brand-primary/10"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primaryLight text-brand-primary transition group-hover:rotate-6 group-hover:bg-brand-primary group-hover:text-white">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs tracking-wide text-brand-inkFaint">{s.part}</span>
            </div>
            <h3 className="mt-5 font-display text-xl text-brand-ink">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-inkSoft">{s.body}</p>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-brand-line pt-5">
              {s.reads.map((r) => (
                <span
                  key={r}
                  className="rounded-full bg-brand-bg px-3 py-1 text-[11px] font-medium text-brand-inkSoft"
                >
                  {r}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

const steps = [
  {
    n: '01',
    title: 'Deteksi',
    body: 'MPU6050 menangkap perubahan orientasi dan percepatan mendadak yang khas dari gerakan jatuh, bukan sekadar duduk atau berbaring.',
  },
  {
    n: '02',
    title: 'Konfirmasi',
    body: 'Mikrokontroler pada gelang memvalidasi pola gerakan selama beberapa saat untuk menghindari alarm palsu dari gerakan biasa.',
  },
  {
    n: '03',
    title: 'Kirim',
    body: 'Setelah jatuh terkonfirmasi, data dikirim melalui WiFi ke server Blynk bersama pembacaan detak jantung, SpO2, dan suhu terkini.',
  },
  {
    n: '04',
    title: 'Notifikasi',
    body: 'Keluarga atau pengasuh menerima notifikasi langsung di aplikasi Blynk dan bisa melihat kondisi lansia tanpa harus menelepon dulu.',
  },
]

function HowItWorks() {
  return (
    <section id="cara-kerja" className="relative overflow-hidden border-y border-brand-line/70 bg-brand-primaryLight py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="max-w-xl"
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Dari kejadian ke kabar
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
            Empat langkah, berjalan dalam hitungan detik.
          </motion.h2>
        </motion.div>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mt-14 grid gap-8 md:grid-cols-4"
        >
          {steps.map((s, i) => (
            <motion.li key={s.n} variants={fadeUp} className="relative rounded-3xl border border-transparent p-4 transition hover:border-brand-primary/15 hover:bg-white/50">
              <span className="font-display text-4xl text-brand-primary/25">{s.n}</span>
              <h3 className="mt-3 font-display text-lg text-brand-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-inkSoft">{s.body}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute -right-6 top-2 hidden h-4 w-4 text-brand-primary/35 md:block" />
              )}
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}

function Monitoring() {
  return (
    <section id="monitoring" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Dipantau lewat Blynk
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
            Keluarga tetap terhubung, tanpa harus di rumah.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-md text-base leading-relaxed text-brand-inkSoft">
            Semua pembacaan sensor dikirim ke aplikasi Blynk secara berkala.
            Keluarga bisa memantau detak jantung, dan suhu tubuh lansia
            dari mana saja, dan langsung menerima notifikasi begitu status
            berubah menjadi waspada.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 space-y-4">
            {[
              'Pembaruan data setiap beberapa detik, tanpa perlu buka aplikasi terus-menerus',
              'Notifikasi push langsung saat jatuh terdeteksi',
              'Riwayat pembacaan tersimpan untuk dilihat kembali',
            ].map((t) => (
              <div key={t} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primaryLight text-brand-primary">
                  <Bell className="h-3 w-3" />
                </span>
                <p className="text-sm text-brand-inkSoft">{t}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <PhoneMock />
        </motion.div>
      </div>
    </section>
  )
}

const documentation = [
  {
    type: 'image',
    src: '/dokumentasi/gelang.jpeg',
    title: 'Rangkaian gelang CARESENSE',
    description: 'Dokumentasi perangkat gelang IoT yang sedang dikembangkan.',
  },
  {
    type: 'image',
    src: '/dokumentasi/WhatsApp Image 2026-08-03 at 12.51.30.jpeg',
    title: 'Perakitan perangkat',
    description: 'Proses penyusunan komponen pada prototipe gelang.',
  },
  {
    type: 'image',
    src: '/dokumentasi/WhatsApp Image 2026-08-03 at 12.51.30 (1).jpeg',
    title: 'Notifikasi di aplikasi',
    description: 'Contoh notifikasi yang dikirim ke aplikasi Blynk.',
  },
  {
    type: 'image',
    src: '/dokumentasi/WhatsApp Image 2026-08-03 at 12.51.51.jpeg',
    title: 'Monitoring',
    description: 'Dokumentasi monitoring dari Blynk CARESENSE.',
  },
  {
    type: 'video',
    src: '/dokumentasi/WhatsApp Video 2026-08-03 at 12.51.50.mp4',
    title: 'Video demonstrasi',
    description: 'Rekaman demonstrasi alat saat digunakan dan diuji.',
  },
]

function Documentation() {
  return (
    <section id="dokumentasi" className="genz-grid border-y border-brand-line/70 bg-brand-primaryLight py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Dokumentasi alat
            </motion.p>
            <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
              Dari gelang hingga data di genggaman.
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-sm leading-relaxed text-brand-inkSoft">
            Gambaran perangkat CARESENSE dan alur pemantauan yang terhubung ke aplikasi keluarga.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {documentation.map((item) => {
            return (  
              <motion.figure key={item.title} variants={fadeUp} className="group overflow-hidden rounded-[2rem] border border-brand-line bg-brand-bg shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-primary/10">
                {item.type === 'video' ? (
                  <video controls className="h-80 w-full bg-brand-ink object-cover">
                    <source src={item.src} type="video/mp4" />
                    Browser Anda tidak mendukung pemutaran video.
                  </video>
                ) : (
                  <div className="flex h-80 w-full items-center justify-center bg-brand-primaryLight p-4">
                    <img src={item.src} alt={item.title} className="h-full w-full object-contain transition duration-500 group-hover:scale-105" loading="lazy" />
                  </div>
                )}
                <figcaption className="p-6">
                  <div className="flex items-center gap-2 text-brand-primary">
                    <Camera className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">Dokumentasi</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-inkSoft">{item.description}</p>
                </figcaption>
              </motion.figure>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

const features = [
  { icon: Wifi, title: 'Terhubung WiFi', body: 'Mengirim data ke Blynk selama gelang berada dalam jangkauan WiFi rumah.' },
  { icon: BatteryFull, title: 'Baterai tahan lama', body: 'Dirancang untuk pemakaian seharian penuh tanpa sering dilepas untuk mengisi daya.' },
  { icon: ShieldCheck, title: 'Ringan & nyaman', body: 'Bentuk gelang yang ramping, aman disentuh kulit, cocok dipakai sepanjang hari.' },
  { icon: Bell, title: 'Notifikasi cepat', body: 'Alur deteksi-konfirmasi-kirim dirancang berjalan singkat agar keluarga tahu lebih awal.' },
]

function Features() {
  return (
    <section id="spesifikasi" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="grid gap-8 md:grid-cols-4"
      >
        {features.map((f) => (
          <motion.div key={f.title} variants={fadeUp} className="rounded-3xl border border-brand-line bg-white/65 p-5 shadow-sm backdrop-blur-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-primaryLight text-brand-primary">
              <f.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg text-brand-ink">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-inkSoft">{f.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

const teamMembers = [
  { name: 'Febiana', role: 'Anggota', photo: '/team/febiana.webp', accent: 'from-cyan-400 to-sky-600', instagram: 'https://www.instagram.com/fbian.naa/' },
  { name: 'Gendies', role: 'Anggota', photo: '/team/gendies.webp', accent: 'from-teal-400 to-emerald-600', instagram: 'https://www.instagram.com/ndisss.22/' },
  { name: 'Kresna', role: 'Ketua Tim', photo: '/team/kresna.webp', accent: 'from-blue-500 to-brand-primaryDeep', instagram: 'https://www.instagram.com/krysnaaw._/' },
  { name: 'Rifqi', role: 'Anggota', photo: '/team/rifqi.webp', accent: 'from-sky-400 to-brand-primary', instagram: 'https://www.instagram.com/kiivrnt/' },
]

function Team() {
  return (
    <section id="tim" className="bg-cyan-50/70 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mx-auto max-w-xl text-center"
        >
          <motion.div variants={fadeUp} className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-primaryLight text-brand-primary">
            <Users className="h-5 w-5" />
          </motion.div>
          <motion.p variants={fadeUp} className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Megalodon Team  {/*  */}
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 font-display text-3xl text-brand-ink sm:text-4xl">
            Dibuat bersama, untuk rasa aman keluarga.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {teamMembers.map((member, index) => (
            <motion.article key={member.name} variants={fadeUp} className="group relative overflow-hidden rounded-3xl border border-brand-line bg-white p-6 text-center shadow-sm shadow-brand-primary/5 transition duration-300 hover:-translate-y-1.5 hover:border-brand-primary/30 hover:shadow-xl hover:shadow-brand-primary/10">
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${member.accent}`} />
              <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.18em] text-brand-inkFaint">0{index + 1}</span>
              <div className={`relative mx-auto h-20 w-20 overflow-hidden rounded-[1.6rem] bg-gradient-to-br ${member.accent} shadow-lg shadow-brand-primary/20 ring-4 ring-brand-primaryLight transition duration-300 group-hover:rotate-3 group-hover:scale-105`}>
                <img
                  src={member.photo}
                  alt={`Foto ${member.name}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-brand-ink/55 py-1 text-center font-mono text-[10px] font-medium tracking-[0.15em] text-white backdrop-blur-sm">
                  {member.initials}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl text-brand-ink">{member.name}</h3>
              <p className={`mx-auto mt-2 w-fit rounded-full bg-brand-primaryLight px-3 py-1 text-xs font-semibold text-brand-primary`}>{member.role}</p>
              <a
                href={member.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${member.name}`}
                className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-inkSoft transition hover:border-brand-primary hover:bg-brand-primary hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section id="kontak" className="mx-auto max-w-6xl px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="ocean-panel rounded-band px-8 py-14 text-center text-white shadow-2xl shadow-brand-primary/20 sm:px-16"
      >
        <h2 className="mx-auto max-w-lg font-display text-3xl leading-tight sm:text-4xl">
          Ingin tahu lebih dulu, bukan belakangan.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-blue-100/80">
          Tertarik memasang CARESENSE untuk anggota keluarga Anda, atau ingin
          mendiskusikan proyek ini lebih lanjut? Hubungi kami.
        </p>
        <a
          href="https://www.instagram.com/krysnaaw._/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-primary transition hover:bg-brand-primaryLight"
        >
          Hubungi Megalodon Team
          <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-brand-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-brand-inkFaint sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-display text-brand-ink">CARESENSE</span>
        </div>
        <p>MAX30102 · MLX90614 · MPU6050 · Blynk</p>
        <p>Proyek gelang IoT pendeteksi jatuh untuk lansia</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg font-body text-brand-ink antialiased">
      <Nav />
      <Hero />
      <div className="mx-auto max-w-6xl px-6">
        <PulseDivider label="Vital thread" />
      </div>
      <StatsBand />
      <Sensors />
      <HowItWorks />
      <div className="mx-auto max-w-6xl px-6">
        <PulseDivider label="Live" tone="accent" />
      </div>
      <Monitoring />
      <Documentation />
      <Features />
      <Team />
      <CTA />
      <Footer />
    </div>
  )
}