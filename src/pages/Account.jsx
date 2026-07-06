import { Navigate, Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import Starfield from '../components/Starfield.jsx'
import { Icon } from '../components/icons.jsx'
import { formatTL } from '../data/products.js'

const myOrders = [
  { id: 'AT-1042', date: '2026-07-02', total: 940, status: 'Hazırlanıyor', items: 'Ametist Bilekliği, Gül Kuvars Kolye' },
  { id: 'AT-1021', date: '2026-06-14', total: 500, status: 'Teslim Edildi', items: 'Sitrin Bilekliği' },
  { id: 'AT-1008', date: '2026-05-28', total: 750, status: 'Teslim Edildi', items: 'Burç Taşı Keşif Seti' },
]

const statusColor = {
  'Teslim Edildi': 'bg-green-100 text-green-700',
  'Hazırlanıyor': 'bg-amber-100 text-amber-700',
  'Kargoda': 'bg-blue-100 text-blue-700',
}

export default function Account() {
  const { user, logout } = useStore()
  if (!user) return <Navigate to="/giris" replace />

  return (
    <div>
      <section className="relative overflow-hidden bg-aurora">
        <Starfield />
        <div className="container-page relative flex flex-col items-center gap-4 py-14 text-center sm:flex-row sm:text-left">
          <span className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-lavender-400 to-gold-light text-2xl font-semibold text-white shadow-soft">
            {user.avatar}
          </span>
          <div className="flex-1">
            <h1 className="font-serif text-3xl font-semibold text-ink">Merhaba, {user.name} 🌙</h1>
            <p className="mt-1 text-ink-soft">{user.email} · Üyelik: {user.joined}</p>
          </div>
          <button onClick={logout} className="btn-ghost">Çıkış Yap</button>
        </div>
      </section>

      <div className="container-page py-12">
        {/* Stats */}
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Icon.Box, label: 'Toplam Sipariş', value: myOrders.length },
            { icon: Icon.Heart, label: 'Favori Taş', value: 'Ametist' },
            { icon: Icon.Star, label: 'Üyelik Seviyesi', value: 'Yıldız ✨' },
          ].map((s) => (
            <div key={s.label} className="card flex items-center gap-4 p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lavender-100 text-lavender-600"><s.icon /></span>
              <div>
                <p className="text-sm text-ink-muted">{s.label}</p>
                <p className="font-serif text-xl font-semibold text-ink">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Orders */}
        <div className="card p-6">
          <h2 className="mb-5 font-serif text-2xl font-semibold text-ink">Siparişlerim</h2>
          <div className="space-y-3">
            {myOrders.map((o) => (
              <div key={o.id} className="flex flex-col gap-3 rounded-2xl border border-lavender-100 bg-white/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium text-ink">{o.id}</p>
                  <p className="text-sm text-ink-muted">{o.items}</p>
                  <p className="text-xs text-ink-muted">{o.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColor[o.status] || 'bg-lavender-100 text-lavender-700'}`}>{o.status}</span>
                  <span className="font-serif text-lg font-semibold text-ink">{formatTL(o.total)}</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/magaza" className="btn-primary mt-6">Yeniden alışveriş yap</Link>
        </div>

        {user.role === 'admin' && (
          <div className="mt-8 flex items-center justify-between rounded-3xl bg-ink p-6 text-cream">
            <div>
              <p className="font-serif text-xl">Yönetici hesabı</p>
              <p className="text-sm text-cream/70">Ürünleri, siparişleri ve içerikleri yönet.</p>
            </div>
            <Link to="/admin" className="btn-gold">Admin Panele Git</Link>
          </div>
        )}
      </div>
    </div>
  )
}
