import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/clinic";
import { eyebrowClass, sectionTitleClass } from "@/lib/styles";

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-home-bg py-20 md:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <p className={eyebrowClass}>Questions</p>
        <h2 id="faq-heading" className={sectionTitleClass}>
          Frequently asked questions
        </h2>

        <Accordion type="single" collapsible className="mt-10">
          {faqs.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`faq-${index}`}
              className="border-home-teal/15"
            >
              <AccordionTrigger className="py-5 text-left font-home-heading text-lg font-semibold text-home-deep hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 leading-relaxed text-home-text">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
