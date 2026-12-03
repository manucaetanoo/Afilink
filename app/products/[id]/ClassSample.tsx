"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./product.module.css";

const previewUrl = "https://drive.google.com/file/d/1-UcZ9IyYoX4Fk-zCDkaywVTKdf_dmPWn/preview";

export default function ClassSample() {
  const [showPlayer, setShowPlayer] = useState(false);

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
              src="/img/reparacion-celulares-muestra.webp"
              alt=""
              width={720}
              height={405}
              className={s.classSampleImage}
              unoptimized
            />
            <span className={s.classSampleCaption}>
              <span className={s.classSamplePlay} aria-hidden="true">▶</span>
              Mirá 18 segundos de una clase real
            </span>
          </>
        )}
      </button>
      {showPlayer && (
        <iframe
          className={s.classSamplePlayer}
          src={previewUrl}
          title="Muestra de una clase de Reparación de Celulares"
          allow="autoplay 'none'"
          allowFullScreen
        />
      )}
    </div>
  );
}
