export type PageRoute =
  | 'home'
  | 'corporate'
  | 'mission-vision'
  | 'values'
  | 'services'
  | 'software'
  | 'references'
  | 'reference-detail'
  | 'contact'
  | 'quote';

export interface DropdownSubItem {
  route: 'corporate' | 'mission-vision' | 'values';
  label: string;
  description: string;
}

export const CORPORATE_DROPDOWN_ITEMS: DropdownSubItem[] = [
  {
    route: 'corporate',
    label: 'Kurumsal Profil',
    description: '2005’ten beri mühendislik yaklaşımımız ve çalışma modelimiz',
  },
  {
    route: 'mission-vision',
    label: 'Misyon & Vizyon',
    description: 'Dijital dünyada kalıcı değer ve kalite standartlarımız',
  },
  {
    route: 'values',
    label: 'Değerlerimiz',
    description: 'Müşteri odaklılık, kalite, sürekli gelişim ve şeffaflık',
  },
];

export interface NavItem {
  route: Exclude<PageRoute, 'home' | 'mission-vision' | 'values' | 'reference-detail' | 'quote'>;
  label: string;
  hasDropdown?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {route: 'corporate', label: 'Kurumsal', hasDropdown: true},
  {route: 'services', label: 'Hizmetler'},
  {route: 'software', label: 'Özel Yazılım'},
  {route: 'references', label: 'Referanslar'},
  {route: 'contact', label: 'İletişim'},
];

export interface ServiceItem {
  id: string;
  number: string;
  kicker: string;
  shortTitle: string;
  title: string;
  description: string;
  deliverables: string[];
  targetRoute: PageRoute;
}

export const BIOWEB_SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux',
    number: '01',
    kicker: 'Arayüz Deneyimi',
    shortTitle: 'UI & UX',
    title: 'UI & UX Tasarım',
    description:
      'Kullanıcı yolculuğunu merkeze alan, dönüşüm odaklı, modern ve marka kimliğinizle bütünleşen arayüz tasarımları hazırlıyoruz.',
    deliverables: ['Kullanıcı akış mimarisi', 'İnteraktif prototipleme', 'Tasarım sistemi kurulumu'],
    targetRoute: 'services',
  },
  {
    id: 'web-design',
    number: '02',
    kicker: 'Web Tasarım',
    shortTitle: 'Web Tasarım',
    title: 'Kurumsal Web Tasarım',
    description:
      'Hazır şablonlar yerine markanıza özel, yüksek hızlı, mobil uyumlu ve arama motoru standartlarına tam uygun web siteleri geliştiriyoruz.',
    deliverables: ['Özel kurumsal arayüz', 'Yönetim paneli entegrasyonu', 'Çoklu dil altyapısı'],
    targetRoute: 'services',
  },
  {
    id: 'custom-software',
    number: '03',
    kicker: 'Mühendislik',
    shortTitle: 'Web Yazılım',
    title: 'Web Yazılım & Otomasyon',
    description:
      'Güçlü ve güvenli web yazılımları ile firmanızın iç süreçlerini, bayi portallerini ve ERP entegrasyonlarını dijitalleştiriyoruz.',
    deliverables: ['ERP & API entegrasyonları', 'B2B / Bayi portalleri', 'Rol tabanlı yetkilendirme'],
    targetRoute: 'software',
  },
  {
    id: 'ecommerce',
    number: '04',
    kicker: 'Online Satış',
    shortTitle: 'E-Ticaret',
    title: 'E-Ticaret Sistemleri',
    description:
      'Sanal POS, kargo, pazaryeri ve e-fatura entegrasyonlarına sahip; ölçeklenebilir, güvenli ve hızlı online satış altyapıları kuruyoruz.',
    deliverables: ['Güvenli ödeme altyapısı', 'Stok ve sipariş otomasyonu', 'Hızlı sepet akışı'],
    targetRoute: 'services',
  },
  {
    id: 'seo',
    number: '05',
    kicker: 'Dijital Büyüme',
    shortTitle: 'Dijital Pazarlama & SEO',
    title: 'Dijital Pazarlama & SEO',
    description:
      'Core Web Vitals iyileştirmeleri, teknik SEO mimarisi ve dönüşüm optimizasyonu ile arama motorlarında kalıcı üst sıralar hedefliyoruz.',
    deliverables: ['Teknik SEO & Schema', 'Performans optimizasyonu', 'Hedefli büyüme stratejisi'],
    targetRoute: 'services',
  },
  {
    id: 'mobile',
    number: '06',
    kicker: 'Mobil Platform',
    shortTitle: 'Mobil Uygulama',
    title: 'iOS & Android Mobil Uygulama',
    description:
      'Web yazılımlarınız ve e-ticaret sisteminizle gerçek zamanlı senkronize çalışan, modern arayüzlü mobil uygulamalar üretiyoruz.',
    deliverables: ['Anlık bildirim altyapısı', 'Canlı veri senkronizasyonu', 'Mağaza yayın yönetimi'],
    targetRoute: 'software',
  },
  {
    id: 'hosting',
    number: '07',
    kicker: 'Altyapı & Bakım',
    shortTitle: 'Sunucu & Destek',
    title: 'Bulut Sunucu, Hosting & Bakım',
    description:
      'Projelerinizi yüksek erişilebilirlikli sunucularda barındırıyor; günlük yedekleme, SSL güvenliği ve kesintisiz teknik destek sunuyoruz.',
    deliverables: ['%99.9 erişilebilirlik SLA', 'Otomatik günlük yedekleme', '7/24 aktif izleme'],
    targetRoute: 'contact',
  },
];

