"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export function SmoothScrollController() {
  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    let smoother: ScrollSmoother | undefined;

    const updateSmoother = () => {
      if (media.matches && !smoother) {
        smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.2,
          smoothTouch: 0,
          effects: false,
        });
      } else if (!media.matches && smoother) {
        smoother.kill();
        smoother = undefined;
      }
    };

    updateSmoother();
    media.addEventListener("change", updateSmoother);

    return () => {
      media.removeEventListener("change", updateSmoother);
      smoother?.kill();
    };
  }, []);

  return null;
}
