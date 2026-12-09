"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./product.module.css";

export type ClassSampleProps = {
  driveFileId: string;
  thumbnail: string;
  title: string;
  caption: string;
};

export default function ClassSample({ driveFileId, thumbnail, title, caption }: ClassSampleProps) {
  const [showPlayer, setShowPlayer] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (showPlayer && window.matchMedia("(max-width: 760px)").matches) {
      playerRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [showPlayer]);

  return (
    <div className={s.classSample}>
      <button
        type="button"
        className={showPlayer ? s.classSampleClose : s.classSampleButton}
        aria-expanded={showPlayer}
        onClick={() => setShowPlayer((open) => !open)}
      >
        {showPlayer ? "Cerrar muestra" : (
          <>
            <Image
              src={thumbnail}
              alt=""
              width={720}
              height={405}
              className={s.classSampleImage}
              unoptimized
            />
            <span className={s.classSampleCaption}>
              <span className={s.classSamplePlay} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4v16l13-8L7 4Z" />
                </svg>
              </span>
              {caption}
            </span>
          </>
        )}
      </button>
      {showPlayer && (
        <iframe
          ref={playerRef}
          className={s.classSamplePlayer}
          src={`https://drive.google.com/file/d/${driveFileId}/preview`}
          title={title}
          allow="autoplay 'none'"
          allowFullScreen
        />
      )}
    </div>
  );
}
