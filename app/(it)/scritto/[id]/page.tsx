import WritingPage, {
  writingMetadata,
} from "@/Components/PublicSite/WritingPage";
type Props = { params: Promise<{ id: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props) {
  return writingMetadata("it", (await params).id);
}
export default async function Page({ params }: Props) {
  return <WritingPage locale="it" id={(await params).id} />;
}
