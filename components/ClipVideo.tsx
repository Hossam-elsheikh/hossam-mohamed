"use client";

import { useEffect, useRef } from "react";

interface Props {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
}

/** A silent looping clip that only loads and plays while it's on screen. */
export default function ClipVideo({ label, ...video }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return <video ref={ref} {...video} aria-label={label} muted loop playsInline preload="none" />;
}
