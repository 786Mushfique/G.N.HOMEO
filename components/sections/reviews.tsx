import { Star } from "lucide-react";
import { reviews } from "@/data/clinic";
import { cardClass, eyebrowClass, sectionTitleClass } from "@/lib/styles";

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-home-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className={eyebrowClass}>Patient reviews</p>
        <h2 id="reviews-heading" className={sectionTitleClass}>
          What patients say
        </h2>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id}>
              <figure className={`${cardClass} flex h-full flex-col`}>
                <div
                  className="flex gap-1 text-home-teal"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      aria-hidden="true"
                      className={`h-4 w-4 ${index < review.rating ? "fill-home-teal" : ""}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-home-text">
                  <p>{review.text}</p>
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-home-deep">
                  {review.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
