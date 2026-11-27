import {useEffect, useState, type FormEvent} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Compass,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import {
  BIOWEB_CONTACT,
  BIOWEB_REFERENCES,
  BIOWEB_SERVICES,
  BIOWEB_VALUES,
  CORPORATE_DROPDOWN_ITEMS,
  MISSION_VISION_DATA,
  NAV_ITEMS,
  SOFTWARE_LAYERS,
  type PageRoute,
  type ValueCardItem,
} from '../data/biowebData';
import {AnimatedCounter} from './AnimatedCounter';
import {MetricsNetworkSection} from './MetricsNetworkSection';
import {ReferencesProjectsGrid} from './ReferencesProjectsGrid';
import {ReferencesShowcase} from './ReferencesShowcase';
import {ServicesCarousel} from './ServicesCarousel';

interface NavigationHandlers {
  onNavigate: (route: PageRoute, preselectedService?: string) => void;
  onSelectReference: (id: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Globe> = {
  'ui-ux': Layers,
  'web-design': Globe,
  'custom-software': Code2,
  ecommerce: ShoppingBag,
  seo: Megaphone,
  mobile: Smartphone,
  hosting: Server,
};

function ValueCardArtwork({id}: {id: ValueCardItem['id']}) {
  if (id === 'customer') {
    return (
      <svg viewBox="0 0 220 240" fill="none" className="bioweb-value-art" aria-hidden="true">
        <defs>
          <linearGradient id="colGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="100%" stopColor="rgba(111,90,220,0.06)" />
          </linearGradient>
        </defs>
        {/* Architectural fluted pillar & human profile geometry */}
        <rect x="132" y="14" width="66" height="226" rx="4" fill="url(#colGrad)" stroke="rgba(255,255,255,0.12)" />
        <line x1="146" y1="22" x2="146" y2="234" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        <line x1="160" y1="22" x2="160" y2="234" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <line x1="174" y1="22" x2="174" y2="234" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <line x1="188" y1="22" x2="188" y2="234" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <circle cx="96" cy="84" r="36" fill="rgba(159,240,236,0.09)" stroke="rgba(255,255,255,0.18)" />
        <path
          d="M54 226 C58 164, 78 136, 118 136 L132 136 L132 226 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.14)"
        />
      </svg>
    );
  }

  if (id === 'quality') {
    return (
      <svg viewBox="0 0 220 200" fill="none" className="bioweb-value-art" aria-hidden="true">
        <defs>
          <linearGradient id="diamondGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
            <stop offset="55%" stopColor="rgba(159,240,236,0.18)" />
            <stop offset="100%" stopColor="rgba(77,25,177,0.22)" />
          </linearGradient>
        </defs>
        {/* Faceted diamond geometric centerpiece */}
        <polygon
          points="72,42 178,42 206,86 125,184 44,86"
          fill="url(#diamondGrad)"
          stroke="rgba(255,255,255,0.26)"
          strokeWidth="1.2"
        />
        <polyline points="44,86 206,86" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <polyline points="72,42 94,86 125,184 156,86 178,42" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <polyline points="125,42 94,86 125,42 156,86" stroke="rgba(63,242,153,0.35)" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'growth') {
    return (
      <svg viewBox="0 0 220 200" fill="none" className="bioweb-value-art" aria-hidden="true">
        {/* Ascending growth arrows matching reference */}
        <path
          d="M78 192 L78 104 L52 104 L98 48 L144 104 L118 104 L118 192 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />
        <path
          d="M142 192 L142 138 L122 138 L160 92 L198 138 L178 138 L178 192 Z"
          fill="rgba(63,242,153,0.08)"
          stroke="rgba(63,242,153,0.28)"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 200" fill="none" className="bioweb-value-art" aria-hidden="true">
      {/* Mobile / interface transparency frame */}
      <rect
        x="76"
        y="36"
        width="116"
        height="164"
        rx="18"
        fill="rgba(16,15,24,0.86)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.4"
      />
      <rect x="116" y="48" width="36" height="4" rx="2" fill="rgba(255,255,255,0.22)" />
      <rect
        x="90"
        y="68"
        width="88"
        height="34"
        rx="8"
        fill="rgba(63,242,153,0.08)"
        stroke="rgba(63,242,153,0.3)"
      />
      <circle cx="106" cy="85" r="7" fill="rgba(63,242,153,0.45)" />
      <rect x="120" y="81" width="46" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
      <rect x="120" y="89" width="28" height="3" rx="1.5" fill="rgba(255,255,255,0.28)" />
      <rect x="90" y="114" width="88" height="72" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <rect x="102" y="128" width="64" height="6" rx="3" fill="rgba(111,90,220,0.45)" />
      <rect x="102" y="144" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
      <rect x="102" y="158" width="56" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
    </svg>
  );
}

export function HomepageSections({onNavigate, onSelectReference}: NavigationHandlers) {
  return (
    <div className="bioweb-home-body">
      {/* 1. Hizmetlerimiz Carousel */}
      <ServicesCarousel
        onNavigate={(r) => onNavigate(r)}
        onRequestQuote={(svcTitle) => onNavigate('quote', svcTitle)}
      />

      {/* 2. GSAP Slow Counter Sayaçlar + 2005'ten Beri Ağ Görseli */}
      <MetricsNetworkSection />

      {/* 3. Öne Çıkan Referanslarımız (Ekran Görüntülü Showcase) */}
      <ReferencesShowcase
        onViewAll={() => onNavigate('references')}
        onSelectReference={onSelectReference}
      />

      {/* 4. Teklif Al Çağrısı */}
      <section className="bioweb-section" aria-labelledby="home-cta-heading">
        <div className="bioweb-banner-card">
          <div>
            <p className="bioweb-kicker">2005&apos;ten Beri · Bayraklı / İzmir</p>
            <h2 id="home-cta-heading" className="bioweb-h2 mb-3">
              Projeniz için hızlı ve şeffaf teklif alın.
            </h2>
            <p className="bioweb-p max-w-2xl mb-0">
              Web tasarım, özel yazılım otomasyonu, e-ticaret veya teknik SEO ihtiyaçlarınızı paylaşın; ekibimiz kapsam ve zaman planını hazırlasın.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="strata-modal-cta"
            >
              Teklif Al <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="bioweb-secondary-btn"
            >
              İletişim Bilgileri
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

const BUDGET_OPTIONS = [
  '25.000 ₺ – 50.000 ₺',
  '50.000 ₺ – 120.000 ₺',
  '120.000 ₺ – 250.000 ₺',
  '250.000 ₺ ve Üzeri (Kurumsal)',
];

const TIMELINE_OPTIONS = [
  'Hemen Başlamak İstiyorum',
  '1 Ay İçinde',
  '1 – 3 Ay İçinde',
  'Planlama Aşamasında',
];

export function SubpageView({
  route,
  preselectedService,
  selectedReferenceId,
  onNavigate,
  onSelectReference,
}: {
  route: Exclude<PageRoute, 'home'>;
  preselectedService?: string;
  selectedReferenceId?: string;
} & NavigationHandlers) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Kurumsal Web Tasarım');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [contactError, setContactError] = useState('');

  // Teklif Al page state
  const [quoteServices, setQuoteServices] = useState<string[]>(() =>
    preselectedService ? [preselectedService] : ['Kurumsal Web Tasarım'],
  );
  const [quoteBudget, setQuoteBudget] = useState(BUDGET_OPTIONS[1]);
  const [quoteTimeline, setQuoteTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [quoteName, setQuoteName] = useState('');
  const [quoteCompany, setQuoteCompany] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteKvkk, setQuoteKvkk] = useState(true);
  const [quoteSent, setQuoteSent] = useState(false);
  const [quoteError, setQuoteError] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setQuoteServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService],
      );
    }
  }, [preselectedService]);

