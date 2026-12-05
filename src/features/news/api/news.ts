import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";

import { publicAsset } from "@/lib/site";

const newsEntrySchema = z.object({
  version: z.string().min(1),
  date: z.iso.date(),
  title: z.string().min(1),
  highlights: z.array(z.string().min(1)).min(1),
});

const newsFileSchema = z.object({
  entries: z.array(newsEntrySchema),
});

export type NewsEntry = z.infer<typeof newsEntrySchema>;

/** Las novedades viven en public/data/novedades.json: editarlas no requiere tocar código. */
async function fetchNews(): Promise<NewsEntry[]> {
  const response = await fetch(publicAsset("/data/novedades.json"));
  if (!response.ok) {
    throw new Error(`No se pudieron cargar las novedades (${response.status})`);
  }
  const parsed = newsFileSchema.parse(await response.json());
  return parsed.entries;
}

export const newsQueryOptions = queryOptions({
  queryKey: ["news"],
  queryFn: fetchNews,
});
