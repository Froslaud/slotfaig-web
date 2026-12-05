"use client";

import { ChevronDownIcon, SmartphoneIcon, SparklesIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import menuBackground from "@/assets/backgrounds/menu.webp";
import logoTitle from "@/assets/brand/logo-titulo.webp";
import duelista from "@/assets/units/guerrero-2.webp";
import bruja from "@/assets/units/mago-2.webp";
import guardian from "@/assets/units/tanque-2.webp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { businessConfig, statusLabel } from "@/config/business.config";

const heroUnits = [
  {
    image: guardian,
    alt: "Guardián Caparazón",
    className: "left-0 bottom-0 w-[42%]",
    delay: 0.35,
    float: 7,
  },
  {
    image: bruja,
    alt: "Bruja de la Tormenta",
    className: "right-0 bottom-2 w-[40%]",
    delay: 0.5,
    float: 9,
  },
  {
    image: duelista,
    alt: "Duelista Carmesí",
    className: "left-1/2 bottom-0 w-[48%] -translate-x-1/2 z-10",
    delay: 0.2,
    float: 6,
  },
] as const;

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden pt-16" aria-labelledby="hero-title">
      <Image
        src={menuBackground}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-80"
      />
      <div className="from-background via-background/70 to-background/10 absolute inset-0 -z-10 bg-gradient-to-r" />
      <div className="from-background absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-12 pb-20 sm:px-6 lg:min-h-[720px] lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="border-gold/40 bg-secondary/80 text-gold px-3 py-1 text-sm">
              <SparklesIcon aria-hidden />
              {statusLabel[businessConfig.app.status]}
            </Badge>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            <span className="sr-only">{businessConfig.name}</span>
            <Image
              src={logoTitle}
              alt=""
              priority
              sizes="(min-width: 1024px) 520px, 80vw"
              className="mx-auto w-full max-w-[520px] drop-shadow-[0_10px_30px_oklch(0.6_0.22_300/60%)] lg:mx-0"
            />
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <p className="font-display text-gold mt-4 text-2xl font-bold tracking-wide sm:text-3xl">
              {businessConfig.tagline}
            </p>
            <p className="text-foreground/85 mx-auto mt-4 max-w-xl text-lg text-pretty lg:mx-0">
              {businessConfig.description}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button variant="ember" size="xl" asChild>
                <Link href="/soporte/?motivo=tester">Quiero ser tester</Link>
              </Button>
              <Button variant="outline" size="xl" className="bg-background/40" asChild>
                <a href="#como-se-juega">
                  Cómo se juega
                  <ChevronDownIcon aria-hidden />
                </a>
              </Button>
            </div>

            <p className="text-muted-foreground mt-5 inline-flex flex-wrap items-center justify-center gap-2 text-sm lg:justify-start">
              <SmartphoneIcon className="size-4" aria-hidden />
              {businessConfig.app.platforms.join(", ")} · Próximamente en{" "}
              {businessConfig.app.comingSoon.join(" y ")} · Sin anuncios · Sin conexión
            </p>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-md lg:max-w-none" aria-hidden>
          <div className="bg-arcane/30 absolute inset-[12%] rounded-full blur-3xl" />
          {heroUnits.map((unit) => (
            <motion.div
              key={unit.alt}
              className={`absolute ${unit.className}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: [0, -unit.float, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: unit.delay },
                y: {
                  duration: 4 + unit.float / 3,
                  delay: unit.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              <Image
                src={unit.image}
                alt=""
                sizes="(min-width: 1024px) 280px, 40vw"
                className="h-auto w-full drop-shadow-[0_18px_24px_rgb(0_0_0/55%)]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
