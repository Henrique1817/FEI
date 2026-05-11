"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useDriftTransitions(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>(".drift-section");

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { skewX: 6, xPercent: -3, opacity: 0.8 },
          {
            skewX: 0,
            xPercent: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top 35%",
              scrub: 0.6,
            },
          },
        );

        gsap.fromTo(
          section.querySelectorAll("[data-stagger]"),
          { x: -90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.45,
            ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    },
    { scope, dependencies: [scope] },
  );
}
