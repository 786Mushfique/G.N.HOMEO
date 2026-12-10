"use client";

import type React from "react";
import { useState } from "react";
import AmbientParticles from "@/components/three/ambient-particles";
import { Video, MessageCircle, Phone, Clock, CheckCircle, MapPin, Shield, Sparkles, ArrowRight } from "lucide-react";
import { submitConsultation } from "@/app/actions/consultation";
import {
  bookingButtonClass,
  eyebrowClass,
  fieldClass,
  labelClass,
  pageHeroClass,
  pageTitleClass,
} from "@/lib/styles";

const whatsappHref = "https://wa.me/919608628633";

const consultationModes = [
  {
    id: "video",
    icon: Video,
    title: "Video Call",
    description: "Face-to-face consultation via video call",
    duration: "30-45 minutes",
    benefits: ["Personal interaction", "Visual assessment", "Real-time discussion"],
    action: () => window.open("https://videocall-app-ashy.vercel.app", "_blank"),
  },
  {
    id: "chat",
    icon: MessageCircle,
    title: "Chat Consultation",
    description: "Text-based consultation for quick queries",
    duration: "Flexible",
    benefits: ["Convenient", "No time pressure", "Written record"],
    action: () =>
      window.open(`${whatsappHref}?text=I%20would%20like%20to%20book%20a%20chat%20consultation`, "_blank"),
  },
  {
    id: "phone",
    icon: Phone,
    title: "Phone Call",
    description: "Direct phone consultation with the doctor",
    duration: "20-30 minutes",
    benefits: ["Personal touch", "Quick resolution", "Immediate advice"],
    action: () =>
      window.open(`${whatsappHref}?text=I%20would%20like%20to%20book%20a%20phone%20call%20consultation`, "_blank"),
  },
  {
    id: "clinic",
    icon: MapPin,
    title: "Visit Clinic",
    description: "In-person consultation at our clinic",
    duration: "30-45 minutes",
    benefits: ["Direct examination", "Immediate treatment", "Personal care"],
    action: () => window.open("https://www.google.com/maps/search/?api=1&query=25.7710094,87.4683081", "_blank"),
  },
];

const timings = [
  "11:00 AM - 12:00 PM",
  "12:00 PM - 1:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
  "5:00 PM - 6:00 PM",
  "6:00 PM - 7:00 PM",
  "7:00 PM - 8:00 PM",
];

const clinicHours = [
  { day: "Monday - Thursday", time: "11:00 AM – 8:00 PM" },
  { day: "Friday", time: "2:00 PM – 8:00 PM" },
  { day: "Sunday", time: "4:00 PM – 8:00 PM" },
];

const emptyForm = { name: "", email: "", phone: "", issue: "", preferredTime: "" };

