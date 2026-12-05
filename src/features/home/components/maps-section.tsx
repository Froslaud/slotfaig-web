import { CrownIcon, LockIcon } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { adventureFacts, gameMaps } from "@/features/game/data/maps";

export function MapsSection() {
  return (
    <section id="mapas" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Modo Aventura"
        title="Tres mapas, tres jefes"
        description={`Cada mapa tiene ${adventureFacts.roundsPerMap} rondas, enemigos propios, élites en las rondas ${adventureFacts.eliteRounds.join(" y ")} y un jefe al final. Ganá uno para abrir el siguiente.`}
      />

      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {gameMaps.map((map, index) => (
          <li key={map.id}>
            <Reveal
              delay={index * 0.1}
              className="group frame-gold bg-card relative h-full overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={map.background}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="from-card via-card/30 absolute inset-0 bg-gradient-to-t to-transparent" />
                <Image
                  src={map.boss}
                  alt={map.bossName}
                  sizes="(min-width: 768px) 240px, 60vw"
                  className="absolute bottom-0 left-1/2 h-[88%] w-auto -translate-x-1/2 object-contain drop-shadow-[0_12px_20px_rgb(0_0_0/60%)] transition-transform duration-500 group-hover:-translate-y-1"
                />
                <span className="border-gold/50 bg-background/80 font-display text-gold absolute top-3 left-3 rounded-full border px-3 py-1 text-xs font-bold">
                  Mapa {map.order}
                </span>
                {index > 0 ? (
                  <span className="bg-background/80 text-muted-foreground absolute top-3 right-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs">
                    <LockIcon className="size-3" aria-hidden />
                    Se abre al ganar el anterior
                  </span>
                ) : null}
              </div>
              <div className="p-5">
                <h3 className="text-foreground text-xl font-black">{map.name}</h3>
                <p className="text-ember mt-1 flex items-center gap-1.5 text-sm font-semibold">
                  <CrownIcon className="size-4" aria-hidden />
                  Jefe: {map.bossName}
                </p>
                <p className="text-muted-foreground mt-3 text-sm text-pretty">{map.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
