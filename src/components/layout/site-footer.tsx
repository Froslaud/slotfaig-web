import { MailIcon } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/layout/brand-logo";
import { businessConfig } from "@/config/business.config";

export function SiteFooter() {
  const year = new Date(`${businessConfig.legal.lastUpdated}T00:00:00Z`).getUTCFullYear();

  return (
    <footer className="border-border border-t bg-[oklch(0.13_0.04_300)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <BrandLogo />
          <p className="text-muted-foreground max-w-sm text-sm">{businessConfig.description}</p>
        </div>

        <nav aria-label="Legal y ayuda" className="space-y-3">
          <h2 className="text-gold text-sm font-bold tracking-widest uppercase">Ayuda</h2>
          <ul className="space-y-2 text-sm">
            {businessConfig.footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="text-gold text-sm font-bold tracking-widest uppercase">Contacto</h2>
          <a
            href={`mailto:${businessConfig.contact.email}`}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm"
          >
            <MailIcon className="size-4" aria-hidden />
            {businessConfig.contact.email}
          </a>
        </div>
      </div>
      <div className="border-border border-t">
        <p className="text-muted-foreground mx-auto max-w-6xl px-4 py-5 text-xs sm:px-6">
          © {year} {businessConfig.company.legalName}. {businessConfig.name} es un juego original de{" "}
          {businessConfig.company.name}. No usa dinero real: el oro del juego no se compra ni se
          canjea.
        </p>
      </div>
    </footer>
  );
}
