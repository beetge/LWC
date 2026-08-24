
export const defaultTradeHubAffiliateUrl =
  process.env.NEXT_PUBLIC_TRADEHUB_AFFILIATE_URL ??
  "https://tradehub-app.com/login?from_url=https%3A%2F%2Ftradehub-app.com%2FDashboard%3Fref%3DTRADING";

const affiliateSettingKey = "tradehub_affiliate_url";
const localStorageKey = "lwc_tradehub_affiliate_url";
const affiliateUrlChangedEvent = "lwc:tradehub-affiliate-url-changed";

export function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function getCachedTradeHubAffiliateUrl() {
  if (typeof window === "undefined") return defaultTradeHubAffiliateUrl;
  const cached = window.localStorage.getItem(localStorageKey);
  return cached && isHttpsUrl(cached) ? cached : defaultTradeHubAffiliateUrl;
}

export function cacheTradeHubAffiliateUrl(value: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(localStorageKey, value);
  window.dispatchEvent(new Event(affiliateUrlChangedEvent));
}

export function buildTradeHubReferralUrl(baseUrl: string, referralCode: string) {
  try {
    const loginUrl = new URL(baseUrl);
    const fromUrl = loginUrl.searchParams.get("from_url");

    if (fromUrl) {
      const destination = new URL(fromUrl);
      destination.searchParams.set("ref", referralCode);
      loginUrl.searchParams.set("from_url", destination.toString());
    } else {
      loginUrl.searchParams.set("ref", referralCode);
    }

    return loginUrl.toString();
  } catch {
    return baseUrl;
  }
}

export { affiliateSettingKey, affiliateUrlChangedEvent };
