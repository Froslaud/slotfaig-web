import type { StaticImageData } from "next/image";

import arquero from "@/assets/symbols/arquero.webp";
import asesino from "@/assets/symbols/asesino.webp";
import guerrero from "@/assets/symbols/guerrero.webp";
import mago from "@/assets/symbols/mago.webp";
import soporte from "@/assets/symbols/soporte.webp";
import tanque from "@/assets/symbols/tanque.webp";

export const classIds = ["guerrero", "tanque", "arquero", "mago", "asesino", "soporte"] as const;
export type ClassId = (typeof classIds)[number];

export type GameClass = {
  id: ClassId;
  name: string;
  role: string;
  symbol: StaticImageData;
};

export const gameClasses: Record<ClassId, GameClass> = {
  guerrero: {
    id: "guerrero",
    name: "Guerrero",
    role: "Cuerpo a cuerpo",
    symbol: guerrero,
  },
  tanque: {
    id: "tanque",
    name: "Tanque",
    role: "Primera línea",
    symbol: tanque,
  },
  arquero: {
    id: "arquero",
    name: "Arquero",
    role: "A distancia",
    symbol: arquero,
  },
  mago: { id: "mago", name: "Mago", role: "Daño mágico", symbol: mago },
  asesino: {
    id: "asesino",
    name: "Asesino",
    role: "Salta a la retaguardia",
    symbol: asesino,
  },
  soporte: {
    id: "soporte",
    name: "Soporte",
    role: "Cura y protege",
    symbol: soporte,
  },
};
