import WritingPage, {
  writingMetadata,
} from "@/Components/PublicSite/WritingPage";
type Props = { params: Promise<{ id: string }> };
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props) {
  return writingMetadata("es", (await params).id);
}
export default async function Page({ params }: Props) {
  return <WritingPage locale="es" id={(await params).id} />;
}
