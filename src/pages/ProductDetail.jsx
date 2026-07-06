import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import CommentSection from '../components/CommentSection.jsx'
import { Icon, Stars } from '../components/icons.jsx'
import { getProduct, products, formatTL, ZODIAC } from '../data/products.js'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProduct(slug)
  const { addToCart } = useStore()
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="container-page grid place-items-center py-32 text-center">
        <h1 className="font-serif text-3xl text-ink">Ürün bulunamadı</h1>
        <Link to="/magaza" className="btn-primary mt-6">Mağazaya dön</Link>
      </div>
    )
  }

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4)

  const handleAdd = () => {
    addToCart(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="container-page py-10">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-ink-muted">
        <Link to="/" className="hover:text-ink">Ana Sayfa</Link>
        <span>/</span>
        <Link to="/magaza" className="hover:text-ink">Mağaza</Link>
        <span>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-lavender-100">
            <img src={product.images[active]} alt={product.name} className="aspect-square w-full object-cover" />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-lavender-700 shadow">
                {product.badge}
              </span>
            )}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {product.images.map((im, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`overflow-hidden rounded-2xl ring-2 transition ${
                  active === i ? 'ring-gold' : 'ring-transparent hover:ring-lavender-200'
                }`}
              >
                <img src={im} alt="" className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-3">
            <span className="badge">{product.chakra}</span>
            <span className="badge-gold">{product.element} elementi</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-ink">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <Stars rating={product.rating} />
            <span className="text-sm text-ink-soft">{product.rating} · {product.reviews} değerlendirme</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-serif text-4xl font-semibold text-ink">{formatTL(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-ink-muted line-through">{formatTL(product.oldPrice)}</span>
            )}
            {product.oldPrice && (
              <span className="rounded-full bg-gold/15 px-3 py-1 text-sm font-semibold text-gold-dark">
                %{Math.round((1 - product.price / product.oldPrice) * 100)} indirim
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-ink-soft">{product.description}</p>

          {/* Properties */}
          <div className="mt-6 flex flex-wrap gap-2">
            {product.properties.map((pr) => (
              <span key={pr} className="inline-flex items-center gap-1.5 rounded-full border border-lavender-200 bg-white px-3 py-1.5 text-sm text-ink-soft">
                <Icon.Sparkle width={14} height={14} className="text-lavender-500" /> {pr}
              </span>
            ))}
          </div>

          {/* Zodiac */}
          <div className="mt-6 rounded-2xl bg-lavender-50 p-4">
            <p className="mb-2 text-sm font-medium text-ink-soft">Uyumlu burçlar</p>
            <div className="flex flex-wrap gap-2">
              {product.zodiac.map((z) => {
                const info = ZODIAC.find((x) => x.key === z)
                return (
                  <span key={z} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm text-ink shadow-sm">
                    <span className="text-lg">{info?.symbol}</span> {info?.name}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-lavender-200 bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center text-xl text-ink-soft hover:text-ink">−</button>
              <span className="w-10 text-center font-medium text-ink">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="grid h-12 w-12 place-items-center text-xl text-ink-soft hover:text-ink">+</button>
            </div>
            <button onClick={handleAdd} className="btn-primary flex-1 min-w-[200px]">
              {added ? (<><Icon.Check /> Sepete Eklendi</>) : (<><Icon.Cart /> Sepete Ekle</>)}
            </button>
            <button
              onClick={() => { addToCart(product.id, qty); navigate('/sepet') }}
              className="btn-gold"
            >
              Hemen Al
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs text-ink-muted">
            <div className="rounded-2xl bg-white/70 p-3"><Icon.Truck className="mx-auto text-lavender-500" /><p className="mt-1">Hızlı kargo</p></div>
            <div className="rounded-2xl bg-white/70 p-3"><Icon.Shield className="mx-auto text-lavender-500" /><p className="mt-1">Sertifikalı</p></div>
            <div className="rounded-2xl bg-white/70 p-3"><Icon.Sparkle className="mx-auto text-lavender-500" /><p className="mt-1">Enerji temizliği</p></div>
          </div>
        </div>
      </div>

      {/* Comments */}
      <div className="mx-auto max-w-3xl">
        <CommentSection storageKey={`product-${product.id}`} />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 font-serif text-3xl font-semibold text-ink">Benzer Taşlar</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
