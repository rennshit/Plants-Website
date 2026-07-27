import { useNavigate } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'
import PlantForm from '../components/PlantForm'
import { addPlant } from '../utils/storage'

export default function AddPlant() {
  const navigate = useNavigate()

  function handleSubmit(data) {
    const newPlant = addPlant(data)
    navigate(`/plant/${newPlant.id}`)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="section-eyebrow mb-3">
          <PlusCircle size={13} /> Tanaman Baru
        </span>
        <h1 className="font-display text-3xl font-bold text-forest-deep">Tambah Tanaman</h1>
        <p className="mt-1 font-body text-sm text-forest/60">
          Lengkapi data di bawah ini. QR Code akan dibuat otomatis setelah disimpan.
        </p>
      </div>

      <div className="card-base p-6 sm:p-8">
        <PlantForm onSubmit={handleSubmit} submitLabel="Simpan & Buat QR" />
      </div>
    </div>
  )
}
