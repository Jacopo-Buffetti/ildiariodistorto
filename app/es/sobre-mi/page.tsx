import ChiSono from "@/Components/PublicSite/ChiSono";
import { homeMetadata } from "@/Components/PublicSite/HomeMetadata";
export const metadata = homeMetadata("es", true);
export default function Page() {
  return <ChiSono about locale="es" />;
}
