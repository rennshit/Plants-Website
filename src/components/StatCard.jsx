export default function StatCard({ icon: Icon, label, value, delay = 0 }) {
  return (
    <div
      className="card-base flex animate-fadeIn items-center gap-4 p-5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-cream-soft">
        <Icon size={20} strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-2xl font-bold text-forest-deep">{value}</p>
        <p className="font-body text-xs text-forest/60">{label}</p>
      </div>
    </div>
  )
}
