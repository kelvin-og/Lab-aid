import { useEffect, useRef, type ReactNode } from "react";
import { MOTION } from "@/lib/motion";

export function Reveal({
  children,
  delay,
  staggerIndex,
  duration = MOTION.duration.standard,
  direction = "up",
  scale = false,
  threshold = 0.1,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  staggerIndex?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  scale?: boolean;
  threshold?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect user prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-visible");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const dirClass =
    direction === "left"
      ? "reveal-left"
      : direction === "right"
        ? "reveal-right"
        : direction === "down"
          ? "reveal-down"
          : direction === "none"
            ? "reveal-none"
            : "reveal-up";

  const scaleClass = scale ? "reveal-scale" : "";

  const computedDelay =
    delay !== undefined
      ? delay
      : staggerIndex !== undefined
        ? staggerIndex * MOTION.stagger.standard
        : 0;

  const style: React.CSSProperties = {
    transitionDelay: `${computedDelay}ms`,
    ...(duration ? { transitionDuration: `${duration}ms` } : {}),
  };

  return (
    <div ref={ref} className={`reveal ${dirClass} ${scaleClass} ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
