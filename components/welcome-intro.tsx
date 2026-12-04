"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const storageKey = "maya-portfolio-welcome-intro-seen";
const greetings = ["Hello", "Bonjour", "Hola", "مرحبا", "こんにちは"];
const letterInterval = 0.05;
const wordHold = 0.1;
const transitionDuration = 0.1;
const revealDuration = 0.58;

export function WelcomeIntro() {
  const introRef = useRef<HTMLElement>(null);
  const greetingRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const dismissRef = useRef<() => void>(() => {});

  useGSAP((_, contextSafe) => {
    const intro = introRef.current;
    const greeting = greetingRef.current;
    const html = document.documentElement;

    if (!intro || !greeting || html.dataset.welcomeIntro !== "active" || !contextSafe) return;

    const page = document.getElementById("smooth-wrapper");
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const mainContent = page?.querySelector<HTMLElement>("#main-content");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fallbackRequested = html.dataset.welcomeIntroFallback === "active";
    const timeline = gsap.timeline();
    const supportsMask = CSS.supports("mask-image", "radial-gradient(circle, transparent, black)");
    let finished = false;
    let dismissing = false;

    intro.dataset.animationReady = "true";
    delete html.dataset.welcomeIntroFallback;
    if (page) page.inert = true;
    skipRef.current?.focus({ preventScroll: true });

    const finish = () => {
      if (finished) return;
      finished = true;

      try {
        window.localStorage.setItem(storageKey, "1");
      } catch (error) {
        console.error("Could not save the welcome intro preference.", error);
      }

      html.removeAttribute("data-welcome-intro");
      delete html.dataset.welcomeIntroFallback;
      if (page) page.inert = false;

      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      } else {
        mainContent?.focus({ preventScroll: true });
      }
    };

    const revealPage = contextSafe((duration = revealDuration) => {
      if (finished || dismissing) return;
      dismissing = true;
      timeline.kill();
      gsap.killTweensOf([intro, greeting]);

      if (reduceMotion) {
        gsap.to(intro, {
          autoAlpha: 0,
          duration: 0.2,
          ease: "power1.out",
          onComplete: finish,
        });
        return;
      }

      if (supportsMask) {
        const radius = Math.hypot(window.innerWidth, window.innerHeight);
        gsap.to(intro, {
          "--welcome-reveal-radius": `${radius}px`,
          duration,
          ease: "power3.inOut",
          onComplete: finish,
        });
      } else {
        gsap.to(intro, {
          clipPath: "circle(0% at 50% 50%)",
          duration,
          ease: "power3.inOut",
          onComplete: finish,
        });
      }
    });
    dismissRef.current = () => revealPage(0.42);

    const onKeyDown = contextSafe((event: KeyboardEvent) => {
      if (event.key === "Tab") {
        event.preventDefault();
        skipRef.current?.focus();
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        revealPage(0.42);
      }
    });
    const onAnimationEnd = (event: AnimationEvent) => {
      if (
        event.target === intro &&
        event.animationName === "welcome-intro-fallback-reveal"
      ) {
        finish();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    intro.addEventListener("animationend", onAnimationEnd);
    gsap.set(intro, { autoAlpha: 1, "--welcome-reveal-radius": "0px" });

    if (fallbackRequested) {
      greeting.textContent = "Hello";
      revealPage(0.42);
    } else if (reduceMotion) {
      greeting.textContent = "Hello";
      timeline
        .to(intro, { autoAlpha: 0, duration: 0.2, ease: "power1.out" }, 0.3)
        .call(finish);
    } else {
      let position = 0.05;

      greetings.forEach((word, wordIndex) => {
        if (wordIndex > 0) {
          position += wordHold;
          timeline.to(
            greeting,
            { autoAlpha: 0, y: -4, duration: transitionDuration, ease: "power2.in" },
            position,
          );
          position += transitionDuration;
        }

        let partial = "";
        Array.from(word).forEach((letter) => {
          partial += letter;
          const text = partial;

          timeline.call(
            contextSafe(() => {
              greeting.textContent = text;
              gsap.fromTo(
                greeting,
                { y: 7, scale: 0.985, autoAlpha: 0.65 },
                {
                  y: 0,
                  scale: 1,
                  autoAlpha: 1,
                  duration: 0.16,
                  ease: "power3.out",
                  overwrite: "auto",
                },
              );
            }),
            [],
            position,
          );
          position += letterInterval;
        });
      });

      position += 0.1;
      timeline
        .to(
          intro,
          supportsMask
            ? {
                "--welcome-reveal-radius": `${Math.hypot(window.innerWidth, window.innerHeight)}px`,
                duration: revealDuration,
                ease: "power3.inOut",
              }
            : {
                clipPath: "circle(0% at 50% 50%)",
                duration: revealDuration,
                ease: "power3.inOut",
              },
          position,
        )
        .call(finish);
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      intro.removeEventListener("animationend", onAnimationEnd);
      dismissRef.current = () => {};
      if (page) page.inert = false;
    };
  }, { scope: introRef });

  return (
    <section
      ref={introRef}
      className="welcome-intro"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-intro-title"
    >
      <h2 id="welcome-intro-title" className="sr-only">Welcome</h2>
      <p ref={greetingRef} className="welcome-intro-word" dir="auto" aria-hidden="true">H</p>
      <button
        ref={skipRef}
        className="welcome-intro-skip"
        type="button"
        onClick={() => dismissRef.current()}
      >
        Skip intro
      </button>
    </section>
  );
}
