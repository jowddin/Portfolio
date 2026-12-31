import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, GraduationCap } from "lucide-react";

import { Card, Heading } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/education")({
  head: () =>
    pageHead(
      "Education — Mohammed Foysal",
      "The degree and training of Mohammed Foysal, Computer Science student at the University of the People.",
    ),
  component: Education,
});

function Education() {
  const training = [
    "Advanced ICT training and IELTS, with CNRS and UNHCR (2025 – 2026)",
    "Computer and Operating Systems",
    "Cybersecurity",
    "Programming",
    "Basic Computer training",
    "English and academic learning",
    "Online professional courses",
  ];
  return (
    <section className="relative bg-muted py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading eyebrow="Education" title="My learning journey" />
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-hero p-6 md:p-8 text-foreground shadow-card">
            <GraduationCap size={36} className="text-accent" />
            <h2 className="mt-4 text-2xl font-semibold">University of the People</h2>
            <p className="mt-2 text-foreground/85">Associate of Science (AS) in Computer Science</p>
            <p className="mt-3 text-sm text-foreground/85">
              I am working towards completing my associate degree.
            </p>
            <span className="mt-6 inline-block rounded-full bg-accent px-4 py-1 text-sm font-bold text-accent-foreground">
              Currently studying · 2026
            </span>
          </div>
          <Card>
            <h2 className="mb-4 flex items-center gap-2 font-semibold">
              <BookOpen size={18} className="text-primary" /> Training & learning
            </h2>
            <ul className="relative space-y-4 border-l-2 border-border pl-5">
              {training.map((t) => (
                <li key={t} className="relative text-base text-muted-foreground sm:text-sm">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
