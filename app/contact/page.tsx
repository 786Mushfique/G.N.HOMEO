"use client";

import type React from "react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import Image from "next/image";
import AmbientParticles from "@/components/three/ambient-particles";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, ChevronDown, ChevronUp, Facebook, Instagram, Youtube, AlertCircle, Award } from "lucide-react";
import { submitContact } from "@/app/actions/contact";
import {
  bookingButtonClass,
  eyebrowClass,
  fieldClass,
  labelClass,
  pageHeroClass,
  pageTitleClass,
  secondaryButtonClass,
} from "@/lib/styles";

const whatsappHref = "https://wa.me/919608628633";
const phoneHref = "tel:+919608628633";
const emailAddress = "gnn.homeo@gmail.com";
const mapsHref = "https://www.google.com/maps/search/?api=1&query=25.7710094,87.4683081";

const faqs = [
  {
    question: "Is consultation really free?",
    questionHindi: "क्या परामर्श वास्तव में मुफ्त है?",
    answer:
      "Yes, the initial consultation is completely free. This allows you to discuss your health concerns with Dr. M.H. Rizwi without any obligation.",
    answerHindi:
      "हाँ, प्रारंभिक परामर्श पूरी तरह से मुफ्त है। इससे आप डॉ. एम.एच. रिज़वी के साथ अपनी स्वास्थ्य समस्याओं पर बिना किसी प्रतिबद्धता के चर्चा कर सकते हैं।",
  },
  {
    question: "How long does a consultation take?",
    questionHindi: "परामर्श में कितना समय लगता है?",
    answer:
      "Typically 30-45 minutes for video calls, 20-30 minutes for phone calls, and flexible for chat consultations depending on your queries.",
    answerHindi:
      "सामान्यतः वीडियो कॉल के लिए 30-45 मिनट, फोन कॉल के लिए 20-30 मिनट, और चैट परामर्श के लिए आपकी क्वेरी के अनुसार लचीलापन।",
  },
  {
    question: "Do you offer online consultations?",
    questionHindi: "क्या आप ऑनलाइन परामर्श प्रदान करते हैं?",
    answer: "Yes, we offer video calls, phone calls, and chat consultations. Choose the mode that works best for you.",
    answerHindi: "हाँ, हम वीडियो कॉल, फोन कॉल और चैट परामर्श प्रदान करते हैं। अपनी सुविधा के अनुसार चुनें।",
  },
  {
    question: "What if I need follow-up consultations?",
    questionHindi: "यदि मुझे फॉलो-अप परामर्श की आवश्यकता है तो क्या करें?",
    answer:
      "Follow-up consultations are available at affordable rates. Dr. M.H. Rizwi will recommend the frequency based on your condition.",
    answerHindi:
      "फॉलो-अप परामर्श किफ़ायती दरों पर उपलब्ध हैं। डॉ. एम.एच. रिज़वी आपकी स्थिति के अनुसार आवृत्ति की सिफारिश करेंगे।",
  },
  {
    question: "Are medicines available online?",
    questionHindi: "क्या दवाइयाँ ऑनलाइन उपलब्ध हैं?",
    answer: "Currently, medicines are available at the clinic. You can contact us for delivery options in your area.",
    answerHindi: "वर्तमान में, दवाइयाँ क्लिनिक में उपलब्ध हैं। अपने क्षेत्र में डिलीवरी विकल्पों के लिए हमसे संपर्क करें।",
  },
  {
    question: "What payment methods do you accept?",
    questionHindi: "आप किन भुगतान विधियों को स्वीकार करते हैं?",
    answer:
      "We accept cash, online transfers, and digital payment methods. Payment details will be provided during consultation booking.",
    answerHindi:
      "हम नकद, ऑनलाइन ट्रांसफर और डिजिटल भुगतान विधियाँ स्वीकार करते हैं। भुगतान विवरण परामर्श बुकिंग के दौरान प्रदान किया जाएगा।",
  },
];

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };

type ReachCardProps = {
  icon: LucideIcon;
  title: string;
  titleHindi: string;
  front: ReactNode;
  back: ReactNode;
};

