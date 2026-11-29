import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  durationMs?: number;
  decimals?: number;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  suffix = '',
  durationMs = 1200,
  decimals = 0,
  className = '',
}) => {
  const { lang } = useLanguage();
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasEnteredRef = useRef(false);
  const currentValRef = useRef(0);
  const [display, setDisplay] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return value;
    }
    return 0;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animateTo = (target: number, duration: number) => {
      if (reducedMotion) {
        currentValRef.current = target;
        setDisplay(target);
        return;
      }

      const startVal = currentValRef.current;
      const startTime = performance.now();
      let frameId = 0;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        const next = startVal + (target - startVal) * eased;
        currentValRef.current = next;
        setDisplay(next);
        if (t < 1) {
          frameId = window.requestAnimationFrame(step);
        } else {
          currentValRef.current = target;
          setDisplay(target);
        }
      };

      frameId = window.requestAnimationFrame(step);
      return () => window.cancelAnimationFrame(frameId);
    };

    if (hasEnteredRef.current) {
      return animateTo(value, 420);
    }

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      hasEnteredRef.current = true;
      currentValRef.current = value;
      setDisplay(value);
      return;
    }

    let cleanupAnim: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            hasEnteredRef.current = true;
            observer.disconnect();
            cleanupAnim = animateTo(value, durationMs);
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cleanupAnim?.();
    };
  }, [value, durationMs]);

  const factor = Math.pow(10, decimals);
  const rounded = Math.round(display * factor) / factor;
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(rounded);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
};
