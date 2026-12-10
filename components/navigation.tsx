"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Leaf, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/diseases", label: "Diseases" },
  { href: "/consultation", label: "Consultation" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const whatsappHref = "https://wa.me/919608628633";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-home-teal/10 bg-home-bg/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-20">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-home-teal text-home-bg">
            <Leaf className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-home-heading text-lg font-bold text-home-deep">
            G.N. Homeo Clinic
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-home-text transition-colors hover:text-home-teal"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-xl bg-home-coral px-5 py-2.5 text-sm font-semibold text-home-bg shadow-sm transition-opacity hover:opacity-90 md:inline-flex"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Book Now
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl p-2.5 text-home-deep transition-colors hover:bg-home-aqua md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-home-teal/10 px-5 pb-5 pt-3 md:hidden">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-home-text hover:bg-home-aqua hover:text-home-teal"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-home-coral px-4 py-3 text-sm font-semibold text-home-bg"
            onClick={() => setIsOpen(false)}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            WhatsApp Chat
          </a>
        </div>
      )}
    </header>
  );
}
