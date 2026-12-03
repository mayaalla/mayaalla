"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import useMeasure from "react-use-measure";
import { cn } from "@/lib/utils";

type InfiniteSliderProps = {
  children: ReactNode;
  gap?: number;
  speed?: number;
  speedOnHover?: number;
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  speed = 40,
  speedOnHover = 20,
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [groupRef, { width }] = useMeasure();
  const translation = useMotionValue(0);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const previousWidthRef = useRef(0);
  const isRunningRef = useRef(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const targetSpeed = Math.max(isHovered ? speedOnHover : speed, 1);

  useLayoutEffect(() => {
    if (!width) return;

    const previousWidth = previousWidthRef.current;
    if (!previousWidth) {
      translation.set(reverse ? -width : 0);
    } else if (previousWidth !== width) {
      const currentProgress = reverse
        ? (translation.get() + previousWidth) / previousWidth
        : -translation.get() / previousWidth;
      translation.set(reverse ? (currentProgress - 1) * width : -currentProgress * width);
      setIsTransitioning(true);
    }

    previousWidthRef.current = width;
  }, [reverse, translation, width]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let isIntersecting = false;
    const updateVisibility = () => {
      const shouldRun = !document.hidden && isIntersecting;
      isRunningRef.current = shouldRun;
      setIsRunning(shouldRun);
    };
    const observer = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      updateVisibility();
    });

    observer.observe(slider);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!width || prefersReducedMotion) return;

    const from = reverse ? -width : 0;
    const to = reverse ? 0 : -width;
    let animation: ReturnType<typeof animate>;

    if (isTransitioning) {
      const current = translation.get();
      const remainingDistance = Math.abs(to - current);

      animation = animate(translation, [current, to], {
        ease: "linear",
        duration: Math.max(remainingDistance / targetSpeed, 0.001),
        onComplete: () => setIsTransitioning(false),
      });
    } else {
      animation = animate(translation, [from, to], {
        ease: "linear",
        duration: width / targetSpeed,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0,
      });
    }

    animationRef.current = animation;
    if (!isRunningRef.current) animation.pause();

    return () => {
      animation.stop();
      if (animationRef.current === animation) animationRef.current = null;
    };
  }, [isTransitioning, prefersReducedMotion, reverse, targetSpeed, translation, width]);

  useEffect(() => {
    const animation = animationRef.current;
    if (isRunning) animation?.play();
    else animation?.pause();
  }, [isRunning]);

  const changeSpeed = (hovered: boolean) => {
    setIsHovered(hovered);
    setIsTransitioning(true);
  };

  return (
    <div
      className={cn("infinite-slider", className)}
      data-running={isRunning}
      onPointerEnter={() => changeSpeed(true)}
      onPointerLeave={() => changeSpeed(false)}
      ref={sliderRef}
      style={{ "--infinite-slider-gap": `${gap}px` } as CSSProperties}
    >
      <motion.div
        className="infinite-slider-track"
        style={prefersReducedMotion ? undefined : { x: translation }}
      >
        <div className="infinite-slider-group" ref={groupRef}>
          {children}
        </div>
        <div aria-hidden="true" className="infinite-slider-group" inert>
          {children}
        </div>
        <div aria-hidden="true" className="infinite-slider-group" inert>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
