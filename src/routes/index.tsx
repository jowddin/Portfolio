import { createFileRoute, Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Code2, Send, ShieldCheck } from "lucide-react";

import { Card, MainButton, Heading, Lights } from "@/components/site/blocks";
import { PAGES, pageHead } from "@/lib/site";

// Profile picture shown at the top of the page. To change it, replace public/profile.jpg
const PROFILE_PHOTO = "/profile.jpg";

const TITLE = "Mohammed Foysal — Computer Science Student Portfolio";
const DESC =
  "Portfolio of Mohammed Foysal, Computer Science student at the University of the People, learning Python, Java and cybersecurity.";

export const Route = createFileRoute("/")({
  head: () => pageHead(TITLE, DESC),
  component: Home,
});

// Links from before the site had pages, such as /#certificates, open the right page
function useOldLinks() {
  const hash = useLocation({ select: (l) => l.hash });
  const navigate = useNavigate();
  useEffect(() => {
    const page = PAGES.find((p) => p.to === `/${hash}`);
    if (hash && page) void navigate({ to: page.to, replace: true });
  }, [hash, navigate]);
}

function Home() {
  useOldLinks();
  return (
    <>
      <Hero />
      <Explore />
      <CtaBand />
    </>
  );
}

function HeroPhoto() {
  const [failed, setFailed] = useState(false);
  const photo = useRef<HTMLImageElement>(null);

  // The photo can fail before React starts, so check once when the page loads
  useEffect(() => {
    if (photo.current?.complete && photo.current.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label="Mohammed Foysal"
        className="grid h-full w-full place-items-center bg-secondary font-display text-5xl font-bold md:text-7xl"
      >
        MF
      </div>
    );
  }
  return (
    <img
      ref={photo}
      src={PROFILE_PHOTO}
      alt="Portrait of Mohammed Foysal"
      loading="eager"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-center"
    />
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero text-foreground">
      <Lights />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 py-10 md:grid-cols-[1.3fr_1fr] md:gap-12 md:py-28">
        <div className="animate-rise text-center md:text-left">
          <h1 className="font-bold leading-tight">
            <span className="block text-2xl md:text-4xl">Hello, I'm</span>
            <span className="block text-[min(2rem,8.4vw)] text-name sm:text-5xl lg:text-6xl">
              Mohammed Foysal
            </span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-accent">
            Computer Science Student · Future Cybersecurity Expert
          </p>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-foreground/85 md:mx-0">
            I'm a Computer Science student at the University of the People, building my skills in
            Python and Java while growing my knowledge of cybersecurity and technology. My goal is
            to keep learning and use technology to create meaningful opportunities.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
            <MainButton to="/skills">
              View My Skills <ArrowRight size={18} />
            </MainButton>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary/50 bg-background/60 px-6 py-3 font-semibold transition-colors hover:bg-primary/10"
            >
              Contact Me
            </Link>
          </div>
        </div>
        <div className="relative order-first mx-auto animate-rise md:order-none">
          <div className="rounded-full bg-ring-light p-1.5 md:p-2">
            <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-background bg-secondary md:h-72 md:w-72 lg:h-80 lg:w-80">
              <HeroPhoto />
            </div>
          </div>
          {/* small labels around the photo, on wider screens only */}
          <div className="absolute -right-2 top-6 hidden rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold md:block">
            <Code2 className="mr-1 inline text-primary" size={16} /> Python · Java
          </div>
          <div className="absolute -left-4 bottom-8 hidden rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold md:block">
            <ShieldCheck className="mr-1 inline text-accent" size={16} /> Cybersecurity
          </div>
        </div>
      </div>
    </section>
  );
}

function Explore() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:py-24">
      <Heading as="h2" eyebrow="Explore" title="Choose a page to read" />
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {PAGES.slice(1).map((p) => (
          <Link key={p.to} to={p.to} className="group">
            <Card className="flex h-full flex-col group-hover:border-primary">
              <h3 className="flex items-center justify-between text-lg font-semibold">
                {p.label} <ArrowRight size={18} className="text-accent" />
              </h3>
              <p className="mt-2 text-base text-muted-foreground sm:text-sm">{p.about}</p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-hero py-14 text-foreground md:py-20">
      <Lights className="opacity-60" />
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-3xl font-bold md:text-5xl">Got a project? Let's talk</h2>
        <p className="mx-auto mt-4 max-w-xl text-foreground/85">
          Whether it's an opportunity, a question, or a collaboration — I'd love to hear from you.
        </p>
        <div className="mt-8">
          <MainButton to="/contact">
            Contact Me <Send size={16} />
          </MainButton>
        </div>
      </div>
    </section>
  );
}
