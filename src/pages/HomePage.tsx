import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { AmbientBackground } from '../components/AmbientBackground';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { IndustryMarquee } from '../components/IndustryMarquee';
import { Reveal } from '../components/Reveal';
import { INDUSTRIES } from '../data/industries';
import { useLanguage } from '../i18n/LanguageContext';
import { AboutSection } from '../sections/AboutSection';
import { CtaSection } from '../sections/CtaSection';
import { GetAppSection } from '../sections/GetAppSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { TeamSection } from '../sections/TeamSection';
import { INDUSTRY_ICONS } from '../utils/icons';

interface HomePageProps {
  onNavigate: (path: string) => void;
  transitionSlug?: string | null;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, transitionSlug }) => {
  const { lang, isRtl, pick } = useLanguage();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [canHoverPointer, setCanHoverPointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fineHover = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    setCanHoverPointer(Boolean(fineHover));

    const el = heroSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCardPointerMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!canHoverPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section ref={heroSectionRef} className="relative overflow-hidden border-b border-[var(--border)]">
        <AmbientBackground inView={heroInView} variant="home" />

        <div className="viaara-container relative py-16 md:py-24 text-center">
          <p
            className={`hero-enter inline-flex items-center gap-2 text-[13px] font-semibold text-primary ${labelStyle}`}
            style={{ animationDelay: '0ms' }}
          >
            <Sparkles className="size-4 shrink-0" />
            <span>
              {pick(
                'منصة واحدة تتكيّف مع تشغيل 9 قطاعات أعمال في مصر',
                'One Workspace App Built to Adapt to Any Industry'
              )}
            </span>
          </p>

          <h1
            className="hero-enter mx-auto mt-4 max-w-4xl text-balance text-[length:var(--text-hero)] font-bold leading-[1.15] text-foreground"
            style={{ animationDelay: '90ms' }}
          >
            {pick('نظام تشغيل ومهام موحّد', 'A Smart Workspace App That')}{' '}
            <span className="text-gradient-brand text-gradient-shimmer">
              {pick('يتشكّل حسب طبيعة عملك.', 'Adapts to Your Industry.')}
            </span>
          </h1>

          <p
            className="hero-enter mx-auto mt-6 max-w-[65ch] text-[16px] sm:text-[18px] text-muted-foreground"
            style={{ animationDelay: '180ms' }}
          >
            {pick(
              'اختر قطاعك من البطاقات أدناه لتجربة نموذج تفاعلي حي يعرض المهام الميدانية، الموافقات، محادثة الفريق، ومؤشرات الأداء اللحظية بلغة قطاعك.',
              'Pick your industry below to launch a live interactive workspace demo with realistic tasks, checklists, team chat, and dynamic Team IQ analytics.'
            )}
          </p>

          <div
            className="hero-enter mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '270ms' }}
          >
            <a href="#industries" className="btn-primary">
              <Layers className="size-4" />
              <span>{pick('استكشف القطاعات الـ 9', 'Explore 9 Industries')}</span>
              <DirectionalArrow className="size-4" />
            </a>

            <a href="#contact" className="btn-secondary">
              <span>{pick('تواصل مع فريق المبيعات', 'Book a Live Demo')}</span>
            </a>
          </div>
        </div>

        <IndustryMarquee onNavigate={onNavigate} />
      </section>

      {/* Industry Switcher Grid */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="section-divider-glow scroll-mt-24 section-surface-alt"
      >
        <div className="viaara-container viaara-section">
          <Reveal className="max-w-2xl mx-auto text-center">
            <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
              {pick('اختر قطاعك للتجربة الحية', 'Interactive Industry Demos')}
            </p>
            <h2
              id="industries-heading"
              className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {pick('نفس القوة التشغيلية،', 'One platform,')}{' '}
              <span className="text-gradient-brand">
                {pick('مصممة لتفاصيل 9 قطاعات.', '9 tailored live experiences.')}
              </span>
            </h2>
            <p className="mt-4 max-w-[65ch] mx-auto text-[16px] text-muted-foreground">
              {pick(
                'كل بطاقة تفتح تجربة هاتف تفاعلية كاملة بمسميات وسير عمل ومؤشرات حقيقية لقطاعك.',
                'Each card opens an interactive mobile workspace tailored with real workflows and KPIs.'
              )}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch text-start">
            {INDUSTRIES.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[industry.icon];
              return (
                <Reveal key={industry.slug} variant="card" delayMs={idx * 70} className="h-full">
                  <a
                    href={`/${industry.slug}`}
                    onMouseMove={handleCardPointerMove}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${industry.slug}`);
                    }}
                    className="viaara-card viaara-card-interactive spotlight-card group h-full p-6 cursor-pointer flex flex-col justify-between gap-6"
                  >
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          style={
                            transitionSlug === industry.slug
                              ? { viewTransitionName: 'industry-icon-hero' }
                              : undefined
                          }
                          className="size-12 rounded-[var(--radius-md)] flex items-center justify-center border border-[var(--border-accent)] bg-[var(--accent-soft)] text-primary shrink-0 transition-transform duration-200 group-hover:scale-105"
                        >
                          <Icon className="size-6 stroke-[1.75]" />
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary">
                          <span>{pick('تجربة حية', 'Launch Demo')}</span>
                          <DirectionalArrow className="size-4 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </span>
                      </div>

                      <div>
                        <h3
                          style={
                            transitionSlug === industry.slug
                              ? { viewTransitionName: 'industry-title-hero' }
                              : undefined
                          }
                          className="text-[19px] font-bold text-foreground leading-[1.3]"
                        >
                          {pick(industry.name.ar, industry.name.en)}
                        </h3>
                        <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                          {pick(industry.shortDesc.ar, industry.shortDesc.en)}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between pt-4 border-t border-[var(--border)] text-[13px] text-muted-foreground">
                      <span dir="ltr">/{industry.slug}</span>
                      <span className="tabular-nums">
                        <AnimatedNumber value={industry.tasks.length} durationMs={800} />{' '}
                        {pick('مهام جاهزة', 'ready workflows')}
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Viaara Tech Section */}
      <AboutSection />

      {/* 3-Step How It Works */}
      <HowItWorksSection altSurface />

      {/* Download the App */}
      <GetAppSection />

      {/* Full Team Section */}
      <TeamSection variant="full" altSurface />

      {/* CTA */}
      <CtaSection />
    </div>
  );
};
