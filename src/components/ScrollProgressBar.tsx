import React, { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface ScrollProgressBarProps {
  navigationTick?: number;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ navigationTick = 0 }) => {
  const { isRtl } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(next);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (navigationTick <= 0) return;
    setSweeping(true);
    const timer = window.setTimeout(() => {
      setSweeping(false);
    }, 460);
    return () => window.clearTimeout(timer);
  }, [navigationTick]);

  return (
    <>
      {/* Continuous Reading Scroll Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] overflow-hidden"
      >
        <div
          className={`h-full w-full bg-primary transition-transform duration-75 ease-out ${
            isRtl ? 'origin-right' : 'origin-left'
          }`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Top Accent Sweep During Route Navigation (300-500ms) */}
      {sweeping && (
        <div
          key={navigationTick}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2.5px] overflow-hidden"
        >
          <div
            className={`nav-progress-sweep h-full w-full bg-primary ${
              isRtl ? 'origin-right' : 'origin-left'
            }`}
          />
        </div>
      )}
    </>
  );
};