export default function Consultation() {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await submitConsultation({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        issue: formData.issue,
        preferredMode: selectedMode || "Not specified",
        preferredTime: formData.preferredTime,
      });

      if (result.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData(emptyForm);
          setSelectedMode(null);
        }, 3000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main>
      <section className={pageHeroClass}>
        <AmbientParticles />
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <p className={`${eyebrowClass} inline-flex items-center gap-2`}>
            <Shield size={14} aria-hidden="true" />
            Free and confidential
          </p>
          <h1 className={pageTitleClass}>
            Free <span className="text-home-teal">consultation</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-home-text">
            Schedule your free consultation with Dr. M.H. Rizwi today. Choose the mode that suits you best.
          </p>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="font-home-heading text-3xl font-bold text-home-deep md:text-4xl">
              Choose your consultation mode
            </h2>
            <p className="mt-2 text-home-text/80">Select the option that fits your needs</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {consultationModes.map((mode) => {
              const Icon = mode.icon;
              const isSelected = selectedMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setSelectedMode(mode.id);
                    setTimeout(() => mode.action(), 300);
                  }}
                  aria-pressed={isSelected}
                  className={`group flex flex-col rounded-2xl border-2 p-6 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                    isSelected
                      ? "border-home-teal bg-home-aqua/60 shadow-md"
                      : "border-home-teal/15 bg-home-bg hover:border-home-teal/40"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      className={`mb-4 transition-colors ${
                        isSelected ? "text-home-teal" : "text-home-text/70 group-hover:text-home-teal"
                      }`}
                      size={32}
                      aria-hidden="true"
                    />
                    {isSelected && <Sparkles size={18} className="text-home-teal" aria-hidden="true" />}
                  </div>
                  <h3 className="font-home-heading text-xl font-bold text-home-deep">{mode.title}</h3>
                  <p className="mb-3 mt-1 text-sm text-home-text">{mode.description}</p>
                  <div className="mb-3 flex items-center gap-2 text-sm text-home-text/80">
                    <Clock size={16} aria-hidden="true" />
                    <span>{mode.duration}</span>
                  </div>
                  <ul className="mt-auto space-y-1.5">
                    {mode.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm text-home-text">
                        <CheckCircle size={14} className="flex-shrink-0 text-home-teal" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-home-aqua/40 px-5 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-2xl border border-home-teal/15 bg-home-bg p-8 shadow-md">
            <h2 className="mb-6 text-center font-home-heading text-2xl font-bold text-home-deep md:text-3xl">
              Book your consultation
            </h2>

            {submitted ? (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="consultation-booked-title"
                className="fixed inset-0 z-50 flex items-center justify-center bg-home-deep/60 p-4"
              >
                <div className="w-full max-w-md rounded-2xl border border-home-teal/15 bg-home-bg p-8 text-center shadow-2xl">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-home-aqua">
                    <CheckCircle className="text-home-teal" size={40} aria-hidden="true" />
                  </div>
                  <h3 id="consultation-booked-title" className="mb-2 font-home-heading text-2xl font-bold text-home-deep">
                    Consultation booked!
                  </h3>
                  <p className="mb-3 text-home-text">Your request has been submitted successfully.</p>
                  <p className="mb-6 text-sm text-home-text">
                    Dr. M.H. Rizwi will contact you shortly via email and WhatsApp at{" "}
                    <span className="font-semibold text-home-teal">{formData.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(emptyForm);
                      setSelectedMode(null);
                    }}
                    className="w-full rounded-xl bg-home-teal py-3 font-semibold text-home-bg transition-opacity hover:opacity-90"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="consult-name" className={labelClass}>
                      Full name *
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={fieldClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-email" className={labelClass}>
                      Email address *
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={fieldClass}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-phone" className={labelClass}>
                    Phone number *
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={fieldClass}
                    placeholder="+91 9608628633"
                  />
                </div>

                <div>
                  <label htmlFor="consult-issue" className={labelClass}>
                    Health issue or concern *
                  </label>
                  <textarea
                    id="consult-issue"
                    required
                    value={formData.issue}
                    onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                    className={`${fieldClass} resize-none`}
                    rows={4}
                    placeholder="Describe your health concern in detail..."
                  />
                </div>

                <fieldset>
                  <legend className={labelClass}>Preferred mode *</legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {consultationModes.map((mode) => (
                      <label
                        key={mode.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all ${
                          selectedMode === mode.id
                            ? "border-home-teal bg-home-aqua/60 ring-2 ring-home-teal/30"
                            : "border-home-teal/20 hover:bg-home-aqua/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="mode"
                          value={mode.id}
                          checked={selectedMode === mode.id}
                          onChange={(e) => setSelectedMode(e.target.value)}
                          required
                          className="h-4 w-4 accent-home-teal"
                        />
                        <span className="text-sm font-medium text-home-deep">{mode.title}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="consult-time" className={labelClass}>
                    Preferred time slot *
                  </label>
                  <select
                    id="consult-time"
                    required
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className={fieldClass}
                  >
                    <option value="">Select a time slot</option>
                    {timings.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`${bookingButtonClass} w-full disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  {isLoading ? (
                    "Submitting..."
                  ) : (
                    <>
                      Request consultation
                      <ArrowRight size={18} aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-home-text/80">
                  By submitting, you agree to be contacted by G.N.Homeo Clinic via email and WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="font-home-heading text-3xl font-bold text-home-deep md:text-4xl">Clinic hours</h2>
            <p className="mt-2 text-home-text/80">Visit us during our working hours</p>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {clinicHours.map((item) => (
              <li
                key={item.day}
                className="rounded-2xl border border-home-teal/15 bg-home-bg p-6 text-center shadow-sm"
              >
                <h3 className="mb-2 font-home-heading text-lg font-bold text-home-deep">{item.day}</h3>
                <p className="text-2xl font-bold text-home-teal">{item.time}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-home-text/80">Closed on Saturdays</p>
        </div>
      </section>

      <section className="bg-home-deep px-5 py-16 text-center text-home-bg">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-home-heading text-3xl font-bold md:text-4xl">Need immediate assistance?</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-home-bg/85">
            Connect with Dr. M.H. Rizwi directly via WhatsApp for urgent queries.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${bookingButtonClass} mt-8`}
          >
            <MessageCircle size={20} aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
