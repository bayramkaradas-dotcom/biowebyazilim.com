/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollToPlugin} from 'gsap/ScrollToPlugin';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ChevronDown, Code2, Menu, ShoppingBag, X} from 'lucide-react';
import {ActionModals, type ModalTopic} from './components/ActionModals';
import {AnimatedCounter} from './components/AnimatedCounter';
import {HomepageSections, SiteFooter, SubpageView} from './components/SiteSections';
import {StrataSlabsCanvas} from './components/StrataSlabsCanvas';
import {
  BIOWEB_REFERENCES,
  CORPORATE_DROPDOWN_ITEMS,
  NAV_ITEMS,
  type PageRoute,
} from './data/biowebData';
import type {SlabFocusMode} from './three/strataSlabsScene';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const HASH_TO_ROUTE: Record<string, PageRoute> = {
  '#anasayfa': 'home',
  '#kurumsal': 'corporate',
  '#misyon-vizyon': 'mission-vision',
  '#degerlerimiz': 'values',
  '#hizmetler': 'services',
  '#ozel-yazilim': 'software',
  '#referanslar': 'references',
  '#iletisim': 'contact',
  '#teklif-al': 'quote',
};

const ROUTE_TO_HASH: Record<Exclude<PageRoute, 'reference-detail'>, string> = {
  home: '#anasayfa',
  corporate: '#kurumsal',
  'mission-vision': '#misyon-vizyon',
  values: '#degerlerimiz',
  services: '#hizmetler',
  software: '#ozel-yazilim',
  references: '#referanslar',
  contact: '#iletisim',
  quote: '#teklif-al',
};

function parseLocationHash(): {route: PageRoute; referenceId: string} {
  const defaultRefId = BIOWEB_REFERENCES[0].id;
  if (typeof window === 'undefined') {
    return {route: 'home', referenceId: defaultRefId};
  }
  const hash = window.location.hash;
  if (hash.startsWith('#referanslar/')) {
    const slug = hash.slice('#referanslar/'.length);
    const found = BIOWEB_REFERENCES.find((r) => r.id === slug);
    if (found) {
      return {route: 'reference-detail', referenceId: found.id};
    }
    return {route: 'references', referenceId: defaultRefId};
  }
  return {
    route: HASH_TO_ROUTE[hash] ?? 'home',
    referenceId: defaultRefId,
  };
}

