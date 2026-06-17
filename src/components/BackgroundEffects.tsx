"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

function StarField() {
  const ref = useRef<any>();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotX = useSpring(useTransform(mouseY, [-200, 200], [0.15, -0.15]), { stiffness: 120, damping: 20 });
  const rotY = useSpring(useTransform(mouseX, [-200, 200], [-0.15, 0.15]), { stiffness: 120, damping: 20 });

  // Generate random points
  const sphere = new Float32Array(3000 * 3);
  for (let i = 0; i < 3000; i++) {
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(Math.random() * 2 - 1);
    const r = Math.cbrt(Math.random()) * 1.5;
    sphere[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    sphere[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    sphere[i * 3 + 2] = r * Math.cos(phi);
  }

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX - innerWidth / 2);
      mouseY.set(e.clientY - innerHeight / 2);
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, [mouseX, mouseY]);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += rotX.get() * 0.001;
      ref.current.rotation.y += rotY.get() * 0.001;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#8b5cf6" size={0.002} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
}

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full bg-background overflow-hidden">
      {/* Aurora Effect */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/30 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-secondary/20 blur-[150px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-accent/20 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1s" }} />

      {/* 3D Starfield */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <StarField />
        </Canvas>
      </div>
    </div>
  );
}
