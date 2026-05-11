"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import WebGLBackground from "../3d/WebGLBackground";

gsap.registerPlugin(ScrollTrigger);

const phrases = [
  "print('Hello World')",
  "console.log('Level Up')",
  "<h1>Code to Win</h1>",
  "def become_master():"
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showGlitch, setShowGlitch] = useState(false);

  // Efeito Máquina de Escrever (Typewriter) Rotativo
  useEffect(() => {
    let timeout: NodeJS.Timeout | undefined;
    let secondaryTimeout: NodeJS.Timeout | undefined;
    const fullText = phrases[currentPhrase];

    if (isDeleting) {
      if (typedText === "") {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setCurrentPhrase((prev) => (prev + 1) % phrases.length);
          setShowGlitch(false);
        }, 120);
      } else {
        timeout = setTimeout(() => {
          setTypedText(fullText.substring(0, typedText.length - 1));
        }, 40); // Velocidade de apagar
      }
    } else {
      if (typedText === fullText) {
        secondaryTimeout = setTimeout(() => {
          setShowGlitch(true);
        }, 0);
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2500); // Tempo parado mostrando a frase
      } else {
        timeout = setTimeout(() => {
          setTypedText(fullText.substring(0, typedText.length + 1));
        }, 80); // Velocidade de digitar
      }
    }

    return () => {
      if (timeout) clearTimeout(timeout);
      if (secondaryTimeout) clearTimeout(secondaryTimeout);
    };
  }, [typedText, isDeleting, currentPhrase]);

  useGSAP(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline();

    // 1. Animação de Entrada (Abertura de Cortina Retro)
    tl.fromTo(overlayRef.current, 
      { scaleY: 1 }, 
      { scaleY: 0, duration: 1.2, ease: "power4.inOut", transformOrigin: "bottom" }
    )
    .fromTo(textRef.current,
      { opacity: 0, y: 50, filter: "blur(10px)", scale: 0.9 },
      { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, duration: 1.2, ease: "elastic.out(1, 0.75)" },
      "-=0.6"
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo(buttonRef.current,
      { opacity: 0, scale: 0.8, rotationX: -45 },
      { opacity: 1, scale: 1, rotationX: 0, duration: 1, ease: "back.out(1.7)" },
      "-=0.6"
    )
    .fromTo(scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 0.7, duration: 1, ease: "power2.inOut" },
      "-=0.2"
    );

    // 2. Parallax com ScrollTrigger (Efeito de Mergulho)
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 0.5,
      animation: gsap.timeline()
        .fromTo(textRef.current, { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }, { y: -200, opacity: 0, scale: 0.8, filter: "blur(10px)", ease: "none" }, 0)
        .fromTo(subtitleRef.current, { y: 0, opacity: 1 }, { y: -120, opacity: 0, ease: "none" }, 0)
        .fromTo(buttonRef.current, { y: 0, opacity: 1, scale: 1 }, { y: -60, opacity: 0, scale: 0.9, ease: "none" }, 0)
        .fromTo(scrollIndicatorRef.current, { y: 0, opacity: 0.7 }, { opacity: 0, y: 50, ease: "none" }, 0)
    });

  }, { scope: containerRef });

  const handleStartClick = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  return (
    <section ref={containerRef} className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-dark-bg border-b-2 border-neon-green/30 perspective-1000">
      
      {/* Cortina de Entrada */}
      <div ref={overlayRef} className="absolute inset-0 bg-neon-green z-50 pointer-events-none" />
      
      {/* Background 3D com Degradês para Legibilidade */}
      <div className="absolute inset-0 z-0">
        <WebGLBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/90 via-transparent to-dark-bg/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-dark-bg/40 to-dark-bg/95" />
      </div>
      
      {/* Scanline / CRT Effect Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-30 mix-blend-overlay" />

      {/* Conteúdo Principal */}
      <div className="relative z-20 text-center flex flex-col items-center px-4 w-full max-w-5xl mx-auto">
        <h1 
          ref={textRef}
          className="mb-6 font-pixel text-4xl sm:text-6xl md:text-8xl text-neon-green drop-shadow-[0_0_15px_rgba(57,255,20,0.6)] min-h-[140px] flex items-center justify-center break-all"
          style={{ transformStyle: "preserve-3d" }}
        >
          {showGlitch && typedText === phrases[currentPhrase] ? (
            <span className="glitch-text" data-text={typedText}>
              {typedText}
            </span>
          ) : (
            <span>{typedText}</span>
          )}
          {/* Cursor em Bloco Estilo Terminal */}
          <span className="animate-pulse ml-3 w-[0.6em] inline-block bg-neon-green h-[0.9em] align-baseline shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
        </h1>

        <p 
          ref={subtitleRef}
          className="text-lg md:text-2xl text-gray-300 max-w-2xl text-center mb-12 font-sans font-light tracking-wide drop-shadow-lg"
        >
          Aprenda <span className="text-pixel-purple font-semibold">Python</span>, <span className="text-arcade-orange font-semibold">HTML/CSS</span> e <span className="text-neon-green font-semibold">JS</span> codando de verdade. Mude o ambiente do jogo e veja a mágica acontecer em tempo real.
        </p>

        <button 
          ref={buttonRef}
          onClick={handleStartClick}
          className="group relative px-10 py-5 font-pixel text-xl md:text-2xl tracking-widest text-black bg-neon-green uppercase transition-all duration-300 pixel-borders hover:text-black overflow-hidden hover:scale-105 active:scale-95"
          style={{
            boxShadow: '0 0 20px rgba(57, 255, 20, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.5)'
          }}
        >
          <span className="relative z-10 flex items-center gap-3">
            Press Start
            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
          </span>
          {/* Fundo Branco de Hover preenchendo de baixo pra cima */}
          <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
          
          {/* Cantos pixelados decorativos */}
          <div className="absolute top-0 left-0 w-2 h-2 bg-dark-bg z-20" />
          <div className="absolute top-0 right-0 w-2 h-2 bg-dark-bg z-20" />
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-dark-bg z-20" />
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-dark-bg z-20" />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce"
      >
        <span className="font-pixel text-[10px] text-neon-green uppercase tracking-widest opacity-80">Scroll</span>
        <div className="w-[2px] h-8 bg-gradient-to-b from-neon-green to-transparent" />
      </div>
    </section>
  );
}
