import { useState } from 'react'
import { Link } from 'react-router-dom'
import Starfield from '../components/Starfield.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { Icon, Stars } from '../components/icons.jsx'
import { products, ZODIAC } from '../data/products.js'
import { posts } from '../data/blog.js'
import { videos } from '../data/videos.js'

const featured = products.filter((p) => p.badge).slice(0, 4)

const trust = [
  { icon: Icon.Shield, title: 'Doğal & Sertifikalı', text: '%100 gerçek doğal taş' },
  { icon: Icon.Truck, title: 'Hızlı Kargo', text: 'Aynı gün özenli gönderim' },
  { icon: Icon.Sparkle, title: 'Enerji Temizliği', text: 'Ay ışığında şarj edilmiş' },
  { icon: Icon.Heart, title: 'Sevgiyle Hazırlanır', text: 'El yapımı, niyetle üretim' },
]

const testimonials = [
  { name: 'Ayşe D.', text: 'Ametist bilekliğim geldiğinden beri kendimi çok daha huzurlu hissediyorum. Paketleme de bir harikaydı.', sign: 'Balık' },
  { name: 'Mert K.', text: 'Burç setini eşime hediye aldım, rehber kitapçık çok düşünceli olmuş. Kesinlikle tavsiye ederim.', sign: 'Aslan' },
  { name: 'Elif Y.', text: 'Blog yazıları ve videolar sayesinde taşları doğru kullanmayı öğrendim. Emeğinize sağlık.', sign: 'Terazi' },
]

