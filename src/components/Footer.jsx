import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Icon } from './icons.jsx'
import Starfield from './Starfield.jsx'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-cream">
      <Starfield className="opacity-40" />
      <div className="relative container-page py-16">
        {/* Newsletter */}
        <div className="mb-14 grid gap-8 rounded-3xl bg-white/5 p-8 ring-1 ring-white/10 md:grid-cols-2 md:items-center md:p-10">
          <div>
            <h3 className="font-serif text-2xl text-cream">Yıldızlardan haber al ✨</h3>
            <p className="mt-2 text-sm text-cream/70">
              Yeni ürünler, burç yorumları ve özel indirimler için bültenimize katıl.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (email) setSent(true)
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-posta adresin"
              className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-gold focus:outline-none"
            />
            <button className="btn-gold whitespace-nowrap">
              {sent ? 'Teşekkürler!' : 'Abone Ol'}
            </button>
          </form>
        </div>

        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-lavender-400 to-gold-light text-white">
                <Icon.Moon width={20} height={20} />
              </span>
              <span className="font-serif text-xl font-semibold">AstroTaş</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              Doğal taşlar, burç rehberliği ve enerji çalışmalarıyla ışığını bul.
            </p>
          </div>

          <FooterCol
            title="Mağaza"
            items={[
              ['Tüm Ürünler', '/magaza'],
              ['Bileklikler', '/magaza?kategori=bileklik'],
              ['Kolyeler', '/magaza?kategori=kolye'],
              ['Doğal Taşlar', '/magaza?kategori=dogal-tas'],
            ]}
          />
          <FooterCol
            title="Keşfet"
            items={[
              ['Blog', '/blog'],
              ['Eğitim Videoları', '/videolar'],
              ['Hesabım', '/hesabim'],
              ['Giriş Yap', '/giris'],
            ]}
          />
          <FooterCol
            title="Kurumsal"
            items={[
              ['Hakkımızda', '/'],
              ['İletişim', '/'],
              ['Kargo & İade', '/'],
              ['Gizlilik', '/'],
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-cream/60 sm:flex-row">
          <p>© 2026 AstroTaş. Tüm hakları saklıdır.</p>
          <p className="flex items-center gap-2">
            Sevgiyle tasarlandı <Icon.Heart className="text-gold" />
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold-light">{title}</h4>
      <ul className="space-y-2.5">
        {items.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-sm text-cream/70 transition hover:text-cream">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
