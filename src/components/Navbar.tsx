import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, LayoutGrid, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INDUSTRY_SUMMARIES } from '../data/industryIndex';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { INDUSTRY_ICONS } from '../utils/icons';
import { scrollToSectionWithHighlight, useMotionProfile } from '../utils/motion';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = React.memo(({ currentPath, onNavigate }) => {
  const { lang, setLang, pick } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { prefersReducedMotion, isLiteMode } = useMotionProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('');
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = currentPath === '/';
  const activeIndustry = useMemo(
    () => INDUSTRY_SUMMARIES.find((ind) => `/${ind.slug}` === currentPath),
    [currentPath]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;
    const sync = () => {
      rafId = null;
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setActiveHash('');
    setSwitcherOpen(false);
    setMobileMenuOpen(false);
    setHoveredNavId(null);
  }, [currentPath]);

  useEffect(() => {
    if (!switcherOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSwitcherOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [switcherOpen]);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
      if (target.startsWith('#')) {
        e.preventDefault();
        setActiveHash(target);
        setMobileMenuOpen(false);
        setSwitcherOpen(false);
        const id = target.slice(1);
        scrollToSectionWithHighlight(id, prefersReducedMotion || isLiteMode);
        return;
      }
      e.preventDefault();
      setActiveHash('');
      setMobileMenuOpen(false);
      setSwitcherOpen(false);
      onNavigate(target);
    },
    [onNavigate, prefersReducedMotion, isLiteMode]
  );

  const navItems = useMemo(() => {
    const items: { id: string; href: string; label: string; isActive: boolean }[] = [
      {
        id: 'overview',
        href: '/',
        label: pick('الرئيسية', 'Overview'),
        isActive: isHome && !activeHash,
      },
    ];
    if (isHome) {
      items.push({
        id: 'about',
        href: '#about',
        label: pick('عن فيارا تك', 'About'),
        isActive: activeHash === '#about',
      });
    }
    items.push({
      id: 'workflow',
      href: '#workflow',
      label: pick('كيف يعمل', 'How it works'),
      isActive: activeHash === '#workflow',
    });
    items.push({
      id: 'get-app',
      href: '#get-app',
      label: pick('حمّل التطبيق', 'Download'),
      isActive: activeHash === '#get-app',
    });
    if (isHome) {
      items.push({
        id: 'team',
        href: '#team',
        label: pick('فريق العمل', 'Team'),
        isActive: activeHash === '#team',
      });
    } else {
      items.push({
        id: 'demo',
        href: '#demo',
        label: pick('التجربة الحية', 'Live Demo'),
        isActive: activeHash === '#demo' || !activeHash,
      });
    }
    return items;
  }, [isHome, activeHash, pick]);

  const activeNavId =
    hoveredNavId ?? navItems.find((item) => item.isActive)?.id ?? navItems[0]?.id;

  const mobileLinks = useMemo(
    () => [
      { href: '/', label: pick('جميع القطاعات', 'All Industries') },
      ...(isHome ? [{ href: '#about', label: pick('عن فيارا تك', 'About Viaara Tech') }] : []),
      { href: '#workflow', label: pick('كيف يعمل', 'How it works') },
      ...(isHome ? [{ href: '#team', label: pick('فريق العمل', 'Team') }] : []),
      { href: '#get-app', label: pick('حمّل التطبيق', 'Download') },
    ],
    [isHome, pick]
  );

  const headerScrolledClass = scrolled
    ? isLiteMode
      ? 'bg-[var(--background)] border-[var(--border)] shadow-[var(--shadow-nav)]'
      : 'bg-[var(--glass-bg)] backdrop-blur-xl border-[var(--border)] shadow-[var(--shadow-nav)]'
    : 'bg-transparent border-transparent';

  const drawerBgClass = isLiteMode
    ? 'bg-[var(--background)]'
    : 'bg-[var(--glass-bg)] backdrop-blur-xl';

  return (
    <header
      className={`vt-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ease-out ${headerScrolledClass}`}
    >
      <div className="viaara-container flex h-16 items-center justify-between gap-4">
        {/* Brand Logo (above-the-fold priority image) */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label={pick('فيارا تك — الرئيسية', 'Viaara Tech Home')}
          className="flex items-center shrink-0 rounded-[var(--radius-sm)]"
        >
          <picture>
            <source
              srcSet="/brand/viaara-logo-160.webp 1x, /brand/viaara-logo-320.webp 2x"
              type="image/webp"
            />
            <img
              src="/brand/viaara-logo-160.png"
              alt="Viaara Tech"
              width={160}
              height={59}
              fetchPriority="high"
              decoding="async"
              className="brand-logo-img h-9 w-auto object-contain"
            />
          </picture>
        </a>

        {/* Primary Single-Line Text Navigation + Industry Switcher */}
        <div className="hidden lg:flex items-center gap-6">
          <nav
            aria-label={pick('التنقل الرئيسي', 'Main navigation')}
            onMouseLeave={() => setHoveredNavId(null)}
          >
            <ul className="flex items-center gap-6 text-[14px]">
              {navItems.map((item) => {
                const showIndicator = activeNavId === item.id;
                return (
                  <li key={item.id} className="relative">
                    <a
                      href={item.href}
                      onMouseEnter={() => setHoveredNavId(item.id)}
                      onFocus={() => setHoveredNavId(item.id)}
                      onBlur={() => setHoveredNavId(null)}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`relative inline-flex items-center whitespace-nowrap shrink-0 py-2 font-medium transition-colors duration-150 ${
                        item.isActive
                          ? 'text-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <span>{item.label}</span>
                      {showIndicator && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          aria-hidden="true"
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-primary"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Compact Industry Switcher Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              aria-expanded={switcherOpen}
              aria-haspopup="menu"
              className={`min-h-[44px] inline-flex items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeIndustry
                  ? 'border-[var(--border-accent)] bg-card text-primary'
                  : 'border-[var(--border)] bg-card text-foreground hover:border-[var(--border-hover)]'
              }`}
            >
              <LayoutGrid className="size-4 text-primary shrink-0" />
              <span>
                {activeIndustry
                  ? pick(activeIndustry.name.ar, activeIndustry.name.en)
                  : pick('القطاعات', 'Industries')}
              </span>
              <ChevronDown
                className={`size-4 text-muted-foreground transition-transform duration-200 ${
                  switcherOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {switcherOpen && (
                <motion.div
                  role="menu"
                  aria-label={pick('قائمة القطاعات', 'Industries menu')}
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute end-0 mt-2 w-64 origin-top-right rtl:origin-top-left rounded-[var(--radius-lg)] border border-[var(--border-hover)] bg-popover p-2 shadow-[var(--shadow-card-hover)] z-50 text-start"
                >
                  <a
                    role="menuitem"
                    href="/"
                    onClick={(e) => handleLinkClick(e, '/')}
                    className={`flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                      isHome
                        ? 'bg-[var(--surface-active)] text-primary'
                        : 'text-foreground hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <span>{pick('جميع القطاعات الـ 9', 'All 9 Industries')}</span>
                  </a>
                  <div className="my-1.5 border-t border-[var(--border)]" />
                  <div className="max-h-72 overflow-y-auto space-y-0.5">
                    {INDUSTRY_SUMMARIES.map((ind) => {
                      const Icon = INDUSTRY_ICONS[ind.icon];
                      const selected = activeIndustry?.slug === ind.slug;
                      return (
                        <a
                          key={ind.slug}
                          role="menuitem"
                          href={`/${ind.slug}`}
                          onClick={(e) => handleLinkClick(e, `/${ind.slug}`)}
                          className={`flex items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-[13px] transition-colors ${
                            selected
                              ? 'bg-[var(--accent-soft)] text-primary font-bold'
                              : 'text-muted-foreground hover:text-foreground hover:bg-[var(--surface-hover)]'
                          }`}
                        >
                          <Icon className="size-4 text-primary shrink-0" />
                          <span className="truncate">{pick(ind.name.ar, ind.name.en)}</span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? pick('التبديل إلى الوضع الفاتح', 'Switch to light mode')
                : pick('التبديل إلى الوضع الداكن', 'Switch to dark mode')
            }
            aria-pressed={theme === 'light'}
            title={
              theme === 'dark'
                ? pick('الوضع الفاتح', 'Light mode')
                : pick('الوضع الداكن', 'Dark mode')
            }
            className="relative grid size-11 place-items-center rounded-[var(--radius-md)] border border-[var(--border)] bg-card text-foreground transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0 overflow-hidden"
          >
            <Sun
              className={`size-[18px] text-primary transition-all duration-300 ease-out ${
                theme === 'dark'
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-0 opacity-0'
              }`}
              aria-hidden="true"
            />
            <Moon
              className={`size-[18px] text-primary absolute transition-all duration-300 ease-out ${
                theme === 'light'
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-90 scale-0 opacity-0'
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            aria-label={pick('تبديل اللغة إلى الإنجليزية', 'Switch language to Arabic')}
            aria-pressed={lang === 'en'}
            dir="ltr"
            className="min-h-[44px] inline-flex items-center justify-center gap-1 rounded-[var(--radius-md)] border border-[var(--border)] bg-card px-2.5 py-1.5 text-[13px] font-semibold transition-colors duration-150 hover:border-[var(--border-hover)] cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span
              className={`rounded-[8px] px-2 py-1 transition-colors duration-150 ${
                lang === 'ar' ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground'
              }`}
            >
              عربي
            </span>
            <span
              className={`rounded-[8px] px-2 py-1 transition-colors duration-150 ${
                lang === 'en' ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground'
              }`}
            >
              EN
            </span>
          </button>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="btn-primary !hidden md:!inline-flex !h-11 !px-5 !text-[13px]"
          >
            {pick('احجز عرضاً', 'Book a Demo')}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? pick('إغلاق القائمة', 'Close menu') : pick('فتح القائمة', 'Open menu')
            }
            className="grid size-11 place-items-center rounded-[var(--radius-md)] border border-[var(--border)] bg-card lg:hidden text-foreground cursor-pointer"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={pick('قائمة الجوال', 'Mobile navigation')}
          className={`border-t border-[var(--border)] px-4 pb-5 pt-3 lg:hidden ${drawerBgClass} text-start shadow-[var(--shadow-nav)]`}
        >
          <ul className="flex flex-col space-y-1">
            {mobileLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-3 text-[15px] font-medium text-foreground hover:bg-[var(--surface-hover)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 pt-3 border-t border-[var(--border)]">
            <p className="px-3 mb-2 text-[13px] font-semibold text-muted-foreground">
              {pick('اختر القطاع', 'Switch Industry')}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {INDUSTRY_SUMMARIES.map((ind) => {
                const Icon = INDUSTRY_ICONS[ind.icon];
                const selected = activeIndustry?.slug === ind.slug;
                return (
                  <a
                    key={ind.slug}
                    href={`/${ind.slug}`}
                    onClick={(e) => handleLinkClick(e, `/${ind.slug}`)}
                    className={`flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] px-3 text-[13px] transition-colors ${
                      selected
                        ? 'bg-[var(--accent-soft)] text-primary font-bold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <Icon className="size-4 text-primary shrink-0" />
                    <span className="truncate">{pick(ind.name.ar, ind.name.en)}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="btn-primary w-full"
            >
              {pick('احجز عرضاً تجريبياً', 'Book a Demo')}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
});
