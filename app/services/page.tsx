import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { publicPages } from "@/lib/content";

export default function ServicesPage() {
  return (
    <PublicChrome>
      <PublicPage page={publicPages.services} />
    </PublicChrome>
  );
}
