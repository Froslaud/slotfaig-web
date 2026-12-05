import type { Metadata } from "next";

import { LegalPage } from "@/features/legal/components/legal-page";
import { termsOfService } from "@/features/legal/content/terms";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: termsOfService.title,
  description: termsOfService.summary,
  alternates: { canonical: absoluteUrl("/terminos/") },
};

export default function TermsPage() {
  return <LegalPage document={termsOfService} />;
}
