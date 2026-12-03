"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function PortfolioNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const updateIndicatorRef = useRef<() => void>(() => {});
  const active =
    pathname === "/"
      ? "work"
      : pathname.startsWith("/stack")
        ? "stack"
        : pathname === "/about"
          ? "about"
          : pathname === "/contact"
            ? "contact"
            : null;

  useGSAP((_, contextSafe) => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator || !contextSafe) return;

    let initialized = false;
    const updateIndicator = contextSafe(() => {
      const activeLink = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!activeLink) {
        gsap.set(indicator, { autoAlpha: 0 });
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const destination = {
        x: linkRect.left - navRect.left,
        y: linkRect.bottom - navRect.top - 7,
        width: linkRect.width,
      };

      if (!initialized || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(indicator, { ...destination, autoAlpha: 1 });
        initialized = true;
        return;
      }

      gsap.to(indicator, {
        ...destination,
        autoAlpha: 1,
        duration: 0.48,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    });

    updateIndicatorRef.current = updateIndicator;
    updateIndicator();

    const resizeObserver = new ResizeObserver(updateIndicator);
    resizeObserver.observe(nav);
    nav.querySelectorAll("a").forEach((link) => resizeObserver.observe(link));

    return () => {
      resizeObserver.disconnect();
      updateIndicatorRef.current = () => {};
    };
  }, { scope: navRef });

  useEffect(() => {
    updateIndicatorRef.current();
  }, [pathname]);

  return (
    <nav ref={navRef} className="portfolio-nav" aria-label="Main navigation">
      <span ref={indicatorRef} className="portfolio-nav-indicator" aria-hidden="true" />
      <Link
        href="/"
        scroll={false}
        aria-current={active === "work" ? "page" : undefined}
        className="portfolio-nav-link"
      >
        Work
      </Link>
      <Link
        href="/stack"
        scroll={false}
        aria-current={active === "stack" ? "page" : undefined}
        className="portfolio-nav-link"
      >
        Stack
      </Link>
      <Link
        href="/about"
        scroll={false}
        aria-current={active === "about" ? "page" : undefined}
        className="portfolio-nav-link"
      >
        About
      </Link>
      <Link
        href="/contact"
        scroll={false}
        aria-current={active === "contact" ? "page" : undefined}
        className="portfolio-nav-link"
      >
        Contact
      </Link>
    </nav>
  );
}
