import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { publicPages } from "@/lib/content";

export default function CopyTradingPage() {
  return (
    <PublicChrome>
      <PublicPage page={publicPages["copy-trading"]} />
    </PublicChrome>
  );
}
