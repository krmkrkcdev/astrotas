import { useState } from 'react'
import { formatTL } from '../../data/products.js'
import { demoOrders } from '../../data/users.js'

const STATUSES = ['Hazırlanıyor', 'Kargoda', 'Teslim Edildi', 'İptal']
const statusColor = {
  'Teslim Edildi': 'bg-green-100 text-green-700',
  'Hazırlanıyor': 'bg-amber-100 text-amber-700',
  'Kargoda': 'bg-blue-100 text-blue-700',
  'İptal': 'bg-red-100 text-red-600',
}

export default function AdminOrders() {
  const [orders, setOrders] = useState(demoOrders)
  const [filter, setFilter] = useState('Tümü')

  const setStatus = (id, status) =>
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)))

  const list = filter === 'Tümü' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">Siparişler</h1>
        <p className="text-ink-muted">Sipariş durumlarını yönet ve takip et.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Tümü', ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === s ? 'bg-lavender-600 text-white' : 'bg-white text-ink-soft hover:bg-lavender-100'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-lavender-100 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-lavender-100 bg-lavender-50/50 text-xs uppercase tracking-wider text-ink-muted">
                <th className="p-4 font-medium">Sipariş No</th>
                <th className="p-4 font-medium">Müşteri</th>
                <th className="p-4 font-medium">Tarih</th>
                <th className="p-4 font-medium">Ürün</th>
                <th className="p-4 font-medium">Tutar</th>
                <th className="p-4 font-medium">Durum</th>
              </tr>
            </thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.id} className="border-b border-lavender-50 last:border-0 hover:bg-lavender-50/30">
                  <td className="p-4 font-medium text-ink">{o.id}</td>
                  <td className="p-4 text-ink-soft">{o.customer}</td>
                  <td className="p-4 text-ink-muted">{o.date}</td>
                  <td className="p-4 text-ink-soft">{o.items} adet</td>
                  <td className="p-4 font-medium text-ink">{formatTL(o.total)}</td>
                  <td className="p-4">
                    <select
                      value={o.status}
                      onChange={(e) => setStatus(o.id, e.target.value)}
                      className={`cursor-pointer rounded-full border-0 px-3 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-lavender-300 ${statusColor[o.status]}`}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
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
