"use client";

import { useMemo, useState } from "react";
import AmbientParticles from "@/components/three/ambient-particles";
import { Search, X } from "lucide-react";
import { bookingButtonClass, eyebrowClass, fieldClass, pageHeroClass, pageTitleClass, secondaryButtonClass } from "@/lib/styles";

const diseaseCategories = [
  {
    category: "Respiratory System (श्वसन तंत्र)",
    diseases: [
      "Asthma (दमा)",
      "Bronchitis (श्वास नली में सूजन)",
      "Common Cold (साधारण जुकाम)",
      "Sinusitis (साइनस की सूजन)",
      "Cough (खांसी)",
      "Tonsillitis (टॉन्सिल की सूजन)",
      "Allergic Rhinitis (एलर्जी जुकाम)",
    ],
  },
  {
    category: "Cardiovascular System (हृदय तंत्र)",
    diseases: [
      "High Blood Pressure / Hypertension (उच्च रक्तचाप)",
      "Low Blood Pressure (निम्न रक्तचाप)",
      "Palpitation (धड़कन तेज होना)",
      "Cholesterol (कोलेस्ट्रॉल)",
      "Varicose Veins (वेरिकोस नसें)",
    ],
  },
  {
    category: "Digestive System (पाचन तंत्र)",
    diseases: [
      "Acidity (अम्लता)",
      "Constipation (कब्ज़)",
      "Gastritis (पेट की सूजन)",
      "Indigestion (अपच)",
      "Piles (बवासीर)",
      "Fissure (गुदा में दरार)",
      "Ulcer (घाव / अल्सर)",
      "Liver Disorders (जिगर की बीमारी)",
    ],
  },
  {
    category: "Nervous System (तंत्रिका तंत्र)",
    diseases: [
      "Migraine (आधा सिर दर्द)",
      "Headache (सिर दर्द)",
      "Insomnia (नींद न आना)",
      "Depression (अवसाद)",
      "Anxiety (चिंता)",
      "Epilepsy (मिर्गी)",
      "Paralysis (लकवा)",
    ],
  },
  {
    category: "Endocrine / Hormonal Disorders (हार्मोन संबंधी रोग)",
    diseases: [
      "Thyroid (थायरॉयड)",
      "Diabetes (मधुमेह)",
      "Obesity (मोटापा)",
      "Menstrual Disorders (मासिक धर्म की समस्या)",
      "PCOD / PCOS (पीसीओडी / पीसीओएस)",
    ],
  },
  {
    category: "Skin Diseases (त्वचा रोग)",
    diseases: [
      "Acne / Pimples (मुंहासे)",
      "Eczema (खुजली / दाद)",
      "Psoriasis (सोरायसिस)",
      "Fungal Infections (फंगल संक्रमण)",
      "Urticaria (पित्ती)",
      "Hair Fall / Dandruff (बाल झड़ना / डैंड्रफ)",
      "Warts (मस्से)",
    ],
  },
  {
    category: "Musculoskeletal System (हड्डी और मांसपेशी तंत्र)",
    diseases: [
      "Arthritis (गठिया)",
      "Gout (गठिया का दर्द)",
      "Back Pain (पीठ दर्द)",
      "Neck Pain (गर्दन दर्द)",
      "Sciatica (साइटिका)",
      "Joint Pain (जोड़ों का दर्द)",
      "Sprain (मरोड़)",
    ],
  },
  {
    category: "Male Disorders (पुरुष रोग)",
    diseases: [
      "Sexual Weakness (यौन दुर्बलता)",
      "Premature Ejaculation (शीघ्रपतन)",
      "Erectile Dysfunction (नपुंसकता)",
      "Prostate Enlargement (प्रोस्टेट ग्रंथि का बढ़ना)",
    ],
  },
  {
    category: "Female Disorders (महिला रोग)",
    diseases: [
      "Irregular Periods (अनियमित मासिक धर्म)",
      "Leucorrhoea / White Discharge (सफेद पानी आना)",
      "Infertility (बांझपन)",
      "Menopause Symptoms (रजोनिवृत्ति की समस्या)",
      "Breast Pain / Fibroids (स्तन दर्द / गांठ)",
    ],
  },
  {
    category: "Child Diseases (बाल रोग)",
    diseases: [
      "Teething Problems (दांत निकलने की समस्या)",
      "Cold & Cough (सर्दी-खांसी)",
      "Worms (पेट में कीड़े)",
      "Poor Appetite (भूख न लगना)",
      "Bed Wetting (बिस्तर गीला करना)",
    ],
  },
  {
    category: "Psychological / Mental Health (मानसिक स्वास्थ्य)",
    diseases: [
      "Stress (तनाव)",
      "Phobia (डर / भय)",
      "Lack of Confidence (आत्मविश्वास की कमी)",
      "Behavioral Problems (व्यवहार संबंधी समस्या)",
    ],
  },
  {
    category: "General & Chronic Conditions (सामान्य एवं दीर्घकालिक रोग)",
    diseases: [
      "Allergy (एलर्जी)",
      "Weak Immunity (प्रतिरोधक क्षमता की कमी)",
      "Chronic Fatigue (थकान)",
      "Anaemia (खून की कमी)",
    ],
  },
];

