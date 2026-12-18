import { useState } from 'react'
import { mailLink, telLink, waLink } from '../../utils/links'
import ButtonLink from '../ui/ButtonLink'
import GridDecor from '../ui/GridDecor'
import Icon from '../ui/Icon'
import SectionHeading from '../ui/SectionHeading'

function ContactInfo() {
  return (
    <>
      <SectionHeading
        align="left"
        eyebrow="Pendaftaran & Kontak"
        id="contact-title"
        title={
          <>
            Konsultasi & Daftar dalam{' '}
            <span className="text-blue">Hitungan Menit</span>
          </>
        }
        description="Tanyakan biaya, pilihan tutor, atau jadwal kelas untuk jenjang SD, SMP, SMA, Mahasiswa, maupun Umum & Pegawai. Tim EduA siap membantu."
      />

      <ol data-reveal className="grid gap-[14px]">
        <li className="flex items-start gap-3">
          <span className="grid size-[30px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[11px] font-extrabold text-white shadow-[0_10px_20px_-12px_rgba(47,107,255,0.8)]">
            1
          </span>
          <div>
            <strong className="block text-[13.5px] font-bold leading-[1.35] text-ink">
              Pilih jenjang
            </strong>
            <p className="mt-[2px] text-xs leading-[1.55] text-ink-muted">
              Tentukan jenjang atau kebutuhan belajarmu, dari SD hingga umum &
              pegawai.
            </p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <span className="grid size-[30px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[11px] font-extrabold text-white shadow-[0_10px_20px_-12px_rgba(47,107,255,0.8)]">
            2
          </span>
          <div>
            <strong className="block text-[13.5px] font-bold leading-[1.35] text-ink">
              Chat WhatsApp
            </strong>
            <p className="mt-[2px] text-xs leading-[1.55] text-ink-muted">
              Tim EduA membantu memilih program dan tutor yang paling sesuai.
            </p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <span className="grid size-[30px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#3f7bff,#1d4ed8)] text-[11px] font-extrabold text-white shadow-[0_10px_20px_-12px_rgba(47,107,255,0.8)]">
            3
          </span>
          <div>
            <strong className="block text-[13.5px] font-bold leading-[1.35] text-ink">
              Atur jadwal
            </strong>
            <p className="mt-[2px] text-xs leading-[1.55] text-ink-muted">
              Pilih hari dan jam belajar yang fleksibel, lalu kelas siap dimulai.
            </p>
          </div>
        </li>
      </ol>

      <ul data-reveal className="mt-5 flex flex-wrap gap-[6px]">
        <li className="inline-flex items-center gap-[5px] rounded-pill border border-blue-border bg-blue-soft px-[10px] py-[5px] text-[10px] font-semibold text-blue-dark">
          <Icon name="check" size={11} strokeWidth={3} />
          Tutor sabar
        </li>
        <li className="inline-flex items-center gap-[5px] rounded-pill border border-blue-border bg-blue-soft px-[10px] py-[5px] text-[10px] font-semibold text-blue-dark">
          <Icon name="check" size={11} strokeWidth={3} />
          Jadwal fleksibel
        </li>
        <li className="inline-flex items-center gap-[5px] rounded-pill border border-blue-border bg-blue-soft px-[10px] py-[5px] text-[10px] font-semibold text-blue-dark">
          <Icon name="check" size={11} strokeWidth={3} />
          Privat & kelompok kecil
        </li>
        <li className="inline-flex items-center gap-[5px] rounded-pill border border-blue-border bg-blue-soft px-[10px] py-[5px] text-[10px] font-semibold text-blue-dark">
          <Icon name="check" size={11} strokeWidth={3} />
          Online atau tatap muka
        </li>
      </ul>
    </>
  )
}

