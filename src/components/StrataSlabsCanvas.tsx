import {useEffect, useRef, useState} from 'react';
import {
  mountStrataSlabsScene,
  type SlabFocusMode,
  type StrataSceneController,
} from '../three/strataSlabsScene';

const STILL_ARTWORK_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/782a4a52-4c1e-4471-bb0c-aa232927f4a6.webp';

interface StrataSlabsCanvasProps {
  reducedMotion: boolean;
  focusMode: SlabFocusMode;
}

export function StrataSlabsCanvas({reducedMotion, focusMode}: StrataSlabsCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<StrataSceneController | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  // Sync focus mode without re-creating the WebGL canvas
  useEffect(() => {
    controllerRef.current?.setFocusMode(focusMode);
  }, [focusMode]);

  useEffect(() => {
    if (reducedMotion || webglFailed) return;
    const container = mountRef.current;
    if (!container) return;

    let controller: StrataSceneController | null = null;
    try {
      controller = mountStrataSlabsScene(container, () => {
        setWebglFailed(true);
      });
      controllerRef.current = controller;
    } catch {
      setWebglFailed(true);
      return;
    }

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const {width, height} = entry.contentRect;
        controller?.resize(width, height);
      }
    });
    ro.observe(container);

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      controller?.setPointerTarget(nx, ny);
    };
    window.addEventListener('pointermove', handlePointerMove, {passive: true});

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      ro.disconnect();
      controller?.dispose();
      controllerRef.current = null;
    };
  }, [reducedMotion, webglFailed]);

  if (reducedMotion || webglFailed) {
    return (
      <div className="strata-artwork-fallback" aria-label="Bioweb Yazılım katmanlı dijital mimari">
        {!imgFailed ? (
          <img
            src={STILL_ARTWORK_URL}
            alt="Bioweb Yazılım dört katmanlı izometrik cam veri ve yazılım mimarisi"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="strata-artwork-still"
          />
        ) : (
          <div className="strata-svg-fallback" aria-hidden="true">
            <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
              <defs>
                <linearGradient id="slabTeal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9ff0ec" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#6f5adc" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="slabViolet" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6f5adc" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#4d19b1" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3].map((idx) => (
                <polygon
                  key={idx}
                  points="200,45 330,110 200,175 70,110"
                  transform={`translate(0, ${idx * 48})`}
                  fill={idx < 2 ? 'url(#slabTeal)' : 'url(#slabViolet)'}
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="strata-webgl-mount"
      aria-label="Interactive 3D view of Strata AI four-layer glass data architecture"
    />
  );
}
