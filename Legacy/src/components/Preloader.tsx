"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type PreloaderProps = {
  onComplete: () => void;
};

gsap.registerPlugin(useGSAP);

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete,
      });

      tl.fromTo(
        ".logo-stroke",
        { strokeDashoffset: 380 },
        { strokeDashoffset: 0, duration: 1.3 },
      )
        .to(".logo-core", { opacity: 1, duration: 0.4 }, "-=0.6")
        .to(".trail", { xPercent: 120, opacity: 0.05, duration: 0.35 }, "-=0.05")
        .to(rootRef.current, { xPercent: 120, opacity: 0, duration: 0.55, ease: "power4.in" });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#010713]"
      aria-label="Carregando FEI Legacy"
    >
      <div className="trail absolute h-40 w-80 bg-gradient-to-r from-blue-600/60 to-transparent blur-3xl" />
      <svg viewBox="0 0 240 80" className="w-64" role="img">
        <title>FEI Legacy</title>
        <path
          className="logo-stroke"
          d="M20 60 V20 H62 M20 40 H54 M82 20 V60 M82 20 H126 M82 40 H118 M82 60 H126 M146 20 V60 M146 20 H200"
          fill="none"
          stroke="#5EA2FF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ strokeDasharray: 380, strokeDashoffset: 380 }}
        />
        <circle className="logo-core opacity-0" cx="212" cy="60" r="8" fill="#0057FF" />
      </svg>
    </div>
  );
}
