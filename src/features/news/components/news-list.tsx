"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertCircleIcon, CheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { newsQueryOptions } from "@/features/news/api/news";
import { formatDate } from "@/lib/site";

export function NewsList() {
  const { data, isPending, isError, refetch } = useQuery(newsQueryOptions);

  if (isPending) {
    return (
      <div className="grid gap-5 md:grid-cols-3" aria-busy="true" aria-label="Cargando novedades">
        {[0, 1, 2].map((key) => (
          <div
            key={key}
            className="border-border bg-card/60 h-56 animate-pulse rounded-xl border"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-muted-foreground flex items-center justify-center gap-2" role="alert">
        <AlertCircleIcon className="size-4" aria-hidden />
        No pudimos cargar las novedades.
        <button type="button" onClick={() => refetch()} className="hover:text-foreground underline">
          Reintentar
        </button>
      </p>
    );
  }

  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {data.map((entry, index) => (
        <li key={entry.version}>
          <Card className={index === 0 ? "border-gold/50 bg-card h-full" : "bg-card/60 h-full"}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge
                  className={
                    index === 0 ? "bg-gold text-primary-foreground" : "bg-secondary text-foreground"
                  }
                >
                  v{entry.version}
                </Badge>
                <time dateTime={entry.date} className="text-muted-foreground text-xs">
                  {formatDate(entry.date)}
                </time>
              </div>
              <CardTitle className="font-display mt-2 text-lg leading-snug">
                {entry.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground space-y-2 text-sm">
                {entry.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckIcon className="text-gold mt-0.5 size-4 shrink-0" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </li>
      ))}
    </ol>
  );
}
