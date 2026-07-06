import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { Icon } from '../components/icons.jsx'
import { formatTL } from '../data/products.js'

export default function Checkout() {
  const { cartDetailed, cartTotal, cartCount, clearCart, user } = useStore()
  const navigate = useNavigate()
  const shipping = cartTotal > 750 ? 0 : 49
  const [processing, setProcessing] = useState(false)
  const [done, setDone] = useState(false)
  const [card, setCard] = useState({ number: '', name: '', exp: '', cvv: '' })

  const formatCard = (v) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const formatExp = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  }

  const submit = (e) => {
    e.preventDefault()
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      setDone(true)
      clearCart()
    }, 1800)
  }

  if (cartCount === 0 && !done) {
    return (
      <div className="container-page grid place-items-center py-28 text-center">
        <h1 className="font-serif text-3xl text-ink">Sepetin boş</h1>
        <Link to="/magaza" className="btn-primary mt-6">Mağazaya git</Link>
      </div>
    )
  }

  if (done) {
    return (
      <div className="container-page grid place-items-center py-28 text-center">
        <span className="grid h-24 w-24 place-items-center rounded-full bg-green-100 text-green-600 animate-fade-up">
          <Icon.Check width={44} height={44} />
        </span>
        <h1 className="mt-6 font-serif text-4xl font-semibold text-ink">Siparişin alındı! ✨</h1>
        <p className="mt-3 max-w-md text-ink-soft">
          Teşekkürler{user ? `, ${user.name.split(' ')[0]}` : ''}. Taşların sevgiyle
          hazırlanıp yola çıkacak. Sipariş no: <strong className="text-ink">AT-{Math.floor(1000 + Math.random() * 9000)}</strong>
        </p>
        <div className="mt-8 flex gap-3">
          <Link to="/magaza" className="btn-ghost">Alışverişe devam</Link>
          <Link to="/hesabim" className="btn-primary">Hesabıma git</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-page py-12">
      <h1 className="mb-8 font-serif text-4xl font-semibold text-ink">Ödeme</h1>
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-3">
        {/* Left: forms */}
        <div className="space-y-8 lg:col-span-2">
          {/* Delivery */}
          <section className="card p-6">
            <h2 className="mb-5 flex items-center gap-2 font-serif text-2xl font-semibold text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-lavender-100 text-sm text-lavender-700">1</span>
              Teslimat Bilgileri
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Ad Soyad</label><input required defaultValue={user?.name || ''} className="input" placeholder="Adınız" /></div>
              <div><label className="label">Telefon</label><input required className="input" placeholder="05XX XXX XX XX" /></div>
              <div className="sm:col-span-2"><label className="label">Adres</label><input required className="input" placeholder="Mahalle, sokak, no" /></div>
              <div><label className="label">İl</label><input required className="input" placeholder="İstanbul" /></div>
              <div><label className="label">İlçe</label><input required className="input" placeholder="Kadıköy" /></div>
            </div>
          </section>

          {/* Payment — Virtual POS */}
          <section className="card overflow-hidden">
            <div className="flex items-center justify-between bg-gradient-to-r from-lavender-600 to-lavender-700 px-6 py-4 text-white">
              <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-sm">2</span>
                Sanal POS ile Ödeme
              </h2>
              <span className="flex items-center gap-1 text-xs"><Icon.Shield width={16} height={16} /> 256-bit SSL</span>
            </div>

            <div className="p-6">
              {/* Card preview */}
              <div className="mb-6 flex justify-center">
                <div className="relative aspect-[16/10] w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-ink to-lavender-700 p-5 text-white shadow-soft">
                  <div className="flex justify-between">
                    <div className="h-8 w-11 rounded-md bg-gold-light/80" />
                    <Icon.Moon className="text-gold-light" />
                  </div>
                  <p className="mt-6 font-mono text-lg tracking-widest">
                    {card.number || '•••• •••• •••• ••••'}
                  </p>
                  <div className="mt-4 flex justify-between text-xs">
                    <div>
                      <p className="text-white/50">KART SAHİBİ</p>
                      <p className="uppercase">{card.name || 'AD SOYAD'}</p>
                    </div>
                    <div>
                      <p className="text-white/50">SKT</p>
                      <p>{card.exp || 'AA/YY'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div>
                  <label className="label">Kart Numarası</label>
                  <input required value={card.number} onChange={(e) => setCard({ ...card, number: formatCard(e.target.value) })} className="input font-mono" placeholder="0000 0000 0000 0000" inputMode="numeric" />
                </div>
                <div>
                  <label className="label">Kart Üzerindeki İsim</label>
                  <input required value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className="input" placeholder="AD SOYAD" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Son Kullanma</label>
                    <input required value={card.exp} onChange={(e) => setCard({ ...card, exp: formatExp(e.target.value) })} className="input font-mono" placeholder="AA/YY" inputMode="numeric" />
                  </div>
                  <div>
                    <label className="label">CVV</label>
                    <input required value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })} className="input font-mono" placeholder="123" inputMode="numeric" />
                  </div>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-lavender-50 px-4 py-3 text-xs text-ink-muted">
                Demo ödeme ortamı — gerçek bir tahsilat yapılmaz. Backend aşamasında
                iyzico / PayTR gibi gerçek sanal POS entegre edilecektir.
              </p>
            </div>
          </section>
        </div>

        {/* Right: summary */}
        <div>
          <div className="card sticky top-24 p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink">Sipariş Özeti</h2>
            <div className="mt-5 space-y-3">
              {cartDetailed.map((i) => (
                <div key={i.id} className="flex items-center gap-3">
                  <img src={i.images[0]} alt="" className="h-12 w-12 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink">{i.name}</p>
                    <p className="text-xs text-ink-muted">{i.qty} adet</p>
                  </div>
                  <span className="text-sm font-medium text-ink">{formatTL(i.price * i.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-2 border-t border-lavender-100 pt-4 text-sm">
              <div className="flex justify-between text-ink-soft"><span>Ara Toplam</span><span>{formatTL(cartTotal)}</span></div>
              <div className="flex justify-between text-ink-soft"><span>Kargo</span><span>{shipping === 0 ? 'Ücretsiz' : formatTL(shipping)}</span></div>
              <div className="flex justify-between pt-2 text-lg font-semibold text-ink"><span>Toplam</span><span>{formatTL(cartTotal + shipping)}</span></div>
            </div>
            <button type="submit" disabled={processing} className="btn-primary mt-6 w-full disabled:opacity-70">
              {processing ? (
                <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> İşleniyor...</>
              ) : (
                <>{formatTL(cartTotal + shipping)} Öde</>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-ink-muted">Ödeme bilgilerin güvenle şifrelenir.</p>
          </div>
        </div>
      </form>
    </div>
  )
}
