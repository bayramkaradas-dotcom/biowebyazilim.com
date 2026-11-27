import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  immediate?: boolean;
}

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  durationMs = 2800,
  immediate = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let tween: gsap.core.Tween | null = null;
    const proxy = {val: 0};

    const startAnimation = () => {
      if (hasStarted.current) return;
      hasStarted.current = true;
      tween = gsap.to(proxy, {
        val: target,
        duration: Math.max(1.2, durationMs / 1000),
        ease: 'power2.out',
        onUpdate: () => {
          setValue(proxy.val);
        },
        onComplete: () => {
          setValue(target);
        },
      });
    };

    if (immediate) {
      startAnimation();
      return () => {
        tween?.kill();
      };
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      {threshold: 0.2},
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [target, durationMs, immediate]);

  const formatted =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
