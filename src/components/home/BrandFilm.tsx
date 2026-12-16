"use client";

import { useEffect, useRef, useState } from "react";
import { IconPause, IconPlay, IconSoundOff, IconSoundOn } from "@/components/ui/Icons";

/**
 * Le film de la plantation : lecture muette et en boucle quand il entre à l'écran,
 * pause quand il en sort. Boutons lecture/pause et son ; avec les animations
 * réduites, il attend qu'on le lance.
 */
export function BrandFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) void v.play().catch(() => {});
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current!;
    if (v.paused) {
      userPaused.current = false;
      void v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = video.current!;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      void v.play().catch(() => {});
    }
  };

  const btn =
    "grid size-11 place-items-center rounded-full bg-ivory/85 text-cacao backdrop-blur-sm transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <figure className="relative overflow-hidden bg-cacao">
      <video
        ref={video}
        className="block aspect-[720/980] h-auto w-full object-cover"
        src="/videos/plantation.mp4"
        poster="/images/photo/plantation-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Film Ivoryblue : la récolte du cacao dans le Moyen-Comoé, l'écabossage, la fermentation et le séchage des fèves."
      />
      <div className="absolute bottom-4 left-4 flex gap-2">
        <button type="button" onClick={toggle} className={btn} aria-label={playing ? "Mettre le film en pause" : "Lire le film"}>
          {playing ? <IconPause /> : <IconPlay />}
        </button>
        <button type="button" onClick={toggleSound} className={btn} aria-label={muted ? "Activer le son" : "Couper le son"}>
          {muted ? <IconSoundOff /> : <IconSoundOn />}
        </button>
      </div>
    </figure>
  );
}
