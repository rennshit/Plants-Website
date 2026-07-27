import { useRef, useState } from 'react'
import { ImagePlus, X, Save } from 'lucide-react'
import PlantImage from './PlantImage'

const CATEGORIES = ['Tanaman Obat', 'Tanaman Buah', 'Tanaman Hias', 'Tanaman Sayur', 'Lainnya']

const emptyForm = {
  nama: '',
  namaLatin: '',
  deskripsi: '',
  manfaatText: '',
  perawatan: '',
  habitat: '',
  kategori: CATEGORIES[0],
  gambar: '',
}

export default function PlantForm({ initialData, onSubmit, submitLabel = 'Simpan Tanaman' }) {
  const [form, setForm] = useState(() =>
    initialData
      ? {
          nama: initialData.nama || '',
          namaLatin: initialData.namaLatin || '',
          deskripsi: initialData.deskripsi || '',
          manfaatText: (initialData.manfaat || []).join('\n'),
          perawatan: initialData.perawatan || '',
          habitat: initialData.habitat || '',
          kategori: initialData.kategori || CATEGORIES[0],
          gambar: initialData.gambar || '',
        }
      : emptyForm
  )
  const [errors, setErrors] = useState({})
  const fileInputRef = useRef(null)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => update('gambar', reader.result)
    reader.readAsDataURL(file)
  }

  function validate() {
    const next = {}
    if (!form.nama.trim()) next.nama = 'Nama tanaman wajib diisi'
    if (!form.namaLatin.trim()) next.namaLatin = 'Nama latin wajib diisi'
    if (!form.deskripsi.trim()) next.deskripsi = 'Deskripsi wajib diisi'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const manfaat = form.manfaatText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
    onSubmit({
      nama: form.nama.trim(),
      namaLatin: form.namaLatin.trim(),
      deskripsi: form.deskripsi.trim(),
      manfaat,
      perawatan: form.perawatan.trim(),
      habitat: form.habitat.trim(),
      kategori: form.kategori,
      gambar: form.gambar,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Upload foto */}
      <div>
        <label className="label-base">Foto Tanaman</label>
        <div className="flex items-center gap-4">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl2 border border-stone-200">
            <PlantImage src={form.gambar} alt={form.nama || 'Preview'} className="h-full w-full" />
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary py-2 text-xs"
            >
              <ImagePlus size={15} /> Pilih Foto
            </button>
            {form.gambar && (
              <button
                type="button"
                onClick={() => update('gambar', '')}
                className="inline-flex items-center gap-1.5 font-body text-xs text-red-500 hover:underline"
              >
                <X size={13} /> Hapus foto
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="label-base" htmlFor="nama">
            Nama Tanaman <span className="text-red-500">*</span>
          </label>
          <input
            id="nama"
            className="input-base"
            value={form.nama}
            onChange={(e) => update('nama', e.target.value)}
            placeholder="cth. Kumis Kucing"
          />
          {errors.nama && <p className="mt-1 font-body text-xs text-red-500">{errors.nama}</p>}
        </div>

        <div>
          <label className="label-base" htmlFor="namaLatin">
            Nama Latin <span className="text-red-500">*</span>
          </label>
          <input
            id="namaLatin"
            className="input-base italic"
            value={form.namaLatin}
            onChange={(e) => update('namaLatin', e.target.value)}
            placeholder="cth. Orthosiphon aristatus"
          />
          {errors.namaLatin && (
            <p className="mt-1 font-body text-xs text-red-500">{errors.namaLatin}</p>
          )}
        </div>
      </div>

      <div>
        <label className="label-base" htmlFor="kategori">
          Kategori Tanaman
        </label>
        <select
          id="kategori"
          className="input-base"
          value={form.kategori}
          onChange={(e) => update('kategori', e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label-base" htmlFor="deskripsi">
          Deskripsi Tanaman <span className="text-red-500">*</span>
        </label>
        <textarea
          id="deskripsi"
          className="input-base min-h-[90px] resize-y"
          value={form.deskripsi}
          onChange={(e) => update('deskripsi', e.target.value)}
          placeholder="Jelaskan tanaman ini secara singkat..."
        />
        {errors.deskripsi && (
          <p className="mt-1 font-body text-xs text-red-500">{errors.deskripsi}</p>
        )}
      </div>

      <div>
        <label className="label-base" htmlFor="manfaat">
          Manfaat Tanaman
        </label>
        <textarea
          id="manfaat"
          className="input-base min-h-[90px] resize-y"
          value={form.manfaatText}
          onChange={(e) => update('manfaatText', e.target.value)}
          placeholder={'Tulis satu manfaat per baris, misalnya:\nMelancarkan saluran kemih\nAntioksidan'}
        />
        <p className="mt-1 font-body text-xs text-forest/45">Satu manfaat per baris.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="label-base" htmlFor="perawatan">
            Cara Perawatan
          </label>
          <textarea
            id="perawatan"
            className="input-base min-h-[90px] resize-y"
            value={form.perawatan}
            onChange={(e) => update('perawatan', e.target.value)}
            placeholder="cth. Siram secara teratur..."
          />
        </div>
        <div>
          <label className="label-base" htmlFor="habitat">
            Habitat
          </label>
          <textarea
            id="habitat"
            className="input-base min-h-[90px] resize-y"
            value={form.habitat}
            onChange={(e) => update('habitat', e.target.value)}
            placeholder="cth. Tumbuh subur di dataran rendah..."
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button type="submit" className="btn-primary">
          <Save size={16} /> {submitLabel}
        </button>
      </div>
    </form>
  )
}
