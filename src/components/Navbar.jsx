import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { Icon } from './icons.jsx'

const links = [
  { to: '/', label: 'Ana Sayfa', end: true },
  { to: '/magaza', label: 'Mağaza' },
  { to: '/blog', label: 'Blog' },
  { to: '/videolar', label: 'Videolar' },
]

export default function Navbar() {
  const { cartCount, user, isAdmin, logout } = useStore()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setMenu(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-lavender-100/70 bg-cream-50/80 backdrop-blur-lg">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-lavender-400 to-gold-light text-white shadow-soft">
            <Icon.Moon width={20} height={20} />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-ink">AstroTaş</span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-lavender-500">
              doğal taşlar
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `link-underline text-sm font-medium transition ${
                  isActive ? 'text-lavender-700' : 'text-ink-soft hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAdmin && (
            <Link to="/admin" className="hidden rounded-full bg-ink px-4 py-2 text-xs font-medium text-cream sm:inline-flex">
              Admin Panel
            </Link>
          )}

          <Link
            to="/sepet"
            className="relative grid h-11 w-11 place-items-center rounded-full text-ink-soft transition hover:bg-lavender-100 hover:text-ink"
            aria-label="Sepet"
          >
            <Icon.Cart />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-ink">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative hidden sm:block">
              <button
                onClick={() => setMenu((m) => !m)}
                className="flex items-center gap-2 rounded-full border border-lavender-200 bg-white/70 py-1.5 pl-1.5 pr-3 transition hover:border-lavender-400"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-lavender-500 text-xs font-semibold text-white">
                  {user.avatar}
                </span>
                <span className="text-sm font-medium text-ink">{user.name.split(' ')[0]}</span>
              </button>
              {menu && (
                <div
                  className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-lavender-100 bg-white shadow-soft"
                  onMouseLeave={() => setMenu(false)}
                >
                  <Link to="/hesabim" className="block px-4 py-3 text-sm text-ink-soft hover:bg-lavender-50" onClick={() => setMenu(false)}>
                    Hesabım
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="block px-4 py-3 text-sm text-ink-soft hover:bg-lavender-50" onClick={() => setMenu(false)}>
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="block w-full px-4 py-3 text-left text-sm text-red-500 hover:bg-red-50">
                    Çıkış Yap
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/giris" className="hidden rounded-full border border-lavender-200 bg-white/70 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-lavender-400 sm:inline-flex">
              Giriş
            </Link>
          )}

          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full text-ink-soft hover:bg-lavender-100 lg:hidden"
            aria-label="Menü"
          >
            {open ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-lavender-100 bg-cream-50 lg:hidden">
          <nav className="container-page flex flex-col py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium ${
                    isActive ? 'bg-lavender-100 text-lavender-700' : 'text-ink-soft'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 flex gap-2 px-4">
              {user ? (
                <>
                  <Link to="/hesabim" onClick={() => setOpen(false)} className="btn-ghost flex-1">Hesabım</Link>
                  <button onClick={() => { handleLogout(); setOpen(false) }} className="btn-primary flex-1">Çıkış</button>
                </>
              ) : (
                <>
                  <Link to="/giris" onClick={() => setOpen(false)} className="btn-ghost flex-1">Giriş</Link>
                  <Link to="/kayit" onClick={() => setOpen(false)} className="btn-primary flex-1">Kayıt Ol</Link>
                </>
              )}
            </div>
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)} className="mx-4 mt-2 rounded-xl bg-ink px-4 py-3 text-center text-sm font-medium text-cream">
                Admin Panel
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
