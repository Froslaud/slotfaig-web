/**
 * Configuración del negocio: el único lugar donde viven los datos de Slotfaig
 * y de Froslaud que se muestran en el sitio (nombre, contacto, tienda, enlaces).
 * Cambiar un dato acá lo cambia en todas las páginas.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type AppStatus = "closed-testing" | "open-testing" | "released";

export type BusinessConfig = {
  name: string;
  tagline: string;
  description: string;
  company: {
    name: string;
    legalName: string;
  };
  contact: {
    email: string;
    responseTime: string;
  };
  app: {
    status: AppStatus;
    version: string;
    androidPackage: string;
    playStoreUrl: string;
    platforms: string[];
    comingSoon: string[];
  };
  site: {
    url: string;
    locale: string;
    language: string;
  };
  legal: {
    lastUpdated: string;
    minimumAge: number;
  };
  nav: NavItem[];
  footerLinks: NavItem[];
};

export const businessConfig = {
  name: "Slotfaig",
  tagline: "Gira. Invoca. Conquista.",
  description:
    "Slotfaig es un roguelike de estrategia donde una tragamonedas 3×3 invoca a tu ejército. Combiná héroes, activá sinergias y vencé a los jefes de cada mapa.",
  company: {
    name: "Froslaud",
    legalName: "Froslaud",
  },
  contact: {
    email: "froslaud@gmail.com",
    responseTime: "dentro de 3 días hábiles",
  },
  app: {
    status: "closed-testing",
    version: "0.13.0",
    androidPackage: "com.froslaud.slotfaig",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.froslaud.slotfaig",
    platforms: ["Android"],
    comingSoon: ["iOS", "PC"],
  },
  site: {
    url: "https://froslaud.github.io/slotfaig-web",
    locale: "es_AR",
    language: "es",
  },
  legal: {
    lastUpdated: "2026-12-05",
    minimumAge: 13,
  },
  nav: [
    { label: "Cómo se juega", href: "/#como-se-juega" },
    { label: "Héroes", href: "/#heroes" },
    { label: "Mapas", href: "/#mapas" },
    { label: "Soporte", href: "/soporte/" },
  ],
  footerLinks: [
    { label: "Soporte", href: "/soporte/" },
    { label: "Política de privacidad", href: "/privacidad/" },
    { label: "Términos y condiciones", href: "/terminos/" },
  ],
} as const satisfies BusinessConfig;

export const statusLabel: Record<AppStatus, string> = {
  "closed-testing": "Prueba cerrada en Android",
  "open-testing": "Prueba abierta en Android",
  released: "Disponible en Android",
};