export type ReferenceCategory = 'sanayi' | 'dernek' | 'ticaret' | 'eticaret' | 'gida';

export interface ReferenceItem {
  id: string;
  client: string;
  category: ReferenceCategory;
  categoryLabel: string;
  sector: string;
  scope: string;
  year: string;
  domain: string;
  liveUrl: string;
  imageUrl: string;
  summary: string;
  clientOverview: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  deliverables: string[];
  techStack: string[];
}

export const BIOWEB_REFERENCES: ReferenceItem[] = [
  {
    id: 'tuncerler-makina',
    client: 'Tuncerler Makina',
    category: 'sanayi',
    categoryLabel: 'Sanayi',
    sector: 'Endüstriyel Makine & Üretim',
    scope: 'Kurumsal Web Platformu & Teknik Katalog',
    year: '2025',
    domain: 'tuncerlermakina.com.tr',
    liveUrl: 'https://www.tuncerlermakina.com.tr',
    imageUrl: '/src/assets/images/ref_tuncerler_web_1795812348849.jpg',
    summary:
      '1981 yılından bu yana konveyör bant vulkanize presleri, hidropnömatik presler (Hybromax) ve hidrolik güç üniteleri üreten Tuncerler Makina için çok dilli ürün vitrini ve teklif platformu.',
    clientOverview:
      'Tuncerler Makina, ağır sanayi ve konveyör sistemleri alanında Türkiye’nin köklü makine üreticilerinden biridir. Yerel ve uluslararası sanayi tesislerine özel pres makineleri ile hidrolik ekipmanlar geliştirmektedir.',
    challenge:
      'Geniş ürün ailesindeki teknik çizimlerin, basınç/kapasite tablolarının ve makine varyantlarının hem yurt içi hem de ihracat müşterilerine anlaşılır, hızlı ve çok dilli bir arayüzle sunulması gerekiyordu.',
    solution:
      'Mühendislik odağını öne çıkaran koyu endüstriyel estetiğe sahip özel kurumsal web mimarisi tasarlandı. Her makine modeli için teknik doküman indirme, spesifikasyon karşılaştırma ve doğrudan model bazlı teklif isteme modülü geliştirildi.',
    outcomes: ['Çok dilli ihracat kataloğu', 'Teknik döküman & PDF arşivi', 'Model bazlı hızlı teklif akışı'],
    deliverables: [
      'Özel UI/UX Tasarım & Endüstriyel Marka Dili',
      'Çok Dilli (TR/EN) Dinamik Ürün Kataloğu',
      'Teknik Şartname & PDF Döküman Yönetimi',
      'Core Web Vitals & Teknik SEO Optimizasyonu',
    ],
    techStack: ['Özel CMS Mimarisi', 'Responsive UI/UX', 'Çoklu Dil SEO', 'Bulut CDN & SSL'],
  },
  {
    id: 'park-banyo',
    client: 'Park Banyo',
    category: 'eticaret',
    categoryLabel: 'E-Ticaret',
    sector: 'Banyo Armatür & Yapı Market E-Ticaret',
    scope: 'E-Ticaret Altyapısı & Pazaryeri Entegrasyonu',
    year: '2025',
    domain: 'parkbanyo.com',
    liveUrl: 'https://parkbanyo.com',
    imageUrl: '/src/assets/images/ref_parkbanyo_web_1795812966477.jpg',
    summary:
      'Banyo armatürleri, ankastre batarya grupları, duş sistemleri ve ev gereçlerini son kullanıcıya ulaştıran Park Banyo için yüksek dönüşümlü e-ticaret mağazası ve merkezi stok entegrasyonu.',
    clientOverview:
      'İzmir Konak / Halkapınar showroom gücünü online satış kanallarıyla birleştiren Park Banyo; modern, rustik ve ankastre banyo armatürlerinde binlerce ürünü Türkiye geneline ulaştırmaktadır.',
    challenge:
      'Kendi e-ticaret sitesiyle eş zamanlı olarak büyük pazaryerlerinde de satış yapan markanın fiyat, stok ve sipariş akışlarını tek merkezden hatasız yönetebilmesi gerekiyordu.',
    solution:
      'Varyantlı ürün filtreleme, hızlı sepet akışı, güvenli Sanal POS ve pazaryeri stok senkronizasyonu içeren modern bir e-ticaret platformu geliştirildi.',
    outcomes: ['Tek merkezden stok & pazaryeri senkronu', 'Hızlı ödeme & kargo otomasyonu', 'Yüksek mobil sepet dönüşümü'],
    deliverables: [
      'Özel E-Ticaret Vitrin Tasarımı',
      'Pazaryeri & Kargo API Entegrasyonları',
      'Sanal POS & E-Fatura Otomasyonu',
      'Kategori & Teknik Filtreleme Motoru',
    ],
    techStack: ['Özel E-Ticaret Altyapısı', 'Sanal POS API', 'Pazaryeri Entegrasyonu', 'SEO Schema'],
  },
  {
    id: 'kulalilar',
    client: 'Kulalılar İnşaat Malzemeleri',
    category: 'ticaret',
    categoryLabel: 'Yapı & Ticaret',
    sector: 'Yapı & İnşaat Malzemeleri',
    scope: 'Kurumsal Web & B2B Ürün Altyapısı',
    year: '2025',
    domain: 'kulalilar.com.tr',
    liveUrl: 'https://kulalilar.com.tr',
    imageUrl: '/src/assets/images/ref_kulalilar_web_1795812349350.jpg',
    summary:
      'İzmir Gaziemir, Halkapınar ve Torbalı lokasyonlarında seramik, vitrifiye, armatür, banyo dolabı ve yapı malzemeleri sunan Kulalılar İnşaat Malzemeleri için modern vitrin ve şube platformu.',
    clientOverview:
      'Kulalılar İnşaat Malzemeleri, Ege Bölgesi’nin önde gelen yapı malzemeleri ve banyo/seramik showroom ağlarından biri olarak hem bireysel tüketicilere hem de müteahhit/proje firmalarına hizmet vermektedir.',
    challenge:
      'Binlerce yapı malzemesi markasını ve ürün grubunu tek çatı altında yalın bir navigasyonla sunmak; ayrıca üç farklı şube ve depo lokasyonuna hızlı yönlendirme sağlamak öncelikli hedefti.',
    solution:
      'Seramik, armatür, duşakabin ve banyo mobilyası gruplarını yüksek çözünürlüklü görsellerle öne çıkaran kategori mimarisi kuruldu. Şube bazlı harita entegrasyonu ve mimarlara/müteahhitlere özel proje teklif akışı devreye alındı.',
    outcomes: ['Kategori bazlı showroom deneyimi', 'Şube & lokasyon entegrasyonu', 'Organik arama trafiğinde artış'],
    deliverables: [
      'Marka & Kategori Bazlı Ürün Vitrini',
      'Gaziemir / Halkapınar / Torbalı Şube Rehberi',
      'Mimar & Müteahhit Proje Teklif Modülü',
      'Mobil Öncelikli Hızlı Görsel Optimizasyonu',
    ],
    techStack: ['Özel Web Yazılım', 'Kategori & Marka Filtreleme', 'Teknik SEO', 'Yüksek Hızlı Görsel Cache'],
  },
  {
    id: 'emsoins',
    client: 'Emsoins',
    category: 'eticaret',
    categoryLabel: 'E-Ticaret',
    sector: 'Kozmetik & Cilt Bakımı E-Ticaret',
    scope: 'Marka E-Ticaret Deneyimi & Ürün Vitrini',
    year: '2025',
    domain: 'emsoins.com',
    liveUrl: 'https://emsoins.com',
    imageUrl: '/src/assets/images/ref_emsoins_web_1795812967013.jpg',
    summary:
      'Cilt bakımı, güneş koruyucu, BB krem ve kişisel bakım ürünleriyle öne çıkan Emsoins için estetik, mobil öncelikli e-ticaret mağazası ve marka hikayesi arayüzü.',
    clientOverview:
      'Emsoins, günlük cilt koruma ve bakım rutinlerine yönelik geliştirilen kozmetik ürünlerini doğrudan tüketicilerle buluşturan yenilikçi bir bakım ve kozmetik markasıdır.',
    challenge:
      'Kozmetik ürünlerinin içerik detaylarını, kullanım adımlarını ve cilt tipine göre önerilerini sade bir alışveriş deneyimiyle birleştirerek sepete ekleme oranını yükseltmek hedeflendi.',
    solution:
      'Minimalist kozmetik estetiğini merkeze alan yüksek hızlı e-ticaret arayüzü tasarlandı. İçerik bileşenleri sekmesi, kampanya seti kurguları ve tek sayfa hızlı ödeme deneyimi entegre edildi.',
    outcomes: ['Minimalist kozmetik vitrin UX', 'Kampanya & set satış modülü', 'Tek adımda hızlı sepet akışı'],
    deliverables: [
      'Kozmetik Marka Kimliğine Özel E-Ticaret UI',
      'İçerik & Kullanım Rehberi Ürün Sayfaları',
      'Kupon, Set & Sadakat Kampanya Motoru',
      'Güvenli Ödeme ve Kargo Takip Entegrasyonu',
    ],
    techStack: ['E-Ticaret Motoru', 'UX Dönüşüm Tasarımı', 'Ödeme & Kargo API', 'Mobil Optimizasyon'],
  },
  {
    id: 'altinozek',
    client: 'Altınözek Yapı Malzemeleri',
    category: 'ticaret',
    categoryLabel: 'Yapı & B2B',
    sector: 'Yapı Malzemeleri & Seramik Distribütörlüğü',
    scope: 'Kurumsal Web & B2B Bayi Sipariş Portalı',
    year: '2025',
    domain: 'altinozek.com',
    liveUrl: 'https://altinozek.com',
    imageUrl: '/src/assets/images/ref_altinozek_web_1795812967666.jpg',
    summary:
      '1994’ten bu yana İzmir merkezli faaliyet gösteren, lider seramik ve vitrifiye markalarının distribütörü Altınözek için kurumsal web sitesi ve çevrim içi B2B bayi sipariş portalı.',
    clientOverview:
      'Altınözek Yapı Malzemeleri, Halkapınar merkez, Yenişehir satış ofisi ve Kemalpaşa lojistik depolarıyla müteahhitlere, mimarlık ofislerine ve bayilere geniş marka portföyü sunan köklü bir yapı kuruluşudur.',
    challenge:
      'Yüzlerce bayinin anlık stok ve cari durumlarını görerek sipariş geçebileceği güvenilir bir B2B portalı ile kurumsal marka vitrinini birbirine bağlamak gerekiyordu.',
    solution:
      'Kurumsal web sitesine entegre çalışan güvenli B2B bayi girişi, distribütör marka vitrini, depo/şube rehberi ve ERP senkronize sipariş yönetimi hayata geçirildi.',
    outcomes: ['B2B bayi sipariş portalı', 'Distribütör marka vitrini', 'Merkez & depo entegrasyonu'],
    deliverables: [
      'Kurumsal Web & Marka Distribütörlük Vitrini',
      'Bayilere Özel B2B Giriş ve Sipariş Paneli',
      'ERP Stok ve Cari Entegrasyon Köprüsü',
      'Proje & Taahhüt Başvuru Altyapısı',
    ],
    techStack: ['B2B Web Yazılım', 'ERP API Entegrasyonu', 'Rol Bazlı Yetkilendirme', 'Kurumsal SEO'],
  },
  {
    id: 'ensia',
    client: 'Ensia',
    category: 'dernek',
    categoryLabel: 'Dernek',
    sector: 'Enerji Sanayicileri ve İş İnsanları Derneği',
    scope: 'Kurumsal Portal & Üye Yönetimi',
    year: '2024',
    domain: 'ensia.org.tr',
    liveUrl: 'https://ensia.org.tr',
    imageUrl: '/src/assets/images/ref_ensia_web_1795812349294.jpg',
    summary:
      'İzmir ve Türkiye temiz enerji ekosisteminin lider kuruluşu ENSİA için çok dilli kurumsal web portalı, uluslararası etkinlik takvimi ve üye rehberi altyapısı.',
    clientOverview:
      'Enerji Sanayicileri ve İş İnsanları Derneği (ENSİA), yenilenebilir enerji, rüzgar, güneş, biyokütle ve yeşil hidrojen alanlarında faaliyet gösteren sanayi kuruluşlarını bir araya getiren güçlü bir sivil toplum ve iş ağıdır.',
    challenge:
      'Derneğin ulusal ve uluslararası projelerini, temiz enerji raporlarını, çalışma gruplarını ve üye firmalarını kurumsal saygınlığa yakışır biçimde iki dilde yönetebilecek esnek bir portal gereksinimi vardı.',
    solution:
      'Temiz enerji vizyonunu yansıtan ferah ve modern bir dijital portal inşa edildi. Üye firmalar için aranabilir rehber, basın bülteni arşivi, etkinlik takvimi ve uluslararası proje dokümantasyon modülleri entegre edildi.',
    outcomes: ['TR/EN çift dilli kurumsal yayın', 'Dinamik etkinlik & zirve modülü', 'Aranabilir üye firma rehberi'],
    deliverables: [
      'Kurumsal Dernek Portalı Tasarımı',
      'Üye Firmalar Dizini & Sektörel Filtreleme',
      'Etkinlik, Zirve ve Haber Yönetim Paneli',
      'AB Projeleri & Rapor Yayın Arşivi',
    ],
    techStack: ['Kurumsal CMS', 'Çoklu Dil Altyapısı', 'Üye Veri Tabanı', 'KVKK & Güvenlik Katmanı'],
  },
  {
    id: 'sutlucup',
    client: 'Sütlücup',
    category: 'gida',
    categoryLabel: 'Gıda & Zincir',
    sector: 'Tatlı & Kafe Zinciri / Franchise',
    scope: 'Marka Web Platformu, Menü & Franchise Portalı',
    year: '2025',
    domain: 'sutlucup.com',
    liveUrl: 'https://sutlucup.com',
    imageUrl: '/src/assets/images/ref_sutlucup_web_1795812967998.jpg',
    summary:
      'Kocaeli ve Sakarya başta olmak üzere hızla şubeleşen tatlı markası Sütlücup için dijital menü vitrini, şube haritası ve yatırımcı franchise başvuru platformu.',
    clientOverview:
      '“Her gün taze, her gün lezzetli” mottosuyla günlük hazırlanan profiterol, trileçe, soğuk baklava ve özel cup tatlıları sunan Sütlücup, modern kafe konseptiyle hızla büyüyen bir tatlı zinciridir.',
    challenge:
      'Artan şube sayısına paralel olarak tüm şubelerin lokasyonlarını güncel tutmak, günlük ürün çeşitlerini iştah açıcı bir menüde sunmak ve yatırımcıların bayilik başvurularını sistematik toplamak gerekiyordu.',
    solution:
      'Markanın sıcak ve modern tatlı konseptine uygun görsel ağırlıklı web deneyimi oluşturuldu. Şube arama rehberi, kategorize edilmiş dijital menü ve aşamalı franchise başvuru sistemi kuruldu.',
    outcomes: ['Şube & lokasyon yönetim modülü', 'Dijital tatlı menüsü', 'Yatırımcı franchise başvuru akışı'],
    deliverables: [
      'Marka Odaklı Görsel Web Tasarımı',
      'Kategorili Dijital Menü Vitrini',
      'İl / İlçe Bazlı Şube Bulucu',
      'Franchise Başvuru & CRM Bildirim Formu',
    ],
    techStack: ['Özel CMS', 'Mobil Öncelikli UI', 'Görsel Optimizasyonu', 'Form & Bildirim API'],
  },
  {
    id: 'ege-plasder',
    client: 'Ege Plasder',
    category: 'dernek',
    categoryLabel: 'Dernek',
    sector: 'Ege Plastik Sanayicileri Derneği',
    scope: 'Dernek Web Portalı & Duyuru Sistemi',
    year: '2024',
    domain: 'egeplasder.org.tr',
    liveUrl: 'https://egeplasder.org.tr',
    imageUrl: '/src/assets/images/ref_egeplasder_web_1795812350106.jpg',
    summary:
      '2001’den bu yana Ege Bölgesi plastik sanayi temsilcilerini buluşturan Ege Plasder için kurumsal duyuru, üye dizini ve sektörel rapor yayınlama altyapısı.',
    clientOverview:
      'Ege Plastik Sanayicileri Dayanışma Derneği (EGEPLASDER), bölgedeki üretici sanayicilerin ihracat, sürdürülebilirlik, geri dönüşüm ve sektörel mevzuat süreçlerinde ortak sesi konumundadır.',
    challenge:
      'Sektörel mevzuat duyurularının, fuar katılımlarının ve dernek yayınlarının üyelere hızlıca ulaştırılması; aynı zamanda eski içerik arşivinin kayıpsız biçimde modern bir altyapıya taşınması gerekiyordu.',
    solution:
      'Yüksek okunabilirliğe sahip kurumsal dernek portalı sıfırdan geliştirildi. Geçmiş dönem yayın arşivi temizlenerek yeni veri tabanına aktarıldı; üye başvuru ve sektörel bülten süreçleri dijitalleştirildi.',
    outcomes: ['Kayıpsız arşiv geçişi', 'Üye başvuru & dizin yönetimi', 'Hızlı duyuru yayın paneli'],
    deliverables: [
      'Modern Dernek Arayüzü & Bilgi Mimarisi',
      'Üye Başvuru & Firma Dizini Modülü',
      'Sektörel Rapor, Mevzuat ve Haber Arşivi',
      'Otomatik Yedeklemeli Kurumsal Hosting',
    ],
    techStack: ['Kurumsal Web Portal', 'Veri Göçü & Arşivleme', 'SEO Yönlendirme', 'SSL & Sunucu Bakım'],
  },
  {
    id: 'baymet-plastik',
    client: 'Baymet Plastik',
    category: 'sanayi',
    categoryLabel: 'Sanayi',
    sector: 'Plastik & Endüstriyel Üretim',
    scope: 'Kurumsal Web Tasarım & İhracat Kataloğu',
    year: '2024',
    domain: 'baymetplastik.com',
    liveUrl: 'https://baymetplastik.com',
    imageUrl: '/src/assets/images/ref_baymet_web_1795812350531.jpg',
    summary:
      'Plastik enjeksiyon, metal bağlantı elemanları ve endüstriyel yapı bileşenleri üreten Baymet Plastik için global müşterilere yönelik ürün kataloğu ve numune talep arayüzü.',
    clientOverview:
      'Baymet Plastik, endüstriyel üretim hatları ve yapı sektörü için yüksek hassasiyetli plastik enjeksiyon ve metal destekli komponentler üreten ihracat odaklı bir sanayi kuruluşudur.',
    challenge:
      'Ürün gruplarındaki ölçü, hammadde ve paketleme detaylarının B2B alıcılar tarafından saniyeler içinde incelenebilmesi ve yurt dışı müşterilerden doğrudan numune talebi toplanması hedeflendi.',
    solution:
      'Yüksek kontrastlı, ürün detaylarını öne çıkaran modern bir dijital katalog tasarlandı. Ölçü tabloları, seri bazlı filtreleme ve çok dilli numune talep formu ile ihracat dönüşümleri artırıldı.',
    outcomes: ['İhracat odaklı B2B ürün vitrini', 'Ölçü & teknik tablo modülü', 'Doğrudan numune talep akışı'],
    deliverables: [
      'B2B İhracat Odaklı Kurumsal Web Tasarım',
      'Ürün Ölçü & Teknik Spesifikasyon Tabloları',
      'Çok Dilli Numune & Teklif Formu',
      'Hız ve Arama Motoru Optimizasyonu',
    ],
    techStack: ['Özel Katalog Motoru', 'Responsive Grid UI', 'Çoklu Dil Desteği', 'Performans Cache'],
  },
  {
    id: 'harput-lahmacun',
    client: 'Harput Lahmacun',
    category: 'gida',
    categoryLabel: 'Restoran',
    sector: 'Restoran & Online Sipariş',
    scope: 'Kurumsal Web Sitesi, Menü & Sipariş Portalı',
    year: '2025',
    domain: 'harputlahmacun.com',
    liveUrl: 'https://harputlahmacun.com',
    imageUrl: '/src/assets/images/ref_harputlahmacun_web_1795812968874.jpg',
    summary:
      'Özel reçeteli taş fırın Harput lahmacun, pide ve kebap çeşitlerini sunan Tarihi Harput Lahmacun için dijital menü, şube bilgileri ve online paket sipariş altyapısı.',
    clientOverview:
      'Elazığ yöresinin köklü mutfak kültürünü modern restoran işletmeciliğiyle buluşturan Tarihi Harput Lahmacun, Başiskele ve İzmit Yahyakaptan şubeleriyle hizmet vermektedir.',
    challenge:
      'Restoran atmosferini yansıtan şık bir dijital vitrin oluştururken aynı zamanda mobil ziyaretçilerin saniyeler içinde menüyü inceleyip paket servise veya rezervasyona ulaşmasını sağlamak hedeflendi.',
    solution:
      'Taş fırın konseptine uyumlu koyu ve sıcak vurgulu özel web arayüzü tasarlandı. QR destekli dijital menü, şube iletişim kartları ve online sipariş kanallarına tek tıkla erişim sağlandı.',
    outcomes: ['QR uyumlu dijital menü', 'Hızlı paket servis yönlendirme', 'Yerel SEO görünürlüğü'],
    deliverables: [
      'Restoran Konseptine Özel Web Tasarımı',
      'Kategorili Dijital Menü & Fiyat Yönetimi',
      'Şube Rezervasyon & Online Sipariş Köprüsü',
      'Google Haritalar & Yerel SEO Optimizasyonu',
    ],
    techStack: ['Responsive Web Tasarım', 'QR Menü Sistemi', 'Yerel SEO & Schema', 'Bulut Hosting'],
  },
];

