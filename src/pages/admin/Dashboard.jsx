import { Icon } from '../../components/icons.jsx'
import { products, formatTL } from '../../data/products.js'
import { demoOrders } from '../../data/users.js'

const stats = [
  { label: 'Bu Ay Ciro', value: formatTL(48250), delta: '+12%', icon: Icon.Sparkle, tone: 'lavender' },
  { label: 'Siparişler', value: '142', delta: '+8%', icon: Icon.Truck, tone: 'gold' },
  { label: 'Ürünler', value: String(products.length), delta: '+2', icon: Icon.Box, tone: 'lavender' },
  { label: 'Üyeler', value: '2.4k', delta: '+120', icon: Icon.User, tone: 'gold' },
]

// Basit bar-chart verisi (son 7 gün)
const chart = [42, 58, 35, 70, 64, 88, 76]
const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

const statusColor = {
  'Teslim Edildi': 'bg-green-100 text-green-700',
  'Hazırlanıyor': 'bg-amber-100 text-amber-700',
  'Kargoda': 'bg-blue-100 text-blue-700',
  'İptal': 'bg-red-100 text-red-600',
}

export default function Dashboard() {
  const top = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">Genel Bakış</h1>
        <p className="text-ink-muted">Mağazanın nabzını buradan tut.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-lavender-100 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl ${s.tone === 'gold' ? 'bg-gold/15 text-gold-dark' : 'bg-lavender-100 text-lavender-600'}`}>
                <s.icon />
              </span>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">{s.delta}</span>
            </div>
            <p className="mt-4 font-serif text-2xl font-semibold text-ink">{s.value}</p>
            <p className="text-sm text-ink-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart */}
        <div className="rounded-3xl border border-lavender-100 bg-white p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-ink">Haftalık Satış</h2>
            <span className="badge">Son 7 gün</span>
          </div>
          <div className="flex h-52 items-end justify-between gap-3">
            {chart.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full items-end justify-center" style={{ height: '160px' }}>
                  <div
                    className="w-full max-w-[42px] rounded-t-xl bg-gradient-to-t from-lavender-400 to-gold-light transition-all hover:from-lavender-500"
                    style={{ height: `${v}%` }}
                  />
                </div>
                <span className="text-xs text-ink-muted">{days[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="rounded-3xl border border-lavender-100 bg-white p-6">
          <h2 className="mb-5 font-serif text-xl font-semibold text-ink">En Çok Satanlar</h2>
          <div className="space-y-4">
            {top.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="font-serif text-lg font-semibold text-lavender-300">{i + 1}</span>
                <img src={p.images[0]} alt="" className="h-11 w-11 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{p.name}</p>
                  <p className="text-xs text-ink-muted">{p.reviews} satış</p>
                </div>
                <span className="text-sm font-semibold text-ink">{formatTL(p.price)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <div className="rounded-3xl border border-lavender-100 bg-white p-6">
        <h2 className="mb-5 font-serif text-xl font-semibold text-ink">Son Siparişler</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-lavender-100 text-xs uppercase tracking-wider text-ink-muted">
                <th className="pb-3 font-medium">Sipariş</th>
                <th className="pb-3 font-medium">Müşteri</th>
                <th className="pb-3 font-medium">Tarih</th>
                <th className="pb-3 font-medium">Tutar</th>
                <th className="pb-3 font-medium">Durum</th>
              </tr>
            </thead>
            <tbody>
              {demoOrders.map((o) => (
                <tr key={o.id} className="border-b border-lavender-50 last:border-0">
                  <td className="py-3 font-medium text-ink">{o.id}</td>
                  <td className="py-3 text-ink-soft">{o.customer}</td>
                  <td className="py-3 text-ink-muted">{o.date}</td>
                  <td className="py-3 font-medium text-ink">{formatTL(o.total)}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColor[o.status]}`}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
