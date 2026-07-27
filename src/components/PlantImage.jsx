import { Sprout } from 'lucide-react'

// Palet gradient lembut yang dipilih berdasarkan hash nama tanaman,
// agar setiap tanaman tanpa foto tetap punya identitas visual yang konsisten.
const GRADIENTS = [
  'from-sage-200 via-sage-100 to-cream-deep',
  'from-stone-200 via-cream-deep to-sage-100',
  'from-sage-300 via-sage-100 to-cream',
  'from-cream-deep via-sage-200 to-stone-200',
]

function hashString(str = '') {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export default function PlantImage({ src, alt, className = '', iconClassName = '' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`object-cover ${className}`}
        loading="lazy"
      />
    )
  }

  const gradient = GRADIENTS[hashString(alt) % GRADIENTS.length]

  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
      role="img"
      aria-label={alt}
    >
      <Sprout className={`text-forest/30 ${iconClassName || 'h-10 w-10'}`} strokeWidth={1.5} />
    </div>
  )
}
