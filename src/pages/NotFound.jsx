import { Link } from 'react-router-dom'
import Starfield from '../components/Starfield.jsx'
import { Icon } from '../components/icons.jsx'

export default function NotFound() {
  return (
    <div className="relative overflow-hidden bg-aurora">
      <Starfield />
      <div className="container-page relative grid min-h-[70vh] place-items-center py-16 text-center">
        <div>
          <p className="font-serif text-8xl font-semibold text-lavender-300">404</p>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-ink">Yıldızlar bu sayfayı gizlemiş</h1>
          <p className="mt-2 text-ink-soft">Aradığın sayfa bulunamadı ama keşfedilecek çok şey var.</p>
          <Link to="/" className="btn-primary mt-8">Ana Sayfaya Dön <Icon.Arrow /></Link>
        </div>
      </div>
    </div>
  )
}
