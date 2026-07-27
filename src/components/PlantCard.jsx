import { Link } from 'react-router-dom'
import { Eye, Pencil, Trash2, QrCode } from 'lucide-react'
import PlantImage from './PlantImage'

export default function PlantCard({ plant, onDelete, delay = 0 }) {
  return (
    <div
      className="card-base group flex animate-fadeIn flex-col overflow-hidden hover:-translate-y-1 hover:shadow-soft"
      style={{ animationDelay: `${delay}ms` }}
    >
      <Link to={`/plant/${plant.id}`} className="block h-40 w-full overflow-hidden">
        <PlantImage
          src={plant.gambar}
          alt={plant.nama}
          className="h-40 w-full transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="mb-1 w-fit rounded-full bg-sage-100 px-2.5 py-0.5 font-body text-[11px] font-medium text-sage-700">
          {plant.kategori || 'Tanaman'}
        </span>
        <h3 className="font-display text-base font-semibold text-forest-deep">{plant.nama}</h3>
        <p className="mb-3 font-body text-xs italic text-forest/55">{plant.namaLatin}</p>

        <div className="mt-auto flex items-center gap-1.5 pt-2">
          <Link
            to={`/plant/${plant.id}`}
            className="btn-icon flex-1 gap-1.5 bg-sage-50 text-sage-700 hover:bg-sage-100"
            title="Detail"
          >
            <Eye size={15} />
            <span className="font-body text-xs font-medium">Detail</span>
          </Link>
          <Link
            to={`/edit/${plant.id}`}
            className="btn-icon bg-stone-100 text-forest/70 hover:bg-stone-200"
            title="Edit"
            aria-label="Edit tanaman"
          >
            <Pencil size={15} />
          </Link>
          <Link
            to={`/generate-qr?plant=${plant.id}`}
            className="btn-icon bg-stone-100 text-forest/70 hover:bg-stone-200"
            title="QR Code"
            aria-label="Lihat QR code"
          >
            <QrCode size={15} />
          </Link>
          <button
            onClick={() => onDelete(plant)}
            className="btn-icon bg-red-50 text-red-500 hover:bg-red-100"
            title="Hapus"
            aria-label="Hapus tanaman"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
