import type { StaticImageData } from "next/image";

import arenaLuna from "@/assets/backgrounds/arena-luna.webp";
import guaridaDragon from "@/assets/backgrounds/guarida-dragon.webp";
import salonMascaras from "@/assets/backgrounds/salon-mascaras.webp";
import jefe1 from "@/assets/bosses/jefe-1.webp";
import jefe2 from "@/assets/bosses/jefe-2.webp";
import jefe3 from "@/assets/bosses/jefe-3.webp";

export type GameMap = {
  id: string;
  order: number;
  name: string;
  bossName: string;
  description: string;
  background: StaticImageData;
  boss: StaticImageData;
};

export const gameMaps: readonly GameMap[] = [
  {
    id: "map_1",
    order: 1,
    name: "Arena de la Luna",
    bossName: "Rey de las Fichas",
    description:
      "Gladiadores lunares y lobos sombra. Su rey empieza con escudo y aplasta a tu primera línea con su Golpe real.",
    background: arenaLuna,
    boss: jefe1,
  },
  {
    id: "map_2",
    order: 2,
    name: "Salón de las Máscaras",
    bossName: "Reina de las Mil Caras",
    description:
      "Un baile de enmascarados donde nada es lo que parece. La reina golpea a todo tu ejército con sus Mil caras.",
    background: salonMascaras,
    boss: jefe2,
  },
  {
    id: "map_3",
    order: 3,
    name: "Guarida del Dragón",
    bossName: "Dragón de los Dados",
    description:
      "El desafío final: enemigos fuertes desde la primera ronda y un dragón que quema a todos con su Aliento de dados.",
    background: guaridaDragon,
    boss: jefe3,
  },
];

export const adventureFacts = {
  roundsPerMap: 15,
  relicRounds: [2, 5, 7, 10, 12],
  eliteRounds: [5, 10],
  maxPlayerLevel: 8,
  benchSlots: 9,
  copiesToFuse: 3,
} as const;
