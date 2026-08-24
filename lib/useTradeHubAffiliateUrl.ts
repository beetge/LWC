"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";
import {
  affiliateSettingKey,
  affiliateUrlChangedEvent,
  cacheTradeHubAffiliateUrl,
  defaultTradeHubAffiliateUrl,
  getCachedTradeHubAffiliateUrl,
  isHttpsUrl
} from "@/lib/tradehub";

type PlatformSettingRow = {
  value: string | null;
};

export function useTradeHubAffiliateUrl() {
  const [url, setUrl] = useState(defaultTradeHubAffiliateUrl);

  useEffect(() => {
    setUrl(getCachedTradeHubAffiliateUrl());

    const refreshFromCache = () => setUrl(getCachedTradeHubAffiliateUrl());
    window.addEventListener(affiliateUrlChangedEvent, refreshFromCache);

    async function loadSetting() {
      if (!hasSupabaseConfig()) return;

      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase
          .from("platform_settings")
          .select("value")
          .eq("key", affiliateSettingKey)
          .maybeSingle();

        if (error) throw error;
        const configuredUrl = (data as PlatformSettingRow | null)?.value;
        if (configuredUrl && isHttpsUrl(configuredUrl)) {
          cacheTradeHubAffiliateUrl(configuredUrl);
        }
      } catch {
        // Keep the cached or built-in link available if settings cannot be read.
      }
    }

    void loadSetting();
    return () => window.removeEventListener(affiliateUrlChangedEvent, refreshFromCache);
  }, []);

  return url;
}
