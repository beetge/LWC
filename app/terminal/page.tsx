import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { publicPages } from "@/lib/content";

export default function TerminalPage() {
  return (
    <PublicChrome>
      <PublicPage page={publicPages.terminal} />
    </PublicChrome>
  );
}
