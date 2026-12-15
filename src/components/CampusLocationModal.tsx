import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, MapPin, Navigation, RotateCcw, X } from 'lucide-react';
import type { ContactInfo } from '../types/academy';

const HYDERABAD_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Airways+Aviation+Academy+-+Hyderabad+%7C+Pilot+Training+in+Hyderabad/data=!4m2!3m1!1s0x0:0x6bd6e4262908a4f3';

const HYDERABAD_CAMPUS_ADDRESS =
  'Unit #B3, Second Floor, Spaces & More Business Park, Road No. 2, Banjara Hills, Hyderabad – 500 034.';

// Bezier flight path coordinates inside 800x360 sky coordinate space
const P0 = { x: 86, y: 278 };
const P1 = { x: 235, y: 262 };
const P2 = { x: 445, y: 124 };
const P3 = { x: 618, y: 114 };
const FLIGHT_CRUISE_TARGET = 0.90;
const FLIGHT_DURATION_MS = 4200;
const SVG_PATH_D = `M ${P0.x} ${P0.y} C ${P1.x} ${P1.y}, ${P2.x} ${P2.y}, ${P3.x} ${P3.y}`;

function cubicBezierPoint(t: number) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  const x =
    uuu * P0.x + 3 * uu * t * P1.x + 3 * u * tt * P2.x + ttt * P3.x;
  const y =
    uuu * P0.y + 3 * uu * t * P1.y + 3 * u * tt * P2.y + ttt * P3.y;

  const dx =
    3 * uu * (P1.x - P0.x) +
    6 * u * t * (P2.x - P1.x) +
    3 * tt * (P3.x - P2.x);
  const dy =
    3 * uu * (P1.y - P0.y) +
    6 * u * t * (P2.y - P1.y) +
    3 * tt * (P3.y - P2.y);

  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface CampusLocationModalProps {
  isOpen: boolean;
  contact: ContactInfo;
  onClose: () => void;
}

