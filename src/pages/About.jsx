import { Info, Leaf, QrCode, Database, Sprout } from 'lucide-react'

const points = [
  {
    icon: Leaf,
    title: 'Untuk siapa Plants Field dibuat',
    text: 'Cocok digunakan untuk taman edukasi, kebun botani, sekolah, maupun proyek inventaris tanaman pribadi.',
  },
  {
    icon: QrCode,
    title: 'Bagaimana cara kerjanya',
    text: 'Setiap tanaman yang didaftarkan otomatis mendapat QR Code unik. Saat dipindai, QR akan membuka halaman detail lengkap tanaman tersebut.',
  },
  {
    icon: Database,
    title: 'Tentang penyimpanan data',
    text: 'Seluruh data tersimpan langsung di Local Storage peramban Anda, sehingga tetap ada meski halaman di-refresh, tanpa memerlukan server tambahan.',
  },
]

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="section-eyebrow mb-4">
          <Info size={13} /> Tentang
        </span>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream-soft">
          <Sprout size={26} />
        </div>
        <h1 className="mb-3 font-display text-3xl font-bold text-forest-deep">Plants Field</h1>
        <p className="font-body text-base leading-relaxed text-forest/65">
          Plants Field merupakan platform digital untuk mengelola informasi
          tanaman menggunakan QR Code. Setiap tanaman memiliki QR unik yang
          dapat dipindai untuk menampilkan informasi lengkap mengenai tanaman
          tersebut — mulai dari deskripsi, manfaat, cara perawatan, hingga
          habitat aslinya.
        </p>
      </div>

      <div className="space-y-4">
        {points.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card-base flex gap-4 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
              <Icon size={18} />
            </div>
            <div>
              <h3 className="mb-1 font-display text-sm font-semibold text-forest-deep">{title}</h3>
              <p className="font-body text-sm leading-relaxed text-forest/65">{text}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center font-body text-xs text-forest/45">
        Plants Field &copy; 2026 — Sistem Informasi Tanaman Berbasis QR Code
      </p>
    </div>
  )
}
