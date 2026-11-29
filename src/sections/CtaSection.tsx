import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

interface CtaSectionProps {
  industryName?: string;
  altSurface?: boolean;
}

export const CtaSection: React.FC<CtaSectionProps> = React.memo(
  ({ industryName, altSurface = false }) => {
    const { lang, isRtl, pick } = useLanguage();
    const { isLiteMode } = useMotionProfile();
    const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
    const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';
    const sectionRef = useRef<HTMLElement | null>(null);
    const [inView, setInView] = useState(true);

    useEffect(() => {
      if (isLiteMode) return;
      const el = sectionRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [isLiteMode]);

    const whatsappText = useMemo(
      () =>
        encodeURIComponent(
          industryName
            ? pick(
                `مرحباً فيارا تك، أرغب في حجز عرض تجريبي لقطاع: ${industryName}`,
                `Hi Viaara Tech, I would like to book a live demo for: ${industryName}`
              )
            : pick(
                'مرحباً فيارا تك، أرغب في حجز عرض تجريبي لتطبيق إدارة فرق العمل',
                'Hi Viaara Tech, I would like to book a workspace app demo'
              )
        ),
      [industryName, pick]
    );

    return (
      <section
        ref={sectionRef}
        data-ambient-paused={inView && !isLiteMode ? 'false' : 'true'}
        id="contact"
        aria-labelledby="contact-heading"
        className={`section-divider-glow section-cv scroll-mt-24 ${
          altSurface ? 'section-surface-alt' : ''
        }`}
      >
        <div className="viaara-container viaara-section text-start">
          <Reveal>
            <div className="viaara-card relative overflow-hidden p-8 md:p-14">
              {isLiteMode ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 70% 60% at 15% 15%, var(--accent-soft) 0%, transparent 70%)',
                  }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -start-32 -top-32 size-96 rounded-full blur-3xl"
                  style={{
                    opacity: 'var(--glow-opacity-hero)',
                    background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
                  }}
                />
              )}

              <div className="relative grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:items-end">
                <div>
                  <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
                    {pick('ابدأ الآن', 'Get Started')}
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
                  >
                    {pick('جاهز لتوحيد تشغيل فرقك', 'Ready to unify your team operations')}{' '}
                    <span className="text-gradient-industry">
                      {industryName
                        ? pick(`في قطاع ${industryName}؟`, `across ${industryName}?`)
                        : pick('عبر جميع فروعك؟', 'across every branch?')}
                    </span>
                  </h2>
                  <p className="mt-4 max-w-[65ch] text-[16px] sm:text-[17px] text-muted-foreground">
                    {pick(
                      'نجهز لك مساحة عمل مخصصة بمسميات فروعك وفرقك ومؤشرات الأداء الخاصة بنشاطك مع تدريب كامل للفريق خلال أيام.',
                      'We tailor a dedicated workspace with your branches, workflows, and team KPIs—ready to launch across your branches within days.'
                    )}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <div className="relative inline-flex">
                      {!isLiteMode && (
                        <span
                          aria-hidden="true"
                          className="cta-btn-glow pointer-events-none absolute -inset-1.5 rounded-[var(--radius-lg)] bg-primary blur-md"
                        />
                      )}
                      <a
                        href={`https://wa.me/201000843003?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary relative z-10"
                      >
                        <MessageCircle className="size-4.5" />
                        <span>{pick('تواصل عبر واتساب', 'Contact via WhatsApp')}</span>
                      </a>
                    </div>

                    <a href="mailto:info@viaara-tech.com" className="btn-secondary">
                      <span>{pick('احجز عرضاً مخصصاً', 'Book a Custom Demo')}</span>
                      <DirectionalArrow className="size-4" />
                    </a>
                  </div>
                </div>

                <ul className="flex flex-col gap-2 text-[14px]">
                  <li>
                    <a
                      href="mailto:info@viaara-tech.com"
                      className="link-underline w-fit min-h-[44px] gap-3 text-foreground hover:text-primary transition-colors duration-150"
                    >
                      <Mail className="size-4 shrink-0 text-primary" />
                      <span dir="ltr">info@viaara-tech.com</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+201000843003"
                      className="link-underline w-fit min-h-[44px] gap-3 text-foreground hover:text-primary transition-colors duration-150"
                    >
                      <Phone className="size-4 shrink-0 text-primary" />
                      <span dir="ltr" className="tabular-nums">
                        +20 1000 843 003
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+201000615819"
                      className="link-underline w-fit min-h-[44px] gap-3 text-foreground hover:text-primary transition-colors duration-150"
                    >
                      <Phone className="size-4 shrink-0 text-primary" />
                      <span dir="ltr" className="tabular-nums">
                        +20 1000 615 819
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }
);

export default CtaSection;
