import { Suspense } from "react";
import { connection } from "next/server";
import { getSiteConfig } from "@/lib/site";
import { readSignupTicket } from "@/lib/signup";
import { SignupForm } from "./signup-form";

export function SignupSection({
  searchParams,
}: {
  searchParams: Promise<{ ticket?: string | string[] }>;
}) {
  return (
    <section className="band" id="waitlist" aria-labelledby="signup-title">
      <div className="wrap signup">
        <h2 id="signup-title">Want to try it early?</h2>
        <p className="lede">
          Leave your email if you’d like to test a beta, or just hear how it’s going. We’ll only write about
          the option you choose. The list is interest, not access to the app.
        </p>
        <Suspense fallback={<p className="pending">Loading the signup form.</p>}>
          <SignupGate searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function SignupGate({
  searchParams,
}: {
  searchParams: Promise<{ ticket?: string | string[] }>;
}) {
  await connection();
  const params = await searchParams;
  const config = getSiteConfig();
  return (
    <SignupForm
      configured={config.signupEndpoint !== null}
      status={readSignupTicket(params.ticket)}
      privacyUrl={config.privacyUrl}
    />
  );
}

export function Connect() {
  return (
    <section className="section connect">
      <div className="wrap connect-grid">
        <article>
          <h2>Follow along.</h2>
          <p>Notes from the work, on Instagram.</p>
          <Suspense fallback={<p className="pending">Loading the Instagram link.</p>}>
            <InstagramAction />
          </Suspense>
        </article>
        <article>
          <h2>Want to write to us?</h2>
          <p>A question or an idea is welcome.</p>
          <Suspense fallback={<p className="pending">Loading the contact link.</p>}>
            <ContactAction />
          </Suspense>
        </article>
      </div>
    </section>
  );
}

async function InstagramAction() {
  await connection();
  const url = getSiteConfig().instagramUrl;
  if (!url) {
    return <p className="pending">The Instagram link isn’t set on this preview yet.</p>;
  }
  return (
    <a className="outline" href={url} target="_blank" rel="noopener noreferrer">
      Follow on Instagram
    </a>
  );
}

async function ContactAction() {
  await connection();
  const href = getSiteConfig().contactHref;
  if (!href) {
    return <p className="pending">A contact address isn’t set on this preview yet.</p>;
  }
  const external = href.startsWith("http");
  return (
    <a
      className="outline"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      Contact the creators
    </a>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <p className="footer-brand">StowMe</p>
          <p className="footer-note">An iPhone app in development.</p>
        </div>
        <Suspense fallback={null}>
          <FooterLinks />
        </Suspense>
      </div>
    </footer>
  );
}

async function FooterLinks() {
  await connection();
  const config = getSiteConfig();
  const links = [
    config.instagramUrl ? { href: config.instagramUrl, label: "Instagram", external: true } : null,
    config.contactHref
      ? { href: config.contactHref, label: "Contact", external: config.contactHref.startsWith("http") }
      : null,
    config.privacyUrl ? { href: config.privacyUrl, label: "Privacy", external: true } : null,
  ].filter((link): link is { href: string; label: string; external: boolean } => link !== null);

  if (links.length === 0) return null;
  return (
    <ul className="footer-links">
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
