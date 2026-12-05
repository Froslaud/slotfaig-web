import type { ReactNode } from "react";

import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      <p className="text-ember text-sm font-bold tracking-[0.25em] uppercase">{eyebrow}</p>
      <h2 className="text-gold-gradient mt-3 text-3xl font-black tracking-wide sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground mt-4 text-lg text-pretty">{description}</p>
      ) : null}
    </Reveal>
  );
}
