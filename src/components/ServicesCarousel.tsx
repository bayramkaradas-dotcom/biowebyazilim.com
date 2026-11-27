import {useEffect, useState} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Layers,
  Megaphone,
  Server,
  ShoppingCart,
  Smartphone,
} from 'lucide-react';
import {BIOWEB_SERVICES, type PageRoute} from '../data/biowebData';

interface ServicesCarouselProps {
  onNavigate: (route: PageRoute) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

const CAROUSEL_ICONS: Record<string, typeof Globe> = {
  'ui-ux': Layers,
  'web-design': Globe,
  'custom-software': Code2,
  ecommerce: ShoppingCart,
  seo: Megaphone,
  mobile: Smartphone,
  hosting: Server,
};

export function ServicesCarousel({onNavigate, onRequestQuote}: ServicesCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(2); // Web Yazılım active initially
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BIOWEB_SERVICES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + BIOWEB_SERVICES.length) % BIOWEB_SERVICES.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % BIOWEB_SERVICES.length);
  };

  const progressPercent = ((activeIndex + 1) / BIOWEB_SERVICES.length) * 100;

  return (
    <section
      className="bioweb-carousel-section"
      aria-labelledby="carousel-services-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="bioweb-carousel-header">
        <h2 id="carousel-services-heading" className="bioweb-carousel-title">
          Hizmetlerimizi Keşfedin
        </h2>
        <p className="bioweb-carousel-subtitle">
          2005&apos;ten bu yana güçlü tecrübe! Uzman yazılım ve tasarım ekibimizle sunduğumuz 360 derece dijital hizmetlerle işletmenizin tüm ihtiyaçlarını tek bir çatı altında topluyoruz.
        </p>
      </div>

      <div className="bioweb-carousel-viewport">
        <div
          className="bioweb-carousel-track"
          style={{
            transform: `translate3d(calc(50% - ${activeIndex} * var(--card-step) - var(--card-width) / 2), 0, 0)`,
          }}
        >
          {BIOWEB_SERVICES.map((svc, idx) => {
            const Icon = CAROUSEL_ICONS[svc.id] ?? Globe;
            const isActive = idx === activeIndex;
            return (
              <article
                key={svc.id}
                className={`bioweb-carousel-card ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
              >
                {/* Decorative glowing arc in top-right when active */}
                <div className="bioweb-carousel-card-glow" aria-hidden="true" />

                <div className="bioweb-carousel-card-content">
                  <span className="bioweb-carousel-circle-icon">
                    <Icon size={20} />
                  </span>
                  <h3 className="bioweb-carousel-card-title">{svc.shortTitle}</h3>
                  <p className="bioweb-carousel-card-desc">{svc.description}</p>

                  <div className="bioweb-carousel-card-actions">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRequestQuote(svc.title);
                      }}
                      className="bioweb-inline-action"
                    >
                      Teklif Al <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(svc.targetRoute);
                      }}
                      className="bioweb-carousel-detail-link"
                    >
                      İncele
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom progress bar & controls matching reference screenshot */}
      <div className="bioweb-carousel-controls">
        <button
          type="button"
          onClick={prevSlide}
          className="bioweb-carousel-arrow"
          aria-label="Önceki hizmet"
        >
          <ChevronLeft size={16} />
        </button>

        <div
          className="bioweb-carousel-progress-track"
          role="tablist"
          aria-label="Hizmet slaytları"
        >
          <div
            className="bioweb-carousel-progress-fill"
            style={{width: `${progressPercent}%`}}
          />
          {BIOWEB_SERVICES.map((svc, idx) => (
            <button
              key={svc.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={svc.shortTitle}
              onClick={() => setActiveIndex(idx)}
              className="bioweb-carousel-progress-hit"
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          className="bioweb-carousel-arrow"
          aria-label="Sonraki hizmet"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
