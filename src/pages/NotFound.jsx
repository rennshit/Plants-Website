import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600">
        <Compass size={28} strokeWidth={1.5} />
      </div>
      <h1 className="mb-2 font-display text-2xl font-bold text-forest-deep">Halaman tidak ditemukan</h1>
      <p className="mb-6 font-body text-sm text-forest/60">
        Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
      </p>
      <Link to="/" className="btn-primary">
        Kembali ke Dashboard
      </Link>
    </div>
  )
}
