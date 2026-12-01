import SiteDocument, {
  siteMetadata,
} from "@/Components/PublicSite/SiteDocument";
export const metadata = siteMetadata("es");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
