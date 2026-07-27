import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmDialog({ open, title, description, onConfirm, onCancel }) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/40 px-4 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl2 border border-stone-200 bg-cream-soft p-6 shadow-soft animate-growIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertTriangle size={20} />
          </div>
          <button onClick={onCancel} className="btn-icon text-forest/50 hover:bg-stone-100" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>
        <h3 className="mb-1.5 font-display text-base font-semibold text-forest-deep">{title}</h3>
        <p className="mb-6 font-body text-sm text-forest/65">{description}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="btn-secondary py-2.5">
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-6 py-2.5 font-display text-sm font-semibold text-white transition-all duration-200 hover:bg-red-600 hover:-translate-y-0.5"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  )
}
