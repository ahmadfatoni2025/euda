import GridDecor from '../ui/GridDecor'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'

export default function VisiMisiSection() {
  return (
    <section
      className="relative scroll-mt-[100px] max-[1080px]:scroll-mt-[92px] overflow-hidden bg-white/80 py-[clamp(60px,6.6vw,88px)]"
      id="visi-misi"
      aria-labelledby="visi-title"
    >
      <GridDecor />

      <div className="relative z-[1] mx-auto w-[min(1120px,calc(100%_-_48px))] max-[640px]:w-[calc(100%_-_36px)]">
        <SectionHeading
          eyebrow="Visi & Misi"
          id="visi-title"
          title={
            <>
              Komitmen Kami untuk{' '}
              <span className="text-blue">Masa Depan Pelajar</span> Indonesia
            </>
          }
        />

        <div className="mx-auto grid max-w-[1000px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[18px] max-[880px]:grid-cols-1">
          <article
            data-reveal
            className="relative flex flex-col overflow-hidden rounded-xl bg-panel p-[clamp(26px,3.4vw,36px)] text-white shadow-card after:pointer-events-none after:absolute after:-right-[60px] after:-top-[70px] after:size-[190px] after:rounded-full after:bg-white/[0.09] after:content-['']"
          >
            <span className="mb-5 grid size-[46px] place-items-center rounded-[14px] border border-white/[0.26] bg-white/[0.14]">
              <Icon name="target" size={24} />
            </span>
            <h3 className="mb-[10px] text-[19px] font-bold tracking-[-0.02em]">
              Visi Kami
            </h3>
            <p className="mb-[26px] text-[13.5px] leading-[1.72] text-white/[0.86]">
              Menjadi bimbingan belajar pilihan utama keluarga dan profesional
              Indonesia yang mencetak generasi cerdas, percaya diri, dan siap
              menghadapi tantangan akademik maupun karier.
            </p>
            <span
              className="mt-auto block h-1 w-[52px] rounded-pill bg-[#ff6b70]"
              aria-hidden="true"
            />
          </article>

          <article
            data-reveal
            className="rounded-xl border border-border bg-white p-[clamp(26px,3.4vw,36px)] shadow-soft"
          >
            <div className="mb-5 flex items-center gap-[14px]">
              <span className="grid size-[46px] flex-none place-items-center rounded-[14px] bg-blue-soft text-blue">
                <Icon name="compass" size={24} />
              </span>
              <h3 className="text-[19px] font-bold tracking-[-0.02em]">
                Misi Kami
              </h3>
            </div>

            <ol className="grid gap-[13px]">
              <li className="flex items-start gap-[11px]">
                <span className="mt-px grid size-[23px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[9.5px] font-extrabold text-white">
                  1
                </span>
                <p className="text-[12.5px] leading-[1.62] text-ink-soft">
                  Menghadirkan tutor berkualitas yang mengajar dengan sabar,
                  menyenangkan, dan mudah dipahami.
                </p>
              </li>
              <li className="flex items-start gap-[11px]">
                <span className="mt-px grid size-[23px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[9.5px] font-extrabold text-white">
                  2
                </span>
                <p className="text-[12.5px] leading-[1.62] text-ink-soft">
                  Menyediakan program belajar terstruktur untuk jenjang SD, SMP,
                  SMA, Mahasiswa, hingga Umum & Pegawai.
                </p>
              </li>
              <li className="flex items-start gap-[11px]">
                <span className="mt-px grid size-[23px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[9.5px] font-extrabold text-white">
                  3
                </span>
                <p className="text-[12.5px] leading-[1.62] text-ink-soft">
                  Memberikan fleksibilitas waktu, tempat, dan metode belajar sesuai
                  kebutuhan setiap peserta.
                </p>
              </li>
              <li className="flex items-start gap-[11px]">
                <span className="mt-px grid size-[23px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[9.5px] font-extrabold text-white">
                  4
                </span>
                <p className="text-[12.5px] leading-[1.62] text-ink-soft">
                  Mendampingi peningkatan nilai rapor, kelulusan ujian,
                  UTBK/SNBT, dan kompetensi kerja secara nyata.
                </p>
              </li>
            </ol>
          </article>
        </div>
      </div>
    </section>
  )
}
