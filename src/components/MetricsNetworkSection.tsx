import {MapPin} from 'lucide-react';
import {AnimatedCounter} from './AnimatedCounter';

export function MetricsNetworkSection() {
  return (
    <section className="bioweb-metrics-section" aria-labelledby="bioweb-metrics-heading">
      <div className="bioweb-metrics-left">
        <h2 id="bioweb-metrics-heading" className="bioweb-metrics-title">
          2005&apos;ten Beri
          <br />
          Bioweb Yazılım
        </h2>
        <p className="bioweb-metrics-lead">
          2005 yılından bu yana İzmir merkezli ekibimizle Türkiye ve uluslararası pazardaki işletmeler için 360 derece dijital dönüşüm ve yazılım hizmeti sunuyoruz.
        </p>

        <div className="bioweb-counters-grid">
          <div className="bioweb-counter-cell">
            <span className="bioweb-counter-num">
              <AnimatedCounter target={20} prefix="+" durationMs={2600} />
            </span>
            <span className="bioweb-counter-label">
              Yıllık Tecrübe
              <br />
              (2005&apos;ten Beri)
            </span>
          </div>

          <div className="bioweb-counter-cell">
            <span className="bioweb-counter-num">
              <AnimatedCounter target={500} prefix="+" durationMs={3100} />
            </span>
            <span className="bioweb-counter-label">
              Kurumsal Web
              <br />
              &amp; Özel Yazılım
            </span>
          </div>

          <div className="bioweb-counter-divider" aria-hidden="true" />

          <div className="bioweb-counter-cell">
            <span className="bioweb-counter-num">
              <AnimatedCounter target={98} prefix="%" durationMs={2900} />
            </span>
            <span className="bioweb-counter-label">
              Müşteri
              <br />
              Memnuniyeti
            </span>
          </div>

          <div className="bioweb-counter-cell">
            <span className="bioweb-counter-num">
              <AnimatedCounter target={99.9} prefix="%" decimals={1} durationMs={3200} />
            </span>
            <span className="bioweb-counter-label">
              Kesintisiz Hizmet
              <br />
              &amp; Destek
            </span>
          </div>
        </div>
      </div>

      {/* Right side: dark glowing vector regional network map centered on Izmir / Turkey */}
      <div className="bioweb-metrics-map" aria-hidden="true">
        <svg viewBox="0 0 680 460" fill="none" className="bioweb-map-svg">
          <defs>
            <radialGradient id="mapGlow" cx="56%" cy="56%" r="52%">
              <stop offset="0%" stopColor="rgba(111, 90, 220, 0.32)" />
              <stop offset="50%" stopColor="rgba(63, 242, 153, 0.08)" />
              <stop offset="100%" stopColor="rgba(13, 12, 17, 0)" />
            </radialGradient>
            <pattern id="dotGrid" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.11)" />
            </pattern>
          </defs>

          <rect width="680" height="460" fill="url(#mapGlow)" />

          {/* Dotted Eurasia / Mediterranean silhouette mesh */}
          <path
            d="M120 140 C175 110, 245 88, 325 94 C395 98, 465 130, 540 120 C590 112, 635 140, 645 190 C650 245, 595 285, 535 280 C485 275, 455 245, 395 248 C345 252, 315 282, 260 278 C205 274, 145 245, 110 198 Z"
            fill="url(#dotGrid)"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
          <path
            d="M210 295 C270 282, 345 288, 410 315 C455 335, 485 380, 445 415 C385 435, 285 425, 220 385 C185 362, 178 312, 210 295 Z"
            fill="url(#dotGrid)"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
          />

          {/* Connection arcs radiating from İzmir */}
          <path
            d="M368 258 Q 275 170 184 156"
            stroke="rgba(159, 240, 236, 0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M368 258 Q 315 175 268 148"
            stroke="rgba(111, 90, 220, 0.45)"
            strokeWidth="1.5"
          />
          <path
            d="M368 258 Q 445 210 518 225"
            stroke="rgba(63, 242, 153, 0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Secondary regional nodes */}
          <circle cx="184" cy="156" r="5" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="268" cy="148" r="5" fill="#ffffff" fillOpacity="0.85" />
          <circle cx="518" cy="225" r="4.5" fill="#9ff0ec" fillOpacity="0.85" />

          {/* Primary İzmir hub */}
          <circle cx="368" cy="258" r="22" fill="rgba(63, 242, 153, 0.16)" />
          <circle cx="368" cy="258" r="7.5" fill="#ffffff" />
        </svg>

        <div className="bioweb-map-pill">
          <MapPin size={15} className="text-[#3ff299]" />
          <span>İzmir Merkez Ofis · 2005</span>
        </div>
      </div>
    </section>
  );
}
