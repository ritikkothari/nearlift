import { LegalPage } from "@/components/sections/legal-page";
import { PRIVACY_POLICY } from "@/constants/content/legal";
import { ROUTES } from "@/constants/routes";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata(ROUTES.privacy);

export default function PrivacyPage() {
  return <LegalPage document={PRIVACY_POLICY} />;
}
