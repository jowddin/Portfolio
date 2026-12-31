import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { PagePath } from "@/lib/site";

/* ---------- Blurred lights and network lines behind the dark areas ---------- */

// Fixed "random" numbers, so the server and the browser draw the same picture
const spread = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
const LIGHTS = Array.from({ length: 64 }, (_, i) => ({
  x: Math.round(spread(i + 1) * 1200),
  y: Math.round(235 + (spread(i + 101) + spread(i + 201) - 1) * 130),
  r: Math.round(5 + spread(i + 301) * 13),
  o: Math.round(6 + spread(i + 401) * 14) / 100,
  warm: spread(i + 501) > 0.5,
}));
const POINTS = Array.from({ length: 13 }, (_, i) => ({
  x: i * 100,
  y: Math.round(330 + spread(i + 601) * 120),
}));

export function Lights({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 480"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    >
      {LIGHTS.map((l, i) => (
        <circle
          key={i}
          cx={l.x}
          cy={l.y}
          r={l.r}
          opacity={l.o}
          className={l.warm ? "fill-accent" : "fill-primary"}
        />
      ))}
      {POINTS.map((p, i) => {
        const next = POINTS[i + 1];
        const afterNext = POINTS[i + 2];
        const color = i % 2 ? "stroke-accent" : "stroke-primary";
        return (
          <g key={p.x} opacity="0.35">
            {next && <path d={`M${p.x} ${p.y}L${next.x} ${next.y}`} className={color} />}
            {afterNext && (
              <path d={`M${p.x} ${p.y}L${afterNext.x} ${afterNext.y}`} className={color} />
            )}
            <circle cx={p.x} cy={p.y} r="4" className={i % 2 ? "fill-accent" : "fill-primary"} />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Shared building blocks ---------- */

// The X (Twitter) logo, because the icon library only has the old bird
export function XLogo({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

// "as" is h1 for the title of a page and h2 for a second title lower on the same page
export function Heading({
  eyebrow,
  title,
  sub,
  as: Title = "h1",
}: {
  eyebrow: string;
  title: string;
  sub?: string | undefined;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mx-auto mb-8 max-w-2xl md:mb-12 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <Title className="mt-3 text-3xl font-bold text-foreground md:text-4xl">{title}</Title>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}

export function IconBox({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary">
      {children}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
      {children}
    </span>
  );
}

export function MainButton({ to, children }: { to: PagePath; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-lg transition-transform hover:scale-105"
    >
      {children}
    </Link>
  );
}