export default function App() {
  const [initialState] = useState(parseLocationHash);
  const [activeRoute, setActiveRoute] = useState<PageRoute>(initialState.route);
  const [selectedReferenceId, setSelectedReferenceId] = useState<string>(initialState.referenceId);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [corporateMenuOpen, setCorporateMenuOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState<ModalTopic>(null);
  const [slabFocus, setSlabFocus] = useState<SlabFocusMode>('none');

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const dropdownTimerRef = useRef<number | null>(null);
  const hasAnimatedRef = useRef(false);
  const smoothTargetYRef = useRef(0);

  // Sync route with browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseLocationHash();
      setActiveRoute(parsed.route);
      setSelectedReferenceId(parsed.referenceId);
      setCorporateMenuOpen(false);
      window.scrollTo({top: 0, behavior: 'auto'});
      smoothTargetYRef.current = 0;
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Listen to prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Close Kurumsal dropdown on outside click or Escape
  useEffect(() => {
    if (!corporateMenuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCorporateMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCorporateMenuOpen(false);
    };
    window.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [corporateMenuOpen]);

  // Site-wide GSAP Smooth Wheel Scrolling + ScrollTrigger Section Reveals
  useEffect(() => {
    if (reducedMotion) return;

    smoothTargetYRef.current = window.scrollY;
    let scrollTween: gsap.core.Tween | null = null;

    const onWheel = (e: WheelEvent) => {
      // Allow browser zoom or internal scrollable panels/modals to behave natively
      if (e.ctrlKey || e.metaKey || modalTopic !== null) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[data-prevent-smooth-scroll], textarea, select')) return;

      e.preventDefault();
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      smoothTargetYRef.current = Math.max(
        0,
        Math.min(maxScroll, smoothTargetYRef.current + e.deltaY),
      );

      scrollTween?.kill();
      scrollTween = gsap.to(window, {
        scrollTo: {y: smoothTargetYRef.current, autoKill: false},
        duration: 0.92,
        ease: 'power3.out',
        onUpdate: () => ScrollTrigger.update(),
      });
    };

    const onNativeScroll = () => {
      if (!scrollTween || !scrollTween.isActive()) {
        smoothTargetYRef.current = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, {passive: false});
    window.addEventListener('scroll', onNativeScroll, {passive: true});

    const ctx = gsap.context(() => {
      const revealTargets = gsap.utils.toArray<HTMLElement>(
        '.bioweb-carousel-section, .bioweb-metrics-section, .bioweb-refs-featured, .bioweb-banner-card, .bioweb-mv-card, .bioweb-value-card, .bioweb-browser-frame',
      );
      revealTargets.forEach((el) => {
        gsap.fromTo(
          el,
          {opacity: 0, y: 34},
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    });

    ScrollTrigger.refresh();

    return () => {
      scrollTween?.kill();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      ctx.revert();
    };
  }, [activeRoute, reducedMotion, modalTopic]);

  // One Web Animations timeline runs once on load for hero, then static
  useEffect(() => {
    if (activeRoute !== 'home' || reducedMotion || hasAnimatedRef.current) return;
    const root = canvasRef.current;
    if (!root) return;
    hasAnimatedRef.current = true;

    const easeOut = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const animations: Animation[] = [];

    const run = (el: Element | null, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
      if (!el || typeof el.animate !== 'function') return;
      animations.push(
        el.animate(keyframes, {
          easing: easeOut,
          fill: 'backwards',
          ...options,
        }),
      );
    };

    const headerItems = root.querySelectorAll('[data-anim="header"]');
    headerItems.forEach((el, idx) => {
      run(
        el,
        [
          {opacity: 0, transform: 'translateY(12px)'},
          {opacity: 1, transform: 'translateY(0)'},
        ],
        {duration: 520, delay: 40 + idx * 45},
      );
    });

    const headlineLines = root.querySelectorAll('[data-anim="headline-line"]');
    headlineLines.forEach((el, idx) => {
      run(
        el,
        [
          {opacity: 0, transform: 'translateY(108%)'},
          {opacity: 1, transform: 'translateY(0)'},
        ],
        {duration: 720, delay: 180 + idx * 120},
      );
    });

    const subline = root.querySelector('[data-anim="subline"]');
    run(
      subline,
      [
        {opacity: 0, transform: 'translateY(16px)'},
        {opacity: 1, transform: 'translateY(0)'},
      ],
      {duration: 620, delay: 560},
    );

    const primaryBtn = root.querySelector('[data-anim="btn-primary"]');
    run(
      primaryBtn,
      [
        {opacity: 0, transform: 'translateY(16px) scale(1.015)'},
        {opacity: 1, transform: 'translateY(0) scale(1)'},
      ],
      {duration: 600, delay: 680},
    );

    const secondaryBtn = root.querySelector('[data-anim="btn-secondary"]');
    run(
      secondaryBtn,
      [
        {opacity: 0, transform: 'translateY(16px)'},
        {opacity: 1, transform: 'translateY(0)'},
      ],
      {duration: 580, delay: 750},
    );

    const statItems = root.querySelectorAll('[data-anim="stat"]');
    statItems.forEach((el, idx) => {
      run(
        el,
        [
          {opacity: 0, transform: 'translateY(14px)'},
          {opacity: 1, transform: 'translateY(0)'},
        ],
        {duration: 540, delay: 840 + idx * 90},
      );
    });

    const cards = root.querySelectorAll('[data-anim="card"]');
    cards.forEach((el, idx) => {
      run(
        el,
        [
          {opacity: 0, transform: 'translateY(22px)'},
          {opacity: 1, transform: 'translateY(0)'},
        ],
        {duration: 660, delay: 980 + idx * 130},
      );
    });

    const logos = root.querySelectorAll('[data-anim="logo"]');
    logos.forEach((el, idx) => {
      run(
        el,
        [
          {opacity: 0, transform: 'translateY(8px)'},
          {opacity: 1, transform: 'translateY(0)'},
        ],
        {duration: 520, delay: 1120 + idx * 80},
      );
    });

    return () => {
      animations.forEach((a) => a.cancel());
    };
  }, [activeRoute, reducedMotion]);

  const scrollToTopSmooth = () => {
    smoothTargetYRef.current = 0;
    if (reducedMotion) {
      window.scrollTo({top: 0, behavior: 'auto'});
      return;
    }
    gsap.to(window, {
      scrollTo: {y: 0, autoKill: false},
      duration: 0.72,
      ease: 'power3.inOut',
    });
  };

  const navigateTo = (route: PageRoute, serviceName?: string) => {
    setMobileMenuOpen(false);
    setCorporateMenuOpen(false);
    setPreselectedService(serviceName);
    setActiveRoute(route);
    if (route === 'reference-detail') {
      const targetHash = `#referanslar/${selectedReferenceId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    } else {
      const targetHash = ROUTE_TO_HASH[route];
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }
    scrollToTopSmooth();
  };

  const navigateToReference = (referenceId: string) => {
    setMobileMenuOpen(false);
    setCorporateMenuOpen(false);
    setSelectedReferenceId(referenceId);
    setActiveRoute('reference-detail');
    const targetHash = `#referanslar/${referenceId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    scrollToTopSmooth();
  };

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setCorporateMenuOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (dropdownTimerRef.current) window.clearTimeout(dropdownTimerRef.current);
    dropdownTimerRef.current = window.setTimeout(() => {
      setCorporateMenuOpen(false);
    }, 150);
  };

  const isCorporateActive =
    activeRoute === 'corporate' ||
    activeRoute === 'mission-vision' ||
    activeRoute === 'values';

  const renderHeader = (variant: 'hero' | 'subpage') => (
    <header className={`strata-header ${variant === 'subpage' ? 'strata-header--subpage' : ''}`}>
      <button
        type="button"
        className="strata-brand"
        data-anim={variant === 'hero' ? 'header' : undefined}
        onClick={() => navigateTo('home')}
        aria-label="Bioweb Yazılım Anasayfa"
      >
        <span className="bioweb-logo-frame">
          <img
            src="/assets/aistudio/bioweb_media_47aa8dfd.png"
            alt="Bioweb Technologies"
            className="bioweb-logo-img"
          />
        </span>
      </button>

      <nav className="strata-nav" aria-label="Ana menü">
        {NAV_ITEMS.map((item) => {
          if (item.hasDropdown) {
            return (
              <div
                key={item.route}
                ref={dropdownRef}
                className="bioweb-nav-dropdown-wrap"
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
              >
                <button
                  type="button"
                  className={`strata-nav-link bioweb-nav-dropdown-trigger ${
                    isCorporateActive ? 'is-active' : ''
                  }`}
                  data-anim={variant === 'hero' ? 'header' : undefined}
                  aria-expanded={corporateMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setCorporateMenuOpen((prev) => !prev)}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={14}
                    className={`bioweb-dropdown-chevron ${
                      corporateMenuOpen ? 'is-open' : ''
                    }`}
                  />
                </button>

                {corporateMenuOpen && (
                  <div
                    className="bioweb-nav-dropdown-panel"
                    role="menu"
                    aria-label="Kurumsal alt sayfaları"
                  >
                    {CORPORATE_DROPDOWN_ITEMS.map((sub) => (
                      <button
                        key={sub.route}
                        type="button"
                        role="menuitem"
                        onClick={() => navigateTo(sub.route)}
                        className={`bioweb-nav-dropdown-item ${
                          activeRoute === sub.route ? 'is-active' : ''
                        }`}
                      >
                        <span className="bioweb-nav-dropdown-title">{sub.label}</span>
                        <span className="bioweb-nav-dropdown-desc">{sub.description}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          const isCurrent =
            activeRoute === item.route ||
            (activeRoute === 'reference-detail' && item.route === 'references');

          return (
            <button
              key={item.route}
              type="button"
              className={`strata-nav-link ${isCurrent ? 'is-active' : ''}`}
              data-anim={variant === 'hero' ? 'header' : undefined}
              onClick={() => navigateTo(item.route)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="strata-header-actions">
        <button
          type="button"
          className="strata-login-btn"
          data-anim={variant === 'hero' ? 'header' : undefined}
          onClick={() => setModalTopic({type: 'portal'})}
        >
          Müşteri Paneli
        </button>
        <button
          type="button"
          className={`strata-header-pill ${activeRoute === 'quote' ? 'is-active' : ''}`}
          data-anim={variant === 'hero' ? 'header' : undefined}
          onClick={() => navigateTo('quote')}
        >
          Teklif Al
        </button>
      </div>

      <button
        type="button"
        className="strata-mobile-menu-btn"
        aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen((prev) => !prev)}
      >
        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {mobileMenuOpen && (
        <div className="strata-mobile-dropdown" role="menu">
          <div className="bioweb-mobile-group">
            <span className="bioweb-mobile-group-label">Kurumsal</span>
            {CORPORATE_DROPDOWN_ITEMS.map((sub) => (
              <button
                key={sub.route}
                type="button"
                role="menuitem"
                className={`strata-mobile-link pl-5 ${
                  activeRoute === sub.route ? 'is-active' : ''
                }`}
                onClick={() => navigateTo(sub.route)}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div className="strata-mobile-divider" />

          {NAV_ITEMS.filter((item) => !item.hasDropdown).map((item) => (
            <button
              key={item.route}
              type="button"
              role="menuitem"
              className={`strata-mobile-link ${activeRoute === item.route ? 'is-active' : ''}`}
              onClick={() => navigateTo(item.route)}
            >
              {item.label}
            </button>
          ))}

          <div className="strata-mobile-divider" />

          <button
            type="button"
            role="menuitem"
            className="strata-mobile-link"
            onClick={() => {
              setMobileMenuOpen(false);
              setModalTopic({type: 'portal'});
            }}
          >
            Müşteri Paneli
          </button>
          <button
            type="button"
            role="menuitem"
            className="strata-modal-cta mt-1"
            onClick={() => navigateTo('quote')}
          >
            Teklif Al
          </button>
        </div>
      )}
    </header>
  );

  return (
    <div className="strata-page-shell">
      {activeRoute === 'home' ? (
        <>
          <main className="strata-viewport">
            <div className="strata-canvas" ref={canvasRef}>
              {renderHeader('hero')}

              {/* Left Column */}
              <section className="strata-left-col" aria-label="Bioweb Yazılım Değer Önerisi">
                <h1 className="strata-headline">
                  <span className="strata-headline-mask">
                    <span className="strata-headline-line" data-anim="headline-line">
                      Dijital geleceği
                    </span>
                  </span>
                  <span className="strata-headline-mask">
                    <span className="strata-headline-line" data-anim="headline-line">
                      katman katman
                    </span>
                  </span>
                  <span className="strata-headline-mask">
                    <span className="strata-headline-line" data-anim="headline-line">
                      inşa ediyoruz.
                    </span>
                  </span>
                </h1>

                <p className="strata-subline" data-anim="subline">
                  2005&apos;ten bu yana İzmir merkezli ekibimizle kurumsal web tasarım, özel yazılım, e-ticaret ve SEO altyapılarını tek çatı altında geliştiriyoruz.
                </p>

                <div className="strata-cta-row">
                  <button
                    type="button"
                    className="strata-btn-primary"
                    data-anim="btn-primary"
                    onClick={() => navigateTo('quote')}
                  >
                    Teklif Al
                  </button>
                  <button
                    type="button"
                    className="strata-btn-glass"
                    data-anim="btn-secondary"
                    onClick={() => navigateTo('services')}
                  >
                    Hizmetleri İncele
                  </button>
                </div>

                <div className="strata-stats-row" aria-label="Bioweb temel göstergeler">
                  <div className="strata-stat-item" data-anim="stat">
                    <span className="strata-stat-num">
                      <AnimatedCounter target={2005} immediate durationMs={2600} />
                    </span>
                    <span className="strata-stat-label">kuruluş</span>
                  </div>
                  <div className="strata-stat-divider" aria-hidden="true" data-anim="stat" />
                  <div className="strata-stat-item" data-anim="stat">
                    <span className="strata-stat-num">
                      <AnimatedCounter target={500} suffix="+" immediate durationMs={3000} />
                    </span>
                    <span className="strata-stat-label">proje</span>
                  </div>
                  <div className="strata-stat-divider" aria-hidden="true" data-anim="stat" />
                  <div className="strata-stat-item" data-anim="stat">
                    <span className="strata-stat-num">
                      <AnimatedCounter target={98} prefix="%" immediate durationMs={2900} />
                    </span>
                    <span className="strata-stat-label">memnuniyet</span>
                  </div>
                </div>
              </section>

              {/* Right Half: 3D Isometric Glass Slab Stack */}
              <div className="strata-right-stage">
                <div className="strata-artwork-mask">
                  <StrataSlabsCanvas reducedMotion={reducedMotion} focusMode={slabFocus} />
                </div>
              </div>

              {/* Overlapping Glass Cards */}
              <div className="strata-mobile-cards">
                <button
                  type="button"
                  className="strata-card strata-card--benchmark"
                  data-anim="card"
                  onMouseEnter={() => setSlabFocus('benchmark')}
                  onMouseLeave={() => setSlabFocus('none')}
                  onFocus={() => setSlabFocus('benchmark')}
                  onBlur={() => setSlabFocus('none')}
                  onClick={() => navigateTo('software')}
                >
                  <span className="strata-card-icon-tile">
                    <Code2 size={24} />
                  </span>
                  <span>
                    <span className="strata-card-kicker block">Web &amp; Yazılım</span>
                    <span className="strata-card-title block">
                      Kurumsal Web Tasarım
                      <br />
                      &amp; Özel Otomasyonlar.
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  className="strata-card strata-card--redteam"
                  data-anim="card"
                  onMouseEnter={() => setSlabFocus('redteam')}
                  onMouseLeave={() => setSlabFocus('none')}
                  onFocus={() => setSlabFocus('redteam')}
                  onBlur={() => setSlabFocus('none')}
                  onClick={() => navigateTo('services')}
                >
                  <span className="strata-card-icon-tile">
                    <ShoppingBag size={24} />
                  </span>
                  <span>
                    <span className="strata-card-kicker block">E-Ticaret &amp; SEO</span>
                    <span className="strata-card-title block">
                      Ölçeklenebilir Altyapı
                      <br />
                      ve Arama Performansı.
                    </span>
                  </span>
                </button>
              </div>

              {/* Bottom Reference Strip */}
              <div className="strata-logos" aria-label="Seçili referanslarımız">
                <button
                  type="button"
                  onClick={() => navigateToReference('tuncerler-makina')}
                  className="strata-logo-word strata-logo--ref"
                  data-anim="logo"
                >
                  Tuncerler Makina
                </button>
                <button
                  type="button"
                  onClick={() => navigateToReference('park-banyo')}
                  className="strata-logo-word strata-logo--ref"
                  data-anim="logo"
                >
                  Park Banyo
                </button>
                <button
                  type="button"
                  onClick={() => navigateToReference('ensia')}
                  className="strata-logo-word strata-logo--ref-italic"
                  data-anim="logo"
                >
                  Ensia
                </button>
                <button
                  type="button"
                  onClick={() => navigateToReference('altinozek')}
                  className="strata-logo-word strata-logo--ref"
                  data-anim="logo"
                >
                  Altınözek
                </button>
                <button
                  type="button"
                  onClick={() => navigateToReference('sutlucup')}
                  className="strata-logo-word strata-logo--ref-caps"
                  data-anim="logo"
                >
                  Sütlücup
                </button>
              </div>
            </div>
          </main>

          <HomepageSections
            onNavigate={navigateTo}
            onSelectReference={navigateToReference}
          />
          <SiteFooter onNavigate={navigateTo} />
        </>
      ) : (
        <>
          {renderHeader('subpage')}
          <main>
            <SubpageView
              route={activeRoute}
              preselectedService={preselectedService}
              selectedReferenceId={selectedReferenceId}
              onNavigate={navigateTo}
              onSelectReference={navigateToReference}
            />
          </main>
          <SiteFooter onNavigate={navigateTo} />
        </>
      )}

      <ActionModals topic={modalTopic} onClose={() => setModalTopic(null)} />
    </div>
  );
}
