import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { publicPages } from "@/lib/content";

export default function ChallengesPage() {
  return (
    <PublicChrome>
      <PublicPage page={publicPages.challenges} />
    </PublicChrome>
  );
}
