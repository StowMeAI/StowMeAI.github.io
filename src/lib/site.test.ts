import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getSiteConfig, parseContactHref, parseHttpUrl } from "./site";

describe("site configuration", () => {
  it("rejects blank, relative, and non-http values", () => {
    assert.equal(parseHttpUrl("  "), null);
    assert.equal(parseHttpUrl("/instagram"), null);
    assert.equal(parseHttpUrl("javascript:alert(1)"), null);
    assert.equal(parseHttpUrl("https://user:pass@stowme.ai"), null);
  });

  it("accepts http and https urls", () => {
    assert.equal(parseHttpUrl("https://stowme.ai/path"), "https://stowme.ai/path");
  });

  it("accepts a plain mailto address and drops query tricks", () => {
    assert.equal(parseContactHref("mailto:Hello@StowMe.ai"), "mailto:Hello@StowMe.ai");
    assert.equal(parseContactHref("mailto:hello@stowme.ai?subject=Hi"), "mailto:hello@stowme.ai");
    assert.equal(parseContactHref("mailto:not-an-email"), null);
  });

  it("keeps signup closed when the endpoint is missing or unsafe", () => {
    const config = getSiteConfig({
      SIGNUP_ENDPOINT: "javascript:alert(1)",
      SIGNUP_API_KEY: " ",
      INSTAGRAM_URL: "",
      CONTACT_URL: "mailto:team@stowme.ai",
      PRIVACY_URL: "https://stowme.ai/privacy",
      SITE_ORIGIN: "https://stowme.ai",
    });
    assert.equal(config.signupEndpoint, null);
    assert.equal(config.signupApiKey, null);
    assert.equal(config.instagramUrl, null);
    assert.equal(config.contactHref, "mailto:team@stowme.ai");
    assert.equal(config.privacyUrl, "https://stowme.ai/privacy");
    assert.equal(config.origin, "https://stowme.ai/");
  });
});
