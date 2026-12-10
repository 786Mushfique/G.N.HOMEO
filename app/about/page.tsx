import { Award, Heart, Users, Leaf, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import Image from "next/image";
import AmbientParticles from "@/components/three/ambient-particles";
import {
  bookingButtonClass,
  cardClass,
  eyebrowClass,
  pageHeroClass,
  pageTitleClass,
  secondaryButtonClass,
} from "@/lib/styles";

const achievements = [
  {
    icon: Award,
    title: "35+ Years Experience",
    description: "Dedicated to homeopathic healing and patient wellness",
    hindi: "35+ वर्षों का अनुभव — होम्योपैथिक उपचार और रोगी कल्याण के लिए समर्पित",
  },
  {
    icon: Users,
    title: "Thousands Healed",
    description: "Trusted by patients across the region for natural remedies",
    hindi: "हजारों लोगों ने स्वस्थ जीवन पाया — प्राकृतिक उपचार के लिए क्षेत्रभर के रोगियों द्वारा विश्वसनीय",
  },
  {
    icon: Heart,
    title: "Patient-First Approach",
    description: "Personalized treatment plans tailored to individual needs",
    hindi: "रोगी-प्रथम दृष्टिकोण — प्रत्येक व्यक्ति की आवश्यकता के अनुसार व्यक्तिगत उपचार योजना",
  },
  {
    icon: Leaf,
    title: "Natural Healing",
    description: "100% natural homeopathic remedies with no side effects",
    hindi: "100% प्राकृतिक होम्योपैथिक उपचार — बिना किसी दुष्प्रभाव के",
  },
];

const specializations = [
  { en: "Chronic disease management", hi: "पुरानी बीमारियों का प्रबंधन" },
  { en: "Skin and allergic conditions", hi: "त्वचा और एलर्जी से जुड़ी समस्याएँ" },
  { en: "Women's health and hormonal disorders", hi: "महिलाओं के स्वास्थ्य और हार्मोनल समस्याएँ" },
  { en: "Pediatric care and child health", hi: "बाल चिकित्सा और बच्चों का स्वास्थ्य" },
  { en: "Stress, anxiety, and sleep disorders", hi: "तनाव, चिंता और नींद से जुड़ी समस्याएँ" },
];

const sectionHeadingClass = "font-home-heading text-3xl font-bold text-home-deep md:text-4xl";

export default function About() {
  return (
    <main>
      <section className={pageHeroClass}>
        <AmbientParticles />
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="space-y-5">
            <p className={eyebrowClass}>Trusted since 1990</p>
            <h1 className={pageTitleClass}>About G.N.Homeo Clinic</h1>
            <p className="max-w-md text-lg leading-relaxed text-home-text">
              Dedicated to providing affordable and natural healing for every home through expert homeopathic care.
            </p>
            <p className="text-sm text-home-text/70">
              हर घर को किफायती और प्राकृतिक उपचार प्रदान करने के लिए विशेषज्ञ होम्योपैथिक देखभाल के प्रति समर्पित।
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://wa.me/919608628633"
                target="_blank"
                rel="noopener noreferrer"
                className={bookingButtonClass}
              >
                <Phone size={18} aria-hidden="true" />
                Book Consultation
              </a>
              <a href="#mission" className={secondaryButtonClass}>
                Learn More
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <Image
              src="/images/doctor-about.png"
              alt="Dr. M.H. Rizwi at his consultation desk"
              width={777}
              height={609}
              className="aspect-[4/5] w-full rounded-3xl object-cover object-[center_30%] shadow-md"
              priority
            />
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-home-bg px-5 py-3 shadow-md">
              <p className="font-home-heading text-2xl font-bold text-home-teal">35+</p>
              <p className="text-xs text-home-text">Years of practice</p>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className={eyebrowClass}>Our mission</p>
            <h2 className={`${sectionHeadingClass} mt-3`}>Healing with heart and science</h2>
            <p className="mt-2 text-home-text/80">हर घर तक किफायती और प्राकृतिक उपचार पहुँचाना</p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-2xl border border-home-teal/15 shadow-md">
              <video
                src="/images/homeo.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="aspect-video h-auto w-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="space-y-5">
              <h3 className="font-home-heading text-2xl font-bold text-home-deep">
                {"\"To provide affordable and natural healing for every home.\""}
              </h3>
              <p className="text-sm font-medium text-home-text/70">
                {"\"हर घर तक किफायती और प्राकृतिक उपचार पहुँचाना।\""}
              </p>
              <div className="space-y-4 leading-relaxed text-home-text">
                <p>
                  At G.N.Homeo Clinic, we believe that natural healing is the path to true wellness.
                  <span className="mt-1 block text-sm text-home-text/70">
                    जी.एन. होमियो क्लिनिक में, हम मानते हैं कि प्राकृतिक उपचार ही वास्तविक स्वास्थ्य का मार्ग है।
                  </span>
                </p>
                <p>
                  Our mission is to make quality homeopathic care accessible to everyone, regardless of their background
                  or financial situation.
                  <span className="mt-1 block text-sm text-home-text/70">
                    हमारा उद्देश्य गुणवत्तापूर्ण होम्योपैथिक देखभाल को हर व्यक्ति तक पहुँचाना है, चाहे उनकी आर्थिक स्थिति कुछ भी हो।
                  </span>
                </p>
                <p>
                  We combine traditional homeopathic wisdom with modern medical knowledge to treat the root cause of
                  illness.
                  <span className="mt-1 block text-sm text-home-text/70">
                    हम पारंपरिक होम्योपैथिक ज्ञान को आधुनिक चिकित्सा विज्ञान के साथ मिलाकर बीमारी के मूल कारण का उपचार करते हैं।
                  </span>
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <p className="rounded-xl bg-home-aqua px-4 py-3 text-sm font-semibold text-home-deep">35+ Years Trust</p>
                <p className="rounded-xl bg-home-aqua px-4 py-3 text-sm font-semibold text-home-deep">100% Natural</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-3xl shadow-md">
            <Image
              src="/images/outsideimage.png"
              alt="G.N. Homeo Clinic exterior at night, with the clinic signboard and patients waiting outside"
              width={1119}
              height={858}
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className={eyebrowClass}>Visit our clinic</p>
            <h2 className={`${sectionHeadingClass} mt-3`}>Find us in Purnea</h2>
            <p className="leading-relaxed text-home-text">
              The clinic is at Club Market Kachhari Hata, near the DTO Office on Commissioner Road, Purnea. Walk in
              or book ahead to plan your visit.
            </p>
            <p className="text-sm text-home-text/70">
              पूर्णिया में क्लब मार्केट कछहरी हाटा, डीटीओ ऑफिस के पास, कमिश्नर रोड पर स्थित हमारे क्लिनिक में आएँ।
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-2xl border border-home-teal/15 shadow-sm">
          <Image
            src="/images/gnh.jpg"
            alt="G.N. Homeo Clinic banner with the clinic logo and a homeopathy quote"
            width={1024}
            height={256}
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-home-aqua/40 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className={eyebrowClass}>Our doctor</p>
            <h2 className={`${sectionHeadingClass} mt-3`}>Meet Dr. M.H. Rizwi</h2>
            <p className="mt-2 text-home-text/80">मिलिए डॉ. एम.एच. रिज़वी से</p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative mx-auto w-full max-w-md">
              <Image
                src="/images/gnh1.jpg"
                alt="Dr. M.H. Rizwi"
                width={450}
                height={550}
                className="w-full rounded-2xl object-cover shadow-md"
                priority
              />
              <div className="absolute -bottom-4 -right-4 rounded-xl bg-home-bg px-5 py-3 shadow-md">
                <p className="font-home-heading text-2xl font-bold text-home-teal">35+</p>
                <p className="text-xs text-home-text">Years experience</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="font-home-heading text-2xl font-bold text-home-deep">Dr. M.H. Rizwi</h3>
                <p className="font-medium text-home-teal">Homeopathic Consultant &amp; General Physician</p>
                <p className="text-sm text-home-text/70">होम्योपैथिक सलाहकार एवं सामान्य चिकित्सक</p>
              </div>

              <div className="grid gap-4">
                <article className={cardClass}>
                  <h4 className="flex items-center gap-2 font-home-heading font-semibold text-home-deep">
                    <Sparkles size={16} className="text-home-teal" aria-hidden="true" />
                    Professional Expertise
                  </h4>
                  <p className="text-sm text-home-text/70">व्यावसायिक विशेषज्ञता</p>
                  <p className="mt-2 text-sm leading-relaxed text-home-text">
                    A dedicated homeopathic practitioner with a passion for natural healing and patient wellness.
                  </p>
                  <p className="mt-1 text-xs text-home-text/70">
                    प्राकृतिक उपचार और रोगी कल्याण के प्रति समर्पित एक अनुभवी होम्योपैथिक चिकित्सक।
                  </p>
                </article>

                <article className={cardClass}>
                  <h4 className="flex items-center gap-2 font-home-heading font-semibold text-home-deep">
                    <Award size={16} className="text-home-teal" aria-hidden="true" />
                    Experience
                  </h4>
                  <p className="text-sm text-home-text/70">अनुभव</p>
                  <p className="mt-2 text-sm leading-relaxed text-home-text">
                    With 35 years of practice, Dr. Rizwi has successfully treated thousands of patients with various
                    chronic and acute conditions.
                  </p>
                  <p className="mt-1 text-xs text-home-text/70">
                    35 वर्षों के अनुभव के साथ, डॉ. रिज़वी ने विभिन्न तीव्र और दीर्घकालिक बीमारियों से हजारों रोगियों का सफलतापूर्वक इलाज किया है।
                  </p>
                </article>

                <article className={cardClass}>
                  <h4 className="flex items-center gap-2 font-home-heading font-semibold text-home-deep">
                    <Heart size={16} className="text-home-teal" aria-hidden="true" />
                    Treatment Philosophy
                  </h4>
                  <p className="text-sm text-home-text/70">उपचार दर्शन</p>
                  <p className="mt-2 text-sm leading-relaxed text-home-text">
                    Believes in holistic healing, treating the person and not just the disease.
                  </p>
                  <p className="mt-1 text-xs text-home-text/70">
                    समग्र उपचार में विश्वास — केवल रोग नहीं बल्कि व्यक्ति का उपचार।
                  </p>
                </article>

                <article className={cardClass}>
                  <h4 className="font-home-heading font-semibold text-home-deep">Specializations</h4>
                  <p className="mb-3 text-sm text-home-text/70">विशेषज्ञताएँ</p>
                  <ul className="flex flex-wrap gap-2">
                    {specializations.map((spec) => (
                      <li
                        key={spec.en}
                        className="rounded-full border border-home-teal/20 bg-home-bg px-3 py-1.5 text-xs font-medium text-home-text"
                      >
                        {spec.en}
                        <span className="block font-normal text-home-text/70">{spec.hi}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className={eyebrowClass}>Why choose us</p>
            <h2 className={`${sectionHeadingClass} mt-3`}>Our commitment to you</h2>
            <p className="mt-2 text-home-text/80">हमें क्यों चुनें</p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 md:gap-6">
            {achievements.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className={cardClass}>
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-home-aqua text-home-teal">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="font-home-heading text-lg font-bold text-home-deep">{item.title}</h3>
                  <p className="mt-1 text-sm text-home-text">{item.description}</p>
                  <p className="mt-1.5 text-xs text-home-text/70">{item.hindi}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-home-aqua/40 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className={eyebrowClass}>Visit us</p>
            <h2 className={`${sectionHeadingClass} mt-3`}>Clinic information</h2>
            <p className="mt-2 text-home-text/80">क्लिनिक की जानकारी</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <article className={cardClass}>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-home-aqua text-home-teal">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="font-home-heading text-xl font-bold text-home-deep">Clinic Address</h3>
                  <p className="text-sm text-home-text/70">क्लिनिक का पता</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=25.7710094,87.4683081"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block rounded-xl border border-home-teal/15 bg-home-bg p-4 transition-colors hover:border-home-teal/40"
                  >
                    <p className="font-semibold text-home-deep">Club Market Kachhari Hata, Purnea</p>
                    <p className="text-sm text-home-text">Near DTO Office, Commissioner Road</p>
                    <p className="text-sm text-home-text">Pin-854301</p>
                    <p className="mt-2 text-xs font-semibold text-home-teal">View on Google Maps</p>
                  </a>
                </div>
              </div>
            </article>

            <article className={cardClass}>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-home-aqua text-home-teal">
                  <Clock size={20} aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <h3 className="font-home-heading text-xl font-bold text-home-deep">Clinic Timings</h3>
                  <p className="text-sm text-home-text/70">क्लिनिक समय</p>
                  <dl className="mt-3 divide-y divide-home-teal/10 rounded-xl border border-home-teal/15 bg-home-bg">
                    <div className="flex items-center justify-between gap-4 px-4 py-3">
                      <dt className="text-sm font-semibold text-home-deep">
                        Mon - Sat
                        <span className="block text-xs font-normal text-home-text/70">सोमवार से शनिवार</span>
                      </dt>
                      <dd className="text-sm font-medium text-home-text">11:00 AM – 8:00 PM</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-4 py-3">
                      <dt className="text-sm font-semibold text-home-deep">
                        Friday
                        <span className="block text-xs font-normal text-home-text/70">शुक्रवार</span>
                      </dt>
                      <dd className="text-sm font-medium text-home-coral">Closed</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-4 py-3">
                      <dt className="text-sm font-semibold text-home-deep">
                        Sunday
                        <span className="block text-xs font-normal text-home-text/70">रविवार</span>
                      </dt>
                      <dd className="text-sm font-medium text-home-text">4:00 PM – 8:00 PM</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-home-deep px-5 py-16 text-center text-home-bg">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-home-heading text-3xl font-bold md:text-4xl">Experience natural healing today</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-home-bg/85">
            Schedule your free consultation with Dr. M.H. Rizwi and start your journey to wellness.
          </p>
          <a
            href="https://wa.me/919608628633"
            target="_blank"
            rel="noopener noreferrer"
            className={`${bookingButtonClass} mt-8`}
          >
            Contact us now
          </a>
        </div>
      </section>
    </main>
  );
}
