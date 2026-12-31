import { createFileRoute } from "@tanstack/react-router";
import { Rocket, Target, Wrench } from "lucide-react";

import { Card, IconBox, Heading, Lights } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/goals")({
  head: () =>
    pageHead(
      "Goals — Mohammed Foysal",
      "The career goals of Mohammed Foysal in computer science and cybersecurity.",
    ),
  component: GoalsPage,
});

function GoalsPage() {
  return (
    <>
      <Goals />
      <WhatICanDo />
    </>
  );
}

function Goals() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-hero border border-border p-6 text-foreground md:p-16">
        <Lights className="opacity-50" />
        <div className="relative max-w-3xl">
          <Target className="text-accent" size={36} />
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Career goals
          </p>
          <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
            Building a lasting career in technology
          </h1>
          <p className="mt-5 leading-relaxed text-foreground/85">
            My long-term goal is to build a strong career in Computer Science and technology. I am
            particularly interested in developing my knowledge of programming, cybersecurity,
            software development, and modern technology.
          </p>
          <p className="mt-4 leading-relaxed text-foreground/85">
            I am committed to continuous learning, and I want to use my education and technical
            skills to create positive opportunities for myself and contribute to my community.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatICanDo() {
  const now = [
    "Python programming projects",
    "Java programming projects",
    "Basic programming problem solving",
    "Computer support and basic technology tasks",
    "Data handling",
    "Basic cybersecurity-related learning and awareness",
  ];
  const next = [
    "Simple web and technology projects as my skills develop",
    "Larger software development projects",
    "Hands-on cybersecurity work",
  ];
  return (
    <section className="py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading as="h2" eyebrow="What I can do" title="Current capabilities & growing goals" />
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <IconBox>
              <Wrench />
            </IconBox>
            <h3 className="mb-4 text-lg font-semibold">What I can do now</h3>
            <ul className="space-y-2 text-base text-muted-foreground sm:text-sm">
              {now.map((n) => (
                <li key={n}>✓ {n}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <IconBox>
              <Rocket />
            </IconBox>
            <h3 className="mb-4 text-lg font-semibold">Where I'm heading</h3>
            <ul className="space-y-2 text-base text-muted-foreground sm:text-sm">
              {next.map((n) => (
                <li key={n}>→ {n}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
