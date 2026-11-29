import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { INDUSTRY_SUMMARIES } from '../data/industryIndex';
import { useLanguage } from '../i18n/LanguageContext';
import { ZEKY_APP_LINKS } from '../sections/GetAppSection';
import { Reveal } from './Reveal';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = React.memo(({ onNavigate }) => {
  const { lang, pick } = useLanguage();

  return (
    <footer className="section-divider-glow section-cv bg-background">
      <Reveal>
        <div className="viaara-container py-12 space-y-8 text-start">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.15fr_1.45fr_1fr_0.85fr] md:items-start">
            {/* Brand + Short Tagline */}
            <div className="space-y-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                aria-label={pick('فيارا تك — الرئيسية', 'Viaara Tech Home')}
                className="inline-flex items-center rounded-[var(--radius-sm)]"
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
                    loading="lazy"
                    decoding="async"
                    className="brand-logo-img h-9 w-auto object-contain"
                  />
                </picture>
              </a>
              <p className="max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground">
                {pick(
                  'منصة موحدة لإدارة فرق العمل، المهام الميدانية، ومؤشرات الأداء عبر مختلف قطاعات الأعمال.',
                  'A unified workspace platform for field operations, team alignment, and live KPIs.'
                )}
              </p>
            </div>

            {/* Industry Links */}
            <div>
              <p className="text-[13px] font-semibold text-foreground mb-3">
                {pick('القطاعات المتاحة', 'Industry Demos')}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
                {INDUSTRY_SUMMARIES.map((ind) => (
                  <a
                    key={ind.slug}
                    href={`/${ind.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${ind.slug}`);
                    }}
                    className="link-underline w-fit min-h-[36px] hover:text-primary transition-colors duration-150"
                  >
                    {pick(ind.name.ar, ind.name.en)}
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Contact */}
            <div className="space-y-2.5 text-[13px]">
              <p className="text-[13px] font-semibold text-foreground mb-3">
                {pick('تواصل مباشر', 'Contact')}
              </p>
              <a
                href="mailto:info@viaara-tech.com"
                className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                <Mail className="size-4 text-primary shrink-0" />
                <span dir="ltr">info@viaara-tech.com</span>
              </a>
              <a
                href="tel:+201000843003"
                className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                <Phone className="size-4 text-primary shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  +20 1000 843 003
                </span>
              </a>
              <a
                href="tel:+201000615819"
                className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
              >
                <Phone className="size-4 text-primary shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  +20 1000 615 819
                </span>
              </a>
            </div>

            {/* Zeky App Links */}
            <div className="text-[13px]">
              <p className="text-[13px] font-semibold text-foreground mb-3">
                {lang === 'ar' ? (
                  <>
                    تطبيق <bdi dir="ltr">Zeky</bdi>
                  </>
                ) : (
                  'Zeky App'
                )}
              </p>
              <ul className="flex flex-col items-start gap-1.5">
                {ZEKY_APP_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.key}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline w-fit min-h-[36px] gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-150"
                      >
                        <Icon className="size-4 text-primary shrink-0" />
                        <span>
                          {item.isLtrLabel ? (
                            <bdi dir="ltr">{pick(item.footerAr, item.footerEn)}</bdi>
                          ) : (
                            pick(item.footerAr, item.footerEn)
                          )}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-muted-foreground">
            <p>
              {pick(
                '© 2026 فيارا تك (VIAARA TECH). جميع الحقوق محفوظة.',
                '© 2026 VIAARA TECH. All rights reserved.'
              )}
            </p>
            <a href="#contact" className="link-underline text-primary font-semibold py-1">
              {pick('احجز عرضاً مخصصاً', 'Request a Custom Demo')}
            </a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
});

export default Footer;
