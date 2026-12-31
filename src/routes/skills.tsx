import { createFileRoute } from "@tanstack/react-router";
import { Code2, Cpu, ShieldCheck, Terminal } from "lucide-react";

import { Card, IconBox, Tag, Heading } from "@/components/site/blocks";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/skills")({
  head: () =>
    pageHead(
      "Skills — Mohammed Foysal",
      "The programming, computer science and cybersecurity skills Mohammed Foysal is developing.",
    ),
  component: Skills,
});

function Skills() {
  const groups = [
    { icon: <Code2 />, title: "Languages", items: ["Python", "Java", "HTML"] },
    {
      icon: <Terminal />,
      title: "Programming Concepts",
      items: [
        "Control Flow",
        "Loops and Iteration",
        "Functions",
        "Lists and Tuples",
        "Dictionaries and Sets",
        "Basic Problem Solving",
      ],
    },
    {
      icon: <Cpu />,
      title: "Computer Science",
      items: [
        "Computer Fundamentals",
        "Operating Systems Fundamentals",
        "Computer and Information Technology",
        "Data Handling",
        "Basic Software Development Concepts",
      ],
    },
    {
      icon: <ShieldCheck />,
      title: "Cybersecurity",
      items: [
        "Cybersecurity Fundamentals",
        "Information Security Awareness",
        "Basic Cybersecurity Concepts",
      ],
    },
  ];
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-14 md:py-24">
      <Heading
        eyebrow="Technical skills"
        title="Skills I'm developing"
        sub="An honest snapshot of where I am today — foundational skills that I practise and grow every week."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.title}>
            <div className="flex items-start justify-between">
              <IconBox>{g.icon}</IconBox>
              <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
                Developing
              </span>
            </div>
            <h2 className="mb-4 text-lg font-semibold">{g.title}</h2>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
