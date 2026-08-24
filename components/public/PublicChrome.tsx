import { RiskBand, SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

type PublicChromeProps = {
  children: React.ReactNode;
};

export function PublicChrome({ children }: PublicChromeProps) {
  return (
    <>
      <SiteHeader />
      {children}
      <RiskBand />
      <SiteFooter />
    </>
  );
}
