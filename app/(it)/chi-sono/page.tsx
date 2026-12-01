import ChiSono from "@/Components/PublicSite/ChiSono";
import { homeMetadata } from "@/Components/PublicSite/HomeMetadata";
export const metadata = homeMetadata("it", true);
export default function Page() {
  return <ChiSono about locale="it" />;
}
