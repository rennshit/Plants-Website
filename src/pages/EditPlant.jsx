import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Pencil } from 'lucide-react'
import PlantForm from '../components/PlantForm'
import EmptyState from '../components/EmptyState'
import { getPlantById, updatePlant } from '../utils/storage'

export default function EditPlant() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [plant, setPlant] = useState(undefined)

  useEffect(() => {
    setPlant(getPlantById(id))
  }, [id])

  function handleSubmit(data) {
    updatePlant(id, data)
    navigate(`/plant/${id}`)
  }

  if (plant === undefined) return null

  if (plant === null) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Tanaman tidak ditemukan"
          description="Tanaman yang ingin diedit mungkin sudah dihapus."
          actionTo="/tanaman"
          actionLabel="Kembali ke Data Tanaman"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="section-eyebrow mb-3">
          <Pencil size={13} /> Edit Tanaman
        </span>
        <h1 className="font-display text-3xl font-bold text-forest-deep">{plant.nama}</h1>
        <p className="mt-1 font-body text-sm text-forest/60">
          Perbarui informasi tanaman lalu simpan perubahan.
        </p>
      </div>

      <div className="card-base p-6 sm:p-8">
        <PlantForm initialData={plant} onSubmit={handleSubmit} submitLabel="Simpan Perubahan" />
      </div>

      <div className="mt-4 text-center">
        <Link to={`/plant/${id}`} className="font-body text-sm text-forest/60 hover:text-forest hover:underline">
          Batal, kembali ke detail tanaman
        </Link>
      </div>
    </div>
  )
}
