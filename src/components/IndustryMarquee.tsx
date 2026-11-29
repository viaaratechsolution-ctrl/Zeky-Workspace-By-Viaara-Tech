import React, { useEffect, useRef, useState } from 'react';
import { INDUSTRIES } from '../data/industries';
import { useLanguage } from '../i18n/LanguageContext';
import { INDUSTRY_ICONS } from '../utils/icons';

interface IndustryMarqueeProps {
  onNavigate: (path: string) => void;
}

export const IndustryMarquee: React.FC<IndustryMarqueeProps> = ({ onNavigate }) => {
  const { pick } = useLanguage();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const renderItem = (slug: string, iconKey: keyof typeof INDUSTRY_ICONS, label: string, keyPrefix: string) => {
    const Icon = INDUSTRY_ICONS[iconKey];
    return (
      <a
        key={`${keyPrefix}-${slug}`}
        href={`/${slug}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(`/${slug}`);
        }}
        className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-3.5 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:border-[var(--border-accent)] transition-colors duration-150 whitespace-nowrap"
      >
        <Icon className="size-4 text-primary shrink-0" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div
      ref={wrapperRef}
      data-ambient-paused={inView ? 'false' : 'true'}
      aria-label={pick('شريط القطاعات المدعومة', 'Supported industries strip')}
      className="marquee-wrapper relative overflow-hidden border-t border-[var(--border)] bg-[var(--card-subtle)] py-3"
    >
      <div className="marquee-track flex items-center gap-3 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:w-full motion-reduce:px-4">
        {INDUSTRIES.map((ind) =>
          renderItem(ind.slug, ind.icon, pick(ind.name.ar, ind.name.en), 'a')
        )}
        <div className="flex items-center gap-3 motion-reduce:hidden" aria-hidden="true">
          {INDUSTRIES.map((ind) =>
            renderItem(ind.slug, ind.icon, pick(ind.name.ar, ind.name.en), 'b')
          )}
        </div>
      </div>
    </div>
  );
};
