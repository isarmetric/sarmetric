import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqEntry } from "@/content/faq";

export function FaqSection({
  eyebrow = "FAQ",
  title = "Common questions",
  faqs,
}: {
  eyebrow?: string;
  title?: string;
  faqs: FaqEntry[];
}) {
  return (
    <section>
      <div className="container-x py-20 md:py-28">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-display text-section">{title}</h2>
        </div>
        <div className="rounded-[1.25rem] border border-white/10 bg-card/80 px-6 md:px-8">
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger className="text-base text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-foreground/70">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
