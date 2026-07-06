import { useState } from 'react'
import { Icon } from '../../components/icons.jsx'
import { products as seed, formatTL, CATEGORIES } from '../../data/products.js'

const blank = { name: '', category: 'bileklik', price: '', stock: '', chakra: '', short: '' }

export default function AdminProducts() {
  const [items, setItems] = useState(seed)
  const [modal, setModal] = useState(null) // {mode:'add'|'edit', data}
  const [form, setForm] = useState(blank)
  const [query, setQuery] = useState('')

  const open = (mode, data) => {
    setModal({ mode })
    setForm(mode === 'edit' ? { ...data } : { ...blank })
  }
  const close = () => setModal(null)

  const save = (e) => {
    e.preventDefault()
    if (modal.mode === 'add') {
      setItems([
        {
          ...form,
          id: Date.now(),
          slug: form.name.toLowerCase().replace(/\s+/g, '-'),
          price: Number(form.price),
          stock: Number(form.stock),
          rating: 5,
          reviews: 0,
          images: [`https://loremflickr.com/400/400/gemstone,crystal?lock=${Date.now() % 500}`],
          zodiac: [],
          badge: 'Yeni',
        },
        ...items,
      ])
    } else {
      setItems(items.map((i) => (i.id === form.id ? { ...i, ...form, price: Number(form.price), stock: Number(form.stock) } : i)))
    }
    close()
  }

  const remove = (id) => setItems(items.filter((i) => i.id !== id))

  const filtered = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink">Ürünler</h1>
          <p className="text-ink-muted">{items.length} ürün · stok ve fiyat yönetimi</p>
        </div>
        <button onClick={() => open('add')} className="btn-primary">+ Yeni Ürün</button>
      </div>

      <div className="relative max-w-sm">
        <Icon.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" width={16} height={16} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ürün ara..." className="input pl-9" />
      </div>

      <div className="overflow-hidden rounded-3xl border border-lavender-100 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-lavender-100 bg-lavender-50/50 text-xs uppercase tracking-wider text-ink-muted">
                <th className="p-4 font-medium">Ürün</th>
                <th className="p-4 font-medium">Kategori</th>
                <th className="p-4 font-medium">Fiyat</th>
                <th className="p-4 font-medium">Stok</th>
                <th className="p-4 text-right font-medium">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-lavender-50 last:border-0 hover:bg-lavender-50/30">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="h-11 w-11 rounded-xl object-cover" />
                      <div>
                        <p className="font-medium text-ink">{p.name}</p>
                        <p className="text-xs text-ink-muted">{p.chakra}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-ink-soft">{CATEGORIES.find((c) => c.slug === p.category)?.name || p.category}</td>
                  <td className="p-4 font-medium text-ink">{formatTL(p.price)}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.stock > 15 ? 'bg-green-100 text-green-700' : p.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-600'}`}>
                      {p.stock} adet
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => open('edit', p)} className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-lavender-100 hover:text-lavender-700">
                        <Icon.Pen width={16} height={16} />
                      </button>
                      <button onClick={() => remove(p.id)} className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-red-50 hover:text-red-500">
                        <Icon.Trash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onClick={close}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold text-ink">{modal.mode === 'add' ? 'Yeni Ürün' : 'Ürünü Düzenle'}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label">Ürün Adı</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
              <div><label className="label">Kategori</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
                  {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
              </div>
              <div><label className="label">Çakra</label><input value={form.chakra} onChange={(e) => setForm({ ...form, chakra: e.target.value })} className="input" placeholder="Kalp Çakra" /></div>
              <div><label className="label">Fiyat (₺)</label><input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input" /></div>
              <div><label className="label">Stok</label><input required type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input" /></div>
              <div className="sm:col-span-2"><label className="label">Kısa Açıklama</label><textarea rows={2} value={form.short} onChange={(e) => setForm({ ...form, short: e.target.value })} className="input resize-none" /></div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={close} className="btn-ghost">İptal</button>
              <button type="submit" className="btn-primary">Kaydet</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
