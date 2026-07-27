import { Sprout } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-cream-deep/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-8 text-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Sprout size={16} className="text-sage-600" />
          <span className="font-display text-sm font-semibold text-forest-deep">
            Plants Field &copy; 2026
          </span>
        </div>
        <p className="font-body text-xs text-forest/60">
          Sistem Informasi Tanaman Berbasis QR Code
        </p>
      </div>
    </footer>
  )
}
