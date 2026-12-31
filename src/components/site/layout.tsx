import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";

import { XLogo } from "@/components/site/blocks";
import { CONTACT, PAGES } from "@/lib/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Let keyboard users close the phone menu with Escape
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background text-foreground">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-lg font-bold">
          Foysal<span className="text-accent">.</span>
        </Link>
        <ul className="hidden gap-4 lg:flex xl:gap-6">
          {PAGES.map((p) => (
            <li key={p.to}>
              <Link
                to={p.to}
                activeProps={{ className: "text-accent" }}
                inactiveProps={{ className: "text-foreground" }}
                className="py-2 text-sm font-medium transition-colors hover:text-accent"
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-foreground transition-transform hover:scale-105 lg:inline-flex"
        >
          <Mail size={15} /> Get in touch
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="-m-2.5 p-2.5 lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul
          id="mobile-menu"
          className="grid max-h-[calc(100vh-4rem)] grid-cols-2 gap-x-4 overflow-y-auto border-t border-border px-5 pb-4 pt-2 lg:hidden"
        >
          {PAGES.map((p) => (
            <li key={p.to}>
              <Link
                onClick={() => setOpen(false)}
                to={p.to}
                activeProps={{ className: "text-accent" }}
                inactiveProps={{ className: "text-foreground" }}
                className="block py-3 text-base font-medium"
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

// Shown at the bottom of every page except Home, so visitors can read the site like a book
export function PageTurner() {
  const path = useLocation({ select: (l) => l.pathname.replace(/\/+$/, "") });
  const at = PAGES.findIndex((p) => p.to === path);
  const before = PAGES[at - 1];
  const next = PAGES[at + 1];
  if (!before) return null;
  const box =
    "flex flex-1 flex-col rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary sm:p-5";
  return (
    <nav
      aria-label="Previous and next page"
      className="mx-auto flex w-full max-w-6xl gap-3 px-5 py-10 sm:gap-6"
    >
      <Link to={before.to} className={box}>
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <ArrowLeft size={14} /> Previous
        </span>
        <span className="mt-1 font-display font-semibold sm:text-lg">{before.label}</span>
      </Link>
      {next && (
        <Link to={next.to} className={`${box} items-end text-right`}>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            Next <ArrowRight size={14} />
          </span>
          <span className="mt-1 font-display font-semibold text-accent sm:text-lg">
            {next.label}
          </span>
        </Link>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-12 text-center">
        <p className="font-display text-xl font-bold">
          Mohammed Foysal<span className="text-accent">.</span>
        </p>
        <p className="text-sm text-foreground/85">
          Computer Science Student | University of the People
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { I: Github, href: CONTACT.github, label: "GitHub profile", external: true },
            { I: Linkedin, href: CONTACT.linkedin, label: "LinkedIn profile", external: true },
            { I: Facebook, href: CONTACT.facebook, label: "Facebook profile", external: true },
            { I: Instagram, href: CONTACT.instagram, label: "Instagram profile", external: true },
            { I: XLogo, href: CONTACT.x, label: "X (Twitter) profile", external: true },
            { I: Mail, href: `mailto:${CONTACT.email}`, label: "Email Mohammed", external: false },
          ].map(({ I, href, label, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="grid h-10 w-10 place-items-center rounded-full border border-primary/40 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <I size={18} />
            </a>
          ))}
        </div>
        <p className="text-sm text-foreground/85">© Mohammed Foysal. All rights reserved.</p>
      </div>
    </footer>
  );
}
