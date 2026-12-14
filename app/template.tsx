"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Smooth page transition. Starts mostly visible so first paint is never blank. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.6, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
