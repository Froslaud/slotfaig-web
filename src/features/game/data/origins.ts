import type { StaticImageData } from "next/image";

import bosque from "@/assets/origins/bosque.webp";
import corsarios from "@/assets/origins/corsarios.webp";
import eclipse from "@/assets/origins/eclipse.webp";
import forja from "@/assets/origins/forja.webp";
import relojeria from "@/assets/origins/relojeria.webp";

export type OriginId = "bosque" | "corsarios" | "eclipse" | "forja" | "relojeria";

export type Origin = {
  id: OriginId;
  name: string;
  icon: StaticImageData;
};

export const origins: Record<OriginId, Origin> = {
  bosque: { id: "bosque", name: "Bosque", icon: bosque },
  corsarios: { id: "corsarios", name: "Corsarios", icon: corsarios },
  eclipse: { id: "eclipse", name: "Eclipse", icon: eclipse },
  forja: { id: "forja", name: "Forja", icon: forja },
  relojeria: { id: "relojeria", name: "Relojería", icon: relojeria },
};
