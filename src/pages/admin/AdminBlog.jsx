import { useState } from 'react'
import { Icon } from '../../components/icons.jsx'
import { posts as seed } from '../../data/blog.js'

const blank = { title: '', category: '', excerpt: '' }

export default function AdminBlog() {
  const [items, setItems] = useState(seed)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(blank)

  const open = (mode, data) => {
    setModal({ mode })
    setForm(mode === 'edit' ? { ...data } : { ...blank })
  }
  const save = (e) => {
    e.preventDefault()
    if (modal.mode === 'add') {
      setItems([
        {
          ...form,
          id: Date.now(),
          slug: form.title.toLowerCase().replace(/\s+/g, '-'),
          author: 'Selin Yıldız',
          date: new Date().toISOString().slice(0, 10),
          readTime: 5,
          cover: `https://loremflickr.com/400/300/crystal,astrology?lock=${Date.now() % 400}`,
        },
        ...items,
      ])
    } else {
      setItems(items.map((i) => (i.id === form.id ? { ...i, ...form } : i)))
    }
    setModal(null)
  }
  const remove = (id) => setItems(items.filter((i) => i.id !== id))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink">Blog Yazıları</h1>
          <p className="text-ink-muted">{items.length} yazı yayında</p>
        </div>
        <button onClick={() => open('add')} className="btn-primary">+ Yeni Yazı</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((p) => (
          <div key={p.id} className="flex gap-4 rounded-3xl border border-lavender-100 bg-white p-4">
            <img src={p.cover} alt="" className="h-24 w-28 shrink-0 rounded-2xl object-cover" />
            <div className="flex flex-1 flex-col">
              <span className="badge w-fit">{p.category}</span>
              <h3 className="mt-1 font-serif text-lg font-medium text-ink">{p.title}</h3>
              <p className="mt-1 line-clamp-1 text-sm text-ink-muted">{p.excerpt}</p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-xs text-ink-muted">{p.author} · {p.date}</span>
                <div className="flex gap-2">
                  <button onClick={() => open('edit', p)} className="grid h-8 w-8 place-items-center rounded-full text-ink-soft hover:bg-lavender-100 hover:text-lavender-700"><Icon.Pen width={15} height={15} /></button>
                  <button onClick={() => remove(p.id)} className="grid h-8 w-8 place-items-center rounded-full text-ink-soft hover:bg-red-50 hover:text-red-500"><Icon.Trash width={15} height={15} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onClick={() => setModal(null)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold text-ink">{modal.mode === 'add' ? 'Yeni Yazı' : 'Yazıyı Düzenle'}</h2>
            <div className="mt-5 space-y-4">
              <div><label className="label">Başlık</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" /></div>
              <div><label className="label">Kategori</label><input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input" placeholder="Rehber, Ritüel..." /></div>
              <div><label className="label">Özet</label><textarea rows={3} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="input resize-none" /></div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setModal(null)} className="btn-ghost">İptal</button>
              <button type="submit" className="btn-primary">Kaydet</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
