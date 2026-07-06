import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext.jsx'
import { Icon } from '../components/icons.jsx'
import { formatTL } from '../data/products.js'

export default function Cart() {
  const { cartDetailed, cartTotal, updateQty, removeFromCart, cartCount } = useStore()
  const shipping = cartTotal > 750 || cartTotal === 0 ? 0 : 49

  if (cartCount === 0) {
    return (
      <div className="container-page grid place-items-center py-28 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-lavender-100 text-lavender-500">
          <Icon.Cart width={32} height={32} />
        </span>
        <h1 className="mt-6 font-serif text-3xl font-semibold text-ink">Sepetin boş</h1>
        <p className="mt-2 text-ink-soft">Enerjini dengeleyecek taşları keşfetmeye ne dersin?</p>
        <Link to="/magaza" className="btn-primary mt-8">Alışverişe Başla <Icon.Arrow /></Link>
      </div>
    )
  }

  return (
    <div className="container-page py-12">
      <h1 className="mb-8 font-serif text-4xl font-semibold text-ink">Sepetim</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cartDetailed.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-3xl border border-lavender-100 bg-white p-4">
              <Link to={`/urun/${item.slug}`} className="shrink-0">
                <img src={item.images[0]} alt={item.name} className="h-28 w-28 rounded-2xl object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="badge">{item.chakra}</span>
                    <Link to={`/urun/${item.slug}`}>
                      <h3 className="mt-1 font-serif text-lg font-medium text-ink hover:text-lavender-700">{item.name}</h3>
                    </Link>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="grid h-9 w-9 place-items-center rounded-full text-ink-muted transition hover:bg-red-50 hover:text-red-500">
                    <Icon.Trash />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-lavender-200 bg-white">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="grid h-9 w-9 place-items-center text-lg text-ink-soft">−</button>
                    <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="grid h-9 w-9 place-items-center text-lg text-ink-soft">+</button>
                  </div>
                  <span className="font-serif text-xl font-semibold text-ink">{formatTL(item.price * item.qty)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24 p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink">Özet</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-ink-soft">
                <span>Ara Toplam</span><span>{formatTL(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Kargo</span>
                <span>{shipping === 0 ? <span className="font-medium text-green-600">Ücretsiz</span> : formatTL(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="rounded-xl bg-gold/10 px-3 py-2 text-xs text-gold-dark">
                  {formatTL(750 - cartTotal)} daha ekle, kargo ücretsiz olsun ✨
                </p>
              )}
              <div className="border-t border-lavender-100 pt-3">
                <div className="flex justify-between text-lg font-semibold text-ink">
                  <span>Toplam</span><span>{formatTL(cartTotal + shipping)}</span>
                </div>
              </div>
            </div>
            <Link to="/odeme" className="btn-primary mt-6 w-full">
              Ödemeye Geç <Icon.Arrow />
            </Link>
            <Link to="/magaza" className="mt-3 block text-center text-sm text-lavender-600 hover:underline">
              Alışverişe devam et
            </Link>
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-ink-muted">
              <Icon.Shield width={16} height={16} /> Güvenli sanal POS ile ödeme
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
