import { useState } from 'react'
import Starfield from '../components/Starfield.jsx'
import CommentSection from '../components/CommentSection.jsx'
import { Icon } from '../components/icons.jsx'
import { videos } from '../data/videos.js'

const categories = ['Tümü', ...new Set(videos.map((v) => v.category))]

export default function Videos() {
  const [active, setActive] = useState(videos[0])
  const [cat, setCat] = useState('Tümü')
  const list = cat === 'Tümü' ? videos : videos.filter((v) => v.category === cat)

  return (
    <div>
      <section className="relative overflow-hidden bg-ink py-16 text-cream">
        <Starfield className="opacity-40" />
        <div className="container-page relative text-center">
          <span className="eyebrow justify-center text-gold-light"><Icon.Play width={14} height={14} /> Eğitim videoları</span>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-cream">Taşların Diliyle Öğren</h1>
          <p className="mx-auto mt-3 max-w-lg text-cream/70">
            Astroloji, çakralar ve doğal taşlar üzerine ücretsiz eğitim videoları.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main player */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl bg-ink shadow-soft ring-1 ring-lavender-100">
              <div className="aspect-video">
                <iframe
                  key={active.videoId}
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${active.videoId}`}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="mt-5">
              <div className="flex items-center gap-3">
                <span className="badge">{active.category}</span>
                <span className="text-sm text-ink-muted">{active.duration} · {active.date}</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">{active.title}</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{active.description}</p>
            </div>

            <CommentSection storageKey={`video-${active.id}`} />
          </div>

          {/* Playlist */}
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    cat === c ? 'bg-lavender-600 text-white' : 'bg-lavender-50 text-ink-soft hover:bg-lavender-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {list.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setActive(v)}
                  className={`flex w-full gap-3 rounded-2xl p-3 text-left transition ${
                    active.id === v.id ? 'bg-lavender-100 ring-1 ring-lavender-300' : 'hover:bg-lavender-50'
                  }`}
                >
                  <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl">
                    <img src={`https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg`} alt={v.title} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/20">
                      <Icon.Play className="text-white" width={18} height={18} />
                    </span>
                    <span className="absolute bottom-1 right-1 rounded bg-ink/80 px-1 text-[10px] text-white">{v.duration}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-lavender-500">{v.category}</p>
                    <p className="mt-0.5 line-clamp-2 text-sm font-medium text-ink">{v.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
