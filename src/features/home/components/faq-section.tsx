import Link from "next/link";

import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { businessConfig } from "@/config/business.config";

const faqs = [
  {
    question: "¿Dónde puedo jugarlo?",
    answer: `Por ahora en Android, en una prueba cerrada de Google Play. Más adelante llegará a ${businessConfig.app.comingSoon.join(" y ")}.`,
  },
  {
    question: "¿Cómo me sumo a la prueba?",
    answer:
      "Escribinos desde la página de soporte con el correo de tu cuenta de Google Play. Te agregamos a la lista de testers y te mandamos el enlace para instalarlo.",
  },
  {
    question: "¿Se juega con dinero real?",
    answer:
      "No. La tragamonedas usa oro que solo existe dentro de la partida. No hay compras, no se puede comprar oro y no se puede canjear por nada.",
  },
  {
    question: "¿Necesito internet?",
    answer:
      "No. La Aventura funciona sin conexión y tu progreso se guarda solo en tu teléfono. La Arena multijugador, cuando llegue, sí va a necesitar internet.",
  },
  {
    question: "¿Tiene anuncios?",
    answer: "No. Slotfaig no muestra anuncios ni recopila datos personales.",
  },
] as const;

export function FaqSection() {
  return (
    <section id="preguntas" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que más nos preguntan" />
      <Accordion type="single" collapsible className="mt-10">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-base font-semibold">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <p className="text-muted-foreground mt-8 text-center">
        ¿Otra duda?{" "}
        <Link
          href="/soporte/"
          className="text-gold font-semibold underline-offset-4 hover:underline"
        >
          Escribinos
        </Link>
        .
      </p>
    </section>
  );
}
