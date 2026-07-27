import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Calendar,
  Sparkles,
  Sprout,
  MapPin,
  QrCode,
} from 'lucide-react'
import PlantImage from '../components/PlantImage'
import QRBox from '../components/QRBox'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import { getPlantById, deletePlant } from '../utils/storage'

export default function PlantDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [plant, setPlant] = useState(undefined)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    setPlant(getPlantById(id))
  }, [id])

  function handleDelete() {
    deletePlant(id)
    navigate('/tanaman')
  }

  if (plant === undefined) return null

  if (plant === null) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Tanaman tidak ditemukan"
          description="QR Code ini mungkin sudah tidak berlaku, atau tanaman telah dihapus."
          actionTo="/tanaman"
          actionLabel="Lihat Semua Tanaman"
        />
      </div>
    )
  }

  const tanggal = new Date(plant.tanggalDibuat).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/tanaman"
        className="mb-6 inline-flex items-center gap-1.5 font-body text-sm text-forest/60 hover:text-forest"
      >
        <ArrowLeft size={15} /> Kembali ke Data Tanaman
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Foto & info utama */}
        <div className="lg:col-span-3">
          <div className="mb-6 overflow-hidden rounded-xl2 border border-stone-200 shadow-card animate-fadeIn">
            <PlantImage src={plant.gambar} alt={plant.nama} className="h-72 w-full sm:h-96" iconClassName="h-16 w-16" />
          </div>

          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sage-100 px-3 py-1 font-body text-xs font-medium text-sage-700">
              {plant.kategori}
            </span>
            <span className="inline-flex items-center gap-1 font-body text-xs text-forest/50">
              <Calendar size={12} /> Dibuat {tanggal}
            </span>
          </div>
          <h1 className="mb-1 font-display text-3xl font-bold text-forest-deep sm:text-4xl">
            {plant.nama}
          </h1>
          <p className="mb-6 font-body text-base italic text-forest/55">{plant.namaLatin}</p>

          <section className="mb-6">
            <h2 className="mb-2 flex items-center gap-2 font-display text-lg font-semibold text-forest-deep">
              <Sprout size={18} className="text-sage-600" /> Deskripsi
            </h2>
            <p className="whitespace-pre-line font-body text-sm leading-relaxed text-forest/70">
              {plant.deskripsi}
            </p>
          </section>

          {plant.manfaat?.length > 0 && (
            <section className="mb-6">
              <h2 className="mb-2 flex items-center gap-2 font-display text-lg font-semibold text-forest-deep">
                <Sparkles size={18} className="text-sage-600" /> Manfaat
              </h2>
              <ul className="space-y-1.5">
                {plant.manfaat.map((m, i) => (
                  <li key={i} className="flex items-start gap-2 font-body text-sm text-forest/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-500" />
                    {m}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {plant.perawatan && (
            <section className="mb-6">
              <h2 className="mb-2 font-display text-lg font-semibold text-forest-deep">
                Cara Perawatan
              </h2>
              <p className="whitespace-pre-line font-body text-sm leading-relaxed text-forest/70">
                {plant.perawatan}
              </p>
            </section>
          )}

          {plant.habitat && (
            <section className="mb-2">
              <h2 className="mb-2 flex items-center gap-2 font-display text-lg font-semibold text-forest-deep">
                <MapPin size={18} className="text-sage-600" /> Habitat
              </h2>
              <p className="whitespace-pre-line font-body text-sm leading-relaxed text-forest/70">
                {plant.habitat}
              </p>
            </section>
          )}
        </div>

        {/* QR & aksi */}
        <div className="lg:col-span-2">
          <div className="card-base sticky top-24 p-6 text-center animate-fadeIn">
            <h2 className="mb-4 flex items-center justify-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-forest/60">
              <QrCode size={15} /> QR Code Tanaman
            </h2>
            <QRBox plant={plant} size={180} />

            <div className="mt-6 flex flex-col gap-2 border-t border-stone-200 pt-6">
              <Link to={`/edit/${plant.id}`} className="btn-primary">
                <Pencil size={16} /> Edit Tanaman
              </Link>
              <button onClick={() => setConfirmOpen(true)} className="btn-secondary border-red-300 text-red-500 hover:bg-red-50">
                <Trash2 size={16} /> Hapus Tanaman
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus tanaman ini?"
        description={`"${plant.nama}" akan dihapus secara permanen beserta QR Code-nya.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
