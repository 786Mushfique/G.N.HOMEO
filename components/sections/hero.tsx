"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import HeartbeatScene from "@/components/three/heartbeat-scene";
import { clinic, doctor } from "@/data/clinic";
import { bookingButtonClass, eyebrowClass, secondaryButtonClass } from "@/lib/styles";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-home-bg"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-12 md:grid-cols-2 md:gap-10 md:pb-24 md:pt-20 lg:px-8">
        <div className="relative z-10">
          <motion.p {...reveal(0)} className={eyebrowClass}>
            {clinic.name} · {clinic.city}
          </motion.p>
          <motion.h1
            id="hero-heading"
            {...reveal(0)}
            className="mt-4 font-home-heading text-4xl font-bold leading-tight text-home-deep md:text-5xl lg:text-6xl"
          >
            Healing naturally with homeopathy
          </motion.h1>
          <motion.p
            {...reveal(0.15)}
            className="mt-5 max-w-md text-lg leading-relaxed text-home-text"
          >
            Personalised consultations with {doctor.name}, with{" "}
            {doctor.experience}. Book an appointment online or call the clinic
            directly.
          </motion.p>
          <motion.div
            {...reveal(0.35)}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="#appointment" className={bookingButtonClass}>
              Book appointment
            </Link>
            <a href={clinic.phoneHref} className={secondaryButtonClass}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call {clinic.phone}
            </a>
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.6)}
          className="relative h-[300px] md:h-[440px]"
        >
          <HeartbeatScene />
        </motion.div>
      </div>
    </section>
  );
}
