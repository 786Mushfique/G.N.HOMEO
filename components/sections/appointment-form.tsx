"use client";

import { useState, type FormEvent } from "react";
import { clinic, services } from "@/data/clinic";
import {
  buildAppointmentWhatsAppUrl,
  todayISODate,
  validateAppointment,
  type AppointmentErrors,
  type AppointmentValues,
} from "@/lib/appointment";
import { bookingButtonClass, eyebrowClass, sectionTitleClass } from "@/lib/styles";

const emptyValues: AppointmentValues = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-home-teal/30 bg-home-bg px-4 py-3 text-home-text focus:border-home-teal focus:outline-2 focus:outline-offset-2 focus:outline-home-teal aria-[invalid=true]:border-home-deep";

export default function AppointmentForm() {
  const [values, setValues] = useState<AppointmentValues>(emptyValues);
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [minDate] = useState(() => todayISODate());

  const updateField =
    (field: keyof AppointmentValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAppointment(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    window.open(
      buildAppointmentWhatsAppUrl(clinic.whatsappNumber, values),
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="bg-home-aqua/60 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[2fr_3fr] lg:px-8">
        <div>
          <p className={eyebrowClass}>Appointment</p>
          <h2 id="appointment-heading" className={sectionTitleClass}>
            Request your appointment
          </h2>
          <p className="mt-4 leading-relaxed text-home-text">
            Choose a service, date and time. Your request opens in WhatsApp, and
            the clinic will confirm the slot with you there.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-describedby="appointment-status"
          className="grid gap-5 rounded-2xl border border-home-teal/15 bg-home-bg p-6 shadow-sm sm:grid-cols-2 md:p-8"
        >
          <div>
            <label htmlFor="appointment-name" className="block text-sm font-semibold text-home-deep">
              Full name
            </label>
            <input
              id="appointment-name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={updateField("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "appointment-name-error" : undefined}
              className={inputClass}
            />
            {errors.name && (
              <p id="appointment-name-error" className="mt-2 text-sm font-medium text-home-deep">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="appointment-phone" className="block text-sm font-semibold text-home-deep">
              Phone number
            </label>
            <input
              id="appointment-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={updateField("phone")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "appointment-phone-error" : undefined}
              className={inputClass}
            />
            {errors.phone && (
              <p id="appointment-phone-error" className="mt-2 text-sm font-medium text-home-deep">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="appointment-service" className="block text-sm font-semibold text-home-deep">
              Service
            </label>
            <select
              id="appointment-service"
              name="service"
              value={values.service}
              onChange={updateField("service")}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "appointment-service-error" : undefined}
              className={inputClass}
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
            {errors.service && (
              <p id="appointment-service-error" className="mt-2 text-sm font-medium text-home-deep">
                {errors.service}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="appointment-date" className="block text-sm font-semibold text-home-deep">
              Preferred date
            </label>
            <input
              id="appointment-date"
              name="date"
              type="date"
              min={minDate}
              value={values.date}
              onChange={updateField("date")}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "appointment-date-error" : undefined}
              className={inputClass}
            />
            {errors.date && (
              <p id="appointment-date-error" className="mt-2 text-sm font-medium text-home-deep">
                {errors.date}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="appointment-time" className="block text-sm font-semibold text-home-deep">
              Preferred time
            </label>
            <select
              id="appointment-time"
              name="time"
              value={values.time}
              onChange={updateField("time")}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? "appointment-time-error" : undefined}
              className={inputClass}
            >
              <option value="">Select a time</option>
              {clinic.timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.time && (
              <p id="appointment-time-error" className="mt-2 text-sm font-medium text-home-deep">
                {errors.time}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className={`${bookingButtonClass} w-full sm:w-auto`}>
              Request appointment
            </button>
          </div>

          <p id="appointment-status" role="status" className="text-sm text-home-text sm:col-span-2">
            {submitted
              ? "Thank you. Your request has opened in WhatsApp. The clinic will confirm your slot there."
              : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
