"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Placeholder logo – replace with your actual logo asset path
const Logo = () => (
  <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="10" />
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontSize="30" fill="currentColor">
      SaaS
    </text>
  </svg>
);

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  // Simulate loading completion after a short delay (adjust as needed)
  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: [0, 15, -15, 0] }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <Logo />
      </motion.div>
    </motion.div>
  );
}
