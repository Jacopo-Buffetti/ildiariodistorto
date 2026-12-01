import ChiSono from "@/Components/PublicSite/ChiSono";
import { homeMetadata } from "@/Components/PublicSite/HomeMetadata";
export const metadata = homeMetadata("it", false);
export default function Page() {
  return <ChiSono locale="it" />;
}
