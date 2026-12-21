import { NotFoundView } from "@/components/site/NotFoundView";
import { getSettings } from "@/lib/content";

export const metadata = { title: "404 | DIGIDAW Creative ID" };

export default async function NotFound() {
  return <NotFoundView settings={await getSettings()} />;
}
