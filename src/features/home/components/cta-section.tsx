import Image from "next/image";
import Link from "next/link";

import mapsBackground from "@/assets/backgrounds/mapas.webp";
import emblem from "@/assets/brand/logo-emblema.webp";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { businessConfig } from "@/config/business.config";

export function CtaSection() {
  return (
    <section className="px-4 pb-24 sm:px-6">
      <Reveal className="frame-gold relative mx-auto max-w-5xl overflow-hidden rounded-3xl">
        <Image
          src={mapsBackground}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        <div className="from-background via-background/75 to-background/40 absolute inset-0 bg-gradient-to-t" />
        <div className="relative flex flex-col items-center px-6 py-16 text-center sm:py-20">
          <Image src={emblem} alt="" className="size-20" sizes="80px" />
          <h2 className="text-gold-gradient mt-4 text-3xl font-black sm:text-4xl">
            Probalo antes que nadie
          </h2>
          <p className="text-foreground/85 mt-4 max-w-xl text-lg text-pretty">
            Buscamos testers para la prueba cerrada en Android. Contanos qué te gustó y qué no: cada
            versión mejora con lo que nos decís.
          </p>
          <Button variant="ember" size="xl" className="mt-8" asChild>
            <Link href="/soporte/?motivo=tester">Quiero ser tester</Link>
          </Button>
          <p className="text-muted-foreground mt-4 text-sm">
            Gratis · {businessConfig.app.platforms.join(", ")} · Versión{" "}
            {businessConfig.app.version}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
