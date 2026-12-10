"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import {
  CalendarCheck,
  RefreshCw,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { visitSteps } from "@/data/clinic";
import { eyebrowClass, sectionTitleClass } from "@/lib/styles";

const stepIcons: Record<string, LucideIcon> = {
  book: CalendarCheck,
  consult: Stethoscope,
  "follow-up": RefreshCw,
};

export default function VisitProcess() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineProgress = reduceMotion ? 1 : scrollYProgress;

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-home-aqua/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className={eyebrowClass}>Your visit</p>
        <h2 id="visit-heading" className={sectionTitleClass}>
          Three simple steps
        </h2>

        <ol ref={trackRef} className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <motion.span
            aria-hidden="true"
            style={{ scaleX: lineProgress }}
            className="absolute left-[16%] right-[16%] top-7 hidden h-0.5 origin-left bg-home-teal md:block"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineProgress }}
            className="absolute bottom-7 left-7 top-7 w-0.5 origin-top bg-home-teal md:hidden"
          />

          {visitSteps.map((step) => {
            const Icon = stepIcons[step.id];
            return (
              <li
                key={step.id}
                className="relative flex gap-5 md:flex-col md:items-center md:text-center"
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-home-teal text-home-bg shadow-md">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-home-heading text-xl font-bold text-home-deep">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-home-text">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
