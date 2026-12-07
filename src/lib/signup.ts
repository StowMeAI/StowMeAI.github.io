import { signupMessages, type SignupCode } from "./signup-messages";

export type SignupIntent = "beta" | "updates";

export type SignupInput = {
  email?: unknown;
  intent?: unknown;
  company?: unknown;
};

export type SignupResult = {
  status: number;
  code: SignupCode;
  message: string;
};

export type TicketStore = Map<string, { code: SignupCode; expires: number }>;

export function createTicketStore(): TicketStore {
  return new Map();
}

export const signupTickets = createTicketStore();

const TICKET_TTL_MS = 2 * 60 * 1000;

export function issueSignupTicket(
  code: SignupCode,
  now = Date.now(),
  store: TicketStore = signupTickets,
  id = crypto.randomUUID(),
): string {
  if (store.size > 500) {
    for (const [key, ticket] of store) {
      if (ticket.expires <= now) store.delete(key);
    }
  }
  store.set(id, { code, expires: now + TICKET_TTL_MS });
  return id;
}

export function readSignupTicket(
  id: string | string[] | undefined,
  now = Date.now(),
  store: TicketStore = signupTickets,
): SignupCode | null {
  const raw = Array.isArray(id) ? id[0] : id;
  if (!raw) return null;
  const ticket = store.get(raw);
  if (!ticket) return null;
  if (ticket.expires <= now) {
    store.delete(raw);
    return null;
  }
  return ticket.code;
}

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  if (/[\u0000-\u001F\u007F]/.test(email)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

export function normalizeIntent(value: unknown): SignupIntent | null {
  return value === "beta" || value === "updates" ? value : null;
}

export function isHoneypotTripped(value: unknown): boolean {
  if (value == null) return false;
  return String(value).trim().length > 0;
}

export function isTrustedSignupOrigin(
  host: string | null,
  origin: string | null,
  referer: string | null,
): boolean {
  if (!host) return false;
  const candidate = origin || referer;
  if (!candidate) return false;
  try {
    return new URL(candidate).host === host;
  } catch {
    return false;
  }
}

export function createRateLimiter(options: {
  limit: number;
  windowMs: number;
  now?: () => number;
}) {
  const hits = new Map<string, number[]>();
  return (key: string) => {
    const time = (options.now ?? Date.now)();
    const recent = (hits.get(key) ?? []).filter((stamp) => time - stamp < options.windowMs);
    if (recent.length >= options.limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(time);
    hits.set(key, recent);
    return true;
  };
}

export const allowSignupAttempt = createRateLimiter({
  limit: 5,
  windowMs: 10 * 60 * 1000,
});

function result(code: SignupCode, status: number): SignupResult {
  return { status, code, message: signupMessages[code] };
}

export async function processSignup(
  input: SignupInput,
  deps: {
    endpoint: string | null;
    apiKey: string | null;
    allow: (key: string) => boolean;
    clientKey: string;
    fetchImpl?: typeof fetch;
  },
): Promise<SignupResult> {
  if (!deps.endpoint) return result("not_configured", 503);
  if (!deps.allow(deps.clientKey)) return result("rate_limited", 429);
  if (isHoneypotTripped(input.company)) return result("registered", 200);

  const email = normalizeEmail(input.email);
  if (!email) return result("invalid_email", 400);
  const intent = normalizeIntent(input.intent);
  if (!intent) return result("invalid_intent", 400);

  const fetchImpl = deps.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(deps.endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(deps.apiKey ? { Authorization: `Bearer ${deps.apiKey}` } : {}),
      },
      body: JSON.stringify({ email, intent, source: "stowme-web" }),
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return result("upstream_failed", 502);
    return result("registered", 200);
  } catch {
    return result("upstream_failed", 502);
  }
}
