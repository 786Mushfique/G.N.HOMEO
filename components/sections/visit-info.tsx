import { Clock, MapPin, Phone } from "lucide-react";
import { clinic } from "@/data/clinic";
import { cardClass, eyebrowClass, sectionTitleClass, bookingButtonClass } from "@/lib/styles";

export default function VisitInfo() {
  return (
    <section
      id="visit-info"
      aria-labelledby="visit-info-heading"
      className="bg-home-aqua/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className={eyebrowClass}>Find us</p>
        <h2 id="visit-info-heading" className={sectionTitleClass}>
          Location, hours and emergency contact
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-home-teal/15 shadow-sm">
            <iframe
              title={`Map showing ${clinic.name}, ${clinic.city}`}
              src={clinic.mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="grid gap-6">
            <article className={cardClass}>
              <h3 className="flex items-center gap-2 font-home-heading text-xl font-bold text-home-deep">
                <MapPin aria-hidden="true" className="h-5 w-5 text-home-teal" />
                Address
              </h3>
              <address className="mt-3 not-italic leading-relaxed text-home-text">
                {clinic.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={clinic.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-home-teal underline-offset-4 hover:underline"
              >
                Open in Google Maps
              </a>
            </article>

            <article className={cardClass}>
              <h3 className="flex items-center gap-2 font-home-heading text-xl font-bold text-home-deep">
                <Clock aria-hidden="true" className="h-5 w-5 text-home-teal" />
                Opening hours
              </h3>
              <dl className="mt-3 space-y-2 text-home-text">
                {clinic.hours.map((slot) => (
                  <div key={slot.days} className="flex justify-between gap-4">
                    <dt className="font-semibold text-home-deep">{slot.days}</dt>
                    <dd>{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className={cardClass}>
              <h3 className="flex items-center gap-2 font-home-heading text-xl font-bold text-home-deep">
                <Phone aria-hidden="true" className="h-5 w-5 text-home-teal" />
                Emergency number
              </h3>
              <p className="mt-3 text-home-text">
                For urgent queries during clinic hours, call the clinic.
              </p>
              <a
                href={clinic.phoneHref}
                className={`${bookingButtonClass} mt-4 w-full`}
              >
                Call {clinic.phone}
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
