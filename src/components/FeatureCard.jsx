export default function FeatureCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <div
      className="card-base group animate-fadeIn p-6 hover:-translate-y-1 hover:shadow-soft"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-sage-700 transition-colors duration-200 group-hover:bg-sage-500 group-hover:text-cream-soft">
        <Icon size={20} strokeWidth={2} />
      </div>
      <h3 className="mb-1.5 font-display text-base font-semibold text-forest-deep">{title}</h3>
      <p className="font-body text-sm leading-relaxed text-forest/65">{description}</p>
    </div>
  )
}
