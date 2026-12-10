import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/diseases", label: "Diseases" },
  { href: "/consultation", label: "Consultation" },
  { href: "/contact", label: "Contact" },
];

const contactLinkClass = "text-home-bg/90 underline-offset-4 transition-colors hover:text-home-bg hover:underline";

export default function Footer() {
  return (
    <footer className="mt-20 bg-home-deep text-home-bg">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <h2 className="font-home-heading text-xl font-bold">G.N. Homeo Clinic</h2>
            <p className="max-w-xs text-sm leading-relaxed text-home-bg/80">
              Healing Naturally with Homeopathy. 35 years of expertise in natural healing, trusted by thousands.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-home-heading text-xl font-bold">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={contactLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-home-heading text-xl font-bold">Get in Touch</h2>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-home-bg/80" aria-hidden="true" />
                <a href="tel:+919608628633" className={contactLinkClass}>
                  +91 9608628633
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-home-bg/80" aria-hidden="true" />
                <a href="mailto:gnn.homeo@gmail.com" className={contactLinkClass}>
                  gnn.homeo@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-home-bg/80" aria-hidden="true" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=25.7710094,87.4683081"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  Club Market Kachhari Hata, Purnea
                  <br />
                  Near DTO Office, Commissioner Road
                  <br />
                  Pin-854301
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-home-bg/15 pt-8 text-sm text-home-bg/80 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} G.N. Homeo Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/privacy" className={contactLinkClass}>
              Privacy Policy
            </Link>
            <span className="h-4 w-px bg-home-bg/20" aria-hidden="true" />
            <Link href="/terms" className={contactLinkClass}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
