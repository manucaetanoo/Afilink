"use client";

import { PauseIcon, PlayIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

const demoSrc = "/videos/afilink-demo-afiliados.mp4";

export default function AffiliateDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackChoice = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const syncPlayback = () => {
      if (inView && (playbackChoice.current ?? !reducedMotion.matches)) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.4;
      syncPlayback();
    }, { threshold: 0.4 });

    observer.observe(video);
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    playbackChoice.current = video.paused;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <figure>
      <video
        ref={videoRef}
        aria-labelledby="affiliate-demo-title"
        className={s.affiliateVideo}
        width={1280}
        height={720}
        poster="/videos/afilink-demo-afiliados.webp"
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={demoSrc} type="video/mp4" />
        <a href={demoSrc}>Abrir el video</a>
      </video>
      <figcaption className={s.demoCaption}>
        <span id="affiliate-demo-title">De recomendar a ganar</span>
        <button type="button" className={s.demoToggle} onClick={togglePlayback}>
          {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
          {playing ? "Pausar" : "Reproducir"}
        </button>
      </figcaption>
    </figure>
  );
}
