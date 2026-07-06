import { useState } from 'react'
import { Link } from 'react-router-dom'
import Starfield from '../components/Starfield.jsx'
import { Icon } from '../components/icons.jsx'
import { posts } from '../data/blog.js'

const categories = ['Tümü', ...new Set(posts.map((p) => p.category))]

export default function Blog() {
  const [cat, setCat] = useState('Tümü')
  const list = cat === 'Tümü' ? posts : posts.filter((p) => p.category === cat)
  const [featured, ...rest] = posts

  return (
    <div>
      <section className="relative overflow-hidden bg-aurora">
        <Starfield />
        <div className="container-page relative py-16 text-center">
          <span className="eyebrow justify-center"><Icon.Pen width={14} height={14} /> Blog</span>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-ink">Yıldız Günlüğü</h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-soft">
            Doğal taşlar, astroloji ve enerji üzerine rehber yazılar.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        {/* Featured post */}
        <Link to={`/blog/${featured.slug}`} className="group mb-12 grid overflow-hidden rounded-3xl border border-lavender-100 bg-white shadow-card md:grid-cols-2">
          <div className="aspect-[16/10] overflow-hidden md:aspect-auto">
            <img src={featured.cover} alt={featured.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <div className="flex items-center gap-3">
              <span className="badge-gold">Öne Çıkan</span>
              <span className="badge">{featured.category}</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-ink group-hover:text-lavender-700 lg:text-4xl">{featured.title}</h2>
            <p className="mt-3 text-ink-soft">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-ink-muted">{featured.author} · {featured.date} · {featured.readTime} dk okuma</p>
            <span className="mt-4 inline-flex items-center gap-2 font-medium text-lavender-600">
              Yazıyı oku <Icon.Arrow />
            </span>
          </div>
        </Link>

        {/* Category filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                cat === c ? 'bg-lavender-600 text-white shadow-soft' : 'bg-lavender-50 text-ink-soft hover:bg-lavender-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(cat === 'Tümü' ? rest : list).map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="group card overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.cover} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <span className="badge">{post.category}</span>
                <h3 className="mt-3 font-serif text-xl font-medium text-ink group-hover:text-lavender-700">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-ink-muted">{post.excerpt}</p>
                <p className="mt-4 text-xs text-ink-muted">{post.author} · {post.readTime} dk okuma</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
