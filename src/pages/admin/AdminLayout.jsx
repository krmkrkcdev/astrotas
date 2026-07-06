import { useState } from 'react'
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { useStore } from '../../context/StoreContext.jsx'
import { Icon } from '../../components/icons.jsx'

const nav = [
  { to: '/admin', label: 'Genel Bakış', icon: Icon.Grid, end: true },
  { to: '/admin/urunler', label: 'Ürünler', icon: Icon.Box },
  { to: '/admin/siparisler', label: 'Siparişler', icon: Icon.Truck },
  { to: '/admin/blog', label: 'Blog', icon: Icon.Pen },
  { to: '/admin/yorumlar', label: 'Yorumlar', icon: Icon.Chat },
  { to: '/admin/kullanicilar', label: 'Kullanıcılar', icon: Icon.User },
]

export default function AdminLayout() {
  const { user, logout } = useStore()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const doLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="flex min-h-screen bg-cream-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-ink text-cream transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[72px] items-center gap-2.5 border-b border-white/10 px-6">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-lavender-400 to-gold-light text-white">
            <Icon.Moon width={18} height={18} />
          </span>
          <div>
            <p className="font-serif text-lg font-semibold">AstroTaş</p>
            <p className="text-[10px] uppercase tracking-widest text-gold-light">yönetim</p>
          </div>
        </div>
        <nav className="space-y-1 p-4">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition ${
                  isActive ? 'bg-lavender-600 text-white' : 'text-cream/70 hover:bg-white/5 hover:text-cream'
                }`
              }
            >
              <n.icon width={18} height={18} /> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute inset-x-0 bottom-0 border-t border-white/10 p-4">
          <Link to="/" className="mb-2 flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-cream/70 hover:bg-white/5">
            <Icon.Arrow className="rotate-180" width={16} height={16} /> Siteye dön
          </Link>
          <button onClick={doLogout} className="flex w-full items-center gap-2 rounded-xl px-4 py-2 text-sm text-red-300 hover:bg-red-500/10">
            Çıkış Yap
          </button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-lavender-100 bg-white/80 px-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-lavender-100 lg:hidden">
              <Icon.Menu />
            </button>
            <p className="text-sm text-ink-muted">Hoş geldin, <span className="font-medium text-ink">{user?.name}</span></p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-lavender-100 px-3 py-1 text-xs font-medium text-lavender-700 sm:inline">Yönetici</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-lavender-400 to-gold-light text-sm font-semibold text-white">
              {user?.avatar}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
