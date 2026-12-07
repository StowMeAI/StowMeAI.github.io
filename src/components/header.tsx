import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="wrap header-row">
        <a className="brand" href="#top">
          <Image src="/mark.png" alt="" width={36} height={36} priority />
          <span>StowMe</span>
        </a>
        <div className="header-actions">
          <ThemeToggle />
          <a className="text-link" href="#waitlist">
            Join the beta waitlist
          </a>
        </div>
      </div>
    </header>
  );
}
