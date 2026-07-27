import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { QrCode, Search } from 'lucide-react'
import QRBox from '../components/QRBox'
import PlantImage from '../components/PlantImage'
import EmptyState from '../components/EmptyState'
import { getPlants } from '../utils/storage'

export default function GenerateQR() {
  const [plants, setPlants] = useState([])
  const [query, setQuery] = useState('')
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

  const filtered = plants.filter((p) =>
    p.nama.toLowerCase().includes(query.trim().toLowerCase())
  )
  const selected = plants.find((p) => String(p.id) === String(selectedId))

  if (plants.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Belum ada tanaman"
          description="Tambahkan tanaman terlebih dahulu untuk membuat QR Code."
          actionTo="/tambah"
          actionLabel="Tambah Tanaman"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="section-eyebrow mb-3">
          <QrCode size={13} /> Generate QR
        </span>
        <h1 className="font-display text-3xl font-bold text-forest-deep">Buat QR Code</h1>
        <p className="mt-1 font-body text-sm text-forest/60">
          Pilih tanaman di daftar untuk melihat dan mengunduh QR Code-nya.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* List tanaman */}
        <div className="lg:col-span-2">
          <div className="relative mb-4">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tanaman..."
              className="input-base pl-10"
            />
          </div>
          <div className="flex max-h-[520px] flex-col gap-2 overflow-y-auto pr-1">
            {filtered.map((p) => (
              <button
                key={p.id}
                onClick={() => setSearchParams({ plant: p.id })}
                className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors duration-150 ${
                  String(p.id) === String(selectedId)
                    ? 'border-sage-500 bg-sage-50'
                    : 'border-stone-200 bg-cream-soft hover:bg-sage-50/60'
                }`}
              >
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                  <PlantImage src={p.gambar} alt={p.nama} className="h-full w-full" iconClassName="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-medium text-forest-deep">{p.nama}</p>
                  <p className="truncate font-body text-xs italic text-forest/50">{p.namaLatin}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* QR preview */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="card-base flex flex-col items-center p-8 animate-fadeIn" key={selected.id}>
              <h2 className="mb-1 font-display text-xl font-semibold text-forest-deep">
                {selected.nama}
              </h2>
              <p className="mb-6 font-body text-sm italic text-forest/55">{selected.namaLatin}</p>
              <QRBox plant={selected} size={220} />
            </div>
          ) : (
            <EmptyState title="Pilih tanaman" description="Pilih tanaman dari daftar di samping." />
          )}
        </div>
      </div>
    </div>
  )
}
