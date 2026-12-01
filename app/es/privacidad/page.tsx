import LegalPage, { legalMetadata } from "@/Components/PublicSite/LegalPage";
export const metadata = legalMetadata("es", "privacy");
export default function Page() {
  return <LegalPage locale="es" page="privacy" />;
}