export default function Diseases() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = useMemo(() => {
    if (!searchTerm.trim()) return diseaseCategories;

    const lowerSearch = searchTerm.toLowerCase();
    return diseaseCategories
      .map((cat) => ({
        ...cat,
        diseases: cat.diseases.filter((disease) => disease.toLowerCase().includes(lowerSearch)),
      }))
      .filter((cat) => cat.diseases.length > 0);
  }, [searchTerm]);

  return (
    <main>
      <section className={pageHeroClass}>
        <AmbientParticles />
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <p className={eyebrowClass}>Comprehensive care</p>
          <h1 className={pageTitleClass}>
            Diseases we <span className="text-home-teal">treat</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-home-text">
            Explore our extensive list of conditions treated with safe and effective homeopathic remedies.
          </p>
        </div>
      </section>

      <section className="sticky top-16 z-40 border-b border-home-teal/10 bg-home-bg/95 px-5 py-4 backdrop-blur-md lg:top-20">
        <div className="relative mx-auto max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-home-text/60" size={20} aria-hidden="true" />
          <label htmlFor="disease-search" className="sr-only">
            Search for a disease
          </label>
          <input
            id="disease-search"
            type="text"
            placeholder="Search for a disease..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`${fieldClass} rounded-full py-3 pl-12 pr-12 shadow-sm`}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-home-text/60 transition-colors hover:text-home-deep"
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-6xl">
          {filteredCategories.length > 0 ? (
            <div className="space-y-8">
              {filteredCategories.map((category) => (
                <article
                  key={category.category}
                  className="rounded-2xl border border-home-teal/15 bg-home-bg p-6 shadow-sm md:p-8"
                >
                  <h2 className="font-home-heading text-2xl font-bold text-home-deep md:text-3xl">
                    {category.category}
                  </h2>
                  <div className="mb-6 mt-2 h-1 w-12 rounded-full bg-home-coral" />
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {category.diseases.map((disease) => (
                      <li
                        key={disease}
                        className="rounded-xl border border-home-teal/15 bg-home-aqua/40 p-4 text-sm font-medium text-home-deep transition-colors hover:border-home-teal/40 hover:bg-home-aqua/70 md:text-base"
                      >
                        {disease}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-home-aqua">
                <Search className="text-home-teal" size={28} aria-hidden="true" />
              </div>
              <p className="font-home-heading text-xl font-bold text-home-deep">No diseases found</p>
              <p className="mt-1 text-home-text">Try adjusting your search term.</p>
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="mt-4 font-semibold text-home-teal underline-offset-4 hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-home-deep px-5 py-16 text-center text-home-bg">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-home-heading text-3xl font-bold md:text-4xl">Don&apos;t see your condition?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-home-bg/85">
            Homeopathy offers holistic solutions for many health concerns. Contact{" "}
            <strong>Dr. M.H. Rizwi</strong> for a personalized consultation.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/consultation" className={bookingButtonClass}>
              Book consultation
            </a>
            <a
              href="https://wa.me/919608628633"
              target="_blank"
              rel="noopener noreferrer"
              className={`${secondaryButtonClass} border-home-bg/80 text-home-bg hover:bg-home-bg/10 hover:text-home-bg`}
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
