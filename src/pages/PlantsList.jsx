import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'
import PlantCard from '../components/PlantCard'
import SearchBar from '../components/SearchBar'
import EmptyState from '../components/EmptyState'
import ConfirmDialog from '../components/ConfirmDialog'
import { getPlants, deletePlant } from '../utils/storage'

export default function PlantsList() {
  const [plants, setPlants] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [sortDir, setSortDir] = useState('asc')
  const [pendingDelete, setPendingDelete] = useState(null)

  useEffect(() => {
    setPlants(getPlants())
  }, [])

  const categories = useMemo(
    () => [...new Set(plants.map((p) => p.kategori).filter(Boolean))],
    [plants]
  )

  const filtered = useMemo(() => {
    let result = plants.filter((p) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        p.nama.toLowerCase().includes(q) ||
        (p.namaLatin || '').toLowerCase().includes(q)
      const matchesCategory = !category || p.kategori === category
      return matchesQuery && matchesCategory
    })
    result.sort((a, b) =>
      sortDir === 'asc' ? a.nama.localeCompare(b.nama) : b.nama.localeCompare(a.nama)
    )
    return result
  }, [plants, query, category, sortDir])

  function handleDeleteConfirmed() {
    if (!pendingDelete) return
    const updated = deletePlant(pendingDelete.id)
    setPlants(updated)
    setPendingDelete(null)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-eyebrow mb-3">Koleksi Tanaman</span>
          <h1 className="font-display text-3xl font-bold text-forest-deep">Data Tanaman</h1>
          <p className="mt-1 font-body text-sm text-forest/60">
            {plants.length} tanaman terdaftar di Plants Field.
          </p>
        </div>
        <Link to="/tambah" className="btn-primary w-fit shrink-0">
          <PlusCircle size={16} /> Tambah Tanaman
        </Link>
      </div>

      <div className="card-base mb-8 p-4">
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          sortDir={sortDir}
          onToggleSort={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={plants.length === 0 ? 'Belum ada tanaman' : 'Tanaman tidak ditemukan'}
          description={
            plants.length === 0
              ? 'Mulai tambahkan tanaman pertama Anda ke Plants Field.'
              : 'Coba ubah kata kunci pencarian atau filter kategori.'
          }
          actionTo={plants.length === 0 ? '/tambah' : undefined}
          actionLabel="Tambah Tanaman"
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((plant, i) => (
            <PlantCard key={plant.id} plant={plant} onDelete={setPendingDelete} delay={i * 40} />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        title="Hapus tanaman ini?"
        description={
          pendingDelete
            ? `"${pendingDelete.nama}" akan dihapus secara permanen beserta QR Code-nya.`
            : ''
        }
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
