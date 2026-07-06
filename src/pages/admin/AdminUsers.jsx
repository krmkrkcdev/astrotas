import { useState } from 'react'
import { demoMembers } from '../../data/users.js'

export default function AdminUsers() {
  const [members, setMembers] = useState(demoMembers)

  const toggle = (id) =>
    setMembers(members.map((m) => (m.id === id ? { ...m, status: m.status === 'aktif' ? 'pasif' : 'aktif' } : m)))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">Kullanıcılar</h1>
        <p className="text-ink-muted">{members.length} kayıtlı üye</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-lavender-100 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-lavender-100 bg-lavender-50/50 text-xs uppercase tracking-wider text-ink-muted">
                <th className="p-4 font-medium">Üye</th>
                <th className="p-4 font-medium">E-posta</th>
                <th className="p-4 font-medium">Katılım</th>
                <th className="p-4 font-medium">Sipariş</th>
                <th className="p-4 font-medium">Durum</th>
                <th className="p-4 text-right font-medium">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id} className="border-b border-lavender-50 last:border-0 hover:bg-lavender-50/30">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-lavender-400 to-gold-light text-xs font-semibold text-white">
                        {m.name.split(' ').map((w) => w[0]).join('')}
                      </span>
                      <span className="font-medium text-ink">{m.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-ink-soft">{m.email}</td>
                  <td className="p-4 text-ink-muted">{m.joined}</td>
                  <td className="p-4 text-ink-soft">{m.orders}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${m.status === 'aktif' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => toggle(m.id)} className="rounded-full border border-lavender-200 px-3 py-1.5 text-xs font-medium text-ink-soft transition hover:border-lavender-400 hover:text-ink">
                      {m.status === 'aktif' ? 'Pasifleştir' : 'Aktifleştir'}
                    </button>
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
