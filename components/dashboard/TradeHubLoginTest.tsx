"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { LoaderCircle } from "lucide-react";
import { useTradeHubAffiliateUrl } from "@/lib/useTradeHubAffiliateUrl";

export function TradeHubLoginTest() {
  const tradeHubUrl = useTradeHubAffiliateUrl();
  const [frameState, setFrameState] = useState<"loading" | "loaded" | "error">("loading");
  const [showLoginBranding, setShowLoginBranding] = useState(true);
  const frameLoadCount = useRef(0);

  function handleFrameLoad() {
    frameLoadCount.current += 1;
    if (frameLoadCount.current > 1) setShowLoginBranding(false);
    setFrameState("loaded");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <div>
          <h1>Test Login · TradeHub</h1>
          <p>TradeHub&apos;s sign-in form is displayed inside the LWC terminal.</p>
        </div>
      </div>

      <section className="panel tradehub-login-shell">
        <div className="tradehub-login-frame">
          <iframe
            title="TradeHub secure login"
            src={tradeHubUrl}
            onLoad={handleFrameLoad}
            onError={() => setFrameState("error")}
          />
          {showLoginBranding && (
            <>
              <div className="tradehub-brand-replacement" aria-label="LWC brand overlay">
                <Image src="/brand/lwc-crest.png" alt="LWC — Limitless Wealth Creation" width={86} height={86} priority />
              </div>
              <div className="tradehub-welcome-replacement" aria-hidden="true">
                Welcome to LWC TRADEHUB
              </div>
            </>
          )}
          {frameState === "loading" && (
            <div className="iframe-status" role="status">
              <LoaderCircle size={18} aria-hidden />
              Loading secure TradeHub login.
            </div>
          )}
          {frameState === "error" && (
            <div className="iframe-fallback">
              TradeHub could not load inside the wrapper. <a href={tradeHubUrl}>Open TradeHub in a new tab.</a>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
