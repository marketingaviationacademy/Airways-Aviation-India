import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Plane } from 'lucide-react';
import type { GlobalAchievementItem } from '../types/academy';

interface GlobalAchievementsSectionProps {
  achievements: GlobalAchievementItem[];
  note: string;
}

function AnimatedMetricNumber({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplayValue(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export const GlobalAchievementsSection: React.FC<GlobalAchievementsSectionProps> = ({
  achievements,
  note,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="py-20 lg:py-24 bg-neutral-50 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            Global Legacy
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            OUR GLOBAL ACHIEVEMENTS
          </h2>
          <p className="mt-2 text-base sm:text-lg font-semibold text-neutral-700">
            45+ Years of Experience. A Global Legacy in Aviation.
          </p>
        </motion.div>

        {/* 6-Card Metric Image Grid (3x2 on desktop) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item) => {
            const hasFailed = failedImages[item.id];
            return (
              <div
                key={item.id}
                className="group relative h-64 sm:h-72 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-200"
              >
                {!hasFailed && item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-950 flex items-center justify-center">
                    <Plane className="w-10 h-10 text-white/20" />
                  </div>
                )}

                {/* Subtle Dark Scrim for WCAG AA Contrast */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-none">
                    <AnimatedMetricNumber
                      target={item.value}
                      suffix={item.suffix}
                      active={visible}
                    />
                  </div>
                  <p className="mt-3 text-sm sm:text-base font-semibold text-neutral-100 leading-snug">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global vs Hyderabad Clarification */}
        <p className="mt-6 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-4xl">
          {note}
        </p>
      </div>
    </section>
  );
};
