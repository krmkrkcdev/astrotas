import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import Starfield from '../components/Starfield.jsx'
import { Icon } from '../components/icons.jsx'

export default function Register() {
  const { register } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', accept: false })
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!form.accept) return setError('Devam etmek için sözleşmeyi onaylamalısın.')
    const res = register(form)
    if (res.ok) navigate('/hesabim')
  }

  return (
    <div className="relative overflow-hidden bg-aurora">
      <Starfield />
      <div className="container-page relative grid min-h-[80vh] place-items-center py-16">
        <div className="w-full max-w-md">
          <div className="card p-8">
            <div className="text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-lavender-400 to-gold-light text-white shadow-soft">
                <Icon.Sparkle />
              </span>
              <h1 className="mt-5 font-serif text-3xl font-semibold text-ink">Aramıza katıl</h1>
              <p className="mt-2 text-sm text-ink-soft">Üye ol, sana özel taş önerileri ve indirimler seni beklesin.</p>
            </div>

            {error && (
              <div className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
            )}

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="label">Ad Soyad</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="Adınız" />
              </div>
              <div>
                <label className="label">E-posta</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" placeholder="ornek@eposta.com" />
              </div>
              <div>
                <label className="label">Şifre</label>
                <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input" placeholder="En az 6 karakter" minLength={6} />
              </div>
              <label className="flex items-start gap-2 text-sm text-ink-soft">
                <input type="checkbox" checked={form.accept} onChange={(e) => setForm({ ...form, accept: e.target.checked })} className="mt-1 accent-lavender-600" />
                <span>Üyelik sözleşmesini ve KVKK aydınlatma metnini okudum, onaylıyorum.</span>
              </label>
              <button className="btn-primary w-full">Hesap Oluştur</button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-soft">
              Zaten üye misin?{' '}
              <Link to="/giris" className="font-medium text-lavender-600 hover:underline">Giriş yap</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
