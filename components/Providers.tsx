"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/** Honour the visitor's reduced-motion setting across every Framer Motion animation. */
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
