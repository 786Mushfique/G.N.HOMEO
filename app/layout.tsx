import type React from "react";
import type { Metadata } from "next";
import { Manrope, Noto_Sans_Devanagari, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
// @ts-ignore
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "G.N.Homeo Clinic - Healing Naturally with Homeopathy | जी.एन.होमियो क्लिनिक - प्राकृतिक चिकित्सा द्वारा उपचार",
  description:
    "Dr. M.H. Rizwi - 35 years of homeopathic expertise. Free consultations via video call, chat, or phone. | डॉ. एम.एच. रिज़वी - 35 वर्षों का होम्योपैथिक अनुभव। वीडियो कॉल, चैट या फोन द्वारा निःशुल्क परामर्श उपलब्ध।",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${sourceSans.variable} ${devanagari.variable} font-home-body bg-home-bg text-home-text antialiased`}
      >
        <Navigation />
        {children}
        <Chatbot />
        <Footer />
        <Analytics />
        <div className="py-4 text-center text-sm text-home-text/70">
          <p>
            Healing Naturally with Homeopathy |{" "}
            <span className="font-semibold text-home-deep">
              प्राकृतिक होम्योपैथिक उपचार से स्वास्थ्य लाभ पाएं
            </span>
          </p>
        </div>
      </body>
    </html>
  );
}
