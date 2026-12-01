import FullPageLoader from "@/Components/FullPageLoader/FullPageLoader";
import { messages } from "@/i18n/public";
export default function Loading() {
  return <FullPageLoader message={messages.es.loading} />;
}
