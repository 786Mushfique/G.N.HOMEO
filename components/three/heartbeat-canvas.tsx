"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";

const MOBILE_BREAKPOINT = 768;
const DESKTOP_PARTICLES = 1800;
const MOBILE_PARTICLES = 700;
const RIBBON_WIDTH = 5.2;
const BEATS_ON_SCREEN = 3;
const FLOW_SPEED = 0.25;
const AMPLITUDE = 0.8;
const TEAL = "#17756D";

function gaussian(x: number, center: number, width: number) {
  const distance = x - center;
  return Math.exp(-(distance * distance) / (2 * width * width));
}

// One heartbeat cycle for u in [0, 1): P wave, QRS spike, T wave.
function heartbeat(u: number) {
  const p = u - Math.floor(u);
  return (
    0.1 * gaussian(p, 0.15, 0.03) -
    0.15 * gaussian(p, 0.46, 0.012) +
    1 * gaussian(p, 0.5, 0.014) -
    0.22 * gaussian(p, 0.54, 0.012) +
    0.25 * gaussian(p, 0.72, 0.05)
  );
}

function HeartbeatRibbon({ count }: { count: number }) {
  const { points, geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: TEAL,
      size: 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const obj = new THREE.Points(geo, mat);
    obj.frustumCulled = false;
    return { points: obj, geometry: geo, material: mat };
  }, [count]);

  const jitter = useMemo(
    () => Float32Array.from({ length: count * 2 }, () => Math.random() - 0.5),
    [count],
  );
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    scene.add(points);
    return () => {
      scene.remove(points);
      geometry.dispose();
      material.dispose();
    };
  }, [scene, points, geometry, material]);

  useFrame((state) => {
    const attribute = geometry.getAttribute("position") as THREE.BufferAttribute;
    const smoothed = smoothedPointer.current;
    smoothed.x += (state.pointer.x - smoothed.x) * 0.04;
    smoothed.y += (state.pointer.y - smoothed.y) * 0.04;

    const pointerX = (smoothed.x * RIBBON_WIDTH) / 2;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = (t - 0.5) * RIBBON_WIDTH;
      const beat =
        heartbeat(t * BEATS_ON_SCREEN - time * FLOW_SPEED) * AMPLITUDE;
      const lift = gaussian(x, pointerX, 0.7) * smoothed.y * 0.6;
      const depth = Math.sin(t * 30 + time * 0.6) * 0.15;

      attribute.setXYZ(
        i,
        x + jitter[i * 2] * 0.03,
        beat + lift + jitter[i * 2 + 1] * 0.04,
        depth,
      );
    }
    attribute.needsUpdate = true;
  });

  return null;
}

export default function HeartbeatCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [particleCount] = useState(() =>
    window.innerWidth < MOBILE_BREAKPOINT ? MOBILE_PARTICLES : DESKTOP_PARTICLES,
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <AdaptiveDpr pixelated />
        <HeartbeatRibbon count={particleCount} />
      </Canvas>
    </div>
  );
}
