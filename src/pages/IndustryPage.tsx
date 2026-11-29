import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AmbientBackground } from '../components/AmbientBackground';
import { IndustrySwitcherBar } from '../components/IndustrySwitcherBar';
import { IndustryConfig } from '../demo/demoTypes';
import { useLanguage } from '../i18n/LanguageContext';
import { INDUSTRY_ICONS } from '../utils/icons';
import { useMotionProfile } from '../utils/motion';

const InteractiveDemoWorkspace = lazy(() => import('../demo/InteractiveDemoWorkspace'));
const HowItWorksSection = lazy(() => import('../sections/HowItWorksSection'));
const GetAppSection = lazy(() => import('../sections/GetAppSection'));
const CtaSection = lazy(() => import('../sections/CtaSection'));
const TeamSection = lazy(() => import('../sections/TeamSection'));

const WorkspaceFallback = () => (
  <div className="mt-10 min-h-[760px] flex items-center justify-center" aria-hidden="true">
    <div className="w-[340px] h-[660px] rounded-[3rem] border border-[var(--border)] bg-[var(--card)] opacity-60" />
  </div>
);

const SectionFallback = () => <div className="min-h-[320px]" aria-hidden="true" />;

interface IndustryPageProps {
  industry: IndustryConfig;
  onNavigate: (path: string) => void;
  transitionSlug?: string | null;
}

export const IndustryPage: React.FC<IndustryPageProps> = React.memo(
  ({ industry, onNavigate, transitionSlug }) => {
    const { lang, pick } = useLanguage();
    const { isLiteMode } = useMotionProfile();
    const Icon = INDUSTRY_ICONS[industry.icon];
    const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';

    const heroSectionRef = useRef<HTMLElement | null>(null);
    const [heroInView, setHeroInView] = useState(true);

    useEffect(() => {
      if (isLiteMode) {
        setHeroInView(true);
        return;
      }
      const el = heroSectionRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        ([entry]) => setHeroInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [isLiteMode]);

    return (
      <div key={industry.slug} className="pt-16">
        {/* Industry Switcher Bar */}
        <IndustrySwitcherBar
          activeSlug={industry.slug}
          onSelectIndustry={onNavigate}
        />

        {/* Industry Hero + Live Interactive Demo Section */}
        <section
          ref={heroSectionRef}
          id="demo"
          aria-labelledby="industry-demo-heading"
          className="relative overflow-hidden"
        >
          <AmbientBackground
            inView={heroInView}
            variant="industry"
            industrySlug={industry.slug}
          />

          <div className="viaara-container relative pt-10 pb-14 md:pt-14 md:pb-24">
            <div className="max-w-3xl mx-auto text-center">
              <p
                className={`hero-enter inline-flex items-center gap-2 text-[13px] font-semibold text-primary ${labelStyle}`}
                style={{ animationDelay: '0ms' }}
              >
                <span
                  style={
                    !isLiteMode && transitionSlug === industry.slug
                      ? { viewTransitionName: 'industry-icon-hero' }
                      : undefined
                  }
                  className="inline-flex items-center justify-center"
                >
                  <Icon className="size-4 shrink-0" />
                </span>
                <span>{pick(industry.hero.label.ar, industry.hero.label.en)}</span>
                <span className="text-muted-foreground opacity-50" aria-hidden="true">
                  ·
                </span>
                <span className="text-muted-foreground">
                  {pick(industry.name.ar, industry.name.en)}
                </span>
              </p>

              <h1
                id="industry-demo-heading"
                className="hero-enter mt-4 text-balance text-[length:clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.18] text-foreground"
                style={{
                  animationDelay: isLiteMode ? '0ms' : '60ms',
                  ...(!isLiteMode && transitionSlug === industry.slug
                    ? { viewTransitionName: 'industry-title-hero' }
                    : {}),
                }}
              >
                {pick(industry.hero.title.ar, industry.hero.title.en)}{' '}
                <span className="text-gradient-industry text-gradient-shimmer">
                  {pick(industry.hero.highlight.ar, industry.hero.highlight.en)}
                </span>
              </h1>

              <p
                className="hero-enter mx-auto mt-4 max-w-[65ch] text-[16px] sm:text-[18px] text-muted-foreground"
                style={{ animationDelay: isLiteMode ? '0ms' : '120ms' }}
              >
                {pick(industry.hero.description.ar, industry.hero.description.en)}
              </p>
            </div>

            <Suspense fallback={<WorkspaceFallback />}>
              <InteractiveDemoWorkspace industry={industry} />
            </Suspense>
          </div>
        </section>

        {/* Short 3-Step How It Works */}
        <Suspense fallback={<SectionFallback />}>
          <HowItWorksSection altSurface />
        </Suspense>

        {/* Download the App */}
        <Suspense fallback={<SectionFallback />}>
          <GetAppSection />
        </Suspense>

        {/* Tailored Industry CTA */}
        <Suspense fallback={<SectionFallback />}>
          <CtaSection altSurface industryName={pick(industry.name.ar, industry.name.en)} />
        </Suspense>

        {/* Compact Team Section above Footer */}
        <Suspense fallback={<SectionFallback />}>
          <TeamSection variant="compact" />
        </Suspense>
      </div>
    );
  }
);

export default IndustryPage;
