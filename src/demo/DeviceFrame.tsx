import React, { useEffect, useRef, useState } from 'react';
import { Wifi, Signal, BatteryMedium } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export interface DemoToastData {
  id?: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface DeviceFrameProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  bottomNav?: React.ReactNode;
  overlay?: React.ReactNode;
  toast?: DemoToastData | null;
  currentTime?: string;
  onSwipeNext?: () => void;
  onSwipePrev?: () => void;
  onInteract?: () => void;
  isFocusMode?: boolean;
  hideHomeIndicator?: boolean;
}

const BASE_PHONE_WIDTH = 368;
const BASE_PHONE_HEIGHT = 720;
const EXPANDED_PHONE_WIDTH = 400;
const EXPANDED_PHONE_HEIGHT = 780;

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  children,
  header,
  bottomNav,
  overlay,
  toast,
  currentTime = '9:41',
  onSwipeNext,
  onSwipePrev,
  onInteract,
  isFocusMode = false,
  hideHomeIndicator = false,
}) => {
  const { dir, isRtl } = useLanguage();
  const touchStartX = useRef<number | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);

  const designWidth = isFocusMode ? EXPANDED_PHONE_WIDTH : BASE_PHONE_WIDTH;
  const designHeight = isFocusMode ? EXPANDED_PHONE_HEIGHT : BASE_PHONE_HEIGHT;

  const [scale, setScale] = useState<number>(1);
  const [isInView, setIsInView] = useState<boolean>(true);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const idleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = measureRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  const markInteractive = () => {
    setIsInteracting(true);
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setIsInteracting(false);
    }, 4500);
    onInteract?.();
  };

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.getBoundingClientRect().width;
      const viewportH = typeof window !== 'undefined' ? window.innerHeight : 900;
      // Reserve space for navbar, caption, and breathing room so full phone fits in viewport
      const reservedHeight = isFocusMode ? 96 : viewportH < 720 ? 120 : 170;
      const availableHeight = Math.max(460, viewportH - reservedHeight);

      const widthScale = availableWidth > 0 ? availableWidth / designWidth : 1;
      const heightScale = availableHeight / designHeight;
      setScale(Math.max(0.62, Math.min(1, widthScale, heightScale)));
    };

    updateScale();
    window.addEventListener('resize', updateScale);

    if (typeof ResizeObserver === 'undefined') {
      return () => window.removeEventListener('resize', updateScale);
    }

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [designWidth, designHeight, isFocusMode]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    markInteractive();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 56) {
      const isForwardSwipe = isRtl ? deltaX > 0 : deltaX < 0;
      if (isForwardSwipe) {
        onSwipeNext?.();
      } else {
        onSwipePrev?.();
      }
    }
  };

  const scaledWidth = Math.round(designWidth * scale);
  const scaledHeight = Math.round(designHeight * scale);
  const pauseFloat = !isInView || isInteracting;

  return (
    <div
      ref={measureRef}
      data-ambient-paused={pauseFloat ? 'true' : 'false'}
      style={{ width: isFocusMode ? 'min(100%, 400px)' : 'min(100%, 368px)' }}
      className="mx-auto max-w-full min-w-0 flex justify-center touch-pan-y select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerDown={markInteractive}
      onFocusCapture={markInteractive}
    >
      <div
        className="relative shrink-0"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
      >
        {/* Calm Subtle Teal Glow behind phone */}
        <div
          className="phone-glow-breathe pointer-events-none absolute -inset-6 sm:-inset-8 rounded-[4rem] blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div
          className="absolute left-0 top-0 origin-top-left transition-transform duration-200 motion-reduce:transition-none"
          style={{
            width: `${designWidth}px`,
            height: `${designHeight}px`,
            transform: scale < 1 ? `scale(${scale})` : undefined,
          }}
        >
          <div className={`relative h-full w-full phone-float ${pauseFloat ? 'phone-float-paused' : ''}`}>
            {/* Side physical buttons */}
            <span
              className="hidden sm:block absolute -left-[2px] top-28 h-8 w-[2px] rounded-l"
              style={{ backgroundColor: 'var(--bezel-button)' }}
              aria-hidden="true"
            />
            <span
              className="hidden sm:block absolute -left-[2px] top-40 h-14 w-[2px] rounded-l"
              style={{ backgroundColor: 'var(--bezel-button)' }}
              aria-hidden="true"
            />
            <span
              className="hidden sm:block absolute -left-[2px] top-56 h-14 w-[2px] rounded-l"
              style={{ backgroundColor: 'var(--bezel-button)' }}
              aria-hidden="true"
            />
            <span
              className="hidden sm:block absolute -right-[2px] top-44 h-20 w-[2px] rounded-r"
              style={{ backgroundColor: 'var(--bezel-button)' }}
              aria-hidden="true"
            />

            {/* Thinner Outer Bezel with Theme-Adaptive Frame & Shadow */}
            <div
              className="relative h-full w-full rounded-[3.1rem] p-[2px] shadow-[var(--shadow-device)]"
              style={{ background: 'var(--bezel-outer)' }}
            >
              <div
                className="h-full w-full rounded-[3rem] p-[8px]"
                style={{ backgroundColor: 'var(--bezel-inner)' }}
              >
                {/* Light Native App Interior (Unchanged) */}
                <div
                  dir={dir}
                  className="demo-phone relative flex h-full w-full flex-col overflow-hidden rounded-[2.45rem] bg-[var(--phone-bg)] text-[var(--phone-text)] shadow-inner [transform:translateZ(0)]"
                >
                  {/* Status Bar (9:41 + realistic notch + icons) */}
                  <div
                    dir="ltr"
                    className="relative z-30 flex h-10 shrink-0 items-center justify-between bg-[var(--phone-surface)] px-7 pt-1 text-[12px] font-bold text-slate-900 select-none"
                  >
                    <span className="tabular-nums">{currentTime}</span>

                    <span
                      className="absolute left-1/2 top-2 h-[20px] w-[84px] -translate-x-1/2 rounded-full"
                      style={{
                        backgroundColor: 'var(--bezel-inner)',
                        boxShadow: 'inset 0 0 0 1px var(--bezel-notch-ring)',
                      }}
                      aria-hidden="true"
                    />

                    <span className="flex items-center gap-1.5 text-slate-900" aria-hidden="true">
                      <Signal className="size-3.5" />
                      <Wifi className="size-3.5" />
                      <BatteryMedium className="size-4" />
                    </span>
                  </div>

                {/* Zone 1: Pinned Header */}
                {header}

                {/* Zone 2: Bounded Middle Area (flex-col so screens pin sub-headers/footers internally & scroll middle only) */}
                <div
                  dir={dir}
                  className="relative min-h-0 flex-1 flex flex-col overflow-hidden bg-[var(--phone-bg)] select-text"
                >
                  {children}
                </div>

                {/* Toast positioned cleanly inside phone container above bottom nav */}
                <AnimatePresence>
                  {toast && (
                    <motion.div
                      key={toast.id ?? toast.message}
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute inset-x-3 bottom-[76px] z-40 rounded-2xl bg-slate-900/95 border border-teal-500/30 text-white px-3.5 py-2.5 text-[12px] font-semibold shadow-xl backdrop-blur-md flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="size-2.5 rounded-full bg-[var(--phone-accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{toast.message}</span>
                      </span>
                      {toast.actionLabel && toast.onAction && (
                        <button
                          type="button"
                          onClick={toast.onAction}
                          className="shrink-0 rounded-lg bg-[var(--phone-accent)] px-2.5 py-1 text-[12px] font-bold text-white transition cursor-pointer"
                        >
                          {toast.actionLabel}
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Zone 3: Pinned Bottom Navigation */}
                {bottomNav}

                {/* Home Indicator Safe Area */}
                {!hideHomeIndicator && (
                  <div
                    className="z-30 flex h-5 shrink-0 items-start justify-center bg-[var(--phone-surface)] pb-[env(safe-area-inset-bottom)] select-none"
                    aria-hidden="true"
                  >
                    <span className="mt-1.5 h-1 w-28 rounded-full bg-slate-300" />
                  </div>
                )}

                {overlay}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
