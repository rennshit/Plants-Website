import { Search, ArrowDownAZ, ArrowUpAZ } from 'lucide-react'

export default function SearchBar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  categories,
  sortDir,
  onToggleSort,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest/40"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Cari nama tanaman atau nama latin..."
          className="input-base pl-10"
        />
      </div>

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="input-base sm:w-48"
      >
        <option value="">Semua Kategori</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button
        onClick={onToggleSort}
        className="btn-secondary shrink-0 py-2.5 text-xs"
        title="Urutkan berdasarkan nama"
      >
        {sortDir === 'asc' ? <ArrowDownAZ size={16} /> : <ArrowUpAZ size={16} />}
        Nama
      </button>
    </div>
  )
}
