import ChiSono from "@/Components/PublicSite/ChiSono";
import { homeMetadata } from "@/Components/PublicSite/HomeMetadata";
export const metadata = homeMetadata("en", false);
export default function Page() {
  return <ChiSono locale="en" />;
}
