import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sprout,
  Camera,
  QrCode,
  Smartphone,
  Printer,
  ArrowRight,
  Leaf,
  ScanLine,
  Clock,
} from 'lucide-react'
import StatCard from '../components/StatCard'
import FeatureCard from '../components/FeatureCard'
import { getStats } from '../utils/storage'

const features = [
  {
    icon: Leaf,
    title: 'Kelola Data Tanaman',
    description: 'Tambah, edit, dan hapus data tanaman dengan mudah kapan saja.',
  },
  {
    icon: Camera,
    title: 'Upload Foto',
    description: 'Tambahkan gambar tanaman agar informasi lebih mudah dikenali.',
  },
  {
    icon: QrCode,
    title: 'QR Code Otomatis',
    description: 'QR Code dibuat otomatis untuk setiap tanaman yang didaftarkan.',
  },
  {
    icon: Smartphone,
    title: 'Mudah Dipindai',
    description: 'QR dapat dibuka langsung melalui kamera HP tanpa aplikasi tambahan.',
  },
  {
    icon: Printer,
    title: 'Download QR',
    description: 'Simpan QR Code menjadi file PNG dan cetak sebagai label tanaman.',
  },
  {
    icon: ScanLine,
    title: 'Halaman Edukasi',
    description: 'Setiap tanaman punya halaman detail lengkap layaknya papan edukasi.',
  },
]

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, totalQR: 0, terbaru: null })

  useEffect(() => {
    setStats(getStats())
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center animate-fadeIn">
            <span className="section-eyebrow mb-6">
              <Sprout size={13} /> Sistem Tanaman Berbasis QR Code
            </span>
            <h1 className="mb-5 font-display text-4xl font-bold leading-tight text-forest-deep sm:text-5xl lg:text-6xl">
              Kenali setiap tanaman,
              <br className="hidden sm:block" /> cukup dengan satu pindai.
            </h1>
            <p className="mx-auto mb-9 max-w-xl font-body text-base leading-relaxed text-forest/65 sm:text-lg">
              Plants Field merupakan platform digital untuk mengelola informasi
              tanaman menggunakan QR Code. Setiap tanaman memiliki QR unik yang
              dapat dipindai untuk menampilkan informasi lengkap mengenai
              tanaman tersebut.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/tambah" className="btn-primary w-full sm:w-auto">
                Mulai Sekarang <ArrowRight size={16} />
              </Link>
              <Link to="/tanaman" className="btn-secondary w-full sm:w-auto">
                Kelola Tanaman
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative organic shapes */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sage-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-20 top-40 h-56 w-56 rounded-full bg-olive/10 blur-3xl"
          aria-hidden="true"
        />
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard icon={Leaf} label="Jumlah Tanaman" value={stats.total} delay={0} />
          <StatCard icon={QrCode} label="Jumlah QR Code" value={stats.totalQR} delay={80} />
          <StatCard
            icon={Clock}
            label="Data Terbaru"
            value={stats.terbaru ? stats.terbaru.nama : '—'}
            delay={160}
          />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <span className="section-eyebrow mb-4">Fitur Unggulan</span>
          <h2 className="font-display text-3xl font-bold text-forest-deep">
            Semua yang dibutuhkan dalam satu tempat
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 60} />
          ))}
        </div>
      </section>
    </div>
  )
}
