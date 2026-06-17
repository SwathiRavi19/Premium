"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);

  // Initialize GSAP plugins once on client
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    setLoading(false);
  }, []);

  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased`}>
        {loading && <LoadingScreen />}
        <MotionConfig reducedMotion={useReducedMotion() ? "reduce" : "allow"}>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
