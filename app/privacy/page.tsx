import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { legalPages } from "@/lib/content";

export default function PrivacyPage() {
  return (
    <PublicChrome>
      <PublicPage page={legalPages.privacy} />
    </PublicChrome>
  );
}