function ReachCard({ icon: Icon, title, titleHindi, front, back }: ReachCardProps) {
  return (
    <div className="group h-56 [perspective:1000px]">
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-home-teal/15 bg-home-bg p-6 text-center shadow-sm [backface-visibility:hidden]">
          <Icon className="mb-3 text-home-teal" size={32} aria-hidden="true" />
          <h3 className="font-home-heading text-xl font-bold text-home-deep">{title}</h3>
          <p className="mb-2 text-sm text-home-text/70">{titleHindi}</p>
          {front}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-home-teal p-6 text-center text-home-bg [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {back}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await submitContact(formData);

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData(emptyForm);
      setIsLoading(false);
    }, 4000);
  };

  return (
    <main>
      {submitted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="message-sent-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-home-deep/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-home-teal/15 bg-home-bg p-8 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-home-aqua">
              <CheckCircle className="text-home-teal" size={40} aria-hidden="true" />
            </div>
            <h2 id="message-sent-title" className="mb-2 font-home-heading text-2xl font-bold text-home-deep">
              Message sent successfully!
              <span className="mt-1 block text-sm font-normal text-home-text/70">संदेश सफलतापूर्वक भेजा गया!</span>
            </h2>
            <p className="mb-6 text-sm text-home-text">
              Thank you for reaching out. We will get back to you as soon as possible.
              <span className="mt-1 block text-xs text-home-text/70">
                संपर्क करने के लिए धन्यवाद। हम जल्द ही आपसे संपर्क करेंगे।
              </span>
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="w-full rounded-xl bg-home-teal py-3 font-semibold text-home-bg transition-opacity hover:opacity-90"
            >
              Close / बंद करें
            </button>
          </div>
        </div>
      )}

      <section className={pageHeroClass}>
        <div className="absolute inset-0 -z-20">
          <Image src="/images/contact.png" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        </div>
        <AmbientParticles />
        <div className="mx-auto flex max-w-6xl flex-col items-start">
          <p className={eyebrowClass}>Get in touch</p>
          <h1 className={pageTitleClass}>Contact us</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-home-text">
            We are here to help. Reach out for consultations, queries, or just to say hello.
          </p>
          <p className="mt-1 max-w-xl text-sm text-home-text/70">
            हम मदद के लिए यहाँ हैं। परामर्श, प्रश्नों या केवल नमस्ते कहने के लिए संपर्क करें।
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={bookingButtonClass}>
              <Phone size={18} aria-hidden="true" />
              WhatsApp
            </a>
            <a href="#contact-form" className={secondaryButtonClass}>
              <Mail size={18} aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="font-home-heading text-3xl font-bold text-home-deep md:text-4xl">How to reach us</h2>
            <p className="mt-2 text-home-text/80">Choose your preferred way to connect</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ReachCard
              icon={Phone}
              title="Phone"
              titleHindi="फोन"
              front={
                <>
                  <a href={phoneHref} className="text-home-text transition-colors hover:text-home-teal">
                    +91 9608628633
                  </a>
                  <p className="mt-3 text-xs text-home-text/70">Available during clinic hours</p>
                </>
              }
              back={
                <>
                  <a href={phoneHref} className="font-home-heading text-xl font-bold">
                    +91 9608628633
                  </a>
                  <p className="mt-2 text-sm opacity-90">Call us now</p>
                </>
              }
            />
            <ReachCard
              icon={Mail}
              title="Email"
              titleHindi="ईमेल"
              front={
                <>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="break-all text-sm text-home-text transition-colors hover:text-home-teal"
                  >
                    {emailAddress}
                  </a>
                  <p className="mt-3 text-xs text-home-text/70">We respond within 24 hours</p>
                </>
              }
              back={
                <>
                  <a href={`mailto:${emailAddress}`} className="break-all text-base font-bold">
                    {emailAddress}
                  </a>
                  <p className="mt-2 text-sm opacity-90">Email us anytime</p>
                </>
              }
            />
            <ReachCard
              icon={MapPin}
              title="Clinic address"
              titleHindi="क्लिनिक का पता"
              front={
                <>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-home-text transition-colors hover:text-home-teal"
                  >
                    Club Market, Kachhari Hata, Purnea
                    <br />
                    Near DTO Office, Commissioner Road
                    <br />
                    Court-854301
                  </a>
                  <p className="mt-3 text-xs text-home-text/70">Click to view on Google Maps</p>
                </>
              }
              back={
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="space-y-1">
                  <span className="block font-bold">Club Market, Kachhari Hata</span>
                  <span className="block text-sm opacity-90">Near DTO Office, Commissioner Road</span>
                  <span className="block text-sm opacity-90">Purnea, Court-854301</span>
                  <span className="mt-3 block text-sm opacity-80">View on Maps</span>
                </a>
              }
            />
            <ReachCard
              icon={Clock}
              title="Clinic hours"
              titleHindi="क्लिनिक समय"
              front={
                <div className="space-y-1 text-sm text-home-text">
                  <p>Mon–Sat: 11:00 AM – 8:00 PM</p>
                  <p className="font-semibold text-home-coral">Friday: Closed</p>
                  <p>Sunday: 4:00 PM – 8:00 PM</p>
                </div>
              }
              back={
                <>
                  <p className="font-home-heading text-3xl font-bold">Friday</p>
                  <p className="mt-1 text-xl font-bold">Closed</p>
                  <p className="mt-3 text-sm opacity-80">शुक्रवार: बंद</p>
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="border-y border-home-teal/20 bg-home-aqua px-5 py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 flex-shrink-0 text-home-coral" size={24} aria-hidden="true" />
            <p className="font-medium text-home-deep">
              For emergencies outside clinic hours, please contact us on WhatsApp.
              <span className="block text-sm font-normal text-home-text">
                क्लिनिक समय के बाहर आपात स्थिति के लिए, कृपया हमें WhatsApp पर संपर्क करें।
              </span>
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-home-coral px-5 py-2.5 text-sm font-semibold text-home-bg shadow-sm transition-opacity hover:opacity-90"
          >
            <Phone size={16} aria-hidden="true" />
            Emergency WhatsApp
          </a>
        </div>
      </section>

      <section id="contact-form" className="px-5 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="rounded-2xl border border-home-teal/15 bg-home-bg p-8 shadow-md">
            <h2 className="mb-6 font-home-heading text-2xl font-bold text-home-deep md:text-3xl">
              Send us a message
              <span className="mt-1 block text-sm font-normal text-home-text/70">हमें संदेश भेजें</span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full name *
                    <span className="block text-xs font-normal text-home-text/70">पूरा नाम *</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={fieldClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email address *
                    <span className="block text-xs font-normal text-home-text/70">ईमेल पता *</span>
                  </label>
                  <input
                    id="contact-email"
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
                <label htmlFor="contact-phone" className={labelClass}>
                  Phone number
                  <span className="block text-xs font-normal text-home-text/70">फोन नंबर</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={fieldClass}
                  placeholder="+91 9608628633"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  Subject *
                  <span className="block text-xs font-normal text-home-text/70">विषय *</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={fieldClass}
                  placeholder="Brief subject"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message *
                  <span className="block text-xs font-normal text-home-text/70">संदेश *</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className={`${fieldClass} resize-none`}
                  placeholder="Describe your query or concern..."
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className={`${bookingButtonClass} w-full disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <Send size={18} aria-hidden="true" />
                {isLoading ? "Sending..." : "Send message"}
                <span className="text-sm font-normal opacity-80">{isLoading ? "भेज रहे हैं..." : "संदेश भेजें"}</span>
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="h-80 overflow-hidden rounded-2xl border border-home-teal/15 shadow-md">
              <iframe
                width="100%"
                height="100%"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.8234567890123!2d87.4683081!3d25.7710094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e1234567890d%3A0x1234567890abcdef!2sMariam%20Nagar%2C%20Purnea%2C%20Near%20Dto%20Office%2C%20Commissioner%20Road%2C%20Court-854301!5e0!3m2!1sen!2sin!4v1234567890"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic location"
                className="border-0"
              />
            </div>

            <div className="rounded-2xl border border-home-teal/15 bg-home-bg p-6 shadow-sm">
              <h3 className="mb-4 font-home-heading text-lg font-bold text-home-deep">
                Quick links
                <span className="block text-sm font-normal text-home-text/70">त्वरित लिंक</span>
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-home-aqua p-3 font-semibold text-home-deep transition-colors hover:bg-home-aqua/70"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>
                    Chat on WhatsApp
                    <span className="block text-xs font-normal text-home-text/70">व्हाट्सएप पर चैट करें</span>
                  </span>
                </a>
                <a
                  href="/consultation"
                  className="flex items-center gap-3 rounded-xl bg-home-aqua p-3 font-semibold text-home-deep transition-colors hover:bg-home-aqua/70"
                >
                  <Award size={18} aria-hidden="true" />
                  <span>
                    Book consultation
                    <span className="block text-xs font-normal text-home-text/70">सलाह बुक करें</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-home-teal/15 bg-home-bg p-6 shadow-sm">
              <h3 className="mb-4 font-home-heading text-lg font-bold text-home-deep">
                Connect with us
                <span className="block text-sm font-normal text-home-text/70">हमसे जुड़ें</span>
              </h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-home-aqua text-home-teal transition-colors hover:bg-home-teal hover:text-home-bg"
                  aria-label="Facebook"
                >
                  <Facebook size={20} aria-hidden="true" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-home-aqua text-home-teal transition-colors hover:bg-home-teal hover:text-home-bg"
                  aria-label="Instagram"
                >
                  <Instagram size={20} aria-hidden="true" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-home-aqua text-home-teal transition-colors hover:bg-home-teal hover:text-home-bg"
                  aria-label="YouTube"
                >
                  <Youtube size={20} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-xs text-home-text/80">
                Follow us for health tips and updates.
                <span className="block text-[11px] text-home-text/70">स्वास्थ्य टिप्स और अपडेट के लिए हमें फॉलो करें।</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-home-aqua/40 px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="font-home-heading text-3xl font-bold text-home-deep md:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-home-text/80">अक्सर पूछे जाने वाले प्रश्न</p>
          </div>
          <ul className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFAQ === idx;
              return (
                <li key={faq.question} className="rounded-2xl border border-home-teal/15 bg-home-bg shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenFAQ(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <span>
                      <span className="block font-home-heading font-bold text-home-deep">{faq.question}</span>
                      <span className="block text-sm text-home-text/70">{faq.questionHindi}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp size={24} className="flex-shrink-0 text-home-teal" aria-hidden="true" />
                    ) : (
                      <ChevronDown size={24} className="flex-shrink-0 text-home-text/60" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="border-t border-home-teal/10 px-6 pb-6 pt-4">
                      <p className="text-sm text-home-text">{faq.answer}</p>
                      <p className="mt-2 text-xs text-home-text/70">{faq.answerHindi}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
