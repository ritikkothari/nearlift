import { LegalPage } from "@/components/sections/legal-page";
import { TERMS_OF_SERVICE } from "@/constants/content/legal";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata(ROUTES.terms);

export default function TermsPage() {
  return <LegalPage document={TERMS_OF_SERVICE} />;
}
