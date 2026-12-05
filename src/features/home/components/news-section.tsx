import { SectionHeading } from "@/components/shared/section-heading";
import { NewsList } from "@/features/news/components/news-list";

export function NewsSection() {
  return (
    <section id="novedades" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Novedades"
        title="Lo último del desarrollo"
        description="Slotfaig está en desarrollo activo. Estas son las mejoras de las últimas versiones."
      />
      <div className="mt-12">
        <NewsList />
      </div>
    </section>
  );
}
