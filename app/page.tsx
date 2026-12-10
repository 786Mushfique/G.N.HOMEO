import type { Metadata } from "next";
import { Manrope, Source_Sans_3 } from "next/font/google";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Doctors from "@/components/sections/doctors";
import VisitProcess from "@/components/sections/visit-process";
import Reviews from "@/components/sections/reviews";
import AppointmentForm from "@/components/sections/appointment-form";
import Faq from "@/components/sections/faq";
import VisitInfo from "@/components/sections/visit-info";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "G.N. Homeo Clinic, Purnea - Healing Naturally with Homeopathy",
  description:
    "Homeopathic consultations with Dr. M.H. Rizwi in Purnea. 35 years of practice. Book an appointment online or call the clinic.",
};

export default function Home() {
  return (
    <main
      className={`${manrope.variable} ${sourceSans.variable} font-home-body text-home-text`}
    >
      <Hero />
      <Services />
      <Doctors />
      <VisitProcess />
      <Reviews />
      <AppointmentForm />
      <Faq />
      <VisitInfo />
    </main>
  );
}