export default function Home() {
  const [sign, setSign] = useState(null)

  const signMatches = sign
    ? products.filter((p) => p.zodiac.includes(sign)).slice(0, 3)
    : []

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-aurora">
        <Starfield />
        <div className="container-page relative grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <Icon.Sparkle width={14} height={14} /> Doğal taşlar & astroloji
            </span>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
              Enerjini{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-lavender-600 to-gold bg-clip-text text-transparent">
                  yıldızlarla
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 200 10" fill="none">
                  <path d="M2 7c40-6 120-6 196 0" stroke="#C9A24B" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>{' '}
              uyumla
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              Burcuna ve niyetine uygun doğal taşlarla dengeni bul. El yapımı
              bileklikler, kolyeler ve şifa taşları seni bekliyor.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/magaza" className="btn-primary">
                Koleksiyonu Keşfet <Icon.Arrow />
              </Link>
              <a href="#burc-bulucu" className="btn-ghost">
                <Icon.Star width={16} height={16} /> Burç Taşımı Bul
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {['AY', 'MK', 'EL', 'ZA'].map((a, i) => (
                  <span key={i} className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream bg-lavender-400 text-xs font-semibold text-white">
                    {a}
                  </span>
                ))}
              </div>
              <div>
                <Stars rating={5} />
                <p className="text-sm text-ink-soft">
                  <strong className="text-ink">2.400+</strong> mutlu müşteri
                </p>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-lavender-200/60 to-gold-light/40 blur-2xl" />
              <img
                src={products[0].images[0]}
                alt="Doğal taş bileklik"
                className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-soft ring-1 ring-white/60"
              />
              <div className="absolute -left-6 top-10 flex items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-card backdrop-blur animate-float">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-lavender-100 text-lavender-600">
                  <Icon.Moon width={20} height={20} />
                </span>
                <div>
                  <p className="text-xs text-ink-muted">Bu ay öne çıkan</p>
                  <p className="text-sm font-semibold text-ink">Ametist Enerjisi</p>
                </div>
              </div>
              <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-card backdrop-blur animate-float [animation-delay:1.5s]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold-dark">
                  <Icon.Sparkle width={20} height={20} />
                </span>
                <div>
                  <p className="text-xs text-ink-muted">12 burç için</p>
                  <p className="text-sm font-semibold text-ink">Özel Taş Rehberi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TRUST BAR ---------- */}
      <section className="border-y border-lavender-100 bg-white/60">
        <div className="container-page grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {trust.map((t) => (
            <div key={t.title} className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lavender-100 text-lavender-600">
                <t.icon />
              </span>
              <div>
                <p className="font-medium text-ink">{t.title}</p>
                <p className="text-sm text-ink-muted">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED PRODUCTS ---------- */}
      <section className="container-page py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow"><Icon.Sparkle width={14} height={14} /> Öne çıkanlar</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-ink">En Sevilen Taşlar</h2>
          </div>
          <Link to="/magaza" className="hidden items-center gap-2 text-sm font-medium text-lavender-600 hover:text-lavender-700 sm:flex link-underline">
            Tümünü gör <Icon.Arrow />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ---------- ZODIAC FINDER ---------- */}
      <section id="burc-bulucu" className="relative overflow-hidden bg-aurora py-20">
        <Starfield />
        <div className="container-page relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center"><Icon.Star width={14} height={14} /> Burç taşı bulucu</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-ink">Burcunun Taşını Keşfet</h2>
            <p className="mt-3 text-ink-soft">
              Burcunu seç, sana en uygun doğal taşları önerelim.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {ZODIAC.map((z) => (
              <button
                key={z.key}
                onClick={() => setSign(z.key)}
                className={`group flex flex-col items-center gap-1 rounded-2xl border p-4 transition ${
                  sign === z.key
                    ? 'border-gold bg-white shadow-glow'
                    : 'border-lavender-100 bg-white/70 hover:border-lavender-300 hover:bg-white'
                }`}
              >
                <span className="text-3xl">{z.symbol}</span>
                <span className="text-sm font-medium text-ink">{z.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-ink-muted">{z.el}</span>
              </button>
            ))}
          </div>

          {sign && (
            <div className="mx-auto mt-10 max-w-4xl animate-fade-up">
              <p className="mb-5 text-center text-sm text-ink-soft">
                <strong className="text-lavender-700">
                  {ZODIAC.find((z) => z.key === sign)?.name}
                </strong>{' '}
                burcu için önerilen taşlar:
              </p>
              <div className="grid gap-6 sm:grid-cols-3">
                {signMatches.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- BLOG PREVIEW ---------- */}
      <section className="container-page py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <span className="eyebrow"><Icon.Pen width={14} height={14} /> Blog</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-ink">Yıldız Günlüğü</h2>
          </div>
          <Link to="/blog" className="hidden items-center gap-2 text-sm font-medium text-lavender-600 hover:text-lavender-700 sm:flex link-underline">
            Tüm yazılar <Icon.Arrow />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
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
      </section>

      {/* ---------- VIDEO PREVIEW ---------- */}
      <section className="relative overflow-hidden bg-ink py-20 text-cream">
        <Starfield className="opacity-40" />
        <div className="container-page relative">
          <div className="mb-10 text-center">
            <span className="eyebrow justify-center text-gold-light"><Icon.Play width={14} height={14} /> Eğitim videoları</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-cream">Taşların Diliyle Öğren</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {videos.slice(0, 3).map((v) => (
              <Link key={v.id} to="/videolar" className="group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg`}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-lavender-700 shadow-glow transition group-hover:scale-110">
                      <Icon.Play />
                    </span>
                  </span>
                  <span className="absolute bottom-2 right-2 rounded-md bg-ink/80 px-2 py-0.5 text-xs">{v.duration}</span>
                </div>
                <div className="p-5">
                  <span className="text-xs uppercase tracking-wider text-gold-light">{v.category}</span>
                  <h3 className="mt-1 font-serif text-lg text-cream">{v.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="container-page py-20">
        <div className="mb-10 text-center">
          <span className="eyebrow justify-center"><Icon.Heart width={14} height={14} /> Yorumlar</span>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-ink">Müşterilerimiz Ne Diyor?</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-7">
              <Stars rating={5} />
              <p className="mt-4 leading-relaxed text-ink-soft">“{t.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-lavender-400 to-gold-light text-sm font-semibold text-white">
                  {t.name.slice(0, 2)}
                </span>
                <div>
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.sign} burcu</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="container-page pb-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-lavender-600 to-lavender-700 px-8 py-16 text-center text-white shadow-soft">
          <Starfield />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Yolculuğuna bugün başla</h2>
            <p className="mt-4 text-lavender-100">
              Sana özel taşları keşfet, enerjini dengele. İlk siparişine özel ücretsiz kargo.
            </p>
            <Link to="/magaza" className="btn-gold mt-8">
              Alışverişe Başla <Icon.Arrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
