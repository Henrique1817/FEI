"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface SkillTreePathProps {
  color?: string;
}

export default function SkillTreePath({ color = "#39ff14" }: SkillTreePathProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRefDesktop = useRef<SVGPathElement>(null);
  const pathRefMobile = useRef<SVGPathElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const paths = [pathRefDesktop.current, pathRefMobile.current].filter(Boolean) as SVGPathElement[];
    
    paths.forEach((path) => {
      const length = path.getTotalLength();
      
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 30%",
          end: "bottom 70%",
          scrub: 1,
        },
      });
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none -z-10">
      {/* Desktop Wavy Path */}
      <svg className="hidden md:block w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {/* Base Dashed Line */}
        <path
          d="M 50 0 C 60 10, 60 15, 50 25 C 40 35, 40 40, 50 50 C 60 60, 60 65, 50 75 C 40 85, 40 90, 50 100"
          fill="none"
          stroke="#27272a"
          strokeWidth="1"
          strokeDasharray="2,2"
          vectorEffect="non-scaling-stroke"
        />
        {/* Colored Fill Line */}
        <path
          ref={pathRefDesktop}
          d="M 50 0 C 60 10, 60 15, 50 25 C 40 35, 40 40, 50 50 C 60 60, 60 65, 50 75 C 40 85, 40 90, 50 100"
          fill="none"
          stroke={color}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      
      {/* Mobile Straight Line */}
      <svg className="md:hidden w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path
          d="M 3 0 L 3 100"
          fill="none"
          stroke="#27272a"
          strokeWidth="1"
          strokeDasharray="2,2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          ref={pathRefMobile}
          d="M 3 0 L 3 100"
          fill="none"
          stroke={color}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
    </div>
  );
}
