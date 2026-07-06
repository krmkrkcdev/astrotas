import { useParams, Link } from 'react-router-dom'
import CommentSection from '../components/CommentSection.jsx'
import { Icon } from '../components/icons.jsx'
import { getPost, posts } from '../data/blog.js'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) {
    return (
      <div className="container-page grid place-items-center py-32 text-center">
        <h1 className="font-serif text-3xl text-ink">Yazı bulunamadı</h1>
        <Link to="/blog" className="btn-primary mt-6">Blog'a dön</Link>
      </div>
    )
  }

  const more = posts.filter((p) => p.slug !== slug).slice(0, 2)

  return (
    <article>
      {/* Hero */}
      <div className="relative h-[42vh] min-h-[320px] overflow-hidden">
        <img src={post.cover} alt={post.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-page pb-10">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-lavender-700">{post.category}</span>
              <span className="text-sm text-cream/90">{post.readTime} dk okuma</span>
            </div>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold text-white sm:text-5xl">{post.title}</h1>
          </div>
        </div>
      </div>

      <div className="container-page py-12">
        <div className="mx-auto max-w-3xl">
          {/* Author */}
          <div className="flex items-center justify-between border-b border-lavender-100 pb-6">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-lavender-400 to-gold-light font-semibold text-white">
                {post.author.split(' ').map((w) => w[0]).join('')}
              </span>
              <div>
                <p className="font-medium text-ink">{post.author}</p>
                <p className="text-sm text-ink-muted">{post.date}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {post.tags.map((t) => (
                <span key={t} className="badge">#{t}</span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="mt-8 space-y-5">
            <p className="font-serif text-xl italic leading-relaxed text-lavender-700">{post.excerpt}</p>
            {post.content.map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink-soft">{para}</p>
            ))}
          </div>

          {/* Share */}
          <div className="mt-10 flex items-center gap-3 rounded-2xl bg-lavender-50 p-5">
            <Icon.Sparkle className="text-lavender-500" />
            <p className="text-sm text-ink-soft">Bu yazıyı beğendin mi? Sevdiklerinle paylaş, ışığı çoğalt.</p>
          </div>

          {/* Comments */}
          <CommentSection storageKey={`blog-${post.slug}`} />
        </div>
      </div>

      {/* More posts */}
      <section className="container-page pb-12">
        <h2 className="mb-8 font-serif text-3xl font-semibold text-ink">Bunları da oku</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {more.map((p) => (
            <Link key={p.id} to={`/blog/${p.slug}`} className="group card flex overflow-hidden transition hover:shadow-soft">
              <img src={p.cover} alt={p.title} className="h-32 w-40 shrink-0 object-cover" />
              <div className="p-5">
                <span className="badge">{p.category}</span>
                <h3 className="mt-2 font-serif text-lg font-medium text-ink group-hover:text-lavender-700">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  )
}
