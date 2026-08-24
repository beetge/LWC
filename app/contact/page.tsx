import { PublicChrome } from "@/components/public/PublicChrome";
import { PublicPage } from "@/components/public/PublicPage";
import { publicPages } from "@/lib/content";
import { SupportRequestForm } from "@/components/support/SupportRequestForm";

export default function ContactPage() {
  return (
    <PublicChrome>
      <PublicPage page={publicPages.contact} />
      <section className="section">
        <div className="container">
          <SupportRequestForm
            topics={["Training", "Broker verification", "Copy trading", "Terminal support"]}
            defaultTopic="Training"
          />
        </div>
      </section>
    </PublicChrome>
  );
}
