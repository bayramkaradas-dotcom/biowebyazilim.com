import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowRight, ExternalLink, X} from 'lucide-react';
import {
  BIOWEB_REFERENCES,
  type ReferenceCategory,
  type ReferenceItem,
} from '../data/biowebData';

gsap.registerPlugin(ScrollTrigger);

interface ReferencesProjectsGridProps {
  onSelectReference: (id: string) => void;
}

const CATEGORY_FILTERS: {key: 'all' | ReferenceCategory; label: string}[] = [
  {key: 'all', label: `Tümü (${BIOWEB_REFERENCES.length})`},
  {key: 'eticaret', label: 'E-Ticaret'},
  {key: 'sanayi', label: 'Sanayi & Üretim'},
  {key: 'ticaret', label: 'Yapı & Ticaret'},
  {key: 'dernek', label: 'Dernek & Kurum'},
  {key: 'gida', label: 'Gıda & Restoran'},
];

export function ReferencesProjectsGrid({
  onSelectReference,
}: ReferencesProjectsGridProps) {
  const [filter, setFilter] = useState<'all' | ReferenceCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<ReferenceItem | null>(null);
  const [cursorActive, setCursorActive] = useState(false);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const lightboxPanelRef = useRef<HTMLDivElement | null>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  const filteredRefs = BIOWEB_REFERENCES.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  // Cursor-following "İncele" bubble (Kai Renn View 2)
  useEffect(() => {
    const bubble = bubbleRef.current;
    if (!bubble) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    quickXRef.current = gsap.quickTo(bubble, 'x', {
      duration: 0.48,
      ease: 'power3.out',
    });
    quickYRef.current = gsap.quickTo(bubble, 'y', {
      duration: 0.48,
      ease: 'power3.out',
    });

    const onMove = (e: MouseEvent) => {
      quickXRef.current?.(e.clientX - 32);
      quickYRef.current?.(e.clientY - 32);
    };

    window.addEventListener('mousemove', onMove, {passive: true});
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const bubble = bubbleRef.current;
    if (!bubble) return;
    gsap.to(bubble, {
      scale: cursorActive ? 1 : 0.6,
      opacity: cursorActive ? 1 : 0,
      duration: cursorActive ? 0.65 : 0.45,
      ease: 'power4.out',
    });
  }, [cursorActive]);

  // GSAP ScrollTrigger staggered entrance on grid tiles
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = Array.from(grid.querySelectorAll('.bioweb-proj-tile'));
    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        gsap.fromTo(
          card,
          {opacity: 0, y: 48},
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            delay: 0.12 + col * 0.08 + row * 0.06,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          },
        );
      });
    }, grid);

    return () => ctx.revert();
  }, [filter]);

  // Lightbox entrance + Esc handling
  useEffect(() => {
    if (!lightboxItem) return;
    const panel = lightboxPanelRef.current;
    if (panel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        panel,
        {opacity: 0, scale: 0.94, y: 20},
        {opacity: 1, scale: 1, y: 0, duration: 0.85, ease: 'expo.out'},
      );
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <div className="bioweb-subpage-stack">
      {/* Editorial Header inspired by Kai Renn View 2 */}
      <header className="bioweb-proj-header">
        <p className="bioweb-kicker mb-3">Referans İndeksi · 2005 – 2026</p>
        <h1 className="bioweb-proj-headline">
          <span>Seçkin Kurumsal Projeler </span>
          <span className="bioweb-proj-headline-serif">ve İnteraktif Web Çözümleri</span>
        </h1>
        <p className="bioweb-subpage-lead mx-auto mt-4 max-w-2xl">
          E-ticaret platformlarından sanayi kuruluşlarına, B2B bayilik portallerinden sivil toplum ağlarına kadar 10 seçkin canlı projemizi inceleyin.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex justify-center">
        <div className="bioweb-filter-bar" role="group" aria-label="Sektör filtresi">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setFilter(cat.key)}
              className={`bioweb-filter-btn ${filter === cat.key ? 'is-active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lens-Edged 3-Column 16:9 Showcase Grid */}
      <div className="bioweb-proj-lens-wrap">
        <div className="bioweb-proj-lens-top" aria-hidden="true" />
        <div ref={gridRef} className="bioweb-proj-grid">
          {filteredRefs.map((ref, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const hasFailed = Boolean(failedImages[ref.id]);

            return (
              <article key={ref.id} className="bioweb-proj-tile">
                <button
                  type="button"
                  onClick={() => setLightboxItem(ref)}
                  onMouseEnter={() => setCursorActive(true)}
                  onMouseLeave={() => setCursorActive(false)}
                  className="bioweb-proj-media-btn"
                  aria-label={`${ref.client} önizlemesini aç`}
                >
                  {!hasFailed ? (
                    <img
                      src={ref.imageUrl}
                      alt={`${ref.client} web sitesi önizlemesi`}
                      className="bioweb-proj-img"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [ref.id]: true}))
                      }
                    />
                  ) : (
                    <div className="bioweb-refs-shot-fallback">
                      <span className="bioweb-kicker">{ref.sector}</span>
                      <strong className="text-lg text-white">{ref.client}</strong>
                    </div>
                  )}

                  {/* Frosted top-left chip: "01  E-Ticaret" */}
                  <span className="bioweb-proj-chip">
                    <span>{indexLabel}</span>
                    <span aria-hidden="true" className="opacity-45">
                      {'  '}
                    </span>
                    <span>{ref.categoryLabel}</span>
                  </span>

                  <span className="bioweb-proj-domain-pill">{ref.domain}</span>
                </button>

                <div className="bioweb-proj-meta">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="bioweb-proj-title">{ref.client}</h2>
                      <p className="bioweb-proj-cat">
                        {ref.sector}, {ref.year}
                      </p>
                    </div>
                    <a
                      href={ref.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bioweb-proj-ext-link"
                      aria-label={`${ref.client} canlı sitesini aç`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  <p className="bioweb-proj-summary">{ref.summary}</p>

                  <div className="bioweb-proj-actions">
                    <button
                      type="button"
                      onClick={() => onSelectReference(ref.id)}
                      className="bioweb-inline-action"
                    >
                      Proje Detayını İncele <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="bioweb-proj-lens-bottom" aria-hidden="true" />
      </div>

      {/* Cursor-following "İncele" Bubble */}
      <div
        ref={bubbleRef}
        className="bioweb-cursor-bubble"
        aria-hidden="true"
      >
        İncele
      </div>

      {/* View 2 Frosted Lightbox Modal */}
      {lightboxItem && (
        <div
          className="bioweb-lightbox-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.client} önizleme`}
        >
          <div ref={lightboxPanelRef} className="bioweb-lightbox-panel">
            <div className="bioweb-lightbox-media">
              {!failedImages[lightboxItem.id] ? (
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.client}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="bioweb-refs-shot-fallback">
                  <strong className="text-2xl text-white">{lightboxItem.client}</strong>
                </div>
              )}
            </div>

            <div className="bioweb-lightbox-info">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="text-[17px] font-medium text-[#ededeb] m-0">
                    {lightboxItem.client}
                  </h2>
                  <span className="bioweb-serif-muted text-[15px]">
                    {lightboxItem.sector}, {lightboxItem.year}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="bioweb-sphere-close-pill"
                >
                  <X size={13} />
                  <span>Kapat</span>
                </button>
              </div>

              <p className="bioweb-lightbox-desc">{lightboxItem.summary}</p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-2">
                  {lightboxItem.techStack.map((t) => (
                    <span key={t} className="bioweb-sphere-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={lightboxItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bioweb-secondary-btn h-10 px-5 text-sm inline-flex items-center gap-2 no-underline"
                  >
                    <span>Canlı Site</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = lightboxItem.id;
                      setLightboxItem(null);
                      onSelectReference(targetId);
                    }}
                    className="strata-modal-cta h-10 px-5 text-sm"
                  >
                    <span>Proje Detay Sayfası</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