function ContactDetails() {
  return (
    <ul data-reveal className="mt-5 grid gap-2">
      <li className="flex items-start gap-[10px] rounded-[12px] border border-border bg-white/[0.72] px-3 py-[9px]">
        <span className="grid size-[30px] flex-none place-items-center rounded-[9px] bg-blue-soft text-blue">
          <Icon name="mapPin" size={16} />
        </span>
        <div className="flex min-w-0 flex-col gap-px">
          <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-ink-muted">
            Alamat
          </span>
          <span className="text-xs font-medium leading-[1.5] text-ink-soft [overflow-wrap:anywhere]">
            Jl. Pendidikan Raya No. 88, Bandung, Jawa Barat
          </span>
        </div>
      </li>
      <li className="flex items-start gap-[10px] rounded-[12px] border border-border bg-white/[0.72] px-3 py-[9px]">
        <span className="grid size-[30px] flex-none place-items-center rounded-[9px] bg-blue-soft text-blue">
          <Icon name="phone" size={16} />
        </span>
        <div className="flex min-w-0 flex-col gap-px">
          <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-ink-muted">
            Telepon
          </span>
          <a
            className="text-xs font-medium leading-[1.5] text-ink-soft [overflow-wrap:anywhere] hover:text-blue"
            href={telLink('+62 812-3456-7890')}
          >
            +62 812-3456-7890
          </a>
        </div>
      </li>
      <li className="flex items-start gap-[10px] rounded-[12px] border border-border bg-white/[0.72] px-3 py-[9px]">
        <span className="grid size-[30px] flex-none place-items-center rounded-[9px] bg-blue-soft text-blue">
          <Icon name="mail" size={16} />
        </span>
        <div className="flex min-w-0 flex-col gap-px">
          <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-ink-muted">
            Email
          </span>
          <a
            className="text-xs font-medium leading-[1.5] text-ink-soft [overflow-wrap:anywhere] hover:text-blue"
            href={mailLink('owner@edua.id')}
          >
            owner@edua.id
          </a>
        </div>
      </li>
      <li className="flex items-start gap-[10px] rounded-[12px] border border-border bg-white/[0.72] px-3 py-[9px]">
        <span className="grid size-[30px] flex-none place-items-center rounded-[9px] bg-blue-soft text-blue">
          <Icon name="clock" size={16} />
        </span>
        <div className="flex min-w-0 flex-col gap-px">
          <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-ink-muted">
            Jam Operasional
          </span>
          <span className="text-xs font-medium leading-[1.5] text-ink-soft [overflow-wrap:anywhere]">
            Senin - Sabtu, 08.00 - 20.00 WIB
          </span>
        </div>
      </li>
    </ul>
  )
}