export const MISSION_VISION_DATA = {
  mission: {
    kicker: 'Misyonumuz',
    title: 'Hazır kalıpların ötesinde, işletmeye özel kalıcı dijital değer üretmek.',
    body: '2005 yılından bu yana işletmelerin ve kurumların dijital dönüşüm yolculuklarında; marka kimliğine tam uyumlu, yüksek hızlı, güvenli ve sürdürülebilir web teknolojileri geliştiriyoruz. Her satır kodda ve her arayüz kararında ölçülebilir iş faydası ile uzun vadeli operasyonel güvenilirliği hedefliyoruz.',
    highlights: [
      'Kuruma özel sıfırdan arayüz ve yazılım mimarisi',
      'KVKK, ETBİS ve yüksek güvenlik standartlarına tam uyum',
      'Yayına alma sonrası kesintisiz teknik bakım ve danışmanlık',
    ],
  },
  vision: {
    kicker: 'Vizyonumuz',
    title: 'Web mühendisliği ve kurumsal yazılımda kalite standardını belirleyen çözüm ortağı olmak.',
    body: 'Değişen web teknolojilerini, yapay zeka destekli otomasyonları ve modern kullanıcı deneyimi disiplinlerini İzmir’deki mühendislik merkezimizden Türkiye ve global pazarlara taşımak; iş ortaklarımızın dijital dünyada ilk tercih edilen ve rekabette öne çıkan markalar haline gelmesini sağlamak.',
    highlights: [
      'Uluslararası standartlarda Core Web Vitals & SEO performansı',
      'ERP, B2B ve e-ticaret süreçlerinde uçtan uca entegrasyon',
      'Sektöründe öncü markalarla 20+ yılı aşan sürdürülebilir iş birlikleri',
    ],
  },
  pillars: [
    {
      number: '01',
      title: '2005’ten Gelen Tecrübe',
      description:
        'Yirmi yılı aşkın sektör birikimiyle farklı ölçeklerdeki sanayi, ticaret, e-ticaret ve dernek projelerinin dinamiklerine hakimiz.',
    },
    {
      number: '02',
      title: 'Ölçülebilir Performans',
      description:
        'Sadece estetik görünen değil; hızlı açılan, Google arama standartlarını karşılayan ve gerçek müşteri dönüşümü üreten sistemler kuruyoruz.',
    },
    {
      number: '03',
      title: 'Tek Çatı Altında 360° Çözüm',
      description:
        'UI/UX tasarımdan özel yazılıma, e-ticaretten sunucu yönetimine kadar tüm dijital yaşam döngüsünü tek ekiple yönetiyoruz.',
    },
  ],
};

