"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { classIds, gameClasses, type ClassId } from "@/features/game/data/classes";
import { origins } from "@/features/game/data/origins";
import { rarityLabel, units, type Rarity } from "@/features/game/data/units";
import { cn } from "@/lib/utils";

type Filter = ClassId | "todas";

const rarityStyles: Record<Rarity, string> = {
  comun: "border-rarity-common/50 from-rarity-common/15",
  rara: "border-rarity-rare/60 from-rarity-rare/20",
  epica: "border-rarity-epic/70 from-rarity-epic/25",
};

const rarityText: Record<Rarity, string> = {
  comun: "text-rarity-common",
  rara: "text-rarity-rare",
  epica: "text-rarity-epic",
};

export function HeroesShowcase() {
  const [filter, setFilter] = useState<Filter>("todas");

  const visibleUnits = useMemo(
    () => (filter === "todas" ? units : units.filter((unit) => unit.classId === filter)),
    [filter],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar por clase"
        className="flex flex-wrap justify-center gap-2"
      >
        <FilterButton active={filter === "todas"} onClick={() => setFilter("todas")}>
          Todas
        </FilterButton>
        {classIds.map((id) => (
          <FilterButton key={id} active={filter === id} onClick={() => setFilter(id)}>
            <Image src={gameClasses[id].symbol} alt="" className="size-6" sizes="24px" />
            {gameClasses[id].name}
          </FilterButton>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {visibleUnits.map((unit) => {
            const gameClass = gameClasses[unit.classId];
            const origin = origins[unit.originId];
            return (
              <motion.li
                layout
                key={unit.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "group to-card relative flex flex-col overflow-hidden rounded-xl border bg-gradient-to-b",
                  rarityStyles[unit.rarity],
                )}
              >
                <div className="relative flex aspect-[4/5] flex-1 items-end justify-center px-2 pt-4">
                  <Image
                    src={unit.image}
                    alt={unit.name}
                    sizes="(min-width: 1024px) 180px, (min-width: 640px) 30vw, 45vw"
                    className="h-full w-auto object-contain drop-shadow-[0_10px_12px_rgb(0_0_0/50%)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                  />
                </div>
                <div className="border-border bg-background/60 border-t p-3">
                  <p
                    className={cn(
                      "text-xs font-bold tracking-widest uppercase",
                      rarityText[unit.rarity],
                    )}
                  >
                    {rarityLabel[unit.rarity]}
                  </p>
                  <h3 className="font-display text-foreground mt-0.5 text-sm leading-tight font-bold">
                    {unit.name}
                  </h3>
                  <p className="text-muted-foreground mt-2 flex items-center gap-1.5 text-xs">
                    <Image src={gameClass.symbol} alt="" className="size-4" sizes="16px" />
                    {gameClass.name}
                    <span aria-hidden>·</span>
                    <Image src={origin.icon} alt="" className="size-4" sizes="16px" />
                    {origin.name}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "focus-visible:ring-ring inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors outline-none focus-visible:ring-2",
        active
          ? "border-gold bg-gold text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-gold/60",
      )}
    >
      {children}
    </button>
  );
}
