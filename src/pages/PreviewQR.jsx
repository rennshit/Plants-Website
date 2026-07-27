import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import QRBox from '../components/QRBox'
import EmptyState from '../components/EmptyState'
import { getPlants } from '../utils/storage'

export default function PreviewQR() {
  const [plants, setPlants] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedId = searchParams.get('plant')

  useEffect(() => {
    const data = getPlants()
    setPlants(data)
    if (!selectedId && data.length > 0) {
      setSearchParams({ plant: data[0].id }, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selected = plants.find((p) => String(p.id) === String(selectedId))

  if (plants.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Belum ada tanaman"
          description="Tambahkan tanaman terlebih dahulu untuk melihat pratinjau QR Code."
          actionTo="/tambah"
          actionLabel="Tambah Tanaman"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <span className="section-eyebrow mb-3">
          <Eye size={13} /> Preview QR
        </span>
        <h1 className="font-display text-3xl font-bold text-forest-deep">Pratinjau QR Code</h1>
        <p className="mt-1 font-body text-sm text-forest/60">
          Lihat tampilan QR Code sebelum dicetak atau dibagikan.
        </p>
      </div>

      <div className="mb-6">
        <select
          value={selectedId || ''}
          onChange={(e) => setSearchParams({ plant: e.target.value })}
          className="input-base"
        >
          {plants.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nama}
            </option>
          ))}
        </select>
      </div>

      {selected && (
        <div className="card-base flex flex-col items-center p-10 animate-fadeIn" key={selected.id}>
          <h2 className="mb-1 font-display text-2xl font-bold text-forest-deep">{selected.nama}</h2>
          <p className="mb-8 font-body text-sm italic text-forest/55">{selected.namaLatin}</p>
          <QRBox plant={selected} size={260} />
          <Link
            to={`/plant/${selected.id}`}
            className="mt-6 font-body text-sm text-forest/60 hover:text-forest hover:underline"
          >
            Lihat halaman detail tanaman
          </Link>
        </div>
      )}
    </div>
  )
}
