import { waLink } from '../../utils/links'
import ButtonLink from '../ui/ButtonLink'
import Icon from '../ui/Icon'

function CtaBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-cta px-[clamp(22px,5vw,60px)] py-[clamp(46px,7vw,78px)] text-center text-white shadow-card max-[560px]:rounded-[24px]">
      <span
        className="pointer-events-none absolute -bottom-[120px] -left-[60px] h-[280px] w-[230px] rotate-[18deg] rounded-[38px] border border-white/[0.22] bg-[linear-gradient(150deg,rgba(255,255,255,0.2),rgba(255,255,255,0.02))]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -right-[50px] -top-[130px] h-[280px] w-[230px] rotate-[-18deg] rounded-[38px] border border-white/[0.22] bg-[linear-gradient(150deg,rgba(255,255,255,0.2),rgba(255,255,255,0.02))]"
        aria-hidden="true"
      />

      <div data-reveal className="relative z-[1] mx-auto max-w-[760px]">
        <h2
          className="text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.04em] text-balance [text-shadow:0_10px_36px_rgba(10,36,100,0.2)]"
          id="cta-title"
        >
          Mulai Belajar di EduA{' '}
          <span className="text-[#eaf3ff]">Hari Ini</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[600px] text-sm leading-[1.68] text-white/90 max-[560px]:text-[13px]">
          Daftar kelas konsultasi & trial sekarang. Tersedia untuk SD, SMP, SMA,
          Mahasiswa, dan Umum/Pegawai.
        </p>
      </div>

      <div
        data-reveal
        className="relative z-[1] mx-auto mt-[26px] flex w-[min(500px,100%)] items-center gap-[6px] rounded-pill border border-white/60 bg-white/[0.24] py-[6px] pl-5 pr-[6px] backdrop-blur-[12px] max-[560px]:pl-4 max-[420px]:flex-col max-[420px]:gap-[10px] max-[420px]:p-3"
      >
        <span className="flex-1 text-left text-xs font-medium text-white/[0.92] max-[560px]:text-[11px] max-[420px]:text-center">
          Konsultasi gratis via WhatsApp
        </span>
        <ButtonLink
          className="max-[420px]:w-full"
          href={waLink(
            '6281234567890',
            'Halo EduA Indonesia, saya ingin mendaftar kelas konsultasi & trial. Boleh dibantu informasi program, jadwal, dan biayanya?',
          )}
          variant="primary"
          size="sm"
        >
          Daftar Sekarang
          <Icon name="arrowUpRight" size={15} />
        </ButtonLink>
      </div>
    </div>
  )
}

export default function CtaSection() {
  return (
    <section
      className="relative scroll-mt-[100px] max-[1080px]:scroll-mt-[92px] bg-white py-[clamp(60px,6.6vw,88px)]"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto w-[min(1120px,calc(100%_-_48px))] max-[640px]:w-[calc(100%_-_36px)]">
        <CtaBanner />
      </div>
    </section>
  )
}
