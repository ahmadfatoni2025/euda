import { useRef } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import Icon from '../ui/Icon'

function FloatingAvatar({
  src,
  className,
  size = 'size-11',
  drift = 8,
  duration = 3.8,
}) {
  return (
    <div
      data-float
      data-drift={drift}
      data-duration={duration}
      className={`absolute hidden -translate-x-1/2 -translate-y-1/2 md:block ${className}`}
    >
      <span className="block rounded-full border-[3px] border-white bg-white shadow-[0_14px_30px_-14px_rgba(15,23,42,0.42)] ring-1 ring-border">
        <img
          src={src}
          alt=""
          loading="lazy"
          className={`${size} rounded-full object-cover`}
        />
      </span>
    </div>
  )
}

function IconCard({
  icon,
  className,
  badgeIcon = 'check',
  badgeClass,
  drift = 10,
  duration = 4.2,
}) {
  return (
    <div
      data-float
      data-drift={drift}
      data-duration={duration}
      className={`absolute hidden -translate-x-1/2 -translate-y-1/2 md:block ${className}`}
    >
      <div className="relative grid size-[52px] place-items-center rounded-[16px] border border-border bg-white shadow-soft">
        <span className="grid size-8 place-items-center rounded-[12px] bg-blue-soft text-blue">
          <Icon name={icon} size={16} strokeWidth={2.2} />
        </span>
        <span
          className={`absolute -right-2 -top-1.5 grid size-[18px] place-items-center rounded-full border-2 border-white text-white ${badgeClass || 'bg-blue'
            }`}
        >
          <Icon name={badgeIcon} size={9} strokeWidth={3} />
        </span>
      </div>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <strong className="block text-[clamp(27px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.045em] text-ink">
        {value}
      </strong>
      <span className="mt-1.5 block text-[11px] font-medium leading-[1.35] text-ink-muted">
        {label}
      </span>
    </div>
  )
}

const CHIPS = [
  { icon: 'bookOpen', label: 'SD, SMP, SMA, Mahasiswa & Umum' },
  { icon: 'users', label: 'Tutor terseleksi & ramah' },
  { icon: 'barChart', label: 'Laporan rutin untuk orang tua' },
  { icon: 'calendar', label: 'Jadwal fleksibel jam & hari' },
]

