import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import Starfield from '../components/Starfield.jsx'
import { Icon } from '../components/icons.jsx'

export default function Login() {
  const { login } = useStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const res = login(email, password)
    if (res.ok) {
      navigate(res.user.role === 'admin' ? '/admin' : '/hesabim')
    } else {
      setError(res.error)
    }
  }

  const quick = (em, pw) => {
    setEmail(em)
    setPassword(pw)
  }

  return (
    <div className="relative overflow-hidden bg-aurora">
      <Starfield />
      <div className="container-page relative grid min-h-[80vh] place-items-center py-16">
        <div className="w-full max-w-md">
          <div className="card p-8">
            <div className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-lavender-400 to-gold-light text-white shadow-soft">
                <Icon.Moon />
              </span>
              <h1 className="mt-5 font-serif text-3xl font-semibold text-ink">Tekrar hoş geldin</h1>
              <p className="mt-2 text-sm text-ink-soft">Hesabına giriş yap, yolculuğuna devam et.</p>
            </div>

            {error && (
              <div className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
            )}

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="label">E-posta</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="ornek@eposta.com" />
              </div>
              <div>
                <label className="label">Şifre</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" />
              </div>
              <button className="btn-primary w-full">Giriş Yap</button>
            </form>

            {/* Demo hesap kısayolları */}
            <div className="mt-6 rounded-2xl border border-dashed border-lavender-200 p-4">
              <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-ink-muted">Demo hesapları</p>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => quick('admin@astrotas.com', 'admin123')} className="rounded-xl bg-lavender-50 px-3 py-2 text-xs text-ink-soft transition hover:bg-lavender-100">
                  👑 Admin<br /><span className="text-[10px] text-ink-muted">admin@astrotas.com</span>
                </button>
                <button onClick={() => quick('uye@astrotas.com', 'uye123')} className="rounded-xl bg-lavender-50 px-3 py-2 text-xs text-ink-soft transition hover:bg-lavender-100">
                  ✨ Üye<br /><span className="text-[10px] text-ink-muted">uye@astrotas.com</span>
                </button>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-ink-soft">
              Hesabın yok mu?{' '}
              <Link to="/kayit" className="font-medium text-lavender-600 hover:underline">Kayıt ol</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
