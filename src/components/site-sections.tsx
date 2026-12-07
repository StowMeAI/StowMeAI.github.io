import { getSiteConfig } from "@/lib/site";

export function SignupSection() {
  const url = getSiteConfig().betaFormUrl;
  return (
    <section className="band" id="waitlist" aria-labelledby="signup-title">
      <div className="wrap signup">
        <h2 id="signup-title">Want to try StowMe?</h2>
        <p className="lede">
          Leave your details on the beta form. We’ll email you when there’s an early version to try.
        </p>
        {url ? (
          <a className="button" href={url} target="_blank" rel="noopener noreferrer">
            Join the beta waitlist
          </a>
        ) : (
          <p className="pending">The beta form isn’t available yet.</p>
        )}
      </div>
    </section>
  );
}

export function Connect() {
  return (
    <section className="section connect">
      <div className="wrap connect-grid">
        <article>
          <h2>Follow the build.</h2>
          <p>See what we’re working on.</p>
          <InstagramAction />
        </article>
        <article>
          <h2>Have a question or an idea?</h2>
          <p>We’d love to hear from you.</p>
          <ContactAction />
        </article>
      </div>
    </section>
  );
}

function InstagramAction() {
  const url = getSiteConfig().instagramUrl;
  if (!url) {
    return <p className="pending">The Instagram link isn’t available yet.</p>;
  }
  return (
    <a className="outline" href={url} target="_blank" rel="noopener noreferrer">
      Follow on Instagram
    </a>
  );
}

function ContactAction() {
  const href = getSiteConfig().contactHref;
  if (!href) {
    return <p className="pending">Contact details aren’t available yet.</p>;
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
        <FooterLinks />
      </div>
    </footer>
  );
}

function FooterLinks() {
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
