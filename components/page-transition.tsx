"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);

  useGSAP(
    () => {
      if (!hasMounted.current) {
        hasMounted.current = true;
        return;
      }

      const content = contentRef.current;
      if (!content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        content,
        { autoAlpha: 0, y: 6 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        },
      );
    },
    { dependencies: [pathname], scope: contentRef, revertOnUpdate: true },
  );

  return <div ref={contentRef}>{children}</div>;
}
