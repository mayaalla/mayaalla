"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function SmoothCursor() {
  const cursorRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    if (!cursor || !media.matches) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power2.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power2.out" });
    let visible = false;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      xTo(event.clientX);
      yTo(event.clientY);
      if (!visible) {
        visible = true;
        gsap.to(cursor, { autoAlpha: 1, duration: 0.1, overwrite: "auto" });
      }
    };

    const hide = () => {
      visible = false;
      gsap.to(cursor, { autoAlpha: 0, duration: 0.1, overwrite: "auto" });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      gsap.killTweensOf(cursor);
      gsap.set(cursor, { clearProps: "transform,opacity,visibility" });
    };
  }, []);

  return (
    <svg
      ref={cursorRef}
      className="smooth-cursor"
      width="22"
      height="26"
      viewBox="0 0 22 26"
      aria-hidden="true"
    >
      <path d="M2 1.5v19l5.2-5.2 4.1 8.2 3.2-1.6-4-8.1h7.2L2 1.5Z" />
    </svg>
  );
}
