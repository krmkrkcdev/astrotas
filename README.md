# 🌙 AstroTaş — Doğal Taşlar & Astroloji E-Ticaret

Bir astroloğun doğal taşlarını satabileceği, blog yazabileceği, eğitim
videoları paylaşabileceği; üyelik, sepet, sanal POS ödeme ve admin paneli
içeren modern e-ticaret arayüzü.

> **Bu aşama = Frontend demo.** Backend ve veritabanı sonraki aşamada gelecek.
> Yol haritası için [`PLAN.md`](./PLAN.md) dosyasına bak.

## ✨ Özellikler
- Açık, ferah ve astrolojik temalı modern tasarım (lavanta + krem + altın)
- Ana sayfa, mağaza (filtre/arama/sıralama), ürün detay, sepet, sanal POS ödeme
- Blog listesi + yazı detayı + yorumlar
- Eğitim videoları (YouTube) + video yorumları
- Üyelik: kayıt / giriş (demo)
- Burç taşı bulucu (12 burç)
- **Admin paneli:** dashboard, ürün/sipariş/blog/kullanıcı/yorum yönetimi

## 🔑 Demo Hesaplar
| Rol | E-posta | Şifre |
|-----|---------|-------|
| Admin | `admin@astrotas.com` | `admin123` |
| Üye | `uye@astrotas.com` | `uye123` |

> Giriş ekranındaki "Demo hesapları" butonlarıyla tek tıkla doldurulur.

## 🚀 Docker ile Çalıştırma (müşteri sunumu)
```bash
docker compose up --build
```
Tarayıcıda aç: **http://localhost:8083**

> Nginx Proxy Manager arkasında yayınlanır: subdomain → `http://SUNUCU_IP:8083`

Durdurmak için: `docker compose down`

## 💻 Geliştirme Modu
```bash
npm install
npm run dev
```
→ http://localhost:5173

## 🧱 Teknoloji
React 18 · Vite 5 · React Router 6 · Tailwind CSS 3 · Docker + nginx

## 📁 Yapı
`src/pages` sayfalar · `src/pages/admin` admin paneli ·
`src/components` bileşenler · `src/data` mock veri ·
`src/context` sepet & oturum durumu

## 📝 Notlar
- Ürün/blog görselleri LoremFlickr'dan anahtar kelimeyle gelir; gerçek ürün
  fotoğraflarıyla kolayca değiştirilebilir (`src/data/products.js`).
- Videolar örnek YouTube ID'leridir; astroloğun kendi videolarıyla değiştir
  (`src/data/videos.js`).
- Auth ve sepet şu an tarayıcıda (localStorage) simüle edilir.
