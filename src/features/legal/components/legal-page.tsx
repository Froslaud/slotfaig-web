import { CalendarIcon, MailIcon } from "lucide-react";

import { businessConfig } from "@/config/business.config";
import type { LegalBlock, LegalDocument } from "@/features/legal/types";
import { formatDate } from "@/lib/site";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6">
      <header className="max-w-3xl">
        <h1 className="text-gold-gradient text-4xl font-black sm:text-5xl">{document.title}</h1>
        <p className="text-muted-foreground mt-4 text-lg text-pretty">{document.summary}</p>
        <p className="text-muted-foreground mt-4 inline-flex items-center gap-2 text-sm">
          <CalendarIcon className="size-4" aria-hidden />
          Última actualización:{" "}
          <time dateTime={document.lastUpdated}>{formatDate(document.lastUpdated)}</time>
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Secciones" className="hidden lg:block">
          <ol className="border-border sticky top-24 space-y-2 border-l pl-4 text-sm">
            {document.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-muted-foreground hover:text-gold">
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-3xl space-y-10">
          {document.sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-foreground text-2xl font-bold">
                {index + 1}. {section.title}
              </h2>
              <div className="text-foreground/85 mt-3 space-y-3 text-base leading-relaxed">
                {section.blocks.map((block, blockIndex) => (
                  <Block key={blockIndex} block={block} />
                ))}
              </div>
            </section>
          ))}

          <aside className="border-gold/40 bg-card rounded-xl border p-6">
            <h2 className="font-display text-gold text-lg font-bold">
              ¿Dudas sobre este documento?
            </h2>
            <p className="text-muted-foreground mt-2">
              Escribinos a{" "}
              <a
                href={`mailto:${businessConfig.contact.email}`}
                className="text-foreground inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
              >
                <MailIcon className="size-4" aria-hidden />
                {businessConfig.contact.email}
              </a>
              . Respondemos {businessConfig.contact.responseTime}.
            </p>
          </aside>
        </article>
      </div>
    </div>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (block.kind === "list") {
    return (
      <ul className="marker:text-gold list-disc space-y-1.5 pl-6">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}
