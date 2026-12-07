import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createRateLimiter,
  createTicketStore,
  isTrustedSignupOrigin,
  issueSignupTicket,
  processSignup,
  readSignupTicket,
} from "./signup";

const email = "person@example.com";

describe("signup processing", () => {
  it("does not call the network or return the address when signup is closed", async () => {
    let called = false;
    const result = await processSignup(
      { email, intent: "beta" },
      {
        endpoint: null,
        apiKey: null,
        allow: () => true,
        clientKey: "local",
        fetchImpl: async () => {
          called = true;
          return new Response(null, { status: 200 });
        },
      },
    );
    assert.equal(called, false);
    assert.equal(result.code, "not_configured");
    assert.equal(JSON.stringify(result).includes(email), false);
  });

  it("registers a real address and sends the bearer token without echoing it back", async () => {
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    const result = await processSignup(
      { email: "  Person@Example.com ", intent: "beta", company: "  " },
      {
        endpoint: "https://lists.example/signup",
        apiKey: "secret-token",
        allow: () => true,
        clientKey: "local",
        fetchImpl: async (url, init) => {
          calls.push({ url: String(url), init });
          return new Response(null, { status: 204 });
        },
      },
    );
    assert.equal(result.code, "registered");
    assert.equal(result.status, 200);
    assert.equal(JSON.stringify(result).includes("person@example.com"), false);
    assert.equal(calls.length, 1);
    const headers = new Headers(calls[0]?.init?.headers);
    assert.equal(headers.get("authorization"), "Bearer secret-token");
    assert.deepEqual(JSON.parse(String(calls[0]?.init?.body)), {
      email: "person@example.com",
      intent: "beta",
      source: "stowme-web",
    });
  });

  it("does not forward a honeypot submission", async () => {
    let called = false;
    const result = await processSignup(
      { email, intent: "updates", company: "acme" },
      {
        endpoint: "https://lists.example/signup",
        apiKey: null,
        allow: () => true,
        clientKey: "local",
        fetchImpl: async () => {
          called = true;
          return new Response(null, { status: 200 });
        },
      },
    );
    assert.equal(called, false);
    assert.equal(result.code, "registered");
    assert.equal(JSON.stringify(result).includes(email), false);
  });

  it("rejects a bad address and a missing choice", async () => {
    const badEmail = await processSignup(
      { email: "not-an-email", intent: "beta" },
      { endpoint: "https://lists.example/signup", apiKey: null, allow: () => true, clientKey: "a" },
    );
    const badIntent = await processSignup(
      { email, intent: "everything" },
      { endpoint: "https://lists.example/signup", apiKey: null, allow: () => true, clientKey: "a" },
    );
    assert.equal(badEmail.code, "invalid_email");
    assert.equal(badIntent.code, "invalid_intent");
  });

  it("reports an upstream failure without the response body", async () => {
    const result = await processSignup(
      { email, intent: "updates" },
      {
        endpoint: "https://lists.example/signup",
        apiKey: null,
        allow: () => true,
        clientKey: "a",
        fetchImpl: async () => new Response(email, { status: 500 }),
      },
    );
    assert.equal(result.code, "upstream_failed");
    assert.equal(JSON.stringify(result).includes(email), false);
  });

  it("limits repeated attempts", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1_000, now: () => 1_000 });
    assert.equal(allow("ip"), true);
    assert.equal(allow("ip"), true);
    assert.equal(allow("ip"), false);
    assert.equal(allow("other"), true);
  });

  it("trusts only a matching origin or referer", () => {
    assert.equal(isTrustedSignupOrigin("localhost:3000", "http://localhost:3000", null), true);
    assert.equal(isTrustedSignupOrigin("localhost:3000", "https://evil.test", null), false);
    assert.equal(isTrustedSignupOrigin("localhost:3000", null, "http://localhost:3000/"), true);
    assert.equal(isTrustedSignupOrigin(null, "http://localhost:3000", null), false);
  });

  it("reads a signup ticket once it is still fresh", () => {
    const store = createTicketStore();
    const id = issueSignupTicket("registered", 1_000, store, "ticket-1");
    assert.equal(readSignupTicket(id, 1_000, store), "registered");
    assert.equal(readSignupTicket("missing", 1_000, store), null);
    assert.equal(readSignupTicket(id, 1_000 + 120_001, store), null);
  });
});
