import type { StaticImageData } from "next/image";

import guerrero1 from "@/assets/units/guerrero-1.webp";
import guerrero2 from "@/assets/units/guerrero-2.webp";
import guerrero3 from "@/assets/units/guerrero-3.webp";
import tanque1 from "@/assets/units/tanque-1.webp";
import tanque2 from "@/assets/units/tanque-2.webp";
import tanque3 from "@/assets/units/tanque-3.webp";
import arquero1 from "@/assets/units/arquero-1.webp";
import arquero2 from "@/assets/units/arquero-2.webp";
import arquero3 from "@/assets/units/arquero-3.webp";
import mago1 from "@/assets/units/mago-1.webp";
import mago2 from "@/assets/units/mago-2.webp";
import mago3 from "@/assets/units/mago-3.webp";
import asesino1 from "@/assets/units/asesino-1.webp";
import asesino2 from "@/assets/units/asesino-2.webp";
import asesino3 from "@/assets/units/asesino-3.webp";
import soporte1 from "@/assets/units/soporte-1.webp";
import soporte2 from "@/assets/units/soporte-2.webp";
import soporte3 from "@/assets/units/soporte-3.webp";

import type { ClassId } from "./classes";
import type { OriginId } from "./origins";

/** Copia de presentación de content/units.json del juego (IDs estables). */
export type Rarity = "comun" | "rara" | "epica";

export type Unit = {
  id: string;
  name: string;
  classId: ClassId;
  originId: OriginId;
  rarity: Rarity;
  image: StaticImageData;
};

export const rarityLabel: Record<Rarity, string> = {
  comun: "Común",
  rara: "Rara",
  epica: "Épica",
};

export const units: readonly Unit[] = [
  {
    id: "guerrero_1",
    name: "Escudero de Cobre",
    classId: "guerrero",
    originId: "forja",
    rarity: "comun",
    image: guerrero1,
  },
  {
    id: "guerrero_2",
    name: "Duelista Carmesí",
    classId: "guerrero",
    originId: "corsarios",
    rarity: "rara",
    image: guerrero2,
  },
  {
    id: "guerrero_3",
    name: "Campeona del Yunque",
    classId: "guerrero",
    originId: "forja",
    rarity: "epica",
    image: guerrero3,
  },
  {
    id: "tanque_1",
    name: "Gólem de Musgo",
    classId: "tanque",
    originId: "bosque",
    rarity: "comun",
    image: tanque1,
  },
  {
    id: "tanque_2",
    name: "Guardián Caparazón",
    classId: "tanque",
    originId: "bosque",
    rarity: "rara",
    image: tanque2,
  },
  {
    id: "tanque_3",
    name: "Bastión de Obsidiana",
    classId: "tanque",
    originId: "forja",
    rarity: "epica",
    image: tanque3,
  },
  {
    id: "arquero_1",
    name: "Cazadora de Juncos",
    classId: "arquero",
    originId: "bosque",
    rarity: "comun",
    image: arquero1,
  },
  {
    id: "arquero_2",
    name: "Ballestero Engranaje",
    classId: "arquero",
    originId: "relojeria",
    rarity: "rara",
    image: arquero2,
  },
  {
    id: "arquero_3",
    name: "Arquera del Eclipse",
    classId: "arquero",
    originId: "eclipse",
    rarity: "epica",
    image: arquero3,
  },
  {
    id: "mago_1",
    name: "Aprendiz de Chispas",
    classId: "mago",
    originId: "forja",
    rarity: "comun",
    image: mago1,
  },
  {
    id: "mago_2",
    name: "Bruja de la Tormenta",
    classId: "mago",
    originId: "eclipse",
    rarity: "rara",
    image: mago2,
  },
  {
    id: "mago_3",
    name: "Archimago del Reloj",
    classId: "mago",
    originId: "relojeria",
    rarity: "epica",
    image: mago3,
  },
  {
    id: "asesino_1",
    name: "Rata Ladrona",
    classId: "asesino",
    originId: "corsarios",
    rarity: "comun",
    image: asesino1,
  },
  {
    id: "asesino_2",
    name: "Sombra de Seda",
    classId: "asesino",
    originId: "eclipse",
    rarity: "rara",
    image: asesino2,
  },
  {
    id: "asesino_3",
    name: "Verdugo del Velo",
    classId: "asesino",
    originId: "eclipse",
    rarity: "epica",
    image: asesino3,
  },
  {
    id: "soporte_1",
    name: "Hada Farolera",
    classId: "soporte",
    originId: "bosque",
    rarity: "comun",
    image: soporte1,
  },
  {
    id: "soporte_2",
    name: "Monje de la Campana",
    classId: "soporte",
    originId: "relojeria",
    rarity: "rara",
    image: soporte2,
  },
  {
    id: "soporte_3",
    name: "Oráculo de Coral",
    classId: "soporte",
    originId: "corsarios",
    rarity: "epica",
    image: soporte3,
  },
];
