import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Link className="brand-mark" href="/" aria-label="LWC home">
      <Image src="/brand/lwc-crest.png" alt="LWC logo" width={72} height={72} priority />
      {!compact && (
        <span className="brand-word">
          <strong>LWC</strong>
          <span>Limitless Wealth Creation</span>
        </span>
      )}
    </Link>
  );
}
