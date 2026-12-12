"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * The supplied hero GIF, served as a 1920×1080 WebM/MP4 transcode
 * (24.8 MB GIF → ~0.4 MB WebM / ~0.9 MB MP4, same frames, same 10 fps).
 *
 * - The first frame is a preloaded still, so the hero paints instantly (LCP).
 * - The film plays once and rests on its final frame (logo + products),
 *   so nothing keeps moving while people read and decide.
 * - Visitors who prefer reduced motion get the final frame as a still.
 */
export default function HeroFilm({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [reduce, setReduce] = useState(false);
  // Phones and tablets get a 960px film: a quarter of the pixels to decode
  const [small, setSmall] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Read the preference after hydration so the server-rendered still and
  // the client agree, then swap to the final frame if motion is reduced.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduce(mq.matches);
    setSmall(window.innerWidth < 1024);
    setMounted(true);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {
      /* autoplay blocked: the still frame stays visible */
    });
  }, [mounted, reduce]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={reduce ? "/hero/rise-hero-poster.webp" : "/hero/rise-hero-start.webp"}
        alt="Nepsol sachet carton and Xelate capsule bottle by Rise Biosciences, lit on a dark green set"
        fill
        preload
        sizes="(min-width: 1024px) 64vw, 100vw"
        className="object-cover"
      />
      {mounted && !reduce && (
        <video
          ref={videoRef}
          muted
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={small ? "/hero/rise-hero-960.webm" : "/hero/rise-hero.webm"} type="video/webm" />
          <source src={small ? "/hero/rise-hero-960.mp4" : "/hero/rise-hero.mp4"} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
