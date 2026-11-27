import {useState} from 'react';
import {ArrowLeft, ArrowRight, ExternalLink, Globe, LayoutGrid} from 'lucide-react';
import {BIOWEB_REFERENCES} from '../data/biowebData';
import {WebGLReferenceSphere} from './WebGLReferenceSphere';

interface ReferencesShowcaseProps {
  onViewAll: () => void;
  onSelectReference: (id: string) => void;
}

export function ReferencesShowcase({
  onViewAll,
  onSelectReference,
}: ReferencesShowcaseProps) {
  const [viewMode, setViewMode] = useState<'sphere' | 'carousel'>('sphere');
  const [activeIndex, setActiveIndex] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const total = BIOWEB_REFERENCES.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const activeRef = BIOWEB_REFERENCES[activeIndex];
  const orderedOffsets = [-1, 0, 1];

  return (
    <section
      className="bioweb-refs-featured"
      aria-labelledby="bioweb-featured-refs-heading"
    >
      <div className="bioweb-refs-featured-glow" aria-hidden="true" />

      <header className="bioweb-refs-featured-head">
        <p className="bioweb-refs-featured-kicker">Öne Çıkan</p>
        <h2 id="bioweb-featured-refs-heading" className="bioweb-refs-featured-title">
          Referanslarımız ile Tanışın
        </h2>

        <div className="bioweb-refs-featured-controls">
          {viewMode === 'carousel' && (
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Önceki referans"
              className="bioweb-refs-circle-btn"
            >
              <ArrowLeft size={16} />
            </button>
          )}

          <div className="bioweb-mode-dock" role="tablist" aria-label="Referans görünüm modu">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'sphere'}
              onClick={() => setViewMode('sphere')}
              className={`bioweb-mode-tab ${viewMode === 'sphere' ? 'is-active' : ''}`}
            >
              <Globe size={14} />
              <span>3D WebGL Küre</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'carousel'}
              onClick={() => setViewMode('carousel')}
              className={`bioweb-mode-tab ${viewMode === 'carousel' ? 'is-active' : ''}`}
            >
              <LayoutGrid size={14} />
              <span>Vitrin Akışı</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="bioweb-refs-all-pill"
          >
            Tüm Referanslar ({total})
          </button>

          {viewMode === 'carousel' && (
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Sonraki referans"
              className="bioweb-refs-circle-btn"
            >
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </header>

      {viewMode === 'sphere' ? (
        <WebGLReferenceSphere onSelectReference={onSelectReference} />
      ) : (
        <>
          <div className="bioweb-refs-stage" role="region" aria-roledescription="carousel">
            {orderedOffsets.map((offset) => {
              const itemIndex = (activeIndex + offset + total) % total;
              const item = BIOWEB_REFERENCES[itemIndex];
              const isCenter = offset === 0;
              const hasFailed = Boolean(failedImages[item.id]);

              return (
                <div
                  key={`${item.id}-${offset}`}
                  className={`bioweb-refs-slide ${
                    isCenter ? 'is-center' : offset < 0 ? 'is-left' : 'is-right'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isCenter) {
                        onSelectReference(item.id);
                      } else {
                        setActiveIndex(itemIndex);
                      }
                    }}
                    className="bioweb-refs-shot-btn"
                    aria-label={
                      isCenter
                        ? `${item.client} proje detaylarını incele`
                        : `${item.client} referansını öne getir`
                    }
                  >
                    <div className="bioweb-refs-shot-frame">
                      {!hasFailed ? (
                        <img
                          src={item.imageUrl}
                          alt={`${item.client} web sitesi önizlemesi`}
                          className="bioweb-refs-shot-img"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({...prev, [item.id]: true}))
                          }
                        />
                      ) : (
                        <div className="bioweb-refs-shot-fallback">
                          <span className="bioweb-kicker">{item.sector}</span>
                          <strong className="text-xl text-white font-medium">
                            {item.client}
                          </strong>
                          <span className="text-xs text-[#b9b8bb]">{item.domain}</span>
                        </div>
                      )}
                      <div className="bioweb-refs-shot-scrim" />
                      <div className="bioweb-refs-shot-badge">
                        <span className="bioweb-refs-shot-domain">{item.domain}</span>
                        <span className="bioweb-refs-shot-year">{item.year}</span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="bioweb-refs-active-bar">
            <div className="bioweb-refs-active-meta">
              <span className="bioweb-kicker m-0">{activeRef.sector}</span>
              <h3 className="bioweb-refs-active-name">{activeRef.client}</h3>
              <p className="bioweb-refs-active-desc">{activeRef.scope}</p>
            </div>

            <div className="bioweb-refs-active-actions">
              <div className="bioweb-refs-dots" role="tablist" aria-label="Referans seçici">
                {BIOWEB_REFERENCES.map((r, idx) => (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={r.client}
                    onClick={() => setActiveIndex(idx)}
                    className={`bioweb-refs-dot ${idx === activeIndex ? 'is-active' : ''}`}
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeRef.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bioweb-secondary-btn inline-flex items-center gap-2 no-underline"
                >
                  <span>Canlı Site</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectReference(activeRef.id)}
                  className="strata-modal-cta"
                >
                  <span>Proje Detayı</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
