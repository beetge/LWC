import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { publicPages } from "@/lib/content";

export default function TestimonialsPage() {
  return (
    <PublicChrome>
      <PublicPage page={publicPages.testimonials} />
    </PublicChrome>
  );
}
