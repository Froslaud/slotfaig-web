import { BugIcon, FlaskConicalIcon, MailIcon, ShieldIcon, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { businessConfig } from "@/config/business.config";
import { ContactForm } from "@/features/support/components/contact-form";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Soporte",
  description: `Ayuda, reportes de errores y pruebas de ${businessConfig.name}. Escribinos a ${businessConfig.contact.email}.`,
  alternates: { canonical: absoluteUrl("/soporte/") },
};

type HelpTopic = {
  title: string;
  icon: LucideIcon;
  text: string;
};

const topics: HelpTopic[] = [
  {
    title: "Ser tester",
    icon: FlaskConicalIcon,
    text: "Mandanos el correo de tu cuenta de Google Play y te agregamos a la prueba cerrada de Android.",
  },
  {
    title: "Reportar un error",
    icon: BugIcon,
    text: "Contanos qué pasó, qué estabas haciendo y qué teléfono usás. Una captura ayuda mucho.",
  },
  {
    title: "Privacidad",
    icon: ShieldIcon,
    text: "El juego no recopila datos. Si nos escribiste y querés que borremos tu correo, avisanos.",
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6">
      <header className="max-w-2xl">
        <h1 className="text-gold-gradient text-4xl font-black sm:text-5xl">Soporte</h1>
        <p className="text-muted-foreground mt-4 text-lg text-pretty">
          ¿Algo no anda, tenés una idea o querés probar el juego? Escribinos y te respondemos{" "}
          {businessConfig.contact.responseTime}.
        </p>
        <a
          href={`mailto:${businessConfig.contact.email}`}
          className="text-gold mt-4 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
        >
          <MailIcon className="size-5" aria-hidden />
          {businessConfig.contact.email}
        </a>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
        <ul className="grid content-start gap-4">
          {topics.map((topic) => (
            <li key={topic.title}>
              <Card className="bg-card/70">
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-3 text-lg">
                    <topic.icon className="text-ember size-5" aria-hidden />
                    {topic.title}
                  </CardTitle>
                  <CardDescription className="text-base">{topic.text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
          <li className="text-muted-foreground px-1 text-sm">
            Más información en la{" "}
            <Link
              href="/privacidad/"
              className="text-foreground underline-offset-4 hover:underline"
            >
              política de privacidad
            </Link>{" "}
            y los{" "}
            <Link href="/terminos/" className="text-foreground underline-offset-4 hover:underline">
              términos y condiciones
            </Link>
            .
          </li>
        </ul>

        <Card className="frame-gold bg-card">
          <CardHeader>
            <CardTitle className="font-display text-2xl">Escribinos</CardTitle>
            <CardDescription>Completá el formulario y se arma el correo por vos.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<div className="bg-muted/40 h-96 animate-pulse rounded-lg" />}>
              <ContactForm />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
