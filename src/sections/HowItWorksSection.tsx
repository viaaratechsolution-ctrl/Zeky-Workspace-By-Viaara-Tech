import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';
import { useMotionProfile } from '../utils/motion';

interface HowItWorksSectionProps {
  altSurface?: boolean;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = React.memo(
  ({ altSurface = false }) => {
    const { lang, isRtl, pick } = useLanguage();
    const { isLiteMode, prefersReducedMotion } = useMotionProfile();
    const labelStyle = lang === 'en' ? 'uppercase tracking-wider' : '';
    const listRef = useRef<HTMLOListElement | null>(null);
    const [lineVisible, setLineVisible] = useState(isLiteMode || prefersReducedMotion);

    useEffect(() => {
      if (isLiteMode || prefersReducedMotion) {
        setLineVisible(true);
        return;
      }
      const el = listRef.current;
      if (!el) return;
      if (typeof IntersectionObserver === 'undefined') {
        setLineVisible(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setLineVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [isLiteMode, prefersReducedMotion]);

    const steps = useMemo(
      () => [
        {
          num: '01',
          title: pick('أنشئ المهمة وعيّن المسؤول', 'Assign & Configure'),
          desc: pick(
            'حدد الفرع أو المشروع، أضف خطوات التحقق والمرفقات، ووجّه المهمة لعضو الفريق المختص في ثوانٍ.',
            'Pick the branch or project, add checklist steps and files, and assign the responsible team member in seconds.'
          ),
        },
        {
          num: '02',
          title: pick('نفّذ وتابع من الميدان', 'Execute & Align Live'),
          desc: pick(
            'يُنفّذ الفريق الخطوات من الجوال ويرفع الصور والملاحظات مع تزامن فوري داخل قناة المحادثة.',
            'Field teams check off steps on mobile, attach photos and notes, and coordinate inside the linked team chat.'
          ),
        },
        {
          num: '03',
          title: pick('راقب الأداء ومؤشر الفريق', 'Track KPIs & Team IQ'),
          desc: pick(
            'تتحدث نسب الإنجاز ومؤشر كفاءة الفريق وتقارير الفروع لحظياً لاكتشاف أي تأخير قبل تفاقمه.',
            'Completion percentages, Team IQ scores, and branch KPIs update live so leadership spots bottlenecks immediately.'
          ),
        },
      ],
      [pick]
    );

    return (
      <section
        id="workflow"
        aria-labelledby="workflow-heading"
        className={`section-divider-glow section-cv scroll-mt-24 ${
          altSurface ? 'section-surface-alt' : ''
        }`}
      >
        <div className="viaara-container viaara-section">
          <Reveal className="max-w-2xl mx-auto text-center">
            <p className={`text-[13px] font-semibold text-primary ${labelStyle}`}>
              {pick('كيف يعمل التطبيق', 'How It Works')}
            </p>
            <h2
              id="workflow-heading"
              className="mt-3 text-balance text-[length:var(--text-section)] font-bold leading-[1.2] text-foreground"
            >
              {pick('من التكليف حتى اعتماد الأداء في', 'From task assignment to verified KPIs in')}{' '}
              <span className="text-gradient-industry">
                {pick('ثلاث خطوات واضحة.', 'three simple steps.')}
              </span>
            </h2>
            <p className="mt-4 max-w-[65ch] mx-auto text-[16px] text-muted-foreground">
              {pick(
                'سير عمل موحد يربط المكتب الرئيسي بالفرق الميدانية دون تعقيد أو تطبيقات متفرقة.',
                'A unified loop connecting headquarters and field teams without scattered spreadsheets.'
              )}
            </p>
          </Reveal>

          <ol
            ref={listRef}
            className="relative mt-12 grid gap-6 md:grid-cols-3 items-stretch text-start"
          >
            {/* Desktop Horizontal Connecting Line Drawn Once on Scroll */}
            {!isLiteMode && (
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-x-[16.66%] top-[48px] h-[2px] z-0"
              >
                <svg
                  viewBox="0 0 100 2"
                  preserveAspectRatio="none"
                  className={`size-full overflow-visible ${isRtl ? '-scale-x-100' : ''}`}
                >
                  <line
                    x1="0"
                    y1="1"
                    x2="100"
                    y2="1"
                    stroke="var(--border)"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1="0"
                    y1="1"
                    x2="100"
                    y2="1"
                    pathLength={1}
                    stroke="var(--primary)"
                    strokeWidth="2"
                    strokeOpacity="0.65"
                    vectorEffect="non-scaling-stroke"
                    data-visible={lineVisible ? 'true' : 'false'}
                    className="howitworks-line-path"
                  />
                </svg>
              </div>
            )}

            {steps.map((step, idx) => (
              <Reveal key={step.num} variant="card" delayMs={idx * 75} className="relative z-10 h-full">
                <li className="viaara-card viaara-card-interactive h-full flex flex-col p-6 sm:p-8 list-none">
                  <span className="text-[40px] leading-none font-bold text-primary tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="mt-6 text-[20px] font-bold text-foreground leading-[1.3]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    );
  }
);

export default HowItWorksSection;
