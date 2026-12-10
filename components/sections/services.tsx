import { services } from "@/data/clinic";
import { cardClass, eyebrowClass, sectionTitleClass } from "@/lib/styles";

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-home-aqua/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className={eyebrowClass}>Services</p>
        <h2 id="services-heading" className={sectionTitleClass}>
          Care for the whole person
        </h2>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className={service.featured ? "md:col-span-2 md:row-span-2" : undefined}
            >
              <article className={`${cardClass} h-full`}>
                <h3
                  className={`font-home-heading font-bold text-home-deep ${
                    service.featured ? "text-2xl md:text-3xl" : "text-xl"
                  }`}
                >
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-home-text">
                  {service.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
