import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import GridDecor from '../ui/GridDecor'
import Icon from '../ui/Icon'

function GalleryLightbox({ photo, onClose }) {
  const modalRef = useRef(null)
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from(modalRef.current, {
        autoAlpha: 0,
        duration: 0.25,
        ease: 'power2.out',
      })
      gsap.from(panelRef.current, {
        autoAlpha: 0,
        y: 24,
        scale: 0.96,
        duration: 0.35,
        ease: 'power3.out',
      })
    },
    { scope: modalRef },
  )

  // oxlint-disable-next-line react/refs
  const closeWithAnimation = contextSafe(() => {
    if (prefersReducedMotion() || !modalRef.current || !panelRef.current) {
      onClose()
      return
    }

    gsap
      .timeline({ onComplete: onClose })
      .to(
        panelRef.current,
        { autoAlpha: 0, y: 16, scale: 0.97, duration: 0.2, ease: 'power2.in' },
        0,
      )
      .to(
        modalRef.current,
        { autoAlpha: 0, duration: 0.2, ease: 'power2.in' },
        0,
      )
  })

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeWithAnimation()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [closeWithAnimation])

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-[rgba(8,20,46,0.72)] p-5 backdrop-blur-[8px]"
      onClick={closeWithAnimation}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-[820px] overflow-hidden rounded-[22px] bg-white shadow-[0_50px_100px_-30px_rgba(2,6,23,0.65)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="absolute right-[14px] top-[14px] z-[2] grid size-[38px] cursor-pointer place-items-center rounded-full border-none bg-white/[0.94] text-ink shadow-[0_8px_20px_rgba(15,23,42,0.28)] transition-colors duration-200 hover:bg-ink hover:text-white"
          aria-label="Tutup foto"
          onClick={closeWithAnimation}
        >
          <Icon name="close" size={19} />
        </button>

        <img
          className="max-h-[62vh] w-full bg-surface-strong object-cover object-top"
          src={photo.image}
          alt={photo.title}
        />

        <div className="px-6 pb-6 pt-5 max-[560px]:px-[18px] max-[560px]:pb-5 max-[560px]:pt-4">
          <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
            {photo.category}
          </span>
          <h3
            className="mt-1 text-[19px] font-semibold tracking-[-0.025em]"
            id="gallery-modal-title"
          >
            {photo.title}
          </h3>
          <p className="mt-[6px] text-[13px] leading-[1.65] text-ink-muted">
            {photo.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  const closeLightbox = useCallback(() => setSelectedPhoto(null), [])

  return (
    <section
      className="relative scroll-mt-[100px] max-[1080px]:scroll-mt-[92px] overflow-hidden bg-white py-[clamp(60px,6.6vw,88px)]"
      id="galeri"
      aria-labelledby="gallery-title"
    >
      <GridDecor />

      <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%_-_48px))] max-[640px]:w-[calc(100%_-_36px)]">
        <div data-reveal className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="inline-flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-blue" />
            Galeri · Suasana Belajar
          </p>

          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-1 max-[560px]:flex-nowrap max-[560px]:gap-x-2.5"
            role="group"
            aria-label="Filter galeri"
          >
            <button
              type="button"
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-[9px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-200 max-[560px]:text-[8.5px] max-[560px]:tracking-[0.1em] ${activeCategory === 'Semua' ? 'text-ink' : 'text-ink-muted/60 hover:text-blue'
                }`}
              aria-pressed={activeCategory === 'Semua'}
              onClick={() => setActiveCategory('Semua')}
            >
              <span
                aria-hidden="true"
                className={`size-1 rounded-full transition-colors duration-200 ${activeCategory === 'Semua' ? 'bg-blue' : 'bg-transparent'
                  }`}
              />
              Semua
            </button>
            <span aria-hidden="true" className="size-[3px] rounded-full bg-ink-muted/30 max-[560px]:hidden" />
            <button
              type="button"
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-[9px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-200 max-[560px]:text-[8.5px] max-[560px]:tracking-[0.1em] ${activeCategory === 'SMA & UTBK' ? 'text-ink' : 'text-ink-muted/60 hover:text-blue'
                }`}
              aria-pressed={activeCategory === 'SMA & UTBK'}
              onClick={() => setActiveCategory('SMA & UTBK')}
            >
              <span
                aria-hidden="true"
                className={`size-1 rounded-full transition-colors duration-200 ${activeCategory === 'SMA & UTBK' ? 'bg-blue' : 'bg-transparent'
                  }`}
              />
              SMA & UTBK
            </button>
            <span aria-hidden="true" className="size-[3px] rounded-full bg-ink-muted/30 max-[560px]:hidden" />
            <button
              type="button"
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-[9px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-200 max-[560px]:text-[8.5px] max-[560px]:tracking-[0.1em] ${activeCategory === 'SD & SMP' ? 'text-ink' : 'text-ink-muted/60 hover:text-blue'
                }`}
              aria-pressed={activeCategory === 'SD & SMP'}
              onClick={() => setActiveCategory('SD & SMP')}
            >
              <span
                aria-hidden="true"
                className={`size-1 rounded-full transition-colors duration-200 ${activeCategory === 'SD & SMP' ? 'bg-blue' : 'bg-transparent'
                  }`}
              />
              SD & SMP
            </button>
            <span aria-hidden="true" className="size-[3px] rounded-full bg-ink-muted/30 max-[560px]:hidden" />
            <button
              type="button"
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-none bg-transparent p-0 text-[9px] font-extrabold uppercase tracking-[0.16em] transition-colors duration-200 max-[560px]:text-[8.5px] max-[560px]:tracking-[0.1em] ${activeCategory === 'Mahasiswa & Umum'
                ? 'text-ink'
                : 'text-ink-muted/60 hover:text-blue'
                }`}
              aria-pressed={activeCategory === 'Mahasiswa & Umum'}
              onClick={() => setActiveCategory('Mahasiswa & Umum')}
            >
              <span
                aria-hidden="true"
                className={`size-1 rounded-full transition-colors duration-200 ${activeCategory === 'Mahasiswa & Umum' ? 'bg-blue' : 'bg-transparent'
                  }`}
              />
              Mahasiswa & Umum
            </button>
          </div>
        </div>

        <div
          data-reveal
          className="mt-5 flex items-end justify-between gap-8 max-[860px]:mt-4 max-[860px]:flex-col max-[860px]:items-start max-[860px]:gap-3"
        >
          <h2
            className="text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink"
            id="gallery-title"
          >
            Suasana belajar
            <br />
            <span className="text-blue/40">di EduA.</span>
          </h2>

          <div className="max-w-[290px] shrink-0 pb-1 max-[860px]:max-w-[420px]">
            <p className="text-[12px] leading-[1.7] text-ink-muted">
              Momen nyata dari kelas privat, kelompok kecil, dan sesi online —
              tempat siswa berlatih tanpa takut salah.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[0.16em] text-ink-muted">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-green" />
              04 foto · satu kelas
            </p>
          </div>
        </div>

        <div data-reveal className="relative mt-[58px] max-[960px]:mt-8">
          <svg
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[60px] w-full max-[960px]:hidden"
            viewBox="0 0 1120 60"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 26C280 46 840 46 1120 26"
              stroke="#dfe3ee"
              strokeWidth="1.4"
            />
          </svg>

          <ul className="relative m-0 flex list-none items-start gap-4 p-0 max-[960px]:grid max-[960px]:grid-cols-2 max-[960px]:gap-4 max-[560px]:gap-3">
            <li
              className={`w-[calc((100%_-_48px)/4)] shrink-0 max-[960px]:mt-0 max-[960px]:w-auto ${activeCategory === 'Semua' || activeCategory === 'SMA & UTBK'
                ? 'mt-[33px] block'
                : 'hidden'
                }`}
            >
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="flex flex-col items-center max-[960px]:hidden"
                >
                  <span className="size-[7px] rounded-full border border-[#d9ddea] bg-white" />
                  <span className="h-[56px] w-px bg-[#dfe3ee]" />
                  <span className="relative h-[13px] w-[22px] rounded-[4px] border border-[#d3d9e8] bg-[#f2f5fa] shadow-[inset_0_1px_0_#fff]">
                    <span className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d3d9e8] bg-white" />
                  </span>
                </span>

                <button
                  type="button"
                  className="group w-full cursor-pointer rounded-[16px] border border-[#e9ecf5] bg-white p-[9px] text-left shadow-[0_22px_44px_-30px_rgba(17,32,74,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-32px_rgba(17,32,74,0.5)]"
                  onClick={() =>
                    setSelectedPhoto({
                      title: 'Bimbingan Privat SMA',
                      category: 'SMA & UTBK',
                      description:
                        'Sesi belajar 1-on-1 bersama tutor ramah untuk pendalaman materi sekolah dan persiapan ujian.',
                      image: '/images/hero-bimbel.jpg',
                    })
                  }
                  aria-label="Lihat foto: Bimbingan Privat SMA"
                >
                  <span className="flex items-center justify-between px-[3px] pb-[9px] pt-[2px] text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80">
                    <span>EduA · Kelas</span>
                    <span>#01</span>
                  </span>
                  <span className="relative block overflow-hidden rounded-[11px] bg-surface-strong">
                    <img
                      className="aspect-[4/3.4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      src="/images/hero-bimbel.jpg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <span className="block px-[3px] pt-[13px]">
                    <span className="block text-[16.5px] font-semibold leading-[1.22] tracking-[-0.025em] text-ink max-[560px]:text-[13.5px]">
                      Bimbingan Privat SMA
                    </span>
                    <span className="mt-[3px] block text-[10.5px] text-ink-muted max-[560px]:text-[9.5px]">
                      SMA & UTBK
                    </span>
                  </span>
                  <span className="mt-[13px] flex items-center justify-between border-t border-[#eef1f7] px-[3px] pb-[3px] pt-[9px]">
                    <span className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80 transition-colors duration-200 group-hover:text-ink">
                      Lihat foto
                    </span>
                    <span className="grid size-[26px] place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                      <Icon name="arrowUpRight" size={12} />
                    </span>
                  </span>
                </button>
              </div>
            </li>

            <li
              className={`w-[calc((100%_-_48px)/4)] shrink-0 max-[960px]:mt-0 max-[960px]:w-auto ${activeCategory === 'Semua' || activeCategory === 'SD & SMP'
                ? 'mt-[39px] block'
                : 'hidden'
                }`}
            >
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="flex flex-col items-center max-[960px]:hidden"
                >
                  <span className="size-[7px] rounded-full border border-[#d9ddea] bg-white" />
                  <span className="h-[100px] w-px bg-[#dfe3ee]" />
                  <span className="relative h-[13px] w-[22px] rounded-[4px] border border-[#d3d9e8] bg-[#f2f5fa] shadow-[inset_0_1px_0_#fff]">
                    <span className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d3d9e8] bg-white" />
                  </span>
                </span>

                <button
                  type="button"
                  className="group w-full cursor-pointer rounded-[16px] border border-[#e9ecf5] bg-white p-[9px] text-left shadow-[0_22px_44px_-30px_rgba(17,32,74,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-32px_rgba(17,32,74,0.5)]"
                  onClick={() =>
                    setSelectedPhoto({
                      title: 'Kelas Ceria SD & SMP',
                      category: 'SD & SMP',
                      description:
                        'Pendampingan belajar siswa berseragam SD dan SMP dengan metode interaktif yang mudah dipahami.',
                      image: '/images/program-sd-smp.jpg',
                    })
                  }
                  aria-label="Lihat foto: Kelas Ceria SD & SMP"
                >
                  <span className="flex items-center justify-between px-[3px] pb-[9px] pt-[2px] text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80">
                    <span>EduA · Kelas</span>
                    <span>#02</span>
                  </span>
                  <span className="relative block overflow-hidden rounded-[11px] bg-surface-strong">
                    <img
                      className="aspect-[4/3.4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      src="/images/program-sd-smp.jpg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <span className="block px-[3px] pt-[13px]">
                    <span className="block text-[16.5px] font-semibold leading-[1.22] tracking-[-0.025em] text-ink max-[560px]:text-[13.5px]">
                      Kelas Ceria SD & SMP
                    </span>
                    <span className="mt-[3px] block text-[10.5px] text-ink-muted max-[560px]:text-[9.5px]">
                      SD & SMP
                    </span>
                  </span>
                  <span className="mt-[13px] flex items-center justify-between border-t border-[#eef1f7] px-[3px] pb-[3px] pt-[9px]">
                    <span className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80 transition-colors duration-200 group-hover:text-ink">
                      Lihat foto
                    </span>
                    <span className="grid size-[26px] place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                      <Icon name="arrowUpRight" size={12} />
                    </span>
                  </span>
                </button>
              </div>
            </li>

            <li
              className={`w-[calc((100%_-_48px)/4)] shrink-0 max-[960px]:mt-0 max-[960px]:w-auto ${activeCategory === 'Semua' || activeCategory === 'SMA & UTBK'
                ? 'mt-[39px] block'
                : 'hidden'
                }`}
            >
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="flex flex-col items-center max-[960px]:hidden"
                >
                  <span className="size-[7px] rounded-full border border-[#d9ddea] bg-white" />
                  <span className="h-[70px] w-px bg-[#dfe3ee]" />
                  <span className="relative h-[13px] w-[22px] rounded-[4px] border border-[#d3d9e8] bg-[#f2f5fa] shadow-[inset_0_1px_0_#fff]">
                    <span className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d3d9e8] bg-white" />
                  </span>
                </span>

                <button
                  type="button"
                  className="group w-full cursor-pointer rounded-[16px] border border-[#e9ecf5] bg-white p-[9px] text-left shadow-[0_22px_44px_-30px_rgba(17,32,74,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-32px_rgba(17,32,74,0.5)]"
                  onClick={() =>
                    setSelectedPhoto({
                      title: 'Pembahasan Soal Matematika SMA',
                      category: 'SMA & UTBK',
                      description:
                        'Diskusi konsep dan trik cepat menyelesaikan soal ujian serta UTBK/SNBT bersama tutor ahli.',
                      image: '/images/program-sma-utbk.jpg',
                    })
                  }
                  aria-label="Lihat foto: Pembahasan Soal Matematika SMA"
                >
                  <span className="flex items-center justify-between px-[3px] pb-[9px] pt-[2px] text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80">
                    <span>EduA · Kelas</span>
                    <span>#03</span>
                  </span>
                  <span className="relative block overflow-hidden rounded-[11px] bg-surface-strong">
                    <img
                      className="aspect-[4/3.4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      src="/images/program-sma-utbk.jpg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <span className="block px-[3px] pt-[13px]">
                    <span className="block text-[16.5px] font-semibold leading-[1.22] tracking-[-0.025em] text-ink max-[560px]:text-[13.5px]">
                      Pembahasan Soal Matematika SMA
                    </span>
                    <span className="mt-[3px] block text-[10.5px] text-ink-muted max-[560px]:text-[9.5px]">
                      SMA & UTBK
                    </span>
                  </span>
                  <span className="mt-[13px] flex items-center justify-between border-t border-[#eef1f7] px-[3px] pb-[3px] pt-[9px]">
                    <span className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80 transition-colors duration-200 group-hover:text-ink">
                      Lihat foto
                    </span>
                    <span className="grid size-[26px] place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                      <Icon name="arrowUpRight" size={12} />
                    </span>
                  </span>
                </button>
              </div>
            </li>

            <li
              className={`w-[calc((100%_-_48px)/4)] shrink-0 max-[960px]:mt-0 max-[960px]:w-auto ${activeCategory === 'Semua' || activeCategory === 'Mahasiswa & Umum'
                ? 'mt-[33px] block'
                : 'hidden'
                }`}
            >
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="flex flex-col items-center max-[960px]:hidden"
                >
                  <span className="size-[7px] rounded-full border border-[#d9ddea] bg-white" />
                  <span className="h-[104px] w-px bg-[#dfe3ee]" />
                  <span className="relative h-[13px] w-[22px] rounded-[4px] border border-[#d3d9e8] bg-[#f2f5fa] shadow-[inset_0_1px_0_#fff]">
                    <span className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d3d9e8] bg-white" />
                  </span>
                </span>

                <button
                  type="button"
                  className="group w-full cursor-pointer rounded-[16px] border border-[#e9ecf5] bg-white p-[9px] text-left shadow-[0_22px_44px_-30px_rgba(17,32,74,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-32px_rgba(17,32,74,0.5)]"
                  onClick={() =>
                    setSelectedPhoto({
                      title: 'Mentoring Mahasiswa & Pegawai',
                      category: 'Mahasiswa & Umum',
                      description:
                        'Kelas fleksibel untuk mahasiswa dan karyawan yang ingin meningkatkan kemampuan akademik maupun kerja.',
                      image: '/images/program-mahasiswa-umum.jpg',
                    })
                  }
                  aria-label="Lihat foto: Mentoring Mahasiswa & Pegawai"
                >
                  <span className="flex items-center justify-between px-[3px] pb-[9px] pt-[2px] text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80">
                    <span>EduA · Kelas</span>
                    <span>#04</span>
                  </span>
                  <span className="relative block overflow-hidden rounded-[11px] bg-surface-strong">
                    <img
                      className="aspect-[4/3.4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      src="/images/program-mahasiswa-umum.jpg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <span className="block px-[3px] pt-[13px]">
                    <span className="block text-[16.5px] font-semibold leading-[1.22] tracking-[-0.025em] text-ink max-[560px]:text-[13.5px]">
                      Mentoring Mahasiswa & Pegawai
                    </span>
                    <span className="mt-[3px] block text-[10.5px] text-ink-muted max-[560px]:text-[9.5px]">
                      Mahasiswa & Umum
                    </span>
                  </span>
                  <span className="mt-[13px] flex items-center justify-between border-t border-[#eef1f7] px-[3px] pb-[3px] pt-[9px]">
                    <span className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/80 transition-colors duration-200 group-hover:text-ink">
                      Lihat foto
                    </span>
                    <span className="grid size-[26px] place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45">
                      <Icon name="arrowUpRight" size={12} />
                    </span>
                  </span>
                </button>
              </div>
            </li>
          </ul>
        </div>

        <div
          data-reveal
          className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[8px] font-extrabold uppercase tracking-[0.16em] text-ink-muted/60 max-[560px]:mt-6"
        >
          <p>Setiap sesi punya cerita.</p>
          <p>Klik foto untuk memperbesar</p>
        </div>
      </div>

      {selectedPhoto ? (
        <GalleryLightbox photo={selectedPhoto} onClose={closeLightbox} />
      ) : null}
    </section>
  )
}
