import type { Metadata } from "next";

import { LegalPage } from "@/features/legal/components/legal-page";
import { privacyPolicy } from "@/features/legal/content/privacy-policy";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: privacyPolicy.summary,
  alternates: { canonical: absoluteUrl("/privacidad/") },
};

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} />;
}
