"use client";

import { motion, MotionProps } from "framer-motion";
import { staggerContainer } from "../utils/animations";

export default function SectionMotion({
  children,
  className = "",
  ...props
}: React.PropsWithChildren<{ className?: string } & MotionProps>) {
  return (
    <motion.section
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
