import { DicesIcon, LayoutGridIcon, SparklesIcon, SwordsIcon, type LucideIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import batalla from "@/assets/screens/batalla.webp";
import preparacion from "@/assets/screens/preparacion.webp";
import talentos from "@/assets/screens/talentos.webp";
import tragamonedas from "@/assets/screens/tragamonedas.webp";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { adventureFacts } from "@/features/game/data/maps";

type Step = {
  title: string;
  icon: LucideIcon;
  text: string;
  image: StaticImageData;
  alt: string;
};

const steps: Step[] = [
  {
    title: "Girá",
    icon: DicesIcon,
    text: "Cada giro cuesta oro y llena una tragamonedas de 3×3 con símbolos de clase, oro, comodines y fichas de Core.",
    image: tragamonedas,
    alt: "La tragamonedas 3×3 con símbolos de clases y oro",
  },
  {
    title: "Invocá",
    icon: SparklesIcon,
    text: `Tres símbolos iguales en una línea (el comodín vale por cualquiera) invocan a un héroe de esa clase. Juntá ${adventureFacts.copiesToFuse} copias iguales y se fusionan en una versión más fuerte. Con tres fichas de Core elegís un talento para una clase.`,
    image: talentos,
    alt: "Pantalla para elegir un talento de clase al activar el Core",
  },
  {
    title: "Ubicá",
    icon: LayoutGridIcon,
    text: `Ordená a tu ejército en el tablero y guardá el resto en el banco de ${adventureFacts.benchSlots} lugares. Subí de nivel para que entren más héroes.`,
    image: preparacion,
    alt: "El tablero de preparación con héroes y la ficha de una unidad",
  },
  {
    title: "Peleá",
    icon: SwordsIcon,
    text: "El combate es automático: cada héroe ataca y lanza su habilidad solo. Tus decisiones de antes son las que ganan la batalla.",
    image: batalla,
    alt: "Una batalla automática entre tu ejército y los enemigos",
  },
];

export function HowToPlaySection() {
  return (
    <section id="como-se-juega" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Cómo se juega"
        title="La tragamonedas arma tu ejército"
        description="Cada ronda tiene dos momentos: preparás tu ejército girando la tragamonedas y después mirás cómo pelea."
      />

      <ol className="mt-16 space-y-20">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${
                index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-4">
                  <span className="border-gold/50 bg-secondary font-display text-gold flex size-14 items-center justify-center rounded-full border text-2xl font-black">
                    {index + 1}
                  </span>
                  <h3 className="text-foreground flex items-center gap-3 text-3xl font-black">
                    {step.title}
                    <step.icon className="text-ember size-7" aria-hidden />
                  </h3>
                </div>
                <p className="text-muted-foreground mt-5 text-lg text-pretty">{step.text}</p>
              </div>
              <figure className="frame-gold overflow-hidden rounded-xl">
                <Image
                  src={step.image}
                  alt={step.alt}
                  placeholder="blur"
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </figure>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
