"use client";

import { useMemo, useRef, useState } from "react";
import type { Points } from "three";
import { Canvas, useFrame } from "@react-three/fiber";

const PARTICLE_COUNT = 260;
const TEAL = "#17756D";

function ParticleField({ animate }: { animate: boolean }) {
  const pointsRef = useRef<Points>(null);

  const positions = useMemo(() => {
    const values = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      values[i * 3] = (Math.random() - 0.5) * 12;
      values[i * 3 + 1] = (Math.random() - 0.5) * 6;
      values[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return values;
  }, []);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points || !animate) return;
    points.rotation.y += delta * 0.04;
    points.rotation.x += (state.pointer.y * 0.2 - points.rotation.x) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={TEAL}
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

export default function AmbientParticles() {
  const [prefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Canvas
        frameloop={prefersReducedMotion ? "demand" : "always"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ParticleField animate={!prefersReducedMotion} />
      </Canvas>
    </div>
  );
}
