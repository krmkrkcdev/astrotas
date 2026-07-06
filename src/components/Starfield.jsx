// Hafif, dekoratif yıldız alanı — açık temaya uygun soft parıltılar.
const STARS = Array.from({ length: 28 }).map((_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: Math.random() * 2.5 + 1,
  delay: Math.random() * 4,
}))

export default function Starfield({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {STARS.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-gold-light animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            boxShadow: '0 0 6px rgba(228,200,120,0.8)',
          }}
        />
      ))}
    </div>
  )
}
