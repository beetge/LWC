import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { legalPages } from "@/lib/content";

export default function CookiePolicyPage() {
  return (
    <PublicChrome>
      <PublicPage page={legalPages["cookie-policy"]} />
    </PublicChrome>
  );
}