export interface ValueCardItem {
  id: 'customer' | 'quality' | 'growth' | 'transparency';
  title: string;
  description: string;
}

export const BIOWEB_VALUES: ValueCardItem[] = [
  {
    id: 'customer',
    title: 'Müşteri Odaklılık',
    description:
      'Müşterilerimizin ihtiyaçlarını derinlemesine anlayarak, onlara özelleştirilmiş ve etkili çözümler sunuyoruz. Her adımda müşteri memnuniyetini en üst düzeye çıkarmayı amaçlıyoruz.',
  },
  {
    id: 'quality',
    title: 'Kaliteye Olan Bağlılık',
    description:
      'Projelerimizde mükemmeliyeti hedefleyerek, yazılım ve tasarım standartlarında kaliteden ödün vermiyoruz. Detaylara gösterdiğimiz özen, projelerimizin başarısının temelini oluşturuyor.',
  },
  {
    id: 'growth',
    title: 'Sürekli Gelişim',
    description:
      'Teknoloji ve tasarım dünyasındaki hızlı değişimlere ayak uydurmak için ekip olarak kendimizi sürekli geliştiriyor ve sektördeki yenilikleri projelerimize entegre ediyoruz.',
  },
  {
    id: 'transparency',
    title: 'Şeffaflık & Açık İletişim',
    description:
      'İş süreçlerimizde şeffaflığı ve açık iletişimi esas alıyor, müşterilerimizle güçlü ve sağlam ilişkiler kuruyoruz. Her projenin başarısı için açık ve dürüst iletişimi önemsiyoruz.',
  },
];

