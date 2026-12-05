import type { StaticImageData } from "next/image";

import batalla from "@/assets/screens/batalla.webp";
import jefe from "@/assets/screens/jefe.webp";
import mapas from "@/assets/screens/mapas.webp";
import menu from "@/assets/screens/menu.webp";
import preparacion from "@/assets/screens/preparacion.webp";
import reliquias from "@/assets/screens/reliquias.webp";
import talentos from "@/assets/screens/talentos.webp";
import tragamonedas from "@/assets/screens/tragamonedas.webp";

export type Screenshot = {
  id: string;
  title: string;
  caption: string;
  image: StaticImageData;
};

export const screenshots: readonly Screenshot[] = [
  {
    id: "batalla",
    title: "Batalla",
    caption: "Tu ejército pelea solo mientras seguís girando para el banco.",
    image: batalla,
  },
  {
    id: "jefe",
    title: "Jefe",
    caption: "La ronda 15 de cada mapa es contra su jefe.",
    image: jefe,
  },
  {
    id: "reliquias",
    title: "Reliquias",
    caption: "Elegí 1 de 3 reliquias de combate o de economía.",
    image: reliquias,
  },
  {
    id: "talentos",
    title: "Core",
    caption: "Tres fichas de Core te dan un talento para una clase.",
    image: talentos,
  },
  {
    id: "preparacion",
    title: "Preparación",
    caption: "Tocá un héroe para ver su habilidad y sus rasgos.",
    image: preparacion,
  },
  {
    id: "tragamonedas",
    title: "Tragamonedas",
    caption: "Las líneas iluminadas muestran qué invocaste.",
    image: tragamonedas,
  },
  {
    id: "mapas",
    title: "Mapas",
    caption: "Ganá un mapa para abrir el siguiente.",
    image: mapas,
  },
  {
    id: "menu",
    title: "Menú",
    caption: "Aventura disponible; Arena multijugador en camino.",
    image: menu,
  },
];
