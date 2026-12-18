import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/gsap'
import { waLink } from '../../utils/links'
import ButtonLink from '../ui/ButtonLink'
import Icon from '../ui/Icon'

const ROLES = [
  {
    id: 'siswa',
    label: 'Siswa / Orang Tua',
    icon: 'users',
    subtitle: 'Pantau jadwal kelas, materi belajar, dan laporan nilai.',
  },
  {
    id: 'tutor',
    label: 'Tutor EduA',
    icon: 'graduationCap',
    subtitle: 'Kelola jadwal mengajar, absensi siswa, dan catatan sesi.',
  },
]

const HIGHLIGHTS = [
  { icon: 'calendar', label: 'Jadwal' },
  { icon: 'barChart', label: 'Laporan' },
  { icon: 'bookOpen', label: 'Materi' },
]

function StarsCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion()) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let frameId = 0
    const stars = []
    const starCount = 100

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < starCount; i += 1) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.4 + 0.3,
        opacity: Math.random(),
        speed: Math.random() * 0.012 + 0.004,
        direction: Math.random() > 0.5 ? 1 : -1,
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const star of stars) {
        star.opacity += star.speed * star.direction
        if (star.opacity > 0.92 || star.opacity < 0.08) {
          star.direction *= -1
        }
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        ctx.fill()
      }
      frameId = window.requestAnimationFrame(render)
    }

    frameId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}

