import {
  CloverIcon,
  GemIcon,
  HexagonIcon,
  ShieldCheckIcon,
  UsersIcon,
  WifiOffIcon,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { adventureFacts } from "@/features/game/data/maps";

type Feature = {
  title: string;
  text: string;
  icon: LucideIcon;
  soon?: boolean;
};

const features: Feature[] = [
  {
    title: "Reliquias",
    icon: GemIcon,
    text: `Después de las rondas ${adventureFacts.relicRounds.join(", ")} elegís 1 de 3 reliquias de combate o de economía. Cada carta se puede cambiar una vez.`,
  },
  {
    title: "Core y talentos",
    icon: HexagonIcon,
    text: "Juntá tres fichas de Core en la tragamonedas y elegí un talento que mejora para siempre a una clase.",
  },
  {
    title: "Medidor de suerte",
    icon: CloverIcon,
    text: "Los giros vacíos llenan el trébol. Gastalo para empujar un rodillo y completar esa línea que casi salía.",
  },
  {
    title: "Juego justo",
    icon: ShieldCheckIcon,
    text: "Sin anuncios, sin compras y sin dinero real. El oro solo existe dentro de la partida.",
  },
  {
    title: "Sin conexión",
    icon: WifiOffIcon,
    text: "La Aventura se juega entera sin internet. Tu progreso se guarda solo en tu teléfono.",
  },
  {
    title: "Arena para 4 u 8",
    icon: UsersIcon,
    text: "Un modo competitivo en línea: todos preparan a la vez y pelean 1 contra 1 hasta que queda un ganador.",
    soon: true,
  },
];

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Cada partida es distinta"
        title="Azar con decisiones"
        description="La suerte te da oportunidades. Cómo gastás el oro, a quién ubicás y qué reliquias elegís decide si llegás al jefe."
      />
      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <li key={feature.title}>
            <Reveal
              delay={(index % 3) * 0.08}
              className="border-border bg-card/70 hover:border-gold/50 h-full rounded-2xl border p-6 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="from-arcane/50 to-secondary text-gold flex size-12 items-center justify-center rounded-xl bg-gradient-to-br">
                  <feature.icon className="size-6" aria-hidden />
                </span>
                {feature.soon ? (
                  <Badge variant="outline" className="border-ember/60 text-ember">
                    Próximamente
                  </Badge>
                ) : null}
              </div>
              <h3 className="text-foreground mt-5 text-xl font-black">{feature.title}</h3>
              <p className="text-muted-foreground mt-2 text-pretty">{feature.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
