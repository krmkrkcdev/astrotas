import { useState } from 'react'
import { Icon } from '../../components/icons.jsx'
import { demoComments } from '../../data/users.js'

export default function AdminComments() {
  const [comments, setComments] = useState(demoComments)
  const [filter, setFilter] = useState('Tümü')

  const setStatus = (id, status) =>
    setComments(comments.map((c) => (c.id === id ? { ...c, status } : c)))
  const remove = (id) => setComments(comments.filter((c) => c.id !== id))

  const list =
    filter === 'Tümü'
      ? comments
      : comments.filter((c) => (filter === 'Bekleyen' ? c.status === 'bekliyor' : c.status === 'onaylı'))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">Yorum Moderasyonu</h1>
        <p className="text-ink-muted">Blog ve video yorumlarını onayla veya kaldır.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Tümü', 'Bekleyen', 'Onaylı'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === f ? 'bg-lavender-600 text-white' : 'bg-white text-ink-soft hover:bg-lavender-100'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((c) => (
          <div key={c.id} className="flex flex-col gap-4 rounded-3xl border border-lavender-100 bg-white p-5 sm:flex-row sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-lavender-400 to-gold-light text-sm font-semibold text-white">
              {c.author.split(' ').map((w) => w[0]).join('')}
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-ink">{c.author}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${c.type === 'blog' ? 'bg-lavender-100 text-lavender-700' : 'bg-gold/15 text-gold-dark'}`}>{c.type}</span>
                <span className="text-xs text-ink-muted">· {c.target} · {c.date}</span>
              </div>
              <p className="mt-1 text-sm text-ink-soft">{c.text}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${c.status === 'onaylı' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{c.status}</span>
              {c.status === 'bekliyor' && (
                <button onClick={() => setStatus(c.id, 'onaylı')} className="grid h-9 w-9 place-items-center rounded-full bg-green-50 text-green-600 hover:bg-green-100" title="Onayla">
                  <Icon.Check width={16} height={16} />
                </button>
              )}
              <button onClick={() => remove(c.id)} className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-red-50 hover:text-red-500" title="Sil">
                <Icon.Trash width={16} height={16} />
              </button>
            </div>
          </div>
        ))}
        {list.length === 0 && (
          <div className="grid place-items-center rounded-3xl border border-dashed border-lavender-200 py-16 text-center text-ink-muted">
            Bu filtrede yorum yok.
          </div>
        )}
      </div>
    </div>
  )
}
