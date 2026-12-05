import type { Metadata, Viewport } from "next";

import { Providers } from "@/components/layout/providers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { businessConfig } from "@/config/business.config";
import { bodyFont, titleFont } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  // Solo el origen: Next agrega el basePath a las imágenes generadas (icon, opengraph).
  metadataBase: new URL(new URL(businessConfig.site.url).origin),
  title: {
    default: `${businessConfig.name} — ${businessConfig.tagline}`,
    template: `%s · ${businessConfig.name}`,
  },
  description: businessConfig.description,
  applicationName: businessConfig.name,
  authors: [{ name: businessConfig.company.name }],
  creator: businessConfig.company.name,
  openGraph: {
    type: "website",
    siteName: businessConfig.name,
    locale: businessConfig.site.locale,
    title: `${businessConfig.name} — ${businessConfig.tagline}`,
    description: businessConfig.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1a0f2b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={businessConfig.site.language}
      className={`${titleFont.variable} ${bodyFont.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <Providers>
          <a
            href="#contenido"
            className="focus:bg-primary focus:text-primary-foreground sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:px-4 focus:py-2"
          >
            Saltar al contenido
          </a>
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