export const CampusLocationModal: React.FC<CampusLocationModalProps> = ({
  isOpen,
  contact,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const trailPathRef = useRef<SVGPathElement | null>(null);
  const [pathLength, setPathLength] = useState(580);
  const [flightProgress, setFlightProgress] = useState(
    shouldReduceMotion ? FLIGHT_CRUISE_TARGET : 0
  );
  const [flightRunId, setFlightRunId] = useState(0);
  const [hoverOffsetY, setHoverOffsetY] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Measure SVG flight path length once mounted
  useEffect(() => {
    if (isOpen && trailPathRef.current) {
      const len = trailPathRef.current.getTotalLength();
      if (len > 0) setPathLength(len);
    }
  }, [isOpen]);

  // Reset and animate flight when opened or replayed
  useEffect(() => {
    if (!isOpen) return;

    if (shouldReduceMotion) {
      setFlightProgress(FLIGHT_CRUISE_TARGET);
      setHoverOffsetY(0);
      return;
    }

    setFlightProgress(0.02);
    setHoverOffsetY(0);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / FLIGHT_DURATION_MS);
      const eased = easeOutCubic(rawT) * FLIGHT_CRUISE_TARGET;
      setFlightProgress(eased);

      if (rawT < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        const floatStart = performance.now();
        const floatLoop = (tNow: number) => {
          const dt = (tNow - floatStart) / 1000;
          setHoverOffsetY(Math.sin(dt * 2.1) * 2.2);
          rafId = window.requestAnimationFrame(floatLoop);
        };
        rafId = window.requestAnimationFrame(floatLoop);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isOpen, flightRunId, shouldReduceMotion]);

  const planePos = cubicBezierPoint(flightProgress);
  const trailRevealFraction = Math.max(0, flightProgress - 0.04);
  const hasArrived = flightProgress >= FLIGHT_CRUISE_TARGET - 0.02;

  const directionsUrl = contact.placeId
    ? `https://www.google.com/maps/dir/?api=1&destination=${contact.coordinates.lat},${contact.coordinates.lng}&destination_place_id=${encodeURIComponent(
        contact.placeId
      )}`
    : `https://www.google.com/maps/dir/?api=1&destination=${contact.coordinates.lat},${contact.coordinates.lng}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="campus-location-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 bg-neutral-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="campus-location-heading"
          onClick={onClose}
        >
          <motion.div
            key="campus-location-card"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl bg-white rounded-xl border border-neutral-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-neutral-200 flex items-start justify-between gap-4 bg-white shrink-0">
              <div>
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E]">
                  Visit Our Hyderabad Campus
                </p>
                <h2
                  id="campus-location-heading"
                  className="mt-1 text-base sm:text-xl font-bold text-neutral-900 leading-snug tracking-tight"
                >
                  Airways Aviation Academy – Hyderabad
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setFlightRunId((n) => n + 1)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
                  title="Replay flight path"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Replay Flight</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="min-w-[40px] min-h-[40px] rounded-md flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
                  aria-label="Close campus location experience"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Interactive Content */}
            <div className="overflow-y-auto flex-1 flex flex-col">
              {/* Interactive Sky & Flight Vector Stage */}
              <div className="relative w-full bg-gradient-to-b from-[#EBF1F6] via-[#F7FAFC] to-white border-b border-neutral-200 overflow-hidden select-none">
                {/* Top Instruction & Mobile Replay Control */}
                <div className="relative sm:absolute sm:top-4 sm:left-5 sm:right-5 z-20 px-4 pt-3.5 sm:p-0 flex items-center justify-between gap-3 pointer-events-none">
                  <div className="inline-flex items-center bg-white/95 backdrop-blur-xs border border-neutral-200 rounded-md px-3 py-1.5 shadow-xs">
                    <span className="text-[11px] sm:text-xs font-semibold text-neutral-800">
                      Click the aircraft to discover our location.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlightRunId((n) => n + 1)}
                    className="sm:hidden pointer-events-auto inline-flex items-center gap-1 bg-white/95 border border-neutral-200 rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-neutral-700 hover:text-neutral-900 shadow-xs cursor-pointer shrink-0"
                    aria-label="Replay flight path"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Replay</span>
                  </button>
                </div>

                {/* Unified Aspect-Matched SVG Flight Stage */}
                <svg
                  viewBox="0 0 800 360"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full aspect-[20/9] max-h-[360px] block"
                >
                  <defs>
                    <linearGradient id="skyBackdropGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EBF1F6" />
                      <stop offset="60%" stopColor="#F7FAFC" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>

                    <linearGradient id="fuselageWhiteGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="62%" stopColor="#F1F5F9" />
                      <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>

                    <linearGradient id="wingUpperGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#E2E8F0" />
                    </linearGradient>

                    <linearGradient id="wingFarGrad" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#E2E8F0" />
                      <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>

                    <linearGradient id="canopyGlassGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#334155" />
                      <stop offset="50%" stopColor="#1E293B" />
                      <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>

                    <linearGradient id="propDiscGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1F2937" stopOpacity="0.06" />
                      <stop offset="50%" stopColor="#1F2937" stopOpacity="0.42" />
                      <stop offset="100%" stopColor="#1F2937" stopOpacity="0.06" />
                    </linearGradient>

                    <mask id="flightTrailMask">
                      <path
                        ref={trailPathRef}
                        d={SVG_PATH_D}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="12"
                        strokeDasharray={pathLength}
                        strokeDashoffset={pathLength * (1 - trailRevealFraction)}
                      />
                    </mask>
                  </defs>

                  <rect x="0" y="0" width="800" height="360" fill="url(#skyBackdropGrad)" />

                  {/* Subtle Aeronautical Coordinate Hairlines */}
                  <g stroke="#CBD5E1" strokeWidth="0.7" opacity="0.5" aria-hidden="true">
                    <line x1="0" y1="90" x2="800" y2="90" />
                    <line x1="0" y1="180" x2="800" y2="180" />
                    <line x1="0" y1="270" x2="800" y2="270" />
                    <line x1="160" y1="0" x2="160" y2="360" />
                    <line x1="320" y1="0" x2="320" y2="360" />
                    <line x1="480" y1="0" x2="480" y2="360" />
                    <line x1="640" y1="0" x2="640" y2="360" />
                  </g>

                  {/* Minimal Atmospheric Cloud Strata */}
                  <g className="aviation-cloud-drift" fill="#FFFFFF" opacity="0.82" aria-hidden="true">
                    <path d="M 105 138 Q 135 118 170 128 Q 200 110 235 126 Q 263 124 277 140 Z" />
                    <path d="M 415 76 Q 445 60 476 70 Q 504 54 536 68 Q 560 68 572 80 Z" />
                    <path d="M 270 294 Q 305 274 345 284 Q 380 270 415 286 Q 442 286 456 298 Z" />
                  </g>

                  {/* Faint Planned Approach Corridor Guide */}
                  <path
                    d={SVG_PATH_D}
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.25"
                    strokeDasharray="3 8"
                    opacity="0.65"
                    aria-hidden="true"
                  />

                  {/* Animated Dotted Flight Path Behind Aircraft */}
                  <path
                    d={SVG_PATH_D}
                    fill="none"
                    stroke="#475569"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeDasharray="2 9"
                    mask="url(#flightTrailMask)"
                    opacity="0.85"
                    aria-hidden="true"
                  />

                  {/* Departure Waypoint Marker */}
                  <g transform={`translate(${P0.x}, ${P0.y})`} aria-hidden="true">
                    <circle r="4.2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                    <circle r="1.6" fill="#64748B" />
                  </g>

                  {/* Highlighted Destination Marker (Hyderabad) */}
                  <g transform={`translate(${P3.x}, ${P3.y})`} aria-hidden="true">
                    <circle
                      r="32"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="0.9"
                      strokeDasharray="3 4"
                      opacity="0.9"
                    />
                    <circle
                      r="20"
                      fill="none"
                      stroke="#C8102E"
                      strokeWidth="1"
                      opacity="0.32"
                    />
                    <circle r="14" fill="#C8102E" className="aviation-radar-ring" />
                    <circle r="8.5" fill="#FFFFFF" stroke="#C8102E" strokeWidth="2.5" />
                    <circle r="3.5" fill="#C8102E" />
                  </g>

                  {/* Destination Label Anchored Below Hyderabad Beacon */}
                  <g transform="translate(618, 160)" aria-hidden="true">
                    <rect
                      x="-158"
                      y="0"
                      width="316"
                      height="44"
                      rx="6"
                      fill="#FFFFFF"
                      fillOpacity="0.95"
                      stroke={hasArrived ? '#C8102E' : '#CBD5E1'}
                      strokeOpacity={hasArrived ? '0.45' : '0.9'}
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="18"
                      textAnchor="middle"
                      fill="#111827"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="Open Sans, sans-serif"
                    >
                      Hyderabad Campus – Airways Aviation Academy
                    </text>
                    <text
                      x="0"
                      y="34"
                      textAnchor="middle"
                      fill="#C8102E"
                      fontSize="9.5"
                      fontWeight="700"
                      letterSpacing="1"
                      fontFamily="Open Sans, sans-serif"
                    >
                      BANJARA HILLS · ROAD NO. 2
                    </text>
                  </g>

                  {/* Interactive Clickable Small Aircraft Along Flight Vector */}
                  <a
                    href={HYDERABAD_MAPS_PLACE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Click the aircraft to open Airways Aviation Academy – Hyderabad in Google Maps"
                    className="group cursor-pointer focus:outline-none"
                  >
                    <title>Click to open Airways Aviation Academy – Hyderabad in Google Maps</title>
                    <g
                      transform={`translate(${planePos.x}, ${
                        planePos.y + hoverOffsetY
                      }) rotate(${planePos.angle})`}
                    >
                      <g className="aviation-aircraft-scale">
                        {/* Generous Invisible Hit Target for Easy Clicking During Motion */}
                        <circle r="48" fill="transparent" />

                        {/* Hover Reticle Ring */}
                        <circle
                          r="42"
                          fill="#C8102E"
                          fillOpacity="0"
                          stroke="#C8102E"
                          strokeWidth="1.1"
                          strokeDasharray="4 4"
                          className="opacity-0 group-hover:opacity-65 group-focus-visible:opacity-85 transition-opacity duration-200"
                        />

                        {/* Realistic Multi-Layered Composite Training Aircraft */}
                        <g transform="scale(1.12)">
                          {/* Subtle Airborne Shadow Below Fuselage */}
                          <ellipse
                            cx="2"
                            cy="26"
                            rx="36"
                            ry="4"
                            fill="#0F172A"
                            opacity="0.08"
                          />

                          {/* Far (Port) Wing in Perspective */}
                          <path
                            d="M 8 -5 L -10 -30 L -19 -28.5 L -5 -4 Z"
                            fill="url(#wingFarGrad)"
                            stroke="#94A3B8"
                            strokeWidth="0.7"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M 10 -15 L -1 -15 L -2 -11 L 11 -11 Z"
                            fill="#E2E8F0"
                            stroke="#94A3B8"
                            strokeWidth="0.6"
                          />

                          {/* Swept Horizontal Tailplane */}
                          <path
                            d="M -36 -10 L -48 -17 L -53 -16 L -44 -7 Z"
                            fill="#E2E8F0"
                            stroke="#94A3B8"
                            strokeWidth="0.65"
                          />

                          {/* Swept Vertical Tail Fin */}
                          <path
                            d="M -31 -4 L -46 -22 L -54 -22 L -46 -2 Z"
                            fill="#FFFFFF"
                            stroke="#94A3B8"
                            strokeWidth="0.75"
                            strokeLinejoin="round"
                          />
                          {/* Airways Aviation Red Tail Rudder Accent */}
                          <path
                            d="M -43 -18 L -46 -22 L -54 -22 L -49 -11 L -44 -11 Z"
                            fill="#C8102E"
                          />

                          {/* Streamlined Main Fuselage */}
                          <path
                            d="M -48 -2 C -32 -6, -12 -10, 8 -10 C 26 -10, 42 -6, 51 -1.5 C 53 -0.5, 53 1.5, 51 2.5 C 40 6, 18 7.5, -8 6.5 C -26 5.8, -40 3.5, -48 0 Z"
                            fill="url(#fuselageWhiteGrad)"
                            stroke="#94A3B8"
                            strokeWidth="0.8"
                          />

                          {/* Aviation Red Fuselage Cheatline Livery */}
                          <path
                            d="M -46 0.2 C -26 1.8, 6 2, 34 0.5 L 36 -1.2 C 8 0.3, -24 0.2, -45 -1 Z"
                            fill="#C8102E"
                          />

                          {/* Tinted Wraparound Cockpit Canopy */}
                          <path
                            d="M -3 -8.5 C 4 -15, 19 -14.5, 27 -7.5 C 21 -5.2, 6 -5, -4 -6.2 Z"
                            fill="url(#canopyGlassGrad)"
                            stroke="#475569"
                            strokeWidth="0.6"
                          />
                          {/* Canopy Sky Specular Highlight */}
                          <path
                            d="M 3 -11.5 C 9 -13.2, 16 -12.6, 21 -9.5"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="0.85"
                            strokeLinecap="round"
                            opacity="0.68"
                          />
                          {/* Cabin Side Window */}
                          <path
                            d="M -12 -7.2 L -6 -7.6 L -6 -5.2 L -13 -5.2 Z"
                            fill="#1E293B"
                          />

                          {/* Near (Starboard) Composite Wing with Dihedral */}
                          <path
                            d="M 11 0.5 L -13 28 L -23.5 26 L -4 1.5 Z"
                            fill="url(#wingUpperGrad)"
                            stroke="#94A3B8"
                            strokeWidth="0.75"
                            strokeLinejoin="round"
                          />
                          <line
                            x1="-6"
                            y1="15"
                            x2="-16.5"
                            y2="25.5"
                            stroke="#CBD5E1"
                            strokeWidth="0.6"
                          />
                          {/* Red Starboard Wingtip Accent */}
                          <path
                            d="M -13 28 L -23.5 26 L -21.5 23.2 L -11.5 25.2 Z"
                            fill="#C8102E"
                          />

                          {/* Landing Gear / Lower Engine Fairing */}
                          <path
                            d="M 11 8 L 0 8 L -2 12.5 L 10 12 Z"
                            fill="#F1F5F9"
                            stroke="#94A3B8"
                            strokeWidth="0.65"
                          />

                          {/* Red Nose Spinner */}
                          <path
                            d="M 50 -2.6 C 55 -1.4, 57 0, 57 0.5 C 57 1, 55 2.4, 50 3 Z"
                            fill="#C8102E"
                          />

                          {/* Translucent Spinning Propeller Blur */}
                          <ellipse
                            cx="55"
                            cy="0.3"
                            rx="2.4"
                            ry="16"
                            fill="url(#propDiscGrad)"
                            className="aviation-prop-blur"
                          />
                          <line
                            x1="55"
                            y1="-15"
                            x2="55"
                            y2="15.5"
                            stroke="#334155"
                            strokeWidth="0.7"
                            opacity="0.35"
                            className="aviation-prop-blur"
                          />
                        </g>
                      </g>

                      {/* Hover Hint Label Levelled Horizontally */}
                      <g
                        transform={`rotate(${-planePos.angle}) translate(0, 44)`}
                        className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 pointer-events-none"
                      >
                        <rect
                          x="-66"
                          y="-11"
                          width="132"
                          height="22"
                          rx="4"
                          fill="#111827"
                        />
                        <text
                          x="0"
                          y="3.5"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="Open Sans, sans-serif"
                        >
                          Open Google Maps ↗
                        </text>
                      </g>
                    </g>
                  </a>
                </svg>
              </div>

              {/* Destination Details & Direct Actions Footer */}
              <div className="px-5 sm:px-7 py-5 bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                <div className="flex items-start gap-3 max-w-xl">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-neutral-900">
                      Airways Aviation Academy – Hyderabad
                    </p>
                    <address className="not-italic mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {HYDERABAD_CAMPUS_ADDRESS}
                    </address>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  <a
                    href={HYDERABAD_MAPS_PLACE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] focus-visible:ring-offset-2"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-neutral-900 bg-white hover:bg-neutral-50 border border-neutral-300 hover:border-neutral-400 rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] focus-visible:ring-offset-2"
                  >
                    <Navigation className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
