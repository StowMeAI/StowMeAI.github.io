import { NextResponse } from "next/server";
import { getSiteConfig } from "@/lib/site";
import {
  allowSignupAttempt,
  isTrustedSignupOrigin,
  issueSignupTicket,
  processSignup,
  type SignupInput,
  type SignupResult,
} from "@/lib/signup";

async function readInput(request: Request): Promise<SignupInput> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return {};
    const record = body as Record<string, unknown>;
    return { email: record.email, intent: record.intent, company: record.company };
  }
  const form = await request.formData();
  return {
    email: form.get("email"),
    intent: form.get("intent"),
    company: form.get("company"),
  };
}

function respond(request: Request, result: SignupResult) {
  if (request.headers.get("x-requested-with") === "fetch") {
    return Response.json(
      { code: result.code, message: result.message },
      { status: result.status },
    );
  }
  const ticket = issueSignupTicket(result.code);
  const redirectUrl = new URL("/", request.url);
  redirectUrl.searchParams.set("ticket", ticket);
  redirectUrl.hash = "waitlist";
  return NextResponse.redirect(redirectUrl, 303);
}

export async function POST(request: Request) {
  const config = getSiteConfig();
  if (!config.signupEndpoint) {
    return respond(request, await processSignup({}, {
      endpoint: null,
      apiKey: null,
      allow: () => true,
      clientKey: "closed",
    }));
  }

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!isTrustedSignupOrigin(host, request.headers.get("origin"), request.headers.get("referer"))) {
    return respond(request, {
      status: 403,
      code: "rejected",
      message: "Open the StowMe page and send the form from there.",
    });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > 20_000) {
    return respond(request, {
      status: 400,
      code: "invalid_email",
      message: "Enter a valid email address.",
    });
  }

  let input: SignupInput;
  try {
    input = await readInput(request);
  } catch {
    return respond(request, {
      status: 400,
      code: "invalid_email",
      message: "Enter a valid email address.",
    });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const clientKey = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const result = await processSignup(input, {
    endpoint: config.signupEndpoint,
    apiKey: config.signupApiKey,
    allow: allowSignupAttempt,
    clientKey,
  });
  return respond(request, result);
}
