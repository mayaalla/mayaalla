"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type ProjectCardMotionProps = {
  children: ReactNode;
  titleId: string;
};

export function ProjectCardMotion({ children, titleId }: ProjectCardMotionProps) {
  const cardRef = useRef<HTMLElement>(null);

  useGSAP((_, contextSafe) => {
    const card = cardRef.current;
    if (!card || !contextSafe) return;

    let pointerActive = false;
    let focusActive = false;
    let reduceMotion = false;
    const media = gsap.matchMedia();

    const updateScale = contextSafe(() => {
      if (reduceMotion) {
        gsap.set(".project-image", { scale: 1 });
        return;
      }

      const active = pointerActive || focusActive;
      gsap.to(".project-image", {
        scale: active ? 1.025 : 1,
        duration: active ? 0.45 : 0.28,
        ease: "power2.out",
        overwrite: "auto",
      });
    });

    media.add(
      { reduceMotion: "(prefers-reduced-motion: reduce)" },
      (context) => {
        reduceMotion = Boolean(context.conditions?.reduceMotion);
        updateScale();
      },
    );

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pointerActive = true;
      updateScale();
    };

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pointerActive = false;
      updateScale();
    };

    const handleFocusIn = () => {
      focusActive = true;
      updateScale();
    };

    const handleFocusOut = (event: FocusEvent) => {
      if (event.relatedTarget instanceof Node && card.contains(event.relatedTarget)) return;

      focusActive = false;
      updateScale();
    };

    card.addEventListener("pointerenter", handlePointerEnter);
    card.addEventListener("pointerleave", handlePointerLeave);
    card.addEventListener("focusin", handleFocusIn);
    card.addEventListener("focusout", handleFocusOut);

    return () => {
      card.removeEventListener("pointerenter", handlePointerEnter);
      card.removeEventListener("pointerleave", handlePointerLeave);
      card.removeEventListener("focusin", handleFocusIn);
      card.removeEventListener("focusout", handleFocusOut);
      media.revert();
    };
  }, { scope: cardRef });

  return (
    <article ref={cardRef} aria-labelledby={titleId}>
      {children}
    </article>
  );
}