export default function LoginSection() {
  const siswaEmailId = useId()
  const siswaHintId = useId()
  const siswaEmailErrorId = useId()
  const siswaPasswordId = useId()
  const siswaPasswordErrorId = useId()
  const siswaRememberId = useId()

  const tutorEmailId = useId()
  const tutorHintId = useId()
  const tutorEmailErrorId = useId()
  const tutorPasswordId = useId()
  const tutorPasswordErrorId = useId()
  const tutorRememberId = useId()

  const siswaPaneRef = useRef(null)
  const tutorPaneRef = useRef(null)
  const [viewportHeight, setViewportHeight] = useState(undefined)

  const [role, setRole] = useState('siswa')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  })
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  })
  const [statusMessage, setStatusMessage] = useState(null)

  const activeRole = ROLES.find((item) => item.id === role) || ROLES[0]
  const isTutor = role === 'tutor'

  useLayoutEffect(() => {
    const syncHeight = () => {
      const activePane = isTutor ? tutorPaneRef.current : siswaPaneRef.current
      if (activePane) {
        setViewportHeight(activePane.offsetHeight)
      }
    }

    syncHeight()
    window.addEventListener('resize', syncHeight)
    return () => window.removeEventListener('resize', syncHeight)
  }, [isTutor, errors.email, errors.password])

  const getFieldError = (fieldName, value) => {
    if (fieldName === 'email') {
      if (!value.trim()) {
        return 'Masukkan alamat email akun EduA Anda.'
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Gunakan format email yang valid, misalnya nama@email.com.'
      }
      return ''
    }

    if (fieldName === 'password') {
      if (!value) {
        return 'Masukkan kata sandi akun Anda.'
      }
      if (value.length < 6) {
        return 'Kata sandi minimal 6 karakter.'
      }
      return ''
    }

    return ''
  }

  const handleFieldBlur = (fieldName, value) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }))
    setErrors((prev) => ({
      ...prev,
      [fieldName]: getFieldError(fieldName, value),
    }))
  }

  const handleRoleSwitch = (nextRole) => {
    if (nextRole === role) return
    setRole(nextRole)
    setStatusMessage(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextEmailError = getFieldError('email', email)
    const nextPasswordError = getFieldError('password', password)

    setTouched({ email: true, password: true })
    setErrors({
      email: nextEmailError,
      password: nextPasswordError,
    })

    if (nextEmailError || nextPasswordError) {
      setStatusMessage(null)
      const firstInvalidId = nextEmailError
        ? isTutor
          ? tutorEmailId
          : siswaEmailId
        : isTutor
          ? tutorPasswordId
          : siswaPasswordId
      document.getElementById(firstInvalidId)?.focus()
      return
    }

    setStatusMessage({
      text: `Siap masuk sebagai ${activeRole.label} dengan ${email.trim()}. Hubungkan endpoint autentikasi Anda di handler submit ini.`,
    })
  }

  const inputBaseClass =
    'w-full rounded-[14px] border bg-surface py-3 pl-10 pr-4 text-base text-ink transition-all duration-300 placeholder:text-ink-muted/70 focus:-translate-y-0.5 focus:bg-white focus:outline-none focus:ring-2 focus:shadow-[0_10px_20px_-8px_rgba(47,107,255,0.22)]'

  const renderEmailField = (id, hintId, errorId) => (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        Alamat Email
      </label>
      <span id={hintId} className="mt-0.5 block text-xs text-ink-muted">
        Format: nama@email.com
      </span>
      <div className="relative mt-1.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
        >
          <Icon name="mail" size={17} />
        </span>
        <input
          id={id}
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            const val = e.target.value
            setEmail(val)
            setStatusMessage(null)
            if (touched.email) {
              setErrors((prev) => ({
                ...prev,
                email: getFieldError('email', val),
              }))
            }
          }}
          onBlur={(e) => handleFieldBlur('email', e.target.value)}
          autoComplete="username"
          spellCheck={false}
          enterKeyHint="next"
          required
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? `${hintId} ${errorId}` : hintId}
          placeholder="contoh@email.com"
          className={`${inputBaseClass} ${errors.email
            ? 'border-accent bg-accent-soft/40 focus:border-accent focus:ring-accent/25'
            : 'border-border-strong focus:border-blue focus:ring-blue/20'
            }`}
        />
      </div>
      {errors.email ? (
        <p
          id={errorId}
          className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent-dark"
        >
          <span role="img" aria-label="Error">
            !
          </span>
          {errors.email}
        </p>
      ) : null}
    </div>
  )

  const renderPasswordField = (id, errorId, rememberInputId) => (
    <>
      <div>
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={id} className="block text-sm font-semibold text-ink">
            Kata Sandi
          </label>
          <a
            href={waLink(
              '6281234567890',
              'Halo EduA Indonesia, saya lupa kata sandi akun portal EduA saya. Mohon bantuan reset kata sandi.',
            )}
            target="_blank"
            rel="noreferrer"
            className="text-[0.8125rem] font-semibold text-blue transition-colors hover:text-blue-dark hover:underline"
          >
            Lupa kata sandi?
          </a>
        </div>
        <div className="relative mt-1.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
          >
            <Icon name="lock" size={17} />
          </span>
          <input
            id={id}
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              const val = e.target.value
              setPassword(val)
              setStatusMessage(null)
              if (touched.password) {
                setErrors((prev) => ({
                  ...prev,
                  password: getFieldError('password', val),
                }))
              }
            }}
            onBlur={(e) => handleFieldBlur('password', e.target.value)}
            autoComplete="current-password"
            enterKeyHint="done"
            minLength={6}
            required
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={errors.password ? errorId : undefined}
            placeholder="Masukkan kata sandi"
            className={`${inputBaseClass} pr-12 ${errors.password
              ? 'border-accent bg-accent-soft/40 focus:border-accent focus:ring-accent/25'
              : 'border-border-strong focus:border-blue focus:ring-blue/20'
              }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-pressed={showPassword}
            aria-label={
              showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
            }
            className="absolute right-2.5 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-[10px] text-ink-soft transition-colors hover:bg-blue-soft hover:text-blue"
          >
            <Icon name={showPassword ? 'eyeOff' : 'eye'} size={17} />
          </button>
        </div>
        {errors.password ? (
          <p
            id={errorId}
            className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent-dark"
          >
            <span role="img" aria-label="Error">
              !
            </span>
            {errors.password}
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={rememberInputId}
          className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft select-none"
        >
          <input
            id={rememberInputId}
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="size-4 cursor-pointer rounded border-border-strong accent-blue"
          />
          Ingat saya di perangkat ini
        </label>
      </div>
    </>
  )

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6"
      id="login"
      aria-labelledby="login-title"
    >
      {/* Latar Gradien Bergerak & Bintang */}
      <div
        aria-hidden="true"
        className="animate-login-gradient fixed inset-0 z-0 bg-[linear-gradient(-45deg,#142d88,#1d4ed8,#2f6bff,#6aa6f2)]"
      />
      <StarsCanvas />
      <span
        aria-hidden="true"
        className="pointer-events-none fixed left-[8%] top-[12%] z-0 hidden size-28 rounded-full bg-white/10 blur-[2px] md:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[10%] right-[10%] z-0 hidden size-40 rounded-full bg-white/10 blur-[2px] md:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1040px]">
        <div className="animate-login-card-in flex flex-col overflow-hidden rounded-[26px] border border-white/35 bg-white/90 shadow-[0_32px_70px_-24px_rgba(8,24,68,0.55)] backdrop-blur-xl md:flex-row">
          {/* Kolom Kiri — Panel Sambutan EduA */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-panel p-7 text-white md:w-[46%] md:p-11">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 size-52 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22),transparent_68%)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 size-56 rounded-full bg-[radial-gradient(circle,rgba(143,194,251,0.25),transparent_70%)]"
            />

            <div className="relative z-[1] flex items-center justify-between gap-3">
              <ButtonLink to="/" variant="glass" size="sm">
                <Icon name="arrowLeft" size={15} /> Beranda
              </ButtonLink>
              <span className="inline-flex items-center gap-2 rounded-pill border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold tracking-[0.02em] backdrop-blur-sm">
                <Icon name="sparkles" size={13} />
                Portal EduA
              </span>
            </div>

            <div className="relative z-[1] my-8 text-center">
              <div className="animate-login-float mx-auto mb-5 grid size-20 place-items-center rounded-[24px] border border-white/30 bg-white/15 shadow-[0_20px_40px_-18px_rgba(8,24,68,0.65)] backdrop-blur-md">
                <Icon name="graduationCap" size={38} strokeWidth={2} />
              </div>

              <h1
                id="login-title"
                className="text-[clamp(1.5rem,2.6vw,2.125rem)] font-bold leading-[1.15] tracking-[-0.035em] text-balance"
              >
                Selamat Datang di EduA!
              </h1>
              <p className="mx-auto mt-3 max-w-[34ch] text-[clamp(0.875rem,1vw,0.95rem)] leading-[1.65] text-white/85">
                {activeRole.subtitle}
              </p>

              <div className="mt-7 flex justify-center gap-6">
                {HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="text-center">
                    <span className="mx-auto mb-1.5 grid size-11 place-items-center rounded-full border border-white/25 bg-white/15 backdrop-blur-sm">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <span className="text-xs font-semibold text-white/90">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="relative z-[1] text-center text-xs text-white/75">
              Butuh bantuan akses?{' '}
              <a
                href={waLink(
                  '6281234567890',
                  'Halo EduA Indonesia, saya membutuhkan bantuan akses login portal EduA.',
                )}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-white underline decoration-white/50 underline-offset-4 hover:text-[#eaf3ff]"
              >
                Chat Admin WhatsApp
              </a>
            </p>
          </div>

          {/* Kolom Kanan — Form dengan Sliding Tab & Viewport Halus */}
          <div className="flex flex-col justify-center bg-white/90 p-6 sm:p-8 md:w-[54%] md:p-11">
            <div className="mx-auto w-full max-w-[430px]">
              <div className="mb-6 text-center md:text-left">
                <h2 className="text-[clamp(1.375rem,2vw,1.75rem)] font-bold tracking-[-0.03em] text-ink">
                  Selamat Datang Kembali
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  Pilih peran dan masukkan akun EduA Anda untuk melanjutkan.
                </p>
              </div>

              {statusMessage ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-5 flex items-start gap-2.5 rounded-[14px] border border-[#bbf7d0] bg-[#f0fdf4] p-3.5 text-[0.8125rem] leading-[1.55] text-[#166534]"
                >
                  <Icon
                    name="checkCircle"
                    size={17}
                    className="mt-0.5 flex-none text-[#16a34a]"
                  />
                  <span>{statusMessage.text}</span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Tab Peran dengan Indikator Geser Halus */}
                <div
                  className="relative flex rounded-[14px] border border-border bg-surface p-1"
                  role="tablist"
                  aria-label="Pilih jenis akun"
                >
                  <div
                    aria-hidden="true"
                    className="absolute bottom-1 left-1 top-1 rounded-[10px] bg-white shadow-soft ring-1 ring-border transition-transform duration-300 ease-out"
                    style={{
                      width: 'calc(50% - 4px)',
                      transform: isTutor ? 'translateX(100%)' : 'translateX(0)',
                    }}
                  />
                  {ROLES.map((item) => {
                    const isActive = role === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleRoleSwitch(item.id)}
                        className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] px-3 py-2.5 text-[0.8125rem] font-bold transition-colors duration-300 ${isActive
                          ? 'text-blue-dark'
                          : 'text-ink-soft hover:text-ink'
                          }`}
                      >
                        <Icon name={item.icon} size={15} />
                        {item.label}
                      </button>
                    )
                  })}
                </div>

                {/* Viewport Konten Tab dengan Transisi Tinggi & Geser Halus */}
                <div
                  className="relative w-full overflow-hidden transition-[height] duration-300 ease-in-out"
                  style={
                    viewportHeight !== undefined
                      ? { height: `${viewportHeight}px` }
                      : undefined
                  }
                >
                  <div
                    className="flex w-[200%] items-start transition-transform duration-300 ease-in-out"
                    style={{
                      transform: isTutor
                        ? 'translateX(-50%)'
                        : 'translateX(0%)',
                    }}
                  >
                    {/* Pane 1 — Siswa / Orang Tua */}
                    <div
                      ref={siswaPaneRef}
                      aria-hidden={isTutor}
                      className={`w-1/2 flex-none space-y-4 px-0.5 py-1 transition-opacity duration-300 ${isTutor
                        ? 'pointer-events-none opacity-0'
                        : 'opacity-100'
                        }`}
                    >
                      {renderEmailField(
                        siswaEmailId,
                        siswaHintId,
                        siswaEmailErrorId,
                      )}
                      {renderPasswordField(
                        siswaPasswordId,
                        siswaPasswordErrorId,
                        siswaRememberId,
                      )}
                    </div>

                    {/* Pane 2 — Tutor EduA */}
                    <div
                      ref={tutorPaneRef}
                      aria-hidden={!isTutor}
                      className={`w-1/2 flex-none space-y-4 px-0.5 py-1 transition-opacity duration-300 ${isTutor
                        ? 'opacity-100'
                        : 'pointer-events-none opacity-0'
                        }`}
                    >
                      {renderEmailField(
                        tutorEmailId,
                        tutorHintId,
                        tutorEmailErrorId,
                      )}
                      {renderPasswordField(
                        tutorPasswordId,
                        tutorPasswordErrorId,
                        tutorRememberId,
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-[linear-gradient(135deg,#2f6bff_0%,#142d88_100%)] px-6 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-14px_rgba(37,99,235,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.75)] active:translate-y-0"
                >
                  Masuk Sekarang
                  <Icon name="arrowRight" size={17} />
                </button>
              </form>

              <div className="mt-7 border-t border-border pt-5 text-center">
                <p className="text-sm text-ink-soft">
                  Belum punya akun?{' '}
                  <a
                    href={waLink(
                      '6281234567890',
                      'Halo EduA Indonesia, saya ingin mendaftar akun dan konsultasi kelas di EduA.',
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-blue transition-colors hover:text-blue-dark hover:underline"
                  >
                    Daftar sekarang
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
