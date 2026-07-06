const img = (keywords, lock, w = 1200, h = 800) =>
  `https://loremflickr.com/${w}/${h}/${keywords}?lock=${lock}`

export const posts = [
  {
    id: 1,
    slug: 'burcuna-gore-dogal-tas-rehberi',
    title: 'Burcuna Göre Doğal Taş Rehberi',
    excerpt:
      'Her burcun kendine özgü bir enerjisi vardır. Doğru taşla bu enerjiyi nasıl dengeleyebileceğinizi keşfedin.',
    cover: img('crystals,astrology,zodiac', 201),
    category: 'Rehber',
    author: 'Selin Yıldız',
    date: '2026-06-28',
    readTime: 7,
    tags: ['burçlar', 'doğal taş', 'rehber'],
    content: [
      'Astrolojide her burç, belirli bir element ve gezegenle ilişkilidir. Bu ilişki, o burcun enerjisini destekleyen taşları da belirler. Doğru taşı seçmek, hem enerjinizi dengelemenize hem de niyetlerinizi güçlendirmenize yardımcı olur.',
      'Ateş burçları (Koç, Aslan, Yay) için sitrin, kaplan gözü ve karnelian gibi canlandırıcı taşlar önerilir. Bu taşlar tutkuyu ve özgüveni destekler.',
      'Toprak burçları (Boğa, Başak, Oğlak) yeşim, hematit ve akik gibi topraklayıcı taşlarla uyum sağlar. İstikrar ve bolluk enerjisini güçlendirirler.',
      'Hava burçları (İkizler, Terazi, Kova) lapis lazuli, akuamarin ve ametist ile iletişim ve zihinsel berraklık kazanır.',
      'Su burçları (Yengeç, Akrep, Balık) ay taşı, gül kuvars ve ametist gibi sezgiyi besleyen taşlarla duygusal dengeye ulaşır.',
      'Taşınızı seçerken önce niyetinizi belirleyin: Koruma mı, bolluk mu, sevgi mi arıyorsunuz? Ardından burcunuzun elementine uygun taşlar arasından size en çok hitap edeni seçin.',
    ],
  },
  {
    id: 2,
    slug: 'ametistin-sifa-gucu',
    title: "Ametistin Şifa Gücü: Huzurun Mor Taşı",
    excerpt:
      'Ametist neden yüzyıllardır en sevilen şifa taşı? Zihin, ruh ve bedene etkilerini inceliyoruz.',
    cover: img('amethyst,purple,crystal', 202),
    category: 'Taş Rehberi',
    author: 'Selin Yıldız',
    date: '2026-06-20',
    readTime: 5,
    tags: ['ametist', 'şifa', 'meditasyon'],
    content: [
      'Ametist, mor renginin derinliğiyle en çok tanınan şifa taşlarından biridir. Antik çağlardan beri koruma, arınma ve sezgi taşı olarak kullanılır.',
      'Taç çakrayla ilişkili olan ametist, meditasyon sırasında zihni sakinleştirir ve daha derin bir farkındalık durumuna geçmeyi kolaylaştırır.',
      'Stresli bir günün ardından ametisti avucunuzun içinde tutarak birkaç derin nefes alın. Taşın soğuk dokusu ve enerjisi zihninizi yavaşlatmanıza yardımcı olacaktır.',
      'Uyku kalitesini artırmak için ametisti yatağınızın başucunda bulundurabilirsiniz. Birçok kişi kâbusları azalttığını ve daha huzurlu bir uyku sağladığını belirtir.',
      'Ametistinizi ayda bir kez ay ışığında bırakarak enerjisini temizleyebilirsiniz. Böylece taşınız her zaman en yüksek titreşimde kalır.',
    ],
  },
  {
    id: 3,
    slug: 'yeni-ay-ritueli-tas-kullanimi',
    title: 'Yeni Ay Ritüelinde Taş Kullanımı',
    excerpt:
      'Yeni ay, niyet belirlemenin en güçlü zamanı. Ritüelinize taşları nasıl dahil edeceğinizi anlatıyoruz.',
    cover: img('moon,night,crystals', 203),
    category: 'Ritüel',
    author: 'Selin Yıldız',
    date: '2026-06-12',
    readTime: 6,
    tags: ['yeni ay', 'ritüel', 'niyet'],
    content: [
      'Yeni ay, gökyüzü karanlıkken içsel niyetlerimizi ekmek için ideal bir dönemdir. Bu enerjiyi taşlarla desteklemek ritüelinizi güçlendirir.',
      'Sessiz bir alan hazırlayın, bir mum yakın ve seçtiğiniz taşları önünüze dizin. Sitrin bolluk için, gül kuvars sevgi için, ametist berraklık için idealdir.',
      'Niyetinizi bir kağıda yazın ve taşı bu kağıdın üzerine koyun. Niyetinizin taşa geçtiğini hayal edin.',
      'Ritüel boyunca taşınızı elinizde tutarak niyetinizi yüksek sesle tekrarlayın. Duygu, niyetin en güçlü taşıyıcısıdır.',
      'Sonraki dolunaya kadar taşınızı yanınızda taşıyın; niyetinizin bir hatırlatıcısı olsun.',
    ],
  },
  {
    id: 4,
    slug: 'dogal-tas-nasil-temizlenir',
    title: 'Doğal Taşlar Nasıl Temizlenir ve Şarj Edilir?',
    excerpt:
      'Taşlarınız enerji biriktirir. Onları temizlemenin ve yeniden şarj etmenin en etkili yöntemleri.',
    cover: img('crystals,water,cleansing', 204),
    category: 'Bakım',
    author: 'Selin Yıldız',
    date: '2026-06-03',
    readTime: 4,
    tags: ['bakım', 'temizlik', 'enerji'],
    content: [
      'Doğal taşlar, çevrelerindeki enerjiyi emer. Bu nedenle düzenli temizlik, taşlarınızın etkisini korumak için önemlidir.',
      'Ay ışığı yöntemi en güvenli seçenektir: taşlarınızı dolunay gecesi pencere kenarında bırakın. Tüm taş türleri için uygundur.',
      'Tütsü (adaçayı, palo santo) dumanından geçirmek, taşın enerjisini hızlıca arındırır. Bu yöntem özellikle sık kullanılan taşlar için idealdir.',
      'Su ile temizlik yalnızca sert taşlar için uygundur; selenit ve malakit gibi yumuşak taşları sudan uzak tutun.',
      'Temizledikten sonra taşınıza niyetinizi yeniden yükleyin. Böylece taş, sizinle uyumlu titreşimde çalışmaya devam eder.',
    ],
  },
]

export const getPost = (slug) => posts.find((p) => p.slug === slug)
