// Demo kullanıcılar — auth şu an frontend'de simüle edilir.
// Backend aşamasında gerçek kullanıcı tablosu + hash'li şifre gelecek.
export const seedUsers = [
  {
    id: 1,
    name: 'Selin Yıldız',
    email: 'admin@astrotas.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'SY',
    joined: '2025-01-12',
  },
  {
    id: 2,
    name: 'Ayşe Demir',
    email: 'uye@astrotas.com',
    password: 'uye123',
    role: 'user',
    avatar: 'AD',
    joined: '2026-03-04',
  },
]

// Admin panelinde gösterilecek örnek üye listesi
export const demoMembers = [
  { id: 2, name: 'Ayşe Demir', email: 'uye@astrotas.com', role: 'user', joined: '2026-03-04', orders: 3, status: 'aktif' },
  { id: 3, name: 'Mehmet Kaya', email: 'mehmet@ornek.com', role: 'user', joined: '2026-04-18', orders: 1, status: 'aktif' },
  { id: 4, name: 'Zeynep Arslan', email: 'zeynep@ornek.com', role: 'user', joined: '2026-05-02', orders: 5, status: 'aktif' },
  { id: 5, name: 'Can Öztürk', email: 'can@ornek.com', role: 'user', joined: '2026-05-21', orders: 0, status: 'pasif' },
  { id: 6, name: 'Elif Şahin', email: 'elif@ornek.com', role: 'user', joined: '2026-06-09', orders: 2, status: 'aktif' },
]

export const demoOrders = [
  { id: 'AT-1042', customer: 'Ayşe Demir', date: '2026-07-02', total: 940, status: 'Hazırlanıyor', items: 2 },
  { id: 'AT-1041', customer: 'Zeynep Arslan', date: '2026-07-01', total: 560, status: 'Kargoda', items: 1 },
  { id: 'AT-1040', customer: 'Elif Şahin', date: '2026-06-29', total: 1370, status: 'Teslim Edildi', items: 3 },
  { id: 'AT-1039', customer: 'Mehmet Kaya', date: '2026-06-27', total: 480, status: 'Teslim Edildi', items: 1 },
  { id: 'AT-1038', customer: 'Ayşe Demir', date: '2026-06-24', total: 750, status: 'İptal', items: 1 },
]

export const demoComments = [
  { id: 1, author: 'Zeynep Arslan', type: 'blog', target: 'Ametistin Şifa Gücü', text: 'Bu yazı sayesinde ametisti düzenli kullanmaya başladım, gerçekten fark ediyor!', date: '2026-07-03', status: 'onaylı' },
  { id: 2, author: 'Can Öztürk', type: 'video', target: 'Çakralar ve Taşlar', text: 'Çok açıklayıcı bir video olmuş, teşekkürler.', date: '2026-07-02', status: 'bekliyor' },
  { id: 3, author: 'Elif Şahin', type: 'blog', target: 'Yeni Ay Ritüeli', text: 'Ritüeli denedim, çok huzur verici. Devamını bekliyoruz.', date: '2026-06-30', status: 'onaylı' },
  { id: 4, author: 'Misafir', type: 'video', target: 'Dolunay Ritüeli', text: 'Taşlarımı ilk kez şarj ettim, teşekkürler hocam.', date: '2026-06-29', status: 'bekliyor' },
]
