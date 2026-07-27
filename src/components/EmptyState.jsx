import { Link } from 'react-router-dom'
import { Sprout } from 'lucide-react'

export default function EmptyState({
  title = 'Belum ada tanaman',
  description = 'Mulai tambahkan tanaman pertama untuk membuat QR Code.',
  actionTo,
  actionLabel,
}) {
  return (
    <div className="card-base flex flex-col items-center gap-3 px-6 py-16 text-center animate-fadeIn">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-100 text-sage-600">
        <Sprout size={26} strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-lg font-semibold text-forest-deep">{title}</h3>
      <p className="max-w-sm font-body text-sm text-forest/60">{description}</p>
      {actionTo && (
        <Link to={actionTo} className="btn-primary mt-2">
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
