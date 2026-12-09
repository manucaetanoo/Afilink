"use client";

import { PauseIcon, PlayIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import s from "./home.module.css";

const demoPath = "/videos/afilink-demo-afiliados";
const portraitQuery = "(max-width: 600px) and (orientation: portrait)";

function subscribeToViewport(callback: () => void) {
  const query = window.matchMedia(portraitQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function usePortraitVideo() {
  return useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(portraitQuery).matches,
    () => false,
  );
}

export default function AffiliateDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackChoice = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const portrait = usePortraitVideo();
  const mediaPath = portrait ? `${demoPath}-mobile` : demoPath;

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
  }, [portrait]);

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
        src={`${mediaPath}.mp4`}
        width={portrait ? 1080 : 1920}
        height={portrait ? 1920 : 1080}
        poster={`${mediaPath}.webp`}
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
      >
        <a href={`${mediaPath}.mp4`}>Abrir el video</a>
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
