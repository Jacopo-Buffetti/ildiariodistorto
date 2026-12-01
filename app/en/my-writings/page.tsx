import WritingsPage, {
  writingsMetadata,
} from "@/Components/PublicSite/WritingsPage";
export const metadata = writingsMetadata("en");
export const dynamic = "force-dynamic";
export default function Page() {
  return <WritingsPage locale="en" />;
}
