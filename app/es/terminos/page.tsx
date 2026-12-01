import LegalPage, { legalMetadata } from "@/Components/PublicSite/LegalPage";
export const metadata = legalMetadata("es", "terms");
export default function Page() {
  return <LegalPage locale="es" page="terms" />;
}
