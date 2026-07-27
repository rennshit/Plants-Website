import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Leaf, PlusCircle, QrCode, Eye, Info, Menu, X, Sprout } from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: Home, end: true },
  { to: '/tanaman', label: 'Data Tanaman', icon: Leaf },
  { to: '/tambah', label: 'Tambah Tanaman', icon: PlusCircle },
  { to: '/generate-qr', label: 'Generate QR', icon: QrCode },
  { to: '/preview-qr', label: 'Preview QR', icon: Eye },
  { to: '/tentang', label: 'Tentang', icon: Info },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-cream-soft/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-cream-soft">
            <Sprout size={18} strokeWidth={2} />
          </span>
          <span className="font-display text-lg font-bold text-forest-deep">
            Plants Field
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-sage-100 text-sage-700'
                    : 'text-forest/70 hover:bg-sage-50 hover:text-forest'
                }`
              }
            >
              <Icon size={16} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </div>

        <button
          className="btn-icon text-forest lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-stone-200 bg-cream-soft px-4 py-3 lg:hidden animate-fadeIn">
          <div className="flex flex-col gap-1">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 font-display text-sm font-medium transition-colors ${
                    isActive ? 'bg-sage-100 text-sage-700' : 'text-forest/75 hover:bg-sage-50'
                  }`
                }
              >
                <Icon size={17} strokeWidth={2} />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
