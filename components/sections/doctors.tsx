import Image from "next/image";
import Link from "next/link";
import { clinic, doctor } from "@/data/clinic";
import {
  bookingButtonClass,
  eyebrowClass,
  sectionTitleClass,
} from "@/lib/styles";

export default function Doctors() {
  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="bg-home-bg py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[2fr_3fr] lg:px-8">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-md">
          <Image
            src={doctor.photo}
            alt={doctor.photoAlt}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className={eyebrowClass}>Our doctor</p>
          <h2 id="doctors-heading" className={sectionTitleClass}>
            {doctor.name}
          </h2>
          <p className="mt-2 text-lg font-semibold text-home-teal">
            {doctor.role}
          </p>

          <dl className="mt-8 grid gap-5 text-home-text sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-home-deep">Qualification</dt>
              <dd className="mt-1">{doctor.qualification}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-home-deep">Experience</dt>
              <dd className="mt-1">{doctor.experience}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-semibold text-home-deep">Speciality</dt>
              <dd className="mt-1">{doctor.speciality}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-semibold text-home-deep">Available days</dt>
              <dd className="mt-1">
                <ul className="space-y-1">
                  {clinic.hours.map((slot) => (
                    <li key={slot.days}>
                      {slot.days}: {slot.time}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <Link href="#appointment" className={`${bookingButtonClass} mt-10`}>
            Book with {doctor.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
