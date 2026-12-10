"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

const HeartbeatCanvas = dynamic(
  () => import("@/components/three/heartbeat-canvas"),
  { ssr: false, loading: () => <StaticFallback /> },
);

function StaticFallback() {
  return (
    <Image
      src="/images/hero-heartbeat-fallback.png"
      alt=""
      fill
      priority
      sizes="(min-width: 768px) 50vw, 100vw"
      className="object-contain"
    />
  );
}

export default function HeartbeatScene() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full">
      {reduceMotion ? <StaticFallback /> : <HeartbeatCanvas />}
    </div>
  );
}
