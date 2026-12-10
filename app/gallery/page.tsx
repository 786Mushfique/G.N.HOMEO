"use client";

import Image from "next/image";
import { useMemo, useState, type KeyboardEvent } from "react";
import { X, ChevronLeft, ChevronRight, Grid3x3, Camera } from "lucide-react";
import AmbientParticles from "@/components/three/ambient-particles";
import { eyebrowClass, pageHeroClass, pageTitleClass, sectionTitleClass } from "@/lib/styles";

type GalleryImage = {
  src: string;
  alt: string;
  category: string;
  title: string;
};

const galleryImages: GalleryImage[] = [
  { src: "/images/gallery-1.jpg", alt: "G.N. Homeo Clinic - Medicine Shelves", category: "Clinic", title: "Medicine Collection" },
  { src: "/images/gallery-2.jpg", alt: "G.N. Homeo Clinic - Storefront", category: "Clinic", title: "Clinic Storefront" },
  { src: "/images/gallery-3.jpg", alt: "Homeopathic Medicine Bottles", category: "Medicines", title: "Premium Homeopathic Remedies" },
  { src: "/images/gallery-4.jpg", alt: "Dr. M.H. Rizwi - Patient Consultation", category: "Services", title: "Patient Consultation" },
  { src: "/images/gallery-5.jpg", alt: "Dr. M.H. Rizwi - Medical Consultation", category: "Services", title: "Medical Consultation" },
  { src: "/images/gallery-6.jpg", alt: "G.N. Homeo Clinic - Medicine Storage", category: "Clinic", title: "Medicine Storage" },
  { src: "/images/gallery-7.jpg", alt: "G.N. Homeo Clinic - Comprehensive Shelves", category: "Clinic", title: "Clinic Pharmacy Setup" },
  { src: "/images/gallery-8.jpg", alt: "G.N. Homeo Clinic - Organized Shelves", category: "Clinic", title: "Organized Medicine Shelves" },
  { src: "/images/gallery-9.jpg", alt: "Dr. M.H. Rizwi - At Work", category: "Services", title: "Dr. M.H. Rizwi at Work" },
  { src: "/images/gallery-10.jpg", alt: "G.N. Homeo Clinic - Entrance", category: "Clinic", title: "Clinic Entrance" },
  { src: "/images/outsideimage.png", alt: "G.N. Homeo Clinic exterior at night, with the clinic signboard", category: "Clinic", title: "Clinic Exterior at Night" },
  { src: "/images/doctor.jpg", alt: "Dr. M.H. Rizwi at the clinic counter", category: "Services", title: "At the Clinic Counter" },
  { src: "/images/doctor-home.png", alt: "Dr. M.H. Rizwi writing case notes at the dispensary desk", category: "Services", title: "Case Notes" },
  { src: "/images/doctor-about.png", alt: "Dr. M.H. Rizwi at his consultation desk", category: "Services", title: "Consultation Desk" },
  { src: "/images/gnh.jpg", alt: "G.N. Homeo Clinic banner with the clinic logo and a homeopathy quote", category: "Clinic", title: "Clinic Banner" },
  { src: "/images/gnh2.jpg", alt: "Portrait of a G.N. Homeo Clinic team member", category: "Services", title: "Clinic Team Portrait" },
  { src: "/images/manager.jpg", alt: "Portrait of a G.N. Homeo Clinic team member", category: "Services", title: "Team Portrait" },
  { src: "/images/saqlain.jpeg", alt: "G.N. Homeo Clinic care poster with homeopathy messages", category: "Medicines", title: "Homeopathy Care Poster" },
];

const clinicVideos = [
  { src: "/images/GNHomeoClinic.mp4", title: "G.N. Homeo Clinic" },
  { src: "/images/gn1.mp4", title: "Clinic video 1" },
  { src: "/images/gn2.mp4", title: "Clinic video 2" },
];

