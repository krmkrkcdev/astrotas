import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import Starfield from '../components/Starfield.jsx'
import { Icon } from '../components/icons.jsx'
import { products, CATEGORIES, ZODIAC } from '../data/products.js'

const SORTS = [
  { key: 'featured', label: 'Öne Çıkanlar' },
  { key: 'price-asc', label: 'Fiyat: Artan' },
  { key: 'price-desc', label: 'Fiyat: Azalan' },
  { key: 'rating', label: 'En Beğenilen' },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [category, setCategory] = useState(params.get('kategori') || 'hepsi')
  const [zodiac, setZodiac] = useState('hepsi')
  const [sort, setSort] = useState('featured')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const c = params.get('kategori')
    if (c) setCategory(c)
  }, [params])

  const setCat = (c) => {
    setCategory(c)
    if (c === 'hepsi') setParams({})
    else setParams({ kategori: c })
  }

  const filtered = useMemo(() => {
    let list = [...products]
    if (category !== 'hepsi') list = list.filter((p) => p.category === category)
    if (zodiac !== 'hepsi') list = list.filter((p) => p.zodiac.includes(zodiac))
    if (query.trim())
      list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating': list.sort((a, b) => b.rating - a.rating); break
      default: list.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0))
    }
    return list
  }, [category, zodiac, sort, query])

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden bg-aurora">
        <Starfield />
        <div className="container-page relative py-16 text-center">
          <span className="eyebrow justify-center"><Icon.Grid width={14} height={14} /> Mağaza</span>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-ink">Doğal Taş Koleksiyonu</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-soft">
            Burcuna, niyetine ve enerjine uygun taşları keşfet.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-lavender-100 bg-white/70 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {[{ slug: 'hepsi', name: 'Tümü' }, ...CATEGORIES].map((c) => (
              <button
                key={c.slug}
                onClick={() => setCat(c.slug)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === c.slug
                    ? 'bg-lavender-600 text-white shadow-soft'
                    : 'bg-lavender-50 text-ink-soft hover:bg-lavender-100'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Icon.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" width={16} height={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Taş ara..."
                className="rounded-full border border-lavender-200 bg-white py-2 pl-9 pr-4 text-sm focus:border-lavender-400 focus:outline-none"
              />
            </div>
            <select
              value={zodiac}
              onChange={(e) => setZodiac(e.target.value)}
              className="rounded-full border border-lavender-200 bg-white px-4 py-2 text-sm focus:border-lavender-400 focus:outline-none"
            >
              <option value="hepsi">Tüm Burçlar</option>
              {ZODIAC.map((z) => (
                <option key={z.key} value={z.key}>{z.symbol} {z.name}</option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-lavender-200 bg-white px-4 py-2 text-sm focus:border-lavender-400 focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        <p className="mb-6 text-sm text-ink-muted">{filtered.length} ürün bulundu</p>

        {filtered.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="grid place-items-center rounded-3xl border border-dashed border-lavender-200 py-20 text-center">
            <Icon.Moon className="text-lavender-300" width={40} height={40} />
            <p className="mt-4 text-ink-soft">Aradığın kriterlere uygun taş bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  )
}
