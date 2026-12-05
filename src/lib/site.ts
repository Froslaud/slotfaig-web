import { businessConfig } from "@/config/business.config";

/** Prefijo del sitio cuando se publica en una subcarpeta (GitHub Pages). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Ruta a un archivo de /public respetando el prefijo. */
export function publicAsset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path.replace(/^\//, ""), `${businessConfig.site.url}/`).toString();
}

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}