export default function AboutSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const nodes = gsap.utils.toArray('[data-float]', sectionRef.current)
      nodes.forEach((node, index) => {
        const drift = Number(node.dataset.drift || 8)
        const duration = Number(node.dataset.duration || 3.8)
        const direction = index % 2 === 0 ? 1 : -1

        gsap.to(node, {
          y: direction * drift,
          x: direction * drift * 0.45,
          rotation: direction * 1.5,
          duration,
          delay: (index % 4) * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })

      const arcs = gsap.utils.toArray('[data-arc]', sectionRef.current)
      gsap.to(arcs, {
        opacity: 0.5,
        duration: 2.8,
        delay: (i) => i * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      className="relative scroll-mt-[100px] max-[1080px]:scroll-mt-[92px] overflow-hidden bg-white py-12"
      id="tentang"
      aria-labelledby="about-title"
    >
      <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%_-_48px))] max-[640px]:w-[calc(100%_-_36px)]">
        <div className="relative mx-auto max-w-[1060px]" data-reveal>
          {/* Garis lengkung dekoratif */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 aspect-[1200/620] w-[min(1240px,155vw)] -translate-x-1/2 max-[760px]:w-[170vw]"
          >
            <svg
              viewBox="0 0 1200 620"
              fill="none"
              className="absolute inset-0 size-full"
            >
              <circle
                data-arc
                cx="600"
                cy="600"
                r="570"
                stroke="#e9eff8"
                strokeWidth="1.5"
              />
              <circle
                data-arc
                cx="600"
                cy="600"
                r="480"
                stroke="#e4ebf6"
                strokeWidth="1.5"
              />
              <circle
                data-arc
                cx="600"
                cy="600"
                r="390"
                stroke="#dfe8f5"
                strokeWidth="1.5"
              />
            </svg>

            {/* Node mengambang di sepanjang lengkungan */}
            <div data-float data-drift="7" data-duration="3.4" className="absolute left-1/2 top-[4%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-border bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_12px_28px_-18px_rgba(15,23,42,0.35)]">
              <img
                src="/images/hero-bimbel.jpg"
                alt=""
                loading="lazy"
                className="size-7 rounded-full object-cover"
              />
              <span className="whitespace-nowrap text-[11px] font-semibold text-ink">
                Kelas Interaktif
              </span>
            </div>

            <IconCard
              icon="graduationCap"
              badgeIcon="sparkles"
              className="left-[30%] top-[27%]"
            />

            <div data-float data-drift="9" data-duration="4" className="absolute left-[70%] top-[14%] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2 shadow-[0_12px_28px_-18px_rgba(15,23,42,0.35)] md:flex">
              <span className="grid size-5 place-items-center rounded-full bg-accent-soft text-accent">
                <Icon name="star" size={11} className="fill-accent" />
              </span>
              <span className="whitespace-nowrap text-[11px] font-semibold text-ink">
                4.9/5 Rating
              </span>
            </div>

            <div data-float data-drift="8" data-duration="3.6" className="absolute left-1/2 top-[34%] hidden -translate-x-1/2 -translate-y-1/2 md:block">
              <span className="block rounded-full border-[3px] border-white bg-white shadow-[0_14px_30px_-14px_rgba(15,23,42,0.42)] ring-1 ring-border">
                <img
                  src="/images/program-sma-utbk.jpg"
                  alt=""
                  loading="lazy"
                  className="size-11 rounded-full object-cover"
                />
              </span>
            </div>

            <FloatingAvatar
              src="/images/program-sd-smp.jpg"
              className="left-[22%] top-[50%]"
            />

            <FloatingAvatar
              src="/images/program-mahasiswa-umum.jpg"
              className="left-[86%] top-[55%]"
              size="size-10"
            />

            <div data-float data-drift="10" data-duration="4.1" className="absolute left-[82%] top-[32%] hidden size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-[#34c77b] text-white shadow-soft ring-1 ring-[#bfe8ce] md:grid">
              <Icon name="check" size={14} strokeWidth={3} />
            </div>

            <FloatingAvatar
              src="/images/hero-bimbel.jpg"
              className="left-[12%] top-[68%]"
              size="size-10"
            />

          </div>

          {/* Konten utama */}
          <div className="relative z-10 flex flex-col items-center pt-[clamp(170px,18vw,225px)] max-[760px]:pt-[130px]">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#bfe8ce] bg-[#e9f8ef] px-3.5 py-2 text-[11px] font-bold text-[#128a4a] md:hidden">
              <span className="grid size-4 place-items-center rounded-full bg-[#16a34a] text-white">
                <Icon name="check" size={10} strokeWidth={3} />
              </span>
              Tentang EduA Indonesia
            </p>

            <div className="grid grid-cols-4 gap-x-[clamp(20px,4vw,52px)] gap-y-6 max-[760px]:grid-cols-2">
              <Stat value="5.000+" label="Siswa & Alumni" />
              <Stat value="180+" label="Tutor Aktif" />
              <Stat value="95%" label="Siswa Naik Nilai" />
              <Stat value="45+" label="Area & Cabang" />
            </div>

            <h2
              id="about-title"
              className="mt-8 max-w-[700px] text-center text-[clamp(28px,4.1vw,46px)] font-bold leading-[1.14] tracking-[-0.04em] text-balance text-ink max-[640px]:mt-7"
            >
              Teman Belajar <span className="text-blue">Terpercaya</span> dari SD
              hingga Dunia Kerja
            </h2>

            <p className="mt-4 max-w-[650px] text-center text-[13px] leading-[1.75] text-ink-muted max-[640px]:text-[12.5px]">
              EduA Indonesia adalah lembaga bimbingan belajar yang menghadirkan
              tutor-tutor berpengalaman, komunikatif, dan sabar untuk mendampingi
              setiap proses belajar siswa. Mulai dari pendampingan PR harian SD &
              SMP, persiapan ujian dan UTBK/SNBT SMA, hingga bimbingan mata
              kuliah mahasiswa dan kelas keterampilan untuk umum maupun pegawai.
            </p>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-2.5 max-[640px]:mt-7">
              {CHIPS.map((chip) => (
                <li
                  key={chip.label}
                  className="flex items-center gap-2 rounded-[10px] border border-border-strong/80 bg-white px-3.5 py-2.5 text-[11.5px] font-semibold leading-[1.3] text-ink-soft shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  <Icon
                    name={chip.icon}
                    size={14}
                    strokeWidth={2.1}
                    className="flex-none text-ink-muted"
                  />
                  {chip.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