  const toggleQuoteService = (title: string) => {
    setQuoteServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    );
  };

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (quoteServices.length === 0) {
      setQuoteError('Lütfen en az bir hizmet alanı seçiniz.');
      return;
    }
    if (quoteName.trim().length < 2) {
      setQuoteError('Lütfen adınızı ve soyadınızı giriniz.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteEmail.trim())) {
      setQuoteError('Lütfen geçerli bir e-posta adresi giriniz.');
      return;
    }
    if (!quoteKvkk) {
      setQuoteError('Devam etmek için KVKK aydınlatma onayını işaretleyiniz.');
      return;
    }
    setQuoteError('');
    setQuoteSent(true);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError('Lütfen adınızı ve soyadınızı yazınız.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Lütfen geçerli bir e-posta adresi giriniz.');
      return;
    }
    setContactError('');
    setContactSent(true);
  };

  const activeRefIndex = Math.max(
    0,
    BIOWEB_REFERENCES.findIndex((item) => item.id === selectedReferenceId),
  );
  const activeReference = BIOWEB_REFERENCES[activeRefIndex] ?? BIOWEB_REFERENCES[0];
  const prevReference =
    BIOWEB_REFERENCES[(activeRefIndex - 1 + BIOWEB_REFERENCES.length) % BIOWEB_REFERENCES.length];
  const nextReference =
    BIOWEB_REFERENCES[(activeRefIndex + 1) % BIOWEB_REFERENCES.length];

  const breadcrumbLabel =
    route === 'quote'
      ? 'Teklif Al'
      : route === 'reference-detail'
        ? `Referanslar / ${activeReference.client}`
        : CORPORATE_DROPDOWN_ITEMS.find((c) => c.route === route)?.label ??
          NAV_ITEMS.find((n) => n.route === route)?.label ??
          '';

  return (
    <div className="bioweb-subpage-shell">
      <div className="bioweb-breadcrumb-row">
        <div className="flex items-center gap-4 flex-wrap">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="bioweb-back-btn"
          >
            <ArrowLeft size={15} /> Anasayfaya Dön
          </button>
          {route === 'reference-detail' && (
            <button
              type="button"
              onClick={() => onNavigate('references')}
              className="bioweb-back-btn text-[#9ff0ec]"
            >
              / Tüm Referanslar
            </button>
          )}
        </div>
        <span className="bioweb-meta-text">Bioweb Yazılım / {breadcrumbLabel}</span>
      </div>

      {route === 'corporate' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-subpage-hero">
            <p className="bioweb-kicker">Kurumsal Profil</p>
            <h1 className="bioweb-subpage-title">
              2005&apos;ten bu yana güvenilir web ve yazılım mühendisliği.
            </h1>
            <p className="bioweb-subpage-lead">
              İzmir Bayraklı merkezli Bioweb Yazılım; 2005 yılından beri kurumların dijital dönüşüm süreçlerinde stratejik web tasarım, özel yazılım geliştirme ve sürdürülebilir teknik danışmanlık sunar.
            </p>
          </header>

          <div className="bioweb-grid-3">
            <div className="bioweb-surface-card">
              <p className="bioweb-stat-large">
                <AnimatedCounter target={2005} immediate durationMs={2600} />
              </p>
              <p className="bioweb-h3 mb-1">Kuruluş Yılı</p>
              <p className="bioweb-p mb-0">
                20 yılı aşkın kesintisiz kurumsal yazılım, web tasarım ve dijital ajans deneyimi.
              </p>
            </div>
            <div className="bioweb-surface-card">
              <p className="bioweb-stat-large">
                <AnimatedCounter target={98} prefix="%" immediate durationMs={2900} />
              </p>
              <p className="bioweb-h3 mb-1">Müşteri Memnuniyeti</p>
              <p className="bioweb-p mb-0">
                Uzun soluklu iş ortaklıkları, şeffaf iletişim ve zamanında proje teslimatı.
              </p>
            </div>
            <div className="bioweb-surface-card">
              <p className="bioweb-stat-large">
                <AnimatedCounter target={99.9} prefix="%" decimals={1} immediate durationMs={3200} />
              </p>
              <p className="bioweb-h3 mb-1">Operasyon Sürekliliği</p>
              <p className="bioweb-p mb-0">
                ETBİS &amp; KVKK uyumlu altyapı, düzenli güvenlik güncellemeleri ve SLA tabanlı bakım desteği.
              </p>
            </div>
          </div>

          <section className="bioweb-surface-card">
            <p className="bioweb-kicker mb-2">Çalışma Yaklaşımımız</p>
            <h2 className="bioweb-h2 mb-6">Dört aşamalı şeffaf teslimat süreci</h2>
            <div className="bioweb-grid-2">
              <div>
                <h3 className="bioweb-h3">01. Analiz ve Mimari Planlama</h3>
                <p className="bioweb-p">
                  Sektör dinamikleri, rakip analizi ve iç operasyon akışları incelenerek proje kapsamı netleştirilir.
                </p>
              </div>
              <div>
                <h3 className="bioweb-h3">02. Arayüz Tasarımı &amp; Prototipleme</h3>
                <p className="bioweb-p">
                  Marka kimliğine özgü, yüksek okunabilirlikli ve tüm ekran boyutlarına uyumlu modern arayüzler hazırlanır.
                </p>
              </div>
              <div>
                <h3 className="bioweb-h3">03. Yazılım Geliştirme &amp; Entegrasyon</h3>
                <p className="bioweb-p">
                  Temiz, modüler kod mimarisi ile yönetim paneli, API bağlantıları ve SEO teknik kuralları inşa edilir.
                </p>
              </div>
              <div>
                <h3 className="bioweb-h3">04. Test, Yayına Alma &amp; Sürekli Destek</h3>
                <p className="bioweb-p mb-0">
                  Hız, güvenlik ve çapraz tarayıcı testlerinin ardından sistem yayına alınır ve düzenli izlenir.
                </p>
              </div>
            </div>
          </section>

          <div className="bioweb-banner-card">
            <div>
              <p className="bioweb-kicker">Kurumsal Kültür</p>
              <h2 className="bioweb-h2 mb-2">Misyon, vizyon ve temel değerlerimizi keşfedin.</h2>
              <p className="bioweb-p mb-0">
                Her projeye yön veren ilkelerimizi ve uzun vadeli teknoloji vizyonumuzu inceleyin.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('mission-vision')}
                className="bioweb-secondary-btn"
              >
                Misyon &amp; Vizyon
              </button>
              <button
                type="button"
                onClick={() => onNavigate('values')}
                className="strata-modal-cta"
              >
                Değerlerimiz <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {route === 'mission-vision' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-subpage-hero">
            <p className="bioweb-kicker">Kurumsal İlkeler</p>
            <h1 className="bioweb-subpage-title">
              2005&apos;ten beri dijital dünyada kalıcı değer ve güven inşa ediyoruz.
            </h1>
            <p className="bioweb-subpage-lead">
              Misyonumuz ve vizyonumuz; ürettiğimiz her web platformunun ve özel yazılım sisteminin arkasındaki mühendislik ve kalite anlayışını tanımlar.
            </p>
          </header>

          <div className="bioweb-grid-2">
            <article className="bioweb-mv-card">
              <div className="flex items-center justify-between mb-6">
                <span className="bioweb-icon-box">
                  <Compass size={20} />
                </span>
                <span className="bioweb-meta-text">01 · Stratejik Amaç</span>
              </div>
              <p className="bioweb-kicker">{MISSION_VISION_DATA.mission.kicker}</p>
              <h2 className="bioweb-h2 mb-4">{MISSION_VISION_DATA.mission.title}</h2>
              <p className="bioweb-p">{MISSION_VISION_DATA.mission.body}</p>
              <ul className="bioweb-list mt-auto pt-4 border-t border-white/10">
                {MISSION_VISION_DATA.mission.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} className="text-[#3ff299] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bioweb-mv-card bioweb-mv-card--violet">
              <div className="flex items-center justify-between mb-6">
                <span className="bioweb-icon-box">
                  <Eye size={20} />
                </span>
                <span className="bioweb-meta-text">02 · Gelecek Perspektifi</span>
              </div>
              <p className="bioweb-kicker">{MISSION_VISION_DATA.vision.kicker}</p>
              <h2 className="bioweb-h2 mb-4">{MISSION_VISION_DATA.vision.title}</h2>
              <p className="bioweb-p">{MISSION_VISION_DATA.vision.body}</p>
              <ul className="bioweb-list mt-auto pt-4 border-t border-white/10">
                {MISSION_VISION_DATA.vision.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} className="text-[#3ff299] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <section className="bioweb-section">
            <div>
              <p className="bioweb-kicker">Yaklaşımımız</p>
              <h2 className="bioweb-h2">Misyonumuzu destekleyen üç temel sütun</h2>
            </div>
            <div className="bioweb-grid-3">
              {MISSION_VISION_DATA.pillars.map((pillar) => (
                <article key={pillar.number} className="bioweb-surface-card">
                  <span className="bioweb-meta-text mb-3">{pillar.number}</span>
                  <h3 className="bioweb-h3">{pillar.title}</h3>
                  <p className="bioweb-p mb-0">{pillar.description}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="bioweb-banner-card">
            <div>
              <p className="bioweb-kicker">Değerlerimiz &amp; Projeler</p>
              <h2 className="bioweb-h2 mb-2">İlkelerimizin sahadaki karşılığını inceleyin.</h2>
              <p className="bioweb-p mb-0">
                Temel kurumsal değerlerimizi veya bugüne dek teslim ettiğimiz canlı referans projelerimizi görüntüleyin.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('values')}
                className="bioweb-secondary-btn"
              >
                Değerlerimiz
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="strata-modal-cta"
              >
                Teklif Al <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {route === 'values' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-values-header">
            <h1 className="bioweb-values-title">Değerlerimiz</h1>
            <p className="bioweb-values-lead">
              Bioweb Yazılım olarak, işimizi şekillendiren temel değerlerimizle gurur duyuyoruz. Bu değerler,
              müşterilerimize en iyi hizmeti sunmamızı sağlıyor. Her projede etik ve yenilikçi bir yaklaşım benimseyerek
              uzun vadeli başarıyı hedefliyoruz.
            </p>
          </header>

          <div className="bioweb-values-grid">
            {BIOWEB_VALUES.map((val) => (
              <article key={val.id} className="bioweb-value-card">
                <div className="bioweb-value-copy">
                  <h2 className="bioweb-value-card-title">{val.title}</h2>
                  <p className="bioweb-value-card-desc">{val.description}</p>
                </div>
                <ValueCardArtwork id={val.id} />
              </article>
            ))}
          </div>

          <div className="bioweb-banner-card">
            <div>
              <p className="bioweb-kicker">2005&apos;ten Beri Güvenilir Ortaklık</p>
              <h2 className="bioweb-h2 mb-2">Markanız için doğru dijital altyapıyı birlikte kuralım.</h2>
              <p className="bioweb-p mb-0">
                Şeffaf süreç yönetimi ve yüksek mühendislik standartlarıyla yeni projeniz için teklif alın.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('references')}
                className="bioweb-secondary-btn"
              >
                Referanslarımız
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="strata-modal-cta"
              >
                Teklif Al <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {route === 'services' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-subpage-hero">
            <p className="bioweb-kicker">Hizmetler</p>
            <h1 className="bioweb-subpage-title">
              Kurumsal web, e-ticaret ve SEO için tek noktadan çözüm.
            </h1>
            <p className="bioweb-subpage-lead">
              2005&apos;ten beri her işletmenin dijital olgunluğuna uygun; hızlı açılan, arama motorlarında görünür ve yönetimi kolay sistemler geliştiriyoruz.
            </p>
          </header>

          <div className="bioweb-grid-3">
            {BIOWEB_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.id] ?? Globe;
              return (
                <article key={svc.id} className="bioweb-surface-card">
                  <div className="flex items-center justify-between mb-5">
                    <span className="bioweb-icon-box">
                      <Icon size={20} />
                    </span>
                    <span className="bioweb-meta-text">
                      {svc.number} · {svc.kicker}
                    </span>
                  </div>
                  <h2 className="bioweb-h3">{svc.title}</h2>
                  <p className="bioweb-p">{svc.description}</p>
                  <ul className="bioweb-list">
                    {svc.deliverables.map((d) => (
                      <li key={d}>
                        <Check size={14} className="text-[#3ff299] shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onNavigate('quote', svc.title)}
                    className="bioweb-inline-action mt-5"
                  >
                    Bu Hizmet İçin Teklif Al <ArrowRight size={14} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {route === 'software' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-subpage-hero">
            <p className="bioweb-kicker">Özel Yazılım &amp; Otomasyon</p>
            <h1 className="bioweb-subpage-title">
              İş süreçlerinize göre şekillenen web tabanlı yazılımlar.
            </h1>
            <p className="bioweb-subpage-lead">
              Hazır paketlerin sınırlarına takılmadan; bayi portalleri, üretim takibi, teklif otomasyonu ve ERP entegrasyonları geliştiriyoruz.
            </p>
          </header>

          <div className="bioweb-grid-2">
            {SOFTWARE_LAYERS.map((item) => (
              <article key={item.layer} className="bioweb-surface-card">
                <p className="bioweb-meta-text mb-2">{item.layer}</p>
                <h2 className="bioweb-h3">{item.name}</h2>
                <p className="bioweb-p mb-0">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="bioweb-banner-card">
            <div className="flex items-start gap-4">
              <span className="bioweb-icon-box shrink-0">
                <ShieldCheck size={20} />
              </span>
              <div>
                <h2 className="bioweb-h3 mb-1">Özel Yazılım Keşif Toplantısı</h2>
                <p className="bioweb-p mb-0">
                  Mevcut Excel, ERP veya masaüstü süreçlerinizi güvenli web tabanlı bir platforma taşımak için teknik analiz talep edin.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quote', 'Web Yazılım & Otomasyon')}
              className="strata-modal-cta shrink-0"
            >
              Teklif Al <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {route === 'references' && (
        <ReferencesProjectsGrid onSelectReference={onSelectReference} />
      )}

      {route === 'reference-detail' && (
        <div className="bioweb-subpage-stack">
          {/* Case Study Header */}
          <header className="bioweb-case-hero">
            <div className="bioweb-case-hero-copy">
              <p className="bioweb-kicker">
                {activeReference.sector} · {activeReference.year}
              </p>
              <h1 className="bioweb-subpage-title">{activeReference.client}</h1>
              <p className="bioweb-subpage-lead">{activeReference.summary}</p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={activeReference.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bioweb-secondary-btn inline-flex items-center gap-2 no-underline"
              >
                <span>Canlı Web Sitesi</span>
                <ExternalLink size={15} />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('quote', activeReference.scope)}
                className="strata-modal-cta"
              >
                <span>Benzer Proje İçin Teklif Al</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </header>

          {/* Browser Window 16:9 Live Preview */}
          <div className="bioweb-browser-frame">
            <div className="bioweb-browser-bar">
              <div className="bioweb-browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <a
                href={activeReference.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bioweb-browser-url"
              >
                <span>https://{activeReference.domain}</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="bioweb-browser-viewport">
              {!failedImages[activeReference.id] ? (
                <img
                  src={activeReference.imageUrl}
                  alt={`${activeReference.client} web arayüzü`}
                  className="bioweb-browser-img"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({...prev, [activeReference.id]: true}))
                  }
                />
              ) : (
                <div className="bioweb-refs-shot-fallback">
                  <span className="bioweb-kicker">{activeReference.sector}</span>
                  <strong className="text-2xl text-white">{activeReference.client}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Two-Column Case Study Body */}
          <div className="bioweb-case-layout">
            <div className="bioweb-case-narrative">
              <article className="bioweb-surface-card">
                <p className="bioweb-kicker">01 · Marka &amp; Kurum Profili</p>
                <h2 className="bioweb-h2 mb-3">Proje Hakkında</h2>
                <p className="bioweb-p mb-0">{activeReference.clientOverview}</p>
              </article>

              <article className="bioweb-surface-card">
                <p className="bioweb-kicker">02 · İhtiyaç Analizi</p>
                <h2 className="bioweb-h2 mb-3">Karşılaşılan İhtiyaç ve Hedefler</h2>
                <p className="bioweb-p mb-0">{activeReference.challenge}</p>
              </article>

              <article className="bioweb-surface-card">
                <p className="bioweb-kicker">03 · Bioweb Yaklaşımı</p>
                <h2 className="bioweb-h2 mb-3">Mühendislik &amp; Tasarım Çözümü</h2>
                <p className="bioweb-p mb-0">{activeReference.solution}</p>
              </article>
            </div>

            <aside className="bioweb-case-sidebar">
              <div className="bioweb-surface-card gap-4">
                <p className="bioweb-kicker m-0">Proje Künyesi</p>
                <dl className="bioweb-case-meta-list">
                  <div>
                    <dt>Müşteri</dt>
                    <dd>{activeReference.client}</dd>
                  </div>
                  <div>
                    <dt>Sektör</dt>
                    <dd>{activeReference.sector}</dd>
                  </div>
                  <div>
                    <dt>Hizmet Kapsamı</dt>
                    <dd>{activeReference.scope}</dd>
                  </div>
                  <div>
                    <dt>Yayın Yılı</dt>
                    <dd>{activeReference.year}</dd>
                  </div>
                  <div>
                    <dt>Canlı Adres</dt>
                    <dd>
                      <a
                        href={activeReference.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9ff0ec] hover:text-white inline-flex items-center gap-1 no-underline"
                      >
                        {activeReference.domain} <ExternalLink size={12} />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bioweb-surface-card gap-4">
                <p className="bioweb-kicker m-0">Teslim Edilen Modüller</p>
                <ul className="bioweb-list">
                  {activeReference.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={14} className="text-[#3ff299] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bioweb-surface-card gap-3">
                <p className="bioweb-kicker m-0">Teknoloji &amp; Altyapı</p>
                <div className="bioweb-chip-grid">
                  {activeReference.techStack.map((tech) => (
                    <span key={tech} className="bioweb-tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Prev / Next Case Study Footer Nav */}
          <div className="bioweb-case-pager">
            <button
              type="button"
              onClick={() => onSelectReference(prevReference.id)}
              className="bioweb-case-pager-btn"
            >
              <span className="bioweb-meta-text inline-flex items-center gap-1.5">
                <ArrowLeft size={14} /> Önceki Referans
              </span>
              <strong className="text-lg text-white font-medium mt-1">
                {prevReference.client}
              </strong>
            </button>

            <button
              type="button"
              onClick={() => onSelectReference(nextReference.id)}
              className="bioweb-case-pager-btn items-end text-right"
            >
              <span className="bioweb-meta-text inline-flex items-center gap-1.5">
                Sonraki Referans <ArrowRight size={14} />
              </span>
              <strong className="text-lg text-white font-medium mt-1">
                {nextReference.client}
              </strong>
            </button>
          </div>
        </div>
      )}

      {route === 'quote' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-subpage-hero">
            <p className="bioweb-kicker">Proje Teklif Formu</p>
            <h1 className="bioweb-subpage-title">
              Projeniz için kapsamlı teklif alın.
            </h1>
            <p className="bioweb-subpage-lead">
              İhtiyaç duyduğunuz hizmet başlıklarını, bütçe aralığınızı ve zaman planınızı paylaşın; Bioweb proje ekibimiz 24 saat içinde size özel yol haritasını iletsin.
            </p>
          </header>

          <div className="bioweb-quote-layout">
            <form onSubmit={handleQuoteSubmit} className="bioweb-surface-card gap-6" noValidate>
              {!quoteSent ? (
                <>
                  <div>
                    <p className="bioweb-quote-step-title">
                      1. İhtiyaç Duyduğunuz Hizmetler (Çoklu seçebilirsiniz)
                    </p>
                    <div className="bioweb-chip-grid">
                      {BIOWEB_SERVICES.map((svc) => {
                        const selected = quoteServices.includes(svc.title);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleQuoteService(svc.title)}
                            className={`bioweb-choice-btn ${selected ? 'is-selected' : ''}`}
                          >
                            {selected && <Check size={14} className="text-[#3ff299] shrink-0" />}
                            <span>{svc.shortTitle}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="bioweb-quote-step-title">2. Tahmini Bütçe Aralığı</p>
                    <div className="bioweb-chip-grid">
                      {BUDGET_OPTIONS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setQuoteBudget(b)}
                          className={`bioweb-choice-btn ${quoteBudget === b ? 'is-selected' : ''}`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="bioweb-quote-step-title">3. Hedeflenen Başlangıç Zamanı</p>
                    <div className="bioweb-chip-grid">
                      {TIMELINE_OPTIONS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setQuoteTimeline(t)}
                          className={`bioweb-choice-btn ${quoteTimeline === t ? 'is-selected' : ''}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="bioweb-quote-step-title">4. İletişim ve Proje Detayları</p>
                    <div className="bioweb-grid-2">
                      <label className="strata-field">
                        <span>Ad Soyad *</span>
                        <input
                          type="text"
                          value={quoteName}
                          onChange={(e) => setQuoteName(e.target.value)}
                          placeholder="Adınız Soyadınız"
                          required
                        />
                      </label>
                      <label className="strata-field">
                        <span>Firma / Kurum Adı</span>
                        <input
                          type="text"
                          value={quoteCompany}
                          onChange={(e) => setQuoteCompany(e.target.value)}
                          placeholder="Örn. Tuncerler Makina"
                        />
                      </label>
                      <label className="strata-field">
                        <span>E-Posta Adresi *</span>
                        <input
                          type="email"
                          value={quoteEmail}
                          onChange={(e) => setQuoteEmail(e.target.value)}
                          placeholder="adiniz@firma.com.tr"
                          required
                        />
                      </label>
                      <label className="strata-field">
                        <span>Telefon Numarası</span>
                        <input
                          type="tel"
                          value={quotePhone}
                          onChange={(e) => setQuotePhone(e.target.value)}
                          placeholder="+90 5XX XXX XX XX"
                        />
                      </label>
                    </div>

                    <label className="strata-field mt-4">
                      <span>Proje Özeti &amp; Beklentiler</span>
                      <textarea
                        rows={4}
                        value={quoteNotes}
                        onChange={(e) => setQuoteNotes(e.target.value)}
                        placeholder="Mevcut web siteniz, hedeflediğiniz özellikler veya entegrasyon talepleriniz..."
                        className="bioweb-textarea"
                      />
                    </label>

                    <label className="bioweb-kvkk-row mt-4">
                      <input
                        type="checkbox"
                        checked={quoteKvkk}
                        onChange={(e) => setQuoteKvkk(e.target.checked)}
                      />
                      <span>
                        KVKK aydınlatma metni kapsamında iletişim bilgilerimin teklif hazırlama amacıyla işlenmesini onaylıyorum.
                      </span>
                    </label>
                  </div>

                  {quoteError && <p className="strata-error">{quoteError}</p>}

                  <button type="submit" className="strata-modal-cta self-start px-8">
                    Teklif Talebini Gönder <ArrowRight size={16} />
                  </button>
                </>
              ) : (
                <div className="strata-confirm">
                  <Check size={22} className="text-[#3ff299] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white text-lg m-0">
                      Teklif talebiniz başarıyla alındı
                    </p>
                    <p className="text-sm text-[#d3d3d7] mt-2 leading-relaxed">
                      Sayın <strong>{quoteName}</strong>, seçtiğiniz{' '}
                      <strong>{quoteServices.join(', ')}</strong> kapsamı ve{' '}
                      <strong>{quoteBudget}</strong> planlaması için teknik ekibimiz{' '}
                      <strong>{quoteEmail}</strong> üzerinden sizinle iletişime geçecektir.
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuoteSent(false)}
                      className="bioweb-inline-action mt-4"
                    >
                      Yeni Teklif Oluştur <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </form>

            <aside className="bioweb-surface-card gap-6 self-start">
              <div>
                <p className="bioweb-kicker">Seçim Özeti</p>
                <h2 className="bioweb-h3">Proje Kapsamınız</h2>
                <ul className="bioweb-list mt-3">
                  {quoteServices.length > 0 ? (
                    quoteServices.map((s) => (
                      <li key={s}>
                        <Check size={14} className="text-[#3ff299] shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-[#b9b8bb]">Henüz hizmet seçilmedi</li>
                  )}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col gap-2 text-sm">
                <span className="text-[#b9b8bb]">Bütçe Aralığı</span>
                <strong className="text-white font-medium">{quoteBudget}</strong>
                <span className="text-[#b9b8bb] mt-2">Zaman Planı</span>
                <strong className="text-white font-medium">{quoteTimeline}</strong>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3 text-sm text-[#d3d3d7]">
                <p className="m-0 font-medium text-white">Doğrudan İletişim</p>
                <a
                  href={BIOWEB_CONTACT.phoneHref}
                  className="flex items-center gap-2 text-[#d3d3d7] hover:text-[#3ff299] no-underline"
                >
                  <Phone size={15} className="text-[#3ff299]" />
                  {BIOWEB_CONTACT.phoneDisplay}
                </a>
                <a
                  href={`mailto:${BIOWEB_CONTACT.email}`}
                  className="flex items-center gap-2 text-[#d3d3d7] hover:text-[#3ff299] no-underline"
                >
                  <Mail size={15} className="text-[#3ff299]" />
                  {BIOWEB_CONTACT.email}
                </a>
                <span className="flex items-center gap-2 text-[#b9b8bb]">
                  <MapPin size={15} className="text-[#3ff299]" />
                  {BIOWEB_CONTACT.address}
                </span>
              </div>
            </aside>
          </div>
        </div>
      )}

      {route === 'contact' && (
        <div className="bioweb-subpage-stack">
          <header className="bioweb-subpage-hero">
            <p className="bioweb-kicker">İletişim</p>
            <h1 className="bioweb-subpage-title">
              İzmir merkez ofisimizle doğrudan iletişime geçin.
            </h1>
            <p className="bioweb-subpage-lead">
              2005&apos;ten beri olduğu gibi yeni bir web projesi, özel yazılım otomasyonu veya teknik danışmanlık için bize telefon, e-posta ya da form üzerinden ulaşabilirsiniz.
            </p>
          </header>

          <div className="bioweb-contact-grid">
            <div className="bioweb-surface-card flex flex-col justify-between gap-6">
              <div>
                <h2 className="bioweb-h3 mb-5">Resmi İletişim Kanalları</h2>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[#3ff299] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#b9b8bb] mb-0.5">Merkez Ofis</p>
                      <p className="text-sm text-white m-0">{BIOWEB_CONTACT.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-[#3ff299] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#b9b8bb] mb-0.5">Telefon / GSM</p>
                      <a
                        href={BIOWEB_CONTACT.phoneHref}
                        className="text-sm text-white hover:text-[#3ff299] transition-colors no-underline"
                      >
                        {BIOWEB_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-[#3ff299] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#b9b8bb] mb-0.5">E-Posta</p>
                      <a
                        href={`mailto:${BIOWEB_CONTACT.email}`}
                        className="text-sm text-white hover:text-[#3ff299] transition-colors no-underline"
                      >
                        {BIOWEB_CONTACT.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <p className="bioweb-meta-text m-0">
                Hafta içi 09:00 – 18:00 · Bayraklı, İzmir
              </p>
            </div>

            <div className="bioweb-surface-card">
              <h2 className="bioweb-h3 mb-4">Hızlı Proje &amp; İletişim Formu</h2>
              {!contactSent ? (
                <form onSubmit={handleContactSubmit} className="strata-modal-form" noValidate>
                  <label className="strata-field">
                    <span>Ad Soyad</span>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Adınız Soyadınız"
                      required
                    />
                  </label>
                  <label className="strata-field">
                    <span>E-Posta Adresi</span>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="adiniz@firma.com.tr"
                      required
                    />
                  </label>
                  <label className="strata-field">
                    <span>Konu</span>
                    <select
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="bioweb-select"
                    >
                      <option value="Kurumsal Web Tasarım">Kurumsal Web Tasarım</option>
                      <option value="Özel Web Yazılım">Özel Web Yazılım</option>
                      <option value="E-Ticaret Sistemleri">E-Ticaret Sistemleri</option>
                      <option value="Teknik SEO & Danışmanlık">Teknik SEO &amp; Danışmanlık</option>
                    </select>
                  </label>
                  <label className="strata-field">
                    <span>Proje Özeti</span>
                    <textarea
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Hedeflerinizden ve zaman planınızdan kısaca bahsedin..."
                      className="bioweb-textarea"
                    />
                  </label>
                  {contactError && <p className="strata-error">{contactError}</p>}
                  <button type="submit" className="strata-modal-cta">
                    Mesajı Gönder <ArrowRight size={16} />
                  </button>
                </form>
              ) : (
                <div className="strata-confirm">
                  <Check size={20} className="text-[#3ff299] shrink-0" />
                  <div>
                    <p className="font-medium text-white">Mesajınız iletildi</p>
                    <p className="text-sm text-[#b9b8bb] mt-1">
                      Sayın {contactName}, {contactTopic} talebiniz için {contactEmail} üzerinden sizinle iletişime geçeceğiz.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteFooter({onNavigate}: {onNavigate: (route: PageRoute) => void}) {
  return (
    <footer className="bioweb-footer">
      <div className="bioweb-footer-inner">
        <div className="bioweb-footer-brand">
          <img
            src="/assets/aistudio/bioweb_media_47aa8dfd.png"
            alt="Bioweb Yazılım Logo"
            className="bioweb-footer-logo"
          />
          <p className="bioweb-footer-copy">
            {BIOWEB_CONTACT.address} · {BIOWEB_CONTACT.phoneDisplay} · {BIOWEB_CONTACT.email}
          </p>
        </div>

        <nav className="bioweb-footer-nav" aria-label="Alt sayfa bağlantıları">
          {CORPORATE_DROPDOWN_ITEMS.map((sub) => (
            <button
              key={sub.route}
              type="button"
              onClick={() => onNavigate(sub.route)}
              className="bioweb-footer-link"
            >
              {sub.label}
            </button>
          ))}
          {NAV_ITEMS.filter((item) => item.route !== 'corporate').map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="bioweb-footer-link"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onNavigate('quote')}
            className="bioweb-footer-link text-[#9ff0ec]"
          >
            Teklif Al
          </button>
        </nav>

        <p className="bioweb-footer-legal">
          © 2005 – 2026 Bioweb Yazılım Teknolojileri · İzmir
        </p>
      </div>
    </footer>
  );
}
