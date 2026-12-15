import React, { useState } from 'react';
import { motion } from 'motion/react';

interface RoadmapSectionProps {
  onEnquireCourse: (courseName?: string) => void;
}

function AnimatedConnector({ delay = 0 }: { delay?: number }) {
  return (
    <div className="flex justify-center py-1.5" aria-hidden="true">
      <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
        <motion.line
          x1="10"
          y1="0"
          x2="10"
          y2="22"
          stroke="#C8102E"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M5 18L10 24L15 18"
          stroke="#C8102E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.25, delay: delay + 0.25 }}
        />
      </svg>
    </div>
  );
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ onEnquireCourse }) => {
  const [activeStage, setActiveStage] = useState<string>('stage-10-2');

  const cardMotion = (stageId: string, delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
    onViewportEnter: () => setActiveStage(stageId),
  });

  const activeRing = (stageId: string) =>
    activeStage === stageId ? 'ring-2 ring-[#C8102E]/25 shadow-sm' : '';

  return (
    <section id="pathway" className="py-20 lg:py-28 bg-neutral-50 border-b border-neutral-200 overflow-x-clip">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching reference screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#C8102E]">
            YOUR PATHWAY
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            From 10+2 to the cockpit.
          </h2>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-neutral-700">
            <span className="inline-flex items-center gap-2">
              <span className="w-5 h-3 rounded-xs border border-[#C8102E] bg-white" aria-hidden="true" />
              Airways Aviation course
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-5 h-3 rounded-xs bg-neutral-200" aria-hidden="true" />
              Your step
            </span>
          </div>
        </motion.div>

        {/* Flowchart Progression */}
        <div className="mt-10 flex flex-col items-center">
          {/* Step: 10+2 */}
          <motion.div
            {...cardMotion('stage-10-2')}
            onMouseEnter={() => setActiveStage('stage-10-2')}
            className={`w-full max-w-xs rounded-lg bg-neutral-200/85 px-6 py-4 text-center transition-shadow ${activeRing(
              'stage-10-2'
            )}`}
          >
            <p className="text-base font-bold text-neutral-900">10+2</p>
            <p className="mt-0.5 text-xs font-semibold text-neutral-600">Complete Class 12</p>
          </motion.div>

          <AnimatedConnector />

          {/* Step: Medical */}
          <motion.div
            {...cardMotion('stage-medical', 0.05)}
            onMouseEnter={() => setActiveStage('stage-medical')}
            className={`w-full max-w-xs rounded-lg bg-neutral-200/85 px-6 py-4 text-center transition-shadow ${activeRing(
              'stage-medical'
            )}`}
          >
            <p className="text-base font-bold text-neutral-900">Medical</p>
            <p className="mt-0.5 text-xs font-semibold text-neutral-600">Pilot medical fitness</p>
          </motion.div>

          <AnimatedConnector />

          {/* Optional First Step Dashed Box: 01 Foundation Course | 02 Cadet Preparation */}
          <motion.div
            {...cardMotion('stage-optional', 0.06)}
            onMouseEnter={() => setActiveStage('stage-optional')}
            className={`w-full rounded-xl border border-dashed border-neutral-400 bg-white/70 p-4 sm:p-5 transition-shadow ${activeRing(
              'stage-optional'
            )}`}
          >
            <p className="text-center text-[11px] font-bold tracking-[0.12em] uppercase text-[#C8102E] mb-4">
              OPTIONAL FIRST STEP · OR GO STRAIGHT TO CPL
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onEnquireCourse('Foundation Course')}
                className="relative text-left rounded-lg border border-[#C8102E] bg-white p-4 pt-5 hover:bg-red-50/30 transition-colors cursor-pointer"
              >
                <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded bg-[#C8102E] text-[10px] font-bold tracking-wider uppercase text-white">
                  FREE WITH CPL
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                    01
                  </span>
                  <span className="text-sm font-bold text-neutral-900">Foundation Course</span>
                </div>
                <p className="mt-2 pl-8.5 text-xs font-semibold text-neutral-600 tabular-nums">
                  30–35 days · ₹1,25,000
                </p>
              </button>

              <button
                type="button"
                onClick={() => onEnquireCourse('Cadet Preparation Program')}
                className="relative text-left rounded-lg border border-[#C8102E] bg-white p-4 pt-5 hover:bg-red-50/30 transition-colors cursor-pointer"
              >
                <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded bg-[#C8102E] text-[10px] font-bold tracking-wider uppercase text-white">
                  BEFORE CPL
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                    02
                  </span>
                  <span className="text-sm font-bold text-neutral-900">Cadet Preparation</span>
                </div>
                <p className="mt-2 pl-8.5 text-xs font-semibold text-neutral-600 tabular-nums">
                  2–3 months · ₹1,25,000
                </p>
              </button>
            </div>
          </motion.div>

          <AnimatedConnector />

          {/* Choose Your CPL: 03 CPL Abroad | 04 CPL India (DGCA) + 05 RTR Course & Exam */}
          <motion.div
            {...cardMotion('stage-cpl', 0.06)}
            onMouseEnter={() => setActiveStage('stage-cpl')}
            className="w-full space-y-3"
          >
            <p className="text-center text-[11px] font-bold tracking-[0.12em] uppercase text-[#C8102E]">
              CHOOSE YOUR CPL
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onEnquireCourse('CPL Abroad')}
                className={`text-left rounded-lg border border-[#C8102E] bg-white p-4 hover:bg-red-50/30 transition-all cursor-pointer ${activeRing(
                  'stage-cpl'
                )}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                    03
                  </span>
                  <span className="text-sm font-bold text-neutral-900">CPL Abroad</span>
                </div>
                <p className="mt-2 pl-8.5 text-xs font-semibold text-neutral-600 tabular-nums">
                  4 months · ₹1,99,000
                </p>
              </button>

              <button
                type="button"
                onClick={() => onEnquireCourse('CPL DGCA-Oriented')}
                className={`text-left rounded-lg border border-[#C8102E] bg-white p-4 hover:bg-red-50/30 transition-all cursor-pointer ${activeRing(
                  'stage-cpl'
                )}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                    04
                  </span>
                  <span className="text-sm font-bold text-neutral-900">CPL India (DGCA)</span>
                </div>
                <p className="mt-2 pl-8.5 text-xs font-semibold text-neutral-600 tabular-nums">
                  6–7 months · ₹2,36,000
                </p>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onEnquireCourse('RTR Course & Examination')}
              className="w-full rounded-lg border border-dashed border-[#C8102E] bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-red-50/30 transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                  05
                </span>
                <span className="text-sm font-bold text-neutral-900">RTR Course & Exam</span>
              </div>
              <span className="text-xs font-semibold text-neutral-600 tabular-nums">
                Add-on with either CPL · 40 days · ₹55,000
              </span>
            </button>
          </motion.div>

          <AnimatedConnector />

          {/* 07 Bridge Course */}
          <motion.button
            type="button"
            onClick={() => onEnquireCourse('Bridge Course')}
            {...cardMotion('stage-bridge', 0.06)}
            onMouseEnter={() => setActiveStage('stage-bridge')}
            className={`relative w-full max-w-md text-left rounded-lg border border-[#C8102E] bg-white p-4 pt-5 hover:bg-red-50/30 transition-all cursor-pointer ${activeRing(
              'stage-bridge'
            )}`}
          >
            <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded bg-[#C8102E] text-[10px] font-bold tracking-wider uppercase text-white">
              BEFORE FLYING
            </span>
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                07
              </span>
              <span className="text-sm font-bold text-neutral-900">Bridge Course</span>
            </div>
            <p className="mt-2 pl-8.5 text-xs font-semibold text-neutral-600 tabular-nums">
              15–25 days · Free
            </p>
          </motion.button>

          <AnimatedConnector />

          {/* FLYING */}
          <motion.div
            {...cardMotion('stage-flying', 0.06)}
            onMouseEnter={() => setActiveStage('stage-flying')}
            className={`w-full max-w-2xl rounded-lg bg-[#2A2D30] text-white px-6 py-4 text-center transition-shadow ${activeRing(
              'stage-flying'
            )}`}
          >
            <p className="text-sm font-bold tracking-[0.25em] uppercase">FLYING</p>
            <p className="mt-1.5 text-xs text-neutral-200">
              Done within 14 months · Philippines · Australia · New Zealand · India · USA
            </p>
          </motion.div>

          <AnimatedConnector />

          {/* 08 Airline Preparation */}
          <motion.button
            type="button"
            onClick={() => onEnquireCourse('Airline Preparation Course')}
            {...cardMotion('stage-airline', 0.06)}
            onMouseEnter={() => setActiveStage('stage-airline')}
            className={`relative w-full max-w-md text-left rounded-lg border border-[#C8102E] bg-white p-4 pt-5 hover:bg-red-50/30 transition-all cursor-pointer ${activeRing(
              'stage-airline'
            )}`}
          >
            <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded bg-[#C8102E] text-[10px] font-bold tracking-wider uppercase text-white">
              AFTER FLYING
            </span>
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                08
              </span>
              <span className="text-sm font-bold text-neutral-900">Airline Preparation</span>
            </div>
            <p className="mt-2 pl-8.5 text-xs font-semibold text-neutral-600 tabular-nums">
              2–3 months · ₹1,25,000
            </p>
          </motion.button>

          <AnimatedConnector />

          {/* Final Milestone: Your airline career */}
          <motion.button
            type="button"
            onClick={() => onEnquireCourse('CPL DGCA-Oriented')}
            {...cardMotion('stage-career', 0.06)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            className="px-8 py-3 rounded-full bg-[#C8102E] hover:bg-[#A30D25] text-white text-sm font-bold tracking-wide transition-colors cursor-pointer shadow-sm"
          >
            Your airline career
          </motion.button>
        </div>
      </div>
    </section>
  );
};
