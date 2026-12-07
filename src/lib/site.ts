export type SiteConfig = {
  origin: string | null;
  instagramUrl: string | null;
  contactHref: string | null;
  privacyUrl: string | null;
  signupEndpoint: string | null;
  signupApiKey: string | null;
};

function clean(value: string | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parseHttpUrl(value: string | undefined): string | null {
  const raw = clean(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseContactHref(value: string | undefined): string | null {
  const raw = clean(value);
  if (!raw) return null;
  if (/^mailto:/i.test(raw)) {
    const email = raw.slice(raw.indexOf(":") + 1).split("?")[0]?.trim() ?? "";
    if (
      email.length > 254 ||
      /[\u0000-\u001F\u007F]/.test(email) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return null;
    }
    return `mailto:${email}`;
  }
  return parseHttpUrl(raw);
}

export function getSiteConfig(
  env: Record<string, string | undefined> = process.env,
): SiteConfig {
  return {
    origin: parseHttpUrl(env.SITE_ORIGIN),
    instagramUrl: parseHttpUrl(env.INSTAGRAM_URL),
    contactHref: parseContactHref(env.CONTACT_URL),
    privacyUrl: parseHttpUrl(env.PRIVACY_URL),
    signupEndpoint: parseHttpUrl(env.SIGNUP_ENDPOINT),
    signupApiKey: clean(env.SIGNUP_API_KEY),
  };
}