export const SOFTWARE_LAYERS = [
  {
    layer: 'Katman 01',
    name: 'Arayüz & Deneyim Mimarisi',
    detail: 'Hızlı açılan, erişilebilir ve kurumsal kimliğe sadık modern web arayüzleri.',
  },
  {
    layer: 'Katman 02',
    name: 'Uygulama & İş Mantığı',
    detail: 'Kuruma özel geliştirilen modüler backend servisleri, kuyruk yönetimi ve rol bazlı güvenlik.',
  },
  {
    layer: 'Katman 03',
    name: 'Entegrasyon & Veri Akışı',
    detail: 'ERP, muhasebe, kargo, ödeme sistemleri ve üçüncü parti API servisleriyle kesintisiz veri köprüsü.',
  },
  {
    layer: 'Katman 04',
    name: 'Bulut Altyapı & Süreklilik',
    detail: 'ETBİS uyumlu, SSL korumalı, düzenli yedeklenen ve %99.9 erişilebilirlik hedefli sunucu katmanı.',
  },
];

export const BIOWEB_CONTACT = {
  company: 'Bioweb Yazılım & Teknoloji',
  city: 'İzmir, Türkiye',
  address: 'Manas Bulvarı, Bayraklı / İzmir',
  phoneDisplay: '+90 554 211 95 64',
  phoneHref: 'tel:+905542119564',
  email: 'info@biowebyazilim.com',
  website: 'https://biowebyazilim.com',
  founded: '2005',
};
