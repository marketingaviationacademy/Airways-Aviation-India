import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Upload,
  Video,
} from 'lucide-react';
import type { TestimonialVideoItem } from '../types/academy';

interface VideoTestimonialsSectionProps {
  videos: TestimonialVideoItem[];
  onOpenManageVideos: () => void;
}

function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const patterns = [
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/watch\?[^#]*[?&]?v=([A-Za-z0-9_-]{11})/,
    /youtube\.com\/live\/([A-Za-z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }

  return null;
}

export const VideoTestimonialsSection: React.FC<VideoTestimonialsSectionProps> = ({
  videos,
  onOpenManageVideos,
}) => {
  const [activeEmbedKey, setActiveEmbedKey] = useState<string | null>(null);
  const [thumbFallbackMap, setThumbFallbackMap] = useState<Record<string, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<string, string>>({});
  const [desktopPage, setDesktopPage] = useState(0);

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const items = videos.length > 0 ? videos : [];
  const totalDesktopPages = Math.max(1, Math.ceil(items.length / 3));
  const safeDesktopPage = Math.min(desktopPage, totalDesktopPages - 1);
  const visibleItems =
    totalDesktopPages > 1
      ? items.slice(safeDesktopPage * 3, safeDesktopPage * 3 + 3)
      : items;

  const pauseAllNativeVideos = (exceptKey?: string) => {
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== exceptKey && el && !el.paused) {
        el.pause();
      }
    });
  };

  const handleActivateYouTube = (cardKey: string) => {
    pauseAllNativeVideos();
    setActiveEmbedKey(cardKey);
  };

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
              Student Testimonials
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              REAL JOURNEYS. REAL EXPERIENCES.
            </h2>
            <p className="mt-2.5 text-[15px] text-neutral-600">
              Hear directly from our students about their pilot training journey at Airways Aviation Academy.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
            {totalDesktopPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveEmbedKey(null);
                    setDesktopPage((prev) => (prev - 1 + totalDesktopPages) % totalDesktopPages);
                  }}
                  aria-label="Previous testimonial videos"
                  className="p-2 rounded border border-neutral-300 bg-white hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveEmbedKey(null);
                    setDesktopPage((prev) => (prev + 1) % totalDesktopPages);
                  }}
                  aria-label="Next testimonial videos"
                  className="p-2 rounded border border-neutral-300 bg-white hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenManageVideos}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-neutral-800 bg-white border border-neutral-300 hover:border-[#C8102E] hover:text-[#C8102E] rounded transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
              Manage Videos
            </button>
          </div>
        </motion.div>

        {/* Responsive 16:9 Testimonial Grid (3 across on desktop, 2 on tablet, 1 on mobile) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item, idx) => {
            const globalIndex = safeDesktopPage * 3 + idx;
            const cardKey = `${item.id}-${globalIndex}`;
            const videoTitle = item.studentName || `Student Testimonial ${String(globalIndex + 1).padStart(2, '0')}`;
            const ytId = extractYouTubeId(item.videoUrl || '');
            const isEmbedActive = activeEmbedKey === cardKey;
            const useHqThumb = Boolean(thumbFallbackMap[cardKey]);
            const mediaError = errorMap[cardKey];

            return (
              <motion.article
                key={cardKey}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md hover:border-neutral-300 transition-all flex flex-col"
              >
                <div className="relative aspect-video w-full bg-neutral-950 overflow-hidden">
                  {ytId ? (
                    isEmbedActive ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                        title={videoTitle}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleActivateYouTube(cardKey)}
                        aria-label={`Play ${videoTitle}`}
                        className="relative w-full h-full block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E]"
                      >
                        <img
                          src={
                            useHqThumb
                              ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
                              : `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`
                          }
                          alt={`${videoTitle} thumbnail`}
                          loading="lazy"
                          onError={() => {
                            if (!useHqThumb) {
                              setThumbFallbackMap((prev) => ({ ...prev, [cardKey]: true }));
                            }
                          }}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/10"
                          aria-hidden="true"
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#C8102E] hover:bg-[#A30D25] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                            <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-0.5 fill-current" aria-hidden="true" />
                          </span>
                        </span>
                      </button>
                    )
                  ) : item.videoUrl && !mediaError ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[cardKey] = el;
                      }}
                      src={item.videoUrl}
                      playsInline
                      preload="none"
                      controls
                      onPlay={() => {
                        setActiveEmbedKey(null);
                        pauseAllNativeVideos(cardKey);
                      }}
                      onError={() =>
                        setErrorMap((prev) => ({
                          ...prev,
                          [cardKey]: `Unable to load video (${item.videoUrl}).`,
                        }))
                      }
                      className="w-full h-full object-contain bg-neutral-950"
                    />
                  ) : mediaError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-neutral-100 text-neutral-800">
                      <AlertCircle className="w-7 h-7 text-[#C8102E] mb-2" aria-hidden="true" />
                      <p className="text-xs font-bold text-neutral-900">
                        {videoTitle} Failed to Load
                      </p>
                      <p className="mt-1 text-[11px] text-neutral-600 break-all">{mediaError}</p>
                      <button
                        type="button"
                        onClick={() =>
                          setErrorMap((prev) => {
                            const next = { ...prev };
                            delete next[cardKey];
                            return next;
                          })
                        }
                        className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-[#C8102E] rounded cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        Retry
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenManageVideos}
                      className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-neutral-100 hover:bg-neutral-50 transition-colors cursor-pointer"
                    >
                      <Video className="w-7 h-7 text-[#C8102E] mb-2" aria-hidden="true" />
                      <p className="text-sm font-bold text-neutral-900">{videoTitle}</p>
                      <span className="mt-2 text-xs font-semibold text-[#C8102E]">
                        Add Video Embed URL
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 leading-snug">
                      {videoTitle}
                    </h3>
                    {item.description && (
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#C8102E]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
