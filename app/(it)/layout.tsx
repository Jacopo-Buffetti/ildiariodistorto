import SiteDocument, {
  siteMetadata,
} from "@/Components/PublicSite/SiteDocument";
export const metadata = siteMetadata("it");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="it">{children}</SiteDocument>;
}
