"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const LAYERS = [0, 1, 2, 3, 4, 5];

/** Extruded 3D "X" that draws itself on load and tilts toward the pointer. */
export default function HeroMark() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-1, 1], [14, -14]), {
    stiffness: 80,
    damping: 16,
  });
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-18, 18]), {
    stiffness: 80,
    damping: 16,
  });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[-18vw] top-[10svh] w-[min(86vw,36rem)] opacity-50 sm:right-[-8vw] lg:right-[2vw] lg:top-1/2 lg:-translate-y-1/2 lg:opacity-100"
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="relative aspect-square w-full"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute inset-0"
            style={{ transform: "translateZ(-150px)" }}
          >
            <svg
              viewBox="0 0 400 400"
              className="h-full w-full animate-spin-slow"
              fill="none"
            >
              <circle
                cx="200"
                cy="200"
                r="190"
                stroke="#C89B3C"
                strokeOpacity="0.3"
                strokeDasharray="2 10"
              />
              <circle
                cx="200"
                cy="200"
                r="150"
                stroke="#00D9FF"
                strokeOpacity="0.18"
              />
            </svg>
          </div>

          {LAYERS.map((i) => {
            const front = i === 0;
            const back = i === LAYERS.length - 1;
            const stroke = front ? "#FFFFFF" : back ? "#00D9FF" : "#C89B3C";
            const opacity = front ? 0.95 : back ? 0.45 : 0.75 - i * 0.12;
            return (
              <svg
                key={i}
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                style={{
                  transform: `translateZ(${-i * 18}px) translateX(${back ? 10 : 0}px)`,
                }}
                fill="none"
              >
                {["M70 70L330 330", "M330 70L70 330"].map((d) => (
                  <motion.path
                    key={d}
                    d={d}
                    pathLength={1}
                    strokeDasharray="1"
                    stroke={stroke}
                    strokeOpacity={opacity}
                    strokeWidth={front ? 2 : 7}
                    strokeLinecap="square"
                    initial={{ strokeDashoffset: 1 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 1.6,
                      delay: 0.5 + i * 0.06,
                      ease: [0.65, 0, 0.35, 1],
                    }}
                  />
                ))}
              </svg>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}