function ContactForm({ form, feedback, onChange, onSubmit }) {
  return (
    <div
      data-reveal
      className="relative overflow-hidden rounded-xl border border-border bg-white p-[clamp(22px,3vw,30px)] shadow-card before:absolute before:inset-x-0 before:top-0 before:h-[5px] before:bg-[linear-gradient(90deg,#8fc2fb,#2f6bff_55%,#142d88)] before:content-['']"
    >
      <div className="flex items-start gap-3">
        <span className="grid size-[42px] flex-none place-items-center rounded-[13px] bg-[#e8f9f1] text-[#059669]">
          <Icon name="whatsapp" size={20} />
        </span>
        <div>
          <h3 className="text-[18px] font-bold tracking-[-0.02em] text-ink">
            Konsultasi Gratis
          </h3>
          <p className="mt-[3px] text-[11px] leading-[1.55] text-ink-muted">
            Isi formulir ini untuk membuka WhatsApp dengan pesan yang sudah terisi
            otomatis.
          </p>
        </div>
      </div>

      <form className="mt-5 grid gap-[13px]" onSubmit={onSubmit}>
        <div className="grid grid-cols-2 gap-[11px] max-[560px]:grid-cols-1">
          <label className="flex flex-col gap-[5px]">
            <span className="text-[10.5px] font-bold text-ink-soft">
              Nama lengkap *
            </span>
            <input
              className="w-full rounded-[11px] border border-border-strong bg-surface px-3 py-[11px] text-[12.5px] text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#9aa6ba] focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,107,255,0.13)] focus:outline-none"
              type="text"
              name="nama"
              value={form.nama}
              onChange={onChange}
              placeholder="Nama lengkap"
              autoComplete="name"
              required
            />
          </label>

          <label className="flex flex-col gap-[5px]">
            <span className="text-[10.5px] font-bold text-ink-soft">
              Email *
            </span>
            <input
              className="w-full rounded-[11px] border border-border-strong bg-surface px-3 py-[11px] text-[12.5px] text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#9aa6ba] focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,107,255,0.13)] focus:outline-none"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="nama@email.com"
              autoComplete="email"
              required
            />
          </label>

          <label className="flex flex-col gap-[5px]">
            <span className="text-[10.5px] font-bold text-ink-soft">
              No. WhatsApp
            </span>
            <input
              className="w-full rounded-[11px] border border-border-strong bg-surface px-3 py-[11px] text-[12.5px] text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#9aa6ba] focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,107,255,0.13)] focus:outline-none"
              type="tel"
              name="telepon"
              value={form.telepon}
              onChange={onChange}
              placeholder="08xxxxxxxxxx"
              autoComplete="tel"
            />
          </label>

          <label className="flex flex-col gap-[5px]">
            <span className="text-[10.5px] font-bold text-ink-soft">Jenjang</span>
            <select
              className="w-full rounded-[11px] border border-border-strong bg-surface px-3 py-[11px] text-[12.5px] text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#9aa6ba] focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,107,255,0.13)] focus:outline-none"
              name="jenjang"
              value={form.jenjang}
              onChange={onChange}
            >
              <option value="SD">SD</option>
              <option value="SMP">SMP</option>
              <option value="SMA / SMK">SMA / SMK</option>
              <option value="Mahasiswa">Mahasiswa</option>
              <option value="Umum & Pegawai">Umum & Pegawai</option>
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-[5px]">
          <span className="text-[10.5px] font-bold text-ink-soft">Pesan *</span>
          <textarea
            className="w-full resize-y rounded-[11px] border border-border-strong bg-surface px-3 py-[11px] text-[12.5px] text-ink transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#9aa6ba] focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(47,107,255,0.13)] focus:outline-none"
            name="pesan"
            value={form.pesan}
            onChange={onChange}
            placeholder="Tulis pertanyaan singkat..."
            rows={4}
            required
          />
        </label>

        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill border-none bg-[linear-gradient(180deg,#3f7bff_0%,#1d4ed8_100%)] px-[22px] py-[13px] text-[12.5px] font-bold text-white shadow-[0_16px_30px_-16px_rgba(47,107,255,0.75)] transition-[filter,transform] duration-200 hover:-translate-y-px hover:brightness-105 max-[560px]:w-full"
        >
          <Icon name="send" size={16} />
          Kirim via WhatsApp
        </button>

        {feedback ? (
          <p
            className="rounded-[10px] border border-[#a7f3d0] bg-[#ecfdf5] px-3 py-[10px] text-xs leading-[1.55] text-[#047857]"
            role="status"
          >
            {feedback}
          </p>
        ) : null}
      </form>
    </div>
  )
}

function ContactQuickActions() {
  return (
    <aside
      data-reveal
      aria-label="Aksi cepat kontak"
      className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-blue-border bg-[linear-gradient(160deg,#f5faff_0%,#eaf3ff_100%)] px-[18px] py-4"
    >
      <div>
        <strong className="block text-xs font-bold text-ink">
          Butuh respon lebih cepat?
        </strong>
        <span className="mt-[2px] block text-[10.5px] leading-[1.5] text-ink-muted">
          Tim EduA siap membantu pada jam operasional.
        </span>
      </div>
      <div className="flex flex-wrap gap-[9px]">
        <ButtonLink
          className="max-[560px]:flex-auto"
          href={waLink(
            '6281234567890',
            'Halo EduA Indonesia, saya ingin berkonsultasi tentang program belajar.',
          )}
          variant="whatsapp"
          size="sm"
        >
          <Icon name="whatsapp" size={15} />
          Chat WhatsApp
        </ButtonLink>
        <ButtonLink
          className="max-[560px]:flex-auto"
          href={mailLink(
            'owner@edua.id',
            'Konsultasi Program EduA',
            'Halo EduA Indonesia, saya ingin bertanya tentang program belajar.',
          )}
          variant="outline"
          size="sm"
        >
          <Icon name="mail" size={15} />
          Kirim Email
        </ButtonLink>
      </div>
    </aside>
  )
}

export default function ContactSection() {
  const [form, setForm] = useState({
    nama: '',
    email: '',
    telepon: '',
    jenjang: 'SD',
    pesan: '',
  })
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const message = [
      'Halo EduA Indonesia, saya ingin bertanya.',
      `Nama: ${form.nama}`,
      `Email: ${form.email}`,
      form.telepon ? `No. WhatsApp: ${form.telepon}` : '',
      `Jenjang: ${form.jenjang}`,
      `Pesan: ${form.pesan}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(
      waLink('6281234567890', message),
      '_blank',
      'noopener,noreferrer',
    )
    setFeedback(
      'Pesan sudah disiapkan di WhatsApp. Lanjutkan pengiriman di sana agar tim EduA bisa merespons.',
    )
    setForm({
      nama: '',
      email: '',
      telepon: '',
      jenjang: 'SD',
      pesan: '',
    })
  }

  return (
    <section
      className="relative scroll-mt-[100px] max-[1080px]:scroll-mt-[92px] overflow-hidden bg-surface py-[clamp(60px,6.6vw,88px)]"
      id="kontak"
      aria-labelledby="contact-title"
    >
      <GridDecor />

      <div className="relative z-[1] mx-auto grid w-[min(1120px,calc(100%_-_48px))] grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-start gap-[clamp(32px,5vw,60px)] max-[920px]:mx-auto max-[920px]:max-w-[620px] max-[920px]:grid-cols-1 max-[640px]:w-[calc(100%_-_36px)]">
        <div>
          <ContactInfo />
          <ContactDetails />
        </div>

        <div className="grid gap-[14px]">
          <ContactForm
            form={form}
            feedback={feedback}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
          <ContactQuickActions />
        </div>
      </div>
    </section>
  )
}
