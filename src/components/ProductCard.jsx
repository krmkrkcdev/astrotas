import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { formatTL } from '../data/products.js'
import { Icon, Stars } from './icons.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useStore()

  return (
    <div className="group card overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      <Link to={`/urun/${product.slug}`} className="relative block aspect-square overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/10 to-transparent opacity-0 transition group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-lavender-700 shadow-sm backdrop-blur">
            {product.badge}
          </span>
        )}
        {product.oldPrice && (
          <span className="absolute right-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink shadow-sm">
            %{Math.round((1 - product.price / product.oldPrice) * 100)}
          </span>
        )}
      </Link>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-lavender-500">
            {product.chakra}
          </span>
          <span className="flex items-center gap-1 text-xs text-ink-muted">
            <Stars rating={product.rating} size={12} /> {product.rating}
          </span>
        </div>

        <Link to={`/urun/${product.slug}`}>
          <h3 className="font-serif text-lg font-medium text-ink transition group-hover:text-lavender-700">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{product.short}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-semibold text-ink">{formatTL(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-ink-muted line-through">{formatTL(product.oldPrice)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product.id)}
            className="grid h-11 w-11 place-items-center rounded-full bg-lavender-600 text-white shadow-soft transition hover:bg-lavender-700 hover:shadow-glow active:scale-95"
            aria-label="Sepete ekle"
          >
            <Icon.Cart width={18} height={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
