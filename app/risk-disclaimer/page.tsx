import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { legalPages } from "@/lib/content";

export default function RiskDisclaimerPage() {
  return (
    <PublicChrome>
      <PublicPage page={legalPages["risk-disclaimer"]} />
    </PublicChrome>
  );
}
