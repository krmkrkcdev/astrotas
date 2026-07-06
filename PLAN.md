# AstroTaş — Proje Planı & Yol Haritası

> Bir astroloğun doğal taşlarını sattığı, blog yazdığı, eğitim videoları
> paylaştığı; üyelik, sepet, sanal POS ödeme ve admin paneli olan e-ticaret
> platformu. Tema: **açık, ferah, aydınlık, modern ve astrolojik**.

Bu dosya oturumlar arası hafızadır. Her oturumda önce bunu oku, sonra
"Durum" bölümünü güncelle.

---

## 1. Vizyon & Kapsam

| Alan | Açıklama |
|------|----------|
| E-ticaret | Doğal taşlar, bileklikler, kolyeler; kategori/burç filtresi, ürün detayı |
| Sepet | localStorage tabanlı sepet, adet güncelleme |
| Sanal POS | Kredi kartı ödeme formu (şu an mock — ileride gerçek POS entegrasyonu) |
| Üyelik | Kayıt / giriş (mock auth, ileride JWT + backend) |
| Blog | Yazı listesi, yazı detayı, yorumlar |
| Videolar | YouTube eğitim videoları, video yorumları |
| Admin Panel | Ürün / sipariş / blog / kullanıcı / yorum yönetimi (mock CRUD) |
| Tema | Açık lavanta + krem + altın vurgular, göksel motifler |

---

## 2. Teknoloji Seçimleri

**Frontend (bu aşama):**
- React 18 + Vite 5
- React Router 6
- Tailwind CSS 3.4
- Context API (auth + sepet durumu, localStorage kalıcılığı)
- Google Fonts: Playfair Display (başlık), Inter (metin)
- Görseller: LoremFlickr (anahtar-kelime bazlı gerçek foto) + Unsplash
- Videolar: YouTube embed

**Servis / Dağıtım:**
- Docker multi-stage build (node ile derle → nginx ile sun)
- docker-compose ile tek komut ayağa kaldırma
- Port: 8080 (host) → 80 (nginx)

**Backend (sonraki aşama — henüz YOK):**
- Öneri: Node.js + Express veya NestJS + PostgreSQL + Prisma
- JWT auth, gerçek sanal POS (iyzico / PayTR / Stripe)
- Dosya/görsel yükleme (S3 veya yerel)

---

## 3. Demo Hesaplar (mock)

| Rol | E-posta | Şifre |
|-----|---------|-------|
| Admin | admin@astrotas.com | admin123 |
| Kullanıcı | uye@astrotas.com | uye123 |

> Not: Auth şu an tamamen frontend'de simüle edilir (localStorage).

---

## 4. Sayfa / Route Haritası

```
/                 Ana sayfa (hero, öne çıkanlar, burç taşı bulucu, blog, video)
/magaza           Ürün listesi + filtreler
/urun/:id         Ürün detay
/blog             Blog listesi
/blog/:slug       Blog yazısı + yorumlar
/videolar         Eğitim videoları + yorumlar
/sepet            Sepet
/odeme            Sanal POS ödeme formu (mock)
/giris            Giriş
/kayit            Kayıt
/hesabim          Üyelik / hesap
/admin            Admin dashboard
/admin/urunler    Ürün yönetimi
/admin/siparisler Sipariş yönetimi
/admin/blog       Blog yönetimi
/admin/kullanicilar Kullanıcı yönetimi
/admin/yorumlar   Yorum moderasyonu
```

---

## 5. Dosya Yapısı

```
astrotas/
  Dockerfile, docker-compose.yml, nginx.conf, .dockerignore
  package.json, vite.config.js, tailwind.config.js, postcss.config.js
  index.html
  src/
    main.jsx, App.jsx, index.css
    data/        products.js, blog.js, videos.js, users.js
    context/     StoreContext.jsx
    components/   Navbar, Footer, ProductCard, Starfield, ...
    pages/        Home, Shop, ProductDetail, Blog, BlogPost, Videos,
                  Cart, Checkout, Login, Register, Account
    pages/admin/  AdminLayout, Dashboard, AdminProducts, AdminOrders,
                  AdminBlog, AdminUsers, AdminComments
```

---

## 6. Çalıştırma

**Docker (müşteriye göstermek için):**
```bash
docker compose up --build
# → http://localhost:8080
```

**Geliştirme:**
```bash
npm install
npm run dev      # → http://localhost:5173
```

---

## 7. Durum (Session Log)

### Oturum 1 — 2026-07-06
- [x] Proje planı (bu dosya)
- [x] Vite + React + Tailwind iskeleti
- [x] Tema / tasarım sistemi (renkler, fontlar, göksel motifler)
- [x] Mock veri (ürünler, blog, videolar, kullanıcılar)
- [x] Tüm frontend sayfaları + admin panel
- [x] Docker + nginx ile ayağa kaldırma
- **Sıradaki:** Müşteri geri bildirimi → içerik/görsel ince ayar

---

## 8. Yapılacaklar (Backend Aşaması — sonraki oturumlar)
- [ ] Backend API (Express/Nest) + PostgreSQL + Prisma şeması
- [ ] Gerçek JWT auth, rol bazlı yetki
- [ ] Gerçek sanal POS entegrasyonu (iyzico/PayTR)
- [ ] Admin panelinden görsel/ürün yükleme
- [ ] Blog & yorumların DB'ye bağlanması
- [ ] Sipariş / stok yönetimi
- [ ] E-posta bildirimleri, KVKK/çerez onayı
- [ ] SEO, meta etiketleri, sitemap
- [ ] Gerçek ürün fotoğrafları ile görsel değişimi
