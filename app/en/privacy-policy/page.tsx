import LegalPage, { legalMetadata } from "@/Components/PublicSite/LegalPage";
export const metadata = legalMetadata("en", "privacy");
export default function Page() {
  return <LegalPage locale="en" page="privacy" />;
}
