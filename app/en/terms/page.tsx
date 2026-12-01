import LegalPage, { legalMetadata } from "@/Components/PublicSite/LegalPage";
export const metadata = legalMetadata("en", "terms");
export default function Page() {
  return <LegalPage locale="en" page="terms" />;
}
