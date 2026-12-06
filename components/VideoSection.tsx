"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { VideoContent } from "@/lib/content-types";
import { AccentButton, Reveal, SectionHeading } from "./ui";

function fmt(s: number): string {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export default function VideoSection({ data }: { data: VideoContent }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userPaused = useRef(false);
  const scrubbing = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  /* ------------------------- controls auto-hide ------------------------- */
  const scheduleHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowControls(false), 2600);
  }, []);

  const poke = useCallback(() => {
    setShowControls(true);
    if (videoRef.current && !videoRef.current.paused) scheduleHide();
  }, [scheduleHide]);

  /* ------------------------------ playback ------------------------------ */
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const frame = frameRef.current;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (frame?.requestFullscreen) {
      void frame.requestFullscreen().catch(() => {});
    }
  }, []);

  /* ------------------------------- seeking ------------------------------- */
  const seekFromEvent = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const v = videoRef.current;
      if (!v || !v.duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      v.currentTime = ratio * v.duration;
      setProgress(ratio);
      setCurrentTime(ratio * v.duration);
    },
    [],
  );

  /* ------------------------------- effects ------------------------------- */
  // Keep the muted property in sync (the JSX attribute alone is unreliable)
  useEffect(() => {
    const v = videoRef.current;
    if (v) v.muted = muted;
  }, [muted]);

  // Video event listeners + autoplay when scrolled into view
  useEffect(() => {
    const v = videoRef.current;
    const frame = frameRef.current;
    if (!v || !frame) return;

    const onPlay = () => {
      setIsPlaying(true);
      scheduleHide();
    };
    const onPause = () => {
      setIsPlaying(false);
      setShowControls(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
    const onTime = () => {
      if (!scrubbing.current && v.duration) {
        setProgress(v.currentTime / v.duration);
        setCurrentTime(v.currentTime);
      }
    };
    const onDuration = () => {
      if (Number.isFinite(v.duration)) setDuration(v.duration);
    };
    const onFsChange = () =>
      setIsFullscreen(document.fullscreenElement === frame);

    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onDuration);
    v.addEventListener("durationchange", onDuration);
    document.addEventListener("fullscreenchange", onFsChange);

    // Metadata may already be loaded before listeners attached
    if (v.readyState >= 1) onDuration();

    // Autoplay (muted) whenever the showreel is well in view; pause offscreen
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!userPaused.current) v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(frame);

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onDuration);
      v.removeEventListener("durationchange", onDuration);
      document.removeEventListener("fullscreenchange", onFsChange);
      io.disconnect();
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [scheduleHide]);

  /* -------------------------------- render ------------------------------- */
  return (
    <section id="showreel" className="border-y border-white/5 bg-coal py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading overline={data.overline} title={data.title} sub={data.sub} />

        <Reveal y={44}>
          <div className="relative">
            {/* Ambient glow behind the frame — box stays inside the frame and
                the blur bleeds outward visually without creating scroll overflow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(60%_70%_at_50%_45%,rgba(37,99,235,0.26),transparent_75%)] blur-2xl md:rounded-2xl"
            />

            {/* Player frame */}
            <div
              ref={frameRef}
              onPointerMove={poke}
              onClick={togglePlay}
              className={`group relative z-10 cursor-pointer overflow-hidden border border-white/10 bg-ink shadow-[0_40px_120px_-30px_rgba(37,99,235,0.4)] ${
                isFullscreen ? "flex items-center justify-center rounded-none border-0" : "rounded-xl md:rounded-2xl"
              }`}
            >
              <video
                ref={videoRef}
                src={data.videoUrl}
                poster={data.posterUrl}
                loop
                playsInline
                preload="metadata"
                className={
                  isFullscreen
                    ? "h-full w-full bg-black object-contain"
                    : "aspect-video w-full object-cover"
                }
              />

              {/* Top / bottom scrims */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/70 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
              />

              {/* Top-left chip + top-right duration */}
              <div
                aria-hidden
                className={`absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-3.5 py-1.5 backdrop-blur-md md:left-6 md:top-6 ${showControls || !isPlaying ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white md:text-xs">
                  {data.chipLabel}
                </span>
              </div>
              <div
                aria-hidden
                className={`absolute right-4 top-4 rounded-full border border-white/15 bg-ink/60 px-3.5 py-1.5 text-[10px] font-medium tabular-nums text-zinc-300 backdrop-blur-md md:right-6 md:top-6 md:text-xs ${showControls || !isPlaying ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
              >
                {fmt(duration)}
              </div>

              {/* Center play button (paused state) */}
              <AnimatePresence>
                {!isPlaying && (
                  <motion.div
                    key="big-play"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 z-10 flex items-center justify-center"
                  >
                    <motion.button
                      type="button"
                      aria-label="Play showreel"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                      }}
                      whileHover={{ scale: 1.07 }}
                      whileTap={{ scale: 0.94 }}
                      className="glossy-accent flex size-16 items-center justify-center rounded-full text-white shadow-[0_0_60px_rgba(37,99,235,0.55)] md:size-20"
                    >
                      <Play className="ml-1 size-7 fill-current md:size-9" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom control bar */}
              <AnimatePresence>
                {(showControls || !isPlaying) && (
                  <motion.div
                    key="controls"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute inset-x-0 bottom-0 z-20 px-3 pb-3 md:px-6 md:pb-6"
                  >
                    <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-ink/70 px-3 py-2 backdrop-blur-xl md:gap-4 md:px-5 md:py-2.5">
                      <button
                        type="button"
                        aria-label={isPlaying ? "Pause" : "Play"}
                        onClick={togglePlay}
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover md:size-9"
                      >
                        {isPlaying ? (
                          <Pause className="size-3.5 fill-current md:size-4" />
                        ) : (
                          <Play className="ml-0.5 size-3.5 fill-current md:size-4" />
                        )}
                      </button>

                      <span className="shrink-0 text-[10px] font-medium tabular-nums text-zinc-300 md:text-xs">
                        {fmt(currentTime)}{" "}
                        <span className="hidden text-zinc-500 sm:inline">
                          / {fmt(duration)}
                        </span>
                      </span>

                      {/* Seek bar */}
                      <div
                        role="slider"
                        aria-label="Seek video"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(progress * 100)}
                        tabIndex={0}
                        onPointerDown={(e) => {
                          try {
                            e.currentTarget.setPointerCapture(e.pointerId);
                          } catch {
                            /* synthetic / inactive pointer — dragging still works */
                          }
                          scrubbing.current = true;
                          seekFromEvent(e);
                        }}
                        onPointerMove={(e) => {
                          if (scrubbing.current) seekFromEvent(e);
                        }}
                        onPointerUp={() => {
                          scrubbing.current = false;
                        }}
                        onPointerCancel={() => {
                          scrubbing.current = false;
                        }}
                        onKeyDown={(e) => {
                          const v = videoRef.current;
                          if (!v) return;
                          if (e.key === "ArrowRight") v.currentTime = Math.min(v.duration || 0, v.currentTime + 5);
                          if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
                        }}
                        className="group/seek relative flex min-w-0 flex-1 cursor-pointer items-center py-2.5"
                      >
                        <div className="relative h-1.5 w-full rounded-full bg-white/15">
                          <div
                            className="absolute inset-y-0 left-0 rounded-full bg-accent"
                            style={{ width: `${progress * 100}%` }}
                          />
                          <div
                            className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(37,99,235,0.8)] transition-transform duration-200 group-hover/seek:scale-125"
                            style={{ left: `${progress * 100}%` }}
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={muted ? "Unmute" : "Mute"}
                        onClick={toggleMute}
                        className="shrink-0 rounded-full p-2 text-zinc-300 transition-colors hover:text-white"
                      >
                        {muted ? (
                          <VolumeX className="size-4 md:size-[18px]" />
                        ) : (
                          <Volume2 className="size-4 md:size-[18px]" />
                        )}
                      </button>
                      <button
                        type="button"
                        aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                        onClick={toggleFullscreen}
                        className="shrink-0 rounded-full p-2 text-zinc-300 transition-colors hover:text-white"
                      >
                        {isFullscreen ? (
                          <Minimize className="size-4 md:size-[18px]" />
                        ) : (
                          <Maximize className="size-4 md:size-[18px]" />
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Caption + CTA */}
        <div className="mt-10 flex flex-col items-center gap-6 text-center md:mt-12 md:flex-row md:items-center md:justify-between md:text-left">
          <Reveal delay={0.1}>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
              {data.caption}
            </p>
          </Reveal>
          <Reveal delay={0.2} className="shrink-0">
            <AccentButton href={data.ctaHref}>{data.ctaLabel}</AccentButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
