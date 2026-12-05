import Image from "next/image";

import { SectionHeading } from "@/components/shared/section-heading";
import { origins } from "@/features/game/data/origins";
import { HeroesShowcase } from "@/features/heroes/components/heroes-showcase";

export function HeroesSection() {
  return (
    <section id="heroes" className="relative scroll-mt-20 py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.3_0.12_300/55%),transparent_65%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="18 héroes"
          title="Seis clases, cinco orígenes"
          description="Cada héroe tiene una habilidad propia y dos rasgos: su clase y su origen. Juntá varios del mismo rasgo para activar sinergias."
        />
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3" aria-label="Orígenes">
          {Object.values(origins).map((origin) => (
            <li
              key={origin.id}
              className="text-foreground/85 flex items-center gap-2 text-sm font-semibold"
            >
              <Image src={origin.icon} alt="" className="size-8" sizes="32px" />
              {origin.name}
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <HeroesShowcase />
        </div>
      </div>
    </section>
  );
}
