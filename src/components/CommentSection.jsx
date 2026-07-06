import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { Icon } from './icons.jsx'

const initialComments = [
  { id: 1, name: 'Zeynep A.', avatar: 'ZA', date: '3 gün önce', text: 'Anlatım çok akıcı, teşekkürler! Taşımı bugün sipariş ettim.' },
  { id: 2, name: 'Mehmet K.', avatar: 'MK', date: '1 hafta önce', text: 'Bu konuyu uzun süredir merak ediyordum, çok faydalı oldu.' },
]

export default function CommentSection({ storageKey = 'default' }) {
  const { user } = useStore()
  const [comments, setComments] = useState(initialComments)
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    const name = user ? user.name : 'Misafir'
    setComments([
      {
        id: Date.now(),
        name,
        avatar: name.slice(0, 2).toUpperCase(),
        date: 'az önce',
        text: text.trim(),
      },
      ...comments,
    ])
    setText('')
  }

  return (
    <section className="mt-12" id="yorumlar">
      <h3 className="flex items-center gap-2 font-serif text-2xl text-ink">
        <Icon.Chat className="text-lavender-500" /> Yorumlar
        <span className="text-base font-normal text-ink-muted">({comments.length})</span>
      </h3>

      <form onSubmit={submit} className="mt-6 card p-5">
        {!user && (
          <p className="mb-3 text-sm text-ink-muted">
            Misafir olarak yorum yapıyorsun.{' '}
            <Link to="/giris" className="font-medium text-lavender-600 hover:underline">
              Giriş yap
            </Link>{' '}
            ve profilinle katıl.
          </p>
        )}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Düşüncelerini paylaş..."
          className="input resize-none"
        />
        <div className="mt-3 flex justify-end">
          <button className="btn-primary" type="submit">
            Yorum Gönder
          </button>
        </div>
      </form>

      <ul className="mt-6 space-y-4">
        {comments.map((c) => (
          <li key={c.id} className="flex gap-4 rounded-2xl bg-white/60 p-5 ring-1 ring-lavender-100">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-lavender-400 to-gold-light text-sm font-semibold text-white">
              {c.avatar}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-ink">{c.name}</span>
                <span className="text-xs text-ink-muted">· {c.date}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