const lightboxButtonClass =
  "absolute z-10 rounded-full bg-home-bg/20 p-2 text-home-bg backdrop-blur-sm transition-colors hover:bg-home-bg/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-bg";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", ...new Set(galleryImages.map((img) => img.category))];

  const filteredImages = useMemo(() => {
    if (filter === "All") return galleryImages;
    return galleryImages.filter((img) => img.category === filter);
  }, [filter]);

  const currentIndex = selectedImage
    ? filteredImages.findIndex((img) => img.src === selectedImage.src)
    : -1;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") setSelectedImage(null);
    if (e.key === "ArrowLeft") handlePrev();
    if (e.key === "ArrowRight") handleNext();
  };

  return (
    <main onKeyDown={handleKeyDown} tabIndex={0} className="outline-none">
      <section className={pageHeroClass}>
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/outsideimage.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-15"
          />
        </div>
        <AmbientParticles />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
          <p className={`${eyebrowClass} inline-flex items-center gap-2`}>
            <Camera size={14} aria-hidden="true" />
            Our moments
          </p>
          <h1 className={pageTitleClass}>Gallery</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-home-text">
            Explore our clinic, medicines, and community service initiatives at{" "}
            <span className="font-semibold text-home-teal">G.N. Homeo Clinic</span>.
          </p>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-wrap justify-center gap-3" role="group" aria-label="Filter by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  filter === cat
                    ? "bg-home-teal text-home-bg shadow-sm"
                    : "border border-home-teal/30 bg-home-bg text-home-text hover:bg-home-aqua"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredImages.length === 0 ? (
            <div className="py-20 text-center">
              <Grid3x3 className="mx-auto mb-4 text-home-teal/50" size={48} aria-hidden="true" />
              <p className="text-home-text">No images in this category.</p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredImages.map((image) => (
                <li key={image.src}>
                  <button
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className="group block w-full overflow-hidden rounded-2xl border border-home-teal/15 bg-home-bg text-left shadow-sm transition-shadow duration-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-teal"
                  >
                    <span className="relative block aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="block p-4">
                      <span className="block font-home-heading font-semibold text-home-deep">{image.title}</span>
                      <span className="block text-xs text-home-text/80">{image.category}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="bg-home-aqua/40 px-5 py-16 md:py-20" aria-labelledby="video-tour-heading">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className={eyebrowClass}>Video tour</p>
            <h2 id="video-tour-heading" className={sectionTitleClass}>
              Step inside the clinic
            </h2>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {clinicVideos.map((video) => (
              <li
                key={video.src}
                className="overflow-hidden rounded-2xl border border-home-teal/15 bg-home-bg shadow-sm"
              >
                <video
                  src={video.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.title}
                  className="aspect-video w-full bg-home-deep object-cover"
                >
                  Your browser does not support the video tag.
                </video>
                <p className="p-4 font-home-heading font-semibold text-home-deep">{video.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-home-deep/90 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className={`${lightboxButtonClass} right-4 top-4`}
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {filteredImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className={`${lightboxButtonClass} left-4 top-1/2 -translate-y-1/2 ${
                    currentIndex === 0 ? "cursor-not-allowed opacity-30" : "hover:scale-110"
                  }`}
                  disabled={currentIndex === 0}
                  aria-label="Previous"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className={`${lightboxButtonClass} right-4 top-1/2 -translate-y-1/2 ${
                    currentIndex === filteredImages.length - 1 ? "cursor-not-allowed opacity-30" : "hover:scale-110"
                  }`}
                  disabled={currentIndex === filteredImages.length - 1}
                  aria-label="Next"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <div className="relative flex flex-1 items-center justify-center">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={1200}
                height={800}
                className="max-h-[80vh] w-auto rounded-lg object-contain shadow-2xl"
                priority
              />
            </div>

            <div className="mt-2 rounded-b-lg bg-home-deep/70 p-4 text-center text-home-bg backdrop-blur-sm">
              <p className="font-home-heading text-lg font-semibold">{selectedImage.title}</p>
              <p className="text-sm text-home-bg/80">{selectedImage.category}</p>
              <p className="mt-1 text-xs text-home-bg/70">
                {currentIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
