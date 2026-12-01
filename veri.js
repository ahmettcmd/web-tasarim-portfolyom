// Portfolyo verisi. Görünümü değiştirmek için yalnız bu dosyayı düzenleyin.
// AYAR.adlarGorunsun: false ise firma adı yerine "anonim" etiketi yazılır.
// AYAR.demoBaglantisi: false ise "Canlı demo" düğmesi gizlenir (adres firmanın adını içerir).
// AYAR.onceGorunsun: false ise eski site görüntüsü gösterilmez, yalnız yeni tasarım görünür.
// Satır bazında: gizle: true -> listede hiç görünmez.
window.AYAR = {
  adlarGorunsun: true,
  demoBaglantisi: true,
  onceGorunsun: true,
  demoAdresi: 'https://demo.vadiajans.com/',
};

window.KATEGORILER = [
  { id: 'tekstil', ad: 'Tekstil' },
  { id: 'endustri', ad: 'Sanayi ve üretim' },
  { id: 'insaat', ad: 'İnşaat ve mimarlık' },
  { id: 'yeme', ad: 'Yeme içme ve turizm' },
  { id: 'hizmet', ad: 'Hizmet' },
];

window.CALISMALAR = [
  { slug: 'beysos', ad: 'Beysos Döner', anonim: 'Restoran zinciri', sektor: 'Restoran', sehir: 'Bursa', kat: 'yeme' },
  { slug: 'alacamgrup', ad: 'Alaçam Grup', anonim: 'Sigorta acentesi', sektor: 'Sigorta', sehir: 'Bursa', kat: 'hizmet' },
  { slug: 'lumineras', ad: 'Lumineras', anonim: 'Aydınlatma üreticisi', sektor: 'Aydınlatma', sehir: 'Bursa', kat: 'endustri' },
  { slug: 'izmakpar', ad: 'İzmakpar', anonim: 'Makine ve kalıp üreticisi', sektor: 'Makine ve kalıp', sehir: 'Bursa', kat: 'endustri' },
  { slug: 'ornekyemek', ad: 'Örnek Yemek', anonim: 'Toplu yemek firması', sektor: 'Toplu yemek', sehir: 'Bursa', kat: 'yeme' },
  { slug: 'bzt', ad: 'BZT Organizasyon', anonim: 'Organizasyon firması', sektor: 'Organizasyon ve matbaa', sehir: 'Bursa', kat: 'hizmet' },
  { slug: 'bhs', ad: 'BHS Tekstil', anonim: 'Tekstil üreticisi', sektor: 'Tekstil', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'riverwater', ad: 'River Water', anonim: 'Su arıtma firması', sektor: 'Su arıtma', sehir: 'Bursa', kat: 'endustri' },
  { slug: 'ziyaoglu', ad: 'Ziyaoğlu Grup', anonim: 'Tekstil grubu', sektor: 'Tekstil', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'demas', ad: 'Demas', anonim: 'Tekstil makineleri üreticisi', sektor: 'Tekstil makineleri', sehir: 'Bursa', kat: 'endustri' },
  { slug: 'nurpettr', ad: 'Nurpet Ambalaj', anonim: 'Ambalaj üreticisi', sektor: 'PET ambalaj', sehir: 'Manisa / İstanbul', kat: 'endustri' },
  { slug: 'kosaotel', ad: 'Kosa Otel', anonim: 'Butik otel', sektor: 'Otel', sehir: 'Çeşme / İzmir', kat: 'yeme' },
  { slug: 'artidetay', ad: 'Artı Detay Mimarlık', anonim: 'Mimarlık ofisi', sektor: 'Mimarlık', sehir: 'Bursa', kat: 'insaat' },
  { slug: 'arma', ad: 'Arma İskele', anonim: 'İskele sistemleri üreticisi', sektor: 'İskele ve kalıp', sehir: 'Bursa', kat: 'endustri' },
  { slug: 'nurpet', ad: 'Nurpet', anonim: 'Akaryakıt istasyonu', sektor: 'Akaryakıt', sehir: 'Bursa', kat: 'hizmet' },
  { slug: 'izomet', ad: 'İzomet', anonim: 'Yalıtım firması', sektor: 'Yalıtım', sehir: 'Bursa', kat: 'insaat' },
  { slug: 'byl', ad: 'BYL Tekstil', anonim: 'Döşemelik kumaş üreticisi', sektor: 'Döşemelik kumaş', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'teksium', ad: 'Teksium Tekstil', anonim: 'Jakarlı kumaş üreticisi', sektor: 'Döşemelik kumaş', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'bisem', ad: 'Bisem Paradise Tekstil', anonim: 'Tekstil üreticisi', sektor: 'Tekstil', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'bolt', ad: 'Bolt', anonim: 'Bağlantı elemanları üreticisi', sektor: 'Bağlantı elemanları', sehir: 'Bursa', kat: 'endustri' },
  { slug: 'haneconstruction', ad: 'Hane Construction', anonim: 'İnşaat firması', sektor: 'İnşaat', sehir: 'Bursa', kat: 'insaat' },
  { slug: 'efaiplik', ad: 'EFA İplik', anonim: 'İplik üreticisi', sektor: 'İplik', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'luebaby', ad: 'Lue Baby', anonim: 'Bebek giyimi markası', sektor: 'Bebek giyimi', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'altinpsikoteknik', ad: 'Altın Psikoteknik', anonim: 'Psikoteknik merkezi', sektor: 'Psikoteknik değerlendirme', sehir: 'Bursa', kat: 'hizmet' },
  { slug: 'baylan', ad: 'Baylan İnşaat', anonim: 'Konut geliştirici', sektor: 'Konut projeleri', sehir: 'Bursa', kat: 'insaat' },
  { slug: 'naturelkonsept', ad: 'Naturel Konsept', anonim: 'Gömleklik kumaş firması', sektor: 'Gömleklik kumaş', sehir: 'Bursa', kat: 'tekstil' },
  { slug: 'bursasevinc', ad: 'Bursa Sevinç', anonim: 'SRC ve psikoteknik merkezi', sektor: 'SRC ve psikoteknik', sehir: 'Bursa', kat: 'hizmet' },
  // Avukatlık reklam yasağı nedeniyle varsayılan olarak gizli.
  { slug: 'bilginlaw', ad: 'Bilgin Hukuk', anonim: 'Hukuk bürosu', sektor: 'Hukuk', sehir: 'Bursa', kat: 'hizmet', gizle: true },
];

// Üst sahnede maskottan bu sırayla çıkan firmalar
window.SAHNE = ['beysos', 'alacamgrup', 'lumineras', 'izmakpar', 'ornekyemek', 'bzt', 'bhs', 'riverwater', 'ziyaoglu', 'demas'];
