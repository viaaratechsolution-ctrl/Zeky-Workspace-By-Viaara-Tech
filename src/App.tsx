import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { PageBackground } from './components/PageBackground';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { INDUSTRY_SUMMARIES, getIndustrySummaryBySlug } from './data/industryIndex';
import { getCachedIndustryBySlug, loadIndustryBySlug } from './data/loadIndustry';
import { IndustryConfig } from './demo/demoTypes';
import { useLanguage } from './i18n/LanguageContext';
import { HomePage } from './pages/HomePage';
import { supportsViewTransitions, useMotionProfile } from './utils/motion';
import { applyRouteSeo } from './utils/seo';

const IndustryPage = lazy(() => import('./pages/IndustryPage'));
const Footer = lazy(() => import('./components/Footer'));

function normalizePathname(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function getNavigationDirection(fromPath: string, toPath: string): 'forward' | 'backward' {
  if (fromPath === '/' && toPath !== '/') return 'forward';
  if (fromPath !== '/' && toPath === '/') return 'backward';
  const fromSlug = fromPath.slice(1);
  const toSlug = toPath.slice(1);
  const fromIdx = INDUSTRY_SUMMARIES.findIndex((ind) => ind.slug === fromSlug);
  const toIdx = INDUSTRY_SUMMARIES.findIndex((ind) => ind.slug === toSlug);
  if (fromIdx !== -1 && toIdx !== -1) {
    return toIdx >= fromIdx ? 'forward' : 'backward';
  }
  return 'forward';
}

const IndustryPageFallback = () => (
  <div className="pt-16 min-h-screen" aria-busy="true">
    <div className="viaara-container py-16 flex flex-col items-center gap-6">
      <div className="h-7 w-48 rounded-lg bg-[var(--card)] border border-[var(--border)]" />
      <div className="h-12 w-full max-w-xl rounded-xl bg-[var(--card)] border border-[var(--border)]" />
      <div className="h-[640px] w-[340px] rounded-[3rem] bg-[var(--card)] border border-[var(--border)]" />
    </div>
  </div>
);

export default function App() {
  const { dir, isRtl, lang, pick } = useLanguage();
  const { prefersReducedMotion, isLiteMode } = useMotionProfile();
  const minimalTransitions = prefersReducedMotion || isLiteMode;

  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');
  const [transitionSlug, setTransitionSlug] = useState<string | null>(null);
  const [navigationTick, setNavigationTick] = useState(0);
  const [langCrossfading, setLangCrossfading] = useState(false);

  const activeSlug = pathname === '/' ? '' : pathname.slice(1);
  const activeSummary = activeSlug ? getIndustrySummaryBySlug(activeSlug) : undefined;

  const [loadedIndustry, setLoadedIndustry] = useState<IndustryConfig | undefined>(() =>
    activeSummary ? getCachedIndustryBySlug(activeSummary.slug) : undefined
  );

  const navKeyRef = useRef<string>('init');
  const scrollMemoryRef = useRef<Map<string, number>>(new Map());
  const prevLangRef = useRef(lang);
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  useEffect(() => {
    if (!activeSummary) {
      setLoadedIndustry(undefined);
      return;
    }

    const cached = getCachedIndustryBySlug(activeSummary.slug);
    if (cached) {
      setLoadedIndustry(cached);
      return;
    }

    let cancelled = false;
    setLoadedIndustry(undefined);
    loadIndustryBySlug(activeSummary.slug).then((data) => {
      if (!cancelled) {
        setLoadedIndustry(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeSummary]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initialKey =
      (window.history.state && typeof window.history.state.navKey === 'string'
        ? window.history.state.navKey
        : null) || 'init';
    navKeyRef.current = initialKey;
    if (!window.history.state?.navKey) {
      window.history.replaceState({ ...(window.history.state || {}), navKey: initialKey }, '');
    }
  }, []);

  // Sync navigation direction attribute on <html> for View Transitions CSS
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.navDir = navDirection;
    }
  }, [navDirection]);

  // Smooth 200ms cross-fade when toggling AR/EN on desktop without unmounting interactive demo state
  useEffect(() => {
    if (prevLangRef.current === lang) return;
    prevLangRef.current = lang;
    if (minimalTransitions) return;
    setLangCrossfading(true);
    const timer = window.setTimeout(() => {
      setLangCrossfading(false);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [lang, minimalTransitions]);

  const navigate = useCallback(
    (nextPath: string) => {
      const targetPath = normalizePathname(nextPath);
      const currentPath = pathnameRef.current;
      if (targetPath === currentPath) {
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: minimalTransitions ? 'auto' : 'smooth' });
        }
        return;
      }

      const direction = getNavigationDirection(currentPath, targetPath);
      const targetSlug = targetPath === '/' ? '' : targetPath.slice(1);
      if (targetSlug && getIndustrySummaryBySlug(targetSlug)) {
        void loadIndustryBySlug(targetSlug);
      }
      const nextSlug = targetPath === '/' ? currentPath.slice(1) : targetSlug;
      const sharedSlug = nextSlug && getIndustrySummaryBySlug(nextSlug) ? nextSlug : null;

      if (typeof window !== 'undefined') {
        scrollMemoryRef.current.set(navKeyRef.current, window.scrollY);
        const nextNavKey = `nav-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const currentSearch = window.location.search;
        window.history.pushState({ navKey: nextNavKey }, '', `${targetPath}${currentSearch}`);
        navKeyRef.current = nextNavKey;
      }

      if (supportsViewTransitions() && !minimalTransitions) {
        document.documentElement.dataset.navDir = direction;
        flushSync(() => {
          setNavDirection(direction);
          setTransitionSlug(sharedSlug);
        });

        const doc = document as Document & {
          startViewTransition: (cb: () => void) => { finished: Promise<void> };
        };
        const vt = doc.startViewTransition(() => {
          flushSync(() => {
            setPathname(targetPath);
            setNavigationTick((t) => t + 1);
          });
          window.scrollTo({ top: 0, behavior: 'auto' });
        });
        vt.finished
          .catch(() => {})
          .finally(() => {
            setTransitionSlug(null);
          });
        return;
      }

      setNavDirection(direction);
      setTransitionSlug(null);
      setPathname(targetPath);
      setNavigationTick((t) => t + 1);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: minimalTransitions ? 'auto' : 'smooth' });
      }
    },
    [minimalTransitions]
  );

  // Restore previous scroll position on browser back/forward navigation
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const targetPath = normalizePathname(window.location.pathname);
      const targetKey =
        event.state && typeof event.state.navKey === 'string' ? event.state.navKey : 'init';
      scrollMemoryRef.current.set(navKeyRef.current, window.scrollY);
      const savedY = scrollMemoryRef.current.get(targetKey) ?? 0;
      navKeyRef.current = targetKey;

      const currentPath = pathnameRef.current;
      const targetSlug = targetPath === '/' ? '' : targetPath.slice(1);
      if (targetSlug && getIndustrySummaryBySlug(targetSlug)) {
        void loadIndustryBySlug(targetSlug);
      }
      const nextSlug = targetPath === '/' ? currentPath.slice(1) : targetSlug;
      const sharedSlug = nextSlug && getIndustrySummaryBySlug(nextSlug) ? nextSlug : null;

      if (supportsViewTransitions() && !minimalTransitions) {
        document.documentElement.dataset.navDir = 'backward';
        flushSync(() => {
          setNavDirection('backward');
          setTransitionSlug(sharedSlug);
        });

        const doc = document as Document & {
          startViewTransition: (cb: () => void) => { finished: Promise<void> };
        };
        const vt = doc.startViewTransition(() => {
          flushSync(() => {
            setPathname(targetPath);
            setNavigationTick((t) => t + 1);
          });
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
        vt.finished
          .catch(() => {})
          .finally(() => {
            setTransitionSlug(null);
          });
        return;
      }

      setNavDirection('backward');
      setTransitionSlug(null);
      setPathname(targetPath);
      setNavigationTick((t) => t + 1);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [minimalTransitions]);

  // Pause background/looping CSS animations when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncVisibility = () => {
      if (document.hidden) {
        document.documentElement.dataset.tabHidden = 'true';
      } else {
        delete document.documentElement.dataset.tabHidden;
      }
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const routeKey = activeSummary ? activeSummary.slug : 'home';
  const useNativeVT = supportsViewTransitions() && !minimalTransitions;

  // Apply dynamic per-route SEO meta tags & JSON-LD immediately from lightweight summary
  useEffect(() => {
    if (activeSummary) {
      applyRouteSeo({
        title: pick(activeSummary.seo.title.ar, activeSummary.seo.title.en),
        description: pick(activeSummary.seo.description.ar, activeSummary.seo.description.en),
        path: `/${activeSummary.slug}`,
        ogImage: activeSummary.seo.ogImage,
        lang,
        industryName: pick(activeSummary.name.ar, activeSummary.name.en),
      });
    } else {
      applyRouteSeo({
        title: pick(
          'Viaara Tech — منصة إدارة فرق العمل والعمليات الميدانية لجميع القطاعات',
          'Viaara Tech — Multi-Industry Team & Operations Workspace App'
        ),
        description: pick(
          'جرّب منصة فيارا تك تفاعلياً عبر 9 قطاعات أعمال في مصر: العقارات، الكافيهات، العيادات، الصالونات، المطاعم، المدارس، الفنادق، الصيانة، والبنوك.',
          'Explore Viaara Tech live across 9 Egyptian business sectors: Real Estate, Cafes, Clinics, Salons, Restaurants, Schools, Hotels, Facility Management, and Banking.'
        ),
        path: '/',
        ogImage: '/og/home.svg',
        lang,
      });
    }
  }, [activeSummary, lang, pick]);

  const dirSign = (isRtl ? -1 : 1) * (navDirection === 'forward' ? 1 : -1);
  const resolvedIndustry =
    activeSummary && loadedIndustry?.slug === activeSummary.slug ? loadedIndustry : undefined;

  const pageContent = activeSummary ? (
    resolvedIndustry ? (
      <Suspense fallback={<IndustryPageFallback />}>
        <IndustryPage
          industry={resolvedIndustry}
          onNavigate={navigate}
          transitionSlug={transitionSlug}
        />
      </Suspense>
    ) : (
      <IndustryPageFallback />
    )
  ) : (
    <HomePage onNavigate={navigate} transitionSlug={transitionSlug} />
  );

  return (
    <MotionConfig reducedMotion={isLiteMode ? 'always' : 'user'}>
      <div
        dir={dir}
        className="relative min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground overflow-x-clip"
      >
        <PageBackground industrySlug={activeSummary?.slug} />

        <ScrollProgressBar navigationTick={navigationTick} />
        <Navbar
          currentPath={activeSummary ? `/${activeSummary.slug}` : '/'}
          onNavigate={navigate}
        />

        <main className={`relative z-10 flex-1 ${langCrossfading ? 'lang-crossfade' : ''}`}>
          {useNativeVT ? (
            <div key={routeKey} className="vt-page-content">
              {pageContent}
            </div>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={routeKey}
                initial={
                  minimalTransitions
                    ? { opacity: 0 }
                    : { opacity: 0, y: 16, x: dirSign * 16 }
                }
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={
                  minimalTransitions
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, x: -dirSign * 14 }
                }
                transition={{
                  duration: minimalTransitions ? 0.15 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {pageContent}
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        <div className="relative z-10">
          <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
            <Footer onNavigate={navigate} />
          </Suspense>
        </div>
      </div>
    </MotionConfig>
  );
}
